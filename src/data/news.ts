import type { L10n } from '@/composables/useLocalized'

export type NewsKind = 'news' | 'article'

export interface NewsItem {
  id: string
  kind: NewsKind
  date: string
  title: L10n
  excerpt: L10n
  /** the full text, paragraph by paragraph */
  body: L10n[]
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
    body: [
      {
        ar: 'احتفلت ورشة الخياطة والأزياء بتخريج أولى دفعات دورة «قماش الأشرعة»، بعد ستة أسابيع تعلّمت فيها ثماني عشرة متدرّبة من العقبة تنظيف الأشرعة المتقاعدة وقصّها وخياطتها.',
        en: 'The textiles and fashion workshop celebrated its first “sailcloth” cohort, after six weeks in which eighteen trainees from Aqaba learned to clean, cut and sew retired sails.',
      },
      {
        ar: 'صنعت المتدرّبات خلال الدورة أولى حقائب «مرسى»، ولكل حقيبة سجلّ يبيّن القارب الذي جاء منه شراعها وكمية القماش التي أُنقذت من المكبّ. الحقائب معروضة الآن في سوق المركز.',
        en: 'During the course the trainees made the first “Marsa” totes; each carries a record of the boat its sail came from and how much fabric it kept from landfill. The totes are now on sale in the Centre’s market.',
      },
      {
        ar: 'تُفتح الدفعة الثانية في شباط، والتسجيل مجاني من صفحة التدريب والفعاليات.',
        en: 'The second cohort opens in February; registration is free on the training and events page.',
      },
    ],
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
    body: [
      {
        ar: 'استقبلت ورشة إصلاح الأجهزة زوّارها في يوم الإصلاح المفتوح، فأحضروا مكاوي ومراوح وهواتف وحواسيب معطّلة، وجلسوا إلى جانب الفنيين ليتعلّموا كيف يُشخَّص العطل.',
        en: 'The device repair workshop opened its doors for an open repair day. Visitors brought broken irons, fans, phones and laptops, and sat beside the technicians to learn how a fault is diagnosed.',
      },
      {
        ar: 'عاد ثلاثة وأربعون جهازاً إلى العمل في يوم واحد، وانتقلت القطع التي تعذّر إصلاحها إلى الورش الأخرى لتُستعمل من جديد.',
        en: 'Forty-three devices were working again by the end of the day, and the parts that could not be saved went to the other workshops for reuse.',
      },
    ],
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
    body: [
      {
        ar: 'يخلط كثيرون بين إعادة التدوير وإعادة التوظيف، مع أنهما درجتان مختلفتان على سلّم الاقتصاد الدائري. إعادة التدوير تكسر المادة إلى خامها لتُصنع من جديد، فتستهلك طاقة وتفقد جزءاً من قيمتها.',
        en: 'Recycling and repurposing are often confused, yet they sit on different rungs of the circular economy ladder. Recycling breaks a material down to raw stock to be made again, which costs energy and loses some of its value.',
      },
      {
        ar: 'أما إعادة التوظيف فتُبقي القطعة كما هي وتمنحها عملاً جديداً. مصباح «القبّعة» مثال على ذلك: قبّعة لباد قديمة صارت غطاءً، وصندوق خشبي صار قاعدة، دون صهر أو طحن.',
        en: 'Repurposing keeps the piece as it is and gives it a new job. The “Qubbaa” lamp is an example: an old felt hat became the shade and a wooden box the base, with nothing melted or ground down.',
      },
      {
        ar: 'لهذا تقع إعادة التوظيف (R7) أعلى من إعادة التدوير (R8) على السلّم: كلما بقيت المادة أقرب إلى شكلها، حُفظت قيمة أكبر.',
        en: 'That is why repurposing (R7) sits above recycling (R8) on the ladder: the closer a material stays to its form, the more value it keeps.',
      },
    ],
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
    body: [
      {
        ar: 'جالت فرق الجمع على مراسي العقبة خلال أسبوعين، وجمعت أشرعة لم تعد صالحة للإبحار لكنها ما زالت قماشاً متيناً.',
        en: 'Over two weeks the collection teams visited Aqaba’s marinas and gathered sails no longer fit for sailing but still made of strong cloth.',
      },
      {
        ar: 'سُجّلت كل دفعة في تطبيق الجمع بوزنها ومصدرها، ثم انتقلت إلى ورشة الخياطة لتصير حقائب ومظلّات.',
        en: 'Each batch was logged in the Collection App with its weight and source, then moved to the textiles workshop to become bags and shades.',
      },
    ],
    image: 'images/coast-dock.webp',
  },
  {
    id: 'a-sorting-at-home',
    kind: 'article',
    date: '2026-10-20',
    title: { ar: 'دليلك لفرز الموادّ في البيت قبل طلب الجمع', en: 'A guide to sorting materials at home before a pickup' },
    excerpt: {
      ar: 'خطوات بسيطة تجعل موادّك أسهل في الجمع وأقرب إلى حياة ثانية: افصل، نظّف، وصِف ما لديك.',
      en: 'Simple steps that make your materials easier to collect and closer to a second life: separate, clean and describe.',
    },
    body: [
      {
        ar: 'افصل الموادّ حسب نوعها: الخشب وحده، والأقمشة وحدها، والزجاج في صندوق متين، والأجهزة الإلكترونية بعيداً عن الماء.',
        en: 'Separate materials by type: wood on its own, fabrics on their own, glass in a sturdy box, and electronics kept dry.',
      },
      {
        ar: 'نظّف القوارير والعبوات من بقايا الطعام، واغسل الأقمشة إن أمكن. المادة النظيفة تصل إلى الورشة أسرع.',
        en: 'Rinse bottles and containers of food, and wash fabrics if you can. Clean material reaches the workshop faster.',
      },
      {
        ar: 'عند طلب الجمع، صِف ما لديك وأرفق صورة، فنخطّط لزيارة واحدة تكفي، ونعطيك رقماً تتابع به أين انتهت موادّك.',
        en: 'When you request a pickup, describe what you have and add a photo, so one visit is enough; you get a number to follow where your materials end up.',
      },
    ],
    image: 'images/fac-collection-point.webp',
    readMin: 3,
  },
  {
    id: 'n-showroom-first-pieces',
    kind: 'news',
    date: '2026-10-09',
    title: { ar: 'صالة العرض تستقبل أولى منتجات الورش', en: 'The showroom receives the workshops’ first pieces' },
    excerpt: {
      ar: 'أثاث وإنارة وخزف ومنسوجات من الدفعة الأولى صارت معروضة للزوّار، ومتاحة للطلب من السوق الإلكتروني.',
      en: 'Furniture, lighting, ceramics and textiles from the first batch are now on display, and can be ordered from the online market.',
    },
    body: [
      {
        ar: 'افتتحت صالة العرض في المركز رفوفها لأولى منتجات الورش السبع، وتحمل كل قطعة رمزاً يفتح سجلّها: من أين جاءت مادتها، وأي ورشة صنعتها.',
        en: 'The Centre’s showroom has opened its shelves to the first pieces from the seven workshops; each carries a code that opens its record: where its material came from and which workshop made it.',
      },
      {
        ar: 'يمكن للزوّار شراء القطع مباشرة، أو طلبها من السوق الإلكتروني واستلامها من الصالة.',
        en: 'Visitors can buy pieces on the spot, or order them from the online market and pick them up at the showroom.',
      },
    ],
    image: 'images/fac-showroom.webp',
  },
]

export const newsById = (id: string) => NEWS.find((n) => n.id === id)
