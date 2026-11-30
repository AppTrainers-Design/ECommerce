import type { L10n } from '@/composables/useLocalized'

export interface Publication {
  id: string
  kind: 'report' | 'guide' | 'learning'
  title: L10n
  desc: L10n
  /** a PDF under public/docs */
  file: string
  pages: number
  date: string
}

/** Downloadable documents for the demo (sample content, generated for the prototype). */
export const PUBLICATIONS: Publication[] = [
  {
    id: 'impact-q4',
    kind: 'report',
    title: { ar: 'تقرير الأثر الربعي · الربع الرابع 2026', en: 'Quarterly impact report · Q4 2026' },
    desc: { ar: 'الموادّ المحوَّلة عن المكبّ والانبعاثات المتجنَّبة والقطع المصنوعة، كما يعتمدها نظام RT-CMS.', en: 'Material diverted from landfill, emissions avoided and pieces made, as verified by RT-CMS.' },
    file: 'docs/ccec-impact-report-q4-2026.pdf',
    pages: 1,
    date: '2026-11-28',
  },
  {
    id: 'sorting-guide',
    kind: 'guide',
    title: { ar: 'دليل فرز الموادّ في البيت', en: 'Sorting materials at home: a guide' },
    desc: { ar: 'ما نقبله وما لا نقبله، وكيف تجهّز موادّك قبل طلب الجمع.', en: 'What we accept and what we don’t, and how to prepare your materials before a pickup.' },
    file: 'docs/ccec-sorting-guide.pdf',
    pages: 1,
    date: '2026-10-20',
  },
  {
    id: '9r-card',
    kind: 'learning',
    title: { ar: 'بطاقة سُلَّم الـ9R التعليمية', en: 'The 9R ladder: a learning card' },
    desc: { ar: 'الدرجات العشر من الرفض إلى الاسترداد، مع مثال من ورش المركز لكل درجة؛ للمدارس والورش التوعوية.', en: 'The ten rungs from refuse to recover, each with an example from the Centre’s workshops; for schools and awareness sessions.' },
    file: 'docs/ccec-9r-ladder-card.pdf',
    pages: 1,
    date: '2026-11-05',
  },
]
