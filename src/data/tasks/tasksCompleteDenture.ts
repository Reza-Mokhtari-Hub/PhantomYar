import type { PracticalTask } from '@/src/types/content';

/**
 * Practical phantom exercises for:
 * - 04. Complete Denture (پروتز کامل): 4 tasks
 */
export const TASKS_COMPLETE_DENTURE: PracticalTask[] = [
  {
    id: 'cd-anatomy-primary-cast',
    slug: 'complete-denture-edentulous-anatomy-and-primary-cast',
    categoryId: 'cat-complete-denture',
    titleFa: 'نشانه‌های آناتومیک فک بی‌دندان، قالب‌گیری اولیه و تهیه کست مطالعه',
    titleEn: 'Edentulous Arch Landmarks, Primary Impression & Preliminary Cast',
    shortDescription:
      'شناسایی نواحی حمایت‌کننده و محدودکننده فک بی‌دندان ماگزیلا و مندیبل، انتخاب تری استوک بی‌دندان و تهیه کست اولیه با گچ استون.',
    fullIntroduction:
      'موفقیت پروتز کامل در ثبات (Stability)، گیر (Retention) و حمایت (Support) وابسته به ثبت دقیق تمام نشانه‌های آناتومیک فک بی‌دندان و مرزهای وستیبول بدون کشش بیش‌ازحد بافتی است. در تمرین آزمایشگاهی، دانشجو روی مدل بی‌دندان استاندارد نشانه‌ها را تفکیک و قالب اولیه را با تری مخصوص بی‌دندان ثبت می‌کند.',
    educationalRelevance:
      'تشخیص صحیح ناحیه ساپورت اولیه، ثانویه و نواحی ریلیف مانع فشار نامناسب پروتز بر روی فورامن اینسایزیو یا میدپالاتین رافه در مراحل بعدی می‌شود.',
    difficulty: 'introductory',
    estimatedDuration: '۹۰ دقیقه',
    modelRequirement: 'مدل فک بی‌دندان بالا و پایین (Edentulous Phantom Models) + تری‌های استوک بی‌دندان سوراخ‌دار',
    toothSpecification: 'قوس‌های کامل بی‌دندان ماگزیلا و مندیبل بدون دندان',
    learningObjectives: [
      'شناسایی و علامت‌گذاری نشانه‌های آناتومیک ماگزیلا (توبروزیتی، هامولار ناچ، خط ارتعاشی، پاپیلای اینسایزیو و فرنوم‌ها)',
      'تشخیص نشانه‌های مندیبل (رترو مولار پد، باکال شلف، خط مایل خارجی و مایلوهیوئید ریج)',
      'انتخاب صحیح تری استوک بی‌دندان با فضای حدود ۴ تا ۵ میلی‌متری یکنواخت',
      'تهیه قالب اولیه آلژیناتی یا کامپاند آزمایشگاهی و ریختن کست اولیه با گچ Type III',
    ],
    prerequisites: ['آشنایی مقدماتی با اختلاط آلژینات و گچ دندانی'],
    requiredInstruments: [
      'تری‌های استوک ویژه فک بی‌دندان (Edentulous Stock Trays)',
      'کاسه لاستیکی و اسپاتول اختلاط آلژینات و گچ',
      'مداد کپی مرطوب یا ماژیک علامت‌گذاری روی کست گچی و کاردک تریم کست',
    ],
    requiredMaterials: [
      'پودر آلژینات استاندارد و آب دمای اتاق',
      'گچ دندانی Type III (Dental Stone)',
    ],
    instrumentIds: ['inst-rubber-bowl-mixing', 'inst-lab-spatula-knives'],
    materialIds: ['mat-alginate-impression', 'mat-dental-gypsum'],
    preparation: [
      'امتحان‌کردن سایز تری استوک روی مدل بی‌دندان به‌طوری که لبه‌های تری تمام توبروزیتی و رترومولار پد را بپوشاند.',
      'اندازه‌گیری دقیق نسبت پودر و آب آلژینات مطابق دستور سازنده.',
    ],
    conceptualOverview:
      'در فک بالا اصلی‌ترین ناحیه تحمل فشار کام سخت جانبی و ریج باقیمانده است، درحالی‌که در فک پایین باکال شلف (Buccal Shelf) با استخوان کورتیکال متراکم و زاویه عمود بر نیروی جونده اصلی‌ترین تکیه‌گاه ساپورت محسوب می‌شود.',
    sections: [
      {
        id: 'cd-an-sec-zones',
        titleFa: 'طبقه‌بندی نواحی تحمل فشار و ریلیف در فک بی‌دندان',
        titleEn: 'Stress-Bearing vs. Relief Areas',
        content:
          'نواحی ساپورت اولیه در مندیبل شامل باکال شلف و رترومولار پد است؛ نواحی نیازمند ریلیف شامل پاپیلای اینسایزیو، میدپالاتین رافه برجسته و تیغه‌های نازک استخوانی هستند.',
        referenceIds: ['ref-zarb-boucher-13e', 'ref-finlay-sutton'],
      },
    ],
    steps: [
      {
        id: 'cd-an-step-1',
        order: 1,
        titleFa: 'بررسی و نام‌گذاری نشانه‌های آناتومیک مدل بی‌دندان',
        titleEn: 'Identification of Maxillary & Mandibular Edentulous Landmarks',
        explanation:
          'پیش از قالب‌گیری، کلیه نشانه‌های محدودکننده (فرنوم‌ها، وستیبول‌ها، هامولار ناچ و رترومولار پد) و نواحی تحمل فشار را روی مدل بررسی کنید.',
        substeps: [
          'تعیین مرز خلفی ماگزیلا بین دو هامولار ناچ (ناحیه Post-Dam / Vibrating Line).',
          'تعیین مرز رترومولار پد و باکال شلف در مدل مندیبل.',
        ],
        importantNotes: ['در مندیبل، امتداد قالب باید حتماً رترومولار پد را دربرگیرد تا مهر خلفی (Posterior Seal) برقرار شود.'],
        qualityChecks: ['تمام ساختارهای کلیدی بالا و پایین به‌درستی شناسایی شده‌اند.'],
        imageIds: ['img-cd-landmarks-tray-svg'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
      {
        id: 'cd-an-step-2',
        order: 2,
        titleFa: 'انتخاب و تنظیم تری استوک بی‌دندان',
        titleEn: 'Edentulous Stock Tray Selection & Adaptation',
        explanation:
          'تری را با مدل تطبیق دهید تا حدود ۴–۵ میلی‌متر فضای یکنواخت برای ماده قالب‌گیری وجود داشته باشد و در صورت نیاز لبه‌ها را با موم حاشیه‌دار کنید.',
        substeps: [
          'بررسی مرکزیت دسته تری با خط میدلاین فک.',
          'اطمینان از پوشش کامل ناحیه توبروزیتی و رترومولار پد بدون تماس فلز تری با مدل.',
        ],
        importantNotes: ['تماس فلز تری با ریج باعث ایجاد نقطه فشار و کاهش ضخامت ماده قالب‌گیری می‌شود.'],
        qualityChecks: ['فضای کافی و یکنواخت در وستیبول و کام مشاهده می‌شود.'],
        imageIds: ['img-cd-landmarks-tray-svg'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
      {
        id: 'cd-an-step-3',
        order: 3,
        titleFa: 'تهیه قالب اولیه آلژیناتی بدون حباب و تغییر شکل',
        titleEn: 'Making the Primary Alginate Impression',
        explanation:
          'آلژینات را در ۳۰–۴۵ ثانیه به قوام کرمی مخلوط کنید، تری را با زاویه کنترل‌شده روی مدل قرار دهید و تا زمان ست کامل ثابت نگه دارید.',
        substeps: [
          'پر کردن وستیبول‌ها پیش از نشاندن نهایی تری برای جلوگیری از گیر افتادن هوا.',
          'خروج ناگهانی تری در امتداد محور عمودی (Snap Removal) پس از ژل شدن کامل.',
        ],
        importantNotes: ['عدم حرکت دادن تری در حین ست شدن آلژینات، کلید پیشگیری از اعوجاج قالب است.'],
        qualityChecks: ['ثبت کامل وستیبول، فرنوم‌ها و مرزهای خلفی بدون سوراخ یا پارگی.'],
        imageIds: ['img-mat-alginate-impression'],
        referenceIds: ['ref-phillips-13e', 'ref-zarb-boucher-13e'],
      },
      {
        id: 'cd-an-step-4',
        order: 4,
        titleFa: 'ریختن کست اولیه با گچ استون و ترسیم خطوط مرزی روی کست',
        titleEn: 'Pouring Primary Cast & Outlining Anatomical Landmarks',
        explanation:
          'طی ۱۵ دقیقه پس از قالب‌گیری، قالب را با گچ Type III روی ویبراتور بریزید و پس از سفت‌شدن، تریم پایه کست و ترسیم خطوط راهنمای تری اختصاصی را انجام دهید.',
        substeps: [
          'تریم لندمارک دیواره پایه (Land Area) به پهنای ۲–۳ میلی‌متر بدون آسیب به عمق سالکوس.',
          'ترسیم خط تمام‌عمق سالکوس و خط طراحی تری با فاصله ۲ میلی‌متر کوتاه‌تر از عمق سالکوس.',
        ],
        importantNotes: ['بیس کست باید ضخامت حداقل ۱۲–۱۵ میلی‌متر داشته باشد تا هنگام ساخت تری اختصاصی نشکند.'],
        qualityChecks: ['کست صاف، بدون حباب، دارای عمق کامل سالکوس و خطوط ترسیمی واضح است.'],
        imageIds: ['img-cd-landmarks-tray-svg', 'img-mat-gypsum-alginate-svg'],
        referenceIds: ['ref-zarb-boucher-13e', 'ref-finlay-sutton'],
      },
    ],
    checkpoints: [
      {
        id: 'cd-an-cp-1',
        title: 'ثبت کامل عمق وستیبول و ناحیه خلفی روی کست اولیه',
        description: 'رترومولار پد در پایین و هامولار ناچ در بالا با وضوح کامل و بدون حباب در گچ ثبت شده‌اند.',
        relatedStepIds: ['cd-an-step-3', 'cd-an-step-4'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'cd-an-mk-1',
        title: 'تریم بیش‌ازحد لبه کست و حذف عمق وستیبول',
        cause: 'سایش عمیق دیواره پایه کست با دستگاه تریمر.',
        whyItMatters: 'مرز ساخت تری اختصاصی از دست می‌رود و پروتز گیر کافی نخواهد داشت.',
        prevention: 'همواره حاشیه محافظتی (Land Area) ۲ تا ۳ میلی‌متری خارج از عمق سالکوس حفظ کنید.',
        relatedStepIds: ['cd-an-step-4'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'cd-an-ev-1',
        title: 'کیفیت سطحی کست اولیه و صحت خطوط ترسیم‌شده',
        acceptanceThreshold: 'کست عاری از حباب در نواحی ساپورت، ضخامت کافی بیس و ترسیم درست فاصله ۲ م‌م لبه تری از سالکوس.',
        rejectionCriteria: 'کوتاه بودن قالب در ناحیه توبروزیتی/رترومولار پد یا تخلخل شدید گچ.',
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    deliverables: [
      {
        id: 'cd-an-del-1',
        title: 'یک جفت کست اولیه ماگزیلا و مندیبل تریم‌شده و خط‌کشی‌شده',
        description: 'ارائه کست‌های گچ استون با علامت‌گذاری خط حدود تری اختصاصی به استاد بخش.',
        requiredCount: 1,
        criteria: ['ثبت تمام لندمارک‌های اصلی', 'حفظ حاشیه سالکوس و پایه استاندارد'],
        isMandatory: true,
        relatedStepIds: ['cd-an-step-4'],
      },
    ],
    comparisonTable: {
      titleFa: 'نواحی آناتومیک کلیدی در کست بی‌دندان ماگزیلا و مندیبل',
      headers: ['قوس دندانی', 'ناحیه حمایت اولیه (Primary Stress)', 'مرز خلفی', 'ناحیه ریلیف رایج'],
      rows: [
        ['ماگزیلا (فک بالا)', 'کام سخت جانبی و ریج باقیمانده', 'خط ارتعاشی و هامولار ناچ', 'پاپیلای اینسایزیو و میدپالاتین رافه'],
        ['مندیبل (فک پایین)', 'باکال شلف (Buccal Shelf)', 'دو سوم قدامی رترومولار پد', 'خط مایلوهیوئید تیز و کِرِست نازک ریج'],
      ],
    },
    keywords: ['پروتز کامل', 'کست اولیه', 'باکال شلف', 'توبروزیتی', 'Complete Denture'],
    images: ['img-cand-035-edentulous-cast', 'img-cand-035-edentulous-stone', 'img-cd-landmarks-tray-svg', 'img-mat-alginate-impression', 'img-mat-gypsum-alginate-svg'],
    referenceIds: ['ref-zarb-boucher-13e', 'ref-finlay-sutton', 'ref-phillips-13e'],
    relatedTaskIds: ['cd-custom-tray-final-cast', 'mat-alginate-gypsum'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  {
    id: 'cd-custom-tray-final-cast',
    slug: 'complete-denture-custom-tray-border-molding-and-master-cast',
    categoryId: 'cat-complete-denture',
    titleFa: 'ساخت تری اختصاصی، اسپیسر مومی، شبیه‌سازی بوردرمولدینگ و مسترکست',
    titleEn: 'Custom Tray Fabrication, Wax Spacer, Border Molding Simulation & Master Cast',
    shortDescription:
      'بلاک‌اوت آندرکات‌ها و قرارگیری اسپیسر مومی ۱ تا ۲ میلی‌متری، ساخت تری اختصاصی اکریلیک با استاپرهای بافتی، شبیه‌سازی قالب‌گیری حاشیه (Border Molding) و باکسینگ کست نهایی.',
    fullIntroduction:
      'قالب‌گیری نهایی نیازمند تری اختصاصی است که از روی کست اولیه با ریلیف و اسپیسر استاندارد ساخته می‌شود تا ضخامت ماده قالب‌گیری نهایی (نظیر سیلیکون سبک یا ZOE) یکنواخت بوده و لبه‌های تری در فاصله دقیق ۲ میلی‌متری از عمق سالکوس قرار گیرد تا امکان اجرای بوردرمولدینگ فراهم شود.',
    educationalRelevance:
      'عدم وجود استاپر (Tissue Stops) در اسپیسر مومی باعث فرورفتن یک‌طرفه تری هنگام قالب‌گیری و ایجاد نقاط فشار در مسترکست می‌شود.',
    difficulty: 'intermediate',
    estimatedDuration: '۱۲۰ دقیقه',
    modelRequirement: 'کست‌های اولیه خط‌کشی‌شده، رزین اکریلیک خودسخت‌شونده یا لایت‌کیور، موم بیس‌پلیت و خمیر سیلیکون',
    toothSpecification: 'کست‌های گچی بی‌دندان ماگزیلا و مندیبل',
    learningObjectives: [
      'بلاک‌اوت آندرکات‌ها و جایگذاری اسپیسر مومی همراه با ۳ تا ۴ پنجره استاپر (Tissue Stops)',
      'ساخت تری اختصاصی اکریلیکی با ضخامت یکنواخت ۲ تا ۳ میلی‌متر، لبه گرد و دسته مناسب بدون تداخل با لب',
      'اجرای شبیه‌سازی بوردرمولدینگ در بخش‌های متوالی و قالب‌گیری نهایی با PVS سبک',
      'ساخت نوار موم باکسینگ (Boxing) جهت تهیه مسترکست با دیواره پایه محافظت‌شده',
    ],
    prerequisites: ['تحویل و تایید کست‌های اولیه خط‌کشی‌شده'],
    requiredInstruments: [
      'اسپاتول موم، چاقوی بوفالو و فرز کاربیدی تریم اکریل',
      'هندپیس مستقیم سرعت پایین و فرزهای پرداخت لبه تری',
    ],
    requiredMaterials: [
      'موم بیس‌پلیت صورتی، جداکننده گچ از اکریل (Alginate Separating Medium)',
      'رزین اکریلیک خودسخت‌شونده (پودر و مایع)',
      'ماده قالب‌گیری سیلیکونی PVS یا ماده تمرینی و موم باکسینگ',
    ],
    instrumentIds: ['inst-provisional-trimming', 'inst-lab-spatula-knives'],
    materialIds: ['mat-acrylic-self-heat', 'mat-baseplate-modeling-wax', 'mat-elastomer-pvs', 'mat-dental-gypsum'],
    preparation: [
      'بلاک‌اوت آندرکات‌های استخوانی کست اولیه با موم و اعمال دو لایه ماده جداکننده روی گچ.',
      'آماده‌سازی اسپیسر مومی با فاصله ۲ میلی‌متر از خط پایانی تری و برش چهار استاپر متقارن.',
    ],
    conceptualOverview:
      'لبه تری اختصاصی باید ۲ میلی‌متر کوتاه‌تر از عمق سالکوس باشد تا فضای ۲ میلی‌متری توسط ماده بوردرمولدینگ (مثل کامپاند سبز یا سیلیکون هوی‌بادی) پر شود و چین‌های فرنوم آزادانه در حاشیه جا باز کنند.',
    sections: [
      {
        id: 'cd-ct-sec-spacer',
        titleFa: 'نقش اسپیسر مومی و استاپرها در دقت قالب‌گیری نهایی',
        titleEn: 'Spacer & Tissue Stop Mechanics',
        content:
          'پنجره‌های بریده‌شده در موم اسپیسر (Tissue Stops) در چهار ناحیه (قدامی و خلفی دو طرف) با آکریل پر می‌شوند و هنگام نشاندن تری روی کست یا دهان مدل از جابه‌جایی عمودی و کج شدن تری جلوگیری می‌کنند.',
        referenceIds: ['ref-zarb-boucher-13e', 'ref-finlay-sutton'],
      },
    ],
    steps: [
      {
        id: 'cd-ct-step-1',
        order: 1,
        titleFa: 'نصب اسپیسر مومی ۱ تا ۱٫۵ میلی‌متری و ایجاد استاپرها',
        titleEn: 'Wax Spacer Adaptation & Tissue Stop Cutouts',
        explanation:
          'یک ورق موم بیس‌پلیت را نرم کرده و روی ناحیه ساپورت کست بچسبانید؛ حدود اسپیسر را ۲ میلی‌متر کوتاه‌تر از خط ترسیم‌شده تری کوتاه کنید و ۴ پنجره استاپر ۲×۴ م‌م ببرید.',
        substeps: [
          'برش پنجره رلیف بدون موم در مرکز کام بالا (اختیاری بر حسب طرح بخش) یا حفظ استاپرها روی ریج.',
          'بسته‌شدن محکم موم روی آندرکات‌های جانبی تا اکریل داخل آن‌ها گیر نکند.',
        ],
        importantNotes: ['در صورت گیر کردن اکریل در آندرکات کست بدون بلاک‌اوت، کست هنگام جداسازی خواهد شکست.'],
        qualityChecks: ['اسپیسر مومی ضخامت یکنواخت و ۴ استاپر مشخص دارد.'],
        imageIds: ['img-cd-landmarks-tray-svg'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
      {
        id: 'cd-ct-step-2',
        order: 2,
        titleFa: 'شکل‌دهی، تریم و پرداخت تری اختصاصی اکریلیک',
        titleEn: 'Acrylic Custom Tray Fabrication & Finishing',
        explanation:
          'اکریل خودسخت‌شونده را در مرحله خمیری (Dough Stage) با ضخامت ۲ میلی‌متر روی کست فرم دهید، دسته تری را در خط میانی با زاویه مناسب لب بسازید و پس از سفت‌شدن، لبه‌ها را با فرز کاربیدی گرد کنید.',
        substeps: [
          'ایجاد دسته عمودی-مایل در بالا (مشابه شیب ثنایای سانترال) و دسته عمودی با دستگیره انگشتی در پایین.',
          'تریم دقیق لبه‌ها مطابق خط ۲ م‌م کوتاه‌تر از سالکوس و باز کردن فضای فرنوم‌ها (V-Shaped Relief).',
        ],
        importantNotes: ['لبه‌های تری باید کاملاً صاف، مدور و به ضخامت ۲ تا ۲٫۵ میلی‌متر بدون لبه‌های تیز باشد.'],
        qualityChecks: ['تری بدون لقی روی کست می‌نشیند، لبه‌ها مدور است و به عمق سالکوس برخورد نمی‌کند.'],
        imageIds: ['img-cd-landmarks-tray-svg'],
        referenceIds: ['ref-zarb-boucher-13e', 'ref-finlay-sutton'],
      },
      {
        id: 'cd-ct-step-3',
        order: 3,
        titleFa: 'شبیه‌سازی بوردرمولدینگ و قالب‌گیری نهایی (Final Wash)',
        titleEn: 'Border Molding & Final Wash Impression',
        explanation:
          'پس از حذف اسپیسر مومی (در صورت عدم جایگزینی با ماده شستشو) یا ایجاد سوراخ‌های رلیف، ماده حاشیه‌سازی را در لبه‌های تری قرار دهید و سپس قالب شستشوی نهایی را با PVS سبک بگیرید.',
        substeps: [
          'بررسی یکپارچگی حاشیه مات و مدور حاصل از بوردرمولدینگ بدون اکسپوز شدن اکریل.',
          'اعمال ادهزیو تری و نشاندن قالب شستشوی نهایی با فشار متعادل بر استاپرها.',
        ],
        importantNotes: ['در پایان قالب‌گیری نهایی، هیچ بخش اکریلیک نباید از لایه سیلیکون بیرون بزند (به جز استاپرها).'],
        qualityChecks: ['ثبت دقیق تمام حاشیه وستیبولی، فرنوم‌ها و ناحیه مهر خلفی بدون پارگی یا حباب.'],
        imageIds: ['img-cd-landmarks-tray-svg'],
        referenceIds: ['ref-zarb-boucher-13e', 'ref-phillips-13e'],
      },
      {
        id: 'cd-ct-step-4',
        order: 4,
        titleFa: 'بیدینگ و باکسینگ قالب نهایی و ریختن مسترکست',
        titleEn: 'Beading, Boxing & Pouring the Master Cast',
        explanation:
          'نوار موم بیدینگ را حدود ۳ میلی‌متر پایین‌تر از لبه حاشیه‌ای قالب بچسبانید و ورق باکسینگ را دور آن بپیچید تا هنگام ریختن گچ، حاشیه عملکردی قالب (Roll) به‌طور کامل حفظ شود.',
        substeps: [
          'مهروموم کامل درز بین موم بیدینگ و باکسینگ با موم مذاب تا گچ نشت نکند.',
          'ریختن قالب با گچ Type III یا Type IV با ویبراسیون ملایم برای مسترکست متراکم.',
        ],
        importantNotes: ['موم بیدینگ را دقیقاً مماس بر لبه نگذارید؛ حدود ۳ میلی‌متر پایین‌تر باشد تا انحنای حاشیه در کست ثبت شود.'],
        qualityChecks: ['مسترکست نهایی دارای حاشیه سالکوس سالم، بیس صاف به ارتفاع ۱۳–۱۵ م‌م و بدون حباب است.'],
        imageIds: ['img-mat-gypsum-alginate-svg'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    checkpoints: [
      {
        id: 'cd-ct-cp-1',
        title: 'کنترل صافی لبه تری و آزادسازی فرنوم‌ها',
        description: 'حاشیه تری در تمام مسیر ۲ م‌م کوتاه‌تر از عمق سالکوس بوده و کاملاً گرد و صیقلی است.',
        relatedStepIds: ['cd-ct-step-2'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'cd-ct-mk-1',
        title: 'ساخت دسته حجیم در تری پایین و تداخل با فضای زبان یا لب',
        cause: 'شکل‌دادن دسته اکریلیک پهن و بیرون‌زده به سمت لبیال.',
        whyItMatters: 'در عمل مانع حرکت طبیعی لب و ایجاد مرز وستیبول قدامی می‌شود.',
        prevention: 'دسته را هم‌راستای با قوس دندان‌های ثنایا، باریک و به ارتفاع حدود ۱۰–۱۲ م‌م بسازید.',
        relatedStepIds: ['cd-ct-step-2'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'cd-ct-ev-1',
        title: 'انطباق تری اختصاصی و حفظ کامل رول حاشیه‌ای در مسترکست',
        acceptanceThreshold: 'تری دارای ضخامت یکنواخت ۲ م‌م، ۴ استاپر و مسترکست دارای لبه سالکوس کامل و غیرشکسته.',
        rejectionCriteria: 'بریدگی حاشیه مسترکست یا شکستگی کست به علت عدم بلاک‌اوت.',
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    deliverables: [
      {
        id: 'cd-ct-del-1',
        title: 'دو تری اختصاصی پرداخت‌شده (بالا و پایین) و یک جفت مسترکست باکس‌شده',
        description: 'تحویل تری‌ها پیش از قالب‌گیری برای تایید لبه و سپس تحویل مسترکست نهایی.',
        requiredCount: 1,
        criteria: ['پرداخت صاف لبه‌ها', 'ثبت کامل لندمارک‌ها در مسترکست بدون تخلخل'],
        isMandatory: true,
        relatedStepIds: ['cd-ct-step-2', 'cd-ct-step-4'],
      },
    ],
    keywords: ['تری اختصاصی', 'اسپیسر', 'باکسینگ', 'مسترکست', 'Custom Tray', 'Border Molding'],
    images: ['img-cand-036-cd-custom-tray', 'img-cd-landmarks-tray-svg', 'img-mat-gypsum-alginate-svg'],
    referenceIds: ['ref-zarb-boucher-13e', 'ref-finlay-sutton', 'ref-phillips-13e'],
    relatedTaskIds: ['cd-anatomy-primary-cast', 'cd-record-base-occlusion-rim', 'mat-elastomer-waxes-acrylic'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  {
    id: 'cd-record-base-occlusion-rim',
    slug: 'complete-denture-record-base-and-occlusion-rims',
    categoryId: 'cat-complete-denture',
    titleFa: 'ساخت رکورد بیس، ریم‌های مومی اکلوزال و مانت کست روی آرتیکولاتور',
    titleEn: 'Record Base, Occlusion Rims Fabrication & Semi-Adjustable Articulator Mounting',
    shortDescription:
      'آماده‌سازی بیس ثبت مستحکم (Record Base) با تطابق دقیق روی مسترکست، فرم‌دهی ریم‌های مومی با ابعاد استاندارد قدامی و خلفی، تنظیم پلن اکلوزال و مانت کردن روی آرتیکولاتور.',
    fullIntroduction:
      'رکورد بیس و اکلوژن ریم (بایت ریم) پایه سه‌بعدی انتقال روابط فکی (ارتفاع عمودی VDO و رابطه مرکزی CR) به آرتیکولاتور و راهنمای خط لبخند، میدلاین و موقعیت دندان‌ها است. بی‌دقتی در استحکام بیس یا زاویه قدامی بایت ریم، چیدمان دندان‌ها را مختل می‌کند.',
    educationalRelevance:
      'یادگیری ابعاد میلی‌متری استاندارد بایت ریم بالا و پایین و روش پایدار مانت کردن کست‌ها با گچ پلاستر بر روی پلاک آرتیکولاتور، پیش‌شرط چیدمان صحیح دندان‌های مصنوعی است.',
    difficulty: 'intermediate',
    estimatedDuration: '۱۱۰ دقیقه',
    modelRequirement: 'مسترکست‌های ماگزیلا و مندیبل، آرتیکولاتور نیمه‌تنظیم‌شونده و پلاک مانت',
    toothSpecification: 'قوس‌های بی‌دندان مسترکست',
    learningObjectives: [
      'بلاک‌اوت آندرکات‌های مسترکست با موم و ساخت بیس ثبت محکم، غیرمتحرک و با لبه‌های پرکننده عمق سالکوس',
      'ساخت اکلوژن ریم بالا (ارتفاع قدامی ~۲۲ م‌م از سالکوس، خلفی ~۱۸ م‌م و شیب لبیال خفیف بیرون‌زده برای حمایت لب)',
      'ساخت اکلوژن ریم پایین (ارتفاع قدامی ~۱۸ م‌م و خلفی هم‌سطح دو‌سوم ارتفاع رترومولار پد)',
      'مانت کردن دقیق مسترکست‌ها روی آرتیکولاتور در وضعیت استاندارد با گچ پلاستر Type II',
    ],
    prerequisites: ['تایید مسترکست‌های نهایی'],
    requiredInstruments: [
      'اسپاتول موم #7 و #31، صفحه داغ فرم‌دهنده بایت ریم (Rim Former / Fox Plane)',
      'آرتیکولاتور نیمه‌تنظیم‌شونده، خط‌کش میلی‌متری و کاردک گچ',
    ],
    requiredMaterials: [
      'رزین اکریلیک بیس یا شلاک پایه، موم بیس‌پلیت و میله موم بایت ریم',
      'گچ پلاستر Type II برای مانتینگ',
    ],
    instrumentIds: ['inst-lab-spatula-knives', 'inst-articulator-facebow', 'inst-provisional-trimming'],
    materialIds: ['mat-acrylic-self-heat', 'mat-baseplate-modeling-wax', 'mat-dental-gypsum'],
    preparation: [
      'ایجاد شیارهای ایندکس V-شکل (Mounting Indices) روی قاعده مسترکست‌ها برای چسبیدن به گچ مانتینگ.',
      'بلاک‌اوت آندرکات‌های ظریف مسترکست با موم بدون پوشاندن عمق سالکوس یا کرست ریج.',
    ],
    conceptualOverview:
      'بایت ریم بالا در قدام حدود ۸–۱۰ میلی‌متر جلوتر از مرکز پاپیلای اینسایزیو قرار می‌گیرد تا حمایت لب بالا بازسازی شود، اما در خلف دقیقاً روی مرکز کرست ریج با پهنای ۸–۱۰ میلی‌متر قرار می‌گیرد.',
    sections: [
      {
        id: 'cd-rb-sec-dims',
        titleFa: 'ابعاد مرجع استاندارد اکلوژن ریم ماگزیلا و مندیبل',
        titleEn: 'Standard Dimensions of Maxillary & Mandibular Occlusion Rims',
        content:
          'در فک بالا ارتفاع قدامی حدود ۲۲ میلی‌متر از عمق سالکوس لبیال (در کنار فرنوم) و در خلف به سمت شیار هامولار حدود ۱۸ م‌م است. در فک پایین ارتفاع قدامی حدود ۱۸ م‌م و در خلف هم‌سطح حدود دوسوم ارتفاع رترومولار پد تنظیم می‌شود.',
        referenceIds: ['ref-zarb-boucher-13e', 'ref-finlay-sutton'],
      },
    ],
    steps: [
      {
        id: 'cd-rb-step-1',
        order: 1,
        titleFa: 'ساخت رکورد بیس محکم و کاملاً منطبق با مسترکست',
        titleEn: 'Rigid Record Base Fabrication & Stability Check',
        explanation:
          'پس از بلاک‌اوت ملایم آندرکات‌ها و اعمال جداکننده، رکورد بیس اکریلیک را با ضخامت ۱٫۵–۲ میلی‌متر بسازید و حاشیه‌ها را کامل داخل رول سالکوس پر و صاف کنید.',
        substeps: [
          'بررسی ثبات رکورد بیس با فشار انگشت بر ریج چپ، راست و قدام؛ نباید هیچ الاکلنگ (Rocking) وجود داشته باشد.',
          'تریم و پالیش لبه‌ها تا کست را نخراشد.',
        ],
        importantNotes: ['رکورد بیسی که لقی دارد ثبت روابط فکی و چیدمان دندان‌ها را از اساس باطل می‌کند.'],
        qualityChecks: ['بیس با لمس ثابت است، تمام سالکوس را پر کرده و به راحتی خارج و جا می‌رود.'],
        imageIds: ['img-cd-landmarks-tray-svg'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
      {
        id: 'cd-rb-step-2',
        order: 2,
        titleFa: 'قراردادن ریم مومی روی کرست ریج با ابعاد استاندارد',
        titleEn: 'Attaching & Shaping Maxillary & Mandibular Wax Rims',
        explanation:
          'موم بایت ریم را گرم کرده و به رکورد بیس جوش دهید؛ سطح اکلوزال را با صفحه صاف گرم (Rim Former) کاملاً هموار سازید و پهنای قدامی ۴–۶ م‌م و خلفی ۸–۱۰ م‌م ایجاد کنید.',
        substeps: [
          'ایجاد شیب خفیف لبیال حدود ۱۰–۱۵ درجه در قدام ماگزیلا برای حمایت لب.',
          'تنظیم انتهای خلفی ریم حدود ۵–۱۰ میلی‌متر کوتاه‌تر از توبروزیتی و ختم ریم پایین پیش از صعود رترومولار پد با شیب ۴۵ درجه به عقب.',
        ],
        importantNotes: ['ریم خلفی نباید به توبروزیتی و رترومولار پد برخورد کند تا فضای کار چیدمان خلفی آزاد باشد.'],
        qualityChecks: ['سطح اکلوزال ریم صاف، متقارن، با پهنا و ارتفاع میلی‌متری استاندارد است.'],
        imageIds: ['img-p4-cd-master-cast-base-wax', 'img-p4-cd-record-base-rim-dimensions'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
      {
        id: 'cd-rb-step-3',
        order: 3,
        titleFa: 'ثبت رابطه شبیه‌سازی‌شده دو ریم و ایجاد شیارهای قفل‌کننده (V-Notches)',
        titleEn: 'Simulating Jaw Relation Record & Keying the Rims',
        explanation:
          'دو ریم را در فضای بین‌فکی هم‌تماس کنید به‌گونه‌ای که خط میانی منطبق، پلن اکلوزال موازی و تماس دوطرفه یکنواخت باشد و سپس دو شیار قفل‌کننده V-شکل در ناحیه پرمولر-مولر ببُرید.',
        substeps: [
          'بررسی موازی بودن پلن اکلوزال با صفحه افق و ارتفاع میانی حدود ۴۰ میلی‌متر مجموع قدامی.',
          'بستن موقت دو ریم به هم با گیره یا موم ثبت برای مانتینگ.',
        ],
        importantNotes: ['پیش از مانتینگ، میله انسیزال آرتیکولاتور باید دقیقاً روی عدد صفر قفل شود.'],
        qualityChecks: ['تماس همزمان قدام و خلف بین دو ریم و قفل‌شدن دقیق شیارهای راهنما.'],
        imageIds: ['img-cd-wax-try-in', 'img-p4-cd-record-base-rim-dimensions'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
      {
        id: 'cd-rb-step-4',
        order: 4,
        titleFa: 'مانت کردن مسترکست‌ها روی آرتیکولاتور نیمه‌تنظیم‌شونده',
        titleEn: 'Mounting Master Casts onto Semi-Adjustable Articulator',
        explanation:
          'ابتدا کست بالا را بر پایه راهنمای فاکس/جدول مانتینگ با گچ پلاستر سفید متصل کنید و پس از سخت‌شدن، آرتیکولاتور را برعکس کرده و کست پایین را در رابطه قفل‌شده مانت نمایید.',
        substeps: [
          'تمیز کردن گچ مانتینگ به‌صورت صاف و مقعر تا رینگ‌های مانت قابل مشاهده و تمیز باشند.',
          'اطمینان از تماس کامل میله انسیزال با صفحه راهنمای آن پس از سفت‌شدن گچ.',
        ],
        importantNotes: ['انقباض یا جابه‌جایی در گچ مانتینگ باعث خطای ارتفاع عمودی می‌شود؛ از گچ پلاستر کم‌انبساط استفاده کنید و در حین ست تکان ندهید.'],
        qualityChecks: ['میله انسیزال روی صفر قرار دارد و کست‌ها تمیز، متمرکز و محکم مانت شده‌اند.'],
        imageIds: ['img-mat-gypsum-alginate-svg'],
        referenceIds: ['ref-zarb-boucher-13e', 'ref-phillips-13e'],
      },
    ],
    checkpoints: [
      {
        id: 'cd-rb-cp-1',
        title: 'سنجش ارتفاع‌های میلی‌متری ریم بالا و پایین و صافی مانت',
        description: 'ارتفاع قدامی/خلفی ریم‌ها و ثبات رکورد بیس با خط‌کش میلی‌متری تایید شده است.',
        relatedStepIds: ['cd-rb-step-2', 'cd-rb-step-4'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'cd-rb-mk-1',
        title: 'قرار دادن بایت ریم بیرون از کرست ریج در نواحی خلفی',
        cause: 'ساخت قوس مومی خیلی پهن به سمت گونه در مولرها.',
        whyItMatters: 'موجب تداخل دندان‌ها با گونه و اهرم شدن واژگون‌کننده پروتز در جویدن می‌شود.',
        prevention: 'خط کرست ریج را پیش از نصب موم روی کست تا لبه بیس ادامه دهید و ریم خلفی را دقیقاً روی آن بسازید.',
        relatedStepIds: ['cd-rb-step-2'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'cd-rb-ev-1',
        title: 'استحکام رکورد بیس، ابعاد استاندارد ریم و صحت مانتینگ آرتیکولاتور',
        acceptanceThreshold: 'بیس بدون لقی، ابعاد بایت ریم مطابق معیار ۲۲/۱۸ م‌م و مانت تمیز با پین انسیزال صفر.',
        rejectionCriteria: 'فاصله گرفتن پین انسیزال از جدول راهنما یا شکستن/لقی رکورد بیس.',
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    deliverables: [
      {
        id: 'cd-rb-del-1',
        title: 'مسترکست‌های مانت‌شده روی آرتیکولاتور همراه با رکورد بیس و اکلوژن ریم کامل',
        description: 'تحویل مجموعه مانت‌شده جهت بررسی خط میانی، پلن اکلوزال و آغاز چیدمان دندان‌ها.',
        requiredCount: 1,
        criteria: ['ابعاد دقیق ریم', 'مانت تمیز و بدون لقی', 'میله انسیزال در تماس کامل'],
        isMandatory: true,
        relatedStepIds: ['cd-rb-step-4'],
      },
    ],
    keywords: ['رکورد بیس', 'بایت ریم', 'آرتیکولاتور', 'Record Base', 'Occlusion Rim'],
    images: ['img-cand-037-cd-occlusion-rim', 'img-p4-cd-master-cast-base-wax', 'img-cd-wax-try-in', 'img-p4-cd-record-base-rim-dimensions'],
    referenceIds: ['ref-zarb-boucher-13e', 'ref-finlay-sutton', 'ref-phillips-13e'],
    relatedTaskIds: ['cd-custom-tray-final-cast', 'cd-tooth-setup-processing', 'mat-elastomer-waxes-acrylic'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  {
    id: 'cd-tooth-setup-processing',
    slug: 'complete-denture-tooth-arrangement-waxing-and-occlusion',
    categoryId: 'cat-complete-denture',
    titleFa: 'چیدمان دندان‌های قدامی و خلفی، اکلوژن متعادل، فستونینگ و اصول پخت',
    titleEn: 'Artificial Tooth Arrangement, Balanced Occlusion, Wax Festooning & Processing Principles',
    shortDescription:
      'اصول گام‌به‌گام چیدمان دندان‌های قدامی بالا و پایین با اورجت و اوربایت مناسب، چیدمان دندان‌های خلفی بر روی خط کرست، تنظیم اکلوژن متعادل دوطرفه (Balanced Occlusion) و فستونینگ لثه مومی.',
    fullIntroduction:
      'چیدمان دندان‌های پروتز کامل ترکیبی از زیبایی چهره (قدامی‌ها) و بیومکانیک ثبات دوطرفه (خلفی‌ها) است. هر دندان جایگزین بر پایه شاخص‌های بیومتریک، شیب محوری استاندارد و هماهنگی با قوس جبرانی (Curve of Spee & Wilson) بر بیس مومی مستقر می‌شود تا هنگام بستن و حرکات طرفی روی آرتیکولاتور، پروتز دچار واژگونی نشود.',
    educationalRelevance:
      'نحوه قرارگیری سانترال، لترال و کانین بالا نسبت به صفحه شیشه‌ای، هم‌راستایی مولرهای پایین بر روی خط کرست و پاکسازی موم از طوق دندان‌ها (Festooning) شاخص ارزیابی کلینیکی و امتحانی پروتز کامل است.',
    difficulty: 'advanced',
    estimatedDuration: '۱۸۰ دقیقه',
    modelRequirement: 'مسترکست‌های مانت‌شده با بایت ریم، ست دندان مصنوعی آکریلیک ۲۸تایی (بالا و پایین)',
    toothSpecification: 'قوس کامل ۲۸ دندان مصنوعی (سانترال تا مولر دوم در هر چهار ربع)',
    learningObjectives: [
      'چیدمان ۶ دندان قدامی بالا با رعایت تقارن خط میانی، تماس لبه انسیزال با پلن، شیب مزیودیستال و بالا بودن لترال حدود ۰٫۵ تا ۱ م‌م',
      'چیدمان دندان‌های قدامی پایین با اورجت و اوربایت ۱ تا ۲ میلی‌متری بدون تماس در اکلوژن مرکزی',
      'چیدمان دندان‌های خلفی هم‌راستای خط پاوند (Pound Line) و ایجاد رابطه کلاس I بین کاسپ‌های پالاتال بالا و فوسای مرکزی پایین',
      'ارزیابی اکلوژن متعادل در حرکات طرفی/قدامی روی آرتیکولاتور و فرم‌دهی آناتومیک لثه (Festooning) آماده برای پخت (Flasking)',
    ],
    prerequisites: ['تایید مانتینگ آرتیکولاتور و ابعاد ریم اکلوزال'],
    requiredInstruments: [
      'اسپاتول موم #7 و #31، کارور لکرون یا هولن‌بک برای فستونینگ، چراغ بنزن/الکل و صفحه شیشه‌ای راهنما',
      'کاغذ آرتیکولیشن دوطرفه آبی/قرمز و فرز کاربیدی ریز برای تعدیل اکلوزال انتخابی',
    ],
    requiredMaterials: [
      'ست کامل دندان مصنوعی آکریلیک، موم بیس‌پلیت صورتی و حلال/پولیش موم آزمایشگاهی',
    ],
    instrumentIds: ['inst-lab-spatula-knives', 'inst-articulator-facebow', 'inst-wax-carving-kit'],
    materialIds: ['mat-baseplate-modeling-wax', 'mat-acrylic-self-heat'],
    preparation: [
      'رسم خط میدلاین، خط کانین و خط کرست ریج مندیبل روی پایه کست تا پس از برداشتن موم گم نشوند.',
      'چیدن ربع به ربع و نگه‌داشتن طرف مقابل بایت ریم به‌عنوان راهنمای ارتفاع پلن اکلوزال.',
    ],
    conceptualOverview:
      'قانون کلیدی در دندان‌های قدامی «عدم تماس قدامی در اکلوژن مرکزی» (اورجت حدود ۲ م‌م و اوربایت ۱–۲ م‌م) است تا نیروی جویدن روی خلفی‌ها توزیع شود و استخوان قدامی تحلیل نرود؛ در عین حال در حرکت پرترزیو تماس هم‌زمان قدامی و خلفی متعادل ایجاد می‌شود.',
    sections: [
      {
        id: 'cd-set-sec-occlusion',
        titleFa: 'اصول تماس‌های کاسپ پالاتال و اکلوژن متعادل دوطرفه',
        titleEn: 'Lingualized / Bilateral Balanced Occlusion Principles',
        content:
          'در پروتز کامل کلاسیک، کاسپ‌های پالاتال (کارکردی) بالا در فوسای مرکزی و ریم‌های مارجینال خلفی پایین قرار می‌گیرند. در حرکت طرفی روی آرتیکولاتور، باید هم در سمت کار (Working Side) و هم در سمت تعادل (Balancing Side) تماس‌های همزمان برقرار باشد.',
        referenceIds: ['ref-zarb-boucher-13e', 'ref-finlay-sutton'],
      },
    ],
    steps: [
      {
        id: 'cd-set-step-1',
        order: 1,
        titleFa: 'چیدمان دندان‌های قدامی بالا و پایین',
        titleEn: 'Anterior Tooth Arrangement (Maxillary & Mandibular)',
        explanation:
          'ابتدا سانترال بالا را مماس بر پلن و میدلاین قرار دهید، لترال را ۰٫۵ تا ۱ میلی‌متر بالاتر و با شیب سرویکال به پالاتال بچینید و سپس کانین و ۶ دندان قدامی پایین را با اورجت و اوربایت ۱–۲ م‌م مستقر کنید.',
        substeps: [
          'انطباق سطح لبیال سانترال بالا با قوس ریم مومی (۸–۱۰ م‌م جلوتر از پاپیلای اینسایزیو).',
          'نگهداری گردن دندان‌های قدامی پایین با شیب جزئی رو به لبیال و بدون تماس با پالاتال بالا در اکلوژن مرکزی.',
        ],
        importantNotes: ['اگر دندان‌های قدامی پایین به پالاتال بالا برخورد کنند، هر بار بسته شدن فک باعث جدا شدن پروتز بالا می‌شود.'],
        qualityChecks: ['تقارن دو طرف میدلاین، خط لبخند زیبا و فضای آزاد ۱–۲ م‌م بین قدامی‌ها در CR.'],
        imageIds: ['img-cd-wax-try-in'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
      {
        id: 'cd-set-step-2',
        order: 2,
        titleFa: 'چیدمان دندان‌های خلفی بالا و پایین بر مبنای خط کرست',
        titleEn: 'Posterior Tooth Setup & Compensating Curves',
        explanation:
          'ابتدا پرمولرها و مولرهای بالا و پایین را روی خط مرکزی کرست ریج مندیبل (بین لبه لینگوال رترومولار پد و سطح مزیال کانین) بچینید و حداکثر درهم‌رفتگی کاسپ‌ها را برقرار سازید.',
        substeps: [
          'برقراری کلید اکلوژن انگل: کاسپ مزیوباکال مولر اول بالا در شیار مزیوباکال مولر اول پایین.',
          'ایجاد اورجت باکالی خفیف در بالا (حدود ۱–۲ م‌م) جهت پیشگیری از گازگرفتگی گونه و ایجاد منحنی Spee ملایم.',
        ],
        importantNotes: ['در صورت کمبود جا در دیستال مندیبل، حذف پرمولر اول بهتر از قرار دادن مولر دوم روی شیب صعودی راموس است.'],
        qualityChecks: ['تمام کاسپ‌های پالاتال بالا در فوساهای مقابل نشسته و میله انسیزال همچنان روی صفر قرار دارد.'],
        imageIds: ['img-cd-wax-try-in'],
        referenceIds: ['ref-zarb-boucher-13e', 'ref-finlay-sutton'],
      },
      {
        id: 'cd-set-step-3',
        order: 3,
        titleFa: 'ارزیابی حرکات طرفی/قدامی روی آرتیکولاتور و فستونینگ لثه مومی',
        titleEn: 'Balanced Occlusion Verification & Wax Festooning',
        explanation:
          'آرتیکولاتور را به چپ، راست و جلو حرکت دهید تا تماس‌های تعادلی را با کاغذ آرتیکولیشن بررسی کنید؛ سپس موم لثه را حول گردن تمام دندان‌ها با کانتور برجستگی ریشه (Root Prominence) و پاپیلای بین‌دندانی شکل دهید.',
        substeps: [
          'حکاکی لثه مومی به صورت تمیز تا هیچ خرده‌مومی روی سطح مینایی یا شیارهای اکلوژن دندان‌ها نماند.',
          'ملایم‌کردن سطح موم (Flaming/Polishing) بدون ذوب‌کردن طوق دندان‌ها و حفظ ضخامت ۲–۲٫۵ م‌م کام.',
        ],
        importantNotes: ['لبه موم اطراف طوق دندان باید شبیه لثه سالم با زاویه تیز با سطح دندان تمام شود، نه به‌صورت پله کلفت.'],
        qualityChecks: ['چیدمان آماده امتحان مومی (Wax Try-In) کاملاً تمیز، براق، متقارن و در اکلوژن متعادل است.'],
        imageIds: ['img-cd-wax-try-in'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
      {
        id: 'cd-set-step-4',
        order: 4,
        titleFa: 'آماده‌سازی مفل‌گذاری (Flasking)، موم‌زدایی و اصول پرداخت پروتز پخته‌شده',
        titleEn: 'Flasking, Dewaxing, Acrylic Packing & Selective Grinding Overview',
        explanation:
          'مهروموم کامل حاشیه موم به کست را تایید کنید و توالی مراحل لابراتواری پخت (مفل‌گذاری سه‌مرحله‌ای، شستشوی موم با آب جوش، پکینگ اکریل پخت‌گرمایی و بازسازی اکلوژن روی آرتیکولاتور پس از پخت) را مرور و ثبت کنید.',
        substeps: [
          'رعایت زمان خنک‌شدن آهسته مفل پس از پخت برای جلوگیری از تاب‌برداشتن (Warpage) بیس اکریلیک.',
          'بازگرداندن کست‌ها به آرتیکولاتور (Laboratory Remount) جهت تعدیل تغییرات انقباض پلیمریزاسیون پیش از تحویل.',
        ],
        importantNotes: ['هرگز بدون Remount و بررسی میله انسیزال، پروتز پخته‌شده را از کست جدا نکنید.'],
        qualityChecks: ['تمامی مراحل لابراتواری تا پخت و تطبیق مجدد اکلوژن در چک‌لیست تایید شده‌اند.'],
        imageIds: ['img-cd-wax-try-in'],
        referenceIds: ['ref-zarb-boucher-13e', 'ref-phillips-13e'],
      },
    ],
    checkpoints: [
      {
        id: 'cd-set-cp-1',
        title: 'حفظ ارتفاع میله انسیزال روی صفر پس از اتمام چیدمان ۲۸ دندان',
        description: 'با چیدمان دندان‌ها هیچ تماس پیش‌رسی که پین انسیزال را بالا ببرد وجود ندارد.',
        relatedStepIds: ['cd-set-step-2', 'cd-set-step-3'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'cd-set-mk-1',
        title: 'تغییر ارتفاع عمودی به علت سابیدن نکردن بایت یا تماس زودرس خلفی',
        cause: 'جاگیری بلندتر از حد یکی از مولرهای دوم و باز شدن پین انسیزال.',
        whyItMatters: 'موجب بروز خطای اکلوژن باز قدامی و دردناک‌شدن ریج در فانتوم/بیمار می‌شود.',
        prevention: 'پس از افزودن هر جفت دندان خلفی، قفل‌بودن پین انسیزال روی صفحه راهنما را کنترل کنید.',
        relatedStepIds: ['cd-set-step-2'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'cd-set-ev-1',
        title: 'کیفیت امتحان مومی (Wax Try-In) و اکلوژن متعادل',
        acceptanceThreshold: 'میدلاین منطبق، تماس دوطرفه کاسپ-فوسا در خلف، فستونینگ تمیز و تماس تعادلی در حرکات طرفی.',
        rejectionCriteria: 'باقیماندن موم روی دندان‌ها، لقی دندان روی بیس یا بالا رفتن پین انسیزال.',
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    deliverables: [
      {
        id: 'cd-set-del-1',
        title: 'پروتز کامل بالا و پایین در مرحله امتحان مومی فستونینگ‌شده روی آرتیکولاتور',
        description: 'ارائه مجموعه چیده‌شده و پرداخت‌شده برای نمره‌دهی مرحله Try-In و تایید ورود به مفل‌گذاری.',
        requiredCount: 1,
        criteria: ['چیدمان کامل ۲۸ دندان', 'اکلوژن بدون خطای قدامی', 'فستونینگ آناتومیک تمیز'],
        isMandatory: true,
        relatedStepIds: ['cd-set-step-3'],
      },
    ],
    keywords: ['چیدمان دندان', 'فستونینگ', 'اکلوژن متعادل', 'Tooth Setup', 'Festooning', 'Try-In'],
    images: ['img-cand-038-denture-setup', 'img-cd-wax-try-in'],
    referenceIds: ['ref-zarb-boucher-13e', 'ref-finlay-sutton', 'ref-phillips-13e'],
    relatedTaskIds: ['cd-record-base-occlusion-rim', 'anat-molar-morphology-waxup'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
];
