import type { L10n } from '@/composables/useLocalized'

export type CategoryKey = 'furniture' | 'lighting' | 'textiles' | 'ceramics' | 'electronics' | 'crafts'

export interface Category {
  key: CategoryKey
  name: L10n
  desc: L10n
  count: number
  thumbs: string[]
  /** place strata: each department is a poured layer, lighter on top, deeper below */
  band: string
  ink: string
}

export const CATEGORIES: Category[] = [
  {
    key: 'furniture',
    name: { ar: 'الأثاث', en: 'Furniture' },
    desc: { ar: 'مقاعد وطاولات ورفوف من خشب المنصّات والنخيل', en: 'Seats, tables and shelves from pallet and palm wood' },
    count: 86,
    thumbs: ['images/prod-pallet-sofa.webp', 'images/prod-stool.webp', 'images/prod-pallet-bench.webp'],
    band: 'var(--color-sand-200)',
    ink: 'var(--color-sea-800)',
  },
  {
    key: 'lighting',
    name: { ar: 'الإنارة', en: 'Lighting' },
    desc: { ar: 'مصابيح من قطع أجهزة وأقمشة وأخشاب مستعادة', en: 'Lamps from device parts, fabrics and reclaimed wood' },
    count: 42,
    thumbs: ['images/prod-hat-lamp.webp'],
    band: 'var(--color-sand-400)',
    ink: 'var(--color-sea-900)',
  },
  {
    key: 'textiles',
    name: { ar: 'المنسوجات والأزياء', en: 'Textiles & fashion' },
    desc: { ar: 'حقائب وملابس من أشرعة ومفارش فنادق وأقمشة متبرَّع بها', en: 'Bags and clothing from sails, hotel linens and donated fabric' },
    count: 64,
    thumbs: ['images/prod-canvas-tote.webp', 'images/prod-denim-crochet.webp', 'images/ws-threads.webp'],
    band: 'var(--color-ochre-500)',
    ink: 'var(--color-sea-900)',
  },
  {
    key: 'ceramics',
    name: { ar: 'الخزف والزجاج', en: 'Ceramics & glass' },
    desc: { ar: 'أوانٍ وأطقم من زجاج مُعاد صهره وطين محلي', en: 'Vessels and sets from remelted glass and local clay' },
    count: 57,
    thumbs: ['images/prod-ceramic-set.webp', 'images/prod-bowls.webp'],
    band: 'var(--color-lagoon-600)',
    ink: '#FFFFFF',
  },
  {
    key: 'electronics',
    name: { ar: 'الأجهزة المُجدَّدة', en: 'Refurbished devices' },
    desc: { ar: 'حواسيب وأجهزة صغيرة مُجدَّدة بضمان المركز', en: 'Computers and small devices, refurbished with a Centre warranty' },
    count: 38,
    thumbs: ['images/ws-electronics.webp'],
    band: 'var(--color-sea-800)',
    ink: '#FFFFFF',
  },
  {
    key: 'crafts',
    name: { ar: 'الحِرف والهدايا', en: 'Crafts & gifts' },
    desc: { ar: 'هدايا وتذكارات من صنع متدرّبي المركز', en: 'Gifts and keepsakes made by the Centre’s trainees' },
    count: 25,
    thumbs: ['images/prod-painted-tins.webp'],
    band: 'var(--color-sea-900)',
    ink: '#FFFFFF',
  },
]

export const TOTAL_PIECES = CATEGORIES.reduce((sum, c) => sum + c.count, 0)
