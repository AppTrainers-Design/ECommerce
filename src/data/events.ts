import type { L10n } from '@/composables/useLocalized'
import type { WorkshopKey } from './workshops'

export type EventType = 'training' | 'exhibition' | 'community'

export interface CcecEvent {
  id: string
  date: string
  type: EventType
  title: L10n
  place: L10n
  time: L10n
  /** null = open entry */
  seatsLeft: number | null
  /** the workshop that runs it, when there is one */
  workshop?: WorkshopKey
}

export const EVENTS: CcecEvent[] = [
  {
    id: 'e-furniture-course',
    date: '2027-01-12',
    type: 'training',
    title: { ar: 'دورة تجديد الأثاث الخشبي (خمسة أيام)', en: 'Wooden furniture refurbishing (five-day course)' },
    place: { ar: 'ورشة النجارة والأثاث', en: 'Woodwork & furniture workshop' },
    time: { ar: '10:00 – 14:00', en: '10:00 – 14:00' },
    seatsLeft: 6,
    workshop: 'wood',
  },
  {
    id: 'e-strata-exhibition',
    date: '2027-01-16',
    type: 'exhibition',
    title: { ar: 'معرض «طبقات»: منتجات الدفعة الأولى', en: '“Strata” exhibition: the first batch' },
    place: { ar: 'صالة العرض في المركز', en: 'The Centre’s showroom' },
    time: { ar: '16:00 – 20:00', en: '16:00 – 20:00' },
    seatsLeft: null,
  },
  {
    id: 'e-repair-day',
    date: '2027-01-23',
    type: 'community',
    title: { ar: 'يوم إصلاح مفتوح: أحضِر جهازك المعطّل', en: 'Open repair day: bring your broken device' },
    place: { ar: 'ورشة إصلاح الأجهزة', en: 'Device repair workshop' },
    time: { ar: '09:00 – 13:00', en: '09:00 – 13:00' },
    seatsLeft: 14,
    workshop: 'electronics',
  },
  {
    id: 'e-sailcloth-sewing',
    date: '2027-02-03',
    type: 'training',
    title: { ar: 'خياطة الحقائب من قماش الأشرعة للنساء', en: 'Sewing bags from sailcloth, for women' },
    place: { ar: 'ورشة الخياطة والأزياء', en: 'Textiles & fashion workshop' },
    time: { ar: '10:00 – 13:00', en: '10:00 – 13:00' },
    seatsLeft: 3,
    workshop: 'textiles',
  },
]
