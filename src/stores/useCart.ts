import { computed } from 'vue'
import { persisted } from './persist'
import { productById } from '@/data/products'

export interface CartLine {
  id: string
  qty: number
}

const lines = persisted<CartLine[]>('cart', [])

export function useCart() {
  const count = computed(() => lines.value.reduce((sum, line) => sum + line.qty, 0))

  const qtyOf = (id: string) => lines.value.find((line) => line.id === id)?.qty ?? 0

  /** Stock is respected, so a one-of-a-kind piece can never be added twice. */
  const canAdd = (id: string) => {
    const product = productById(id)
    return !!product && qtyOf(id) < product.stock
  }

  function add(id: string) {
    if (!canAdd(id)) return false
    const line = lines.value.find((l) => l.id === id)
    if (line) line.qty++
    else lines.value.push({ id, qty: 1 })
    return true
  }

  return { lines, count, qtyOf, canAdd, add }
}
