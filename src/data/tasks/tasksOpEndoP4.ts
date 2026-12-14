import type { PracticalTask } from '@/src/types/content';

/**
 * Phase 4 Expansion — Practical phantom exercises:
 * - 01. Operative Dentistry (ترمیمی): 5 new exercises (total 10 in category)
 * - 02. Endodontics (اندودانتیکس): 4 new exercises (total 8 in category)
 */
export const TASKS_OP_ENDO_P4: PracticalTask[] = [
  // =========================================================================
  // 01. OPERATIVE DENTISTRY (+5)
  // =========================================================================
  {
    id: 'op-bur-identification-control',
    slug: 'operative-bur-identification-iso-coding-and-handpiece-control',
    categoryId: 'cat-operative',
    titleFa: 'شناسایی فرزهای کاربیدی و الماسی، کدگذاری ISO و تمرین کنترل هندپیس روی بلوک',
    titleEn: 'Carbide & Diamond Bur Identification, ISO Coding, and Handpiece Control',
    shortDescription:
      'تشخیص دقیق شماره‌گذاری کلاسیک و کدگذاری ISO فرزها (شکل، سایز سر، دانه الماس و جنس ساقه) و اجرای الگوهای برش کنترل‌شده با تکیه‌گاه انگشتی روی بلوک آکریلی/دندان رزینی.',
    fullIntroduction:
      'پیش از ورود به تراش حفره‌های کلاس I و II، دانشجو باید رفتار مکانیکی هر فرز (کاربیدی یا الماسی، توربینی یا آنگلی) را بشناسد و بتواند عمق، مسیر و شیب دیواره‌ها را تحت کنترل لمسی دقیق هدایت کند.',
    educationalRelevance:
      'بخش عمده خطاهای اولیه مانند شیب‌دار شدن دیواره مزیال یا پله‌شدن کف پالپال، ناشی از انتخاب نادرست سایز فرز یا نبود کنترل سرعت پدال و تکیه‌گاه انگشتی است.',
    difficulty: 'introductory',
    estimatedDuration: '۷۵ دقیقه',
    modelRequirement: 'بلوک تمرین رزینی یا تایپودونت تمرینی با دندان‌های قابل تعویض، هندپیس توربین و آنگل کم‌سرعت',
    toothSpecification: 'بلوک تمرینی و دندان‌های مولر رزینی تمرینی',
    learningObjectives: [
      'تفکیک فرزهای کاربیدی (#245، #330، #56، #1/2-2-4 راند) از فرزهای الماسی بر اساس کد رنگ نوار و هندسه سر',
      'خواندن سیستم شماره‌گذاری کلاسیک و کدگذاری ۱۵ رقمی استاندارد ISO برای فرزها',
      'اجرای شیارهای خطی و منحنی به عمق ثابت ۱٫۵ میلی‌متر با حفظ عمودبودن محور فرز روی بلوک',
      'تنظیم فشار پاشش آب خنک‌کننده و کنترل لمسی پدال در حالت‌های متناوب (Brush Stroke)',
    ],
    prerequisites: ['op-instruments-isolation'],
    requiredInstruments: [
      'ست فرزهای کاربیدی و الماسی (#330، #245، راند کاربیدی کم‌سرعت و فیشور الماسی)',
      'هندپیس توربین و آنگل کم‌سرعت، پروب درجه‌بندی‌شده میلی‌متری، آینه و پنس',
    ],
    requiredMaterials: ['بلوک تمرینی رزینی یا دندان‌های تایپودونت تمرینی و عینک محافظ'],
    instrumentIds: ['inst-high-low-handpiece', 'inst-dental-mirror', 'inst-explorer'],
    materialIds: ['mat-typodont-resin-teeth'],
    preparation: [
      'کنترل چفت‌شدن کامل فرز در چاک توربین پیش از روشن کردن پدال.',
      'تنظیم سر فانتوم و انتخاب تکیه‌گاه انگشتی مطمئن روی دندان‌های مجاور یا دیواره بلوک.',
    ],
    sections: [
      {
        id: 'op-bur-sec-1',
        titleFa: 'منطق هندسه فرزهای رایج در ترمیمی',
        titleEn: 'Common Operative Bur Geometry',
        content:
          'فرزهای گلابی‌شکل (#330 و #245) به طور ذاتی همگرایی اکلوزالی دیواره‌ها و گردشدگی زوایای داخلی حفره آمالگام را ایجاد می‌کنند. طول سر فعال #330 حدود ۱٫۵ میلی‌متر و #245 حدود ۳ میلی‌متر است که مستقیماً به عنوان خط‌کش عمق تراش به کار می‌رود.',
        referenceIds: ['ref-sturdevant-7e'],
      },
    ],
    steps: [
      {
        id: 'op-bur-step-1',
        order: 1,
        titleFa: 'تفکیک، دسته‌بندی و سنجش طول سر فرزها با پروب میلی‌متری',
        titleEn: 'Bur Sorting and Tip Length Calibration',
        explanation:
          'تمام فرزهای جعبه را بر اساس نوع شفت (FG توربینی، RA آنگلی، HP لابراتواری)، جنس سر (کاربید تنگستن در برابر ذرات الماس با کد رنگ زرد/قرمز/آبی/سبز) و طول قسمت برنده تفکیک کنید و طول بخش فعال #330 و #245 را با پروب اندازه بگیرید.',
        substeps: [
          'ثبت کد رنگ نوار الماسی روی برگه آزمایشگاه (مشکی/سبز درشت تا زرد بسیار نرم).',
          'بررسی تاب‌نداشتن شفت فرز با چرخش کوتاه در هوا پیش از تماس با بلوک.',
        ],
        importantNotes: ['هرگز فرز الماسی کند یا شفت خمیده را روی توربین نگذارید؛ لرزش به بلبرینگ کارتریج آسیب می‌زند.'],
        qualityChecks: ['شناسایی ۱۰۰٪ صحیح ۸ فرز شاخص کیت در جدول تطبیق آزمایشگاهی.'],
        imageIds: ['img-p4-inst-rotary-drills-overview', 'img-p4-inst-diamond-burs-set'],
        referenceIds: ['ref-sturdevant-7e'],
      },
      {
        id: 'op-bur-step-2',
        order: 2,
        titleFa: 'تراش خطوط مستقیم و متقاطع با عمق ثابت روی بلوک تمرینی',
        titleEn: 'Linear and Crossed Depth-Controlled Cuts on Practice Block',
        explanation:
          'با فرز #330 و #56، سه شیار موازی و دو شیار متقاطع به عمق دقیق ۱٫۵ میلی‌متر با ضربات سبک و منقطع (Feather-touch) روی بلوک ترسیم کنید در حالی که انگشت حلقه به عنوان تکیه‌گاه ثابت است.',
        substeps: [
          'کنترل عمق برش هر ۲ سانتی‌متر با پروب میلی‌متری مدرج.',
          'حفظ موازی‌بودن محور طولی فرز نسبت به سطح بلوک برای جلوگیری از آندرکات ناخواسته.',
        ],
        importantNotes: ['حرکت مداوم و فشار سبک با خنک‌کاری آب از ذوب‌شدن رزین و گرفتگی شیارهای فرز جلوگیری می‌کند.'],
        qualityChecks: ['عمق در طول کل شیار در بازه ۱٫۴ تا ۱٫۶ میلی‌متر و کف صاف باشد.'],
        imageIds: ['img-p4-inst-rotary-drills-overview'],
        referenceIds: ['ref-sturdevant-7e', 'ref-modern-dental-14e'],
      },
      {
        id: 'op-bur-step-3',
        order: 3,
        titleFa: 'تراش اشکال هندسی و کار با آنگل کم‌سرعت روی بلوک',
        titleEn: 'Geometric Pattern Cutting & Slow-Speed Angle Control',
        explanation:
          'یک مربع ۵×۵ میلی‌متری و یک دایره با حاشیه منظم تراشیده و سپس با فرز راند #2 و #4 روی آنگل کم‌سرعت، کف شیار را به‌صورت یکنواخت بدون سوراخ‌کردن دیواره هموار کنید.',
        substeps: [
          'تغییر گشتاور و کنترل پدال در سرعت پایین بدون پرش فرز.',
          'تمیزکردن فرزها و قراردادن منظم در پایه استند فرز.',
        ],
        importantNotes: ['در سرعت پایین، خطر پرش فرز روی لبه تیز زیاد است؛ همیشه تکیه‌گاه دوگانه داشته باشید.'],
        qualityChecks: ['دیواره‌های الگوی هندسی صاف، بدون لب‌پریدگی و زوایای داخلی یکنواخت است.'],
        imageIds: ['img-p4-inst-diamond-burs-set'],
        referenceIds: ['ref-sturdevant-7e'],
      },
    ],
    clinicalLabNotes: [
      'هنگام کار با فرزهای کاربیدی جدید روی تایپودونت، کوچک‌ترین فشار اضافی باعث پیشروی ناگهانی و افزایش بیش از حد عمق حفره می‌شود.',
    ],
    checkpoints: [
      {
        id: 'op-bur-cp-1',
        title: 'کنترل عمق یکنواخت ۱٫۵ میلی‌متری در شیارهای بلوک',
        description: 'سنجش با پروب ویلیامز در سه نقطه هر شیار نشان‌دهنده خطای کمتر از ۰٫۲ میلی‌متر است.',
        relatedStepIds: ['op-bur-step-2', 'op-bur-step-3'],
        referenceIds: ['ref-sturdevant-7e'],
      },
    ],
    commonMistakes: [
      {
        id: 'op-bur-mk-1',
        title: 'استفاده از فرز با فشار زیاد و بدون پاشش آب',
        cause: 'تلاش برای تسریع برش یا دید مستقیم بدون عینک/آینه.',
        whyItMatters: 'موجب ذوب‌شدن رزین تایپودونت و مسدودشدن شیارهای فرز می‌شود.',
        prevention: 'همیشه از حرکات قلم‌مویی منقطع همراه با اسپری آب کافی استفاده کنید.',
        relatedStepIds: ['op-bur-step-2'],
        referenceIds: ['ref-sturdevant-7e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'op-bur-ev-1',
        title: 'دقت ابعادی و یکنواختی شیارهای بلوک تمرینی',
        acceptanceThreshold: 'عرض یکنواخت منطبق با قطر فرز، عمق ۱٫۵ ± ۰٫۲ م‌م و دیواره‌های بدون پله.',
        rejectionCriteria: 'کف موج‌دار، سوراخ‌شدن بلوک یا ناتوانی در نام‌گذاری کد رنگ الماس و شماره‌های کلاسیک.',
        referenceIds: ['ref-sturdevant-7e'],
      },
    ],
    deliverables: [
      {
        id: 'op-bur-del-1',
        title: 'بلوک تمرینی تراش‌خورده همراه با جدول کدگذاری فرزها',
        description: 'تحویل بلوک دارای شیارهای خطی و مربع کنترل عمق و جدول تکمیل‌شده ISO.',
        requiredCount: 1,
        criteria: ['یکنواختی کف و دیواره شیارها', 'صحت جدول شماره‌گذاری فرزها'],
        isMandatory: true,
        relatedStepIds: ['op-bur-step-1', 'op-bur-step-2', 'op-bur-step-3'],
      },
    ],
    keywords: ['فرز کاربیدی', 'فرز الماسی', 'ISO', 'هندپیس', 'کنترل عمق', '#330', '#245'],
    images: ['img-cand-006-diamond-burs', 'img-cand-165-burs-assortment', 'img-p4-inst-diamond-burs-set', 'img-p4-inst-rotary-drills-overview'],
    referenceIds: ['ref-sturdevant-7e', 'ref-modern-dental-14e'],
    relatedTaskIds: ['op-instruments-isolation', 'op-class-i-amalgam-prep', 'fp-instruments-principles'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'op-caries-diagnostic-removal',
    slug: 'operative-selective-caries-removal-simulation',
    categoryId: 'cat-operative',
    titleFa: 'تشخیص و حذف انتخابی پوسیدگی شبیه‌سازی‌شده با اکسکاواتور و فرز کم‌سرعت',
    titleEn: 'Simulated Selective Caries Removal with Spoon Excavator & Slow-Speed Burs',
    shortDescription:
      'اجرای اصول حذف انتخابی ساختار نرم‌شده روی دندان‌های چندرنگ تایپودونت: پاکسازی کامل ناحیه DEJ محیطی و حفظ لایه عاجی محافظ روی شاخک‌های پالپی در حفرات عمیق.',
    fullIntroduction:
      'رویکرد مدرن دندانپزشکی ترمیمی به جای حذف تهاجمی و مکانیکی کل عاج تغییررنگ‌یافته تا عمق پالپ، بر تفکیک زون‌های محیطی (DEJ نیازمند بافت کاملاً سالم برای سیل) و دیواره پالپی عمیق (پیشگیری از اکسپوز غیرضروری پالپ) استوار است.',
    educationalRelevance:
      'این تمرین در آزمایشگاه روی دندان‌های دو یا چندلایه دارای لایه پوسیدگی شبیه‌سازی‌شده، درک لمسی تفاوت سختی لایه‌های دندانی را به دانشجو می‌آموزد.',
    difficulty: 'intermediate',
    estimatedDuration: '۷۵ دقیقه',
    modelRequirement: 'دندان مولر تایپودونت چندلایه با لایه رنگی شبیه‌سازی‌شده پوسیدگی (Carious Simulator Tooth)',
    toothSpecification: 'مولر اول فک پایین (#36 یا #46) با ضایعه شبیه‌سازی‌شده عمیق اکلوزالی',
    learningObjectives: [
      'تفکیک بصری و لمسی لایه‌های نرم‌شدۀ محیطی از کف عاجی عمیق در شبیه‌سازی فانتوم',
      'پاکسازی کامل محیط حفره در ناحیه محل اتصال مینا-عاج (DEJ) با فرز راند بزرگ و سرعت پایین',
      'استفاده صحیح از اکسکاواتور قاشقی تیز در دیواره‌های نزدیک پالپ با حرکات خراشنده جانبی (Scraping)',
      'تشخیص آستانه توقف حذف برای پیشگیری از اکسپوز مکانیکی اتاق پالپ',
    ],
    prerequisites: ['op-bur-identification-control', 'op-class-i-amalgam-prep'],
    requiredInstruments: [
      'اکسکاواتور قاشقی (#38-39 / #17-18)، سوند نوک‌تیز، پروب میلی‌متری',
      'آنگل کم‌سرعت با فرز راند کاربیدی سایز #4، #6 و #8 و توربین برای بازکردن مینای روی ضایعه',
    ],
    requiredMaterials: ['دندان مولر تایپودونت چندلایه دارای لایه شبیه‌سازی‌شده پوسیدگی، رول پنبه یا رابردم'],
    instrumentIds: ['inst-spoon-excavator', 'inst-high-low-handpiece', 'inst-explorer', 'inst-dental-mirror'],
    materialIds: ['mat-typodont-resin-teeth'],
    preparation: [
      'مرور محل آناتومیک شاخک‌های پالپی (Pulp Horns) روی مدل دندان مولر پیش از شروع تراش.',
      'آماده‌سازی فرزهای راند بزرگ (#6 یا #4) روی آنگل کم‌سرعت.',
    ],
    sections: [
      {
        id: 'op-caries-sec-1',
        titleFa: 'منطق محیط-اول (Peripheral-First) در حذف انتخابی',
        titleEn: 'Peripheral-First Selective Excavation Principle',
        content:
          'در حفرات عمیق، ابتدا باید دیواره‌های جانبی و ناحیه DEJ کاملاً از ساختار نرم‌شده پاک شوند تا مهروموم محیطی (Peripheral Seal Zone) بدون نقص شکل گیرد؛ سپس دیواره نزدیک پالپ با حداکثر احتیاط و با ابزار دستی یا فرز بزرگ بسیار کم‌سرعت بررسی می‌شود.',
        referenceIds: ['ref-sturdevant-7e', 'ref-pmc-inquimbert-2021'],
      },
    ],
    steps: [
      {
        id: 'op-caries-step-1',
        order: 1,
        titleFa: 'بازکردن دسترسی مینایی و مشاهده گستره ضایعه شبیه‌سازی‌شده',
        titleEn: 'Enamel Access and Simulated Lesion Mapping',
        explanation:
          'با فرز توربینی، مینای روی حفره اکلوزالی را به اندازه دسترسی کافی به حاشیه ضایعه باز کرده و مینای آندرکات فاقد تکیه‌گاه را حذف کنید.',
        substeps: [
          'تخمین حدود جانبی رنگی ضایعه زیر مینا پیش از تماس با کف حفره.',
          'حفظ ریدج‌های مارجینال سالم در صورت عدم درگیری.',
        ],
        importantNotes: ['از ورود مستقیم فرز توربینی به لایه عمیق کف خودداری کنید.'],
        qualityChecks: ['نمای مستقیم از کل حاشیه محیطی DEJ فراهم است.'],
        imageIds: ['img-p4-op-tooth-decay-progression'],
        referenceIds: ['ref-sturdevant-7e'],
      },
      {
        id: 'op-caries-step-2',
        order: 2,
        titleFa: 'پاکسازی محیط DEJ با فرز راند کم‌سرعت و بزرگ',
        titleEn: 'Clearing the DEJ Periphery with Large Round Bur',
        explanation:
          'با فرز راند #6 یا #8 روی آنگل کم‌سرعت و فشار سبک، لایه نرم‌شده در تمام دیواره‌های جانبی و DEJ را به‌صورت گردشی از خارج به داخل پاک کنید تا سطوح محیطی کاملاً سفت شوند.',
        substeps: [
          'بررسی سفتی DEJ در تمام ۳۶۰ درجه با سوند اکسپلورر بدون گیرکردن.',
          'شستشوی متناوب با آب و خشک‌کردن ملایم با هوا.',
        ],
        importantNotes: ['انتخاب فرز راند با قطر بزرگ‌تر از دهانه احتمال سوراخ‌شدن نقطه‌ای پالپ را به شدت کاهش می‌دهد.'],
        qualityChecks: ['حداقل ۱٫۵ تا ۲ میلی‌متر از محیط DEJ کاملاً تمیز و سفت است.'],
        imageIds: ['img-p4-op-selective-caries-removal'],
        referenceIds: ['ref-sturdevant-7e', 'ref-pmc-inquimbert-2021'],
      },
      {
        id: 'op-caries-step-3',
        order: 3,
        titleFa: 'حذف لایه عمیق نزدیک پالپ با اکسکاواتور قاشقی و حرکات جانبی',
        titleEn: 'Deep Pulpal Wall Excavation with Spoon Excavator',
        explanation:
          'از لبه‌های حفره به سمت مرکز روی لایه عمقی، با اکسکاواتور قاشقی لایه‌های نرم را به‌صورت ورقه‌ای جدا کنید و از کشیدن نوک ابزار مستقیماً از مرکز روی شاخک پالپی بپرهیزید.',
        substeps: [
          'آزمون لمسی کف عاجی؛ پس از رسیدن به بافت چرمی سفت‌تر بر فراز پالپ متوقف شوید.',
          'شستشو و آماده کردن حفره برای مرحله لاینر و حفاظت پالپ.',
        ],
        importantNotes: ['تست کف با سوند نباید با فشار زیاد و فرورفتن نقطه‌ای انجام شود.'],
        qualityChecks: ['عدم اکسپوز اتاق پالپ و تمیزی کامل دیواره محیطی حفره.'],
        imageIds: ['img-p4-op-selective-caries-removal', 'img-p4-op-tooth-decay-progression'],
        referenceIds: ['ref-sturdevant-7e'],
      },
    ],
    clinicalLabNotes: [
      'این تمرین برای آموزش حس لمسی روی مدل فانتوم طراحی شده؛ در محیط واقعی تصمیم‌گیری پوسیدگی نیازمند ارزیابی کلینیکی و رادیوگرافیک است.',
    ],
    checkpoints: [
      {
        id: 'op-caries-cp-1',
        title: 'کنترل سفتی ۱۰۰٪ DEJ محیطی و سلامت سقف اتاق پالپ',
        description: 'دیواره‌های محیطی تمیز و بدون لایه رنگی نرم، و شاخک‌های پالپی دست‌نخورده باقی مانده‌اند.',
        relatedStepIds: ['op-caries-step-2', 'op-caries-step-3'],
        referenceIds: ['ref-sturdevant-7e'],
      },
    ],
    commonMistakes: [
      {
        id: 'op-caries-mk-1',
        title: 'کاربرد فرز راند کوچک (#1/2 یا #1) در مرکز کف عمیق',
        cause: 'تلاش برای تمیزکردن یک لکه رنگی نقطه‌ای در مرکز.',
        whyItMatters: 'به سرعت باعث ایجاد حفره عمیق و اکسپوز مکانیکی پالپ می‌شود.',
        prevention: 'در مرکز عمیق از اکسکاواتور قاشقی پهن یا فرز بزرگ بسیار کم‌سرعت فقط در حد لایه نرم استفاده کنید.',
        relatedStepIds: ['op-caries-step-3'],
        referenceIds: ['ref-sturdevant-7e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'op-caries-ev-1',
        title: 'دقت حذف انتخابی بدون اکسپوز مکانیکی',
        acceptanceThreshold: 'DEJ محیطی کاملاً پاک‌سازی‌شده، نبود اکسپوز در سقف پالپ و دیواره منظم.',
        rejectionCriteria: 'برجای‌ماندن لایه نرم روی DEJ یا اکسپوز بی‌دلیل شاخک پالپی.',
        referenceIds: ['ref-sturdevant-7e'],
      },
    ],
    deliverables: [
      {
        id: 'op-caries-del-1',
        title: 'دندان مولر تایپودونت با حذف انتخابی کامل پیش از لاینرگذاری',
        description: 'تحویل دندان در تایپودونت برای بررسی DEJ و کف پالپی توسط استاد.',
        requiredCount: 1,
        criteria: ['پاکسازی کامل محیط DEJ', 'سلامت سقف اتاق پالپ'],
        isMandatory: true,
        relatedStepIds: ['op-caries-step-2', 'op-caries-step-3'],
      },
    ],
    keywords: ['حذف انتخابی پوسیدگی', 'اکسکاواتور قاشقی', 'DEJ', 'اکسپوز پالپ', 'Caries Removal'],
    images: ['img-cand-007-op-caries-excavation', 'img-p4-op-tooth-decay-progression', 'img-p4-op-selective-caries-removal'],
    referenceIds: ['ref-sturdevant-7e', 'ref-pmc-inquimbert-2021'],
    relatedTaskIds: ['op-pulp-protection-liners', 'op-class-i-amalgam-prep', 'op-bur-identification-control'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'op-pulp-protection-liners',
    slug: 'operative-pulp-protection-liners-and-bases-placement',
    categoryId: 'cat-operative',
    titleFa: 'اصول حفاظت پالپ، کاربرد لاینر کلسیم هیدروکساید و بیس گلاس آینومر',
    titleEn: 'Pulp Protection Principles: Calcium Hydroxide Liner & Glass Ionomer Base Placement',
    shortDescription:
      'تفکیک مفهومی و عملی وارنیش، لاینر نقطه‌ای و بیس ساختاری در حفره‌های عمیق شبیه‌سازی‌شده همراه با تکنیک گذاشتن تمیز بدون آلودگی دیواره‌های محیطی و لبه‌های کووسرفیس.',
    fullIntroduction:
      'در حفره‌های عمیق، ضخامت باقی‌مانده عاج (RDT) تعیین‌کننده نیاز به لاینر نقطه‌ای، بیس محافظ یا هر دو است. با این حال، قرارگیری لاینر روی دیواره‌های آکسیال یا لبه‌های کووسرفیس موجب حلالیت، نشت لبه‌ای و شکست ترمیم نهایی می‌شود.',
    educationalRelevance:
      'دانشجویان معمولاً مقدار بیش از حد کلسیم هیدروکساید یا گلاس آینومر را در کل کف پهن می‌کنند و دیواره‌های گیر حفره را پر می‌نمایند؛ این تمرین کنترل حجم میلی‌متری با اپلیکاتور دایکال را نهادینه می‌کند.',
    difficulty: 'intermediate',
    estimatedDuration: '۶۰ دقیقه',
    modelRequirement: 'دندان مولر تایپودونت با حفره عمیق کلاس I یا II آماده برای ترمیم',
    toothSpecification: 'مولر اول پایین با کف عمیق شبیه‌سازی‌شده',
    learningObjectives: [
      'تمایز میان نقش بیولوژیک لاینر نقطه‌ای کلسیم هیدروکساید و نقش مکانیکی/عایق بیس گلاس آینومر',
      'اختلاط همگن خمیر دو جزئی کلسیم هیدروکساید روی پد کاغذی در زمان مناسب',
      'قرارگیری لایه بسیار نازک و نقطه‌ای (≤ ۰٫۵ میلی‌متر) فقط بر عمیق‌ترین نقطه نزدیک پالپ با اپلیکاتور توپی',
      'پوشش لایه‌ای با گلاس آینومر (Sandwich / Base) با حفظ عمق کافی برای ماده ترمیمی رویی و پاکسازی کامل دیواره‌ها',
    ],
    prerequisites: ['op-caries-diagnostic-removal', 'op-class-i-amalgam-prep'],
    requiredInstruments: ['اپلیکاتور دایکال (Dycal Applicator)، اسپاتول اختلاط کوچک، پروب میلی‌متری، کندانسور کوچک و فرز پاکسازی در صورت نیاز'],
    requiredMaterials: ['لاینر کلسیم هیدروکساید دوجزئی، گلاس آینومر لاینر/بیس، پد اختلاط، اپلیکاتور یک‌بارمصرف و دستمال کاغذی'],
    instrumentIds: ['inst-dycal-composite-instruments', 'inst-explorer', 'inst-dental-mirror'],
    materialIds: ['mat-calcium-hydroxide-liner', 'mat-glass-ionomer', 'mat-typodont-resin-teeth'],
    preparation: [
      'خشک‌کردن ملایم حفره با پنبه یا جریان هوای غیرمستقیم کوتاه.',
      'آماده‌سازی مقدار بسیار کم و برابر از دو خمیر پایه و کاتالیست روی پد کاغذی.',
    ],
    sections: [
      {
        id: 'op-pulp-sec-1',
        titleFa: 'طبقه‌بندی ضخامت عاج باقی‌مانده (RDT) و انتخاب ماده',
        titleEn: 'Remaining Dentin Thickness & Material Selection',
        content:
          'در ضخامت عاج باقی‌مانده بیش از ۲ میلی‌متر، نیاز به لاینر نقطه‌ای وجود ندارد و سیل‌کردن یا باندینگ استاندارد کافی است. در حفره‌های عمیق‌تر (کمتر از ۰٫۵ تا ۱ میلی‌متر)، لاینر نقطه‌ای کلسیم هیدروکساید یا بیس گلاس آینومر جهت عایق حرارتی و حفاظت مکانیکی به کار می‌رود و هرگز نباید بیش از ۱ میلی‌متر ضخامت و سطح وسیع اشغال کند.',
        referenceIds: ['ref-sturdevant-7e', 'ref-phillips-13e'],
      },
    ],
    steps: [
      {
        id: 'op-pulp-step-1',
        order: 1,
        titleFa: 'اختلاط صحیح و انتقال نقطه‌ای کلسیم هیدروکساید فقط در عمیق‌ترین ناحیه',
        titleEn: 'Calcium Hydroxide Mixing & Spot Placement',
        explanation:
          'قطرات بسیار کوچک مساوی از خمیر Base و Catalyst را برای ۱۰ ثانیه تا رنگ یکنواخت مخلوط کنید؛ نوک توپی اپلیکاتور دایکال را آغشته کرده و فقط روی عمیق‌ترین فرورفتگی کف پالپی یا دیواره آکسیال نقطه بگذارید.',
        substeps: [
          'پاک‌کردن فوری هرگونه تماس تصادفی با دیواره‌های باکال، لینگوال یا مارجین کووسرفیس پیش از سخت‌شدن.',
          'اجازه دادن برای ست‌شدن اولیه مطابق بروشور سازنده (IFU).',
        ],
        importantNotes: ['در حفره کلاس II، لاینر هرگز نباید روی کف جینجیوال یا شیارهای گیر امتداد یابد.'],
        qualityChecks: ['قطر لکه کلسیم هیدروکساید محدود به عمیق‌ترین نقطه است و کل کف پالپال را نپوشانده است.'],
        imageIds: ['img-p4-op-pulp-protection-liners'],
        referenceIds: ['ref-sturdevant-7e'],
      },
      {
        id: 'op-pulp-step-2',
        order: 2,
        titleFa: 'کاربرد بیس گلاس آینومر با حفظ حداقل عمق ۱٫۵ تا ۲ میلی‌متر برای ترمیم نهایی',
        titleEn: 'Glass Ionomer Base Layering & Depth Preservation',
        explanation:
          'خمیر گلاس آینومر را مطابق نسبت پودر و مایع یا کپسول IFU آماده کرده، به صورت لایه‌ای یکنواخت روی کف حفره و لاینر قبلی قرار دهید تا کف صاف و زاویه‌های داخلی ملایم بازسازی شوند.',
        substeps: [
          'انتقال آرام با اپلیکاتور یا کندانسور مرطوب (بدون چسبیدن) و فشرده‌سازی سبک برای حذف حباب.',
          'کنترل عمق باقی‌مانده از لبه اکلوزال به سطح بیس با پروب میلی‌متری (حداقل ۱٫۵ تا ۲ م‌م فضا برای آمالگام یا کامپوزیت).',
        ],
        importantNotes: ['اگر بیس بیش از حد ضخیم شود، مقاومت ترمیم نهایی کاهش یافته و ترمیم می‌شکند.'],
        qualityChecks: ['کف بیس صاف، عاری از حباب و عمق باقی‌مانده برای ترمیم رویی کافی است.'],
        imageIds: ['img-p4-op-pulp-protection-liners'],
        referenceIds: ['ref-sturdevant-7e', 'ref-phillips-13e'],
      },
      {
        id: 'op-pulp-step-3',
        order: 3,
        titleFa: 'بازنگری دیواره‌های حفره و تصحیح تمیز لبه‌های بیس',
        titleEn: 'Wall Inspection & Margin Refinement',
        explanation:
          'پس از سخت‌شدن بیس، با اکسپلورر و در صورت لزوم فرز فیشور با دور پایین، تمام آثار باقی‌مانده گلاس آینومر را از دیواره‌های جانبی و شیارهای مینایی پاک کنید تا سطح باند یا گیر آمالگام تمیز بماند.',
        substeps: [
          'کنترل چسبندگی و تمیزی کامل مارجین کووسرفیس در کل محیط.',
          'شستشوی مختصر و خشک‌کردن برای مرحله پرکردن نهایی.',
        ],
        importantNotes: ['مقایسه دو تصویر با و بدون آلودگی دیواره را با استاد چک کنید.'],
        qualityChecks: ['تمام دیواره‌های جانبی، ریتنشن و کووسرفیس کاملاً عاری از مواد لاینر/بیس هستند.'],
        imageIds: ['img-p4-op-pulp-protection-liners'],
        referenceIds: ['ref-sturdevant-7e'],
      },
    ],
    clinicalLabNotes: ['مطابق بروشور سازنده، گلاس آینومر معمولی را پیش از سخت‌شدن کامل شستشو ندهید یا بیش از حد خشک نکنید.'],
    checkpoints: [
      {
        id: 'op-pulp-cp-1',
        title: 'صحت محل قرارگیری لاینر نقطه‌ای و حفظ فضای ۱٫۵-۲ م‌م رویی',
        description: 'لاینر نقطه‌ای بدون تماس با دیواره‌های گیر و بیس گلاس آینومر با ضخامت مناسب و دیواره‌های تمیز اجرا شده است.',
        relatedStepIds: ['op-pulp-step-1', 'op-pulp-step-2', 'op-pulp-step-3'],
        referenceIds: ['ref-sturdevant-7e'],
      },
    ],
    commonMistakes: [
      {
        id: 'op-pulp-mk-1',
        title: 'پخش کردن کلسیم هیدروکساید روی کل کف و دیواره‌های جانبی',
        cause: 'برداشت بیش از حد خمیر با اپلیکاتور بزرگ یا اسپاتول.',
        whyItMatters: 'باعث شسته‌شدن ماده در تماس با رطوبت، تضعیف ساپورت ترمیم و ریزنشت لبه‌ای می‌شود.',
        prevention: 'همیشه مقدار به‌اندازه سر سوزن با اپلیکاتور توپی دقیق بردارید و اضافه آن را روی پد پاک کنید.',
        relatedStepIds: ['op-pulp-step-1'],
        referenceIds: ['ref-sturdevant-7e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'op-pulp-ev-1',
        title: 'تمیزی دیواره‌ها و ضخامت دقیق لایه حفاظت پالپ',
        acceptanceThreshold: 'لاینر نقطه‌ای فقط در عمق، کف صاف، تمیزی کامل دیواره‌ها و باقی‌ماندن ۱٫۵+ م‌م فضا برای ترمیم.',
        rejectionCriteria: 'وجود کلسیم هیدروکساید روی کووسرفیس یا پرشدن بیش از نیمی از عمق حفره با بیس.',
        referenceIds: ['ref-sturdevant-7e'],
      },
    ],
    deliverables: [
      {
        id: 'op-pulp-del-1',
        title: 'حفره عمیق لاینر و بیس‌گذاری‌شده پیش از قرارگیری ترمیم نهایی',
        description: 'تحویل مدل دندان با لاینر نقطه‌ای و بیس صاف برای تایید مرحله میانی.',
        requiredCount: 1,
        criteria: ['تمرکز لاینر در نقطه عمیق', 'تمیزی دیواره‌های مینایی و عاجی', 'عمق مناسب برای ترمیم'],
        isMandatory: true,
        relatedStepIds: ['op-pulp-step-1', 'op-pulp-step-2', 'op-pulp-step-3'],
      },
    ],
    keywords: ['حفاظت پالپ', 'کلسیم هیدروکساید', 'دایکال', 'گلاس آینومر', 'لاینر و بیس', 'RDT'],
    images: ['img-cand-239-mat-dycal-liner', 'img-cand-008-op-gic-base', 'img-p4-op-pulp-protection-liners'],
    referenceIds: ['ref-sturdevant-7e', 'ref-phillips-13e'],
    relatedTaskIds: ['op-caries-diagnostic-removal', 'op-class-ii-proximal-box', 'op-posterior-composite-prep'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'op-posterior-composite-prep',
    slug: 'operative-posterior-class-ii-composite-incremental-curing',
    categoryId: 'cat-operative',
    titleFa: 'ترمیم کامپوزیت خلفی کلاس II: آماده‌سازی محافظه‌کارانه، C-Factor، لایه‌گذاری مایل و پلیمریزاسیون',
    titleEn: 'Posterior Class II Composite: Conservative Prep, C-Factor Management & Incremental Light-Curing',
    shortDescription:
      'اجرای اصول تراش محافظه‌کارانه بدون گسترش غیرضروری، استقرار ماتریکس سکشنال و وج، اچینگ انتخابی مینا و باندینگ یونیورسال، کنترل تنش انقباضی با لایه‌گذاری مایل و کیورینگ استاندارد.',
    fullIntroduction:
      'برخلاف آمالگام که نیازمند همگرایی دیواره‌ها و عمق ثابت است، موفقیت کامپوزیت رزینی خلفی به چسبندگی (Adhesion)، کاهش نسبت سطوح متصل به آزاد (C-Factor)، بستن محکم کانتاکت با ماتریکس سکشنال و تابش صحیح نور با زاویه عمود وابسته است.',
    educationalRelevance:
      'در بخش پره‌کلینیک، بیشترین علل شکست ترمیم کامپوزیت کلاس II عبارتند از: نداشتن کانتاکت محکم با دندان مجاور، حباب یا اورهنگ جینجیوال، و پلیمریزاسیون ناقص در عمق باکس.',
    difficulty: 'advanced',
    estimatedDuration: '۱۱۰ دقیقه',
    modelRequirement: 'تایپودونت با دندان مولر اول پایین (#36 یا #46) و وجود دندان‌های مجاور سالم با کانتاکت پروگزیمال استاندارد',
    toothSpecification: 'مولر اول فک پایین — باکس مزیو-اکلوزال (MO) محافظه‌کارانه',
    learningObjectives: [
      'طراحی حفره محافظه‌کارانه کامپوزیت خلفی بدون گسترش پیشگیرانه در شیارهای سالم',
      'استقرار بی‌نقص ماتریکس سکشنال خمیده، وج چوبی/آناتومیک و رینگ جداکننده برای کانتاکت محکم',
      'اجرای اچینگ انتخابی مینا (Selective Enamel Etch) و کاربرد دقیق ادهزیو یونیورسال',
      'ساخت دیواره مارجینال مزیال، کنترل C-Factor با لایه‌گذاری مایل کمتر از ۲ میلی‌متر و پلیمریزاسیون با لایت‌کیور LED',
    ],
    prerequisites: ['op-class-ii-proximal-box', 'op-pulp-protection-liners'],
    requiredInstruments: [
      'توربین با فرز الماسی کوچک (#330 یا #245 محافظه‌کارانه)، ست ماتریکس سکشنال و پنس رینگ، وج چوبی/پلاستیکی',
      'ابزار شکل‌دهی کامپوزیت نچسب (تیتانیومی/تفلونی)، دستگاه لایت‌کیور LED و عینک محافظ نارنجی',
    ],
    requiredMaterials: [
      'کامپوزیت رزینی نانوهیبرید خلفی، اسید فسفریک ۳۷٪، باندینگ یونیورسال، دیسک‌ها و نوارهای پرداخت',
    ],
    instrumentIds: ['inst-sectional-matrix', 'inst-dycal-composite-instruments', 'inst-light-curing-unit', 'inst-high-low-handpiece'],
    materialIds: ['mat-resin-composite', 'mat-universal-bonding', 'mat-etch-adhesive', 'mat-finishing-polishing-discs', 'mat-typodont-resin-teeth'],
    preparation: [
      'آزمایش خروجی دستگاه لایت‌کیور (بررسی تمیزی لنز و نداشتن لایه کامپوزیت خشک‌شده روی سر دستگاه).',
      'انتخاب نوار ماتریکس سکشنال متناسب با ارتفاع اکلو-جینجیوال دندان.',
    ],
    sections: [
      {
        id: 'op-comp-sec-1',
        titleFa: 'مدیریت C-Factor و اهمیت لایه‌گذاری مایل (Oblique Incremental Layering)',
        titleEn: 'C-Factor and Oblique Layering Rationale',
        content:
          'فاکتور پیکربندی (C-Factor) برابر با نسبت تعداد سطوح متصل به سطوح آزاد است؛ در باکس یا کف حفره کلاس I این نسبت می‌تواند به ۵ برسد که تنش انقباضی را بر پیوند دیواره باکال به لینگوال متمرکز می‌کند. قراردادن لایه‌های مثلثی مایل حداکثر ۲ میلی‌متری که هم‌زمان فقط به یک دیواره و کف بچسبند، امکان جبران انقباض از سطح آزاد را فراهم می‌کند.',
        referenceIds: ['ref-sturdevant-7e', 'ref-phillips-13e'],
      },
    ],
    steps: [
      {
        id: 'op-comp-step-1',
        order: 1,
        titleFa: 'تراش محافظه‌کارانه و آماده‌سازی حاشیه باکس پروگزیمال',
        titleEn: 'Conservative Cavity Preparation & Margin Refinement',
        explanation:
          'با فرز کوچک دسترسی به شیار مزیال و باکس پروگزیمال ایجاد کنید به گونه‌ای که دیواره‌ها محافظه‌کارانه و بدون گسترش اضافه به کاسپ‌ها باشند، زوایای داخلی گرد بوده و مینای لبه جینجیوال با GMT یا نوار تمیز شود.',
        substeps: [
          'بررسی حذف تمامی میناهای بی‌حمایت در باکس.',
          'شستشوی کامل با آب و هوای تمیز.',
        ],
        importantNotes: ['در لبه‌های اکلوزالی تحت تماس سنگین، از پخ‌زدن (Bevel) عریض روی سطوح عملکردی بپرهیزید تا کامپوزیت نازک لب‌پر نشود.'],
        qualityChecks: ['حفره محافظه‌کارانه، زوایای داخلی گرد و حاشیه جینجیوال کاملاً قابل دید است.'],
        imageIds: ['img-p4-op-composite-c-factor-bevel'],
        referenceIds: ['ref-sturdevant-7e'],
      },
      {
        id: 'op-comp-step-2',
        order: 2,
        titleFa: 'نصب ماتریکس سکشنال، وج محکم و اچینگ انتخابی مینا',
        titleEn: 'Sectional Matrix Seating, Wedging & Selective Enamel Etching',
        explanation:
          'ماتریکس سکشنال را با ارتفاع ۰٫۵ م‌م بالاتر از ریدج مارجینال مجاور جاگذاری، وج را از سمت بازتر (معمولاً لینگوال) با فشار جداکننده قرار داده و رینگ را مستقر کنید؛ سپس مینای محیطی را ۱۵ ثانیه اچ، شستشو و باندینگ را مطابق IFU اعمال و کیور نمایید.',
        substeps: [
          'برنیش ملایم ماتریکس در نقطه کانتاکت به دندان مجاور پیش از باندینگ.',
          'خشک‌کردن حلال باندینگ با هوای ملایم برای ۵ ثانیه پیش از نوردهی.',
        ],
        importantNotes: ['رینگ باید دو شاخک خود را روی امبراژور باکال و لینگوال به خوبی روی وج قفل کند تا فضای جینجیوال باز نماند.'],
        qualityChecks: ['هیچ شکاف نوری در خط جینجیوال بین ماتریکس و لبه دندان دیده نمی‌شود و سطح دندان براق از باندینگ کیورشده است.'],
        imageIds: ['img-op-sectional-matrix-svg', 'img-op-selective-etch-svg'],
        referenceIds: ['ref-sturdevant-7e'],
      },
      {
        id: 'op-comp-step-3',
        order: 3,
        titleFa: 'بازسازی دیواره مارجینال مزیال (تبدیل کلاس II به کلاس I) و لایه‌گذاری مایل',
        titleEn: 'Centripetal Wall Buildup & Oblique Layering',
        explanation:
          'ابتدا یک لایه باریک کامپوزیت در کف و دیواره پروگزیمال چسبیده به ماتریکس قرار داده و دیواره مارجینال مزیال را بازسازی و کیور کنید؛ سپس رینگ و ماتریکس را ارزیابی یا در حفره کلاس I تبدیل‌شده لایه‌های مایل حداکثر ۲ م‌م را شکل و کیور نمایید.',
        substeps: [
          'نگه‌داشتن نوک لایت‌کیور تا حد امکان نزدیک و عمود به سطح اکلوزال با محافظ نارنجی.',
          'پرداخت و پالیش اولیه ریدج مارجینال، شیارها و امبراژور مزیال.',
        ],
        importantNotes: ['در فانتوم فراموش نکنید پس از برداشتن ماتریکس، امبراژور باکال و لینگوال را نیز چند ثانیه کیور تکمیلی بدهید.'],
        qualityChecks: ['کانتاکت با نخ دندان صدای عبور محکم دارد، پله یا اورهنگ جینجیوال صفر است و آناتومی کاسپ/ریدج بازسازی شده.'],
        imageIds: ['img-p4-op-composite-light-curing', 'img-p4-inst-led-curing-light', 'img-op-composite-layering-svg'],
        referenceIds: ['ref-sturdevant-7e', 'ref-phillips-13e'],
      },
    ],
    clinicalLabNotes: ['زمان تابش نور و عمق کیور هر شید کامپوزیت تابع دستورالعمل کارخانه سازنده (IFU) است.'],
    checkpoints: [
      {
        id: 'op-comp-cp-1',
        title: 'آزمون نخ دندان، تداوم لبه جینجیوال و تطابق کانتور',
        description: 'عبور نخ دندان با مقاومت واضح و خروج بدون ریش‌ریش‌شدن یا گیر در لبه جینجیوال تایید شده است.',
        relatedStepIds: ['op-comp-step-2', 'op-comp-step-3'],
        referenceIds: ['ref-sturdevant-7e'],
      },
    ],
    commonMistakes: [
      {
        id: 'op-comp-mk-1',
        title: 'قراردادن کامپوزیت در یک یا دو حجم ضخیم (Bulk) با کامپوزیت متعارف',
        cause: 'شتاب برای پرکردن سریع باکس عمیق بدون تبدیل ابتدا به کلاس I.',
        whyItMatters: 'موجب جمع‌شدن لبه‌ها، فاصله‌گرفتن از کف جینجیوال و کیورناقص در عمق می‌شود.',
        prevention: 'ضخامت هر لایه متعارف را زیر ۲ میلی‌متر نگه دارید و دیواره‌ها را نوبتی و مایل بسازید.',
        relatedStepIds: ['op-comp-step-3'],
        referenceIds: ['ref-sturdevant-7e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'op-comp-ev-1',
        title: 'کیفیت کانتاکت پروگزیمال، سیل جینجیوال و آناتومی اکلوزال',
        acceptanceThreshold: 'کانتاکت محکم با نخ، نبود اورهنگ یا گپ، پالیش صاف و هم‌سطح‌بودن ریدج مارجینال.',
        rejectionCriteria: 'کانتاکت باز (Open Contact)، حباب جینجیوال یا سطح خشن و مات.',
        referenceIds: ['ref-sturdevant-7e'],
      },
    ],
    deliverables: [
      {
        id: 'op-comp-del-1',
        title: 'ترمیم کامپوزیت خلفی کلاس II پالیش‌شده روی تایپودونت',
        description: 'تحویل تایپودونت همراه با گزارش تست نخ دندان و چک اکلوژن.',
        requiredCount: 1,
        criteria: ['کانتاکت پروگزیمال استاندارد', 'نداشتن اورهنگ', 'شکل‌دهی ریدج مارجینال و شیار'],
        isMandatory: true,
        relatedStepIds: ['op-comp-step-1', 'op-comp-step-2', 'op-comp-step-3'],
      },
    ],
    keywords: ['کامپوزیت خلفی', 'C-Factor', 'ماتریکس سکشنال', 'اچینگ انتخابی', 'لایت کیور', 'لایه‌گذاری مایل'],
    images: ['img-cand-009-posterior-curing', 'img-p4-op-composite-c-factor-bevel', 'img-p4-op-composite-light-curing', 'img-p4-inst-led-curing-light'],
    referenceIds: ['ref-sturdevant-7e', 'ref-phillips-13e'],
    relatedTaskIds: ['op-class-ii-proximal-box', 'op-pulp-protection-liners', 'mat-composites-cements'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'op-amalgam-polishing-carving',
    slug: 'operative-amalgam-anatomical-carving-and-finishing-polishing',
    categoryId: 'cat-operative',
    titleFa: 'کاروینگ پیشرفته آناتومیک، پرداخت و پالیش نهایی ترمیم آمالگام',
    titleEn: 'Advanced Anatomical Amalgam Carving, Finishing & Polishing Protocol',
    shortDescription:
      'بازسازی شیارهای اولیه و فرعی، شیب کاسپ‌ها و ریدج مارجینال هم‌ارتفاع در مرحله کاروینگ، سپس اجرای پروتکل پرداخت و پالیش ۲۴ ساعته با پودرها و لاستیک‌های آب‌خنک برای دستیابی به سطح آینه‌ای.',
    fullIntroduction:
      'آمالگام پالیش‌نشده به مرور زمان دچار خوردگی (Corrosion)، تجمع پلاک و لب‌پریدگی لبه‌های کووسرفیس می‌شود. کاروینگ دقیق بلافاصله پس از کندانس و پالیش در جلسه بعد (پس از ست کامل ۲۴ ساعته) هر دو بخش جدایی‌ناپذیر کیفیت نهایی هستند.',
    educationalRelevance:
      'بسیاری از دانشجویان با کاروینگ بیش از حد شیارهای بسیار عمیق می‌سازند که ضخامت آمالگام را کاهش می‌دهد، یا هنگام پالیش بدون آب باعث حرارت‌زدگی و مهاجرت جیوه به سطح می‌شوند.',
    difficulty: 'intermediate',
    estimatedDuration: '۷۵ دقیقه',
    modelRequirement: 'دندان مولر/پرمولر دارای ترمیم آمالگام کلاس I یا II کندانس‌شده (ست‌شده ≥ ۲۴ ساعت برای پالیش)',
    toothSpecification: 'مولر اول فک پایین (#36 یا #46) با ترمیم آمالگام کلاس II',
    learningObjectives: [
      'اجرای تکنیک Carve-to-Tooth-Contour با تکیه‌دادن هم‌زمان کارور دیسکوئید-کلئوئید و هولن‌بک روی دیواره مینایی سالم',
      'پرهیز از ایجاد شیارهای عمیق تیز در مرکز و حفظ شیب‌های کاسپی نرم (۲۱ تا ۲۵ درجه)',
      'پرداخت دقیق اضافات فلش (Flash) مارجینال با فرزهای پرداخت چندتیغه کاربیدی با آب کافی',
      'پالیش مرحله‌ای (قهوه‌ای -> سبز -> آبی یا پومایس و اکسید قلع) برای ایجاد جلای آینه‌ای بدون گرم‌شدن',
    ],
    prerequisites: ['op-class-i-amalgam-prep', 'op-class-ii-proximal-box'],
    requiredInstruments: [
      'هولن‌بک کارور، کارور دیسکوئید-کلئوئید، برنیشر تخم‌مرغی و آکورن',
      'آنگل کم‌سرعت، فرز پرداخت کاربیدی ۱۲ تیغه و لاستیک‌های پالیش سیلیکونی مخصوص آمالگام',
    ],
    requiredMaterials: ['پودر پومایس نرم، خمیر پالیش آمالگام، کاغذ آرتیکولیشن و آب خنک‌کننده'],
    instrumentIds: ['inst-amalgam-carrier-condenser', 'inst-high-low-handpiece', 'inst-dental-mirror', 'inst-explorer'],
    materialIds: ['mat-amalgam-polishing-points', 'mat-dental-amalgam', 'mat-typodont-resin-teeth'],
    preparation: [
      'اطمینان از گذشت حداقل ۲۴ ساعت از کندانس آمالگام پیش از استفاده از فرز و لاستیک پالیش.',
      'تست مارجین‌ها و نقاط تماس پیش از تراش اضافات.',
    ],
    sections: [
      {
        id: 'op-am-sec-1',
        titleFa: 'پیشگیری از فلش مارجینال و شیارهای عمیق (Submargination vs Flash)',
        titleEn: 'Flash Removal & Groove Depth Control',
        content:
          'کارور باید نصف بر روی مینای دست‌نخورده دندان و نصف بر روی آمالگام بلغزد تا هیچ پله اضافه‌ای (Flash) روی شیب کاسپ نماند و در عین حال حاشیه ترمیم پایین‌تر از لبه حفره گود نشود (Submargination). پالیش خشک آمالگام دمای بالای ۶۰ درجه ایجاد کرده و موجب سفیدشدن/خوردگی آینده می‌شود.',
        referenceIds: ['ref-sturdevant-7e', 'ref-phillips-13e'],
      },
    ],
    steps: [
      {
        id: 'op-am-step-1',
        order: 1,
        titleFa: 'بازبینی کاروینگ و تشخیص فلش و ناهمواری مارجین با سوند',
        titleEn: 'Margin Tactile Inspection with Explorer',
        explanation:
          'نوک سوند را با زاویه عمود از سطح دندان به سمت آمالگام و بالعکس حرکت دهید؛ هر نقطه‌ای که سوند گیر کند نشان‌دهنده فلش (Flash) یا کمبود مارجین است که پیش از پالیش ثبت می‌شود.',
        substeps: [
          'چک‌کردن نقاط اکلوزالی با کاغذ آرتیکولیشن.',
          'مشخص‌کردن نواحی خشن ریدج مارجینال باقیمانده از ماتریکس.',
        ],
        importantNotes: ['اضافات باریک لبه حفره در زمان کوتاه می‌شکنند و باعث شیار لبه‌ای (Marginal Ditching) می‌شوند.'],
        qualityChecks: ['نقشه نقاط نیازمند هم‌سطح‌سازی مارجین و تنظیم اکلوژن مشخص شده است.'],
        imageIds: ['img-p4-op-amalgam-finished-restoration'],
        referenceIds: ['ref-sturdevant-7e'],
      },
      {
        id: 'op-am-step-2',
        order: 2,
        titleFa: 'هم‌سطح‌سازی فلش با فرز پرداخت کاربیدی تحت خنک‌کاری آب',
        titleEn: 'Margin Blending with Finishing Burs under Water Cooling',
        explanation:
          'با فرز پرداخت گرد یا گلابی کاربیدی ۱۲ یا ۳۰ تیغه روی آنگل کم‌سرعت و با پاشش آب فراوان، تنها لبه‌های اضافی فلش را تا سطح مینا هم‌سطح کنید بدون آن‌که شیارهای مرکزی را گودتر کنید.',
        substeps: [
          'حرکت فرز از مرکز آمالگام به سمت دیواره مینایی با فشار بسیار ملایم.',
          'تست مجدد گذر نرم سوند در تمام محیط کووسرفیس.',
        ],
        importantNotes: ['کار با فرزهای الماسی زبر روی آمالگام ست‌شده خطا است و خطوط عمیق بر جا می‌گذارد.'],
        qualityChecks: ['سوند بدون هیچ پله یا گیرکردگی از مینا روی آمالگام عبور می‌کند.'],
        imageIds: ['img-p4-op-amalgam-finished-restoration'],
        referenceIds: ['ref-sturdevant-7e'],
      },
      {
        id: 'op-am-step-3',
        order: 3,
        titleFa: 'پالیش سه‌مرحله‌ای با پوینت‌های سیلیکونی (قهوه‌ای، سبز، آبی) و پومایس مرطوب',
        titleEn: 'Sequential Silicone Rubber Point & Wet Pumice Polishing',
        explanation:
          'با سرعت کم، پوینت قهوه‌ای (متوسط)، سپس سبز (نرم) و در نهایت آبی یا برس نرم با دوغاب مرطوب پومایس/اکسید قلع را به صورت منقطع و با اسپری آب به کار ببرید تا سطحی براق و بدون خراش حاصل شود.',
        substeps: [
          'تغییر جهت حرکت روی شیب کاسپ‌ها و شیار مرکزی با نوک شعله‌ای/فنجانی.',
          'تمیزکردن بقایای خمیر پالیش از امبراژورها و ارزیابی جلای آینه‌ای زیر نور.',
        ],
        importantNotes: ['پالیش باید همیشه متناوب (۲-۳ ثانیه تماس، ۱ ثانیه فاصله) و مرطوب باشد تا آمالگام داغ نشود.'],
        qualityChecks: ['سطح آمالگام کاملاً یکنواخت، براق و هم‌کانتور با آناتومی دندان است.'],
        imageIds: ['img-p4-op-amalgam-finished-restoration'],
        referenceIds: ['ref-sturdevant-7e', 'ref-phillips-13e'],
      },
    ],
    clinicalLabNotes: ['بقایای ذرات پالیش آمالگام در آزمایشگاه باید طبق مقررات سطل‌های ویژه پسماند و تله آمالگام جمع‌آوری شوند.'],
    checkpoints: [
      {
        id: 'op-am-cp-1',
        title: 'گذر پیوسته سوند در ۳۶۰ درجه و جلای بدون خراش سطح',
        description: 'عدم وجود پله مارجینال با سوند و درخشش سطح بدون حرارت‌زدگی تایید شده است.',
        relatedStepIds: ['op-am-step-2', 'op-am-step-3'],
        referenceIds: ['ref-sturdevant-7e'],
      },
    ],
    commonMistakes: [
      {
        id: 'op-am-mk-1',
        title: 'پالیش خشک با فشار بالا و سرعت زیاد',
        cause: 'عدم استفاده از اسپری آب برای دید بهتر حین کار.',
        whyItMatters: 'دمای بالا باعث تشکیل سطح کدر، تبخیر موضعی جیوه و شکنندگی سطحی ترمیم می‌شود.',
        prevention: 'همیشه از سرعت پایین، تماس کوتاه‌مدت و پاشش آب کافی استفاده کنید.',
        relatedStepIds: ['op-am-step-3'],
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'op-am-ev-1',
        title: 'ارزیابی مارجین، آناتومی اکلوزال و سطح پالیش‌شده آمالگام',
        acceptanceThreshold: 'نبود فلش مارجینال، عمق استاندارد شیارها و جلای آینه‌ای یکنواخت.',
        rejectionCriteria: 'سفیدشدن حرارتی سطح (Burn mark)، باقی‌ماندن خراش عمیق یا لبه پله‌دار.',
        referenceIds: ['ref-sturdevant-7e'],
      },
    ],
    deliverables: [
      {
        id: 'op-am-del-1',
        title: 'ترمیم آمالگام کلاس II پالیش‌شده نهایی روی تایپودونت',
        description: 'تحویل مدل تایپودونت با ترمیم کامل کارو و پالیش‌شده.',
        requiredCount: 1,
        criteria: ['پالیش براق یکنواخت', 'تطابق کامل مارجین', 'ریدج مارجینال هم‌سطح دندان مجاور'],
        isMandatory: true,
        relatedStepIds: ['op-am-step-1', 'op-am-step-2', 'op-am-step-3'],
      },
    ],
    keywords: ['کاروینگ آمالگام', 'پالیش آمالگام', 'فلش مارجینال', 'پوینت سیلیکونی', 'پومایس'],
    images: ['img-cand-010-amalgam-typodont', 'img-cand-010-amalgam-finishing', 'img-p4-op-amalgam-finished-restoration'],
    referenceIds: ['ref-sturdevant-7e', 'ref-phillips-13e'],
    relatedTaskIds: ['op-class-i-amalgam-prep', 'op-class-ii-proximal-box', 'mat-amalgam-trituration-handling'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  // =========================================================================
  // 02. ENDODONTICS (+4)
  // =========================================================================
  {
    id: 'endo-canal-morphology-classification',
    slug: 'endodontics-vertucci-canal-morphology-and-krasner-laws',
    categoryId: 'cat-endodontics',
    titleFa: 'تحلیل مورفولوژی کانال ریشه (طبقه‌بندی Vertucci) و قوانین کراسنر در کف اتاق پالپ',
    titleEn: 'Root Canal Morphology (Vertucci Classification) & Krasner-Rankow Chamber Laws',
    shortDescription:
      'نقشه‌برداری دهانه‌های کانال روی دندان‌های شفاف یا مقاطع عرضی و طولی، کاربرد قوانین تقارن و تغییر رنگ کراسنر-رانکو و پیش‌بینی دوکاناله‌بودن ریشه مزیوباکال مولر بالا و پرمولرهای اول.',
    fullIntroduction:
      'یافتن تمام کانال‌ها (به‌ویژه MB2 در مولر اول بالا یا کانال دوم در انسیزورهای پایین) نه با حدس، بلکه با پیروی از نقشه‌های آناتومیک کف اتاق پالپ (قوانین کراسنر و رانکو) و درک پیکربندی‌های Vertucci تیپ I تا VIII میسر می‌شود.',
    educationalRelevance:
      'کانال پنهان و بدون آماده‌سازی یکی از علل اصلی شکست درمان ریشه است؛ تمرین تشخیص نقشه رنگی کف پالپ در آزمایشگاه توانایی یافتن دهانه‌های کانال را با حداقل تخریب عاج تضمین می‌کند.',
    difficulty: 'intermediate',
    estimatedDuration: '۷۵ دقیقه',
    modelRequirement: 'دندان‌های شفاف اندو یا دندان‌های کشیده‌شده مقطوع/تایپودونت اندو همراه با پروب DG16 و بزرگنمایی',
    toothSpecification: 'مولر اول بالا (#16/#26)، پرمولر اول بالا (#14) و انسیزور پایین (#31/#41)',
    learningObjectives: [
      'طبقه‌بندی پیکربندی‌های Vertucci تیپ I تا V روی مدل‌های شفاف و مقاطع ریشه',
      'اعمال قوانین کراسنر-رانکو (قانون مرکزیت، هم‌مرکزی، تقارن ۱ و ۲، تغییر رنگ کف پالپ و محل دهانه در زاویه خطی دیواره-کف)',
      'ردیابی دهانه کانال MB2 در مسیر خط فرضی بین MB و پالاتال (معمولاً ۱ تا ۲ م‌م مزیالی‌تر)',
      'تفکیک لبه عاجی کف تیره اتاق پالپ از دیواره‌های روشن‌تر عاج برای پیشگیری از پرفوراسیون کف',
    ],
    prerequisites: ['endo-instruments-anatomy', 'endo-access-anterior-premolar'],
    requiredInstruments: ['اکسپلورر اندو DG16، آینه دهانی با بزرگنمایی/لوپ، خط‌کش میلی‌متری اندو و فایل‌های #8 و #10'],
    requiredMaterials: ['دندان‌های شفاف آکریلی اندو (Clear Endodontic Blocks) و رنگ‌بر کنتراست یا متیلن بلو آموزشی'],
    instrumentIds: ['inst-endo-dg16-explorer', 'inst-endo-hand-files', 'inst-dental-mirror'],
    materialIds: ['mat-typodont-resin-teeth'],
    preparation: [
      'تمیزکردن کامل سقف اتاق پالپ در مدل آماده‌شده تا نقشه کف بدون سایه دیده شود.',
      'تنظیم نور مستقیم روی دهانه‌های اتاق پالپ.',
    ],
    sections: [
      {
        id: 'endo-morph-sec-1',
        titleFa: 'خلاصه کاربردی قوانین Krasner و Rankow',
        titleEn: 'Practical Summary of Krasner-Rankow Laws',
        content:
          'کف اتاق پالپ همیشه تیره‌تر از دیواره‌های اطراف آن است؛ دهانه‌های کانال همیشه در محل تلاقی دیواره‌ها و کف و در انتهای خطوط تکاملی جوش‌خوردگی ریشه (Developmental Root Fusion Lines) قرار دارند.',
        referenceIds: ['ref-cohen-12e', 'ref-ingle-7e'],
      },
    ],
    steps: [
      {
        id: 'endo-morph-step-1',
        order: 1,
        titleFa: 'شناسایی تیپ‌های Vertucci روی نمونه‌های شفاف با فایل نازک #10',
        titleEn: 'Vertucci Type Identification on Clear Tooth Models',
        explanation:
          'در مدل‌های شفاف رنگی، فایل #10 را وارد کانال‌های دوتایی (مانند پرمولر بالا یا ریشه مزیال مولر پایین) کنید و تعیین نمایید دو کانال در اپکس جدا می‌مانند (تیپ IV) یا یکی می‌شوند (تیپ II) یا یک کانال در میانه دو شاخه می‌شود (تیپ V).',
        substeps: [
          'ثبت مسیر اتصال یا جدایی کانال‌ها در یک‌سوم کرونالی، میانی و اپیکالی.',
          'مشاهده تقاطع فایل‌های هم‌زمان در مدل تیپ II.',
        ],
        importantNotes: ['در تیپ II، دو فایل هم‌زمان در عمق به هم می‌رسند و نباید به اجبار هر دو را تا طول کامل به طور هم‌زمان فشار داد.'],
        qualityChecks: ['تشخیص صحیح حداقل ۴ تیپ مختلف Vertucci و ترسیم شماتیک آن‌ها در دفترچه آزمایشگاه.'],
        imageIds: ['img-p4-endo-vertucci-canal-configs'],
        referenceIds: ['ref-cohen-12e'],
      },
      {
        id: 'endo-morph-step-2',
        order: 2,
        titleFa: 'اعمال قوانین تغییر رنگ و خطوط تکاملی در کف پالپ با پروب DG16',
        titleEn: 'Locating Orifices via Chamber Floor Map & DG16',
        explanation:
          'در حفره دسترسی مولر بالا و پایین، به جای جستجوی کور با فرز، نوک تیز DG16 را در امتداد خطوط تیره کف پالپ تا زاویه خطی دیواره و کف حرکت دهید تا گیر چسبنده دهانه کانال (Catch) احساس شود.',
        substeps: [
          'ترسیم خط بین MB1 و پالاتال در مولر بالا و جستجو در سمت مزیالی آن خط برای یافتن MB2.',
          'بررسی تقارن خط مزیودیستال برای پیش‌بینی کانال دوم دیستالی در مولر پایین.',
        ],
        importantNotes: ['تغییر رنگ از تیره به روشن نشانه رسیدن به دیواره عاجی است؛ هرگز مرکز کف تیره را با فرز گرد حفر نکنید.'],
        qualityChecks: ['یافتن تمامی دهانه‌ها بدون ایجاد پله یا گودافتادگی در مرکز کف پالپ.'],
        imageIds: ['img-p4-endo-vertucci-canal-configs', 'img-endo-access-outlines-svg'],
        referenceIds: ['ref-cohen-12e', 'ref-ingle-7e'],
      },
      {
        id: 'endo-morph-step-3',
        order: 3,
        titleFa: 'تعیین جهت انحنای اولیه هر کانال و ترسیم فرم دسترسی اصلاح‌شده',
        titleEn: 'Initial Canal Curvature Mapping & Outline Refinement',
        explanation:
          'فایل #10 را وارد ۲ تا ۳ میلی‌متر ابتدایی هر کانال کنید تا جهت خروج دسته فایل (نشان‌دهنده دیواره متقابل و تداخل کرونالی) مشخص شده و گسترش دسترسی در صورت وجود تداخل (Straight-Line Access) انجام شود.',
        substeps: [
          'بررسی انحنای دیستالی ریشه مزیوباکال و مزیولینگوال.',
          'مستندسازی نقشه نهایی کانال‌ها در برگه ارزیابی.',
        ],
        importantNotes: ['ورود فایل به دهانه MB2 اغلب زاویه مزیالی تندی دارد که نیازمند برداشت مثلث کوچکی از عاج بالای آن (Troughing) است.'],
        qualityChecks: ['فایل #10 بدون خم‌شدن به دیواره حفره وارد کانال می‌شود.'],
        imageIds: ['img-p4-endo-vertucci-canal-configs'],
        referenceIds: ['ref-cohen-12e'],
      },
    ],
    clinicalLabNotes: ['استفاده از لوپ یا بزرگنمایی همراه با شستشوی خشک‌کننده هنگام مشاهده کف اتاق پالپ دقت یافتن MB2 را چندبرابر می‌کند.'],
    checkpoints: [
      {
        id: 'endo-morph-cp-1',
        title: 'نقشه‌برداری بدون خطای دهانه‌ها بر پایه خطوط تکاملی کف پالپ',
        description: 'تمام دهانه‌ها با پروب DG16 ردیابی شده و مرکز کف دست‌نخورده است.',
        relatedStepIds: ['endo-morph-step-2', 'endo-morph-step-3'],
        referenceIds: ['ref-cohen-12e'],
      },
    ],
    commonMistakes: [
      {
        id: 'endo-morph-mk-1',
        title: 'حفر وسط کف تیره اتاق پالپ با فرز توربین هنگام جستجوی کانال',
        cause: 'ناآشنایی با رنگ تیره کف و نبود دید کافی.',
        whyItMatters: 'باعث پرفوراسیون فورکیشن در کف اتاق پالپ می‌شود.',
        prevention: 'تغییر جهت برش فقط با فرز ایمن سرغیربرنده (Endo-Z) و جستجو در زاویه کف-دیواره با DG16.',
        relatedStepIds: ['endo-morph-step-2'],
        referenceIds: ['ref-cohen-12e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'endo-morph-ev-1',
        title: 'تطابق نقشه Vertucci و سلامت کف اتاق پالپ',
        acceptanceThreshold: 'شناسایی درست تیپ‌های Vertucci و ردیابی کامل دهانه‌ها بدون تخریب کف.',
        rejectionCriteria: 'جاانداختن کانال یا ایجاد حفره پرفوراسیون در مرکز کف.',
        referenceIds: ['ref-cohen-12e'],
      },
    ],
    deliverables: [
      {
        id: 'endo-morph-del-1',
        title: 'نمودار تکمیل‌شده Vertucci مدل‌های شفاف به همراه مدل دارای دهانه‌های پیداشده',
        description: 'تحویل برگه ترسیمی و مدل تایپودونت با فایل‌های راهنما داخل دهانه‌ها.',
        requiredCount: 1,
        criteria: ['صحت دسته‌بندی Vertucci', 'پیداکردن تمامی دهانه‌های مدل بدون آسیب کف'],
        isMandatory: true,
        relatedStepIds: ['endo-morph-step-1', 'endo-morph-step-2'],
      },
    ],
    keywords: ['Vertucci', 'قوانین کراسنر', 'MB2', 'DG16', 'مورفولوژی کانال', 'کف اتاق پالپ'],
    images: ['img-cand-017-vertucci-types', 'img-p4-endo-vertucci-canal-configs', 'img-endo-access-outlines-svg'],
    referenceIds: ['ref-cohen-12e', 'ref-ingle-7e'],
    relatedTaskIds: ['endo-instruments-anatomy', 'endo-access-molar', 'endo-working-length-radiograph'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'endo-working-length-radiograph',
    slug: 'endodontics-working-length-determination-and-radiographic-verification',
    categoryId: 'cat-endodontics',
    titleFa: 'تعیین و تصحیح طول کارکرد (Working Length) با نقطه رفرنس، فایل و رادیوگرافی آزمایشگاهی',
    titleEn: 'Working Length Determination, Reference Point Standardization & Radiographic Verification',
    shortDescription:
      'تثبیت نقطه رفرنس پایدار کرونالی، تنظیم دقیق استاپ لاستیکی، محاسبه تصحیح خطای طول در رادیوگرافی تعیین طول کارکرد روی بلوک و جلوگیری از جابه‌جایی تنگی اپیکالی.',
    fullIntroduction:
      'تعیین دقیق طول کارکرد (معمولاً ۰٫۵ تا ۱ میلی‌متر کوتاه‌تر از آپکس رادیوگرافیک، منطبق با تنگی اپیکالی) تعیین‌کننده مرز پاکسازی و پرکردن ایمن است؛ حتی نیم میلی‌متر خطا در خوانش رفرنس یا زاویه فیلم می‌تواند منجر به Over-instrumentation یا Under-filling شود.',
    educationalRelevance:
      'در این تمرین روش استاندارد محاسبه ریاضی-رادیوگرافیک طول واقعی دندان، تنظیم یکنواخت استاپر فایل‌ها و قانون عدم جابه‌جایی نقطه رفرنس تمرین می‌شود.',
    difficulty: 'intermediate',
    estimatedDuration: '۷۵ دقیقه',
    modelRequirement: 'دندان کشیده‌شده یا مدل رزینی مانت‌شده اندو با امکان رادیوگرافی شبیه‌سازی‌شده یا خط‌کش شفاف',
    toothSpecification: 'مولر یا پرمولر دوکاناله با حفره دسترسی آماده',
    learningObjectives: [
      'انتخاب یک نقطه رفرنس کرونالی صاف، مستحکم و تکرارپذیر برای هر کانال',
      'تنظیم استاپ لاستیکی با خط‌کش دقیق اندو عمود بر محور فایل',
      'محاسبه طول کارکرد تصحیح‌شده از روی اختلاف طول فایل و آپکس رادیوگرافیک (قانون اینگل)',
      'تشخیص تفاوت طول کانال‌های هم‌پوشان با زاویه افقی (SLOB Rule) در دندان‌های دوکاناله',
    ],
    prerequisites: ['endo-access-anterior-premolar', 'endo-access-molar'],
    requiredInstruments: ['فایل‌های K-File سایز #15 و #20، خط‌کش میلی‌متری اندو (Endo Gauge)، پنس و هولدر رادیوگرافی'],
    requiredMaterials: ['دندان مانت‌شده موم/گچ برای رادیوگرافی آزمایشگاهی و استاپ لاستیکی تراز'],
    instrumentIds: ['inst-endo-hand-files', 'inst-cotton-pliers', 'inst-xcp-film-holders'],
    materialIds: ['mat-typodont-resin-teeth'],
    preparation: [
      'هموارکردن لبه تیز کاسپ یا ریدج مرجع پیش از اندازه‌گیری در صورت نیاز.',
      'اندازه‌گیری طول تخمینی از روی رادیوگرافی تشخیصی اولیه با ۱ میلی‌متر کسر ایمن.',
    ],
    sections: [
      {
        id: 'endo-wl-sec-1',
        titleFa: 'منطق محاسبه طول تصحیح‌شده در رادیوگرافی آزمایشگاهی',
        titleEn: 'Working Length Adjustment Formula',
        content:
          'اگر نوک فایل در رادیوگرافی ۲ میلی‌متر کوتاه‌تر از آپکس باشد، ۱ تا ۱٫۵ میلی‌متر به طول فایل اضافه می‌کنیم تا به موقعیت مطلوب ۰٫۵ تا ۱ میلی‌متر مانده به آپکس رادیوگرافیک برسیم؛ اگر اختلاف بیش از ۲ میلی‌متر باشد حتماً یک رادیوگرافی تاییدی مجدد با فایل اصلاح‌شده تهیه می‌شود.',
        referenceIds: ['ref-cohen-12e', 'ref-ingle-7e'],
      },
    ],
    steps: [
      {
        id: 'endo-wl-step-1',
        order: 1,
        titleFa: 'ثبت نقطه رفرنس ثابت و تنظیم استاپ لاستیکی برای هر کانال',
        titleEn: 'Reference Point Registration & Rubber Stop Calibration',
        explanation:
          'برای هر کانال یک قله کاسپ یا لبه صاف مشخص به عنوان نقطه رفرنس تعیین کرده و روی برگه ثبت کنید؛ سپس استاپر فایل #15 را با خط‌کش اندو دقیقاً روی طول اولیه تنظیم نمایید به طوری که صفحه استاپر عمود بر بدنه فایل باشد.',
        substeps: [
          'اطمینان از این‌که استاپر شل نیست و حین ورود به کانال بالا و پایین نمی‌لغزد.',
          'قراردادن فایل تا نشیمن‌گاه دقیق استاپر روی نقطه رفرنس ثبت‌شده.',
        ],
        importantNotes: ['در دندان‌های دارای چند کانال، از نقاط رفرنس متفاوت اما پایدار استفاده کرده و با دو نوع فایل (مثلاً K-File و Hedstrom) در رادیوگرافی تفکیک کنید.'],
        qualityChecks: ['لبه استاپر کاملاً مماس بر نقطه رفرنس مشخص‌شده و بدون خم‌شدگی است.'],
        imageIds: ['img-p4-endo-working-length-radiograph'],
        referenceIds: ['ref-cohen-12e'],
      },
      {
        id: 'endo-wl-step-2',
        order: 2,
        titleFa: 'ثبت تصویر تاییدی طول و کاربرد تکنیک افقی SLOB برای تفکیک کانال‌ها',
        titleEn: 'Verification Image & SLOB Horizontal Shift',
        explanation:
          'در حالت شبیه‌سازی‌شده رادیوگرافی آزمایشگاهی (یا اسکن مدل مانت‌شده)، در دندان‌های دوکاناله با زوایای هم‌پوشان (مانند ریشه مزیال مولر پایین یا پرمولر بالا)، با تغییر زاویه افقی تیوب به میزان ۲۰ درجه مزیال یا دیستال، مسیر هر کانال را جداگانه بخوانید.',
        substeps: [
          'ثبت فاصله نوک فایل تا آپکس رادیوگرافیک برای هر کانال.',
          'اجتناب از استفاده فایل خیلی نازک (#8 یا #6) در عکس طول زیرا نوک آن در رادیوگرافی ناپدید می‌شود.',
        ],
        importantNotes: ['همیشه حداقل سایز #15 را برای رادیوگرافی تعیین طول استفاده کنید تا نوک فایل به وضوح دیده شود.'],
        qualityChecks: ['هر دو فایل در دندان دوکاناله به وضوح و بدون هم‌پوشانی قابل تفکیک‌اند.'],
        imageIds: ['img-p4-endo-working-length-radiograph', 'img-p4-rad-slob-buccal-object-rule'],
        referenceIds: ['ref-cohen-12e', 'ref-white-pharoah-8e'],
      },
      {
        id: 'endo-wl-step-3',
        order: 3,
        titleFa: 'محاسبه طول کارکرد نهایی و چک تکرارپذیری در پایان فایلینگ',
        titleEn: 'Final Working Length Calculation & Maintenance',
        explanation:
          'طول نهایی کارکرد را در بازه ۰٫۵ تا ۱ میلی‌متر کوتاه‌تر از آپکس رادیوگرافیک محاسبه و همه فایل‌های بعدی و کن اصلی گوتاپرکا را به همین طول دقیق تنظیم کنید؛ پس از پاکسازی کرونالی طول را یک بار دیگر بازبینی نمایید.',
        substeps: [
          'بررسی کوتاه‌نشدن مسیر در کانال‌های خمیده پس از صاف‌شدن کرونال (Coronal Flaring).',
          'ثبت عدد نهایی با دقت ۰٫۵ میلی‌متر.',
        ],
        importantNotes: ['تغییر طول کارکرد تا ۰٫۵ تا ۱ میلی‌متر پس از فلرینگ کرونالی در کانال‌های خمیده طبیعی است و باید چک شود.'],
        qualityChecks: ['طول نهایی ۰٫۵ تا ۱ م‌م کوتاه‌تر از آپکس تایید و برای کل فایل‌ها ثبت شد.'],
        imageIds: ['img-p4-endo-working-length-radiograph'],
        referenceIds: ['ref-cohen-12e', 'ref-ingle-7e'],
      },
    ],
    clinicalLabNotes: ['در شبیه‌سازی آزمایشگاهی، برای دندانپزشکی واقعی تعیین طول معمولاً به صورت ترکیبی از اپکس‌لوکیتور الکترونیک و رادیوگرافی انجام می‌شود.'],
    checkpoints: [
      {
        id: 'endo-wl-cp-1',
        title: 'قرارگیری نوک فایل تاییدی در محدوده ۰٫۵ تا ۱ میلی‌متری آپکس رادیوگرافیک',
        description: 'محاسبه ریاضی صحیح بوده و تفکیک دو کانال با رفرنس ثابت ثبت شده است.',
        relatedStepIds: ['endo-wl-step-1', 'endo-wl-step-2', 'endo-wl-step-3'],
        referenceIds: ['ref-cohen-12e'],
      },
    ],
    commonMistakes: [
      {
        id: 'endo-wl-mk-1',
        title: 'استفاده از استاپر کج یا تغییر نقطه رفرنس بین دو فایل متوالی',
        cause: 'بی‌دقتی هنگام قراردادن فایل روی خط‌کش یا روی کاسپ شکسته.',
        whyItMatters: 'باعث خطای چندمیلی‌متری، از دست رفتن تنگی اپیکالی یا باقی‌ماندن دبری در اپکس می‌شود.',
        prevention: 'همیشه رفرنس را روی برگه بنویسید و استاپر را کاملاً عمود تنظیم کنید.',
        relatedStepIds: ['endo-wl-step-1'],
        referenceIds: ['ref-cohen-12e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'endo-wl-ev-1',
        title: 'دقت اندازه‌گیری طول کارکرد و خوانش صحیح تفکیک کانال‌ها',
        acceptanceThreshold: 'خطای کمتر از ۰٫۵ میلی‌متر نسبت به آپکس استاندارد و ثبت صحیح رفرنس‌ها.',
        rejectionCriteria: 'عبور بیش از حد فایل از فورامن اپیکالی یا خطا در خوانش SLOB.',
        referenceIds: ['ref-cohen-12e'],
      },
    ],
    deliverables: [
      {
        id: 'endo-wl-del-1',
        title: 'رادیوگرافی یا برگه محاسبه طول کارکرد تاییدشده به همراه فایل مستقر',
        description: 'تحویل دندان دارای فایل با استاپر دقیق و جدول طول و رفرنس هر کانال.',
        requiredCount: 1,
        criteria: ['ثبت دقیق رفرنس', 'فاصله ۰٫۵–۱ م‌م تا آپکس', 'صحت محاسبه تصحیح طول'],
        isMandatory: true,
        relatedStepIds: ['endo-wl-step-1', 'endo-wl-step-2', 'endo-wl-step-3'],
      },
    ],
    keywords: ['طول کارکرد', 'Working Length', 'نقطه رفرنس', 'SLOB', 'رادیوگرافی اندو', 'استاپر'],
    images: ['img-cand-018-working-length', 'img-p4-endo-working-length-radiograph', 'img-p4-rad-slob-buccal-object-rule'],
    referenceIds: ['ref-cohen-12e', 'ref-ingle-7e', 'ref-white-pharoah-8e'],
    relatedTaskIds: ['endo-canal-morphology-classification', 'endo-wl-cleaning-obturation', 'rad-slob-localization'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'endo-rotary-niti-glidepath',
    slug: 'endodontics-niti-rotary-instrumentation-and-glide-path',
    categoryId: 'cat-endodontics',
    titleFa: 'ایجاد مسیر لغزش (Glide Path) و آماده‌سازی چرخشی نیکل-تیتانیوم (NiTi Rotary) در کانال خمیده',
    titleEn: 'Manual/Mechanical Glide Path Creation & NiTi Rotary Shaping in Curved Canals',
    shortDescription:
      'پیش‌گشادسازی دستی تا سایز #15/#20 برای حذف قفل تیپ (Taper Lock)، کار با موتور اندوموتور دارای کنترل گشتاور، حرکت آرام Pecking و پیشگیری از خستگی چرخشی فایل نیکل-تیتانیوم.',
    fullIntroduction:
      'فایل‌های چرخشی نیکل-تیتانیوم به علت انعطاف بالا، فرم مخروطی منظم و حفظ محور مرکزی کانال خمیده تحول عظیمی در اندودانتیکس ایجاد کرده‌اند؛ با این حال استفاده مستقیم از روتاری در کانال تنگ بدون ایجاد مسیر لغزش دستی (Glide Path) و شستشوی مداوم باعث گیر نوک فایل و شکستگی ناگهانی می‌شود.',
    educationalRelevance:
      'دانشجو باید تفاوت حس لمسی فایل استیل دستی و فایل انعطاف‌پذیر NiTi و همچنین تفاوت خستگی چرخشی (Cyclic Fatigue) و پیچشی (Torsional Failure) را روی بلوک خمیده شبیه‌سازی‌شده بیاموزد.',
    difficulty: 'advanced',
    estimatedDuration: '۹۰ دقیقه',
    modelRequirement: 'بلوک آکریلی شفاف اندو دارای کانال خمیده J-Shape همراه با اندوموتور و فایل‌های چرخشی NiTi آموزشی',
    toothSpecification: 'بلوک شفاف شبیه‌سازی‌شده کانال خمیده یا مولر رزینی',
    learningObjectives: [
      'برقراری پیش‌مسیر دستی (Patency و Glide Path) آزاد با فایل‌های #10 و #15 در تمام طول کارکرد',
      'تنظیم سرعت (RPM) و گشتاور (Torque) دستگاه اندوموتور مطابق مشخصات سیستم فایل',
      'اجرای حرکت ورود و خروج کوتاه (Pecking Motion) برای حداکثر ۳ تا ۴ ثانیه بدون فشار اپیکالی',
      'بازبینی شیارهای فایل پس از هر نوبت ورود و پاکسازی دبری (Recapitulation + Irrigation)',
    ],
    prerequisites: ['endo-wl-cleaning-obturation', 'endo-working-length-radiograph'],
    requiredInstruments: [
      'اندوموتور آموزشی و فایل‌های NiTi آموزشی، فایل‌های دستی استیل #10 و #15',
      'گاز مرطوب یا اسفنج پاک‌کننده فایل، خط‌کش اندو و سرنگ شستشو',
    ],
    requiredMaterials: ['ژل لوبریکانت EDTA آموزشی و محلول شستشوی آزمایشگاهی، بلوک آکریلی خمیده'],
    instrumentIds: ['inst-niti-rotary-files', 'inst-endo-hand-files'],
    materialIds: ['mat-naocl-edta', 'mat-gutta-percha-sealer'],
    preparation: [
      'تست باتری و تنظیمات RPM و گشتاور ایمن اندوموتور مطابق جدول سازنده فایل (IFU).',
      'پرکردن محفظه کرونالی بلوک با محلول شستشو یا ژل لوبریکانت؛ هرگز کانال خشک را فایل نکنید.',
    ],
    sections: [
      {
        id: 'endo-niti-sec-1',
        titleFa: 'اصول پیشگیری از Taper Lock و خستگی چرخشی',
        titleEn: 'Preventing Taper Lock and Cyclic Fatigue',
        content:
          'اگر یک فایل چرخشی از دو جهت در دیواره کانال درگیر شود (Taper Lock) بدون داشتن Glide Path قبلی، گشتاور از آستانه شکست پیچشی فراتر می‌رود. علاوه بر این، نگه‌داشتن ثابت فایل چرخان در نقطه انحنا موجب خستگی چرخشی (Cyclic Fatigue) فلز در همان نقطه در چند ثانیه می‌شود.',
        referenceIds: ['ref-cohen-12e', 'ref-aae-guide-clinical'],
      },
    ],
    steps: [
      {
        id: 'endo-niti-step-1',
        order: 1,
        titleFa: 'ایجاد Glide Path دستی آزاد تا فایل #15 در تمام طول کارکرد',
        titleEn: 'Creating a Reproducible Manual Glide Path (#10-#15)',
        explanation:
          'ابتدا با فایل #10 و سپس #15 با حرکات ملایم Watch-Winding و شستشو، مسیر کانال خمیده را تا طول کارکرد به صورت آزاد باز کنید به طوری که فایل #15 بدون مانع وارد و خارج شود.',
        substeps: [
          'پری‌کرودن (Pre-curving) نوک فایل #10 برای عبور راحت‌تر از انحنای اپیکال.',
          'تایید عدم ایجاد پله پیش از ورود فایل روتاری.',
        ],
        importantNotes: ['تا زمانی که فایل #15 به راحتی تا طول کارکرد نرفته، فایل روتاری شیپینگ را وارد کانال نکنید.'],
        qualityChecks: ['فایل #15 بدون فشار به طول کارکرد می‌رسد و با رهاشدن گیر نمی‌کند.'],
        imageIds: ['img-p4-endo-molar-rct-step-by-step', 'img-endo-hand-files'],
        referenceIds: ['ref-cohen-12e'],
      },
      {
        id: 'endo-niti-step-2',
        order: 2,
        titleFa: 'آماده‌سازی تدریجی با فایل NiTi و حرکت Pecking تحت شستشو',
        titleEn: 'Controlled NiTi Shaping with Pecking & Irrigation',
        explanation:
          'فایل روتاری را در حالی که در حرکت است با ضربات ملایم ۱ تا ۲ میلی‌متری (Pecking) و با حضور مایع داخل کانال پیش ببرید؛ بعد از ۳ حرکت سبک فایل را خارج، شیارهایش را تمیز و کانال را شستشو دهید و با فایل #10 مسیر را چک (Recapitulate) کنید.',
        substeps: [
          'بررسی چشمی شیارهای فایل NiTi پس از هر خروج برای تشخیص بازشدن پیچش (Unwinding).',
          'عدم توقف در یک عمق ثابت داخل قوس انحنا.',
        ],
        importantNotes: ['در صورتی که فایل در کانال پیشروی نکرد، به هیچ وجه فشار اپیکالی وارد نکنید؛ خارج کنید و با فایل دستی و شستشو مسیر را باز کنید.'],
        qualityChecks: ['شکل‌دهی مخروطی پیوسته بدون انحراف محور (Transportation) در خمیدگی بلوک مشاهده می‌شود.'],
        imageIds: ['img-p4-endo-molar-rct-step-by-step', 'img-p4-endo-separated-file-hazard'],
        referenceIds: ['ref-cohen-12e', 'ref-aae-guide-clinical'],
      },
      {
        id: 'endo-niti-step-3',
        order: 3,
        titleFa: 'ارزیابی تقارن فرم مخروطی و تطابق کن اصلی گوتاپرکا (Tug-back)',
        titleEn: 'Taper Evaluation & Matched Master Cone Fit',
        explanation:
          'شکل نهایی کانال آماده در بلوک شفاف را از نظر حفظ مسیر مرکزی، نبود زیپ‌شدگی اپیکال (Zipping) یا برش دیواره داخلی قوس (Strip Perforation) بررسی کرده و کن گوتاپرکای هم‌تیپر را امتحان کنید.',
        substeps: [
          'خشک‌کردن کانال با کن کاغذی و تست نشست کن اصلی در طول کارکرد با گیر ملایم (Tug-back).',
          'ثبت تعداد دفعات استفاده فایل تمرینی روی کارت نگهداری.',
        ],
        importantNotes: ['استفاده مکرر از یک فایل NiTi آموزشی در چندین بلوک سفت بدون پایش، احتمال شکستگی خستگی را بشدت بالا می‌برد.'],
        qualityChecks: ['کانال فرم مخروطی نرم و متمرکز دارد و کن اصلی بدون تاخوردگی به طول کارکرد می‌رسد.'],
        imageIds: ['img-p4-endo-molar-rct-step-by-step'],
        referenceIds: ['ref-cohen-12e'],
      },
    ],
    clinicalLabNotes: ['بر اساس راهنمای سازندگان سیستم‌های NiTi، تنظیم دقیق گشتاور و کنترل چرخه‌های کارکرد شرط اصلی ایمنی است.'],
    checkpoints: [
      {
        id: 'endo-niti-cp-1',
        title: 'حفظ مرکزیت مسیر خمیده در بلوک شفاف بدون انتقال اپیکال',
        description: 'قوس کانال بدون زیپ، پله یا شکستگی فایل در کل مسیر تا آپکس باز و مخروطی شده است.',
        relatedStepIds: ['endo-niti-step-1', 'endo-niti-step-2', 'endo-niti-step-3'],
        referenceIds: ['ref-cohen-12e'],
      },
    ],
    commonMistakes: [
      {
        id: 'endo-niti-mk-1',
        title: 'نگه‌داشتن فایل روتاری در حال چرخش در عمق ثابت روی قوس کانال',
        cause: 'تلاش برای تمیزکردن یک نقطه یا عدم استفاده از حرکت رفت‌وبرگشتی مداوم.',
        whyItMatters: 'باعث خستگی چرخشی متمرکز فلز و شکست فایل در همان انحنا می‌شود.',
        prevention: 'همیشه از حرکت کوتاه ۱-۲ م‌م رفت‌وبرگشت استفاده کنید و هر ۳ ثانیه فایل را بیرون بکشید.',
        relatedStepIds: ['endo-niti-step-2'],
        referenceIds: ['ref-cohen-12e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'endo-niti-ev-1',
        title: 'کیفیت حفظ مسیر کانال خمیده و نبود خطای شکل‌دهی',
        acceptanceThreshold: 'مخروطی پیوسته بدون انحراف، نبود پله یا زیپ، و سلامت کامل فایل‌های چرخشی.',
        rejectionCriteria: 'ایجاد Ledge، Transportation شدید یا شکستگی فایل داخل بلوک.',
        referenceIds: ['ref-cohen-12e'],
      },
    ],
    deliverables: [
      {
        id: 'endo-niti-del-1',
        title: 'بلوک شفاف آماده با کن گوتاپرکای متناسب و کارکرد سالم فایل‌ها',
        description: 'تحویل بلوک به همراه چک فرم گشتاور و تعداد فایل‌های استفاده‌شده.',
        requiredCount: 1,
        criteria: ['عدم انحراف اپیکال در بلوک', 'نشستن دقیق کن هم‌تیپر'],
        isMandatory: true,
        relatedStepIds: ['endo-niti-step-1', 'endo-niti-step-2', 'endo-niti-step-3'],
      },
    ],
    keywords: ['نیکل تیتانیوم', 'NiTi', 'Glide Path', 'اندوموتور', 'خستگی چرخشی', 'Pecking'],
    images: ['img-cand-019-niti-rotary-curved', 'img-p4-endo-molar-rct-step-by-step', 'img-p4-endo-separated-file-hazard'],
    referenceIds: ['ref-cohen-12e', 'ref-aae-guide-clinical'],
    relatedTaskIds: ['endo-wl-cleaning-obturation', 'endo-procedural-errors-management', 'endo-working-length-radiograph'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'endo-procedural-errors-management',
    slug: 'endodontics-procedural-errors-ledge-transportation-and-perforation',
    categoryId: 'cat-endodontics',
    titleFa: 'تشخیص، پیشگیری و اصول اولیه عبور از خطاهای حین کار اندو (پله، انتقال اپیکال و پرفوراسیون)',
    titleEn: 'Endodontic Procedural Errors: Ledge Bypass, Transportation & Perforation Management Concepts',
    shortDescription:
      'شناسایی مکانیزم ایجاد پله (Ledge)، زیپ‌شدن اپکس، استریپ پرفوراسیون در ناحیه خطر ریشه و شکستن فایل بر روی بلوک‌های تمرینی، همراه با تمرین عبور دستی از پله با فایل خم‌شده و شبیه‌سازی ترمیم پرفوراسیون با بایوسرامیک.',
    fullIntroduction:
      'آشنایی آزمایشگاهی با مکانیزم بروز خطاهای تکنیکی (Iatrogenic Errors) بهترین ابزار برای پیشگیری از آن‌ها است. علاوه بر این، دانشجو باید بداند در صورت برخورد نوک فایل به دیواره سخت در میانه کانال خمیده، هرگز نباید با فایل بزرگ‌تر و چرخش کامل به دیواره فشار آورد.',
    educationalRelevance:
      'این تمرین بر تفکیک لمسی میان «بسته‌شدن طبیعی مسیر» و «برخورد مستقیم به پله عاجی» و تکنیک کلاسیک عبور از پله با خم ۴۵ درجه نوک فایل #8/#10 تمرکز دارد.',
    difficulty: 'advanced',
    estimatedDuration: '۹۰ دقیقه',
    modelRequirement: 'بلوک‌های آکریلی شفاف دارای پله یا پرفوراسیون تمرینی شبیه‌سازی‌شده',
    toothSpecification: 'بلوک شفاف اندو با انحنا و پله مصنوعی',
    learningObjectives: [
      'تشخیص حس لمسی برخورد فایل به پله (توقف سفت بدون گیرچرخشی) در برابر تنگی کانال واقعی',
      'خم‌کردن ملایم ۲ تا ۳ میلی‌متر انتهایی فایل #8 یا #10 (Pre-curving) برای چرخش هدایت‌شده و عبور از پله (Ledge Bypass)',
      'شناسایی دیواره خطر (Danger Zone) در ریشه مزیال مولر پایین برای پیشگیری از Strip Perforation',
      'آشنایی با قرارگیری سد بایوسرامیکی (Bioceramic Putty / MTA) در مدل پرفوراسیون آزمایشگاهی',
    ],
    prerequisites: ['endo-rotary-niti-glidepath', 'endo-wl-cleaning-obturation'],
    requiredInstruments: ['فایل‌های استیل #6، #8، #10 و #15، پنس خم‌کننده، اکسپلورر DG16 و پلاگر باریک اندو'],
    requiredMaterials: ['بلوک شفاف دارای پله مصنوعی، بتونه بایوسرامیک آموزشی یا MTA و ژل لوبریکانت'],
    instrumentIds: ['inst-endo-hand-files', 'inst-endo-spreader-plugger', 'inst-barbed-broach-lentulo', 'inst-niti-rotary-files'],
    materialIds: ['mat-bioceramic-putty-endo', 'mat-naocl-edta'],
    preparation: [
      'بررسی مسیر اصلی کانال در بلوک شفاف از زوایای مختلف و علامت‌گذاری جهت انحنا روی استاپر فایل.',
      'آماده‌سازی فایل‌های باریک #8 و #10 نو بدون تغییر شکل قبلی.',
    ],
    sections: [
      {
        id: 'endo-err-sec-1',
        titleFa: 'منطق علامت‌گذاری استاپر و عبور از پله (Bypass)',
        titleEn: 'Directional Rubber Stop & Ledge Bypass Concept',
        content:
          'وقتی پله در دیواره بیرونی انحنا ساخته می‌شود، لبه کوتاه‌تر ریشه (سمت داخل انحنا) مسیر اصلی کانال را ادامه می‌دهد. علامت شیاردار روی استاپر در جهت خم‌کردن نوک فایل به اپراتور نشان می‌دهد در چه جهتی نوک فایل را بچرخاند تا درون دهانه اصلی بیفتد.',
        referenceIds: ['ref-cohen-12e', 'ref-ingle-7e'],
      },
    ],
    steps: [
      {
        id: 'endo-err-step-1',
        order: 1,
        titleFa: 'تشخیص دیواره درگیر پله و علامت‌گذاری جهت خم روی استاپر فایل #10',
        titleEn: 'Identifying Ledge Orientation & Pre-Curving #10 File',
        explanation:
          'فایل #10 را با انحنای ملایم در ۲ میلی‌متر انتهایی خم کرده و نشانگر استاپر لاستیکی را هم‌راستا با نوک خم‌شده قرار دهید تا جهت نوک درون بلوک کاملاً مشخص باشد.',
        substeps: [
          'پاکسازی فضای بالای پله با شستشو و حذف دبری‌های مسدودکننده.',
          'قراردادن نشانگر استاپر به سمت دیواره داخلی انحنای اصلی کانال.',
        ],
        importantNotes: ['خم خیلی تیز و ۹۰ درجه ایجاد نکنید که خود مانع ورود فایل شود؛ انحنای ملایم ۳۰ تا ۴۵ درجه کافی است.'],
        qualityChecks: ['نشانگر استاپر کاملاً هم‌جهت با خم نوک فایل است.'],
        imageIds: ['img-p4-endo-procedural-errors-ledge-perf'],
        referenceIds: ['ref-cohen-12e'],
      },
      {
        id: 'endo-err-step-2',
        order: 2,
        titleFa: 'تکنیک جستجوی چرخشی کوچک (Pecking-and-Picking) تا افتادن در مسیر اصلی',
        titleEn: 'Directed Ledge Bypass & Short-Amplitude Filing',
        explanation:
          'فایل خم‌شده را آهسته تا برخورد به پله پایین ببرید، کمی عقب کشیده، استاپر را ۱۵ تا ۳۰ درجه در جهت کانال اصلی بچرخانید و با ضربات کوتاه ۰٫۵ میلی‌متری به آرامی مسیر اصلی را پیدا کنید؛ پس از عبور از پله فایل را خارج نکنید و با حرکت رفت‌وبرگشت ۱ تا ۲ میلی‌متری دیواره پله را صاف کنید.',
        substeps: [
          'انجام حرکت رفت‌وبرگشت کوتاه بدون چرخش کامل ۳۶۰ درجه پس از عبور از پله.',
          'ادامه تدریجی با فایل #15 خم‌شده تا صافی دیوار پله.',
        ],
        importantNotes: ['بلافاصله پس از این‌که فایل از پله گذشت و به طول رسید، اگر کامل بیرون بکشید ممکن است دوباره در پله گیر کند؛ ابتدا پله را در همان حالت با حرکات کوتاه پالیش دهید.'],
        qualityChecks: ['فایل #15 مستقیم بدون گیر به طول کارکرد عبور می‌کند.'],
        imageIds: ['img-p4-endo-procedural-errors-ledge-perf', 'img-p4-endo-separated-file-hazard'],
        referenceIds: ['ref-cohen-12e', 'ref-ingle-7e'],
      },
      {
        id: 'endo-err-step-3',
        order: 3,
        titleFa: 'تحلیل پرفوراسیون دیواره خطر و تمرین مهروموم بایوسرامیکی آزمایشگاهی',
        titleEn: 'Danger Zone Analysis & Bioceramic Perforation Seal Simulation',
        explanation:
          'در بلوک شبیه‌سازی‌شده پرفوراسیون فورکیشن/دیواره، موقعیت Danger Zone در سمت دیستال ریشه مزیال مولر پایین را شناسایی کرده و با اپلیکاتور و پلاگر، بتونه بایوسرامیکی آموزشی را با حداقل فشردگی خارج از دیواره قرار دهید.',
        substeps: [
          'تمیزکردن حاشیه پرفوراسیون از بقایا و کنترل رطوبت.',
          'فشرده‌کردن ملایم ماده بایوسرامیک با پلاگر متناسب و بررسی هم‌سطح‌شدن.',
        ],
        importantNotes: ['در زمان شکل‌دهی کانال مزیال مولر، اعمال حرکت سوهان به سمت مزیال (Anti-curvature Filing) از نازک‌شدن دیواره فورکیشن پیشگیری می‌کند.'],
        qualityChecks: ['حفره پرفوراسیون بدون لبریزشدن شدید به خارج مدل پوشیده شده و مسیر اصلی باز مانده است.'],
        imageIds: ['img-p4-endo-procedural-errors-ledge-perf'],
        referenceIds: ['ref-cohen-12e'],
      },
    ],
    clinicalLabNotes: ['در کلینیک واقعی مدیریت فایل شکسته یا پرفوراسیون بزرگ نیازمند میکروسکوپ اندودانتیکس، CBCT و ارزیابی تخصصی است.'],
    checkpoints: [
      {
        id: 'endo-err-cp-1',
        title: 'عبور موفقیت‌آمیز از پله در بلوک شفاف بدون ایجاد کانال کاذب',
        description: 'فایل #15 از پله گذشته و دیوار داخلی پله با حرکات کوتاه نرم شده است.',
        relatedStepIds: ['endo-err-step-1', 'endo-err-step-2'],
        referenceIds: ['ref-cohen-12e'],
      },
    ],
    commonMistakes: [
      {
        id: 'endo-err-mk-1',
        title: 'استفاده از فایل روتاری یا فشار شدید چرخشی در محل پله',
        cause: 'تلاش برای شکستن پله با قدرت دستگاه یا فایل سفت.',
        whyItMatters: 'به سرعت کانال کاذب یا پرفوراسیون جانبی دیواره ایجاد کرده یا فایل می‌شکند.',
        prevention: 'در برخورد با پله، فوری فایل چرخشی را کنار بگذارید و فقط از فایل استیل نازک خم‌شده با دست استفاده کنید.',
        relatedStepIds: ['endo-err-step-2'],
        referenceIds: ['ref-cohen-12e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'endo-err-ev-1',
        title: 'توانایی بای‌پس پله بدون پرفوراسیون در بلوک شفاف',
        acceptanceThreshold: 'عبور از پله در مسیر کانال اصلی و اجرای منظم سد بایوسرامیکی در مدل.',
        rejectionCriteria: 'ایجاد کانال جدید فرعی یا بیرون‌ریختگی شدید بتونه خارج از مدل.',
        referenceIds: ['ref-cohen-12e'],
      },
    ],
    deliverables: [
      {
        id: 'endo-err-del-1',
        title: 'بلوک شفاف دارای پله بای‌پس‌شده و نمونه سیل پرفوراسیون بایوسرامیکی',
        description: 'تحویل بلوک همراه با فایل #15 مستقر در طول کامل پس از بای‌پس.',
        requiredCount: 1,
        criteria: ['مسیر اصلی باز و بدون انحراف ثانویه', 'تطابق مناسب بایوسرامیک در محل پرفوراسیون'],
        isMandatory: true,
        relatedStepIds: ['endo-err-step-1', 'endo-err-step-2', 'endo-err-step-3'],
      },
    ],
    keywords: ['خطاهای اندو', 'Ledge', 'پرفوراسیون', 'Danger Zone', 'فایل شکسته', 'بایوسرامیک'],
    images: ['img-cand-020-endo-procedural-errors', 'img-p4-endo-procedural-errors-ledge-perf', 'img-p4-endo-separated-file-hazard'],
    referenceIds: ['ref-cohen-12e', 'ref-ingle-7e'],
    relatedTaskIds: ['endo-rotary-niti-glidepath', 'endo-wl-cleaning-obturation', 'rad-slob-localization'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
];
