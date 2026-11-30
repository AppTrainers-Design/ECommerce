import type { L10n } from '@/composables/useLocalized'

export type WorkshopKey = 'wood' | 'textiles' | 'ceramics' | 'electronics' | 'metal' | 'plastics' | 'design'

export interface Workshop {
  key: WorkshopKey
  name: L10n
  makes: L10n
  takes: L10n
  products: number
  image: string
}

/** Seven vocational workshops (RFP §1). Names are indicative until requirements validation. */
export const WORKSHOPS: Workshop[] = [
  {
    key: 'wood',
    name: { ar: 'النجارة والأثاث', en: 'Woodwork & furniture' },
    makes: { ar: 'أثاث ورفوف ومصابيح', en: 'Furniture, shelving and lamps' },
    takes: { ar: 'منصّات شحن، خشب نخيل، أثاث تالف', en: 'Shipping pallets, palm wood, broken furniture' },
    products: 86,
    image: 'images/ws-wood.webp',
  },
  {
    key: 'textiles',
    name: { ar: 'الخياطة والأزياء', en: 'Textiles & fashion' },
    makes: { ar: 'حقائب وملابس ومفروشات', en: 'Bags, clothing and soft furnishings' },
    takes: { ar: 'أشرعة، مفارش فنادق، ملابس متبرَّع بها', en: 'Sails, hotel linens, donated clothing' },
    products: 64,
    image: 'images/ws-sewing.webp',
  },
  {
    key: 'ceramics',
    name: { ar: 'الخزف والزجاج', en: 'Ceramics & glass' },
    makes: { ar: 'أوانٍ وأطقم ومزهريات', en: 'Vessels, sets and vases' },
    takes: { ar: 'زجاج مكسور، قوارير، طين محلي', en: 'Broken glass, bottles, local clay' },
    products: 57,
    image: 'images/ws-clay.webp',
  },
  {
    key: 'electronics',
    name: { ar: 'إصلاح الأجهزة', en: 'Device repair' },
    makes: { ar: 'حواسيب وأجهزة صغيرة مُجدَّدة', en: 'Refurbished computers and small devices' },
    takes: { ar: 'حواسيب، هواتف، أجهزة منزلية معطّلة', en: 'Computers, phones, broken appliances' },
    products: 38,
    image: 'images/ws-electronics.webp',
  },
  {
    key: 'metal',
    name: { ar: 'المعادن', en: 'Metalwork' },
    makes: { ar: 'إطارات وأدوات وقطع ديكور', en: 'Frames, tools and décor' },
    takes: { ar: 'علب، خردة، تجهيزات قديمة', en: 'Cans, scrap, old fittings' },
    products: 31,
    image: 'images/ws-metal.webp',
  },
  {
    key: 'plastics',
    name: { ar: 'إعادة تدوير البلاستيك', en: 'Plastics recycling' },
    makes: { ar: 'ألواح وأصص وقطع مقاعد', en: 'Boards, planters and seat parts' },
    takes: { ar: 'قوارير وأغطية وعبوات نظيفة', en: 'Clean bottles, caps and containers' },
    products: 19,
    image: 'images/ws-plastics.webp',
  },
  {
    key: 'design',
    name: { ar: 'التصميم والحِرف', en: 'Design & crafts' },
    makes: { ar: 'هدايا وتذكارات وقطع فنية', en: 'Gifts, keepsakes and art pieces' },
    takes: { ar: 'ورق، كرتون، بقايا الورش الأخرى', en: 'Paper, cardboard, offcuts from other workshops' },
    products: 17,
    image: 'images/ws-threads.webp',
  },
]

export const workshopByKey = (key: WorkshopKey) => WORKSHOPS.find((w) => w.key === key)!
