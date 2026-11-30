import type { L10n } from '@/composables/useLocalized'

export interface OpenCall {
  id: string
  title: L10n
  text: L10n
  deadline: string
}

/** Sample announcements for the Innovation and Entrepreneurship section. */
export const OPEN_CALLS: OpenCall[] = [
  {
    id: 'cohort-2',
    title: { ar: 'الدفعة الثانية من برنامج الاحتضان الدائري', en: 'Second cohort of the circular incubation programme' },
    text: { ar: 'ستة أشهر من الإرشاد ومكتب في مختبر الابتكار ووصول إلى الورش وبنك الموادّ، لعشرة مشاريع من العقبة.', en: 'Six months of coaching, a desk in the innovation lab, and access to the workshops and materials bank, for ten Aqaba projects.' },
    deadline: '2027-01-31',
  },
  {
    id: 'design-challenge',
    title: { ar: 'تحدّي «من المكبّ إلى التصميم»', en: 'The “From landfill to design” challenge' },
    text: { ar: 'صمّم منتجاً من موادّ بنك الموادّ؛ تُعرض التصاميم الفائزة في صالة العرض وتُنتج في الورش.', en: 'Design a product from the materials bank; winning designs are shown in the showroom and made in the workshops.' },
    deadline: '2027-02-15',
  },
  {
    id: 'tool-grants',
    title: { ar: 'منح أدوات صغيرة لروّاد الدائرية', en: 'Small tool grants for circular entrepreneurs' },
    text: { ar: 'دعم لشراء أدوات يحتاجها المشروع للانتقال من النموذج الأولي إلى الإنتاج.', en: 'Support to buy the tools a project needs to move from prototype to production.' },
    deadline: '2027-03-01',
  },
]
