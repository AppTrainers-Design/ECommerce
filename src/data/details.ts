import type { L10n } from '@/composables/useLocalized'

export interface Variant {
  key: string
  label: L10n
}

/** The record behind a piece's QR code: where its material came from and how it reached the market. */
export interface TraceRecord {
  /** printed on the piece's tag and encoded in its QR code */
  code: string
  collectedOn: string
  collectionRef: string
  receivedOn: string
  batch: string
  /** weight of material received for this piece */
  inputKg: number
  madeOn: string
  listedOn: string
}

export interface ProductDetails {
  condition: L10n
  dimensions: L10n
  maker: L10n
  /** RT-CMS verified CO2e avoided, kg (sample) */
  co2Kg: number
  variants?: Variant[]
  trace: TraceRecord
}

/** Synthetic product records for the demo — dates, batches, weights and figures are illustrative. */
export const DETAILS: Record<string, ProductDetails> = {
  'p-hat-lamp': {
    condition: { ar: 'قطعة فريدة مصنوعة يدوياً', en: 'One of a kind, handmade' },
    dimensions: { ar: 'الارتفاع 46 سم · القاعدة 24 × 24 سم', en: 'Height 46 cm · base 24 × 24 cm' },
    maker: { ar: 'حِرفيّو ورشة النجارة والأثاث', en: 'The woodwork and furniture workshop team' },
    co2Kg: 4.1,
    trace: { code: 'CCEC-TR-26-0412', collectedOn: '2026-09-08', collectionRef: 'CCEC-COL-2026-0188', receivedOn: '2026-09-09', batch: 'B-WD-0909', inputKg: 3.1, madeOn: '2026-09-22', listedOn: '2026-10-09' },
  },
  'p-pallet-sofa': {
    condition: { ar: 'قطعة فريدة، مُعالجة للاستخدام الخارجي', en: 'One of a kind, treated for outdoor use' },
    dimensions: { ar: 'الطول 190 سم · العمق 80 سم · الارتفاع 75 سم', en: 'Length 190 cm · depth 80 cm · height 75 cm' },
    maker: { ar: 'حِرفيّو ورشة النجارة والأثاث', en: 'The woodwork and furniture workshop team' },
    co2Kg: 38,
    trace: { code: 'CCEC-TR-26-0388', collectedOn: '2026-08-30', collectionRef: 'CCEC-COL-2026-0161', receivedOn: '2026-08-31', batch: 'B-WD-0831', inputKg: 34, madeOn: '2026-09-18', listedOn: '2026-10-09' },
  },
  'p-ceramic-set': {
    condition: { ar: 'دفعة محدودة · أربع قطع في الطقم', en: 'Limited batch · four pieces per set' },
    dimensions: { ar: 'صحن 26 سم · وعاء 14 سم · كوبان 300 مل', en: 'Plate 26 cm · bowl 14 cm · two 300 ml cups' },
    maker: { ar: 'متدرّبو ورشة الخزف والزجاج', en: 'Trainees of the ceramics and glass workshop' },
    co2Kg: 3.6,
    trace: { code: 'CCEC-TR-26-0455', collectedOn: '2026-09-15', collectionRef: 'CCEC-COL-2026-0203', receivedOn: '2026-09-16', batch: 'B-GL-0916', inputKg: 2.9, madeOn: '2026-10-01', listedOn: '2026-10-12' },
  },
  'p-stool': {
    condition: { ar: 'قطعة فريدة بحافة الخشب الطبيعية', en: 'One of a kind, with the natural live edge' },
    dimensions: { ar: 'الارتفاع 45 سم · قطر المقعد 32 سم', en: 'Height 45 cm · seat 32 cm across' },
    maker: { ar: 'حِرفيّو ورشة النجارة والأثاث', en: 'The woodwork and furniture workshop team' },
    co2Kg: 9.8,
    trace: { code: 'CCEC-TR-26-0397', collectedOn: '2026-09-02', collectionRef: 'CCEC-COL-2026-0170', receivedOn: '2026-09-03', batch: 'B-WD-0903', inputKg: 8.2, madeOn: '2026-09-25', listedOn: '2026-10-09' },
  },
  'p-tote': {
    condition: { ar: 'دفعة محدودة · لكل حقيبة أثر شراعها', en: 'Limited batch · every tote keeps its sail’s marks' },
    dimensions: { ar: '38 × 42 سم · مقبضان بطول 60 سم', en: '38 × 42 cm · two 60 cm handles' },
    maker: { ar: 'متدرّبات دورة «قماش الأشرعة»', en: 'Trainees of the “sailcloth” course' },
    co2Kg: 1.4,
    variants: [
      { key: 'sand', label: { ar: 'رملي', en: 'Sand' } },
      { key: 'navy', label: { ar: 'أزرق بحري', en: 'Navy' } },
    ],
    trace: { code: 'CCEC-TR-26-0471', collectedOn: '2026-10-20', collectionRef: 'CCEC-COL-2026-0241', receivedOn: '2026-10-21', batch: 'B-TX-1021', inputKg: 1.3, madeOn: '2026-11-18', listedOn: '2026-11-24' },
  },
  'p-denim': {
    condition: { ar: 'مجدّد بحالة ممتازة · مقاس 30', en: 'Refurbished, excellent condition · size 30' },
    dimensions: { ar: 'المقاس 30 · الطول 100 سم', en: 'Size 30 · length 100 cm' },
    maker: { ar: 'متدرّبات ورشة الخياطة والأزياء', en: 'Trainees of the textiles and fashion workshop' },
    co2Kg: 1.2,
    trace: { code: 'CCEC-TR-26-0463', collectedOn: '2026-10-04', collectionRef: 'CCEC-COL-2026-0219', receivedOn: '2026-10-05', batch: 'B-TX-1005', inputKg: 1, madeOn: '2026-10-26', listedOn: '2026-11-02' },
  },
  'p-bowls': {
    condition: { ar: 'دفعة محدودة · لكل وعاء نقشه', en: 'Limited batch · each bowl has its own pattern' },
    dimensions: { ar: 'القطر 12 سم · الارتفاع 6 سم', en: '12 cm across · 6 cm high' },
    maker: { ar: 'متدرّبو ورشة الخزف والزجاج', en: 'Trainees of the ceramics and glass workshop' },
    co2Kg: 2.3,
    trace: { code: 'CCEC-TR-26-0480', collectedOn: '2026-10-11', collectionRef: 'CCEC-COL-2026-0227', receivedOn: '2026-10-12', batch: 'B-GL-1012', inputKg: 2, madeOn: '2026-11-03', listedOn: '2026-11-10' },
  },
  'p-tins': {
    condition: { ar: 'دفعة محدودة · ألوان متنوّعة', en: 'Limited batch · assorted colours' },
    dimensions: { ar: 'القطر 10 سم · الارتفاع 11 سم', en: '10 cm across · 11 cm high' },
    maker: { ar: 'متطوّعو ورشة المعادن', en: 'Volunteers of the metalwork shop' },
    co2Kg: 0.8,
    trace: { code: 'CCEC-TR-26-0492', collectedOn: '2026-10-18', collectionRef: 'CCEC-COL-2026-0236', receivedOn: '2026-10-19', batch: 'B-MT-1019', inputKg: 0.7, madeOn: '2026-11-07', listedOn: '2026-11-14' },
  },
}

export const detailsOf = (id: string) => DETAILS[id]
export const productIdByCode = (code: string) => Object.keys(DETAILS).find((id) => DETAILS[id].trace.code === code)

/** Areas offered for delivery and collection; indicative until the operator confirms its coverage. */
export const AREAS: L10n[] = [
  { ar: 'وسط المدينة', en: 'City centre' },
  { ar: 'الشلالة', en: 'Al-Shallaleh' },
  { ar: 'المحدود', en: 'Al-Mahdood' },
  { ar: 'الرمال', en: 'Al-Rimal' },
  { ar: 'خليج تالا', en: 'Tala Bay' },
  { ar: 'منطقة أخرى داخل العقبة', en: 'Elsewhere in Aqaba' },
]

export const CONTACT_SUBJECTS: L10n[] = [
  { ar: 'سؤال عام', en: 'General question' },
  { ar: 'ترتيب زيارة', en: 'Arranging a visit' },
  { ar: 'شراكة أو رعاية', en: 'Partnership or sponsorship' },
  { ar: 'إعلام وصحافة', en: 'Media and press' },
  { ar: 'ملاحظة على طلب', en: 'About an order' },
]

/** Flat delivery fee within Aqaba, JOD (illustrative). */
export const DELIVERY_FEE = 3
