import type { L10n } from '@/composables/useLocalized'
import type { MaterialKey } from './materials'
import type { RKey } from './rs'
import type { CategoryKey } from './categories'
import type { WorkshopKey } from './workshops'

export interface ProductMaterial {
  key: MaterialKey
  /** the specific material, e.g. "reclaimed palm wood" */
  label: L10n
  pct: number
}

export interface Product {
  id: string
  name: L10n
  category: CategoryKey
  workshop: WorkshopKey
  /** JOD */
  price: number
  /** 1 = one-of-a-kind */
  stock: number
  image: string
  imagePosition?: string
  /** listed in the fixed material order; shares sum to 100 */
  materials: ProductMaterial[]
  kgSaved: number
  r: RKey
  source: L10n
}

/** Synthetic catalogue for the demo — names, prices and figures are illustrative. */
export const PRODUCTS: Product[] = [
  {
    id: 'p-hat-lamp',
    name: { ar: 'مصباح «القبّعة»', en: '“Qubbaa” top-hat lamp' },
    category: 'lighting',
    workshop: 'wood',
    price: 38,
    stock: 1,
    image: 'images/prod-hat-lamp.webp',
    imagePosition: '50% 30%',
    materials: [
      { key: 'wood', label: { ar: 'صندوق خشبي مُستعاد', en: 'Reclaimed wooden box' }, pct: 40 },
      { key: 'textile', label: { ar: 'قبّعة لباد قديمة', en: 'Vintage felt hat' }, pct: 35 },
      { key: 'metal', label: { ar: 'قفص نحاسي ونظّارات', en: 'Brass cage and goggles' }, pct: 25 },
    ],
    kgSaved: 2.8,
    r: 'repurpose',
    source: { ar: 'مستودع أزياء مسرحي متبرَّع به', en: 'A donated theatre costume store' },
  },
  {
    id: 'p-pallet-sofa',
    name: { ar: 'أريكة «تالا» الخارجية', en: '“Tala” outdoor sofa' },
    category: 'furniture',
    workshop: 'wood',
    price: 165,
    stock: 1,
    image: 'images/prod-pallet-sofa.webp',
    imagePosition: '40% 60%',
    materials: [
      { key: 'wood', label: { ar: 'خشب منصّات الميناء', en: 'Port pallet timber' }, pct: 78 },
      { key: 'textile', label: { ar: 'مفارش فنادق', en: 'Hotel linens' }, pct: 22 },
    ],
    kgSaved: 31,
    r: 'remanufacture',
    source: { ar: 'ميناء العقبة وفنادق خليج تالا', en: 'Aqaba port and Tala Bay hotels' },
  },
  {
    id: 'p-ceramic-set',
    name: { ar: 'طقم «مدّ»', en: '“Madd” tableware set' },
    category: 'ceramics',
    workshop: 'ceramics',
    price: 22,
    stock: 4,
    image: 'images/prod-ceramic-set.webp',
    imagePosition: '50% 55%',
    materials: [{ key: 'glass', label: { ar: 'زجاج مُعاد صهره', en: 'Remelted glass' }, pct: 100 }],
    kgSaved: 2.4,
    r: 'recycle',
    source: { ar: 'زجاجات منازل حي الشلالة', en: 'Household bottles from Al-Shallaleh' },
  },
  {
    id: 'p-stool',
    name: { ar: 'مقعد «جذع»', en: '“Jith’” live-edge stool' },
    category: 'furniture',
    workshop: 'wood',
    price: 55,
    stock: 1,
    image: 'images/prod-stool.webp',
    imagePosition: '50% 40%',
    materials: [{ key: 'wood', label: { ar: 'خشب شجرة أُزيلت لأعمال بناء', en: 'Timber from a tree felled for construction' }, pct: 100 }],
    kgSaved: 7.5,
    r: 'repurpose',
    source: { ar: 'موقع إنشاءات في منطقة العقبة', en: 'A construction site in the Aqaba zone' },
  },
  {
    id: 'p-tote',
    name: { ar: 'حقيبة «مرسى»', en: '“Marsa” sailcloth tote' },
    category: 'textiles',
    workshop: 'textiles',
    price: 14.5,
    stock: 12,
    image: 'images/prod-canvas-tote.webp',
    imagePosition: '50% 45%',
    materials: [
      { key: 'textile', label: { ar: 'قماش أشرعة', en: 'Sailcloth' }, pct: 92 },
      { key: 'metal', label: { ar: 'حلقات معدنية', en: 'Metal rings' }, pct: 8 },
    ],
    kgSaved: 1.1,
    r: 'repurpose',
    source: { ar: 'نادي الشراع في العقبة', en: 'The Aqaba sailing club' },
  },
  {
    id: 'p-denim',
    name: { ar: 'جينز «ربيع» المطرّز', en: '“Rabee” embroidered jeans' },
    category: 'textiles',
    workshop: 'textiles',
    price: 19,
    stock: 2,
    image: 'images/prod-denim-crochet.webp',
    imagePosition: '50% 50%',
    materials: [{ key: 'textile', label: { ar: 'دنيم وخيوط متبرَّع بها', en: 'Donated denim and yarn' }, pct: 100 }],
    kgSaved: 0.9,
    r: 'refurbish',
    source: { ar: 'حملة تبرّع بالملابس في المدارس', en: 'A school clothing drive' },
  },
  {
    id: 'p-bowls',
    name: { ar: 'أوعية «شِعاب»', en: '“Shiaab” reef bowls' },
    category: 'ceramics',
    workshop: 'ceramics',
    price: 9,
    stock: 9,
    image: 'images/prod-bowls.webp',
    imagePosition: '50% 50%',
    materials: [
      { key: 'glass', label: { ar: 'زجاج مكسور', en: 'Broken glass' }, pct: 70 },
      { key: 'plastic', label: { ar: 'قوالب مُعادة', en: 'Reused moulds' }, pct: 30 },
    ],
    kgSaved: 1.8,
    r: 'recycle',
    source: { ar: 'مطاعم الكورنيش', en: 'Corniche restaurants' },
  },
  {
    id: 'p-tins',
    name: { ar: 'أصص «رمل» الملوّنة', en: '“Raml” painted planters' },
    category: 'crafts',
    workshop: 'metal',
    price: 6.5,
    stock: 18,
    image: 'images/prod-painted-tins.webp',
    imagePosition: '50% 60%',
    materials: [
      { key: 'plastic', label: { ar: 'طلاء وأغطية', en: 'Paint and lids' }, pct: 15 },
      { key: 'metal', label: { ar: 'علب صفيح', en: 'Tin cans' }, pct: 85 },
    ],
    kgSaved: 0.6,
    r: 'reuse',
    source: { ar: 'مطابخ فنادق العقبة', en: 'Aqaba hotel kitchens' },
  },
]

export const productById = (id: string) => PRODUCTS.find((p) => p.id === id)

/** The three pieces the home vessel rotates through, each made by a different R. */
export const HERO_PIECES = ['p-hat-lamp', 'p-pallet-sofa', 'p-ceramic-set']
