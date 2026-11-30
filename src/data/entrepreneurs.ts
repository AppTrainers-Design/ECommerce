import type { L10n } from '@/composables/useLocalized'
import type { MaterialKey } from './materials'
import type { WorkshopKey } from './workshops'

/** A project incubated by the Centre. The key matches its vendor application in the admin panel. */
export interface Entrepreneur {
  key: string
  name: L10n
  tagline: L10n
  story: L10n[]
  materials: MaterialKey[]
  /** the Centre workshop they work from */
  workshop: WorkshopKey
  image: string
  /** catalogue ids of their pieces in the market */
  products: string[]
}

/** Synthetic profiles for the demo; a project appears on the public page once the operator approves it. */
export const ENTREPRENEURS: Entrepreneur[] = [
  {
    key: 'marsa',
    name: { ar: 'استوديو مرسى للخياطة', en: 'Marsa Sewing Studio' },
    tagline: { ar: 'حقائب وملابس من أشرعة العقبة المتقاعدة', en: 'Bags and clothing from Aqaba’s retired sails' },
    story: [
      {
        ar: 'بدأ الاستوديو بفكرة خرجت من دورة «قماش الأشرعة» في ورشة الخياطة: أن تبقى الأشرعة التي أبحرت في خليج العقبة قريبة من البحر، ولكن على أكتاف الناس.',
        en: 'The studio began with an idea from the “sailcloth” course in the textiles workshop: to keep the sails that crossed the Gulf of Aqaba close to the sea, now on people’s shoulders.',
      },
      {
        ar: 'يعمل الفريق من ورشة الخياطة في المركز، ويستلم الأشرعة من بنك الموادّ موثّقة بمصدرها، فتحمل كل قطعة سجلّها إلى السوق.',
        en: 'The team works from the Centre’s textiles workshop and receives sails from the materials bank with their source recorded, so every piece carries its record to the market.',
      },
    ],
    materials: ['textile', 'metal'],
    workshop: 'textiles',
    image: 'images/prod-canvas-tote.webp',
    products: ['p-tote', 'p-denim'],
  },
  {
    key: 'nakhla',
    name: { ar: 'ورشة «نخلة» للأثاث', en: '“Nakhla” furniture shop' },
    tagline: { ar: 'أثاث من جذوع النخيل وسعفها بعد التقليم', en: 'Furniture from palm trunks and fronds after pruning' },
    story: [
      {
        ar: 'كل موسم تقليم في العقبة يخلّف جذوعاً وسعفاً تذهب إلى المكبّ. يحوّلها المشروع إلى مقاعد وطاولات خفيفة تناسب الحدائق والشرفات.',
        en: 'Every pruning season in Aqaba leaves trunks and fronds bound for landfill. The project turns them into light seats and tables for gardens and balconies.',
      },
      {
        ar: 'يستخدم المشروع أدوات ورشة النجارة والأثاث في المركز، ويتعلّم التسعير والتسويق ضمن برنامج الاحتضان.',
        en: 'It uses the tools of the Centre’s woodwork shop and learns pricing and marketing through the incubation programme.',
      },
    ],
    materials: ['wood'],
    workshop: 'wood',
    image: 'images/ws-carving.webp',
    products: [],
  },
  {
    key: 'rimal',
    name: { ar: 'مشروع «رِمال» للحِرف', en: '“Rimal” crafts project' },
    tagline: { ar: 'تذكارات من زجاج مُعاد صهره بألوان الصحراء والبحر', en: 'Keepsakes from remelted glass in desert and sea colours' },
    story: [
      {
        ar: 'يجمع المشروع قوارير المطاعم الزجاجية ويصهرها في ورشة الخزف والزجاج، ويصنع منها تذكارات صغيرة يحملها زوّار العقبة معهم.',
        en: 'The project collects glass bottles from restaurants, remelts them in the ceramics and glass workshop, and makes small keepsakes that visitors take home from Aqaba.',
      },
    ],
    materials: ['glass'],
    workshop: 'ceramics',
    image: 'images/ws-pottery-wheel.webp',
    products: [],
  },
]
