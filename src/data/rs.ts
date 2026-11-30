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
  | 'recover'

export type RGroup = 'smarter' | 'extend' | 'materials'

export interface RStrategy {
  key: RKey
  /** rung on the 9R ladder, R0 (most circular) to R9 (least) */
  code: string
  group: RGroup
  name: L10n
  latin: string
  desc: L10n
  /** how the Centre practises it (illustrative) */
  atCentre: L10n
  /** id of a market product that shows this strategy, when there is one */
  example?: string
}

/** The three bands of the 9R framework, top to bottom. */
export const R_GROUPS: { key: RGroup; name: L10n }[] = [
  { key: 'smarter', name: { ar: 'استخدام وتصنيع أذكى', en: 'Smarter use and making' } },
  { key: 'extend', name: { ar: 'إطالة عمر المنتج وأجزائه', en: 'Longer life for products and parts' } },
  { key: 'materials', name: { ar: 'الاستفادة من الموادّ نفسها', en: 'Getting value from the materials' } },
]

/** The 9R ladder of circular economy strategies, from most to least preferred. */
export const RS: RStrategy[] = [
  {
    key: 'refuse',
    code: 'R0',
    group: 'smarter',
    latin: 'Refuse',
    name: { ar: 'الرفض', en: 'Refuse' },
    desc: { ar: 'نرفض ما لا نحتاجه من البداية: لا تغليف زائد ولا أكياس للاستعمال مرة واحدة.', en: 'Say no to what is not needed: no excess packaging, no single-use bags.' },
    atCentre: { ar: 'يغلّف سوق المركز طلباته بقماش أشرعة مستعمل بدل الأكياس البلاستيكية.', en: 'The Centre’s market wraps orders in used sailcloth instead of plastic bags.' },
  },
  {
    key: 'rethink',
    code: 'R1',
    group: 'smarter',
    latin: 'Rethink',
    name: { ar: 'إعادة التفكير', en: 'Rethink' },
    desc: { ar: 'نصمّم القطعة لتُستخدم أكثر وتُشارَك وتعيش أطول.', en: 'Design pieces to be used more, shared more and kept longer.' },
    atCentre: { ar: 'تُعار أدوات الورش للمتدرّبين، بدل أن يشتري كلٌّ منهم عدّته الخاصة.', en: 'Workshop tools are lent to trainees, instead of each buying a kit of their own.' },
  },
  {
    key: 'reduce',
    code: 'R2',
    group: 'smarter',
    latin: 'Reduce',
    name: { ar: 'التقليل', en: 'Reduce' },
    desc: { ar: 'نصنع بموادّ أقل وطاقة أقل، ونُبقي الهدر في الورشة عند حدّه الأدنى.', en: 'Make with less material and less energy, and keep workshop waste to a minimum.' },
    atCentre: { ar: 'تُرسم القطع على كل لوح قبل القصّ، فتقلّ البواقي في ورشة النجارة.', en: 'Pieces are laid out on each board before cutting, so the woodwork shop leaves fewer offcuts.' },
  },
  {
    key: 'reuse',
    code: 'R3',
    group: 'extend',
    latin: 'Reuse',
    name: { ar: 'إعادة الاستخدام', en: 'Reuse' },
    desc: { ar: 'قطعة صالحة تنتقل إلى يد جديدة لتؤدي الغرض نفسه.', en: 'A sound item passes to new hands to do the same job.' },
    atCentre: { ar: 'القطع السليمة تُفحص وتُنظَّف، ثم تعود إلى السوق لتؤدي عملها نفسه.', en: 'Sound items are checked and cleaned, then go back on sale to do the same job.' },
    example: 'p-tins',
  },
  {
    key: 'repair',
    code: 'R4',
    group: 'extend',
    latin: 'Repair',
    name: { ar: 'الإصلاح', en: 'Repair' },
    desc: { ar: 'نصلح العطل لتعود القطعة إلى العمل بدل أن تُرمى.', en: 'Fix the fault so the item works again instead of being thrown away.' },
    atCentre: { ar: 'أيام إصلاح مفتوحة في ورشة الأجهزة: أحضِر جهازك المعطّل ونصلحه معك.', en: 'Open repair days at the device workshop: bring a broken device and we fix it with you.' },
  },
  {
    key: 'refurbish',
    code: 'R5',
    group: 'extend',
    latin: 'Refurbish',
    name: { ar: 'التجديد', en: 'Refurbish' },
    desc: { ar: 'نعيد القطعة القديمة إلى حالة ممتازة، ونحدّث مظهرها دون تغيير وظيفتها.', en: 'Bring an old item back to excellent condition, renewing its look without changing its function.' },
    atCentre: { ar: 'ملابس متبرَّع بها تُرمَّم وتُطرَّز في ورشة الخياطة والأزياء.', en: 'Donated clothes are mended and embroidered in the textiles workshop.' },
    example: 'p-denim',
  },
  {
    key: 'remanufacture',
    code: 'R6',
    group: 'extend',
    latin: 'Remanufacture',
    name: { ar: 'إعادة التصنيع', en: 'Remanufacture' },
    desc: { ar: 'نفكّك قطعاً قديمة ونصنع منها منتجاً جديداً بالوظيفة نفسها.', en: 'Take old items apart and build a new product with the same function from their parts.' },
    atCentre: { ar: 'منصّات الشحن تُفكَّك ألواحاً، ثم تُبنى منها أرائك ومقاعد متينة.', en: 'Shipping pallets are taken apart into boards and rebuilt as sturdy sofas and benches.' },
    example: 'p-pallet-sofa',
  },
  {
    key: 'repurpose',
    code: 'R7',
    group: 'extend',
    latin: 'Repurpose',
    name: { ar: 'إعادة التوظيف', en: 'Repurpose' },
    desc: { ar: 'نمنح المادة حياة بوظيفة جديدة تماماً: قبّعة قديمة تصير غطاء مصباح.', en: 'Give material a completely new job: an old hat becomes a lampshade.' },
    atCentre: { ar: 'قبّعات وصناديق وأقفاص قديمة تصير مصابيح في ورشة النجارة والأثاث.', en: 'Old hats, boxes and cages become lamps in the woodwork and furniture shop.' },
    example: 'p-hat-lamp',
  },
  {
    key: 'recycle',
    code: 'R8',
    group: 'materials',
    latin: 'Recycle',
    name: { ar: 'إعادة التدوير', en: 'Recycle' },
    desc: { ar: 'نعيد المادة إلى خامها لنصنع منها شيئاً جديداً، كالزجاج المكسور يُصهر من جديد.', en: 'Return material to raw stock to make something new, like broken glass remelted.' },
    atCentre: { ar: 'الزجاج المكسور يُطحن ويُصهر من جديد في ورشة الخزف والزجاج.', en: 'Broken glass is crushed and remelted in the ceramics and glass workshop.' },
    example: 'p-ceramic-set',
  },
  {
    key: 'recover',
    code: 'R9',
    group: 'materials',
    latin: 'Recover',
    name: { ar: 'الاسترداد', en: 'Recover' },
    desc: { ar: 'نستخرج الطاقة من موادّ لا يمكن استعمالها بأي طريقة أخرى؛ إنه الخيار الأخير قبل المكبّ.', en: 'Recover energy from material that cannot be used any other way; the last resort before landfill.' },
    atCentre: { ar: 'يقع خارج عمل ورش المركز؛ هدفنا أن تتوقف المادة عند درجة أعلى من السلّم.', en: 'Outside the work of the Centre’s workshops; the aim is for material to stop on a higher rung.' },
  },
]

export const rByKey = (key: RKey) => RS.find((r) => r.key === key)!
