import { persisted } from './persist'
import type { MaterialKey } from '@/data/materials'
import type { CartLine } from './useCart'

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
}

const orders = persisted<Order[]>('orders', [])

export function useOrders() {
  function place(order: Omit<Order, 'ref' | 'createdAt' | 'status' | 'history' | 'paid'>) {
    const ref = makeRef('ORD', 1207 + orders.value.length)
    // cash and transfer orders are confirmed by the team; card orders wait for the gateway
    const status: OrderStatus = 'placed'
    orders.value.push({ ...order, ref, createdAt: stamp(), paid: false, status, history: [{ status, at: stamp() }] })
    return ref
  }
  const find = (ref: string) => orders.value.find((o) => o.ref === ref)
  function markPaid(ref: string) {
    const o = find(ref)
    if (!o) return
    o.paid = true
    if (o.status === 'placed') advance(ref)
  }
  function setPayment(ref: string, payment: Order['payment']) {
    const o = find(ref)
    if (o) o.payment = payment
  }
  function advance(ref: string) {
    const o = find(ref)
    if (!o) return
    const next = ORDER_FLOW[ORDER_FLOW.indexOf(o.status) + 1]
    if (!next) return
    o.status = next
    o.history.push({ status: next, at: stamp() })
    if (next === 'completed' && o.payment === 'cod') o.paid = true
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
}

const collections = persisted<CollectionRequest[]>('collections', [])

export function useCollections() {
  function submit(req: Omit<CollectionRequest, 'ref' | 'createdAt' | 'status' | 'history'>) {
    const ref = makeRef('COL', 412 + collections.value.length)
    collections.value.push({ ...req, ref, createdAt: stamp(), status: 'received', history: [{ status: 'received', at: stamp() }] })
    return ref
  }
  const find = (ref: string) => collections.value.find((c) => c.ref === ref)
  function advance(ref: string) {
    const c = find(ref)
    if (!c) return
    const next = COLLECTION_FLOW[COLLECTION_FLOW.indexOf(c.status) + 1]
    if (!next) return
    c.status = next
    c.history.push({ status: next, at: stamp() })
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
    return ref
  }
  return { registrations, taken, register }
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
