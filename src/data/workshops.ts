import type { L10n } from '@/composables/useLocalized'
import type { RKey } from './rs'

export type WorkshopKey = 'wood' | 'textiles' | 'ceramics' | 'electronics' | 'metal' | 'plastics' | 'design'

export interface Workshop {
  key: WorkshopKey
  name: L10n
  makes: L10n
  takes: L10n
  products: number
  image: string
  /** a short paragraph for the Workshops page */
  desc: L10n
  equipment: L10n[]
  /** the 9R strategies the workshop practises most */
  rs: RKey[]
  /** a course or open session it runs */
  course: L10n
}

/** Seven vocational workshops (RFP §1). Names and details are indicative until requirements validation. */
export const WORKSHOPS: Workshop[] = [
  {
    key: 'wood',
    name: { ar: 'النجارة والأثاث', en: 'Woodwork & furniture' },
    makes: { ar: 'أثاث ورفوف ومصابيح', en: 'Furniture, shelving and lamps' },
    takes: { ar: 'منصّات شحن، خشب نخيل، أثاث تالف', en: 'Shipping pallets, palm wood, broken furniture' },
    products: 86,
    image: 'images/ws-wood.webp',
    desc: {
      ar: 'تستقبل الورشة منصّات الشحن وخشب النخيل والأثاث التالف، فتفكّكها وتنظّفها، ثم تعيد بناءها أثاثاً ومصابيح متينة تصلح للبيوت والفنادق.',
      en: 'The workshop takes in shipping pallets, palm wood and broken furniture, takes them apart and cleans them, then rebuilds them into sturdy furniture and lamps for homes and hotels.',
    },
    equipment: [
      { ar: 'منشار طاولة وأدوات تفكيك', en: 'Table saw and dismantling tools' },
      { ar: 'مخرطة خشب', en: 'Wood lathe' },
      { ar: 'غرفة صنفرة وتشطيب', en: 'Sanding and finishing room' },
    ],
    rs: ['remanufacture', 'repurpose', 'refurbish'],
    course: { ar: 'دورة تجديد الأثاث الخشبي (خمسة أيام)', en: 'Wooden furniture refurbishing (five days)' },
  },
  {
    key: 'textiles',
    name: { ar: 'الخياطة والأزياء', en: 'Textiles & fashion' },
    makes: { ar: 'حقائب وملابس ومفروشات', en: 'Bags, clothing and soft furnishings' },
    takes: { ar: 'أشرعة، مفارش فنادق، ملابس متبرَّع بها', en: 'Sails, hotel linens, donated clothing' },
    products: 64,
    image: 'images/ws-sewing.webp',
    desc: {
      ar: 'قماش الأشرعة ومفارش الفنادق والملابس المتبرَّع بها تصير هنا حقائب وملابس ومفروشات، تخيطها متدرّبات من العقبة.',
      en: 'Sailcloth, hotel linens and donated clothing become bags, clothes and soft furnishings here, sewn by trainees from Aqaba.',
    },
    equipment: [
      { ar: 'ماكينات خياطة صناعية', en: 'Industrial sewing machines' },
      { ar: 'طاولات قصّ وتفصيل', en: 'Cutting and pattern tables' },
      { ar: 'محطة غسيل وتعقيم الأقمشة', en: 'Fabric washing and sanitising station' },
    ],
    rs: ['refurbish', 'repurpose', 'reuse'],
    course: { ar: 'خياطة الحقائب من قماش الأشرعة', en: 'Sewing bags from sailcloth' },
  },
  {
    key: 'ceramics',
    name: { ar: 'الخزف والزجاج', en: 'Ceramics & glass' },
    makes: { ar: 'أوانٍ وأطقم ومزهريات', en: 'Vessels, sets and vases' },
    takes: { ar: 'زجاج مكسور، قوارير، طين محلي', en: 'Broken glass, bottles, local clay' },
    products: 57,
    image: 'images/ws-clay.webp',
    desc: {
      ar: 'يُطحن الزجاج المكسور ويُصهر من جديد، ويُشكَّل الطين المحلي أوانيَ وأطقماً للمائدة والضيافة.',
      en: 'Broken glass is crushed and remelted, and local clay is shaped into vessels and tableware.',
    },
    equipment: [
      { ar: 'فرن صهر الزجاج', en: 'Glass melting kiln' },
      { ar: 'دواليب الخزّاف', en: 'Potter’s wheels' },
      { ar: 'فرن حرق الخزف', en: 'Ceramic firing kiln' },
    ],
    rs: ['recycle', 'reduce'],
    course: { ar: 'أساسيات الخزف على الدولاب', en: 'Wheel-throwing basics' },
  },
  {
    key: 'electronics',
    name: { ar: 'إصلاح الأجهزة', en: 'Device repair' },
    makes: { ar: 'حواسيب وأجهزة صغيرة مُجدَّدة', en: 'Refurbished computers and small devices' },
    takes: { ar: 'حواسيب، هواتف، أجهزة منزلية معطّلة', en: 'Computers, phones, broken appliances' },
    products: 38,
    image: 'images/ws-electronics.webp',
    desc: {
      ar: 'تُفحص الحواسيب والهواتف والأجهزة المنزلية المعطّلة، فتُصلح أو تُجدَّد، وتُفكّك القطع التالفة لتستفيد منها الورش الأخرى.',
      en: 'Broken computers, phones and household appliances are tested, then repaired or refurbished; dead parts are taken apart for the other workshops.',
    },
    equipment: [
      { ar: 'محطات لحام وقياس', en: 'Soldering and test stations' },
      { ar: 'أدوات تشخيص الأعطال', en: 'Fault-diagnosis tools' },
      { ar: 'مخزن قطع الغيار المستعادة', en: 'Recovered spare-parts store' },
    ],
    rs: ['repair', 'refurbish', 'reuse'],
    course: { ar: 'يوم الإصلاح المفتوح', en: 'Open repair day' },
  },
  {
    key: 'metal',
    name: { ar: 'المعادن', en: 'Metalwork' },
    makes: { ar: 'إطارات وأدوات وقطع ديكور', en: 'Frames, tools and décor' },
    takes: { ar: 'علب، خردة، تجهيزات قديمة', en: 'Cans, scrap, old fittings' },
    products: 31,
    image: 'images/ws-metal.webp',
    desc: {
      ar: 'العلب والخردة والتجهيزات القديمة تُقصّ وتُلحم وتُشكَّل إطاراتٍ وأدواتٍ وقطعَ ديكور.',
      en: 'Cans, scrap and old fittings are cut, welded and shaped into frames, tools and décor.',
    },
    equipment: [
      { ar: 'معدّات لحام', en: 'Welding equipment' },
      { ar: 'مقصّات وثنّايات معادن', en: 'Metal shears and benders' },
      { ar: 'محطة طلاء', en: 'Painting station' },
    ],
    rs: ['repurpose', 'remanufacture'],
    course: { ar: 'مبادئ اللحام الآمن', en: 'Safe welding basics' },
  },
  {
    key: 'plastics',
    name: { ar: 'إعادة تدوير البلاستيك', en: 'Plastics recycling' },
    makes: { ar: 'ألواح وأصص وقطع مقاعد', en: 'Boards, planters and seat parts' },
    takes: { ar: 'قوارير وأغطية وعبوات نظيفة', en: 'Clean bottles, caps and containers' },
    products: 19,
    image: 'images/ws-plastics.webp',
    desc: {
      ar: 'تُفرز القوارير والأغطية النظيفة حسب نوعها ولونها، ثم تُفرم وتُكبس ألواحاً وأصصاً وقطعاً للمقاعد.',
      en: 'Clean bottles and caps are sorted by type and colour, then shredded and pressed into boards, planters and seat parts.',
    },
    equipment: [
      { ar: 'آلة فرم البلاستيك', en: 'Plastic shredder' },
      { ar: 'مكبس حراري للألواح', en: 'Heat press for boards' },
      { ar: 'قوالب حقن صغيرة', en: 'Small injection moulds' },
    ],
    rs: ['recycle', 'reduce'],
    course: { ar: 'من الغطاء إلى اللوح: ورشة للعائلات', en: 'From cap to board: a family workshop' },
  },
  {
    key: 'design',
    name: { ar: 'التصميم والحِرف', en: 'Design & crafts' },
    makes: { ar: 'هدايا وتذكارات وقطع فنية', en: 'Gifts, keepsakes and art pieces' },
    takes: { ar: 'ورق، كرتون، بقايا الورش الأخرى', en: 'Paper, cardboard, offcuts from other workshops' },
    products: 17,
    image: 'images/ws-threads.webp',
    desc: {
      ar: 'تجمع الورشة بقايا الورش الأخرى مع الورق والكرتون، وتصمّم منها هدايا وتذكارات تحمل هوية العقبة.',
      en: 'The workshop gathers offcuts from the other workshops with paper and cardboard, and designs gifts and keepsakes that carry Aqaba’s identity.',
    },
    equipment: [
      { ar: 'طاولات رسم وتصميم', en: 'Drawing and design tables' },
      { ar: 'قاطعة ليزر', en: 'Laser cutter' },
      { ar: 'مطبعة يدوية', en: 'Hand press' },
    ],
    rs: ['rethink', 'reuse', 'repurpose'],
    course: { ar: 'تصميم تذكار من بقايا الورش', en: 'Designing a keepsake from offcuts' },
  },
]

/** Seven poured strata, light sand on top to deep sea below, one per workshop in WORKSHOPS order. */
export const WORKSHOP_STRATA = [
  { bg: 'var(--color-sand-150)', ink: 'var(--color-sea-900)' },
  { bg: 'var(--color-sand-400)', ink: 'var(--color-sea-900)' },
  { bg: 'var(--color-ochre-500)', ink: 'var(--color-sea-900)' },
  { bg: 'var(--color-lagoon-200)', ink: 'var(--color-sea-900)' },
  { bg: 'var(--color-lagoon-600)', ink: '#FFFFFF' },
  { bg: 'var(--color-sea-800)', ink: '#FFFFFF' },
  { bg: 'var(--color-sea-950)', ink: '#FFFFFF' },
]

export const workshopByKey = (key: WorkshopKey) => WORKSHOPS.find((w) => w.key === key)!
