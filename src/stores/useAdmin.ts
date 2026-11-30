import { computed } from 'vue'
import { persisted } from './persist'
import { useAudit } from './useAudit'
import { makeRef, useBookings, useCollections, useOrders, type Booking, type CollectionRequest, type Order } from './useRequests'
import type { MaterialKey } from '@/data/materials'
import type { CategoryKey } from '@/data/categories'
import type { L10n } from '@/composables/useLocalized'

/* ---------------- roles and permissions (RFP Annex 1-A) ---------------- */

export type Role = 'super' | 'operator' | 'staff' | 'vendor'

export type Perm =
  | 'dashboard'
  | 'orders'
  | 'orders.manage'
  | 'collections'
  | 'collections.manage'
  | 'products'
  | 'products.manage'
  | 'bookings'
  | 'bookings.manage'
  | 'vendors'
  | 'vendors.manage'
  | 'integrations'
  | 'integrations.manage'
  | 'users'
  | 'users.manage'
  | 'content'
  | 'content.manage'
  | 'promotions'
  | 'promotions.manage'
  | 'reports'
  | 'audit'

export const ALL_PERMS: Perm[] = [
  'dashboard',
  'orders',
  'orders.manage',
  'collections',
  'collections.manage',
  'products',
  'products.manage',
  'bookings',
  'bookings.manage',
  'vendors',
  'vendors.manage',
  'integrations',
  'integrations.manage',
  'users',
  'users.manage',
  'content',
  'content.manage',
  'promotions',
  'promotions.manage',
  'reports',
  'audit',
]

export const ROLES: Record<Role, { perms: Perm[]; mfa: boolean; account: L10n }> = {
  // ASEZA oversight: sees everything, manages users and vendor approvals, changes no daily operations
  super: {
    perms: ['dashboard', 'orders', 'collections', 'products', 'bookings', 'vendors', 'vendors.manage', 'integrations', 'integrations.manage', 'users', 'users.manage', 'content', 'promotions', 'reports', 'audit'],
    mfa: true,
    account: { ar: 'مشرف سلطة العقبة', en: 'ASEZA supervisor' },
  },
  // the CCEC operator runs commerce, collections, bookings and content day to day
  operator: {
    perms: ['dashboard', 'orders', 'orders.manage', 'collections', 'collections.manage', 'products', 'products.manage', 'bookings', 'bookings.manage', 'vendors', 'vendors.manage', 'integrations', 'integrations.manage', 'content', 'content.manage', 'promotions', 'promotions.manage', 'reports', 'audit'],
    mfa: true,
    account: { ar: 'مشغّل المركز', en: 'Centre operator' },
  },
  // authorized CCEC staff: the operational desks they are assigned (collections, bookings), no commerce settings
  staff: {
    perms: ['dashboard', 'orders', 'collections', 'collections.manage', 'bookings', 'bookings.manage', 'products'],
    mfa: true,
    account: { ar: 'موظّف مخوّل في المركز', en: 'Authorized Centre staff' },
  },
  // an approved vendor sees only their own products and the orders that include them
  vendor: {
    perms: ['dashboard', 'orders', 'products', 'products.manage'],
    mfa: false,
    account: { ar: 'استوديو مرسى للخياطة', en: 'Marsa Sewing Studio' },
  },
}

/** The demo vendor account owns these pieces; everything else is sold by the Centre itself. */
export const VENDOR_PRODUCTS = ['p-tote', 'p-denim']

/** The verification code shown on the demo's MFA step. */
export const DEMO_CODE = '482913'

interface Session {
  role: Role | null
  verified: boolean
}
const session = persisted<Session>('admin-session', { role: null, verified: false })

export function useAdmin() {
  const { log } = useAudit()
  const role = computed(() => session.value.role)
  const signedIn = computed(() => !!session.value.role && session.value.verified)
  const can = (perm: Perm) => !!session.value.role && ROLES[session.value.role].perms.includes(perm)
  /** vendors only see their own pieces */
  const owns = (productId: string) => session.value.role !== 'vendor' || VENDOR_PRODUCTS.includes(productId)

  function start(r: Role) {
    session.value = { role: r, verified: !ROLES[r].mfa }
    if (!ROLES[r].mfa) log(r, 'login')
  }
  function verify(code: string) {
    if (code.replace(/\s/g, '') !== DEMO_CODE || !session.value.role) return false
    session.value.verified = true
    log(session.value.role, 'login', '', 'MFA')
    return true
  }
  function signOut() {
    if (session.value.role) log(session.value.role, 'logout')
    session.value = { role: null, verified: false }
  }
  return { session, role, signedIn, can, owns, start, verify, signOut }
}

/* ---------------- vendors ---------------- */

export interface VendorApp {
  key: string
  name: L10n
  craft: L10n
  applied: string
  products: number
  /** filled in by applications sent from the public Circular Entrepreneurs page */
  founder?: string
  phone?: string
  category?: CategoryKey
  materials?: MaterialKey[]
  stage?: 'idea' | 'started' | 'selling'
  about?: string
}

export const VENDOR_APPS: VendorApp[] = [
  { key: 'marsa', name: { ar: 'استوديو مرسى للخياطة', en: 'Marsa Sewing Studio' }, craft: { ar: 'حقائب وملابس من الأشرعة', en: 'Bags and clothing from sails' }, applied: '2026-11-10', products: 2 },
  { key: 'nakhla', name: { ar: 'ورشة «نخلة» للأثاث', en: '“Nakhla” furniture shop' }, craft: { ar: 'أثاث من خشب النخيل', en: 'Palm-wood furniture' }, applied: '2026-11-22', products: 5 },
  { key: 'rimal', name: { ar: 'مشروع «رِمال» للحِرف', en: '“Rimal” crafts project' }, craft: { ar: 'تذكارات من زجاج مُعاد صهره', en: 'Keepsakes from remelted glass' }, applied: '2026-11-27', products: 3 },
]

const vendorStatus = persisted<Record<string, 'pending' | 'approved' | 'declined'>>('admin-vendors', {
  marsa: 'approved',
  nakhla: 'pending',
  rimal: 'pending',
})

const submitted = persisted<VendorApp[]>('vendor-apps', [])
const allApps = computed(() => [...VENDOR_APPS, ...submitted.value])

export function useVendors() {
  const { log } = useAudit()
  const statusOf = (key: string) => vendorStatus.value[key] ?? 'pending'
  function decide(key: string, status: 'approved' | 'declined', by: Role) {
    vendorStatus.value[key] = status
    const app = allApps.value.find((v) => v.key === key)
    log(by, status === 'approved' ? 'vendorApprove' : 'vendorDecline', app?.name.ar ?? key)
  }
  /** A project applies from the public site; it waits for approval in the admin panel. */
  function apply(app: Omit<VendorApp, 'key' | 'applied' | 'products'>) {
    const ref = makeRef('ENT', 21 + submitted.value.length)
    submitted.value.push({ ...app, key: ref, applied: new Date().toISOString().slice(0, 10), products: 0 })
    vendorStatus.value[ref] = 'pending'
    log('public', 'vendorApplied', ref, app.name.ar)
    return ref
  }
  return { vendorStatus, statusOf, decide, apply, allApps }
}

/* ---------------- integrations ---------------- */

export type IntegrationKey = 'collectionApp' | 'rtcms' | 'payment' | 'notify'

const integrationSync = persisted<Record<IntegrationKey, string>>('admin-integrations', {
  collectionApp: '2026-11-30T07:55:00',
  rtcms: '2026-11-30T09:40:00',
  payment: '2026-11-30T06:00:00',
  notify: '2026-11-30T09:12:00',
})

export function useIntegrations() {
  const { log } = useAudit()
  function touch(key: IntegrationKey, by: Role) {
    integrationSync.value[key] = new Date().toISOString()
    log(by, 'integrationTest', key)
  }
  return { integrationSync, touch }
}

/* ---------------- sample records for the admin demo ---------------- */

const seeded = persisted<boolean>('admin-seeded', false)

/** Adds a handful of synthetic orders, collection requests and bookings the first time the panel opens. */
export function seedAdminDemo() {
  if (seeded.value) return
  const { orders } = useOrders()
  const { collections } = useCollections()
  const { bookings } = useBookings()

  const order = (o: Omit<Order, 'history' | 'seed'>, steps: [Order['status'], string][]): Order => ({
    ...o,
    seed: true,
    history: steps.map(([status, at]) => ({ status, at })),
  })
  const SEED_ORDERS: Order[] = [
    order(
      { ref: 'CCEC-ORD-2026-1188', createdAt: '2026-11-21T10:05:00', lines: [{ id: 'p-ceramic-set', qty: 1, price: 22 }, { id: 'p-bowls', qty: 2, price: 9 }], subtotal: 40, delivery: 0, total: 40, fulfilment: 'pickup', payment: 'card', paid: true, customer: { name: 'لانا م.', phone: '0790000101', email: '' }, status: 'completed' },
      [['placed', '2026-11-21T10:05:00'], ['confirmed', '2026-11-21T10:06:00'], ['preparing', '2026-11-21T13:00:00'], ['ready', '2026-11-22T09:30:00'], ['completed', '2026-11-22T16:10:00']],
    ),
    order(
      { ref: 'CCEC-ORD-2026-1193', createdAt: '2026-11-24T18:20:00', lines: [{ id: 'p-tote', qty: 3, price: 14.5, variant: 'sand' }], subtotal: 43.5, delivery: 3, total: 46.5, fulfilment: 'delivery', area: 1, address: 'الشلالة، قرب المدرسة', payment: 'bank', paid: true, customer: { name: 'مراد ع.', phone: '0780000102', email: '' }, status: 'preparing' },
      [['placed', '2026-11-24T18:20:00'], ['confirmed', '2026-11-25T09:00:00'], ['preparing', '2026-11-28T11:30:00']],
    ),
    order(
      { ref: 'CCEC-ORD-2026-1198', createdAt: '2026-11-26T12:44:00', lines: [{ id: 'p-tins', qty: 4, price: 6.5 }], subtotal: 26, delivery: 0, total: 26, fulfilment: 'pickup', payment: 'cod', paid: false, customer: { name: 'رنا س.', phone: '0770000103', email: '' }, status: 'ready' },
      [['placed', '2026-11-26T12:44:00'], ['confirmed', '2026-11-26T13:10:00'], ['preparing', '2026-11-27T10:00:00'], ['ready', '2026-11-28T15:00:00']],
    ),
    order(
      { ref: 'CCEC-ORD-2026-1201', createdAt: '2026-11-27T20:02:00', lines: [{ id: 'p-denim', qty: 1, price: 19 }, { id: 'p-tote', qty: 1, price: 14.5, variant: 'navy' }], subtotal: 33.5, delivery: 3, total: 36.5, fulfilment: 'delivery', area: 3, address: 'الرمال، عمارة 14', payment: 'card', paid: true, customer: { name: 'يزن ق.', phone: '0790000104', email: '' }, status: 'confirmed' },
      [['placed', '2026-11-27T20:02:00'], ['confirmed', '2026-11-27T20:03:00']],
    ),
    order(
      { ref: 'CCEC-ORD-2026-1204', createdAt: '2026-11-29T09:15:00', lines: [{ id: 'p-bowls', qty: 1, price: 9 }], subtotal: 9, delivery: 0, total: 9, fulfilment: 'pickup', payment: 'bank', paid: false, customer: { name: 'هالة ب.', phone: '0780000105', email: '' }, status: 'placed' },
      [['placed', '2026-11-29T09:15:00']],
    ),
  ]

  const col = (c: Omit<CollectionRequest, 'history' | 'seed' | 'photos'>, steps: [CollectionRequest['status'], string][]): CollectionRequest => ({
    ...c,
    photos: 2,
    seed: true,
    history: steps.map(([status, at]) => ({ status, at })),
  })
  const SEED_COLLECTIONS: CollectionRequest[] = [
    col(
      { ref: 'CCEC-COL-2026-0398', createdAt: '2026-11-25T09:00:00', kind: 'hotel', materials: ['textile'], quantity: 'large', description: 'مفارش وستائر من تجديد الغرف', area: 4, date: '2026-12-02', window: 'morning', name: 'قسم التدبير الفندقي (تجريبي)', phone: '0790000201', status: 'scheduled' },
      [['received', '2026-11-25T09:00:00'], ['scheduled', '2026-11-26T10:20:00']],
    ),
    col(
      { ref: 'CCEC-COL-2026-0401', createdAt: '2026-11-28T16:40:00', kind: 'household', materials: ['wood', 'textile'], quantity: 'medium', description: 'كنبة وكراسي خشبية قديمة', area: 1, date: '2026-12-01', window: 'afternoon', name: 'سلمى ر.', phone: '0770000202', status: 'received' },
      [['received', '2026-11-28T16:40:00']],
    ),
    col(
      { ref: 'CCEC-COL-2026-0405', createdAt: '2026-11-20T11:10:00', kind: 'institution', materials: ['electronic'], quantity: 'medium', description: 'حواسيب قديمة من مختبر مدرسة', area: 0, date: '2026-11-27', window: 'morning', name: 'مختبر الحاسوب (تجريبي)', phone: '0780000203', status: 'collected', weightKg: 64 },
      [['received', '2026-11-20T11:10:00'], ['scheduled', '2026-11-21T09:00:00'], ['collected', '2026-11-27T10:40:00']],
    ),
    col(
      { ref: 'CCEC-COL-2026-0409', createdAt: '2026-11-18T14:00:00', kind: 'business', materials: ['plastic', 'glass'], quantity: 'large', description: 'عبوات وقوارير نظيفة من مطعم', area: 2, date: '2026-11-24', window: 'morning', name: 'مطعم على الكورنيش (تجريبي)', phone: '0790000204', status: 'processed', weightKg: 120, workshop: 'plastics' },
      [['received', '2026-11-18T14:00:00'], ['scheduled', '2026-11-19T09:30:00'], ['collected', '2026-11-24T11:00:00'], ['processed', '2026-11-25T08:45:00']],
    ),
  ]

  const SEED_BOOKINGS: Booking[] = [
    { ref: 'CCEC-BK-2026-0039', facility: 'training', date: '2026-12-08', slot: 'morning', people: 24, purpose: 'جلسة توعية لطلاب مدرسة', name: 'إدارة مدرسة (تجريبي)', phone: '0790000301', at: '2026-11-26T10:00:00', status: 'confirmed', seed: true },
    { ref: 'CCEC-BK-2026-0040', facility: 'lab', date: '2026-12-10', slot: 'noon', people: 6, purpose: 'اجتماع فريق مشروع ناشئ', name: 'فريق «دورة» (تجريبي)', phone: '0780000302', at: '2026-11-29T15:20:00', status: 'pending', seed: true },
  ]

  orders.value.unshift(...SEED_ORDERS)
  collections.value.unshift(...SEED_COLLECTIONS)
  bookings.value.unshift(...SEED_BOOKINGS)
  seeded.value = true
}
