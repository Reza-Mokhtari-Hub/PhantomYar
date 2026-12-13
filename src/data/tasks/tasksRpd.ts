import type { PracticalTask } from '@/src/types/content';

/**
 * Practical phantom exercises for:
 * - 05. Removable Partial Denture (پروتز پارسیل متحرک): 3 tasks
 */
export const TASKS_RPD: PracticalTask[] = [
  {
    id: 'rpd-kennedy-surveying',
    slug: 'rpd-kennedy-classification-and-cast-surveying',
    categoryId: 'cat-removable-partial-denture',
    titleFa: 'طبقه‌بندی کندی، تحلیل کست با سرویور و ترسیم خط سروینگ',
    titleEn: 'Kennedy Classification, Applegate Rules & Dental Cast Surveying',
    shortDescription:
      'تشخیص کلاس‌های ۱ تا ۴ کندی و قوانین اپیل‌گیت، نصب کست روی میز سرویور، یافتن مسیر نشست بهینه با میله آنالیز، ترسیم خط ارتفاع کانتور با مداد کربنی و اندازه‌گیری آندرکات.',
    fullIntroduction:
      'هیچ پروتز پارسیل متحرکی بدون تحلیل کست مطالعاتی با دستگاه سرویور نباید طراحی یا ساخته شود. سرویور مشخص می‌کند که آیا همه دندان‌های پایه دارای سطوح راهنمای موازی و آندرکات‌های متناسب ۰٫۰۱ یا ۰٫۰۲ اینچ هستند و در چه زاویه‌ای پروتز بدون تداخل استخوانی و دندانی روی فک می‌نشیند.',
    educationalRelevance:
      'تشخیص صحیح کلاس کندی و تنظیم تیلت (Tilt) کست روی میز سرویور، پایه تعیین محل بازوی رتنتیو کلاسپ، صفحات راهنما (Guide Planes) و پیشگیری از نیاز به پروتز نامتوازن است.',
    difficulty: 'intermediate',
    estimatedDuration: '۹۰ دقیقه',
    modelRequirement: 'دستگاه سرویور آزمایشگاهی (Ney Type) با میله آنالیز، مارکر کربنی و گیج‌های آندرکات + کست‌های پارسیل گچی',
    toothSpecification: 'کست‌های گچ استون بی‌دندان جزئی بالا و پایین (نمونه‌های کلاس I تا IV)',
    learningObjectives: [
      'طبقه‌بندی دقیق هر قوس بی‌دندان جزئی بر اساس کلاس‌های I تا IV کندی و ۸ قانون اپیل‌گیت',
      'نصب کست با پلن اکلوزال موازی افق (Zero Tilt) و بررسی ۴ فاکتور تعیین مسیر نشست (صفحات راهنما، نواحی گیر، تداخلات و زیبایی)',
      'ترسیم دقیق خط سروینگ (Survey Line / Height of Contour) دور تاج دندان‌های پایه با مارکر کربنی',
      'اندازه‌گیری دقیق عمق آندرکات ۰٫۰۱ و ۰٫۰۲ اینچ با Undercut Gauge و علامت‌گذاری نقطه نوک بازوی کلاسپ',
    ],
    prerequisites: ['آشنایی کامل با آناتومی تاج دندان‌های پرمولر و مولر'],
    requiredInstruments: [
      'دستگاه سرویور همراه با Analyzing Rod، Carbon Marker و Undercut Gauges (0.01", 0.02", 0.03")',
      'مداد رنگی قرمز/آبی طراحی کست و کاردک موم',
    ],
    requiredMaterials: [
      'کست مطالعاتی گچ استون با نواحی بی‌دندان جزئی',
    ],
    instrumentIds: ['inst-dental-surveyor'],
    materialIds: ['mat-dental-gypsum'],
    preparation: [
      'بررسی سلامت نوک مارکر کربنی و قرار گرفتن میله عمودی سرویور در وضعیت آزاد و روان.',
      'ثبت مشخصات کلاس کندی و نواحی اصلاحی (Modification Spaces) پیش از بستن کست روی میز سرویور.',
    ],
    conceptualOverview:
      'خط سروینگ، بیشترین محدبیت دندان نسبت به مسیر نشست مشخص است؛ بخش بالای این خط ناحیه غیرآندرکات (برای قرارگیری بازوی متقابل و بدنه کلاسپ) و بخش زیر آن ناحیه آندرکات (فقط برای نوک انعطاف‌پذیر یک‌سوم انتهایی بازوی گیرنده) محسوب می‌شود.',
    sections: [
      {
        id: 'rpd-surv-sec-factors',
        titleFa: 'عوامل چهارگانه تعیین مسیر جای‌گذاری (Path of Insertion)',
        titleEn: 'Four Factors Governing Path of Insertion',
        content:
          'پیدا کردن بهترین تیلت (Tilt) بر پایه توازن میان: ۱) سطوح راهنمای موازی (Guiding Planes)، ۲) توزیع آندرکات‌های گیرنده، ۳) حذف تداخلات بافت سخت/نرم و ۴) زیبایی قدامی (کاهش فضای سیاه مثلثی در ثنایاها) انجام می‌شود.',
        referenceIds: ['ref-mccracken-13e', 'ref-finlay-sutton'],
      },
    ],
    steps: [
      {
        id: 'rpd-surv-step-1',
        order: 1,
        titleFa: 'تعیین کلاس کندی و شمارش فضاهای اصلاحی (Modifications)',
        titleEn: 'Kennedy Classification & Applegate Rules Assessment',
        explanation:
          'کست را بررسی کنید تا دورترین ناحیه بی‌دندان خلفی ملاک کلاس اصلی شود؛ به استثنای مولر سوم از دست‌رفته که جایگزین نمی‌شود و هر فضای اضافی دیگر را با عدد عربی به‌عنوان Modification ثبت کنید.',
        substeps: [
          'تمایز کلاس I (بی‌دندانی دوطرفه خلفی)، کلاس II (یک‌طرفه خلفی)، کلاس III (محدود بین دندان‌ها) و کلاس IV (بی‌دندانی قدامی عبوری از میدلاین).',
          'ثبت این نکته که کلاس IV فاقد Modification است.',
        ],
        importantNotes: ['تعیین کلاس تنها پس از تصمیم‌گیری در مورد دندان‌هایی است که در طرح باقی می‌مانند (قانون اول اپیل‌گیت).'],
        qualityChecks: ['نام‌گذاری دقیق کلاس و تعداد مودیفیکیشن روی برگه طراحی ثبت شده است.'],
        imageIds: ['img-rpd-kennedy-svg'],
        referenceIds: ['ref-mccracken-13e'],
      },
      {
        id: 'rpd-surv-step-2',
        order: 2,
        titleFa: 'تحلیل اولیه کست با میله آنالیز (Analyzing Rod) و تعیین تیلت',
        titleEn: 'Analyzing Cast Tilt & Establishing Path of Insertion',
        explanation:
          'کست را روی میز سرویور قفل کنید (ابتدا با پلن اکلوزال موازی زمین)، میله آنالیز را به سطوح پروگزیمال و باکولینگوال اباتمنت‌ها نزدیک کنید و تیلت بهینه را پیدا نمایید.',
        substeps: [
          'بررسی نیاز به تیلت قدامی یا خلفی برای ایجاد یا تعدیل آندرکات‌های باکال/دیستوباکال.',
          'اجرای Tripodization (علامت‌گذاری ۳ نقطه هم‌تراز روی کست با کاربن) برای ثبت دائمی زاویه تیلت.',
        ],
        importantNotes: ['پس از هرگونه باز کردن کست از میز سرویور، تنها با سه نقطه Tripodization می‌توان زاویه اصلی را دقیقاً بازیابی کرد.'],
        qualityChecks: ['سه علامت Tripod روی گچ زده شده و سطوح راهنما قابل تشخیص هستند.'],
        imageIds: ['img-rpd-kennedy-svg'],
        referenceIds: ['ref-mccracken-13e', 'ref-finlay-sutton'],
      },
      {
        id: 'rpd-surv-step-3',
        order: 3,
        titleFa: 'رسم خط سروینگ (Survey Line) با مارکر کربنی',
        titleEn: 'Tracing the Survey Line Around Abutment Teeth',
        explanation:
          'مارکر کربنی را به جای میله آنالیز ببندید و کنار تاج هر دندان پایه و ریج‌ها را لمس کنید؛ همزمان نوک و دیواره مارکر را روی خط تماس بچرخانید تا خط پیوسته سروینگ رسم شود.',
        substeps: [
          'رسم خط سروینگ بر تمام دندان‌های اباتمنت در سطوح باکال، لینگوال و پروگزیمال.',
          'توجه به این‌که خط سروینگ نباید با کشیدن شدید نوک مداد بر گچ اشتباه گرفته شود؛ بدنه مداد خط تماس را رسم می‌کند و نوک خط لثه را رد نمی‌کند.',
        ],
        importantNotes: ['اگر تنها نوک مداد کربنی روی دندان حرکت کند نه بدنه آن، خط واقعی ارتفاع کانتور ترسیم نمی‌شود.'],
        qualityChecks: ['خط سروینگ واضح، پیوسته و هم‌راستا با زاویه Tripodized ترسیم شده است.'],
        imageIds: ['img-rpd-kennedy-svg'],
        referenceIds: ['ref-mccracken-13e'],
      },
      {
        id: 'rpd-surv-step-4',
        order: 4,
        titleFa: 'اندازه‌گیری عمق آندرکات ۰٫۰۱ و ۰٫۰۲ اینچ با گیج آندرکات',
        titleEn: 'Measuring Retentive Undercut Depth (0.01" & 0.02")',
        explanation:
          'گیج آندرکات مناسب (۰٫۰۱ اینچ برای آلیاژ ریخته‌گری کروم‌کبالت و کلاسپ‌های کوتاه یا ۰٫۰۲ اینچ برای بازوهای انعطاف‌پذیرتر/اکر یا وایر) را طوری مماس با دندان بگیرید که ساقه روی خط سروینگ و لبه گیج روی دندان مماس شود و نقطه تماس را با مداد قرمز علامت بزنید.',
        substeps: [
          'بررسی قرارگیری نقطه آندرکات در یک‌سوم سرویکالی و دور از حاشیه لثه آزاد (حداقل ۱٫۵ م‌م فاصله از لثه).',
          'ثبت مقدار آندرکات یافت‌شده برای هر اباتمنت در جدول طراحی.',
        ],
        importantNotes: ['در کلاسپ‌های ریخته‌گری کروم‌کبالت، عمق بیش از ۰٫۰۱ اینچ در مسیرهای کوتاه موجب تغییر شکل دائمی یا فشار مخرب به دندان پایه می‌شود.'],
        qualityChecks: ['نقاط آندرکات اندازه‌گیری‌شده در هر اباتمنت مشخص و در نقشه ثبت شده‌اند.'],
        imageIds: ['img-rpd-kennedy-svg'],
        referenceIds: ['ref-mccracken-13e', 'ref-finlay-sutton'],
      },
    ],
    checkpoints: [
      {
        id: 'rpd-surv-cp-1',
        title: 'دقت Tripodization و تفکیک خط سروینگ واقعی با آندرکات ۰٫۰۱ اینچ',
        description: 'سرویور با زوایای قفل‌شده مجدداً روی ۳ نقطه کست منطبق شده و نقاط آندرکات تایید گردید.',
        relatedStepIds: ['rpd-surv-step-2', 'rpd-surv-step-4'],
        referenceIds: ['ref-mccracken-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'rpd-surv-mk-1',
        title: 'رسم خط سروینگ در زاویه اشتباه بدون علامت‌گذاری Tripod',
        cause: 'برداشتن کست از میز سرویور پیش از ثبت سه نقطه تراز.',
        whyItMatters: 'لابراتوار نمی‌تواند مسیر نشست طراحی‌شده توسط دندانپزشک را بازسازی کند.',
        prevention: 'بلافاصله پس از قفل کردن زاویه نهایی میز سرویور، سه علامت مثلثی Tripod در نقاط قابل دید کست بگذارید.',
        relatedStepIds: ['rpd-surv-step-2'],
        referenceIds: ['ref-mccracken-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'rpd-surv-ev-1',
        title: 'صحت طبقه‌بندی کندی، خط سروینگ و نقاط آندرکات کالیبره‌شده',
        acceptanceThreshold: 'کلاس صحیح، وجود سه نقطه Tripod، خط سروینگ پیوسته با بدنه کاربن و نقاط دقیق ۰٫۰۱/۰٫۰۲ اینچ.',
        rejectionCriteria: 'استفاده از تیلت بی‌منطق با آندرکات کاذب یا خطا در نام‌گذاری کلاس کندی.',
        referenceIds: ['ref-mccracken-13e'],
      },
    ],
    deliverables: [
      {
        id: 'rpd-surv-del-1',
        title: 'کست مطالعاتی سروی‌شده دارای خط سروینگ، نقاط آندرکات و Tripodization',
        description: 'تحویل کست سروی‌شده همراه با برگه طبقه‌بندی کندی برای تایید پیش از طراحی فریم‌ورک.',
        requiredCount: 1,
        criteria: ['ثبت سه نقطه مرجع تیلت', 'خطوط سروینگ تمیز', 'اندازه آندرکات نوشته‌شده'],
        isMandatory: true,
        relatedStepIds: ['rpd-surv-step-3', 'rpd-surv-step-4'],
      },
    ],
    comparisonTable: {
      titleFa: 'خلاصه طبقه‌بندی کندی (Kennedy Classification) در پروتز پارسیل',
      headers: ['کلاس', 'تعریف بالینی قوس بی‌دندان', 'ویژگی اصلی بیومکانیکی', 'نوع حمایت غالب'],
      rows: [
        ['کلاس I', 'نواحی بی‌دندان دوطرفه در خلف دندان‌های طبیعی باقی‌مانده', 'نیاز به کنترل حرکت چرخشی دور خط تکیه‌گاه (Fulcrum Line)', 'حمایت ترکیبی دندان و بافت (Tooth-Tissue Supported)'],
        ['کلاس II', 'یک ناحیه بی‌دندان در خلف دندان‌های طبیعی یک سمت', 'نیاز به گیرنده غیرمستقیم (Indirect Retainer) در سمت مقابل', 'حمایت ترکیبی دندان و بافت'],
        ['کلاس III', 'ناحیه بی‌دندان یک‌طرفه با دندان طبیعی در قدام و خلف آن', 'ثبات بالا؛ فاقد انتهای آزاد (Free-End Saddle)', 'حمایت تمام‌دندانی (Tooth Supported)'],
        ['کلاس IV', 'تک ناحیه بی‌دندان قدامی عبوری از خط وسط (بدون مودیفیکیشن)', 'نیاز زیبایی ویژه و کنترل لود اهرمی قدامی', 'بسته به طول قوس: دندانی یا ترکیبی'],
      ],
    },
    keywords: ['سرویور', 'طبقه‌بندی کندی', 'خط سروینگ', 'آندرکات', 'Surveyor', 'Kennedy'],
    images: ['img-cand-046-rpd-kennedy', 'img-rpd-kennedy-svg'],
    referenceIds: ['ref-mccracken-13e', 'ref-finlay-sutton'],
    relatedTaskIds: ['rpd-components-design', 'rpd-wax-pattern-evaluation'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  {
    id: 'rpd-components-design',
    slug: 'rpd-framework-design-and-rest-seat-preparation',
    categoryId: 'cat-removable-partial-denture',
    titleFa: 'طراحی اجزای پروتز پارسیل و آماده‌سازی رست‌سیت‌ها و سطوح راهنما',
    titleEn: 'RPD Framework Design, Major Connectors & Mouth Preparation (Rest Seats / Guide Planes)',
    shortDescription:
      'انتخاب کانکتور اصلی بالا و پایین (مثل میله لینگوال و نوار کام)، تعیین موقعیت رست‌های اکلوزال و سینگولوم، انتخاب کلاسپ‌های محیطی یا میله‌ای، طراحی گیرنده غیرمستقیم و تراش رست سیت روی مدل.',
    fullIntroduction:
      'طراحی منطقی فریم‌ورک فلزی پروتز پارسیل نیازمند رعایت ترتیب ثابت بیومکانیکی است: ابتدا تعیین محل رست‌ها (Rest) برای تحمل نیروهای عمودی، سپس انتخاب کانکتورهای اصلی/فرعی، تعریف بازوهای گیرنده و متقابل (Retentive & Reciprocal Arms)، افزودن گیرنده غیرمستقیم در کلاس‌های I/II و در نهایت آماده‌سازی سطوح دندانی (تراش رست‌سیت و گایدپلین) در تایپودونت.',
    educationalRelevance:
      'اگر رست‌سیت اکلوزال شیب قاشقی به سمت مرکز دندان نداشته باشد یا عرض و عمق کافی برای اتصال رست فراهم نکند، فریم‌ورک در جای خود لغزیده یا در نقطه اتصال به مینور کانکتور دچار شکستگی می‌شود.',
    difficulty: 'intermediate',
    estimatedDuration: '۱۲۰ دقیقه',
    modelRequirement: 'کست سروی‌شده، نقشه طراحی دو‌رنگ، مدل تایپودونت با دندان‌های رزینی و فرزهای کاربیدی/الماسی گرد و استوانه‌ای',
    toothSpecification: 'دندان‌های پایه پرمولر، مولر و کانین در مدل بی‌دندانی جزئی (مثلاً کلاس I و کلاس III)',
    learningObjectives: [
      'رسم دقیق طرح فریم‌ورک روی کست گچی (رنگ‌های استاندارد برای اجزای فلزی و آکریلیک)',
      'انتخاب صحیح کانکتور اصلی ماگزیلا (Palatal Strap / Anterior-Posterior Plate) و مندیبل (Lingual Bar با فاصله حداقل ۳–۴ م‌م از لثه آزاد یا Lingual Plate)',
      'تراش رست‌سیت اکلوزال قاشقی‌شکل با زاویه کمتر از ۹۰ درجه نسبت به محور طولی، عمق ۱٫۵ م‌م روی مارجینال ریج و عرض یک‌سوم پهنای باکولینگوال',
      'آماده‌سازی صفحات راهنمای موازی (Guiding Planes) به ارتفاع ۲–۴ م‌م هم‌راستا با مسیر نشست سرویورشده',
    ],
    prerequisites: ['انجام موفق سرویینگ کست و داشتن نقشه آندرکات‌های ۰٫۰۱ اینچ'],
    requiredInstruments: [
      'فرز الماسی گرد #4 / #6 و فرز استوانه‌ای برای گایدپلین؛ پروب مدرج میلی‌متری',
      'مداد رنگی قرمز و آبی طراحی کست و کولیس ضخامت',
    ],
    requiredMaterials: [
      'کست گچ استون طراحی و دندان‌های تایپودونت برای تراش دهان مدل',
    ],
    instrumentIds: ['inst-dental-surveyor', 'inst-high-low-handpiece', 'inst-periodontal-probe'],
    materialIds: ['mat-dental-gypsum', 'mat-typodont-resin-teeth'],
    preparation: [
      'تعیین ارتفاع بین کف دهان و مارجین لثه لینگوال مندیبل (نیاز به حداقل ۷–۸ میلی‌متر فضا برای Lingual Bar).',
      'مرور خطوط سروینگ روی اباتمنت‌ها برای جلوگیری از ورود بازوی متقابل به زیر خط سروینگ.',
    ],
    conceptualOverview:
      'برخورد نیروهای عمودی باید از طریق رست به محور طولی دندان منتقل شود؛ به همین دلیل کف رست‌سیت اکلوزال قاشقی و مایل به سمت مرکز دندان تراش داده می‌شود و لبه مارجینال ریج کاهش یافته تا ضخامت فلز کافی (حدود ۱٫۵ م‌م) بدون تماس پیش‌رس با فک مقابل تامین گردد.',
    sections: [
      {
        id: 'rpd-des-sec-designseq',
        titleFa: 'توالی گام‌به‌گام ترسیم نقشه فریم‌ورک روی کست مطالعاتی',
        titleEn: 'Logical Sequence of RPD Component Design',
        content:
          '۱) خطوط حدود نواحی بی‌دندان و سدل آکریلیک؛ ۲) رست‌های اکلوزال/سینگولوم؛ ۳) کلاسپ‌ها (مانند I-Bar یا Akers) و بازوهای متقابل؛ ۴) گیرنده غیرمستقیم عمود بر خط تکیه‌گاه در کلاس‌های انتهای آزاد؛ ۵) اتصال تمام اجزا با مینور کانکتور به کانکتور اصلی.',
        referenceIds: ['ref-mccracken-13e', 'ref-finlay-sutton'],
      },
    ],
    steps: [
      {
        id: 'rpd-des-step-1',
        order: 1,
        titleFa: 'ترسیم طرح کامل فریم‌ورک بر اساس توالی استاندارد ۶گانه',
        titleEn: 'Drawing the Complete RPD Design on the Diagnostic Cast',
        explanation:
          'نقشه را با مداد روی کست سروی‌شده ترسیم کنید و دقت نمایید فاصله مرز بالایی Lingual Bar تا مارجین لثه حداقل ۳ تا ۴ میلی‌متر و فاصله میله کام بالا تا مارجین لثه حداقل ۶ میلی‌متر باشد.',
        substeps: [
          'تعیین خط تکیه‌گاه (Fulcrum Line) از بین دورترین رست‌های مجاور انتهای آزاد در کلاس I/II.',
          'قرار دادن گیرنده غیرمستقیم (معمولاً رست کانین یا فرست پرمولر) بیشترین فاصله ممکن در قدام خط فولکروم.',
        ],
        importantNotes: ['در انتهای آزاد کلاس I/II، رست باید در حفره مزیال (Mesial Rest) قرار گیرد تا نیروی اهرمی مخرب به دیستال اباتمنت کاهش یابد (مفهوم RPI).'],
        qualityChecks: ['طراحی روی کاغذ و کست دارای تمام ۶ جزء استاندارد و رعایت فواصل از لثه است.'],
        imageIds: ['img-rpd-kennedy-svg'],
        referenceIds: ['ref-mccracken-13e', 'ref-finlay-sutton'],
      },
      {
        id: 'rpd-des-step-2',
        order: 2,
        titleFa: 'تراش صفحات راهنما (Guiding Planes) روی سطوح پروگزیمال مجاور ناحیه بی‌دندان',
        titleEn: 'Preparing Parallel Proximal Guiding Planes',
        explanation:
          'با فرز استوانه‌ای در راستای مسیر نشست مشخص‌شده در سرویور، حدود ۲ تا ۳ میلی‌متر از سطح پروگزیمال سمت ناحیه بی‌دندان را مسطح و موازی نمایید.',
        substeps: [
          'پیگیری انحنای باکولینگوال سطح دندان هنگام مسطح‌کردن عمودی (فلات نگه‌داشتن بیش‌ازحد دندان را مربعی می‌کند).',
          'کنترل موازی‌بودن سطوح با قراردادن مجدد مدل زیر میله آنالیز سرویور.',
        ],
        importantNotes: ['صفحه راهنما نباید به مارجین لثه گسترش یابد و باید از تماس غیرضروری با ناحیه کام یا باکال پرهیز شود.'],
        qualityChecks: ['سطوح راهنما کاملاً صاف، موازی مسیر نشست و بدون آندرکات هستند.'],
        imageIds: ['img-rpd-metal-framework'],
        referenceIds: ['ref-mccracken-13e'],
      },
      {
        id: 'rpd-des-step-3',
        order: 3,
        titleFa: 'تراش رست‌سیت اکلوزال قاشقی‌شکل و رست‌سیت سینگولوم',
        titleEn: 'Occlusal & Cingulum Rest Seat Preparation',
        explanation:
          'در مثلث مارجینال ریج دندان پرمولر/مولر با فرز الماسی گرد #4 یا #6 حفره‌ای به شکل مثلث با رئوس مدور ایجاد کنید به‌طوری‌که عمق روی ریج ۱٫۵ میلی‌متر و کف به سمت مرکز دندان مایل باشد.',
        substeps: [
          'پهنای باکولینگوال رست‌سیت حدود یک‌سوم تا نصف فاصله بین نوک کاسپ‌ها.',
          'گرد کردن کامل لبه تلاقی کف رست با سطح پروگزیمال (Line Angle) تا فلز فریم‌ورک بر اثر فشار تمرکز تنش نشکند.',
        ],
        importantNotes: ['اگر زاویه بین کف رست‌سیت و صفحه راهنمای عمودی بیشتر از ۹۰ درجه باشد، پروتز به بیرون از دندان سر می‌خورد و اثر ارتودنتیک مخرب ایجاد می‌کند.'],
        qualityChecks: ['عمق ۱٫۵ م‌م روی مارجینال ریج با موم بایت/پروب کنترل شده و کف قاشقی بدون گوشه تیز است.'],
        imageIds: ['img-rpd-metal-framework'],
        referenceIds: ['ref-mccracken-13e'],
      },
      {
        id: 'rpd-des-step-4',
        order: 4,
        titleFa: 'کنترل کفایت فضا در اکلوژن و پالیش سطوح تراش‌خورده',
        titleEn: 'Occlusal Clearance Verification & Polishing Prepared Enamel',
        explanation:
          'مدل‌های بالا و پایین را روی هم قرار دهید و با قرار دادن دو لایه موم قرمز بین رست‌سیت و کاسپ مقابل، مطمئن شوید فضای حداقل ۱٫۵ میلی‌متری وجود دارد؛ سپس سطوح تراش‌خورده را پالیش کنید.',
        substeps: [
          'پالیش ملایم رست‌سیت و گایدپلین با دیسک یا رابر پرداخت.',
          'به‌روزرسانی خطوط سروینگ جدید در صورت تغییر کانتور اباتمنت.',
        ],
        importantNotes: ['هرگز بعد از اتمام دهان‌آماده‌سازی، قالب نهایی را قبل از پرداخت کامل مینای تراش‌خورده نگیرید.'],
        qualityChecks: ['فضای کافی اکلوزالی در تمام رست‌سیت‌ها و صافی کامل سطوح تراش‌خورده.'],
        imageIds: ['img-rpd-metal-framework'],
        referenceIds: ['ref-mccracken-13e', 'ref-finlay-sutton'],
      },
    ],
    checkpoints: [
      {
        id: 'rpd-des-cp-1',
        title: 'سنجش زاویه حاده (< ۹۰°) و عمق ۱٫۵ میلی‌متری رست‌سیت اکلوزال',
        description: 'رست‌سیت شکل قاشقی رو به مرکز دندان دارد و تمام زوایای ریج گرد شده‌اند.',
        relatedStepIds: ['rpd-des-step-3', 'rpd-des-step-4'],
        referenceIds: ['ref-mccracken-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'rpd-des-mk-1',
        title: 'تراش ناکافی مارجینال ریج در محل اتصال رست به مینور کانکتور',
        cause: 'ترس از عمق‌دادن روی مارجینال ریج و عمیق‌کردن تنها وسط پیت اکلوزال.',
        whyItMatters: 'موجب نازک شدن شدید فلز درست روی مارجینال ریج و شکستن رست پس از مدت کوتاهی می‌شود.',
        prevention: 'از همان ابتدا عمق ۱٫۵ میلی‌متر روی خط مارجینال ریج و گردشدن کامل خط زاویه را با پروب چک کنید.',
        relatedStepIds: ['rpd-des-step-3'],
        referenceIds: ['ref-mccracken-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'rpd-des-ev-1',
        title: 'صحت طراحی نقشه و کیفیت تراش رست‌سیت‌ها و گایدپلین‌ها',
        acceptanceThreshold: 'طراحی استاندارد منطبق بر کلاس کندی + رست‌سیت‌های ۱٫۵ م‌م با زاویه حاده و فضای کافی مقابل.',
        rejectionCriteria: 'برخورد کانکتور به مارجین لثه یا تیز ماندن زاویه داخلی رست‌سیت.',
        referenceIds: ['ref-mccracken-13e'],
      },
    ],
    deliverables: [
      {
        id: 'rpd-des-del-1',
        title: 'برگه نقشه طراحی RPD و دندان‌های مدل دارای رست‌سیت و گایدپلین تراش‌خورده',
        description: 'ارائه کست طراحی‌شده همراه با تایپودونت آماده‌شده برای بازبینی استاد بخش.',
        requiredCount: 1,
        criteria: ['رعایت فواصل لثه‌ای کانکتورها', 'زاویه قاشقی رست‌ها', 'پرداخت سطوح'],
        isMandatory: true,
        relatedStepIds: ['rpd-des-step-1', 'rpd-des-step-3'],
      },
    ],
    keywords: ['رست سیت', 'کانکتور اصلی', 'گایدپلین', 'RPI', 'Rest Seat', 'Guiding Plane'],
    images: ['img-cand-047-rpd-framework', 'img-rpd-metal-framework', 'img-rpd-kennedy-svg'],
    referenceIds: ['ref-mccracken-13e', 'ref-finlay-sutton'],
    relatedTaskIds: ['rpd-kennedy-surveying', 'rpd-wax-pattern-evaluation'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  {
    id: 'rpd-wax-pattern-evaluation',
    slug: 'rpd-blockout-refractory-wax-pattern-and-framework-tryin',
    categoryId: 'cat-removable-partial-denture',
    titleFa: 'بلاک‌اوت و ریلیف مسترکست، الگوی مومی فریم‌ورک و ارزیابی نشست فریم‌ورک فلزی',
    titleEn: 'Master Cast Blockout/Relief, Refractory Wax-Up & Metal Framework Evaluation',
    shortDescription:
      'آماده‌سازی مسترکست برای دوبلیکیشن (بلاک‌اوت موازی آندرکات‌ها و ریلیف شبکه آکریلیک)، فرم‌دهی الگوی مومی اجزای فریم‌ورک روی کست دیرگداز و بررسی دقیق تطابق نشست فریم‌ورک فلزی.',
    fullIntroduction:
      'بین طراحی دو‌بعدی دندانپزشک و تحویل فریم‌ورک کروم‌کبالت لابراتوار، مراحل حساسی شامل بلاک‌اوت دقیق مسترکست زیر بازوی موم‌تراش سرویور، ایجاد ریلیف برای شبکه نگهدارنده آکریل در نواحی بی‌دندان، الگوسازی مومی روی کست دیرگداز (Refractory Cast) و ارزیابی آزمایشی فریم‌ورک نهایی قرار دارد.',
    educationalRelevance:
      'توانایی تشخیص نقاط تداخل فریم‌ورک فلزی روی مسترکست و بررسی ضخامت صحیح بازوهای کلاسپ و استاپ بافتی (Tissue Stop) مانع تحویل پروتز لق یا آسیب‌رسان به دندان‌های پایه می‌شود.',
    difficulty: 'advanced',
    estimatedDuration: '۱۲۰ دقیقه',
    modelRequirement: 'مسترکست سروی‌شده، سرویور دارای تیغه Wax Trimmer، کست دیرگداز یا نمونه فریم‌ورک فلزی آماده',
    toothSpecification: 'کست پارسیل کلاس I/II یا نمونه فریم‌ورک کروم‌کبالت روی کست گچی',
    learningObjectives: [
      'تفکیک بلاک‌اوت موازی (در مسیر نشست برای گایدپلین‌ها)، بلاک‌اوت شکل‌دار (Ledge برای کلاسپ) و ریلیف زیر شبکه آکریلیک',
      'شناخت توالی ساخت الگوی مومی استاندارد روی کست دیرگداز (شبکه، کانکتور اصلی، رست‌ها، بازوها و Finish Lines داخلی/خارجی)',
      'ساخت استاپ بافتی (Tissue Stop) در انتهای شبکه رتنتیو آکریلیک انتهای آزاد',
      'ارزیابی سیستماتیک تطابق فریم‌ورک فلزی ریخته‌گری‌شده روی مسترکست (رست‌ها، کلاسپ‌ها، کانکتور و عدم لقی)',
    ],
    prerequisites: ['انجام سرویینگ کست و تایید طراحی نقشه RPD'],
    requiredInstruments: [
      'سرویور با تیغه Wax Trimmer و اسپاتول موم #7/#31',
      'ماده آشکارساز نقاط فشار (مثل PIP / خمیر سیلیکون سبک آزمایشگاهی) و گیج ضخامت فلز',
    ],
    requiredMaterials: [
      'موم بلاک‌اوت، صفحات موم ریلیف ۰٫۵–۱ میلی‌متری و پروفیل‌های پیش‌ساخته موم (Plastic/Wax Patterns)',
      'کست گچی و نمونه فریم‌ورک فلزی یا الگوی مومی آموزشی',
    ],
    instrumentIds: ['inst-dental-surveyor', 'inst-lab-spatula-knives', 'inst-wax-carving-kit'],
    materialIds: ['mat-baseplate-modeling-wax', 'mat-dental-gypsum'],
    preparation: [
      'انتقال دقیق خطوط طراحی نقشه و سه نقطه Tripod روی مسترکست قبل از هرگونه موم‌کاری.',
      'قرار دادن مسترکست روی میز سرویور در همان زاویه اصلی Tripodization.',
    ],
    conceptualOverview:
      'فریم‌ورک فلزی RPD هرگز نباید با فشار زیاد روی مسترکست نشانده شود؛ اگر رست‌ها به‌طور کامل درون رست‌سیت ننشسته‌اند، مشکل معمولاً از نقاط تداخل بالای خط سروینگ در گایدپلین یا شولدر بازوی کلاسپ است که با علامت‌گذار نقاط تماس باید اصلاح شود.',
    sections: [
      {
        id: 'rpd-lab-sec-blockout',
        titleFa: 'انواع بلاک‌اوت و ریلیف مسترکست پیش از کپی‌برداری (Duplication)',
        titleEn: 'Parallel Blockout, Arbitrary Blockout & Relief Pads',
        content:
          'بلاک‌اوت موازی دقیقاً زیر خط سروینگ سطوح راهنما با تیغه گرم Wax Trimmer هم‌راستا با مسیر نشست تراشیده می‌شود؛ ریلیف زیر شبکه رتنتیو معمولاً با موم ۲۴ گیج (حدود ۰٫۵–۱ م‌م) ایجاد می‌گردد تا آکریلیک کاملاً دور میله‌های فلزی شبکه را احاطه کند.',
        referenceIds: ['ref-mccracken-13e', 'ref-finlay-sutton'],
      },
    ],
    steps: [
      {
        id: 'rpd-lab-step-1',
        order: 1,
        titleFa: 'اجرای بلاک‌اوت موازی و نصب موم ریلیف زیر شبکه رتنتیو',
        titleEn: 'Parallel Blockout & Wax Relief Placement on Master Cast',
        explanation:
          'تمام آندرکات‌های زیر خط سروینگ (به جز آندرکات نوک بازوی گیرنده) را با موم بپوشانید و با تیغه Wax Trimmer سرویور بتراشید تا دیواره‌های کاملاً موازی با مسیر نشست بسازید؛ سپس موم ریلیف را با یک پنجره ۲×۲ میلی‌متر (Tissue Stop) در انتها روی ریج نصب کنید.',
        substeps: [
          'ایجاد پله راهنما (Ledge) زیر خط سروینگ در باکال اباتمنت‌ها برای قرارگیری یکنواخت الگوی مومی بازوی کلاسپ (اختیاری بر حسب روش).',
          'اطمینان از صاف و براق بودن لبه موم ریلیف پیش از مراحل بعدی.',
        ],
        importantNotes: ['بدون پنجره استاپ بافتی (Tissue Stop)، شبکه فلزی هنگام پرس‌کردن آکریل داخل مفل خم می‌شود و تغییر مکان می‌دهد.'],
        qualityChecks: ['تیغه سرویور از تمام دیواره‌های بلاک‌اوت بدون گیرکردن عبور می‌کند و پنجره استاپ بریده شده است.'],
        imageIds: ['img-rpd-kennedy-svg'],
        referenceIds: ['ref-mccracken-13e'],
      },
      {
        id: 'rpd-lab-step-2',
        order: 2,
        titleFa: 'شکل‌دهی الگوی مومی فریم‌ورک (Wax-Up) بر کست یا شبیه‌ساز دیرگداز',
        titleEn: 'Constructing the RPD Framework Wax Pattern',
        explanation:
          'نوار موم کانکتور اصلی، شبکه رتنتیو، خط پایان‌های فلز-آکریل (Internal & External Finish Lines)، رست‌ها و بازوهای تیپری کلاسپ را بدون حباب و با اتصال روان به یکدیگر فرم دهید.',
        substeps: [
          'برقراری تیپر یکنواخت بازوی گیرنده از شولدر ضخیم به نوک باریک و انعطاف‌پذیر در ناحیه آندرکات.',
          'ایجاد زاویه تیز (< ۹۰°) در External Finish Line بین فلز و محل شروع آکریلیک برای جلوگیری از پریدگی و لق‌شدن لبه آکریل.',
        ],
        importantNotes: ['در محل تلاقی کانکتور اصلی و بازوهای کلاسپ نباید زاویه حفره‌دار یا نازکی وجود داشته باشد.'],
        qualityChecks: ['کل الگوی مومی پیوسته، صیقلی، دارای Finish Lineهای دقیق و ضخامت مناسب است.'],
        imageIds: ['img-rpd-wax-pattern'],
        referenceIds: ['ref-mccracken-13e', 'ref-finlay-sutton'],
      },
      {
        id: 'rpd-lab-step-3',
        order: 3,
        titleFa: 'مرور فرآیند اسپروگذاری، ریخته‌گری کروم‌کبالت و پرداخت',
        titleEn: 'Spruing, Casting & Electrolytic Polishing Overview',
        explanation:
          'مسیرهای تغذیه فلز مذاب (Sprues) از مخروط مرکزی به نواحی ضخیم‌تر فریم‌ورک، سوختن موم (Burnout) و مراحل ساب‌زنی و پولیش الکتروشیمیایی بدون سایش نقاط تماس داخلی رست‌ها را بررسی کنید.',
        substeps: [
          'حفظ سطح داخلی کلاسپ و رست از پولیش خشن سنگ‌زنی تا تطابق دقیق روی مینای دندان باقی بماند.',
          'پرداخت آینه‌ای سطح بیرونی کانکتور و بازوها برای راحتی زبان و کاهش تجمع پلاک.',
        ],
        importantNotes: ['پرداخت بیش‌ازحد سطح داخلی بازوی متقابل یا گایدپلین موجب لقی پروتز و از دست رفتن گیر می‌شود.'],
        qualityChecks: ['شناخت کامل نقاط مجاز و غیرمجاز پولیش در فریم‌ورک فلزی.'],
        imageIds: ['img-rpd-metal-framework'],
        referenceIds: ['ref-mccracken-13e', 'ref-phillips-13e'],
      },
      {
        id: 'rpd-lab-step-4',
        order: 4,
        titleFa: 'ارزیابی نشست فریم‌ورک فلزی روی مسترکست و کشف نقاط تداخل',
        titleEn: 'Evaluating Metal Framework Fit & Adjusting Interferences',
        explanation:
          'فریم‌ورک فلزی آماده را به‌آرامی در راستای مسیر نشست روی مسترکست قرار دهید و نشست کامل همه رست‌ها، تماس یکنواخت کانکتور اصلی با کام/لینگوال و موقعیت نوک کلاسپ‌ها را ارزیابی کنید.',
        substeps: [
          'بررسی عدم وجود فاصله (Gap) بین کف فلز رست و دیواره رست‌سیت تراش‌خورده.',
          'تست ثبات: فشار بر دو طرف کانکتور نباید حرکت چرخشی شدید (Rocking) روی کست ایجاد کند.',
        ],
        importantNotes: ['هرگز هنگام نشست فریم‌ورک روی کست گچی فشار خشنی وارد نکنید که لبه‌های گچ دندان‌ها بتراشد و خطای نشست کاذب پنهان بماند.'],
        qualityChecks: ['تمام رست‌ها، کلاسپ‌ها و Tissue Stop با مسترکست تطابق کامل و بدون لقی دارند.'],
        imageIds: ['img-rpd-metal-framework'],
        referenceIds: ['ref-mccracken-13e', 'ref-finlay-sutton'],
      },
    ],
    checkpoints: [
      {
        id: 'rpd-lab-cp-1',
        title: 'نشست کامل رست‌ها در رست‌سیت بدون سایش کست گچی',
        description: 'تمام رست‌های اکلوزال بدون فاصله قابل‌رویت روی کست می‌نشینند.',
        relatedStepIds: ['rpd-lab-step-4'],
        referenceIds: ['ref-mccracken-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'rpd-lab-mk-1',
        title: 'نبود External Finish Line تیز در محل تلاقی فلز و آکریلیک',
        cause: 'صاف‌کردن شیب‌دار لبه موم محل اتصال سدل آکریل به کانکتور اصلی.',
        whyItMatters: 'باعث نازک‌شدن لبه آکریلیک، نشت رنگ‌دانه‌ها و شکستن تدریجی لبه پروتز می‌شود.',
        prevention: 'یک پله خطی واضح با زاویه کمتر از ۹۰ درجه روی خط پایان موم ایجاد کنید.',
        relatedStepIds: ['rpd-lab-step-2'],
        referenceIds: ['ref-mccracken-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'rpd-lab-ev-1',
        title: 'کیفیت الگوی مومی/بلاک‌اوت و دقت ارزیابی تطابق فریم‌ورک',
        acceptanceThreshold: 'بلاک‌اوت موازی تمیز، حضور Tissue Stop و نشست کامل بدون لقی فریم‌ورک روی مسترکست.',
        rejectionCriteria: 'برخورد کانکتور یا کلاسپ بدون تطابق با گچ یا نشست ناقص رست‌ها.',
        referenceIds: ['ref-mccracken-13e'],
      },
    ],
    deliverables: [
      {
        id: 'rpd-lab-del-1',
        title: 'مسترکست بلاک‌اوت‌شده و چک‌لیست ارزیابی فریم‌ورک مومی یا فلزی',
        description: 'ارائه کست آماده‌شده همراه با گزارش نقاط تطابق فریم‌ورک برای تایید استاد.',
        requiredCount: 1,
        criteria: ['تیغه سرویور بدون مانع عبور کند', 'تمام رست‌ها کاملاً نشسته باشند'],
        isMandatory: true,
        relatedStepIds: ['rpd-lab-step-1', 'rpd-lab-step-4'],
      },
    ],
    keywords: ['بلاک اوت', 'کست دیرگداز', 'فریم ورک', 'کروم کبالت', 'Wax Pattern', 'Blockout'],
    images: ['img-cand-047-rpd-framework', 'img-rpd-wax-pattern', 'img-rpd-metal-framework', 'img-rpd-kennedy-svg'],
    referenceIds: ['ref-mccracken-13e', 'ref-finlay-sutton', 'ref-phillips-13e'],
    relatedTaskIds: ['rpd-kennedy-surveying', 'rpd-components-design'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
];
