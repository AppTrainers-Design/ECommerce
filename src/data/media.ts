import type { L10n } from '@/composables/useLocalized'

export interface Photo {
  src: string
  caption: L10n
  position?: string
}

export interface Film {
  id: string
  title: L10n
  /** m:ss */
  duration: string
  poster: string
  src: string
}

/** Photo album for the demo — representative stock photography (see CREDITS.md). */
export const PHOTOS: Photo[] = [
  {
    src: 'images/ws-threads.webp',
    caption: { ar: 'خيوط وبقايا أقمشة تنتظر قطعتها التالية في ورشة الخياطة', en: 'Threads and offcuts waiting for their next piece in the textiles workshop' },
  },
  {
    src: 'images/ws-clay.webp',
    caption: { ar: 'تشكيل الطين المحلي في ورشة الخزف', en: 'Shaping local clay in the ceramics workshop' },
  },
  {
    src: 'images/prod-bowls.webp',
    caption: { ar: 'أوعية «شِعاب» قبل التغليف', en: 'The “Shiaab” bowls before packing' },
  },
  {
    src: 'images/coast-resort.webp',
    caption: { ar: 'العقبة على البحر الأحمر؛ من فنادقها تصل مفارش وأقمشة كثيرة', en: 'Aqaba on the Red Sea; many of the linens and fabrics come from its hotels' },
  },
  {
    src: 'images/ws-metal.webp',
    caption: { ar: 'قصّ الخردة المعدنية في ورشة المعادن', en: 'Cutting scrap in the metalwork shop' },
  },
  {
    src: 'images/prod-denim-crochet.webp',
    caption: { ar: 'جينز «ربيع» بعد التجديد والتطريز', en: 'The “Rabee” jeans after refurbishing and embroidery' },
  },
  {
    src: 'images/prod-canvas-tote.webp',
    caption: { ar: 'حقيبة «مرسى» من قماش الأشرعة', en: 'The “Marsa” tote, cut from sailcloth' },
  },
  {
    src: 'images/prod-ceramic-set.webp',
    caption: { ar: 'طقم «مدّ» من زجاج أُعيد صهره', en: 'The “Madd” set, from remelted glass' },
  },
]

/** Short illustrative films rendered from the demo photographs; replaced by the Centre's own footage. */
export const FILMS: Film[] = [
  {
    id: 'film-workshops',
    title: { ar: 'جولة في الورش السبع', en: 'A tour of the seven workshops' },
    duration: '0:21',
    poster: 'images/ws-wood.webp',
    src: 'media/film-workshops.webm',
  },
  {
    id: 'film-pallet',
    title: { ar: 'من منصّة شحن إلى أريكة', en: 'From a shipping pallet to a sofa' },
    duration: '0:16',
    poster: 'images/prod-pallet-sofa.webp',
    src: 'media/film-pallet.webm',
  },
]
