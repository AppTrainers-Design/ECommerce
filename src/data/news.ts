import type { L10n } from '@/composables/useLocalized'

export type NewsKind = 'news' | 'article'

export interface NewsItem {
  id: string
  kind: NewsKind
  date: string
  title: L10n
  excerpt: L10n
  image: string
  imagePosition?: string
  /** articles only: reading time in minutes */
  readMin?: number
}

/** Sample news and articles for the demo — events, figures and dates are illustrative. */
export const NEWS: NewsItem[] = [
  {
    id: 'n-sailcloth-cohort',
    kind: 'news',
    date: '2026-11-24',
    title: {
      ar: 'تخريج أولى دفعات «قماش الأشرعة» في ورشة الخياطة',
      en: 'The first “sailcloth” cohort graduates from the textiles workshop',
    },
    excerpt: {
      ar: 'أنهت ثماني عشرة متدرّبة من العقبة دورة الأسابيع الستة، وصنعن أولى حقائب «مرسى» من أشرعة قوارب متقاعدة، وهي معروضة الآن في سوق المركز.',
      en: 'Eighteen trainees from Aqaba completed the six-week course and made the first “Marsa” totes from retired boat sails, now on sale in the Centre’s market.',
    },
    image: 'images/ws-sewing-machine.webp',
    imagePosition: '50% 55%',
  },
  {
    id: 'n-repair-day',
    kind: 'news',
    date: '2026-11-12',
    title: { ar: 'يوم الإصلاح المفتوح يعيد 43 جهازاً إلى العمل', en: 'Open repair day puts 43 devices back to work' },
    excerpt: {
      ar: 'حمل الزوّار أجهزتهم المعطّلة إلى ورشة إصلاح الأجهزة، وخرج معظمهم بها وهي تعمل، ومعهم مهارة جديدة.',
      en: 'Visitors brought broken devices to the repair workshop, and most left with them working again, plus a new skill.',
    },
    image: 'images/ws-electronics.webp',
  },
  {
    id: 'a-recycle-or-repurpose',
    kind: 'article',
    date: '2026-11-05',
    title: { ar: 'إعادة التدوير أم إعادة التوظيف؟ الفرق في مصباح واحد', en: 'Recycle or repurpose? The difference, in one lamp' },
    excerpt: {
      ar: 'تعيد إعادة التدوير المادة إلى خامها، أما إعادة التوظيف فتمنحها عملاً جديداً كما هي. نشرح الفرق عبر مصباح «القبّعة».',
      en: 'Recycling returns a material to raw stock; repurposing gives it a new job as it is. We explain the difference through the “Qubbaa” lamp.',
    },
    image: 'images/prod-hat-lamp.webp',
    imagePosition: '50% 30%',
    readMin: 4,
  },
  {
    id: 'n-sails-campaign',
    kind: 'news',
    date: '2026-10-28',
    title: { ar: 'حملة لجمع الأشرعة القديمة من مراسي العقبة', en: 'A campaign to collect old sails from Aqaba’s marinas' },
    excerpt: {
      ar: 'بالتعاون مع أصحاب القوارب، جمعت فرق المركز أشرعة متقاعدة ستتحوّل إلى حقائب ومظلّات.',
      en: 'Working with boat owners, the Centre’s teams collected retired sails that will become bags and shades.',
    },
    image: 'images/coast-dock.webp',
  },
]
