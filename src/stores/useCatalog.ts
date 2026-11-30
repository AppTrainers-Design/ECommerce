import { persisted } from './persist'
import { useAudit, type Actor } from './useAudit'
import { PRODUCTS } from '@/data/products'
import type { L10n } from '@/composables/useLocalized'

/**
 * Edits made in the admin panel. They are written onto the shared catalogue objects,
 * so the public pages show the new name, price and stock the next time they render.
 */
interface Patch {
  name?: L10n
  price?: number
  stock?: number
}

const overrides = persisted<Record<string, Patch>>('catalog', {})

export function applyCatalogOverrides() {
  for (const p of PRODUCTS) {
    const o = overrides.value[p.id]
    if (!o) continue
    if (o.name) p.name = { ...o.name }
    if (o.price !== undefined) p.price = o.price
    if (o.stock !== undefined) p.stock = o.stock
  }
}

export function useCatalog() {
  const { log } = useAudit()
  function save(id: string, patch: Patch, by: Actor) {
    overrides.value[id] = { ...overrides.value[id], ...patch }
    applyCatalogOverrides()
    log(by, 'productEdit', id, [patch.price !== undefined ? `price ${patch.price}` : '', patch.stock !== undefined ? `stock ${patch.stock}` : ''].filter(Boolean).join(' · '))
  }
  return { save }
}
