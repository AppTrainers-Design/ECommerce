import type { L10n } from '@/composables/useLocalized'

export type RKey =
  | 'refuse'
  | 'rethink'
  | 'reduce'
  | 'reuse'
  | 'repair'
  | 'refurbish'
  | 'remanufacture'
  | 'repurpose'
  | 'recycle'

export interface RStrategy {
  key: RKey
  name: L10n
  latin: string
  desc: L10n
  /** id of a market product that shows this strategy, when there is one */
  example?: string
}

/** The nine circular economy strategies (9Rs), from most to least preferred. */
export const RS: RStrategy[] = [
  {
    key: 'refuse',
    latin: 'Refuse',
    name: { ar: 'الرفض', en: 'Refuse' },
    desc: { ar: 'نرفض ما لا نحتاجه من البداية: لا تغليف زائد ولا أكياس للاستعمال مرة واحدة.', en: 'Say no to what is not needed: no excess packaging, no single-use bags.' },
  },
  {
    key: 'rethink',
    latin: 'Rethink',
    name: { ar: 'إعادة التفكير', en: 'Rethink' },
    desc: { ar: 'نصمّم القطعة لتُستخدم أكثر وتُشارَك وتعيش أطول.', en: 'Design pieces to be used more, shared more and kept longer.' },
  },
  {
    key: 'reduce',
    latin: 'Reduce',
    name: { ar: 'التقليل', en: 'Reduce' },
    desc: { ar: 'نصنع بموادّ أقل وطاقة أقل، ونُبقي الهدر في الورشة عند حدّه الأدنى.', en: 'Make with less material and less energy, and keep workshop waste to a minimum.' },
  },
  {
    key: 'reuse',
    latin: 'Reuse',
    name: { ar: 'إعادة الاستخدام', en: 'Reuse' },
    desc: { ar: 'قطعة صالحة تنتقل إلى يد جديدة لتؤدي الغرض نفسه.', en: 'A sound item passes to new hands to do the same job.' },
    example: 'p-tins',
  },
  {
    key: 'repair',
    latin: 'Repair',
    name: { ar: 'الإصلاح', en: 'Repair' },
    desc: { ar: 'نصلح العطل لتعود القطعة إلى العمل بدل أن تُرمى.', en: 'Fix the fault so the item works again instead of being thrown away.' },
  },
  {
    key: 'refurbish',
    latin: 'Refurbish',
    name: { ar: 'التجديد', en: 'Refurbish' },
    desc: { ar: 'نعيد القطعة القديمة إلى حالة ممتازة، ونحدّث مظهرها دون تغيير وظيفتها.', en: 'Bring an old item back to excellent condition, renewing its look without changing its function.' },
    example: 'p-denim',
  },
  {
    key: 'remanufacture',
    latin: 'Remanufacture',
    name: { ar: 'إعادة التصنيع', en: 'Remanufacture' },
    desc: { ar: 'نفكّك قطعاً قديمة ونصنع منها منتجاً جديداً بالوظيفة نفسها.', en: 'Take old items apart and build a new product with the same function from their parts.' },
    example: 'p-pallet-sofa',
  },
  {
    key: 'repurpose',
    latin: 'Repurpose',
    name: { ar: 'إعادة التوظيف', en: 'Repurpose' },
    desc: { ar: 'نمنح المادة حياة بوظيفة جديدة تماماً: قبّعة قديمة تصير غطاء مصباح.', en: 'Give material a completely new job: an old hat becomes a lampshade.' },
    example: 'p-hat-lamp',
  },
  {
    key: 'recycle',
    latin: 'Recycle',
    name: { ar: 'إعادة التدوير', en: 'Recycle' },
    desc: { ar: 'نعيد المادة إلى خامها لنصنع منها شيئاً جديداً، كالزجاج المكسور يُصهر من جديد.', en: 'Return material to raw stock to make something new, like broken glass remelted.' },
    example: 'p-ceramic-set',
  },
]

export const rByKey = (key: RKey) => RS.find((r) => r.key === key)!
