import { persisted } from './persist'
import { useAudit, type Actor } from './useAudit'
import type { L10n } from '@/composables/useLocalized'

export interface Promo {
  code: string
  pct: number
  active: boolean
  label: L10n
}

/** A featured collection shown in the market, with the code that goes with it. */
export const FEATURED = {
  title: { ar: 'مجموعة «من البحر»', en: 'The “From the sea” collection' },
  text: {
    ar: 'قطع صُنعت من أشرعة المراسي وزجاج مطاعم الكورنيش. استخدم الرمز SAILS15 لخصم 15٪ على طلبك.',
    en: 'Pieces made from marina sails and Corniche restaurant glass. Use the code SAILS15 for 15% off your order.',
  },
  products: ['p-tote', 'p-bowls', 'p-ceramic-set', 'p-denim'],
  code: 'SAILS15',
}

const promos = persisted<Promo[]>('promos', [
  { code: 'CIRCULAR10', pct: 10, active: true, label: { ar: 'خصم الاقتصاد الدائري', en: 'Circular economy discount' } },
  { code: 'SAILS15', pct: 15, active: true, label: { ar: 'عرض مجموعة «من البحر»', en: '“From the sea” collection offer' } },
  { code: 'WELCOME5', pct: 5, active: false, label: { ar: 'ترحيب بالعملاء الجدد', en: 'Welcome offer' } },
])

export function usePromotions() {
  const { log } = useAudit()
  const find = (code: string) => promos.value.find((p) => p.code === code.trim().toUpperCase() && p.active)
  function toggle(code: string, by: Actor) {
    const p = promos.value.find((x) => x.code === code)
    if (!p) return
    p.active = !p.active
    log(by, 'promoToggle', code, p.active ? 'on' : 'off')
  }
  function create(promo: Promo, by: Actor) {
    if (promos.value.some((p) => p.code === promo.code)) return false
    promos.value.push(promo)
    log(by, 'promoCreate', promo.code, `${promo.pct}%`)
    return true
  }
  return { promos, find, toggle, create }
}
