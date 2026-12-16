import type { PracticalTask } from '@/src/types/content';

/**
 * Phase 4 Practical Preclinical Exercises (11 tasks):
 * - 13. Infection Control (کنترل عفونت): +5 tasks
 * - 14. Dental Ergonomics & Clinical Setup (ارگونومی و آماده‌سازی محیط کار): +6 tasks
 */
export const TASKS_IC_ERG_P4: PracticalTask[] = [
  // =========================================================================
  // 13. INFECTION CONTROL (+5)
  // =========================================================================
  {
    id: 'ic-instrument-transport-cleaning',
    slug: 'ic-instrument-transport-ultrasonic-cleaning-and-packaging',
    categoryId: 'cat-infection-control',
    titleFa: 'انتقال ایمن ابزار آلوده، شستشو در التراسونیک و بسته‌بندی در پَک اتوکلاو',
    titleEn: 'Safe Instrument Transport, Ultrasonic Cleaning & Sterilization Packaging',
    shortDescription:
      'اجرای زنجیره یک‌طرفه پردازش مجدد ابزار از صندلی تا اتاق استریلیزاسیون: حمل در باکس سفت درب‌دار، شستشو با دستکش مقاوم به سوراخ‌شدن در التراسونیک، خشک‌کردن و سیل‌پک با اندیکاتور داخلی.',
    fullIntroduction:
      'بخش عمده آسیب‌های ناشی از ابزار تیز (Sharps Injuries) نه هنگام کار روی مدل یا بیمار، بلکه در حین جمع‌آوری، شستشوی دستی و بسته‌بندی ابزارها رخ می‌دهد. قوانین کنترل عفونت CDC تاکید دارند که از جابه‌جایی ابزار آلوده به شکل باز پرهیز شود و شستشوی مکانیکی با دستگاه التراسونیک یا واشر-دیزاینفکتور به‌جای شستشوی دستی با برس ترجیح داده شود.',
    educationalRelevance:
      'پیاده‌سازی کامل جریان «آلوده -> شستشو/خشک‌کردن -> بازبینی و پک -> اتوکلاو -> انبارش تمیز» در محیط شبیه‌سازی‌شده فانتوم از بروز خطاهای جبران‌ناپذیر در استریلیزاسیون ابزارهای کلینیکی جلوگیری می‌کند.',
    difficulty: 'introductory',
    estimatedDuration: '۶۰ دقیقه',
    modelRequirement: 'کیسه/ظرف حمل ابزار سفت درب‌دار، دستگاه التراسونیک آزمایشگاهی، ایستگاه پک و رول استریل',
    toothSpecification: 'بدون مداخله دندانی؛ تمرین با ست کامل ابزار معاینه و ترمیمی آزمایشگاهی',
    learningObjectives: [
      'جابه‌جایی ست ابزار کارشده در کاست بسته یا ظرف سفت ضدنشت با علامت ایمنی زیستی بدون تماس دست برهنه',
      'اجرای صحیح چرخه التراسونیک با محلول آنزیمی مناسب، استفاده از دستکش ضخیم مقاوم به سوراخ‌شدن (Heavy-Duty Utility Gloves) و بستن درب دستگاه هنگام کار',
      'بازبینی، خشک‌کردن کامل و قراردادن ابزار با دهانه باز (مانند قیچی و پنس) داخل پاکت اتوکلاو همراه با اندیکاتور شیمیایی کلاس ۴ یا ۵ داخلی',
    ],
    prerequisites: ['ic-ppe-hand-hygiene', 'ic-spaudling-sterilization'],
    requiredInstruments: [
      'ست ابزار نمونه (آینه، سوند، پنس، اسکیلر، قیچی/سوزن‌گیر لولایی)',
      'دستگاه التراسونیک کلینر آزمایشگاهی دارای سبد و درب',
      'دستگاه حرارتی پرس پاکت استریل (Heat Sealer) یا پاکت خودچسب',
    ],
    requiredMaterials: [
      'دستکش کار سنگین (Utility Gloves)، محلول دترجنت آنزیمی مخصوص التراسونیک، پاکت کاغذ-پلاستیک استریل و اندیکاتور شیمیایی داخلی',
    ],
    instrumentIds: ['inst-ultrasonic-cleaner-tank', 'inst-autoclave-pouches-ui', 'inst-dental-mirror', 'inst-needle-holder-scissors'],
    materialIds: ['mat-sterilization-pouches', 'mat-ppe-barriers'],
    preparation: [
      'پوشیدن دستکش سنگین Utility، گان، عینک ایمنی و ماسک پیش از دست‌زدن به سبد ابزار آلوده.',
      'چک سطح محلول تازه آنزیمی داخل مخزن التراسونیک و بررسی نداشتن ترک یا شکستگی روی سبد.',
    ],
    conceptualOverview:
      'شستشوی دستی ابزارهای ریز فقط در صورت نبود جایگزین مکانیکی و با گرفتن ابزار با پنس و شستن زیر سطح آب (برای پیشگیری از پاشش آئروسل) مجاز است. همیشه ابزارهای لولایی باید در حالت باز درون پاکت اتوکلاو قرار گیرند تا بخار به مفصل برسد.',
    sections: [
      {
        id: 'ic-trans-sec-1',
        titleFa: 'اصل طراحی یک‌طرفه (Unidirectional Workflow) در CSR',
        titleEn: 'Receiving, Cleaning, Packaging & Sterilization Zones',
        content:
          'در مرکز استریلیزاسیون (Central Sterilization Room)، ابزار از سمت دریافت آلوده وارد شده، پس از شستشو و خشک‌شدن کامل (رطوبت داخل پاکت کاغذی باعث پاره شدن کاغذ و اختلال در سترون‌سازی می‌شود) در بخش بسته‌بندی قرار می‌گیرد و پس از خروج از اتوکلاو به ناحیه خشک و تمیز منتقل می‌شود.',
        referenceIds: ['ref-cdc-dental-2016', 'ref-cdc-2003-guidelines'],
      },
    ],
    steps: [
      {
        id: 'ic-trans-step-1',
        order: 1,
        titleFa: 'جمع‌آوری در کانتینر سفت و پیش‌تمیزکاری بدون تماس دست',
        titleEn: 'Rigid Container Transport & Mechanical Loading',
        explanation:
          'ابزارها را با دستکش مقاوم داخل کاست سوراخ‌دار یا ظرف سفت درب‌دار قرار دهید و به ناحیه شستشو ببرید. خرده مواد سخت‌نشده (مثل سمان یا رزین تازه) را فوراً پیش از خشک‌شدن با گاز پاک کنید.',
        substeps: [
          'هرگز ابزارهای تیز را در سینی روباز در راهرو حمل نکنید.',
          'جداسازی فایل‌های اندو یا ابزارهای فوق‌ظریف در سبد مشبک جداگانه.',
        ],
        importantNotes: ['گذاشتن سمان خشک‌شده روی اسپاتول در التراسونیک، سمان سخت‌شده را به آسانی پاک نمی‌کند؛ تمیزکاری اولیه سر صندلی حیاتی است.'],
        qualityChecks: ['انتقال بدون ریزش یا تماس ابزار تیز با دستکش معاینه نازک.'],
        imageIds: ['img-p4-ic-central-sterilization-room', 'img-ic-spalding-svg'],
        referenceIds: ['ref-cdc-dental-2016'],
      },
      {
        id: 'ic-trans-step-2',
        order: 2,
        titleFa: 'شستشو با دستگاه التراسونیک و شستشوی آبکشی نهایی',
        titleEn: 'Ultrasonic Detergent Cycle & Final Rinse/Dry',
        explanation:
          'سبد ابزار را بدون روی‌هم‌انباشتن بیش‌ازحد درون محلول آنزیمی التراسونیک بگذارید، درب دستگاه را ببندید، چرخه ۱۰–۱۵ دقیقه‌ای (طبق IFU دستگاه) را اجرا کرده و سپس ابزارها را آبکشی و با حوله تمیز یا هوا خشک کنید.',
        substeps: [
          'تست دوره‌ای عملکرد حباب‌زایی (Aluminum Foil Test) طبق دستور کار آزمایشگاه.',
          'اجتناب از قرار دادن هندپیس توربین داخل مخزن التراسونیک (هندپیس با دستور سازنده پاک و روغن‌کاری می‌شود).',
        ],
        importantNotes: ['روشن کردن التراسونیک با درب باز باعث پخش آئروسل آلوده در هوای اتاق استریلیزاسیون می‌شود.'],
        qualityChecks: ['نبود هیچ ذره قابل رویت سیمان، خون شبیه‌سازی یا زنگار پس از خشک شدن ابزارها.'],
        imageIds: ['img-p4-ic-central-sterilization-room', 'img-ic-autoclave-tray'],
        referenceIds: ['ref-cdc-dental-2016', 'ref-cdc-2003-guidelines'],
      },
      {
        id: 'ic-trans-step-3',
        order: 3,
        titleFa: 'بازبینی کارایی، قرار دادن اندیکاتور داخلی و پک کردن استاندارد',
        titleEn: 'Inspection, Internal Chemical Indicator Placement & Pouching',
        explanation:
          'ابزار خشک‌شده را در پاکت استریل با فضای کافی بگذارید، ابزارهای لولایی را در وضعیت نیمه‌باز قفل‌نشده قرار دهید، اندیکاتور شیمیایی داخلی (کلاس ۴ یا ۵) را داخل پاکت بگذارید و چسب یا دوخت حرارتی لبه پاکت را بدون چین‌خوردگی بزنید و تاریخ/تاریخچه دستگاه را روی لبه حاشیه یادداشت کنید.',
        substeps: [
          'نوشتن تاریخ روی لبه پلاستیکی/کاغذی بیرون خط دوخت (استفاده از ماژیک غیرسمی مخصوص نه خودکار نوک‌تیز روی قسمت میانی کاغذ).',
          'چینش پاکت‌ها به صورت ایستاده یا کاغذ رو به پلاستیک روی سینی اتوکلاو بدون پرکردن بیش از حد.',
        ],
        importantNotes: ['قراردادن اندیکاتور روی سطح بیرونی کافی نیست؛ بخار باید به درون پاکت برسد و اندیکاتور داخلی تغییر رنگ استاندارد را بدهد.'],
        qualityChecks: ['دوخت صاف بدون شکاف، ابزار لولایی باز و حضور اندیکاتور داخلی قابل خواندن.'],
        imageIds: ['img-ic-sterilization-load', 'img-p4-ic-chemical-biological-indicators'],
        referenceIds: ['ref-cdc-dental-2016'],
      },
    ],
    clinicalLabNotes: [
      'چنانچه پاکت استریل پس از خروج از اتوکلاو خیس باشد یا سوراخ شده باشد، محتویات آن غیرقابل استفاده تلقی شده و باید مجدداً پک و استریل شود.',
    ],
    checkpoints: [
      {
        id: 'ic-trans-cp-1',
        title: 'سیکل کامل حمل، شستشوی التراسونیک و پک‌کردن یکپارچه',
        description: 'ست ابزار بدون آسیب شستشو و خشک شد و با اندیکاتور داخلی بدون چین‌خوردگی پک گردید.',
        relatedStepIds: ['ic-trans-step-1', 'ic-trans-step-2', 'ic-trans-step-3'],
        referenceIds: ['ref-cdc-dental-2016'],
      },
    ],
    commonMistakes: [
      {
        id: 'ic-trans-mk-1',
        title: 'بستن قفل قیچی یا سوزن‌گیر هنگام پک‌کردن یا نوشتن با خودکار نوک‌تیز وسط کاغذ پاکت',
        cause: 'شتاب‌زدگی در پک کردن و عدم توجه به مسیر نفوذ بخار و یکپارچگی سد کاغذی.',
        whyItMatters: 'مفصل قفل‌شده استریل نمی‌شود و جوهر یا نوک خودکار می‌تواند پاکت را میکرو-سوراخ کند.',
        prevention: 'باز گذاشتن مفصل ابزارهای لولایی و نوشتن برچسب فقط در حاشیه بیرون از خط سیل پاکت.',
        relatedStepIds: ['ic-trans-step-3'],
        referenceIds: ['ref-cdc-dental-2016'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'ic-trans-ev-1',
        title: 'ممیزی عملی ایستگاه بسته‌بندی و التراسونیک',
        acceptanceThreshold: 'استفاده از دستکش ضخیم، بسته بودن درب التراسونیک، خشک‌بودن ابزار در پک، باز بودن لولا و درج اندیکاتور داخلی.',
        rejectionCriteria: 'جا انداختن اندیکاتور داخلی، پک کردن ابزار خیس یا شستشوی توربین در التراسونیک.',
        referenceIds: ['ref-cdc-dental-2016'],
      },
    ],
    completionIndicators: ['تحویل ۲ پک استریل آماده اتوکلاو طبق استاندارد با چک‌لیست امضاشده.'],
    deliverables: [
      {
        id: 'ic-trans-del-1',
        title: 'دو پک استاندارد آماده اتوکلاو + فرم ممیزی مسیر آلوده به تمیز',
        description: 'پک‌های بسته‌بندی‌شده و برگه چک‌لیست — ۲ پک + ۱ فرم',
        requiredCount: 1,
        criteria: ['در کل مراحل شستشو دستکش مقاوم Utility و حفاظ چشمی پوشیده بود.', 'ابزارها پیش از بسته‌بندی کاملاً خشک و از نظر سلامت بررسی شدند.', 'اندیکاتور شیمیایی داخل پاکت بوده و درز حرارتی یا چسب بدون چروک بسته شد.'],
        isMandatory: true,
        relatedStepIds: ['ic-trans-step-1', 'ic-trans-step-2', 'ic-trans-step-3'],
      },
    ],
    keywords: ['التراسونیک', 'بسته‌بندی استریل', 'اندیکاتور', 'Ultrasonic Cleaning', 'Sterilization Pouches', 'CSR'],
    relatedTaskIds: ['ic-spaudling-sterilization', 'ic-sharps-waste-management'],
    referenceIds: ['ref-cdc-dental-2016', 'ref-cdc-2003-guidelines'],
    images: ['img-cand-180-autoclave-pouch', 'img-cand-136-autoclave-loading', 'img-p4-ic-central-sterilization-room', 'img-ic-sterilization-load', 'img-p4-ic-chemical-biological-indicators'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'ic-duwl-waterline-flushing',
    slug: 'ic-dental-unit-waterlines-flushing-and-monitoring',
    categoryId: 'cat-infection-control',
    titleFa: 'مدیریت خطوط آب یونیت فانتوم (DUWL)، فلاشینگ خطوط و پایش کیفی بیوفیلم',
    titleEn: 'Dental Unit Waterlines (DUWL) Flushing, Treatment & Microbial Monitoring Simulation',
    shortDescription:
      'اجرای پروتکل تخلیه آب (Flushing) پیش از شروع جلسه و پس از کار با هر بخش، کنترل بطری آب مستقل یونیت و آشنایی با استاندارد CDC برای شمارش باکتریایی (≤500 CFU/mL).',
    fullIntroduction:
      'لوله‌های باریک پلاستیکی آب‌رسان داخل یونیت‌های دندانپزشکی و فانتوم (Dental Unit Waterlines) دارای نسبت سطح به حجم بسیار بالایی هستند و به علت سکون آب در ساعات غیرکاری مستعد تشکیل لایه میکروبی چسبنده (Biofilm) می‌شوند. حتی در آزمایشگاه فانتوم، آئروسل توربین و سرنگ آب-هوا مستقیماً از همین خطوط تغذیه می‌شود.',
    educationalRelevance:
      'استاندارد CDC حداکثر تعداد باکتری‌های هتروتروف آب خروجی یونیت را کمتر یا مساوی ۵۰۰ واحد تشکیل‌دهنده کلنی در میلی‌لیتر (≤500 CFU/mL؛ هم‌سطح آب آشامیدنی ایمن) تعیین کرده است که دستیابی به آن مستلزم فلاشینگ منظم، تصفیه/شوک شیمیایی بطری مستقل و پایش دوره‌ای است.',
    difficulty: 'introductory',
    estimatedDuration: '۴۵ دقیقه',
    modelRequirement: 'ایستگاه یونیت فانتوم مجهز به بطری آب مستقل، شلنگ‌های توربین/ایروموتور و پوار آب-هوا',
    toothSpecification: 'بدون کار دندانی؛ تمرین کار روی مدار آب‌رسانی یونیت فانتوم',
    learningObjectives: [
      'اجرای فلاشینگ ۲۰ تا ۳۰ ثانیه‌ای تمامی خطوط آب‌دار (سرنگ آب-هوا و شلنگ توربین بدون هندپیس یا با هندپیس پس از کار) قبل و بین نوبت‌های کاری',
      'باز کردن، تخلیه، پرکردن ایمن و کنترل قرص/محلول نگه‌دارنده آب در بطری مستقل یونیت طبق دستور کارخانه (IFU)',
      'تبیین استاندارد CDC برای آب غیرجراحی یونیت (≤500 CFU/mL) و روش نمونه‌گیری شبیه‌سازی‌شده برای تست شمارش پلیت یا استریپ تست آب',
    ],
    prerequisites: ['ic-ppe-hand-hygiene', 'ic-unit-barriers-waste'],
    requiredInstruments: ['تایمر آزمایشگاهی', 'بشر/پیمانه جمع‌آوری فلاشینگ در سینک یا مکنده پرقدرت', 'آچار/کیت بطری آب یونیت'],
    requiredMaterials: ['بطری مستقل آب یونیت، دستمال ضدعفونی‌کننده سطوح، ظرف نمونه‌برداری شبیه‌سازی DUWL و برگه چک‌لیست کیفی'],
    instrumentIds: ['inst-high-low-handpiece'],
    materialIds: ['mat-surface-disinfectant-wipes', 'mat-ppe-barriers'],
    preparation: [
      'پوشیدن PPE کامل شامل عینک و ماسک قبل از فلاشینگ به علت پاشش قطرات آب.',
      'اطمینان از بسته بودن فشار باد بطری مستقل (تخلیه فشار از شیر سوییچ روی بدنه یونیت پیش از باز کردن بطری آب!).',
    ],
    conceptualOverview:
      'پرهیز از باز کردن بطری تحت فشار باد بسیار مهم است. همچنین اگر فلاشینگ مستقیم در کاسه کراشوار انجام شود، جهت سرنگ باید رو به پایین و نزدیک تخلیه باشد یا درون لوله ساکشن پرقدرت (HVE) گرفته شود تا آئروسل پراکنده نشود.',
    sections: [
      {
        id: 'ic-duwl-sec-1',
        titleFa: 'سه ستون اصلی حفظ کیفیت آب یونیت طبق راهنمای CDC',
        titleEn: 'CDC Three Pillars of DUWL Management',
        content:
          '۱) استفاده از سیستم‌های منبع آب مستقل یا تصفیه مداوم همراه با ضدعفونی دوره‌ای (Shocking) طبق IFU؛ ۲) تخلیه (Purge/Flush) خطوط در شروع روز و بین جلسات به مدت حداقل ۲۰–۳۰ ثانیه جهت کاهش باکتری‌های پلانکتونیک؛ ۳) پایش دوره‌ای میکروبی (Monitoring) برای اطمینان از زیر ۵۰۰ CFU/mL ماندن آب خروجی.',
        referenceIds: ['ref-cdc-duwl-quality', 'ref-cdc-dental-2016'],
      },
    ],
    steps: [
      {
        id: 'ic-duwl-step-1',
        order: 1,
        titleFa: 'تخلیه ایمن فشار بطری مستقل، بازرسی و پرکردن آب استاندارد',
        titleEn: 'Independent Water Bottle Depressurization & Refill',
        explanation:
          'ابتدا سوئیچ فشار هوای بطری را قطع و از آزاد شدن فشار هوا مطمئن شوید؛ بطری را باز کرده، واشر (O-ring) و لوله مکش داخلی را از نظر تغییر رنگ یا بیوفیلم بررسی کنید، با آب مناسب و قرص/محلول طبق IFU پر کرده و دوباره محکم ببندید.',
        substeps: [
          'لمس نکردن لوله مکش داخلی بطری با دست آلوده هنگام جابه‌جایی.',
          'بستن دقیق درب بطری و چک عدم نشت هوا پس از برقراری فشار.',
        ],
        importantNotes: ['تعمیر یا شستشوی بطری با دستکش کثیف یا قرار دادن لوله مکش روی میز آزمایشگاه خود عامل ورود بیوفیلم جدید است.'],
        qualityChecks: ['آب تمیز در بطری بدون نشتی هوا و ثبت تاریخ شوک/تعویض آب روی برچسب بطری.'],
        imageIds: ['img-p4-ic-duwl-monitoring-loop', 'img-m35-138-duwl-bottle-mdpi'],
        referenceIds: ['ref-cdc-duwl-quality'],
      },
      {
        id: 'ic-duwl-step-2',
        order: 2,
        titleFa: 'اجرای فلاشینگ ۲۰ تا ۳۰ ثانیه‌ای سرنگ آب-هوا و شلنگ توربین',
        titleEn: '20-30 Second Line Flushing into HVE/Drain',
        explanation:
          'تمام خطوط آب‌دار فعال یونیت فانتوم را برای حداقل ۲۰ تا ۳۰ ثانیه روی تایمر به داخل لوله HVE یا مسیر تخلیه بدون پاشش فلاش کنید تا آب راکد داخل لوله‌ها خارج شود.',
        substeps: [
          'پاک کردن یا تعویض سری یک‌بارمصرف سرنگ آب-هوا.',
          'اجرای فلاشینگ کوتاه بعد از جدا کردن توربین برای پاک‌سازی مکش معکوس (Suck-back).',
        ],
        importantNotes: ['در پایان کار روزانه طبق دستور سازنده یونیت، تخلیه هوا (Dry Purge) می‌تواند از رشد شبانه بیوفیلم بکاهد.'],
        qualityChecks: ['ثبت تایم دقیق ۳۰ ثانیه فلاشینگ با کمترین پاشش قطرات در محیط اطراف.'],
        imageIds: ['img-p4-ic-duwl-monitoring-loop', 'img-p4-erg-hve-suction-ergonomics', 'img-m35-138-duwl-hve-flushing-svg'],
        referenceIds: ['ref-cdc-duwl-quality', 'ref-cdc-dental-2016'],
      },
      {
        id: 'ic-duwl-step-3',
        order: 3,
        titleFa: 'شبیه‌سازی نمونه‌گیری پایش DUWL و تفسیر آستانه ۵۰۰ CFU/mL',
        titleEn: 'DUWL Water Sampling Simulation & 500 CFU/mL Threshold Audit',
        explanation:
          'روش برداشت نمونه آب از خطوط یونیت (پس از فلاشینگ استاندارد و بدون تماس دهانه سرنگ با لبه ویال استریل) را تمرین کرده و نتیجه فرضی ۳ گزارش آزمایش آب را بر اساس استاندارد ≤500 CFU/mL طبقه‌بندی و اقدام اصلاحی هر کدام را بنویسید.',
        substeps: [
          'ثبت مشخصات کامل ایستگاه فانتوم، تاریخ نمونه‌گیری و نام لاین (سرنگ در برابر توربین) روی ویال.',
          'تعیین پروتکل اقدام اصلاحی (توقف استفاده، شوک درمانی طبق IFU، بازتست) در صورت نتیجه بالای ۵۰۰ CFU/mL.',
        ],
        importantNotes: ['فلاشینگ به تنهایی بیوفیلم چسبیده به دیواره داخلی لوله را پاک نمی‌کند؛ بلکه حتماً باید با درمان شیمیایی مداوم یا دوره‌ای همراه شود.'],
        qualityChecks: ['تعیین صحیح حد مجاز ۵۰۰ و اقدام اصلاحی در سناریوی تست.'],
        imageIds: ['img-p4-ic-duwl-monitoring-loop'],
        referenceIds: ['ref-cdc-duwl-quality'],
      },
    ],
    clinicalLabNotes: [
      'برای اعمال جراحی دهانی (مثل برش استخوان یا فلپ در کلینیک)، آب خطوط معمولی یونیت هرگز مجاز نیست و باید از سرم استریل و تیوبینگ استریل جداگانه استفاده شود.',
    ],
    checkpoints: [
      {
        id: 'ic-duwl-cp-1',
        title: 'اجرای ایمن سرویس بطری، فلاشینگ ۳۰ ثانیه‌ای و تفسیر تست آب',
        description: 'هر دو عملیات تخلیه فشار بطری و فلاشینگ کنترل‌شده انجام و گزارش آستانه ۵۰۰ CFU/mL تکمیل شد.',
        relatedStepIds: ['ic-duwl-step-1', 'ic-duwl-step-2', 'ic-duwl-step-3'],
        referenceIds: ['ref-cdc-duwl-quality'],
      },
    ],
    commonMistakes: [
      {
        id: 'ic-duwl-mk-1',
        title: 'باز کردن بطری آب یونیت قبل از خالی کردن فشار باد سیستم',
        cause: 'فراموش کردن کلید قطع فشار هوا روی یونیت.',
        whyItMatters: 'باعث پرتاب شدن بطری و پاشش شدید آب به صورت و لباس اپراتور می‌شود.',
        prevention: 'چک کردن صدای تخلیه کامل باد و شل‌شدن بطری پیش از باز کردن رزوه‌ها.',
        relatedStepIds: ['ic-duwl-step-1'],
        referenceIds: ['ref-cdc-duwl-quality'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'ic-duwl-ev-1',
        title: 'ارزیابی عملی مدیریت DUWL یونیت فانتوم',
        acceptanceThreshold: 'تخلیه ایمن فشار بطری، اجرای فلاشینگ ۳۰ ثانیه‌ای در HVE و آگاهی کامل از حد ۵۰۰ CFU/mL و نیاز به شوک دوره‌ای.',
        rejectionCriteria: 'باز کردن بطری تحت فشار یا تصور غلط اینکه فلاشینگ تنها برای حذف بیوفیلم کافی است.',
        referenceIds: ['ref-cdc-duwl-quality'],
      },
    ],
    completionIndicators: ['سرویس و برچسب‌گذاری بطری یونیت و تحویل کاربرگ سناریوی پایش آب.'],
    deliverables: [
      {
        id: 'ic-duwl-del-1',
        title: 'لاگ‌بوک روزانه فلاشینگ و تفسیر تست کیفی DUWL ایستگاه فانتوم',
        description: 'برگه ثبت سرویس یونیت — ۱ برگه کامل',
        requiredCount: 1,
        criteria: ['فشار هوای بطری قبل از باز کردن تخلیه شد.', 'لوله‌ها به مدت ۲۰–۳۰ ثانیه درون مکنده یا مسیر تخلیه فلاش شدند.', 'آستانه CDC (≤500 CFU/mL) و تفاوت آب جراحی از غیرجراحی ثبت شد.'],
        isMandatory: true,
        relatedStepIds: ['ic-duwl-step-1', 'ic-duwl-step-2', 'ic-duwl-step-3'],
      },
    ],
    keywords: ['خطوط آب یونیت', 'بیوفیلم', 'فلاشینگ', 'DUWL', '500 CFU/mL', 'Biofilm'],
    relatedTaskIds: ['ic-unit-barriers-waste', 'ic-aerosol-splatter-containment'],
    referenceIds: ['ref-cdc-duwl-quality', 'ref-cdc-dental-2016'],
    images: ['img-cand-138-ic-duwl-test-kit', 'img-b8-138-duwl-bottle-flush-valve', 'img-b8-138-duwl-delivery-circuit', 'img-b11-138-duwl-umbilical-selector', 'img-b12-138-duwl-waterline-schematic', 'img-b12-138-duwl-maintenance-cartridge', 'img-p4-ic-duwl-monitoring-loop', 'img-p4-erg-hve-suction-ergonomics', 'img-m35-138-duwl-bottle-mdpi', 'img-m35-138-duwl-hve-flushing-svg', 'img-p2-138-duwl-shock-cycle-svg'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'ic-sharps-waste-management',
    slug: 'ic-sharps-safety-one-handed-scoop-and-waste-segregation',
    categoryId: 'cat-infection-control',
    titleFa: 'پیشگیری از آسیب ابزار تیز (Sharps Safety)، درپوش‌گذاری یک‌دستی و تفکیک پسماند',
    titleEn: 'Sharps Injury Prevention, One-Handed Scoop Technique & Dental Waste Segregation',
    shortDescription:
      'تمرین عملی روش یک‌دستی اسکوپ (One-Handed Scoop) برای سرسوزن، تعویض ایمن تیغ بیستوری با هموستات یا ریموور، مدیریت سیفتی‌باکس تا خط سه‌چهارم و تفکیک پسماندهای آزمایشگاهی.',
    fullIntroduction:
      'جراحات ناشی از سرسوزن، تیغ جراحی، سیم‌های ارتودنسی، فرزهای نوک‌تیز و فایل‌های اندو از مهم‌ترین خطرات شغلی در دندانپزشکی هستند. حتی در آزمایشگاه پره‌کلینیک، کار با تیغ بیستوری، انتهای سیم استیل ارتودنسی، سوزن بخیه و فایل‌ها نیاز به تثبیت عادت‌های مهندسی-ایمنی (مانند هرگز نگه‌داشتن درپوش سوزن با دست مقابل) دارد.',
    educationalRelevance:
      'اگر دانشجو از همین دوره پره‌کلینیک روش اسکوپ یک‌دستی (One-Handed Scoop) یا ابزارهای نگهدارنده مکانیکی را به‌طور خودکار به کار ببرد، احتمال حوادث پرخطر در بخش‌های کلینیکی جراحی و اندو به صفر نزدیک می‌شود.',
    difficulty: 'introductory',
    estimatedDuration: '۴۵ دقیقه',
    modelRequirement: 'ایستگاه شبیه‌سازی ایمنی ابزار تیز مجهز به سرنگ تمرینی بی‌دارو/بدون تماس بیمار، تیغ تمرینی، هموستات، سیفتی‌باکس استاندارد و سطل‌های تفکیک پسماند',
    toothSpecification: 'بدون مداخله دندانی؛ تمرین ایمنی رفتاری با ابزارهای تیز آزمایشگاهی',
    learningObjectives: [
      'اجرای بی‌نقص روش One-Handed Scoop برای گذاشتن درپوش سرنگ بدون هیچ گونه نزدیک‌شدن دست آزاد به نوک سوزن',
      'نصب و جداسازی ایمن تیغ جراحی از دسته بیستوری با استفاده از سوزن‌گیر یا هموستات رو به پایین و دور از بدن',
      'تفکیک دقیق ۵ جریان پسماند: تیز/برنده (Sharps)، عفونی شبیه‌سازی، عادی، شیمیایی/رادیولوژی، و ضایعات آمالگام',
    ],
    prerequisites: ['ic-ppe-hand-hygiene', 'ic-unit-barriers-waste'],
    requiredInstruments: ['سوزن‌گیر یا هموستات بدون لغزش برای کار با تیغ بیستوری', 'دسته بیستوری شماره ۳', 'کاتر دیستال یا سیم‌چین ارتودنسی با نگهدارنده سیم'],
    requiredMaterials: ['سرنگ آموزشی و درپوش استاندارد، تیغ تمرینی، ظرف سفت ضدنشت سیفتی‌باکس (Sharps Container)، و نمونه‌های شبیه‌سازی پسماند برای تفکیک'],
    instrumentIds: ['inst-needle-holder-scissors', 'inst-scalpel-minnesota-retractor', 'inst-band-pusher-distal-cutter'],
    materialIds: ['mat-ppe-barriers', 'mat-dental-amalgam'],
    preparation: [
      'قرار دادن سیفتی‌باکس در دسترس بغل دست و در ارتفاع دید (هرگز زیر میز یا با دهانه بالاتر از شانه!).',
      'پوشیدن عینک ایمنی و دستکش پیش از دست‌زدن به هر تیغ یا سرسوزن آموزشی.',
    ],
    conceptualOverview:
      'قانون مطلق CDC: هرگز سرپوش سوزن را با دو دست به سمت هم هدایت نکنید (Two-Handed Recapping ممنوع است)، سوزن را خم یا نشکنید، و ظرف سیفتی‌باکس را از خط علامت‌گذاری‌شده (حدود ۲/۳ تا ۳/۴ ظرفیت) پرتر نکنید.',
    sections: [
      {
        id: 'ic-shr-sec-1',
        titleFa: 'منطق مهندسی روش One-Handed Scoop',
        titleEn: 'Mechanics of the One-Handed Scoop Method',
        content:
          'درپوش سوزن روی سطح صاف میز آزمایشگاه قرار می‌گیرد؛ دست مسلط بدنه سرنگ را گرفته و نوک سوزن را به صورت افقی وارد دهانه درپوش می‌کند در حالی که دست دیگر کاملاً پشت کمر یا دور روی میز است؛ وقتی درپوش روی سوزن قرار گرفت، سرنگ را عمود بالا آورده و لبه پایه درپوش را روی لبه تکیه‌گاه سفت یا با گرفتن صرفاً پایه محکم می‌کنیم.',
        referenceIds: ['ref-cdc-dental-2016', 'ref-cdc-2003-guidelines'],
      },
    ],
    steps: [
      {
        id: 'ic-shr-step-1',
        order: 1,
        titleFa: 'تمرین روش اسکوپ یک‌دستی (One-Handed Scoop) بدون لمس درپوش با دست دوم',
        titleEn: 'One-Handed Scoop Recapping Practice',
        explanation:
          'یک درپوش تمیز را روی سینی صاف بگذارید، دست آزاد را از سینی دور کنید، با یک دست سوزن را به داخل درپوش هدایت کرده و پس از پوشاندن کامل نوک سوزن، درپوش را قفل کنید.',
        substeps: [
          'تکرار تمرین با موفقیت ۵ بار پیاپی تحت نظر هم‌گروهی یا مربی.',
          'مقایسه و تشخیص دستگاه‌های محافظ سوزن کشویی (Safety Needle Devices).',
        ],
        importantNotes: ['در پایان کار و هنگام دور انداختن، کل سوزن یکجا درون سیفتی‌باکس انداخته می‌شود بدون جدا کردن دستی سوزن لخت.'],
        qualityChecks: ['در هر ۵ تکرار دست دوم حداقل ۲۰ سانتی‌متر فاصله ایمن از مسیر حرکت سوزن داشته است.'],
        imageIds: ['img-ic-spalding-svg', 'img-p4-os-flap-design-principles', 'img-m35-139-one-handed-scoop'],
        referenceIds: ['ref-cdc-dental-2016'],
      },
      {
        id: 'ic-shr-step-2',
        order: 2,
        titleFa: 'نصب و باز کردن تیغ جراحی با هموستات و کنترل فرز/فایل در کارگاه',
        titleEn: 'Hemostat-Assisted Blade Mounting & Removal',
        explanation:
          'پشت تیغ (لبه غیربرنده) را از قاعده با هموستات گرفته، روی شیار دسته بیستوری تا شنیدن صدای کلیک بلغزانید؛ هنگام باز کردن، قاعده لبه پشتی تیغ را با هموستات کمی بالا کشیده و رو به پایین به سمت سینی فلزی یا سیفتی‌باکس بیرون بکشید.',
        substeps: [
          'بررسی جهت قرارگیری تیغ رو به پایین و به سمت بیرون از بدن و همکاران.',
          'گذاشتن مستقیم تیغ و فایل‌های شکسته یا فرزهای مستهلک در سیفتی‌باکس دیواره ضخیم.',
        ],
        importantNotes: ['هرگز از انگشت شست و اشاره برای جا زدن یا درآوردن تیغ بیستوری از شیار دسته استفاده نکنید.'],
        qualityChecks: ['نصب و خروج کامل تیغ با هموستات بدون تماس انگشت با لبه تیز.'],
        imageIds: ['img-p4-inst-mayo-hegar-needle-holder', 'img-p4-mat-surgical-suture-needles'],
        referenceIds: ['ref-hupp-7e', 'ref-cdc-dental-2016'],
      },
      {
        id: 'ic-shr-step-3',
        order: 3,
        titleFa: 'آزمون تفکیک ۱۵ قلم پسماند آزمایشگاهی در ۵ گروه استاندارد',
        titleEn: '5-Stream Dental Waste Segregation Drill',
        explanation:
          'اقلام آزمایشگاهی شامل دستکش، رول پنبه خشک، گاز آغشته به خون شبیه‌سازی، فایل اندو، سیم ارتودنسی بریده‌شده، کپسول آمالگام مصرف‌شده، فویل سربی فیلم رادیوگرافی و پاکت کاغذی استریل را در سبدهای صحیح تفکیک کنید.',
        substeps: [
          'جداسازی فویل سربی رادیوگرافی و محلول‌های ظهور/ثبوت در پسماند شیمیایی/بازیافت فلزات.',
          'جداسازی سیفتی‌باکس در حد پرشدگی مجاز (حداکثر سه‌چهارم حجم).',
        ],
        importantNotes: ['فروکردن دست در سیفتی‌باکس یا فشار دادن زباله داخل سطل با دست اکیداً ممنوع است.'],
        qualityChecks: ['دقت ۱۰۰٪ در تفکیک تمامی ۱۵ قلم بین سطل‌های زباله عادی، عفونی، سیفتی‌باکس، آمالگام و فلزات سنگین.'],
        imageIds: ['img-p4-ic-central-sterilization-room'],
        referenceIds: ['ref-cdc-dental-2016'],
      },
    ],
    clinicalLabNotes: [
      'هنگام چیدن دیستال سیم قوسی ارتودنسی روی کست یا سر فانتوم حتماً از سیم‌چین دارای فک نگهدارنده (Safety Hold Distal End Cutter) استفاده کنید تا تکه سیم بریده‌شده به سمت چشم پرت نشود.',
    ],
    checkpoints: [
      {
        id: 'ic-shr-cp-1',
        title: 'اجرای روش اسکوپ، جداسازی تیغ با هموستات و تفکیک پسماند',
        description: 'تمام مانورهای ابزار تیز بدون نزدیک‌شدن دست آزاد به لبه برنده اجرا و پسماندها صحیح تفکیک شدند.',
        relatedStepIds: ['ic-shr-step-1', 'ic-shr-step-2', 'ic-shr-step-3'],
        referenceIds: ['ref-cdc-dental-2016'],
      },
    ],
    commonMistakes: [
      {
        id: 'ic-shr-mk-1',
        title: 'گذاشتن درپوش سوزن با هر دو دست به سمت هم یا پر کردن بیش‌ازحد سیفتی‌باکس',
        cause: 'عجله و کم‌توجهی به مسیر لرزش دست.',
        whyItMatters: 'شایع‌ترین علت فرورفتن تصادفی سوزن در انگشت شست و اشاره در بخش‌های دندانپزشکی است.',
        prevention: 'تثبیت قانون اسکوپ یک‌دستی روی سینی و تعویض سیفتی‌باکس در نشانگر ۳/۴ پرشدگی.',
        relatedStepIds: ['ic-shr-step-1'],
        referenceIds: ['ref-cdc-dental-2016'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'ic-shr-ev-1',
        title: 'ارزیابی عملی پیشگیری از حوادث ابزار تیز و تفکیک پسماند',
        acceptanceThreshold: 'اجرای ۵ تکرار اسکوپ یک‌دستی بدون خطا، کار صحیح با هموستات برای تیغ و تفکیک ۱۵/۱۵ پسماند.',
        rejectionCriteria: 'استفاده از دو دست برای سرپوش‌گذاری سوزن یا لمس دستی تیغ.',
        referenceIds: ['ref-cdc-dental-2016'],
      },
    ],
    completionIndicators: ['تایید مهارت اسکوپ و هموستات توسط مربی و تکمیل جدول ۵ گانه تفکیک پسماند.'],
    deliverables: [
      {
        id: 'ic-shr-del-1',
        title: 'چک‌لیست مهارت ایمنی Sharps + جدول طبقه‌بندی ۱۵ نمونه پسماند',
        description: 'برگه ارزیابی عملی — ۱ برگه امضاشده',
        requiredCount: 1,
        criteria: ['درپوش‌گذاری سوزن با دست یک‌نفره و روش Scoop انجام شد.', 'تیغ بیستوری فقط با سوزن‌گیر/هموستات جابه‌جا شد.', 'کپسول آمالگام و فویل سرب جدا از سطل عفونی و سیفتی‌باکس تفکیک شدند.'],
        isMandatory: true,
        relatedStepIds: ['ic-shr-step-1', 'ic-shr-step-2', 'ic-shr-step-3'],
      },
    ],
    keywords: ['اسکوپ یک دستی', 'سیفتی باکس', 'تفکیک پسماند', 'Sharps Safety', 'One-Handed Scoop', 'Waste Segregation'],
    relatedTaskIds: ['ic-ppe-hand-hygiene', 'os-flap-design-elevation'],
    referenceIds: ['ref-cdc-dental-2016', 'ref-cdc-2003-guidelines', 'ref-hupp-7e'],
    images: ['img-cand-139-ic-sharps-container', 'img-b11-139-waste-segregation-guide', 'img-p4-ic-central-sterilization-room', 'img-p4-inst-mayo-hegar-needle-holder', 'img-ic-spalding-svg', 'img-m35-139-one-handed-scoop'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'ic-disinfectant-contact-time',
    slug: 'ic-surface-disinfection-spray-wipe-spray-and-contact-time',
    categoryId: 'cat-infection-control',
    titleFa: 'اصول ضدعفونی سطوح، تکنیک دو مرحله‌ای (Clean & Disinfect) و زمان تماس مرطوب',
    titleEn: 'Environmental Surface Disinfection, Clean-Then-Disinfect Protocol & Wet Contact Time',
    shortDescription:
      'تفکیک سطوح تماس بالینی (Clinical Contact Surfaces) از سطوح عمومی، استفاده از پوشش سد محافظ در برابر ضدعفونی‌کننده، و اجرای تکنیک دو مرحله‌ای تمیزکاری پیش از گندزدایی با رعایت Wet Contact Time.',
    fullIntroduction:
      'یکی از رایج‌ترین سوءتفاهم‌ها در کار با دستمال یا اسپری‌های ضدعفونی‌کننده سطوح (مانند الکل-آمونیاک یا ترکیبات کلره/چهارگانه)، پاشیدن و خشک‌کردن فوری آن با دستمال کاغذی است! تمامی مواد ضدعفونی‌کننده سطح متوسط در استاندارد CDC برای از بین بردن مایکوباکتریوم و ویروس‌ها نیازمند «زمان تماس مرطوب (Wet Contact Time)» دقیق مندرج در برچسب سازنده (معمولاً ۱ تا ۱۰ دقیقه) پس از پاک شدن آلودگی آلی اولیه هستند.',
    educationalRelevance:
      'یادگیری تفاوت پوشش‌پذیری سطوح پراکنده و دارای شیار (مانند دکمه‌های یونیت و دستگیره توربین با Barrier) با سطوح صاف قابل ضدعفونی، طول عمر یونیت‌های فانتوم را نیز حفظ می‌کند.',
    difficulty: 'introductory',
    estimatedDuration: '۴۵ دقیقه',
    modelRequirement: 'یونیت و میز فانتوم کامل شامل چراغ، سینی، دستگیره‌ها، صفحه کلید و شیلنگ‌ها + دستمال‌های تست زمان تماس',
    toothSpecification: 'بدون کار دندانی؛ تمرین آماده‌سازی و پاکسازی سطوح ایستگاه فانتوم',
    learningObjectives: [
      'تمایز سطوح نیازمند پوشش یک‌بارمصرف (Barriers: کلیدهای لمسی، دستگیره چراغ، شلنگ‌ها) در برابر سطوح قابل گندزدایی مایع',
      'اجرای روش دو مرحله‌ای: گام ۱ تمیزکاری برای حذف مواد آلی (Cleaner/Wipe اول) و گام ۲ مرطوب نگه‌داشتن سطح در کل زمان تماس مشخص‌شده در IFU (Wipe دوم)',
      'خواندن دقیق برچسب ماده ضدعفونی‌کننده برای یافتن زمان تماس مرطوب، سطح پوشش‌دهی (Intermediate-Level Tuberculocidal) و هشدار سازگاری با پلاستیک و آکریلیک',
    ],
    prerequisites: ['ic-ppe-hand-hygiene', 'ic-unit-barriers-waste'],
    requiredInstruments: ['تایمر کرنومتر', 'لیست ممیزی نقاط تماس ایستگاه فانتوم'],
    requiredMaterials: ['دستمال‌های مرطوب ضدعفونی سطحی یا محلول اسپری سازگار + سدهای محافظ پلاستیکی (Barriers) + دستکش معاینه/Utility'],
    instrumentIds: ['inst-dental-mirror'],
    materialIds: ['mat-surface-disinfectant-wipes', 'mat-ppe-barriers'],
    preparation: [
      'خواندن جدول مشخصات و زمان تماس روی قوطی دستمال ضدعفونی موجود در آزمایشگاه پیش از باز کردن درب آن.',
      'پوشیدن دستکش (چون مواد ضدعفونی‌کننده سطوح برای پوست تحریک‌کننده و دارای حلال هستند).',
    ],
    conceptualOverview:
      'اگر سطح قبل از گندزدایی دارای خون، پودر آلژینات یا براده رزین باشد، پروتئین‌ها و ذرات ماده ضدعفونی‌کننده را غیرفعال می‌کنند؛ همچنین استفاده مداوم از الکل ۷۰٪ ساده بدون دترجنت به عنوان تنها ضدعفونی‌کننده سطوح وسیع توصیه نمی‌شود زیرا سریع بخار شده و زمان تماس کافی نمی‌دهد و به پوشش‌های چرمی صندلی آسیب می‌زند.',
    sections: [
      {
        id: 'ic-dis-sec-1',
        titleFa: 'قانون Clean First, Disinfect Second',
        titleEn: 'Two-Step Wipe Protocol & Barrier Preference',
        content:
          'در گام اول یک دستمال مرطوب کل سطح تماس آلوده را از تمیزترین بخش به آلوده‌ترین بخش می‌شوید و دور انداخته می‌شود (برای حذف بیوفیلم و ذرات آلی). در گام دوم با دستمال مرطوب تازه سطح کاملاً تر می‌شود تا در کل زمان تماس (مثلاً ۲ یا ۳ دقیقه طبق برچسب) سطح درخشان و مرطوب بماند. سطوح ناهموار و دکمه‌دار بهتر است قبل از کار با کاور پلاستیکی پوشیده شوند تا هر بار نیاز به خیس کردن مدارهای الکتریکی نباشد.',
        referenceIds: ['ref-cdc-dental-2016', 'ref-cdc-2003-guidelines'],
      },
    ],
    steps: [
      {
        id: 'ic-dis-step-1',
        order: 1,
        titleFa: 'بازرسی برچسب ضدعفونی‌کننده (IFU) و تفکیک سطوح سد محافظ در برابر سطوح پاک‌شدنی',
        titleEn: 'Disinfectant Label Audit & Surface Mapping',
        explanation:
          'برچسب ماده ضدعفونی‌کننده آزمایشگاه را از نظر نام مواد موثره، زمان تماس مرطوب (Contact Time)، و اثر ضد مایکوباکتریال (Tuberculocidal) بخوانید؛ سپس ۱۲ نقطه کلیدی ایستگاه فانتوم را به دو گروه کاورپذیر و ضدعفونی‌شونده تقسیم کنید.',
        substeps: [
          'چک سازگاری محلول با لنز محافظ چراغ یونیت یا صفحه نمایشگر لمسی (از الکل مستقیم روی پلکسی‌گلس/پلی‌کربنات چراغ خودداری کنید!).',
          'اطمینان از بسته ماندن درپوش قوطی دستمال‌های مرطوب بین استفاده‌ها تا الکل/ضدعفونی‌کننده آن نپرد.',
        ],
        importantNotes: ['دستمال خشک‌شده خاصیت گندزدایی خود را از دست داده است و صرفاً سطح را تمیز نمی‌کند.'],
        qualityChecks: ['استخراج صحیح زمان تماس (به دقیقه/ثانیه) از برچسب محصول و نقشه کامل ۱۲ نقطه ایستگاه.'],
        imageIds: ['img-p4-ic-chemical-biological-indicators', 'img-ic-spalding-svg'],
        referenceIds: ['ref-cdc-dental-2016'],
      },
      {
        id: 'ic-dis-step-2',
        order: 2,
        titleFa: 'اجرای کامل تکنیک دو دستمال (Clean & Disinfect) با حفظ زمان تماس مرطوب',
        titleEn: 'Two-Step Wipe Execution & Wet Contact Timer Verification',
        explanation:
          'پس از برداشتن پوشش‌های محافظ مصرف‌شده، با دستمال اول تمام ذرات تراش و آلودگی سینی، شیلد دسته چراغ و پشتی صندلی را پاک کنید؛ بلافاصله با دستمال دوم کل سطح را به صورت یکنواخت خیس کرده و با کرنومتر زمان مرطوب ماندن کامل را تا پایان زمان IFU رصد کنید.',
        substeps: [
          'در صورت خشک شدن سریع قسمتی از سطح قبل از پایان زمان مقرر، با دستمال مرطوب تازه مجدداً تر کردن بخش خشک.',
          'عدم خشک‌کردن سطح با دستمال کاغذی خشک پس از اتمام زمان تماس مگر در مواردی که IFU شستشو توصیه کرده باشد.',
        ],
        importantNotes: ['دستکش‌های مصرف‌شده در گندزدایی پس از اتمام کار تعویض شده و بلافاصله بهداشت دست انجام می‌شود.'],
        qualityChecks: ['ماندن لایه مرطوب یکنواخت روی سینی در تمام طول زمان تایمر.'],
        imageIds: ['img-p4-ic-hand-hygiene-6-steps', 'img-p4-ic-central-sterilization-room', 'img-m35-140-cavicide-clean-disinfect'],
        referenceIds: ['ref-cdc-dental-2016', 'ref-cdc-2003-guidelines'],
      },
      {
        id: 'ic-dis-step-3',
        order: 3,
        titleFa: 'نصب تمیز پوشش‌های محافظ (Barriers) برای جلسه بعدی بدون آلودگی متقاطع',
        titleEn: 'Clean Re-Barriering of High-Touch Control Surfaces',
        explanation:
          'پس از شستشوی دست و پوشیدن دستکش تمیز، پوشش‌های پلاستیکی نو را روی دستگیره چراغ، شلنگ‌های توربین/ساکشن، صفحه دکمه‌های یونیت و سینی سر فانتوم نصب کنید.',
        substeps: [
          'چک عدم تداخل پوشش پلاستیکی با دکمه‌ها و اهرم‌های قفل صندلی یا خروجی هوا.',
          'تمیز نگه داشتن جعبه‌های دستکش و کاور دور از منطقه پاشش توربین.',
        ],
        importantNotes: ['نصب سد محافظ جایگزین ضدعفونی سطح زیرین در پایان روز یا در صورت پاره شدن پوشش نیست.'],
        qualityChecks: ['پوشش تمیز و محکم تمام نقاط دکمه‌دار و پرلمس ایستگاه فانتوم.'],
        imageIds: ['img-p4-erg-phantom-head-side-profile', 'img-m35-140-epa-sani-cloth-dfu'],
        referenceIds: ['ref-cdc-dental-2016'],
      },
    ],
    clinicalLabNotes: [
      'بسیاری از دانشجویان پس از اتمام کار فانتوم به جای ضدعفونی کامل، کاور قبلی را روی یونیت رها می‌کنند؛ حذف کاور آلوده بلافاصله پس از پایان تمرین با دستکش کار ضروری است.',
    ],
    checkpoints: [
      {
        id: 'ic-dis-cp-1',
        title: 'اجرای پروتکل دو مرحله‌ای و تایید Wet Contact Time روی سینی فانتوم',
        description: 'سطوح ابتدا تمیز و سپس در کل زمان درج‌شده روی برچسب مرطوب نگه داشته شدند و کاور نو نصب شد.',
        relatedStepIds: ['ic-dis-step-1', 'ic-dis-step-2', 'ic-dis-step-3'],
        referenceIds: ['ref-cdc-dental-2016'],
      },
    ],
    commonMistakes: [
      {
        id: 'ic-dis-mk-1',
        title: 'پاک کردن سریع ماده ضدعفونی با دستمال کاغذی خشک چند ثانیه پس از اسپری',
        cause: 'عجله برای تحویل صندلی یا تصور صرفاً خوشبو و براق شدن میز.',
        whyItMatters: 'میکروارگانیسم‌های مقاوم فرصت غیرفعال شدن پیدا نمی‌کنند و ضدعفونی عملاً شکست می‌خورد.',
        prevention: 'تنظیم کرنومتر به اندازه زمان تماس روی قوطی و اجازه خشک شدن طبیعی در هوا پس از اتمام تایم.',
        relatedStepIds: ['ic-dis-step-2'],
        referenceIds: ['ref-cdc-dental-2016'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'ic-dis-ev-1',
        title: 'ارزیابی عملی تکنیک ضدعفونی دوگانه و مدیریت سدهای محافظ',
        acceptanceThreshold: 'اجرای دقیق ۲ دستمال، مرطوب ماندن کامل در طول زمان IFU، مراقبت از لنز چراغ و نصب صحیح کاور جدید.',
        rejectionCriteria: 'استفاده از یک دستمال برای پاکسازی و گندزدایی همزمان در حضور براده، یا خشک‌کردن سریع با دستمال کاغذی.',
        referenceIds: ['ref-cdc-dental-2016'],
      },
    ],
    completionIndicators: ['تحویل ایستگاه ضدعفونی‌شده و آماده با برگه ثبت مشخصات IFU ضدعفونی‌کننده.'],
    deliverables: [
      {
        id: 'ic-dis-del-1',
        title: 'برگه مشخصات IFU ضدعفونی‌کننده + چک‌لیست ۱۲ نقطه ایستگاه فانتوم',
        description: 'فرم ممیزی بهداشتی ایستگاه — ۱ فرم تاییدشده',
        requiredCount: 1,
        criteria: ['زمان تماس مرطوب از برچسب محصول استخراج و با تایمر کنترل شد.', 'تکنیک Clean-then-Disinfect با دو دستمال مجزا انجام شد.', 'پس از پایان کار پوشش‌های جدید پس از بهداشت دست نصب شدند.'],
        isMandatory: true,
        relatedStepIds: ['ic-dis-step-1', 'ic-dis-step-2', 'ic-dis-step-3'],
      },
    ],
    keywords: ['ضدعفونی سطوح', 'زمان تماس مرطوب', 'سد محافظ', 'Contact Time', 'Surface Disinfection', 'Barriers'],
    relatedTaskIds: ['ic-unit-barriers-waste', 'ic-aerosol-splatter-containment'],
    referenceIds: ['ref-cdc-dental-2016', 'ref-cdc-2003-guidelines'],
    images: ['img-b8-140-operatory-surface-wiping', 'img-b8-140-light-barrier-sleeve', 'img-b11-140-wet-contact-time', 'img-p4-ic-chemical-biological-indicators', 'img-p4-ic-hand-hygiene-6-steps', 'img-p4-erg-phantom-head-side-profile', 'img-m35-140-cavicide-clean-disinfect', 'img-m35-140-epa-sani-cloth-dfu'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'ic-aerosol-splatter-containment',
    slug: 'ic-aerosol-splatter-hve-and-pre-procedural-containment',
    categoryId: 'cat-infection-control',
    titleFa: 'مهار آئروسل و پاشش توربین (HVE، رابردم و کنترل منطقه آلوده در فانتوم)',
    titleEn: 'Aerosol & Splatter Containment Using HVE, Rubber Dam & Zone Control',
    shortDescription:
      'سنجش و کنترل شعاع پاشش ذرات آب و براده حین کار با توربین سرعت بالا و اسکیلر التراسونیک در سر فانتوم از طریق موقعیت‌یابی دقیق ساکشن پرحجم (HVE) و ایزولاسیون با رابردم.',
    fullIntroduction:
      'توربین با دور بالا (High-Speed Handpiece) و جرم‌گیر التراسونیک حجم قابل توجهی از قطرات درشت پاشش (Splatter؛ بیش از ۵۰ میکرومتر، نشسته سریع در شعاع حدود ۱ تا ۱٫۵ متری روی صورت اپراتور و سینی) و آئروسل معلق (Aerosol؛ کمتر از ۵۰ میکرومتر، ماندگار در هوا) تولید می‌کنند. در بخش فانتوم نیز کنترل ناکافی آب و نبود HVE باعث خیس شدن سینه اپراتور، مه روی عینک و پخش براده رزین در کل ایستگاه می‌شود.',
    educationalRelevance:
      'تمرین با جایگذاری صحیح نوک ساکشن پرحجم (HVE) در فاصله ۱ سانتی‌متری از دندان و استفاده از رابردم با همکاری جفتی نشان می‌دهد که بیش از ۹۰٪ پاشش و آئروسل قبل از خروج از دهان فانتوم جمع‌آوری می‌شود.',
    difficulty: 'intermediate',
    estimatedDuration: '۶۰ دقیقه',
    modelRequirement: 'سر فانتوم با تیپودونت در وضعیت نشسته همراه با توربین متصل به آب، سیستم ساکشن پرحجم (HVE) و ورق کاغذ تست رنگی اطراف میز کار',
    toothSpecification: 'کار شبیه‌سازی‌شده بر روی مولر اول بالا (۱۶) و پایین (۴۶) بدون تراش واقعی عمیق یا با دندان تمرینی',
    learningObjectives: [
      'مقایسه مستقیم شعاع و شدت پاشش آب توربین در دو حالت: الف) کار با ساکشن بزاق‌کش ضعیف به تنهایی، و ب) کار با رابردم + ساکشن پرحجم (HVE) هم‌زمان',
      'تنظیم دقیق پوزیشن پخ نوک HVE موازی سطح اکلوزال-لبیال دندان در سمت مقابل فرز بدون مسدود کردن دید آینه',
      'تعریف محدوده «منطقه آلوده به پاشش» در شعاع ۱٫۲ متری سر فانتوم برای پیشگیری از گذاشتن کیف، گوشی موبایل یا پرونده کاغذی در معرض آئروسل',
    ],
    prerequisites: ['ic-ppe-hand-hygiene', 'op-instruments-isolation'],
    requiredInstruments: ['توربین با اسپری آب فعال', 'لوله ساکشن پرحجم (High-Volume Evacuator) و بزاق‌کش', 'فریم و کلمپ رابردم روی دندان ۴۶'],
    requiredMaterials: ['کاغذهای صافی یا روزنامه سفید پوشیده روی سینه فانتوم و سینی ابزار برای ثبت لکه‌های پاشش (یا آب رنگ‌دار ایمن آزمایشگاهی)', 'ورق رابردم و کامل‌ترین PPE'],
    instrumentIds: ['inst-high-low-handpiece', 'inst-rubber-dam-kit', 'inst-dental-mirror'],
    materialIds: ['mat-ppe-barriers', 'mat-typodont-resin-teeth'],
    preparation: [
      'چک قدرت مکش خط ساکشن HVE در ایستگاه فانتوم و تمیز بودن فیلتر ساکشن.',
      'قراردادن برگ کاغذ سفید علامت‌گذاری‌شده (۵۰×۵۰ سانتی‌متر با دایره‌های متحدالمرکز) روی سینه فانتوم و میز جانبی برای مقایسه چشمی پاشش.',
    ],
    conceptualOverview:
      'ساکشن بزاق‌کش ضعیف (Low-Volume Saliva Ejector) جریان هوای کافی برای جمع‌آوری ابر آئروسل را ندارد؛ تنها ساکشن پرحجم (HVE) با دهانه حدود ۸ تا ۱۰ میلی‌متر و سرعت مکش حجمی بالا می‌تواند ابر قطرات را در مبدأ ببلعد، و رابردم نیز منبع پاشش داخل‌دهانی را محدود می‌کند.',
    sections: [
      {
        id: 'ic-aer-sec-1',
        titleFa: 'فیزیک پاشش در مقایسه با آئروسل و نقش HVE',
        titleEn: 'Splatter vs Aerosol Physics & HVE Positioning',
        content:
          'نوک پخ‌دار (Beveled Tip) ساکشن HVE باید موازی محور فرز یا سطح باکال دندان، حدود ۵ تا ۱۰ میلی‌متر دور از هد توربین و کمی عقب‌تر از خط اسپری قرار گیرد تا هم ابر آب را بگیرد و هم زبان، گونه یا ورق رابردم را به داخل دهانه مکنده نکشد. ساکشن مستقیم مقابل آینه باید طوری باشد که جریان هوای خنک آینه را خشک نگه دارد.',
        referenceIds: ['ref-cdc-dental-2016', 'ref-modern-dental-14e'],
      },
    ],
    steps: [
      {
        id: 'ic-aer-step-1',
        order: 1,
        titleFa: 'آزمون پایه پاشش توربین بدون HVE روی کاغذ شاخص سینه فانتوم',
        titleEn: 'Baseline Splatter Mapping Without HVE',
        explanation:
          'در حالتی که فقط بزاق‌کش معمولی در دهان فانتوم است، توربین را با اسپری آب به مدت ۱۵ ثانیه نزدیک سطح اکلوزال دندان ۴۶ فعال کنید (روی دندان تمرینی)، سپس الگوی نقاط مرطوب روی کاغذ سینه فانتوم، آینه و سینی ابزار را مشاهده و علامت‌گذاری کنید.',
        substeps: [
          'اندازه‌گیری دورترین نقطه نشست قطرات درشت پاشش روی میز.',
          'مشاهده کدر شدن دید آینه در نبود هدایت جریان هوا و پاشش آب به لبه ماسک یا عینک.',
        ],
        importantNotes: ['این آزمون به صورت عینی ثابت می‌کند چرا گذاشتن موبایل یا جزوه کاغذی روی میز کنار فانتوم با آلودگی قطعی همراه است.'],
        qualityChecks: ['ثبت نقشه لکه‌های پاشش در آزمایش پایه بدون HVE.'],
        imageIds: ['img-p4-erg-hve-suction-ergonomics', 'img-p4-erg-phantom-head-side-profile'],
        referenceIds: ['ref-modern-dental-14e', 'ref-cdc-dental-2016'],
      },
      {
        id: 'ic-aer-step-2',
        order: 2,
        titleFa: 'راه‌اندازی رابردم + پوزیشن صحیح HVE (روش چهار‌دستی یا دو دستی هماهنگ)',
        titleEn: 'Rubber Dam + HVE Positioning & Splatter Reduction Trial',
        explanation:
          'روی دندان ۴۶ رابردم ببندید و ورق کاغذ سفید جدیدی روی سینه فانتوم بگذارید؛ با همکاری هم‌گروهی، نوک پخ‌دار HVE را با دست راست دستیار در ۵ تا ۱۰ میلی‌متری دندان و پشت خط پاشش قرار دهید و ۱۵ ثانیه توربین را با همان دور و فشار آب روشن کنید.',
        substeps: [
          'حفظ زاویه پخ HVE به سمت دندان به طوری که حاشیه داخلی لوله به گونه/رابردم نچسبد و سوراخ تسکین فشار کار کند.',
          'مقایسه مستقیم لکه‌های روی کاغذ دوم با کاغذ اول.',
        ],
        importantNotes: ['اگر HVE خیلی به سر فرز بچسبد آب خنک‌کننده فرز را تماماً قبل از رسیدن به دندان می‌مکد و رزین/دندان می‌سوزد! فاصله ۵–۱۰ میلی‌متری کلیدی است.'],
        qualityChecks: ['کاهش محسوس (بیش از ۸۰–۹۰٪) نقاط رطوبت روی کاغذ سینه فانتوم و خشک ماندن آینه.'],
        imageIds: ['img-p4-erg-hve-suction-ergonomics', 'img-op-rubber-dam'],
        referenceIds: ['ref-cdc-dental-2016', 'ref-modern-dental-14e'],
      },
      {
        id: 'ic-aer-step-3',
        order: 3,
        titleFa: 'بازبینی استاندارد پاکسازی پس از پایان کار و ایمنی اشیای شخصی',
        titleEn: 'Post-Aerosol Zone Cleanup & Personal Item Containment',
        explanation:
          'پس از پایان آزمون، شیلنگ HVE را با مقدار مناسب محلول فلاش مخصوص ساکشن طبق دستور کارخانه شستشو داده، کف میز و چراغ را ضدعفونی کنید و محل قرارگیری پرونده و موبایل را بیرون از شعاع پاشش تایید نمایید.',
        substeps: [
          'بررسی عینک محافظ از نظر رد قطرات خشک‌شده و شستشوی ایمن آن پس از Doffing.',
          'تکمیل برگه مقایسه دو آزمایش با و بدون HVE.',
        ],
        importantNotes: ['شیلنگ ساکشن بدون فلاشینگ آخر روز در آزمایشگاه باعث تجمع جرم رزین و بوی نامطبوع می‌شود.'],
        qualityChecks: ['پاکیزگی کامل میز کار، فلاشینگ HVE و تکمیل فرم مقایسه پاشش.'],
        imageIds: ['img-p4-ic-central-sterilization-room', 'img-p4-erg-hve-suction-ergonomics'],
        referenceIds: ['ref-cdc-dental-2016'],
      },
    ],
    clinicalLabNotes: [
      'در صورت کار یک‌نفره روی فانتوم بدون دستیار، استفاده از نگهدارنده‌های آینه‌ای‌ساکشن یا تمرین تغییر تناوبی دست به HVE پس از توقف کوتاه توربین مهارت مفیدی است.',
    ],
    checkpoints: [
      {
        id: 'ic-aer-cp-1',
        title: 'آزمون مقایسه‌ای کاهش پاشش با HVE و رابردم',
        description: 'هر دو ورق تست پاشش با و بدون HVE مقایسه و کاهش چشمگیر پاشش تایید شد.',
        relatedStepIds: ['ic-aer-step-1', 'ic-aer-step-2'],
        referenceIds: ['ref-cdc-dental-2016'],
      },
    ],
    commonMistakes: [
      {
        id: 'ic-aer-mk-1',
        title: 'چسباندن بیش‌ازحد نوک HVE به هد توربین یا گذاشتن آن بسیار دور و سمت چانه',
        cause: 'نداشتن تکیه‌گاه انگشتی برای ساکشن یا ترس از برخورد با فرز.',
        whyItMatters: 'یا آب خنک‌کننده فرز را قطع کرده و دندان/رزین را می‌سوزاند یا هیچ آئروسلی را جمع نمی‌کند.',
        prevention: 'استفاده از تکیه‌گاه انگشتی هم‌زمان دست ساکشن‌دار در فاصله ۵–۱۰ میلی‌متری دندان و خارج از مسیر دید آینه.',
        relatedStepIds: ['ic-aer-step-2'],
        referenceIds: ['ref-modern-dental-14e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'ic-aer-ev-1',
        title: 'ارزیابی عملی مهار آئروسل و موقعیت HVE',
        acceptanceThreshold: 'کاهش ملموس لکه‌های پاشش روی کاغذ شاخص، حفظ جریان آب خنک‌کننده روی دندان، و دید باز آینه.',
        rejectionCriteria: 'خیس شدن شدید کاغذ سینه در حضور HVE یا کشیده شدن رابردم/مسدود شدن دید آینه.',
        referenceIds: ['ref-cdc-dental-2016', 'ref-modern-dental-14e'],
      },
    ],
    completionIndicators: ['تحویل دو کاغذ تست مقایسه پاشش و شستشوی کامل خط ساکشن.'],
    deliverables: [
      {
        id: 'ic-aer-del-1',
        title: 'دو برگ نقشه مقایسه پاشش (بدون HVE در برابر رابردم + HVE) + چک‌لیست ایمنی آئروسل',
        description: 'برگه‌های تست علامت‌گذاری‌شده و فرم ارزیابی — ۱ مجموعه کامل',
        requiredCount: 1,
        criteria: ['تست پایه بدون HVE و تست مهار با رابردم + HVE هر دو اجرا شد.', 'فاصله ۵ تا ۱۰ میلی‌متری نوک HVE از فرز بدون مسدود کردن دید آینه رعایت شد.', 'لوله ساکشن فلاش و سطوح آلوده در پایان تمرین ضدعفونی شدند.'],
        isMandatory: true,
        relatedStepIds: ['ic-aer-step-1', 'ic-aer-step-2', 'ic-aer-step-3'],
      },
    ],
    keywords: ['آئروسل', 'پاشش', 'ساکشن پرحجم', 'HVE', 'Aerosol Containment', 'Splatter'],
    relatedTaskIds: ['erg-four-handed-transfer', 'ic-duwl-waterline-flushing'],
    referenceIds: ['ref-cdc-dental-2016', 'ref-modern-dental-14e'],
    images: ['img-cand-141-ic-aerosol-hve-manikin', 'img-b7-141-ic-hve-aerosol-clinical', 'img-b8-141-rdi-hve-comparison', 'img-b8-141-rubber-dam-arch', 'img-p4-erg-hve-suction-ergonomics', 'img-op-rubber-dam', 'img-p4-erg-phantom-head-side-profile'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  // =========================================================================
  // 14. DENTAL ERGONOMICS & CLINICAL SETUP (+6)
  // =========================================================================
  {
    id: 'erg-phantom-head-adjustment',
    slug: 'erg-phantom-head-tilt-height-and-occlusal-plane-setup',
    categoryId: 'cat-ergonomics-setup',
    titleFa: 'تنظیم استاندارد سر فانتوم (ارتفاع، تیلت فکی، شیب پلان اکلوزال بالا و پایین)',
    titleEn: 'Phantom Head Calibration: Height, Maxillary vs Mandibular Occlusal Plane Angles',
    shortDescription:
      'کالیبراسیون دقیق مفصل گردن و ارتفاع صندلی فانتوم پیش از کار روی هر فک: پلان اکلوزال بالا عمود یا +۲۰ درجه عقب، پلان پایین افقی یا ۴۵ درجه، و ارتفاع آرنج اپراتور.',
    fullIntroduction:
      'نود درصد قوز کردن گردن و چرخش غیرمتقارن ستون فقرات دانشجویان در جلسات فانتوم نه به دلیل دشواری تراش دندان، بلکه به علت «تنبل بودن در تنظیم مجدد مفصل سر فانتوم هنگام جابه‌جایی بین فک بالا و فک پایین» است. تنظیم سر فانتوم به گونه‌ای که میدان دید به جای کشیده شدن گردن به سمت چشم شما بیاید، مهم‌ترین اصل پیشگیری از درد گردن و کمر است.',
    educationalRelevance:
      'تنظیم سریع سر فانتوم در کمتر از ۲۰ ثانیه بین قوس ماگزیلا و مندیبل با هدف قرار گرفتن پلان اکلوزال در زاویه مناسب دید مستقیم و غیرمستقیم، دقت و سرعت تراش را دو برابر می‌کند.',
    difficulty: 'introductory',
    estimatedDuration: '۴۵ دقیقه',
    modelRequirement: 'یونیت فانتوم دارای مفصل چرخشی-مفصلی سر (Ball Joint / Cervical Articulator) و تیپودونت کامل بالا و پایین',
    toothSpecification: 'بدون برش دندانی؛ تمرین کالیبراسیون فیزیکی فک بالا و پایین در ۴ کوادرانت',
    learningObjectives: [
      'تنظیم ارتفاع سر فانتوم در تراز صحیح نسبت به سطح آرنج اپراتور (فاصله دید حدود ۳۵ تا ۴۰ سانتی‌متر بدون خم شدن گردن بالای ۲۰ درجه)',
      'تنظیم موقعیت خوابیده (Supine) و زاویه سر برای کار روی فک بالا (پلان اکلوزال بالا عمود بر زمین یا کمی متمایل به عقب ~۱۰–۲۰ درجه برای دید غیرمستقیم راحت)',
      'تنظیم موقعیت نیمه‌خوابیده/نشسته‌تر برای کار روی فک پایین (پلان اکلوزال پایین موازی کف زمین در وضعیت دهان باز)',
    ],
    prerequisites: ['erg-posture-clock-zones'],
    requiredInstruments: ['گونیامتر یا زاویه‌سنج چشمی / ریسمان شاغول آموزشی', 'آینه دهانی شماره ۴ یا ۵ برای تست خط دید', 'صندلی اپراتور تنظیم‌شده'],
    requiredMaterials: ['سر فانتوم، آچار یا اهرم قفل مفصل گردن فانتوم، متر پارچه‌ای برای سنجش فاصله دید چشم تا دندان'],
    instrumentIds: ['inst-dental-mirror'],
    materialIds: ['mat-typodont-resin-teeth'],
    preparation: [
      'نشستن کامل روی صندلی اپراتور پیش از دست زدن به مفصل سر فانتوم (تنظیم همیشه بر اساس وضعیت نشسته خنثی شما انجام شود، نه برعکس!).',
      'باز کردن پیچ مفصل دهان فانتوم تا حداکثر بازشدگی نرمال بالینی (حدود ۴۰–۴۵ میلی‌متر بین اینسایزال‌ها، نه بازکردن غیرطبیعی تا لولا).',
    ],
    conceptualOverview:
      'اگر سر فانتوم از سطح آرنج شما بالاتر باشد، شانه‌ها ناچارند بالا بیایند (Shoulder Elevation) که درد ذوزنقه ایجاد می‌کند؛ اگر خیلی پایین باشد گردن بیش‌ازحد خم می‌شود (Neck Flexion >20°). در فک بالا به علت دید از پایین/آینه، چانه فانتوم کمی رو به بالا می‌رود؛ در فک پایین چانه رو به پایین متمایل می‌شود تا سطح اکلوزال مندیبل تقریباً افقی گردد.',
    sections: [
      {
        id: 'erg-head-sec-1',
        titleFa: 'سه حرکت کلیدی سر فانتوم برای دسترسی بدون چرخش تنه',
        titleEn: 'Three Degrees of Phantom Head Adjustment',
        content:
          '۱) ارتفاع (Height): دهان فانتوم در سطح یا حداکثر ۳–۵ سانتی‌متر بالاتر از آرنج آویزان اپراتور؛ ۲) تیلت قدامی-خلفی (Chin-up / Chin-down): بالا بردن چانه برای فک بالا و پایین آوردن چانه برای افقی کردن فک پایین؛ ۳) چرخش طرفی سر (Head Rotation Left/Right): چرخاندن سر فانتوم به سمت خودتان یا دور از خودتان برای سطوح لینگوال/باکال هر کوادرانت بدون خم کردن تنه.',
        referenceIds: ['ref-modern-dental-14e', 'ref-pmc-talpos-2022', 'ref-pmc-khan-2013'],
      },
    ],
    steps: [
      {
        id: 'erg-head-step-1',
        order: 1,
        titleFa: 'تنظیم ارتفاع حفره دهان فانتوم بر مبنای سطح آرنج در وضعیت خنثی',
        titleEn: 'Mouth-to-Elbow Height Calibration',
        explanation:
          'روی صندلی کالیبره‌شده بنشینید، بازوها را آرام کنار بدن آویزان کنید، ساعدها را افقی بالا بیاورید و ارتفاع پایه فانتوم را طوری بالا یا پایین ببرید که دندان‌های مدل هم‌تراز دست‌های شما با فاصله ۳۵–۴۰ سانتی‌متر از چشم قرار گیرند.',
        substeps: [
          'سنجش فاصله مستقیم از نوک بینی/چشم تا دندان ۱۶ با متر (باید بین ۳۵ تا ۴۰ سانتی‌متر یا برابر فاصله آرنج تا کف دست باشد).',
          'اطمینان از زدن تکیه‌گاه در شانه کاملاً رها بدون بالا بردن شانه راست.',
        ],
        importantNotes: ['زاویه خمش گردن اپراتور نباید از ۱۵ تا ۲۰ درجه رو به جلو فراتر رود.'],
        qualityChecks: ['دستیابی به فاصله ۳۵–۴۰ سانتی‌متری و نبود بالا آمدن شانه‌ها.'],
        imageIds: ['img-p4-erg-phantom-head-side-profile', 'img-p4-erg-posture-neutral-angles'],
        referenceIds: ['ref-modern-dental-14e', 'ref-pmc-talpos-2022'],
      },
      {
        id: 'erg-head-step-2',
        order: 2,
        titleFa: 'کالیبراسیون پوزیشن فک بالا (Chin-Up) با دید غیرمستقیم آینه',
        titleEn: 'Maxillary Arch Calibration (Chin-Up Position)',
        explanation:
          'سر فانتوم را در وضعیت خوابیده تنظیم کرده و چانه را بالا بیاورید تا پلان اکلوزال ماگزیلا حدود ۹۰ تا ۱۱۰ درجه با افق بسازد (عمود یا کمی به سمت عقب متمایل). آینه را روی دندان‌های ۱۶ و ۲۶ بگذارید و چرخش سر فانتوم را طوری تنظیم کنید که بدون کج کردن سر خود، کل سطح اکلوزال را در آینه ببینید.',
        substeps: [
          'مقایسه کار روی سطح باکال کوادرانت اول و دوم با چرخش جزئی سر فانتوم به سمت چپ و راست.',
          'تنظیم نور چراغ یونیت هم‌محور با خط دید برای حذف سایه.',
        ],
        importantNotes: ['کار روی دندان‌های خلفی بالا با خم کردن سر به زیر فک برای دید مستقیم، خطای کلاسیک آسیب‌زننده به مهره‌های گردن است؛ همیشه از آینه + چانه بالا استفاده کنید.'],
        qualityChecks: ['مشاهده کامل سطوح اکلوزال ۱۶ و ۲۶ در آینه در حالی که ستون فقرات کاملاً صاف است.'],
        imageIds: ['img-erg-phantom-head', 'img-p4-erg-phantom-head-side-profile'],
        referenceIds: ['ref-modern-dental-14e', 'ref-sturdevant-7e'],
      },
      {
        id: 'erg-head-step-3',
        order: 3,
        titleFa: 'تنظیم پوزیشن فک پایین (Chin-Down) و چرخش سر در چهار کوادرانت',
        titleEn: 'Mandibular Arch Calibration (Chin-Down) & Quadrant Rotation Drill',
        explanation:
          'چانه فانتوم را پایین‌تر بیاورید و پشتی تنه فرضی یونیت را کمی بالاتر قرار دهید تا در دهان باز، پلان اکلوزال مندیبل تقریباً موازی کف زمین شود؛ سپس در ۴ وضعیت ساعت کاری (۹ تا ۱۲ برای راست‌دست) چرخش سر فانتوم را برای دسترسی به ۴۶ و ۳۶ تمرین کنید.',
        substeps: [
          'بررسی دسترسی هم‌زمان به سطح لینگوال ۳۶ با چرخاندن سر فانتوم اندکی به سمت اپراتور.',
          'ثبت عکس نیم‌رخ یا تایید هم‌تیمی از عدم کج‌شدن کمر و گردن.',
        ],
        importantNotes: ['باز کردن بیش از اندازه دهان مدل یا جا انداختن نادرست پوشش گونه لاستیکی دید کوادرانت خلفی را تنگ و آزاردهنده می‌کند.'],
        qualityChecks: ['تغییر وضعیت از ماگزیلا به مندیبل در زیر ۲۰ ثانیه همراه با افقی شدن پلان پایین.'],
        imageIds: ['img-erg-clock-zones-svg', 'img-p4-erg-posture-neutral-angles'],
        referenceIds: ['ref-modern-dental-14e', 'ref-pmc-khan-2013'],
      },
    ],
    clinicalLabNotes: [
      'همیشه پیش از سفت کردن پیچ‌های مفصل گردن فانتوم، فشار متعادل را چک کنید تا در حین کار سر فانتوم شل نشود و سقوط نکند.',
    ],
    checkpoints: [
      {
        id: 'erg-head-cp-1',
        title: 'کالیبراسیون کامل هر دو فک در وضعیت خنثی',
        description: 'ارتفاع دهان هم‌سطح آرنج و زوایای پلان اکلوزال بالا و پایین به درستی تنظیم و تایید شد.',
        relatedStepIds: ['erg-head-step-1', 'erg-head-step-2', 'erg-head-step-3'],
        referenceIds: ['ref-modern-dental-14e'],
      },
    ],
    commonMistakes: [
      {
        id: 'erg-head-mk-1',
        title: 'تلاش برای دیدن مستقیم سطح اکلوزال مولرهای بالا بدون آینه از طریق پایین آوردن سر فانتوم تا شکم و خم شدن روی آن',
        cause: 'ناآشنایی با دید غیرمستقیم و رها نکردن سر فانتوم در ارتفاع استاندارد.',
        whyItMatters: 'باعث خمش بیش از ۴۵ درجه گردن و فشار شدید بر دیسک‌های گردنی در همان ترم اول می‌شود.',
        prevention: 'قفل کردن سر فانتوم روی ارتفاع آرنج، بالا بردن چانه در فک بالا و اتکا به آینه.',
        relatedStepIds: ['erg-head-step-2'],
        referenceIds: ['ref-pmc-khan-2013'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'erg-head-ev-1',
        title: 'ارزیابی عملی کالیبراسیون سر فانتوم برای ماگزیلا و مندیبل',
        acceptanceThreshold: 'فاصله دید ۳۵–۴۰ سانتی‌متر، پلان بالا عمود/متمایل به عقب، پلان پایین افقی و ستون فقرات در وضعیت خنثی.',
        rejectionCriteria: 'خمیدگی گردن >25 درجه، بالا بودن شانه‌ها یا عدم تسلط بر چرخش سر فانتوم بین کوادرانت‌ها.',
        referenceIds: ['ref-modern-dental-14e', 'ref-pmc-talpos-2022'],
      },
    ],
    completionIndicators: ['اجرای نمایش زنده سوئیچ کالیبراسیون ماگزیلا به مندیبل با ارزیابی هم‌گروهی.'],
    deliverables: [
      {
        id: 'erg-head-del-1',
        title: 'چک‌لیست کالیبراسیون ایستگاه فانتوم + ثبت اندازه‌های فاصله چشم و زاویه پلان',
        description: 'فرم ارزیابی همتا/مربی — ۱ فرم کامل',
        requiredCount: 1,
        criteria: ['حفره دهان فانتوم هم‌سطح آرنج آویزان تنظیم شد.', 'چانه در فک بالا بالا رفته و در فک پایین افقی‌سازی پلان انجام شد.', 'در هر دو فک دید مستقیم و غیرمستقیم بدون خمیدگی کمر یا گردن برقرار است.'],
        isMandatory: true,
        relatedStepIds: ['erg-head-step-1', 'erg-head-step-2', 'erg-head-step-3'],
      },
    ],
    keywords: ['سر فانتوم', 'پلان اکلوزال', 'ارتفاع کار', 'Phantom Head Setup', 'Occlusal Plane', 'Ergonomics'],
    relatedTaskIds: ['erg-posture-clock-zones', 'erg-operator-stool-calibration'],
    referenceIds: ['ref-modern-dental-14e', 'ref-pmc-talpos-2022', 'ref-pmc-khan-2013'],
    images: ['img-cand-146-erg-phantom-head-model', 'img-b9-146-occlusal-reference-planes', 'img-b9-146-camper-occlusal-plane', 'img-b10-146-phantom-head-height-rail', 'img-b11-146-phantom-height-clamp', 'img-b12-146-dentsply-head-positioning', 'img-b12-146-maxillary-mandibular-tilt', 'img-p4-erg-phantom-head-side-profile', 'img-erg-phantom-head', 'img-p4-erg-posture-neutral-angles'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'erg-finger-rest-grasps',
    slug: 'erg-modified-pen-grasp-palm-thumb-and-finger-rest-fulcrums',
    categoryId: 'cat-ergonomics-setup',
    titleFa: 'تکنیک گرفتن ابزار (Modified Pen Grasp) و تکیه‌گاه‌های انگشتی داخل و خارج دهانی',
    titleEn: 'Modified Pen Grasp, Palm-Thumb Grasp & Intraoral/Extraoral Finger Rests',
    shortDescription:
      'تمرین عملی و پایداری حرکتی چهار شیوه گرفتن ابزار (قلمی اصلاح‌شده، کف‌دستی-شستی، معکوس) و تکیه‌گاه انگشت چهارم (Ring Finger Fulcrum) در سطوح هم‌فک، ضربدری و خارج دهانی.',
    fullIntroduction:
      'بدون تکیه‌گاه انگشتی مطمئن (Fulcrum)، حتی ماهرترین دست‌ها هنگام لغزیدن توربین یا کورت پریو با فشار ناگهانی به مخاط، دندان مجاور یا ورق رابردم آسیب می‌زنند. در کنار تکیه‌گاه، «گرفتن قلمی اصلاح‌شده (Modified Pen Grasp)» با سه‌پایه شدن انگشت شست، اشاره و پد انگشت میانی روی ساقه ابزار، بیشترین حساسیت لمسی (Tactile Sensitivity) و کنترل چرخشی را بدون گرفتگی عضلات انگشت فراهم می‌کند.',
    educationalRelevance:
      'تبدیل گرفتن ابزار به سبک Modified Pen Grasp بدون فشار یا «سفیدشدن بند انگشتان» (Death Grip) پیش‌شرط کنترل عمق دقیق در ترمیمی و جرم‌گیری دستی بدون لغزش و خستگی ساعد است.',
    difficulty: 'introductory',
    estimatedDuration: '۶۰ دقیقه',
    modelRequirement: 'سر فانتوم دارای تیپودونت کامل + آینه دهانی، اسکیلر/کورت، اکسپلورر و توربین خاموش برای تمرین حرکت',
    toothSpecification: 'چهار کوادرانت فک بالا و پایین (به‌ویژه ۴۶، ۳۶، ۱۶، ۲۶)',
    learningObjectives: [
      'اجرای استاندارد Modified Pen Grasp (شست و اشاره در تقابل بدون قفل مچ، پد کناری بند انتهایی انگشت وسط روی گردن ابزار و انگشت حلقه به عنوان تکیه‌گاه سفت)',
      'اجرای ۴ نوع تکیه‌گاه انگشتی: هم‌سمت مجاور (Same Arch Adjacent)، ضربدری عرض قوس (Cross-Arch)، قوس مقابل (Opposite Arch) و خارج دهانی کف‌دستی (Extraoral Palm-Up/Down)',
      'تشخیص و اصلاح خطاهای شایع: خمش بیش از حد مفصل اشاره، قرار دادن نوک انگشت وسط زیر دسته یا رها کردن تکیه‌گاه هنگام چرخش فرز',
    ],
    prerequisites: ['erg-posture-clock-zones', 'erg-phantom-head-adjustment'],
    requiredInstruments: ['آینه دهانی', 'سوند اکسپلورر یا کورت گریسی آموزشی', 'هندپیس توربین بدون فرز تیز یا با فرز ایمن تمرینی'],
    requiredMaterials: ['سر فانتوم دارای دندان‌های مدل (ترجیحاً با نوار علامت یا خط مدادی برای تمرین ردیابی دقیق)', 'دستکش سایز دقیق دست دانشجو'],
    instrumentIds: ['inst-dental-mirror', 'inst-explorer', 'inst-high-low-handpiece', 'inst-gracey-area-curettes'],
    materialIds: ['mat-typodont-resin-teeth'],
    preparation: [
      'انتخاب دستکش کاملاً هم‌سایز؛ دستکش تنگ باعث کشش شست و گرفتگی تاندون کف دست، و دستکش گشاد باعث لغزش روی تکیه‌گاه می‌شود.',
      'تثبیت سر فانتوم در وضعیت صحیح فک مورد نظر پیش از شروع ردیابی.',
    ],
    conceptualOverview:
      'در Modified Pen Grasp هر سه انگشت شست، اشاره و میانی یک سه‌گوش پایدار می‌سازند و انگشت حلقه (چهارم) روی سطح سفت اکلوزال یا اینسایزال دندان هم‌فک (ترجیحاً خشک و نزدیک محل کار) قفل می‌شود تا حرکت صرفاً از چرخش یکپارچه مچ-ساعد انجام شود نه خم و راست کردن پرلرزش انگشتان.',
    sections: [
      {
        id: 'erg-grip-sec-1',
        titleFa: 'تفاوت گرفتن قلمی اصلاح‌شده در برابر قلمی معمولی و کف‌دستی',
        titleEn: 'Modified Pen vs Standard Pen vs Palm-Thumb Grasp',
        content:
          'در گرفتن قلمی معمولی کنار بند اول انگشت وسط زیر دسته ابزار قرار می‌گیرد که حس لمسی را کم و مسیر حرکت را محدود می‌کند؛ اما در Modified Pen Grasp پد انگشت وسط به گردن ابزار تکیه می‌دهد تا لرزش‌های ظریف جرم یا پله حفره حس شود. Palm-Thumb Grasp (گرفتن دسته‌ای با تکیه‌گاه شست روی دندان مجاور) برای ابزارهای سنگین یا برش با قلم مینا در قوس بالا استفاده می‌شود.',
        referenceIds: ['ref-sturdevant-7e', 'ref-carranza-13e', 'ref-modern-dental-14e'],
      },
    ],
    steps: [
      {
        id: 'erg-grip-step-1',
        order: 1,
        titleFa: 'اصلاح گرفتن ابزار به روش Modified Pen Grasp و تست فشار انگشتان',
        titleEn: 'Modified Pen Grasp Calibration & Light-Pressure Check',
        explanation:
          'اکسپلورر یا توربین خاموش را با روش Modified Pen Grasp بگیرید؛ شست و اشاره در یک راستا روی دسته، پد انگشت وسط روی گردن، انگشت حلقه چسبیده یا کمی جلوتر به عنوان تکیه‌گاه و انگشت کوچک آزاد بدون فشار غیرضروری.',
        substeps: [
          'بررسی نداشتن خمیدگی زیاد مفصل دیستال انگشت اشاره و حفظ مچ در خط مستقیم با ساعد (Neutral Wrist).',
          'نگه داشتن ابزار با حداقل فشار کافی (تست کشیدن آرام ابزار توسط هم‌گروهی نباید با درد انگشت همراه باشد، صرفاً کنترل متوازن).',
        ],
        importantNotes: ['در دندانپزشکی، خم و چرخش شدید مچ عامل سندرم تونل کارپال است؛ ابزار باید با چرخش یکپارچه ساعد و تنظیم سر فانتوم کار کند.'],
        qualityChecks: ['نمایش ۳-نقطه تماس شست، اشاره و پد میانی و صاف ماندن مچ روی خط ساعد.'],
        imageIds: ['img-p4-erg-finger-rests-grasps'],
        referenceIds: ['ref-carranza-13e', 'ref-sturdevant-7e'],
      },
      {
        id: 'erg-grip-step-2',
        order: 2,
        titleFa: 'اجرای ۴ تکیه‌گاه انگشتی (هم‌سمت، ضربدری، قوس مقابل، خارج دهانی) روی فانتوم',
        titleEn: 'Four Fulcrum Variations Drill Across Quadrants',
        explanation:
          'با سوند بی‌خطر یا کارور پلاستیکی روی دندان‌های ۱۶، ۲۶، ۳۶ و ۴۶ حرکت دنبال‌کننده خطوط مدادی رسم‌شده روی کاسپ‌ها را در ۴ وضعیت تکیه‌گاه: ۱) دندان مجاور هم‌قوس، ۲) طرف مقابل همین قوس (Cross-Arch)، ۳) فک مقابل، و ۴) کف دست روی چانه/گونه فانتوم (Extraoral) اجرا کنید.',
        substeps: [
          'استفاده از تکیه‌گاه خشک‌شده و روی سطح سفت مینایی (نه روی لثه نرم لاستیکی فانتوم و نه روی دندان لق فرضی!).',
          'چک عدم لغزش انگشت چهارم در انتهای مسیر کشیدن ابزار.',
        ],
        importantNotes: ['در تکیه‌گاه خارج دهانی (به‌خصوص برای مولرهای فک بالا در پریودانتیکس)، پشت انگشتان یا کف دست روی فک/چانه می‌نشیند تا زاویه دسترسی مستقیم حفظ شود.'],
        qualityChecks: ['عبور نرم ابزار روی خطوط بدون خروج از مسیر و بدون خم شدن مچ بیش از ۱۵ درجه.'],
        imageIds: ['img-p4-erg-finger-rests-grasps', 'img-p4-erg-posture-neutral-angles'],
        referenceIds: ['ref-carranza-13e', 'ref-modern-dental-14e'],
      },
      {
        id: 'erg-grip-step-3',
        order: 3,
        titleFa: 'تمرین جابه‌جایی هماهنگ تکیه‌گاه با آینه در دست غیرمسلط و تست Palm-Thumb',
        titleEn: 'Mirror-Hand Fulcrum Coordination & Palm-Thumb Grasp Drill',
        explanation:
          'در حالی که دست غیرمسلط نیز با تکیه‌گاه انگشت حلقه روی فک، آینه را نگه داشته و گونه فانتوم را کنار می‌زند، با دست مسلط جرم‌گیری شبیه‌سازی‌شده با چرخش مچ-ساعد و گرفتن Palm-Thumb برای قلم قدامی بالا را تمرین کنید.',
        substeps: [
          'نگه داشتن آینه با فاصله ۱ تا ۲ سانتی‌متر از دندان تا اسپری آب روی شیشه آینه ننشیند.',
          'مقایسه میزان خستگی دست در روش سفت گرفتن (Pinch Death Grip) در برابر رها و دقیق.',
        ],
        importantNotes: ['همیشه هر دو دست (دست دارای توربین/اسکیلر و دست دارای آینه) باید دارای تکیه‌گاه استوار باشند؛ آینه معلق در هوا سریعاً لرزیده و به لثه می‌خورد.'],
        qualityChecks: ['ثبات کامل هر دو دست با تکیه‌گاه هم‌زمان در ۴ کوادرانت.'],
        imageIds: ['img-p4-erg-finger-rests-grasps', 'img-inst-dental-mirror'],
        referenceIds: ['ref-sturdevant-7e', 'ref-modern-dental-14e'],
      },
    ],
    clinicalLabNotes: [
      'اگر دندان مجاور خیس است، پیش از تکیه‌گاه دادن انگشت چهارم آن را با رول پنبه یا گاز خشک کنید تا سر نخورد.',
    ],
    checkpoints: [
      {
        id: 'erg-grip-cp-1',
        title: 'اجرای Modified Pen Grasp و ۴ نوع Fulcrum بدون خم شدن مچ',
        description: 'هر ۴ تکیه‌گاه انگشتی در تمام کوادرانت‌ها همراه با آینه تکیه‌دار اجرا و تایید شد.',
        relatedStepIds: ['erg-grip-step-1', 'erg-grip-step-2', 'erg-grip-step-3'],
        referenceIds: ['ref-carranza-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'erg-grip-mk-1',
        title: 'تکیه‌گاه گذاشتن روی بافت نرم گونه لاستیکی فانتوم یا فشار دادن بیش از حد شست و اشاره روی توربین',
        cause: 'عدم اعتماد به تکیه‌گاه استخوانی/دندانی و اضطراب کنترل فرز.',
        whyItMatters: 'باعث گرفتگی عضلات شست، لرزش دست و ناپایداری عمق تراش حفره می‌شود.',
        prevention: 'تثبیت تکیه‌گاه سفت روی سطح اکلوزال خشک هم‌فک و رها کردن تنش انگشت شست.',
        relatedStepIds: ['erg-grip-step-1', 'erg-grip-step-2'],
        referenceIds: ['ref-sturdevant-7e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'erg-grip-ev-1',
        title: 'آزمون عملی گریپ ابزار و ثبات تکیه‌گاه در ۴ کوادرانت',
        acceptanceThreshold: 'نمایش صحیح Modified Pen، Palm-Thumb، وجود تکیه‌گاه در هر دو دست و مچ خنثی.',
        rejectionCriteria: 'کار با دست معلق بدون تکیه‌گاه، خمیدگی شدید مچ یا قرارگیری اشتباه انگشت وسط.',
        referenceIds: ['ref-carranza-13e', 'ref-modern-dental-14e'],
      },
    ],
    completionIndicators: ['ردیابی بدون خطای مسیر مدادی روی ۴ دندان خلفی با تکیه‌گاه‌های استاندارد.'],
    deliverables: [
      {
        id: 'erg-grip-del-1',
        title: 'فرم ارزیابی عملی مهارت گریپ و چهار نوع تکیه‌گاه انگشتی',
        description: 'چک‌لیست مشاهده مستقیم مربی/همتا — ۱ فرم امضاشده',
        requiredCount: 1,
        criteria: ['پد انگشت وسط روی گردن ابزار (Modified Pen Grasp) قرار گرفت.', 'مچ دست در امتداد خنثی ساعد بدون شکستگی زاویه حفظ شد.', 'دست دارای آینه نیز هم‌زمان تکیه‌گاه انگشتی ثابت داشت.'],
        isMandatory: true,
        relatedStepIds: ['erg-grip-step-1', 'erg-grip-step-2', 'erg-grip-step-3'],
      },
    ],
    keywords: ['گرفتن قلمی اصلاح شده', 'تکیه گاه انگشتی', 'Modified Pen Grasp', 'Finger Rest', 'Fulcrum'],
    relatedTaskIds: ['erg-posture-clock-zones', 'perio-subgingival-root-planing'],
    referenceIds: ['ref-sturdevant-7e', 'ref-carranza-13e', 'ref-modern-dental-14e'],
    images: ['img-cand-147-erg-modified-pen-grasp', 'img-p4-erg-finger-rests-grasps', 'img-inst-dental-mirror', 'img-p4-erg-posture-neutral-angles'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'erg-four-handed-transfer',
    slug: 'erg-four-handed-instrument-transfer-and-zones-of-activity',
    categoryId: 'cat-ergonomics-setup',
    titleFa: 'تبادل ابزار چهار‌دستی (Single-Handed Transfer)، مناطق فعالیت ساعتی و هماهنگی با دستیار',
    titleEn: 'Four-Handed Dentistry: Zones of Activity & Single-Handed Instrument Transfer',
    shortDescription:
      'تقسیم‌بندی ۴ منطقه ساعتی (اپراتور، استاتیک، دستیار و انتقال) و اجرای دقیق تبادل ابزار تک‌دستی در منطقه انتقال زیر چانه بدون حرکت دادن چشم اپراتور از میدان کار.',
    fullIntroduction:
      'دندانپزشکی چهار‌دستی (Four-Handed Dentistry) صرفاً داشتن یک دستیار کنار صندلی نیست؛ بلکه یک سیستم طراحی ارگونومیک است تا اپراتور در وضعیت خنثی بنشیند، چشمانش هرگز مجبور به جابه‌جایی مداوم بین دندان تاریک و سینی روشن ابزار نشوند (کاهش خستگی چشم و گردن) و ابزار جدید دقیقاً در وضعیت قابل استفاده در دست اپراتور بنشیند.',
    educationalRelevance:
      'اجرای تمرین جفتی تبادل ابزار در فانتوم با الگوی «انتقال تک‌دستی در منطقه Transfer زیر چانه» سرعت کار بالینی را بالا برده و احتمال افتادن ابزار روی صورت بیمار خیالی را به صفر می‌رساند.',
    difficulty: 'intermediate',
    estimatedDuration: '۶۰ دقیقه',
    modelRequirement: 'یونیت فانتوم با صندلی دستیار در سمت مقابل (ساعت ۲ تا ۴ برای اپراتور راست‌دست)، سینی ابزار منظم و کیت ابزار معاینه و ترمیمی دوطرفه',
    toothSpecification: 'تمرین چرخشی در کوادرانت فک پایین و بالا به صورت دونفره (اپراتور و دستیار متقابل)',
    learningObjectives: [
      'مشخص کردن ۴ منطقه فعالیت حول سر فانتوم برای اپراتور راست‌دست: منطقه اپراتور (۷–۱۲)، منطقه انتقال (۴–۷)، منطقه دستیار (۲–۴) و منطقه استاتیک (۱۲–۲)',
      'چینش اصولی ابزارها روی سینی متحرک به ترتیب توالی استفاده از راست به چپ یا چپ به راست بدون شلوغی',
      'اجرای روان تبادل تک‌دستی (Pick-up و Delivery) توسط دستیار با استفاده از انگشت کوچک/حلقه برای گرفتن ابزار قدیمی و قرار دادن ابزار جدید با شست و اشاره در موقعیت کار',
    ],
    prerequisites: ['erg-posture-clock-zones', 'erg-indirect-vision-transfer'],
    requiredInstruments: ['ست ابزار متوالی (آینه، سوند، پنس، اسکوپ، کارور، کندانسور، سرنگ تمرینی بی‌خطر و لوله HVE)'],
    requiredMaterials: ['سر فانتوم، سینی پوشیده با روکش استریل کاغذی، دو صندلی اپراتور و دستیار'],
    instrumentIds: ['inst-dental-mirror', 'inst-explorer', 'inst-cotton-pliers', 'inst-spoon-excavator', 'inst-amalgam-carrier-condenser'],
    materialIds: ['mat-ppe-barriers'],
    preparation: [
      'قرار دادن صندلی دستیار ۱۰ تا ۱۵ سانتی‌متر بالاتر از سطح چشم اپراتور تا دید مستقیم بالای سر و داخل دهان فانتوم داشته باشد.',
      'چیدمان ابزارهای غیرتیز در یک خط منظم به ترتیب استفاده روی میز دستیار در منطقه ۲–۴.',
    ],
    conceptualOverview:
      'قانون طلایی ایمنی در تبادل: هیچ ابزاری (به‌ویژه سرنگ یا تیغ) نباید مستقیم بالای چشم‌ها یا صورت بیمار عبور کند؛ تبادل همواره در «منطقه انتقال (ساعت ۴ تا ۷، پایین‌تر از چانه و نزدیک دهان)» انجام می‌شود و دستیار ابزار جدید را طوری می‌دهد که نوک کاری آن رو به سمت فک در حال درمان (بالا یا پایین) باشد.',
    sections: [
      {
        id: 'erg-4h-sec-1',
        titleFa: 'سه فاز تبادل تک‌دستی (Single-Handed Transfer)',
        titleEn: 'Three Phases of Single-Handed Transfer',
        content:
          '۱) سیگنال (Signal): اپراتور با چرخش ملایم مچ (بدون برداشتن چشم از دندان) ابزار مصرف‌شده را از میدان دور کرده و نوک آن را رو به چپ/بیرون آماده می‌دهد؛ ۲) دریافت (Pick-up): دستیار با انگشتان ۴ و ۵ دست چپ انتهای دسته ابزار قبلی را برمی‌دارد هم‌زمان که ابزار جدید را بین شست، اشاره و میانی نگه داشته؛ ۳) تحویل (Delivery): دستیار با چرخش مچ ابزار جدید را دقیقاً بین شست و اشاره اپراتور قرار می‌دهد تا بدون نیاز به تغییر گریپ کار کند.',
        referenceIds: ['ref-modern-dental-14e'],
      },
    ],
    steps: [
      {
        id: 'erg-4h-step-1',
        order: 1,
        titleFa: 'کالیبراسیون مناطق ۴ گانه ساعت و ارتفاع صندلی دستیار',
        titleEn: 'Clock Zones & Assistant Stool Height Calibration',
        explanation:
          'اپراتور در ساعت ۹–۱۱ و دستیار در ساعت ۲–۴ بنشینند؛ ارتفاع صندلی دستیار را ۱۰–۱۵ سانتی‌متر بالاتر از اپراتور تنظیم کنید و سینی ابزار را در منطقه انتقال-دستیار بدون مسدود کردن مسیر خروج دستیار قرار دهید.',
        substeps: [
          'تست دید هم‌زمان دستیار روی دندان‌های ۴۶ و ۱۶ بدون خم شدن روی سر اپراتور.',
          'تثبیت پایه‌های دستیار روی حلقه زیرصندلی (Foot Ring) با ران‌های افقی یا کمی شیب‌دار.',
        ],
        importantNotes: ['در صورت چپ‌دست بودن اپراتور، تمام مناطق ساعت کاملاً قرینه آینه‌ای می‌شوند (اپراتور ۱۲–۵، دستیار ۸–۱۰، استاتیک ۱۰–۱۲، انتقال ۵–۸).'],
        qualityChecks: ['عدم برخورد زانوها و آرنج‌های دو نفر و تسلط دید دستیار از ارتفاع بالاتر.'],
        imageIds: ['img-erg-four-handed-posture', 'img-erg-clock-zones-svg'],
        referenceIds: ['ref-modern-dental-14e'],
      },
      {
        id: 'erg-4h-step-2',
        order: 2,
        titleFa: 'تمرین چرخه متوالی تبادل تک‌دستی در منطقه انتقال زیر چانه',
        titleEn: 'Single-Handed Transfer Drill in Transfer Zone',
        explanation:
          'یک توالی ۵ ابزاری (اکسپلورر -> اسکوپ -> پنس -> کندانسور -> کارور) را با هم‌گروهی تمرین کنید: اپراتور با چشمان بسته یا ثابت روی دندان ۴۶ فقط با سیگنال مچ ابزار را عوض کند و دستیار با یک دست تحویل و دریافت را انجام دهد.',
        substeps: [
          'نگه داشتن هم‌زمان HVE در دست راست دستیار و انجام تبادل با دست چپ دستیار.',
          'تحویل ابزار با جهت صحیح نوک کاری (مثلاً سر کاری رو به پایین برای فک پایین و رو به بالا برای فک بالا).',
        ],
        importantNotes: ['ابزارهای دوطرفه مثل کارور باید با نگه داشتن در یک‌سوم میانی دسته تحویل داده شوند تا دست اپراتور مستقیم روی جایگاه Modified Pen Grasp قرار گیرد.'],
        qualityChecks: ['۱۰ تبادل متوالی بدون افتادن ابزار، بدون عبور از بالای چشم فانتوم و بدون چرخش سر اپراتور.'],
        imageIds: ['img-p4-erg-hve-suction-ergonomics', 'img-erg-four-handed-posture'],
        referenceIds: ['ref-modern-dental-14e'],
      },
      {
        id: 'erg-4h-step-3',
        order: 3,
        titleFa: 'جابه‌جایی نقش‌ها (دستیار <-> اپراتور) و تمرین ابزار قفل‌دار (پنس/هموستات)',
        titleEn: 'Role Reversal & Locking Instrument Transfer (Pliers/Forceps)',
        explanation:
          'نقش اپراتور و دستیار را عوض کنید و انتقال ابزارهای لولایی یا غیرقلمی (مثل پنس پنبه یا سرنگ بدون سوزن برهنه) را با کنترل تحویل در کف دست یا روش دو دستی تنظیم‌شده بدون عبور از بالای صورت تمرین کنید.',
        substeps: [
          'گرفتن سرنگ با درپوش ایمن یا کلاهک آموزشی طوری که جهت دهانه به سمت دهان نباشد تا لحظه نهایی.',
          'ثبت تعداد خطاها و سرعت هماهنگی تیم در دو راند ۳ دقیقه‌ای.',
        ],
        importantNotes: ['در انتقال پنس یا قیچی، حلقه‌های دسته باید به سمت کف دست اپراتور قرار گیرند تا آماده گرفتن باشند.'],
        qualityChecks: ['موفقیت کامل هر دو نفر در هر دو نقش اپراتور و دستیار.'],
        imageIds: ['img-p4-erg-finger-rests-grasps', 'img-erg-clock-zones-svg'],
        referenceIds: ['ref-modern-dental-14e'],
      },
    ],
    clinicalLabNotes: [
      'چینش سینی ابزار را همیشه از یک قانون ثابت پیروی کنید تا هنگام تبادل چشم دستیار هم برای پیدا کردن ابزار بعدی سرگردان نشود.',
    ],
    checkpoints: [
      {
        id: 'erg-4h-cp-1',
        title: 'اجرای روان تبادل چهار‌دستی در منطقه انتقال با دید ثابت اپراتور',
        description: 'هر دو دانشجو تبادل تک‌دستی و نگهداری هم‌زمان HVE را بدون عبور ابزار از بالای صورت اجرا کردند.',
        relatedStepIds: ['erg-4h-step-1', 'erg-4h-step-2', 'erg-4h-step-3'],
        referenceIds: ['ref-modern-dental-14e'],
      },
    ],
    commonMistakes: [
      {
        id: 'erg-4h-mk-1',
        title: 'عبور دادن ابزار از بالای چشم‌ها و پیشانی سر فانتوم یا گذاشتن ابزار دست اپراتور به حالت وارونه',
        cause: 'کوتاهی کردن مسیر دست دستیار روی صورت فانتوم.',
        whyItMatters: 'خطر آسیب چشمی شدید و نیاز به چرخاندن مجدد ابزار در دست اپراتور (تلف کردن زمان و شکستن تمرکز).',
        prevention: 'تعهد قطعی به منطقه انتقال (ساعت ۴–۷ روی پیش‌بند بیمار پایین‌تر از چانه).',
        relatedStepIds: ['erg-4h-step-2'],
        referenceIds: ['ref-modern-dental-14e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'erg-4h-ev-1',
        title: 'ارزیابی عملی تیم چهار‌دستی در فانتوم',
        acceptanceThreshold: 'تبادل بی‌وقفه در منطقه انتقال زیر چانه، چرخش صحیح نوک ابزار، دید ثابت اپراتور و حفظ هم‌زمان HVE.',
        rejectionCriteria: 'عبور ابزار از بالای صورت، افتادن ابزار یا نیاز مکرر اپراتور به برداشتن چشم از دندان.',
        referenceIds: ['ref-modern-dental-14e'],
      },
    ],
    completionIndicators: ['انجام چرخه تبادل ۵ ابزاری در هر دو نقش با نمره تسلط کامل هم‌گروهی.'],
    deliverables: [
      {
        id: 'erg-4h-del-1',
        title: 'فرم ارزیابی متقابل چهار‌دستی و نقشه چینش سینی ابزار',
        description: 'چک‌لیست عملی جفتی — ۱ فرم کامل',
        requiredCount: 1,
        criteria: ['ارتفاع صندلی دستیار ۱۰–۱۵ سانتی‌متر بالاتر از اپراتور تنظیم شد.', 'تبادل تک‌دستی منحصراً در منطقه ساعت ۴–۷ زیر چانه انجام شد.', 'نوک کاری هر ابزار به سمت فک مورد نظر تحویل داده شد.'],
        isMandatory: true,
        relatedStepIds: ['erg-4h-step-1', 'erg-4h-step-2', 'erg-4h-step-3'],
      },
    ],
    keywords: ['دندانپزشکی چهاردستی', 'تبادل ابزار', 'منطقه انتقال', 'Four-Handed Dentistry', 'Zones of Activity', 'Transfer Zone'],
    relatedTaskIds: ['erg-indirect-vision-transfer', 'ic-aerosol-splatter-containment'],
    referenceIds: ['ref-modern-dental-14e', 'ref-pmc-talpos-2022'],
    images: ['img-cand-148-four-handed-zones', 'img-erg-four-handed-posture', 'img-erg-clock-zones-svg', 'img-p4-erg-hve-suction-ergonomics'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'erg-magnification-lighting-setup',
    slug: 'erg-dental-loupes-declination-angle-and-overhead-lighting',
    categoryId: 'cat-ergonomics-setup',
    titleFa: 'تنظیم بزرگ‌نمایی (لوپ‌های دندانی)، زاویه شیب عدسی و هم‌محوری نور چراغ یونیت',
    titleEn: 'Dental Loupes Calibration (Working Distance & Declination Angle) & Coaxial Lighting',
    shortDescription:
      'محاسبه فاصله کاری استاندارد، تنظیم فاصله بین‌مردمکی (IPD) و زاویه شیب رو به پایین (Declination Angle) لوپ‌های دندانی همراه با موقعیت‌یابی نور بدون سایه روی دندان‌های خلفی.',
    fullIntroduction:
      'استفاده نادرست از لوپ بزرگ‌نمایی (با زاویه شیب خیلی افقی یا فاصله کاری اشتباه) به‌جای اصلاح پوسچر، دانشجو را مجبور به خم کردن بیشتر گردن یا کج کردن کمر برای رسیدن به فوکوس می‌کند! تنظیم علمی زاویه Declination (شیب رو به پایین عدسی برای نگاه کردن به پایین با چشم و نه با گردن)، IPD و هماهنگی چراغ بالای یونیت یا هدلایت کلید ارگونومی پایدار است.',
    educationalRelevance:
      'فهم رابطه فاصله کاری (Working Distance) و زاویه Declination باعث می‌شود حتی بدون لوپ شخصی یا هنگام انتخاب لوپ ۲٫۵x، تراز صاف ستون فقرات حفظ شده و دید حفره‌های ریز دسترسی اندو و حاشیه‌های پروتزی به حداکثر برسد.',
    difficulty: 'intermediate',
    estimatedDuration: '۴۵ دقیقه',
    modelRequirement: 'ایستگاه فانتوم دارای چراغ یونیت با بازوی مفصلی و تیپودونت + لوپ آموزشی یا فریم آزمایشی شبیه‌سازی زاویه شیب دید',
    toothSpecification: 'بررسی نمای حفره روی مولر ۱۶ (با آینه) و ۴۶ (دید مستقیم) در سر فانتوم',
    learningObjectives: [
      'اندازه‌گیری دقیق فاصله کاری (Working Distance) فردی در حالت نشستن کاملاً خنثی (معمولاً ۳۵ تا ۴۲ سانتی‌متر)',
      'تنظیم و ارزیابی زاویه Declination (حدود ۲۵ تا ۴۵ درجه بسته به فریم) به نحوی که سر اپراتور از خط افق بیش از ۱۵–۲۰ درجه خم نشود',
      'موقعیت‌یابی بازوی چراغ سقفی یونیت در وضعیت موازی با خط دید چشم-آینه (کمترین سایه انگشتان در عمق حفره ۱۶ و ۴۶)',
    ],
    prerequisites: ['erg-posture-clock-zones', 'erg-phantom-head-adjustment'],
    requiredInstruments: ['لوپ آموزشی فلیپ‌آپ یا عینک ایمنی مرجع خط‌کشی‌شده', 'آینه دهانی مسطح سطح جلو (Front-Surface Mirror)', 'متر پارچه‌ای'],
    requiredMaterials: ['سر فانتوم دارای دندان آماده یا مدل معاینه دارای خطوط ریز تستی در کف حفره کلاس I', 'چراغ یونیت تمیز'],
    instrumentIds: ['inst-dental-loupes-ergo', 'inst-dental-mirror'],
    materialIds: ['mat-typodont-resin-teeth'],
    preparation: [
      'تمیز کردن شیشه محافظ چراغ یونیت با دستمال نرم (نور کدر یا لکه‌دار دقت دید را می‌کاهد).',
      'نشستن کاملاً متعادل روی صندلی کالیبره‌شده پیش از هرگونه اندازه‌گیری فاصله کاری.',
    ],
    conceptualOverview:
      'سایه دست در حفره معمولاً وقتی ایجاد می‌شود که چراغ یونیت خیلی از جلو یا خیلی عمود با زاویه باز نسبت به مسیر نگاه می‌تابد؛ اگر پرتو نور تقریباً موازی محور نگاه چشم (یا بازتاب آینه) قرار گیرد، دیواره‌های حفره و کف اتاقک پالپ سایه‌ای نخواهند داشت.',
    sections: [
      {
        id: 'erg-mag-sec-1',
        titleFa: 'سه پارامتر حیاتی در تنظیم لوپ‌های دندانی',
        titleEn: 'Working Distance, IPD & Declination Angle',
        content:
          '۱) Working Distance: فاصله بین چشم تا دندان در وضعیت نشسته ایده‌آل که تعیین‌کننده نیاز به نزدیک نشدن کمر به فانتوم است؛ ۲) Interpupillary Distance (IPD): فاصله دو مردمک که برای ادغام دو تصویر بدون سردرد و دوبینی باید تک‌پنجره‌ای گردد؛ ۳) Declination Angle: شیب لنزها رو به پایین تا تنها کره‌های چشم به سمت پایین نگاه کنند و گردن صاف بماند.',
        referenceIds: ['ref-modern-dental-14e', 'ref-pmc-talpos-2022', 'ref-pmc-khan-2013'],
      },
    ],
    steps: [
      {
        id: 'erg-mag-step-1',
        order: 1,
        titleFa: 'اندازه‌گیری فاصله کاری فردی و تست خط تراز گردن با نور طبیعی و چراغ',
        titleEn: 'Personal Working Distance & Neutral Neck Measurement',
        explanation:
          'در وضعیت خنثی و آرنج‌های آویزان کنار تنه، فاصله دقیق از چشم تا دندان ۴۶ روی فانتوم تنظیم‌شده را با متر اندازه بگیرید و زاویه خم شدن گردن را با کمک هم‌گروهی ارزیابی کنید.',
        substeps: [
          'مقایسه پوسچر در زمان کم کردن فاصله چشم تا دندان به کمتر از ۲۵ سانتی‌متر (مشاهده خم شدن فوری ستون فقرات).',
          'ثبت عدد Working Distance بهینه فردی (معمولاً ۳۴ تا ۴۲ سانتی‌متر بسته به قد تنه).',
        ],
        importantNotes: ['آینه‌های Front-Surface از ایجاد تصویر دوتایی (Ghost Image) جلوگیری کرده و هنگام کار با بزرگ‌نمایی ضروری هستند.'],
        qualityChecks: ['ثبت دقیق فاصله کاری فردی و خمیدگی گردن زیر ۲۰ درجه.'],
        imageIds: ['img-p4-erg-posture-neutral-angles', 'img-p4-erg-phantom-head-side-profile'],
        referenceIds: ['ref-pmc-talpos-2022', 'ref-modern-dental-14e'],
      },
      {
        id: 'erg-mag-step-2',
        order: 2,
        titleFa: 'کالیبراسیون لوپ آموزشی (IPD، تراز افقی فریم و زاویه Declination)',
        titleEn: 'Loupe IPD & Declination Angle Calibration',
        explanation:
          'اگر لوپ آموزشی فلیپ‌آپ در دسترس است، ابتدا تک‌دایره شدن میدان دید (تنظیم IPD هر دو عدسی) روی کاغذ سفید را انجام دهید، سپس شیب لولای عدسی‌ها (Declination) را طوری پایین ببرید که بدون خم کردن گردن به جلو، مرکز حفره کلاس I دندان ۴۶ را در فوکوس کامل ببینید.',
        substeps: [
          'چک نبودن دو تصویر سایه‌دار یا لبه‌های سیاه بیضی در میدان دید.',
          'بستن بند نگهدارنده سر پشت لوپ تا وزن عینک روی پل بینی سر نخورد.',
        ],
        importantNotes: ['اگر برای فوکوس دیدن مجبورید سر را به فانتوم نزدیک یا دور کنید، ارتفاع فانتوم باید اصلاح شود نه کمر شما.'],
        qualityChecks: ['دید یک‌تکه و شفاف جزئیات شیار اکلوزال در فاصله کاری استاندارد بدون فشار به گردن.'],
        imageIds: ['img-p4-erg-posture-neutral-angles', 'img-inst-dental-mirror'],
        referenceIds: ['ref-modern-dental-14e'],
      },
      {
        id: 'erg-mag-step-3',
        order: 3,
        titleFa: 'موقعیت‌یابی چراغ یونیت برای فک بالا و پایین با کمترین سایه دست',
        titleEn: 'Overhead Dental Light Positioning for Shadow-Free Vision',
        explanation:
          'چراغ یونیت را بالای قفسه سینه فانتوم (فاصله حدود ۶۰–۷۰ سانتی‌متری) قرار داده و برای فک پایین پرتو را تقریباً عمودی به پایین و برای فک بالا با زاویه مایل از ناحیه سینه به سمت سقف کام و آینه بتابانید تا کف حفره کلاس I کاملاً روشن بماند.',
        substeps: [
          'چک تابش هم‌زمان دست اپراتور: بررسی نداشتن سایه انگشت یا هد توربین روی کف حفره.',
          'اجتناب از تاباندن مستقیم نور چراغ یونیت به داخل چشم‌های فانتوم (اصل بالینی حفظ آسایش بیمار).',
        ],
        importantNotes: ['برای دید کاملاً هم‌محور در عمق کانال‌های اندو، هدلایت نصب‌شده روی لوپ بهترین عملکرد بدون سایه را دارد؛ در صورت استفاده از چراغ یونیت، جابه‌جایی چراغ بین فک بالا و پایین ضروری است.'],
        qualityChecks: ['روشنایی یکنواخت کف حفره ۱۶ در آینه و ۴۶ در دید مستقیم بدون سایه ابزار.'],
        imageIds: ['img-p4-erg-phantom-head-side-profile', 'img-erg-phantom-head'],
        referenceIds: ['ref-modern-dental-14e', 'ref-sturdevant-7e'],
      },
    ],
    clinicalLabNotes: [
      'چنانچه هنگام کار با کامپوزیت نوری (Composite Resin) چراغ یونیت بیش‌ازحد نزدیک و بدون فیلتر نارنجی روشن باشد، کامپوزیت پیش از فرم‌دهی شروع به سفت شدن زودرس می‌کند؛ در کار با کامپوزیت چراغ را دورتر یا فیلتر زرد/نارنجی را فعال کنید.',
    ],
    checkpoints: [
      {
        id: 'erg-mag-cp-1',
        title: 'تنظیم فاصله کاری، لوپ/عینک و هم‌محوری نور بدون سایه',
        description: 'فاصله کاری فردی، فوکوس یکپارچه و زاویه چراغ برای هر دو فک تنظیم شد.',
        relatedStepIds: ['erg-mag-step-1', 'erg-mag-step-2', 'erg-mag-step-3'],
        referenceIds: ['ref-modern-dental-14e'],
      },
    ],
    commonMistakes: [
      {
        id: 'erg-mag-mk-1',
        title: 'تنظیم زاویه شیب لوپ نزدیک به صفر درجه و خم شدن شدید گردن برای دیدن حفره پایین',
        cause: 'بالا نگه داشتن لولاهای عدسی مثل عینک مطالعه معمولی.',
        whyItMatters: 'باعث فشار مزمن بر مهره‌های گردن (C1–C7) و سردرد در پایان جلسه می‌شود.',
        prevention: 'پایین آوردن زاویه Declination تا ۲۵–۴۵ درجه تا فقط نگاه چشم به پایین بچرخد.',
        relatedStepIds: ['erg-mag-step-2'],
        referenceIds: ['ref-pmc-talpos-2022'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'erg-mag-ev-1',
        title: 'ارزیابی عملی کالیبراسیون دید و نور در ایستگاه فانتوم',
        acceptanceThreshold: 'ثبت Working Distance فردی، گردن با خمش ≤۲۰ درجه و روشنایی بدون سایه در کف حفره‌های ۱۶ و ۴۶.',
        rejectionCriteria: 'ایجاد سایه کامل دست روی حفره، تابش چراغ مستقیم روی صورت فانتوم، یا خمیدگی شدید گردن.',
        referenceIds: ['ref-modern-dental-14e', 'ref-pmc-talpos-2022'],
      },
    ],
    completionIndicators: ['تحویل برگه اعداد فاصله کاری فردی و تایید زاویه چراغ و پوسچر گردن توسط هم‌گروهی.'],
    deliverables: [
      {
        id: 'erg-mag-del-1',
        title: 'پروفایل اعداد کالیبراسیون دید (Working Distance، ارتفاع صندلی، زاویه چراغ)',
        description: 'برگه پروفایل ارگونومی شخصی دانشجو — ۱ پروفایل تکمیل‌شده',
        requiredCount: 1,
        criteria: ['فاصله کاری دقیق ۳۵ تا ۴۲ سانتی‌متری اندازه‌گیری و ثبت شد.', 'چراغ یونیت بین فک بالا و فک پایین برای حذف سایه بازتنظیم گردید.', 'آینه Front-Surface بدون لک یا خش در زاویه هماهنگ با نور قرار گرفت.'],
        isMandatory: true,
        relatedStepIds: ['erg-mag-step-1', 'erg-mag-step-2', 'erg-mag-step-3'],
      },
    ],
    keywords: ['لوپ دندانپزشکی', 'فاصله کاری', 'چراغ یونیت', 'Dental Loupes', 'Working Distance', 'Declination Angle'],
    relatedTaskIds: ['erg-operator-stool-calibration', 'erg-indirect-vision-transfer'],
    referenceIds: ['ref-modern-dental-14e', 'ref-pmc-talpos-2022', 'ref-pmc-khan-2013'],
    images: ['img-cand-149-erg-loupes', 'img-p4-erg-posture-neutral-angles', 'img-p4-erg-phantom-head-side-profile', 'img-inst-dental-mirror'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'erg-operator-stool-calibration',
    slug: 'erg-operator-stool-height-lumbar-support-and-saddle-posture',
    categoryId: 'cat-ergonomics-setup',
    titleFa: 'تنظیم دقیق صندلی اپراتور (ارتفاع، پشتی کمری، شیب لگن و پاها) برای وضعیت خنثی',
    titleEn: 'Operator Stool Calibration: Seat Height, Thigh Slope & Lumbar Support',
    shortDescription:
      'کالیبراسیون فردی صندلی دندانپزشکی (استاندارد یا زین‌اسبی) بر اساس قد پاها، ایجاد شیب رو به پایین ۱۰ تا ۱۵ درجه‌ای ران‌ها، تنظیم پشتی کمری در گودی کمر و قرارگیری ایمن پدال پا.',
    fullIntroduction:
      'ستون فقرات در حالت ایستاده دارای قوس کمری طبیعی (Lordosis) است که روی صندلی صاف ۹۰ درجه از بین رفته و دیسک‌های بین‌مهره‌ای L4–L5 را تحت فشار شدید می‌گذارد. تنظیم ارتفاع صندلی به طوری که زانوها اندکی پایین‌تر از سطح لگن باشند (زاویه ران به تنه حدود ۱۰۵ تا ۱۱۵ درجه)، کمر را در تعادل خنثی حفظ کرده و گردش خون پاها را مختل نمی‌کند.',
    educationalRelevance:
      'تنظیم صندلی اپراتور قبل از روشن کردن توربین اولین ۳۰ ثانیه هر جلسه فانتوم است و تفاوت بین ترک آزمایشگاه با خستگی و کمردرد در برابر انرژی متمرکز تا پایان ترم است.',
    difficulty: 'introductory',
    estimatedDuration: '۳۰ دقیقه',
    modelRequirement: 'صندلی اپراتور قابل تنظیم (ارتفاع، شیب نشیمن و ارتفاع پشتی کمری) + پدال پایی توربین روی زمین',
    toothSpecification: 'بدون کار دندانی؛ تمرین ارگونومی بدنی و تنظیم مبلمان آزمایشگاهی',
    learningObjectives: [
      'کالیبراسیون ارتفاع صندلی به نحوی که کف هر دو پا صاف روی زمین بوده و زانوها اندکی پایین‌تر از مفصل ران (زاویه ران–تنه ۱۰۵–۱۱۵ درجه) قرار گیرند',
      'تنظیم ارتفاع و عمق پشتی کمری (Lumbar Support) درست در قوس طبیعی کمر (بالای استخوان خاجی) بدون فشار به استخوان کتف',
      'تنظیم محل پدال پایی (Foot Control) مستقیماً جلوی پای مسلط تا برای فشار دادن پدال مجبور به کشیدن پا به جلو یا بالا نگه داشتن پنجه در هوا نباشید',
    ],
    prerequisites: ['erg-posture-clock-zones'],
    requiredInstruments: ['صندلی اپراتور آزمایشگاه با اهرم‌های تنظیم سالم', 'پدال پایی توربین (Rheostat)', 'نقاله یا ابزار سنجش زوایای بدنی همتا'],
    requiredMaterials: ['فرم کالیبراسیون عددی زوایای نشستن خنثی'],
    instrumentIds: ['inst-high-low-handpiece'],
    materialIds: ['mat-ppe-barriers'],
    preparation: [
      'خالی کردن جیب‌های پشت و حذف کفش‌های ناپایدار یا خیلی بلند که تراز لگن را به هم می‌زند.',
      'باز کردن کامل اهرم‌های تنظیم صندلی و پاک‌کردن کف زمین از سیم‌های مزاحم پیش از استقرار.',
    ],
    conceptualOverview:
      'روی صندلی نشسته، نشیمنگاه باید ۲ تا ۳ انگشت از پشت زانو فاصله داشته باشد تا رگ‌های پشت زانو (Popliteal Vessels) تحت فشار قرار نگیرند. در صندلی زین‌اسبی (Saddle Stool) این شیب ۱۰۵–۱۱۵ درجه‌ای به‌طور طبیعی‌تر ایجاد می‌شود، مشروط بر اینکه کف پاها محکم روی زمین بماند.',
    sections: [
      {
        id: 'erg-stool-sec-1',
        titleFa: 'چک‌لیست پنج زاویه پوسچر خنثی (Neutral Posture Checklist)',
        titleEn: 'Five Angles of Neutral Dental Posture',
        content:
          '۱) ساعد موازی زمین یا کمی رو به بالا (~۰–۱۵°)؛ ۲) بازوها عمودی کنار تنه (ابداکشن شانه ≤۲۰°)؛ ۳) ران‌ها با شیب رو به پایین (زاویه لگن ۱۰۵–۱۱۵°)؛ ۴) کف هر دو پا صاف روی زمین با توزیع وزن متقارن؛ ۵) گردن بدون چرخش و با خمیدگی رو به جلو زیر ۲۰ درجه.',
        referenceIds: ['ref-modern-dental-14e', 'ref-pmc-talpos-2022', 'ref-pmc-khan-2013'],
      },
    ],
    steps: [
      {
        id: 'erg-stool-step-1',
        order: 1,
        titleFa: 'تنظیم ارتفاع نشیمن، فاصله پشت زانو و چرخش لگن رو به جلو',
        titleEn: 'Seat Height & Thigh Declination Calibration',
        explanation:
          'کنار صندلی بایستید و ارتفاع آن را اندکی بالاتر از خط چین پشت زانو قرار دهید؛ روی تمام عمق تشک بنشینید طوری که دو انگشت بین لبه جلویی تشک و پشت ساق پا فاصله بماند و زانوها اندکی پایین‌تر از مفصل لگن قرار گیرند.',
        substeps: [
          'بررسی صاف بودن کامل کف هر دو پا روی زمین بدون آویزان ماندن پاشنه.',
          'لمس تقارن وزن روی دو برجستگی نشیمنگاه (Ischial Tuberosities) بدون کج شدن لگن به چپ یا راست.',
        ],
        importantNotes: ['نشستن روی لبه جلویی صندلی (Perching) بدون پشتی باعث خستگی سریع عضلات راست‌کننده ستون فقرات می‌شود.'],
        qualityChecks: ['ایجاد زاویه باز ۱۰۵ تا ۱۱۵ درجه بین تنه و ران و صاف ماندن کف پاها.'],
        imageIds: ['img-p4-erg-posture-neutral-angles'],
        referenceIds: ['ref-modern-dental-14e', 'ref-pmc-khan-2013'],
      },
      {
        id: 'erg-stool-step-2',
        order: 2,
        titleFa: 'تنظیم پشتی کمری و استقرار متقارن پدال پایی توربین',
        titleEn: 'Lumbar Support Alignment & Foot Pedal Placement',
        explanation:
          'پشتی صندلی را بالا یا پایین ببرید تا برجستگی آن دقیقاً در گودی طبیعی کمر (بین سطح کمربند و دنده‌های انتهایی) قرار گیرد؛ سپس پدال پایی را درست زیر پنجه پای کارکننده (بدون کشش یا چرخش زانو به بیرون) قرار دهید طوری که پاشنه روی زمین تکیه داشته باشد.',
        substeps: [
          'تست فشار دادن پدال برای ۳ ثانیه: زانو نباید بیشتر از خط شانه‌ها به طرفین باز شود یا مچ پا منقبض بماند.',
          'بررسی آزادی چرخش صندلی در قوس ساعت ۹ تا ۱۲ بدون گیر کردن چرخ‌ها به شلنگ‌ها یا پدال.',
        ],
        importantNotes: ['دور بودن پدال پایی به سمت کنار باعث کشش مزمن عضله گلوتئوس و کج‌شدن لگن (Pelvic Tilt) در طول جلسه می‌شود.'],
        qualityChecks: ['پاشنه پا حین فشردن پدال روی کف زمین ثابت مانده و پشتی دقیقاً قوس کمر را حمایت می‌کند.'],
        imageIds: ['img-p4-erg-posture-neutral-angles', 'img-erg-clock-zones-svg'],
        referenceIds: ['ref-modern-dental-14e', 'ref-pmc-talpos-2022'],
      },
      {
        id: 'erg-stool-step-3',
        order: 3,
        titleFa: 'ارزیابی نیم‌رخ پوسچر با چک‌لیست ۵ نقطه‌ای همتا',
        titleEn: 'Lateral Profile Peer-Audit Using 5-Point Neutral Checklist',
        explanation:
          'در حالت شبیه‌سازی کار روی دندان ۴۶ (بدون خم شدن)، هم‌گروهی شما از نمای جانبی خط شاقولی گوش -> مفصل شانه -> مفصل لگن را بررسی کرده و هرگونه انحراف مچ، شانه یا گردن را در چک‌لیست ثبت می‌کند.',
        substeps: [
          'اصلاح فوری صندلی اگر شانه راست بالاتر آمده یا پشت کمر از پشتی جدا شده است.',
          'یادداشت ارتفاع دقیق نشانه‌گذاری‌شده جک صندلی برای جلسات بعدی.',
        ],
        importantNotes: ['در پایان جلسه یا هنگام کار ایستاده با دستگاه لابراتواری، هرگز صندلی فانتوم را برای کشیدن چیزهای دور با خم شدن پهلو استفاده نکنید؛ با صندلی بغلتید یا بلند شوید.'],
        qualityChecks: ['هم‌راستایی گوش-شانه-لگن از نمای جانبی در وضعیت کار شبیه‌سازی‌شده.'],
        imageIds: ['img-p4-erg-posture-neutral-angles'],
        referenceIds: ['ref-pmc-talpos-2022', 'ref-pmc-khan-2013'],
      },
    ],
    clinicalLabNotes: [
      'چنانچه پایه صندلی فانتوم مشترک بین چند گروه است، عادت کنید ابتدای هر جلسه ۱۰ ثانیه اهرم ارتفاع و پشتی را مطابق قد خود تنظیم کنید.',
    ],
    checkpoints: [
      {
        id: 'erg-stool-cp-1',
        title: 'تایید نیم‌رخ وضعیت خنثی ۵ نقطه‌ای روی صندلی تنظیم‌شده',
        description: 'زاویه ران‌ها، پشتی کمری، کف پاها و محل پدال با تایید همتا در محدوده خنثی قرار گرفت.',
        relatedStepIds: ['erg-stool-step-1', 'erg-stool-step-2', 'erg-stool-step-3'],
        referenceIds: ['ref-modern-dental-14e'],
      },
    ],
    commonMistakes: [
      {
        id: 'erg-stool-mk-1',
        title: 'آویزان گذاشتن پاها روی صندلی خیلی بلند یا گذاشتن پدال دور از محور طبیعی پا',
        cause: 'بالا بردن صندلی بدون تنظیم هم‌زمان ارتفاع فانتوم.',
        whyItMatters: 'باعث فشار پشت ران، بی‌حسی ساق و درد کمر در یک ساعت اول تمرین می‌شود.',
        prevention: 'تنظیم اول صندلی با کف پای صاف روی زمین و تنظیم بعدی ارتفاع سر فانتوم متناسب با آرنج.',
        relatedStepIds: ['erg-stool-step-1', 'erg-stool-step-2'],
        referenceIds: ['ref-pmc-khan-2013'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'erg-stool-ev-1',
        title: 'ممیزی علمی نشستن و تنظیم صندلی اپراتور',
        acceptanceThreshold: 'هم‌راستایی گوش-شانه-لگن، شیب ران ۱۰۵–۱۱۵ درجه، کف پای صاف، پشتی در قوس کمر و پدال هم‌محور.',
        rejectionCriteria: 'قوز کردن کمر، پاشنه‌های آویزان یا زانوی بازشده بیش از حد برای رسیدن به پدال.',
        referenceIds: ['ref-modern-dental-14e', 'ref-pmc-khan-2013'],
      },
    ],
    completionIndicators: ['تحویل برگه ۵ زاویه خنثی امضاشده توسط هم‌گروهی.'],
    deliverables: [
      {
        id: 'erg-stool-del-1',
        title: 'برگه ممیزی پوسچر نیم‌رخ (Ear-Shoulder-Hip Alignment) و تنظیم صندلی',
        description: 'چک‌لیست ارگونومی همتا — ۱ برگه امضاشده',
        requiredCount: 1,
        criteria: ['دو انگشت فاصله ایمنی بین لبه تشک و پشت زانو حفظ شد.', 'ران‌ها شیب ملایم رو به پایین داشتند و کف پاها صاف روی زمین بود.', 'پشتی کمری در قوس کمر و پدال زیر پای راحت بدون چرخش لگن قرار گرفت.'],
        isMandatory: true,
        relatedStepIds: ['erg-stool-step-1', 'erg-stool-step-2', 'erg-stool-step-3'],
      },
    ],
    keywords: ['صندلی دندانپزشکی', 'پوسچر خنثی', 'پشتی کمری', 'Operator Stool', 'Neutral Posture', 'Foot Pedal'],
    relatedTaskIds: ['erg-posture-clock-zones', 'erg-phantom-head-adjustment', 'erg-microbreaks-stretching-lab'],
    referenceIds: ['ref-modern-dental-14e', 'ref-pmc-talpos-2022', 'ref-pmc-khan-2013'],
    images: ['img-cand-150-erg-stool-posture', 'img-p4-erg-posture-neutral-angles', 'img-erg-clock-zones-svg'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'erg-microbreaks-stretching-lab',
    slug: 'erg-chairside-microbreaks-and-musculoskeletal-stretching',
    categoryId: 'cat-ergonomics-setup',
    titleFa: 'استراحت‌های کوتاه بین‌جلسه‌ای (Chairside Microbreaks) و کشش‌های پیشگیری از درد اسکلتی-عضلانی',
    titleEn: 'Chairside Microbreaks & Ergonomic Stretching Protocol for Dental Students',
    shortDescription:
      'طراحی و اجرای روتین ۶۰ تا ۹۰ ثانیه‌ای استراحت‌های فعال در میانه تمرین‌های طولانی فانتوم برای رهاسازی گردن، ذوزنقه فوقانی، ساعد و بازو جهت پیشگیری از MSDs.',
    fullIntroduction:
      'حتی با ایده‌آل‌ترین تنظیم صندلی و سر فانتوم، نگه داشتن وضعیت ایستا (Static Posture) برای تراش یک تاج وکس‌آپ یا حفره اندو طی ۲ تا ۳ ساعت متوالی، جریان خون موضعی در عضلات گردن، شانه و ساعد را کاهش داده و خطر اختلالات اسکلتی-عضلانی (MSDs) را که در میان دانشجویان دندانپزشکی بسیار شایع است بالا می‌برد. راهکار علمی اثبات‌شده، اجرای میکروبرییک‌های فعال هر ۳۰ تا ۴۵ دقیقه بدون نیاز به ترک ایستگاه است.',
    educationalRelevance:
      'یادگیری حرکات کششی معکوس وضعیت کاری (برعکس جهت قوز کردن و خمش مچ) به عنوان یک عادت همیشگی از دوره فانتوم، پایداری تمرکز، ظرافت دست و سلامت شغلی طولانی‌مدت دانشجو را تضمین می‌کند.',
    difficulty: 'introductory',
    estimatedDuration: '۳۰ دقیقه',
    modelRequirement: 'فضای ایستگاه فانتوم در کنار صندلی (تمرین کششی نشسته و ایستاده کوتاه در فواصل کار آزمایشگاهی)',
    toothSpecification: 'بدون کار روی دندان؛ تمرین پیشگیری از آسیب اسکلتی-عضلانی در آزمایشگاه',
    learningObjectives: [
      'اجرای پروتکل چشمی ۲۰-۲۰-۲۰ (هر ۲۰ دقیقه، ۲۰ ثانیه نگاه به فاصله حدود ۶ متری برای استراحت تطابق چشم)',
      'اجرای ۴ حرکت کششی جهت‌مخالف وضعیت کاری: جمع کردن چانه به عقب (Chin Tuck)، کشش سینه و عقب بردن کتف‌ها، کشش فلکسور/اکستنسور مچ، و چرخش نرم شانه',
      'تشخیص علامت‌های هشدار اولیه فشار اسکلتی-عضلانی (گزگز انگشتان، خشکی گردن، اسپاسم کتف) و تنظیم تایمر میکروبرییک ۳۰ تا ۴۵ دقیقه‌ای',
    ],
    prerequisites: ['erg-posture-clock-zones', 'erg-operator-stool-calibration'],
    requiredInstruments: ['تایمر ساعت یا کرنومتر آزمایشگاه برای یادآور هر ۴۵ دقیقه'],
    requiredMaterials: ['پوستر یا کارت ۴ حرکت کششی استاندارد کنار میز فانتوم'],
    instrumentIds: ['inst-dental-loupes-ergo'],
    materialIds: ['mat-ppe-barriers'],
    preparation: [
      'زمین گذاشتن تمام ابزارهای تیز و خاموش کردن موتور توربین پیش از شروع حرکات کششی.',
      'انجام کشش‌ها فقط تا حد کشش ملایم بدون درد (هرگز با تکان شدید یا ضربه‌زدن کشش ندهید).',
    ],
    conceptualOverview:
      'موقعیت معمول دندانپزشک به سمت جلو، چرخش به داخل شانه‌ها و خم شدن انگشتان در حالت Pinch است؛ بنابراین حرکات اصلاحی همیشه باید در جهت «معکوس» یعنی باز کردن قفسه سینه، کشیدن شانه‌ها به عقب و پایین، عقب بردن چانه و باز کردن صاف انگشتان و مچ باشد.',
    sections: [
      {
        id: 'erg-brk-sec-1',
        titleFa: 'شواهد علمی شیوع MSD در دانشجویان و اثر میکروبرییک',
        titleEn: 'Prevalence of MSDs in Dental Students & Microbreak Efficacy',
        content:
          'مطالعات منتشرشده نشان می‌دهند نواحی گردن، کمر و شانه شایع‌ترین نقاط درد در دانشجویان دندانپزشکی هستند و کار طولانی بدون وقفه خطر این اختلالات را تشدید می‌کند. توقف‌های کوتاه ۳۰ تا ۶۰ ثانیه‌ای در میان مراحل تمرین (مثل بین اتمام تراش و مرحله پرداخت) جریان خون عضلانی را بازمی‌گرداند بدون آنکه زمان کل پروژه را طولانی کند.',
        referenceIds: ['ref-pmc-khan-2013', 'ref-pmc-talpos-2022', 'ref-modern-dental-14e'],
      },
    ],
    steps: [
      {
        id: 'erg-brk-step-1',
        order: 1,
        titleFa: 'اجرای قانون استراحت چشمی ۲۰-۲۰-۲۰ و رهاسازی گردن (Chin Tuck)',
        titleEn: '20-20-20 Visual Reset & Cervical Chin Tuck',
        explanation:
          'ابزار را روی سینی بگذارید، روی صندلی صاف بنشینید، برای ۲۰ ثانیه به نقطه دوری در انتهای سالن آزمایشگاه خیره شوید، سپس بدون بالا یا پایین بردن نگاه، چانه را آرام به سمت عقب بکشید (Chin Tuck؛ ۵ ثانیه مکث × ۳ تکرار) تا مهره‌های گردنی تراز شوند.',
        substeps: [
          'نفس عمیق شکمی همراه با پایین انداختن آگاهانه شانه‌ها در هر بازدم.',
          'اجتناب از چرخاندن کامل دایره‌ای سر به عقب که به مفاصل فاست گردن فشار می‌آورد (به جای آن کشش آرام چپ و راست).',
        ],
        importantNotes: ['در صورت پوشیدن دستکش آلوده در آزمایشگاه، از دست زدن به گردن یا صورت حین کشش خودداری کرده و تنها حرکات بدون تماس دست به صورت را انجام دهید.'],
        qualityChecks: ['کاهش محسوس سفتی پشت گردن و رفع خستگی فوکوس چشمی در زیر ۳۰ ثانیه.'],
        imageIds: ['img-p4-erg-posture-neutral-angles'],
        referenceIds: ['ref-pmc-khan-2013', 'ref-modern-dental-14e'],
      },
      {
        id: 'erg-brk-step-2',
        order: 2,
        titleFa: 'باز کردن قفسه سینه، کشش کتف و رهاسازی مچ و انگشتان دست مسلط',
        titleEn: 'Thoracic Opener & Forearm/Wrist Extensor-Flexor Stretch',
        explanation:
          'در حالت ایستاده یا نشسته دست‌ها را به آرامی به طرفین باز کنید و استخوان‌های کتف را ۱۰ ثانیه به هم نزدیک کنید؛ سپس آرنج دست کارکننده را صاف نگه دارید و با دست دیگر کف دست و انگشتان را آرام به بالا و سپس به پایین بکشید (۱۵ ثانیه هر جهت).',
        substeps: [
          'باز کردن کامل پنج انگشت و فاصله دادن شست برای رفع خستگی Pinch کار با فرز و اسکیلر.',
          'تکرار دو طرفه برای هر دو دست (به‌خصوص دست غیرمسلط که آینه یا ساکشن نگه داشته است).',
        ],
        importantNotes: ['کشش بیش‌ازحد و دردناک مچ علامت فشار نادرست است؛ کشش باید همیشه خوشایند و در محدوده ملایم باشد.'],
        qualityChecks: ['اجرای درست کشش فلکسور و اکستنسور ساعد در هر دو دست با آرنج صاف.'],
        imageIds: ['img-p4-erg-posture-neutral-angles'],
        referenceIds: ['ref-modern-dental-14e', 'ref-pmc-talpos-2022'],
      },
      {
        id: 'erg-brk-step-3',
        order: 3,
        titleFa: 'تنظیم برنامه پایش میکروبرییک در ایستگاه فانتوم در تمرین ۳ ساعته',
        titleEn: 'Integration of Microbreak Schedule into 3-Hour Lab Workflow',
        explanation:
          'برنامه فصلی تمرین ۳ ساعته فانتوم (مثلاً بین مرحله ۱-آماده‌سازی، ۲-تراش اولیه و ۳-پرداخت نهایی) را طوری جدول‌بندی کنید که دو وقفه ۶۰ ثانیه‌ای خودکار بین فازها قرار بگیرد و عوامل اصلی اسپاسم کمر و مچ را در لاگ شخصی یادداشت کنید.',
        substeps: [
          'تست حس تمرکز و ثبات دست بلافاصله بعد از وقفه ۶۰ ثانیه‌ای در مقایسه با کار بی‌وقفه.',
          'هم‌فکری دونفره در آزمایشگاه برای یادآوری صاف نشستن به هم‌تیمی.',
        ],
        importantNotes: ['میکروبرییک زمانی موثر است که پیش از شروع درد و بی‌حسی انجام شود، نه بعد از بروز درد شدید.'],
        qualityChecks: ['تدوین برنامه شخصی میکروبرییک قابل اجرا در جلسات عملی بخش‌های مختلف.'],
        imageIds: ['img-p4-erg-posture-neutral-angles'],
        referenceIds: ['ref-pmc-khan-2013', 'ref-pmc-talpos-2022'],
      },
    ],
    clinicalLabNotes: [
      'برای کاهش سفتی گردن و کمر بین جلسات هفتگی فانتوم، تقویت عضلات عمقی ثبات‌دهنده کتف و هسته مرکزی بدن خارج از آزمایشگاه بهترین مکمل ارگونومی صندلی است.',
    ],
    checkpoints: [
      {
        id: 'erg-brk-cp-1',
        title: 'اجرای دقیق روتین ۴ کشش و قانون ۲۰-۲۰-۲۰ بدون تماس دستکش با صورت',
        description: 'تمام کشش‌های گردن، قفسه سینه، مچ و قانون چشمی با فرم ایمن و بدون درد اجرا شدند.',
        relatedStepIds: ['erg-brk-step-1', 'erg-brk-step-2', 'erg-brk-step-3'],
        referenceIds: ['ref-modern-dental-14e', 'ref-pmc-khan-2013'],
      },
    ],
    commonMistakes: [
      {
        id: 'erg-brk-mk-1',
        title: 'لمس صورت، گردن یا گیره مو با دستکش کارشده حین کشش یا حذف کامل استراحت تا اتمام ۳ ساعت کار',
        cause: 'فراموش کردن دستکش در دست یا غرق شدن در اتمام سریع تمرین.',
        whyItMatters: 'هم خطر آلودگی متقاطع دارد و هم تجمع خستگی عضلانی در یک ساعت آخر باعث لغزش دست و خراب شدن حفره نزدیک پالپ می‌شود.',
        prevention: 'قرار دادن تایم میکروبرییک قبل از مرحله حساس نهایی و پرهیز کامل دستکش از صورت.',
        relatedStepIds: ['erg-brk-step-1'],
        referenceIds: ['ref-cdc-dental-2016', 'ref-pmc-khan-2013'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'erg-brk-ev-1',
        title: 'ارزیابی عملی روتین میکروبرییک و کشش‌های معکوس',
        acceptanceThreshold: 'اجرای روان Chin Tuck، کشش کتف و مچ‌ها بدون تماس با صورت، و ثبت برنامه میکروبرییک جلسه.',
        rejectionCriteria: 'چرخش خشن گردن رو به عقب یا انجام کشش با درد.',
        referenceIds: ['ref-modern-dental-14e', 'ref-pmc-khan-2013'],
      },
    ],
    completionIndicators: ['اجرای روتین ۶۰ ثانیه‌ای در حضور هم‌گروهی و تحویل برنامه میکروبرییک جلسه.'],
    deliverables: [
      {
        id: 'erg-brk-del-1',
        title: 'کارت برنامه میکروبرییک ۶۰ ثانیه‌ای و لاگ ارزیابی خستگی عضلانی',
        description: 'برگه برنامه فردی آزمایشگاه — ۱ کارت عملی',
        requiredCount: 1,
        criteria: ['ابزارهای تیز قبل از کشش روی سینی زمین گذاشته شدند.', 'قانون چشمی ۲۰-۲۰-۲۰، Chin Tuck و کشش مچ/کتف اجرا شدند.', 'هیچ تماسی بین دستکش و پوست صورت یا گردن برقرار نشد.'],
        isMandatory: true,
        relatedStepIds: ['erg-brk-step-1', 'erg-brk-step-2', 'erg-brk-step-3'],
      },
    ],
    keywords: ['استراحت کوتاه', 'درد اسکلتی عضلانی', 'کشش مچ و گردن', 'Microbreaks', 'MSDs', 'Ergonomic Stretching'],
    relatedTaskIds: ['erg-operator-stool-calibration', 'erg-posture-clock-zones'],
    referenceIds: ['ref-modern-dental-14e', 'ref-pmc-khan-2013', 'ref-pmc-talpos-2022', 'ref-cdc-dental-2016'],
    images: ['img-cand-151-erg-ada-stretches', 'img-p4-erg-posture-neutral-angles'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
];
