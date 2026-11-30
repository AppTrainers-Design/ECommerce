import { persisted } from './persist'
import type { MaterialKey } from '@/data/materials'
import type { CartLine } from './useCart'
import type { FacilityKey } from '@/data/facilities'
import type { WorkshopKey } from '@/data/workshops'
import { useAudit } from './useAudit'

/** Reference numbers read like the ones the platform will issue: CCEC-ORD-2026-1207. */
export const makeRef = (kind: string, n: number, year = new Date().getFullYear()) =>
  `CCEC-${kind}-${year}-${String(n).padStart(4, '0')}`

const stamp = () => new Date().toISOString()

/* ---------------- orders ---------------- */

export type OrderStatus = 'placed' | 'confirmed' | 'preparing' | 'ready' | 'completed'
export const ORDER_FLOW: OrderStatus[] = ['placed', 'confirmed', 'preparing', 'ready', 'completed']

export interface Order {
  ref: string
  createdAt: string
  lines: (CartLine & { price: number })[]
  subtotal: number
  delivery: number
  total: number
  fulfilment: 'pickup' | 'delivery'
  area?: number
  address?: string
  payment: 'card' | 'bank' | 'cod'
  paid: boolean
  customer: { name: string; phone: string; email: string }
  status: OrderStatus
  history: { status: OrderStatus; at: string }[]
  /** sample record seeded for the admin demo; never listed as the visitor's own */
  seed?: boolean
}

const orders = persisted<Order[]>('orders', [])

export function useOrders() {
  function place(order: Omit<Order, 'ref' | 'createdAt' | 'status' | 'history' | 'paid'>) {
    const ref = makeRef('ORD', 1207 + orders.value.length)
    // cash and transfer orders are confirmed by the team; card orders wait for the gateway
    const status: OrderStatus = 'placed'
    orders.value.push({ ...order, ref, createdAt: stamp(), paid: false, status, history: [{ status, at: stamp() }] })
    useAudit().log('public', 'orderPlaced', ref)
    return ref
  }
  const find = (ref: string) => orders.value.find((o) => o.ref === ref)
  function markPaid(ref: string, by: 'public' | 'operator' = 'public') {
    const o = find(ref)
    if (!o) return
    o.paid = true
    useAudit().log(by === 'public' ? 'system' : by, 'orderPaid', ref)
    if (o.status === 'placed') advance(ref, by)
  }
  function setPayment(ref: string, payment: Order['payment']) {
    const o = find(ref)
    if (o) o.payment = payment
  }
  function advance(ref: string, by: 'public' | 'operator' = 'operator') {
    const o = find(ref)
    if (!o) return
    const next = ORDER_FLOW[ORDER_FLOW.indexOf(o.status) + 1]
    if (!next) return
    o.status = next
    o.history.push({ status: next, at: stamp() })
    if (next === 'completed' && o.payment === 'cod') o.paid = true
    useAudit().log(by === 'public' ? 'system' : by, 'orderStatus', ref, next)
  }
  return { orders, place, find, markPaid, setPayment, advance }
}

/* ---------------- collection requests ---------------- */

export type CollectionStatus = 'received' | 'scheduled' | 'collected' | 'processed'
export const COLLECTION_FLOW: CollectionStatus[] = ['received', 'scheduled', 'collected', 'processed']

export interface CollectionRequest {
  ref: string
  createdAt: string
  kind: 'household' | 'hotel' | 'business' | 'institution'
  materials: MaterialKey[]
  quantity: 'small' | 'medium' | 'large'
  description: string
  photos: number
  area: number
  date: string
  window: 'morning' | 'afternoon'
  name: string
  phone: string
  status: CollectionStatus
  history: { status: CollectionStatus; at: string }[]
  /** set by the collection team */
  weightKg?: number
  workshop?: WorkshopKey
  seed?: boolean
}

const collections = persisted<CollectionRequest[]>('collections', [])

export function useCollections() {
  function submit(req: Omit<CollectionRequest, 'ref' | 'createdAt' | 'status' | 'history'>) {
    const ref = makeRef('COL', 412 + collections.value.length)
    collections.value.push({ ...req, ref, createdAt: stamp(), status: 'received', history: [{ status: 'received', at: stamp() }] })
    useAudit().log('public', 'collectionRequested', ref)
    useAudit().log('system', 'appSync', ref)
    return ref
  }
  const find = (ref: string) => collections.value.find((c) => c.ref === ref)
  function advance(ref: string, patch: Partial<Pick<CollectionRequest, 'date' | 'window' | 'weightKg' | 'workshop'>> = {}, by: 'operator' | 'public' = 'operator') {
    const c = find(ref)
    if (!c) return
    const next = COLLECTION_FLOW[COLLECTION_FLOW.indexOf(c.status) + 1]
    if (!next) return
    Object.assign(c, patch)
    c.status = next
    c.history.push({ status: next, at: stamp() })
    useAudit().log(by === 'public' ? 'system' : by, 'collectionStatus', ref, next)
    useAudit().log('system', 'appSync', ref)
  }
  return { collections, submit, find, advance }
}

/* ---------------- event registrations ---------------- */

export interface Registration {
  ref: string
  eventId: string
  name: string
  phone: string
  people: number
  at: string
}

const registrations = persisted<Registration[]>('registrations', [])

export function useRegistrations() {
  const taken = (eventId: string) =>
    registrations.value.filter((r) => r.eventId === eventId).reduce((sum, r) => sum + r.people, 0)
  function register(r: Omit<Registration, 'ref' | 'at'>) {
    const ref = makeRef('REG', 88 + registrations.value.length, 2027)
    registrations.value.push({ ...r, ref, at: stamp() })
    useAudit().log('public', 'registered', ref)
    return ref
  }
  return { registrations, taken, register }
}

/* ---------------- facility bookings ---------------- */

export interface Booking {
  ref: string
  facility: FacilityKey
  date: string
  slot: 'morning' | 'noon'
  people: number
  purpose: string
  name: string
  phone: string
  at: string
  status?: 'pending' | 'confirmed' | 'declined'
  seed?: boolean
}

const bookings = persisted<Booking[]>('bookings', [])

export function useBookings() {
  function submit(b: Omit<Booking, 'ref' | 'at' | 'status'>) {
    const ref = makeRef('BK', 41 + bookings.value.length, Number(b.date.slice(0, 4)) || undefined)
    bookings.value.push({ ...b, ref, at: stamp(), status: 'pending' })
    useAudit().log('public', 'bookingRequested', ref)
    return ref
  }
  function decide(ref: string, status: 'confirmed' | 'declined') {
    const b = bookings.value.find((x) => x.ref === ref)
    if (!b) return
    b.status = status
    useAudit().log('operator', status === 'confirmed' ? 'bookingConfirmed' : 'bookingDeclined', ref)
  }
  return { bookings, submit, decide }
}

/* ---------------- contact messages ---------------- */

const messages = persisted<{ ref: string; at: string }[]>('messages', [])

export function useMessages() {
  function send() {
    const ref = makeRef('MSG', 305 + messages.value.length)
    messages.value.push({ ref, at: stamp() })
    return ref
  }
  return { send }
}
