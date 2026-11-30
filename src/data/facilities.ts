import type { L10n } from '@/composables/useLocalized'

export type FacilityKey = 'hall' | 'bank' | 'training' | 'lab' | 'showroom' | 'sccp'

export interface Facility {
  key: FacilityKey
  /** number shown on the plan and in the list */
  n: number
  name: L10n
  /** label on the plan */
  short: L10n
  desc: L10n
  facts: L10n[]
  image: string
  bookable?: boolean
  planned?: boolean
}

/** The Centre's spaces. Names, capacities and layout are indicative until requirements validation. */
export const FACILITIES: Facility[] = [
  {
    key: 'hall',
    n: 1,
    name: { ar: 'قاعة الورش السبع', en: 'The seven-workshop hall' },
    short: { ar: 'قاعة الورش', en: 'Workshop hall' },
    desc: {
      ar: 'سبع ورش مجهّزة تحت سقف واحد، لكل مادة أدواتها وحِرفيّوها، ونوافذ تطلّ على العمل للزوّار.',
      en: 'Seven equipped workshops under one roof, each with its own tools and artisans, and viewing windows for visitors.',
    },
    facts: [
      { ar: '7 ورش', en: '7 workshops' },
      { ar: 'زيارات منظّمة للمدارس والوفود', en: 'Guided visits for schools and delegations' },
    ],
    image: 'images/ws-pottery-wheel.webp',
  },
  {
    key: 'bank',
    n: 2,
    name: { ar: 'بنك الموادّ ومحطة الفرز', en: 'Materials bank and sorting station' },
    short: { ar: 'بنك الموادّ', en: 'Materials bank' },
    desc: {
      ar: 'هنا تصل الموادّ وتُوزن وتُفرز وتُسجَّل، قبل أن تنتقل إلى الورش.',
      en: 'Where materials arrive and are weighed, sorted and logged before they move on to the workshops.',
    },
    facts: [
      { ar: 'استلام يومي', en: 'Daily intake' },
      { ar: 'مرتبط بتطبيق الجمع', en: 'Linked to the Collection App' },
    ],
    image: 'images/fac-materials-bank.webp',
  },
  {
    key: 'training',
    n: 3,
    name: { ar: 'قاعة التدريب', en: 'Training hall' },
    short: { ar: 'قاعة التدريب', en: 'Training hall' },
    desc: {
      ar: 'دورات قصيرة وورش عمل للشباب والنساء وأفراد المجتمع، مجهّزة للعرض والعمل اليدوي معاً.',
      en: 'Short courses and workshops for young people, women and the wider community, set up for talks and hands-on work alike.',
    },
    facts: [{ ar: '30 مقعداً', en: '30 seats' }],
    image: 'images/ev-craft-table.webp',
    bookable: true,
  },
  {
    key: 'lab',
    n: 4,
    name: { ar: 'مختبر الابتكار والريادة', en: 'Innovation and enterprise lab' },
    short: { ar: 'مختبر الابتكار', en: 'Innovation lab' },
    desc: {
      ar: 'مساحة عمل مشتركة لروّاد الأعمال الدائريين، فيها طابعة ثلاثية الأبعاد وأدوات للنماذج الأولية.',
      en: 'A shared workspace for circular entrepreneurs, with a 3D printer and prototyping tools.',
    },
    facts: [{ ar: '12 مكتباً', en: '12 desks' }],
    image: 'images/fac-lab.webp',
    bookable: true,
  },
  {
    key: 'showroom',
    n: 5,
    name: { ar: 'صالة العرض والمتجر', en: 'Showroom and shop' },
    short: { ar: 'صالة العرض', en: 'Showroom' },
    desc: {
      ar: 'تُعرض فيها منتجات الورش، وتُسلَّم منها طلبات السوق الإلكتروني، وتُقام فيها المعارض.',
      en: 'Shows the workshops’ products, hands over online orders for pickup, and hosts exhibitions.',
    },
    facts: [
      { ar: 'استلام الطلبات', en: 'Order pickup' },
      { ar: 'معارض دورية', en: 'Regular exhibitions' },
    ],
    image: 'images/fac-showroom.webp',
  },
  {
    key: 'sccp',
    n: 6,
    name: { ar: 'نقاط الجمع الفرعية', en: 'Satellite collection points' },
    short: { ar: 'نقاط الجمع', en: 'Collection points' },
    desc: {
      ar: 'ثلاث نقاط في أحياء العقبة تستقبل الموادّ قرب السكان، وترسلها إلى بنك الموادّ.',
      en: 'Three points across Aqaba’s neighbourhoods that take in materials close to home and pass them on to the materials bank.',
    },
    facts: [{ ar: '3 نقاط في الأحياء', en: '3 neighbourhood points' }],
    image: 'images/fac-collection-point.webp',
    planned: true,
  },
]
