import { computed } from 'vue'
import { persisted } from './persist'
import { productById } from '@/data/products'

export interface CartLine {
  id: string
  qty: number
  /** colour or option, for products that have variants */
  variant?: string
}

const lines = persisted<CartLine[]>('cart', [])
/** pieces already ordered in this browser, so a one-of-a-kind piece can never sell twice */
const sold = persisted<Record<string, number>>('sold', {})

const lineKey = (line: CartLine) => (line.variant ? `${line.id}:${line.variant}` : line.id)

export function useCart() {
  const count = computed(() => lines.value.reduce((sum, line) => sum + line.qty, 0))

  const available = (id: string) => Math.max(0, (productById(id)?.stock ?? 0) - (sold.value[id] ?? 0))
  const qtyOf = (id: string) => lines.value.filter((line) => line.id === id).reduce((sum, line) => sum + line.qty, 0)

  /** Stock is respected across variants, so a one-of-a-kind piece can never be added twice. */
  const canAdd = (id: string) => qtyOf(id) < available(id)

  function add(id: string, variant?: string, qty = 1) {
    let added = 0
    for (let i = 0; i < qty && canAdd(id); i++) {
      const line = lines.value.find((l) => l.id === id && l.variant === variant)
      if (line) line.qty++
      else lines.value.push({ id, qty: 1, variant })
      added++
    }
    return added > 0
  }

  function setQty(key: string, qty: number) {
    const line = lines.value.find((l) => lineKey(l) === key)
    if (!line) return
    const others = qtyOf(line.id) - line.qty
    line.qty = Math.max(1, Math.min(qty, available(line.id) - others))
  }

  function remove(key: string) {
    lines.value = lines.value.filter((l) => lineKey(l) !== key)
  }

  const subtotal = computed(() =>
    lines.value.reduce((sum, line) => sum + (productById(line.id)?.price ?? 0) * line.qty, 0),
  )
  const kgSaved = computed(() =>
    lines.value.reduce((sum, line) => sum + (productById(line.id)?.kgSaved ?? 0) * line.qty, 0),
  )

  /** Called when an order is placed: the pieces leave the market and the cart empties. */
  function checkout() {
    for (const line of lines.value) sold.value[line.id] = (sold.value[line.id] ?? 0) + line.qty
    const ordered = lines.value.map((l) => ({ ...l }))
    lines.value = []
    return ordered
  }

  const soldOf = (id: string) => sold.value[id] ?? 0
  /** A cancelled or returned order puts its pieces back on sale. */
  function restock(ordered: CartLine[]) {
    for (const l of ordered) sold.value[l.id] = Math.max(0, (sold.value[l.id] ?? 0) - l.qty)
  }

  return { lines, count, qtyOf, canAdd, add, setQty, remove, subtotal, kgSaved, available, soldOf, restock, checkout, lineKey }
}
