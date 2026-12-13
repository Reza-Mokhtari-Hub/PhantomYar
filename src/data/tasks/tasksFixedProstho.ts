import type { PracticalTask } from '@/src/types/content';

/**
 * Practical phantom exercises for:
 * - 03. Fixed Prosthodontics (پروتز ثابت): 4 tasks
 */
export const TASKS_FIXED_PROSTHO: PracticalTask[] = [
  {
    id: 'fp-instruments-principles',
    slug: 'fixed-prosthodontics-burs-and-preparation-principles',
    categoryId: 'cat-fixed-prosthodontics',
    titleFa: 'اصول بیومکانیکی تراش دندان، شناخت فرزها و انواع خط پایان (Finish Line)',
    titleEn: 'Principles of Tooth Preparation, Bur Selection & Finish Lines',
    shortDescription:
      'آشنایی با اصول ۵گانه تراش در پروتز ثابت (حفظ ساختار، گیر و ثبات، دوام سازه، تطابق لبه‌ای و حفظ پریودنشیوم)، کاربرد هندسی فرزهای تراش و ساخت ایندکس سیلیکونی.',
    fullIntroduction:
      'تراش دندان برای روکش و بریج خلق یک هندسه مهندسی‌شده است که زیبایی متریال روکش و ضخامت کافی سرامیک یا فلز را فراهم آورد و بدون آسیب به پالپ یا شیار لثه، گیر (Retention) و ثبات (Resistance) مکانیکی پایدار ایجاد نماید. این تمرین مبانی شناخت فرزهای الماسی کدگذاری‌شده، پروفیل خطوط پایان تراش و تهیه ایندکس کاهش ضخامت (Reduction Index) را آموزش می‌دهد.',
    educationalRelevance:
      'درک تفاوت شولدر ۹۰ درجه، چمفر ملایم، چمفر عمیق و نایف‌اج (Knife-Edge) و انتخاب قطر صحیح فرز، پایه تمام تراش‌های روکش تمام‌سرامیک، PFM و بریج است.',
    difficulty: 'introductory',
    estimatedDuration: '۷۵ دقیقه',
    modelRequirement: 'ست فرزهای استاندارد پروتز ثابت، کست تایپودونت و خمیر سیلیکون تراکم‌پذیر (Putty)',
    toothSpecification: 'دندان‌های ماگزیلا و مندیبل روی کست تایپودونت برای اندازه‌گیری فرزها و برش ایندکس پوتی',
    learningObjectives: [
      'شناخت اصول بیومکانیکی شامل TOC (Total Occlusal Convergence) در بازه ۶ تا ۱۶ درجه',
      'تشخیص هندسه سر فرزهای الماسی (Round-End Taper، Flat-End Taper، Needle و Football) و میزان نفوذ آن‌ها بر پایه نصف قطر فرز',
      'مقایسه چمفر، چمفر عمیق، شولدر ۹۰ درجه و فدر‌اج از نظر تمرکز تنش و سازگاری با متریال',
      'ساخت ایندکس سیلیکونی برش‌خورده در دو پلین به‌عنوان ابزار اندازه‌گیری دقیق ضخامت تراش',
    ],
    prerequisites: ['آشنایی کامل با آناتومی تاج دندان و موقعیت CEJ'],
    requiredInstruments: [
      'ست فرزهای الماسی تراش روکش (تیپر سرگرد، تیپر سرصاف، شعله‌ای نازک، فوتبال و فرزهای پرداخت قرمز/زرد)',
      'گیج قطر فرز (Bur Gauge) یا کولیس مدرج برای کالیبره‌کردن ضخامت نوک فرز',
      'تیغه برش دقیق برای بریدن ایندکس سیلیکونی و پروب پریودنتال مدرج میلی‌متری',
    ],
    requiredMaterials: [
      'پوتی سیلیکونی (Putty Silicone) بدون لاتکس (با دستکش نیتریل ورز داده شود)',
      'کست یا تایپودونت آزمایشگاهی کامل پیش از تراش',
    ],
    instrumentIds: ['inst-crown-prep-burs', 'inst-periodontal-probe', 'inst-dental-mirror'],
    materialIds: ['mat-elastomer-pvs', 'mat-typodont-resin-teeth'],
    preparation: [
      'مرتب‌سازی فرزها بر اساس شکل نوک و زبری رنگ نوار (سبز درشت، آبی متوسط، قرمز ظریف).',
      'اندازه‌گیری قطر نوک و میانه هر فرز با کولیس برای برآورد عمق شیار راهنما.',
    ],
    conceptualOverview:
      'وقتی یک فرز تیپر سرگرد با قطر ۱٫۶ میلی‌متر را تا نصف ضخامتش داخل ساختار دندان فرو می‌برید، یک پله چمفر دقیق ۰٫۸ میلی‌متری می‌سازید. این محاسبه چشمی همراه با برش دوگانه ایندکس سیلیکونی پیش از شروع تراش، از تراش ناقص یا تراش بیش‌ازحد جلوگیری می‌کند.',
    sections: [
      {
        id: 'fp-inst-sec-principles',
        titleFa: 'اصول پنج‌گانه تراش در پروتز ثابت و زاویه تقارب (TOC)',
        titleEn: 'Biological & Mechanical Principles of Preparation',
        content:
          'زاویه تقارب کل (TOC) بین دو دیواره محوری مقابل هم به‌صورت ایده‌آل بین ۶ تا ۱۶ درجه است. اگر دیواره‌ها واگرا باشند (Undercut)، روکش روی دندان نمی‌نشیند؛ اگر زاویه بیش از ۲۰ درجه شود، گیر و ثبات مکانیکی افت شدید پیدا می‌کند.',
        referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
      },
    ],
    steps: [
      {
        id: 'fp-inst-step-1',
        order: 1,
        titleFa: 'اندازه‌گیری قطر فرزها و تطبیق با نوع خط پایان تراش',
        titleEn: 'Bur Geometry Calibration & Finish Line Matching',
        explanation:
          'قطر نوک و بدنه تمام فرزهای ست تراش را یادداشت کنید و مشخص نمایید کدام فرز برای چمفر، کدام برای دیپ چمفر/شولدر و کدام برای بازکردن تماس پروگزیمال مناسب است.',
        substeps: [
          'تفکیک فرز Needle (نوک‌تیز نازک) صرفاً برای آزادسازی تماس بین‌دندانی با دندان همسایه.',
          'تفکیک فرز Round-End Taper برای ایجاد پروفیل چمفر یا دیپ چمفر و Flat-End Taper برای شولدر.',
        ],
        importantNotes: [
          'استفاده از فرز سرصاف بدون کنترل عمق، لبه شولدر شیاردار (J-Margin / Lip) ایجاد می‌کند.',
        ],
        qualityChecks: ['جدول مشخصات فرزهای شخصی با قطرهای میلی‌متری تکمیل شده است.'],
        imageIds: ['img-fp-finish-lines-svg'],
        referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
      },
      {
        id: 'fp-inst-step-2',
        order: 2,
        titleFa: 'مقایسه هندسی انواع پوشش تاج و خطوط پایان تراش',
        titleEn: 'Geometric Comparison of Indirect Restorations & Margins',
        explanation:
          'نمودار مقایسه اینله، انله، اورله و روکش کامل را بررسی کنید تا میزان تراش محافظه‌کارانه هر رستوریشن مقایسه شود.',
        substeps: [
          'تحلیل تفاوت پوشش کاسپ در انله در برابر پوشش ۳۶۰ درجه محوری در روکش کامل.',
          'تعیین حداقل ضخامت تراش لبه برای متریال‌های متفاوت (تمام‌فلزی ~۰٫۵ م‌م؛ PFM لبیال ~۱٫۲–۱٫۵ م‌م؛ تمام‌سرامیک ~۱٫۰–۱٫۵ م‌م).',
        ],
        importantNotes: ['خط پایان تراش نباید لبه بدون حمایت مینا (Lip) داشته باشد.'],
        qualityChecks: ['قدرت تمییز و ترسیم مقطع عرضی هر ۴ خط پایان اصلی و کاربرد صحیح هر کدام.'],
        imageIds: ['img-fp-prep-comparison-svg'],
        referenceIds: ['ref-shillingburg-4e'],
      },
      {
        id: 'fp-inst-step-3',
        order: 3,
        titleFa: 'ساخت ایندکس سیلیکونی دوپلین پیش از شروع تراش (Putty Index)',
        titleEn: 'Fabrication of Pre-Prep Diagnostic Putty Indices',
        explanation:
          'مقدار متناسبی از پوتی سیلیکونی را بدون دستکش لاتکس مخلوط و روی دندان هدف و دو دندان مجاور قرار دهید؛ پس از سخت‌شدن، در محورهای افقی و عمودی برش بزنید.',
        substeps: [
          'تولید یک ایندکس ساژیتال و یک ایندکس افقی برای کنترل ضخامت کاهش در حین تراش.',
          'اطمینان از نشست محکم ایندکس بر دندان‌های تراش‌نخورده مجاور به عنوان مرجع ثابت.',
        ],
        importantNotes: [
          'ورز دادن پوتی PVS با دستکش لاتکس باعث مهار ست‌شدن سیلیکون می‌شود؛ حتماً دستکش نیتریل یا وینیل بپوشید.',
        ],
        qualityChecks: ['لبه برش پوتی تمیز و صاف بوده و بدون لقی روی دندان‌های مجاور می‌نشیند.'],
        imageIds: ['img-fp-finish-lines-svg'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
      {
        id: 'fp-inst-step-4',
        order: 4,
        titleFa: 'تنظیم محور تراش و زوایای بین‌تاجی روی مدل',
        titleEn: 'Axial Path Alignment & TOC Visual Gauge Check',
        explanation:
          'با نگاه تک‌چشمی از فاصله حدود ۳۰ سانتی‌متری بالای دندان هدف، محور مسیر نشست (Path of Insertion) و کشف آندرکات‌ها را تمرین کنید.',
        substeps: [
          'کنترل شیب دیواره‌های فرز تیپر روی یک بلوک تمرینی یا دندان کمکی پیش از ورود به تراش روکش‌ها.',
          'کشف آندرکات‌های احتمالی با نگاه تک‌چشمی: تمام محیط خط پایان تراش باید یک‌جا دیده شود.',
        ],
        importantNotes: [
          'اگر هم‌زمان نتوانید کل ۳۶۰ درجه فینیش لاین را با یک چشم بسته ببینید، بخشی از دیواره دارای آندرکات است.',
        ],
        qualityChecks: ['درک و کاربرد عملی زاویه نگاه تک‌چشمی و ساخت ایندکس تایید شده است.'],
        imageIds: ['img-fp-path-taper-svg'],
        referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
      },
    ],
    checkpoints: [
      {
        id: 'fp-inst-cp-1',
        title: 'سلامت پلیمریزاسیون و دقت نشست Putty Index',
        description: 'ایندکس سیلیکونی کاملاً سفت و غیرچسبناک شده و روی دندان‌های کناری ثابت می‌نشیند.',
        relatedStepIds: ['fp-inst-step-3'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
    ],
    commonMistakes: [
      {
        id: 'fp-inst-mk-1',
        title: 'خراب شدن ست‌شدن پوتی سیلیکون به علت تماس با دستکش لاتکس',
        cause: 'اثر گوگرد باقی‌مانده در لاتکس بر کاتالیزور پلاتینیوم PVS.',
        whyItMatters: 'پوتی خمیری باقی می‌ماند و قابلیت برش و اندازه‌گیری دقیق از دست می‌رود.',
        prevention: 'همیشه پیش از دست زدن به سیلیکون PVS دستکش وینیل یا نیتریل بدون پودر بپوشید.',
        relatedStepIds: ['fp-inst-step-3'],
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'fp-inst-ev-1',
        title: 'دقت ایندکس سیلیکونی و جدول کالیبراسیون فرزها',
        acceptanceThreshold: 'برش تمیز Putty Index در دو پلین و تفکیک کامل کاربرد خطوط پایان و فرزها.',
        rejectionCriteria: 'عدم تطابق ایندکس با کست یا پلیمریزاسیون ناقص پوتی.',
        referenceIds: ['ref-rosenstiel-6e'],
      },
    ],
    completionIndicators: ['ارائه ست فرز کالیبره‌شده و دو ایندکس برش‌خورده آماده برای جلسات تراش قدامی و خلفی'],
    deliverables: [
      {
        id: 'fp-inst-del-1',
        title: 'دو عدد ایندکس سیلیکونی برش‌خورده (قدامی و خلفی) برای کست تایپودونت',
        description: 'تحویل ایندکس‌ها جهت تایید آماده‌بودن ابزار سنجش ضخامت تراش.',
        requiredCount: 2,
        criteria: ['نشست بدون لق‌شدن روی دندان‌های مجاور', 'برش تمیز میانی'],
        isMandatory: true,
        relatedStepIds: ['fp-inst-step-3'],
      },
    ],
    sampleCountPolicy: 'تعداد ایندکس‌های موردنیاز برابر با تعداد دندان‌های برنامه‌ریزی‌شده برای تراش روکش و بریج است.',
    institutionalVariationNote: 'نوع خط پایان ترجیحی برای تمام‌سرامیک با نظر بخش پروتز ثابت هر دانشگاه تعیین می‌شود.',
    safetyNotice: 'هنگام آزمایش فرزها با توربین، از قفل شدن کامل شفت فرز داخل چاک توربین مطمئن شوید.',
    comparisonTable: {
      titleFa: 'مقایسه انواع خطوط پایان تراش (Finish Lines) در پروتز ثابت',
      headers: ['خط پایان', 'پهنای معمول', 'فرز استاندارد', 'کاربرد اصلی'],
      rows: [
        ['چمفر (Chamfer)', '۰٫۵ میلی‌متر', 'Round-End Taper', 'روکش تمام‌فلزی و مارجین لینگوال PFM'],
        ['چمفر عمیق (Deep Chamfer)', '۰٫۸ تا ۱٫۰ میلی‌متر', 'Round-End Taper ضخیم‌تر', 'روکش‌های زیرکونیا و لیتیوم دی‌سیلیکات'],
        ['شولدر گردشده (Radial Shoulder)', '۱٫۰ تا ۱٫۲ میلی‌متر', 'Flat-End Taper + پرداخت لبه داخلی', 'تمام‌سرامیک و مارجین لبیال PFM'],
        ['فدر‌اج (Feather-Edge)', 'حداقلی (< ۰٫۳ م‌م)', 'Flame / Needle', 'ساختارهای باریک محدود'],
      ],
    },
    glossary: [
      { termFa: 'زاویه تقارب کل', termEn: 'Total Occlusal Convergence (TOC)', definitionFa: 'زاویه بین دو دیواره محوری مقابل هم که به سمت اکلوزال یا انسیزال به یکدیگر نزدیک می‌شوند.' },
      { termFa: 'ایندکس سیلیکونی', termEn: 'Silicone Reduction Index', definitionFa: 'قالب پیش‌تراش برش‌خورده از دندان دست‌نخورده برای اندازه‌گیری دقیق میزان فضاگیری ایجادشده.' },
    ],
    keywords: ['پروتز ثابت', 'فینیش لاین', 'چمفر', 'شولدر', 'Finish Line', 'TOC', 'Putty Index'],
    images: ['img-cand-024-fp-finish-lines', 'img-fp-prep-comparison-svg', 'img-fp-finish-lines-svg', 'img-fp-path-taper-svg'],
    referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e', 'ref-phillips-13e'],
    relatedTaskIds: ['fp-anterior-all-ceramic', 'fp-posterior-pfm-crown', 'fp-bridge-provisional-die'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  {
    id: 'fp-anterior-all-ceramic',
    slug: 'anterior-all-ceramic-crown-preparation',
    categoryId: 'cat-fixed-prosthodontics',
    titleFa: 'تراش دندان قدامی برای روکش تمام‌سرامیک (All-Ceramic / Zirconia)',
    titleEn: 'Anterior All-Ceramic Full Crown Preparation',
    shortDescription:
      'تراش علمی ثنایای سانترال بالا با شیارهای راهنمای عمق، کاهش دوپلین سطح لبیال، کانتور مقعر سطح پالاتال (سینگولوم)، خط پایان شولدر گرد یا دیپ چمفر و پرداخت صیقلی.',
    fullIntroduction:
      'سطح لبیال دندان قدامی از نظر آناتومیک دو شیب (Two-Plane) دارد: یک‌سوم سرویکال هم‌راستا با مسیر نشست و دو‌سوم انسیزال متمایل به پالاتال. کاهش تک‌صفحه‌ای و صاف کردن این سطح باعث ناکافی بودن تراش در لبه انسیزال یا نزدیک‌شدن خطرناک به شاخ پالپ در سرویکال می‌شود.',
    educationalRelevance:
      'ایجاد کاهش دوپلین لبیال، فوسای پالاتال مقعر بدون گوشه‌های تیز و فینیش لاین پیوسته بدون Lip، مهارت محوری پروتز ثابت زیبایی است.',
    difficulty: 'intermediate',
    estimatedDuration: '۱۲۰ دقیقه',
    modelRequirement: 'کست تایپودونت داخل سر فانتوم همراه با Putty Index آماده از دندان هدف و نخ رترکشن آزمایشگاهی',
    toothSpecification: 'ثنایای سانترال بالا (۱۱ یا ۲۱) در قوس کامل تایپودونت',
    learningObjectives: [
      'ایجاد شیارهای راهنمای عمق ۱٫۵ تا ۲ میلی‌متر در لبه انسیزال و حدود ۱٫۰ تا ۱٫۲ میلی‌متر در دوپلین سطح لبیال',
      'اجرای کاهش دوپلین سطح لبیال هماهنگ با آناتومی تاج',
      'باز کردن تماس‌های مزیال و دیستال با فرز سوزنی بدون خراشیدن ثنایای مجاور',
      'شکل‌دهی تقعر لینگوال بالای سینگولوم با فرز فوتبال و دیواره عمودی زیر سینگولوم برای ایجاد ثبات',
      'ساخت خط پایان یکپارچه شولدر گردشده یا چمفر عمیق حدود ۱ میلی‌متر و گرد کردن تمام زوایای تیز داخلی',
    ],
    prerequisites: ['داشتن دو Putty Index آماده از سانترال سالم', 'گذراندن تمرین شناخت فرزها و خطوط پایان'],
    requiredInstruments: [
      'فرزهای الماسی Flat-End یا Round-End Taper، فرز سوزنی نازک و فرز فوتبال',
      'توربین با آب‌پاش، آینه دهانی، پنس، پروب مدرج و ابزار پکر نخ لثه',
      'ایندکس سیلیکونی برش‌خورده و دیسک‌های پرداخت ملایم',
    ],
    requiredMaterials: ['دندان ثنایای سانترال تایپودونت سالم', 'نخ رترکشن آزمایشگاهی غیرآغشته'],
    instrumentIds: ['inst-crown-prep-burs', 'inst-high-low-handpiece', 'inst-periodontal-probe'],
    materialIds: ['mat-retraction-cord', 'mat-typodont-resin-teeth'],
    preparation: [
      'تست Putty Index روی مدل برای اطمینان از هم‌ترازی دقیق.',
      'قراردادن نخ رترکشن در شیار لثه مدل برای حفاظت از ماسک لثه.',
    ],
    conceptualOverview:
      'تمام‌سرامیک ماده شکننده‌ای در برابر کشش است؛ بنابراین گرد کردن کامل خط تلاقی سطوح آگزیال با سطح انسیزال و لینگوال در پایان تراش برای جلوگیری از شکست سرامیک حیاتی است.',
    sections: [
      {
        id: 'fp-ant-sec-twoplane',
        titleFa: 'منطق کاهش دوپلین لبیال و ثبات لینگوال سینگولوم',
        titleEn: 'Two-Plane Labial Reduction & Cingulum Wall Resistance',
        content:
          'در بخش سرویکال لبیال دیواره با مسیر نشست موازی و متقارب است؛ اما در نیمه انسیزالی فرز موازی بخش خمیده لبیال کج می‌شود. در پالاتال، بخش زیر سینگولوم عمودی و بالای آن با فرز فوتبال مقعر می‌شود.',
        referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
      },
    ],
    steps: [
      {
        id: 'fp-ant-step-1',
        order: 1,
        titleFa: 'ایجاد شیارهای راهنمای عمق انسیزال و دوپلین لبیال',
        titleEn: 'Incisal & Two-Plane Labial Depth Orientation Grooves',
        explanation:
          'ابتدا شیارهای راهنمای ۱٫۵ تا ۲ م‌م در لبه انسیزال و شیارهای عمقی در دو سطح لبیال بتراشید.',
        substeps: [
          'کاهش لبه انسیزال بین شیارها به میزان ۱٫۵ تا ۲ م‌م با شیب ملایم رو به پالاتال.',
          'ایجاد ۳ شیار طولی لبیال در بخش سرویکال و ۳ شیار در بخش انسیزال.',
        ],
        importantNotes: ['عمق شیار راهنما را بر اساس قطر فرز کنترل کنید.'],
        qualityChecks: ['کاهش انسیزال و عمق شیارهای راهنما با ایندکس ساجیتال تایید می‌شود.'],
        imageIds: ['img-fp-veneer-vs-crown-svg'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
      {
        id: 'fp-ant-step-2',
        order: 2,
        titleFa: 'کاهش سطح لبیال و بازکردن تماس‌های پروگزیمال بدون آسیب به مجاور',
        titleEn: 'Labial Reduction & Safe Interproximal Clearance',
        explanation:
          'ساختار بین شیارهای لبیال را یکدست کنید و سپس با فرز سوزنی یک تیغه ظریف درون پروگزیمال نگه دارید تا بدون لمس دندان مجاور از تماس آزاد شوید.',
        substeps: [
          'پیشروی از لبیال به لینگوال در مزیال و دیستال با حفاظت از دندان کناری.',
          'اتصال تدریجی سطح لبیال به دیواره‌های مزیال و دیستال.',
        ],
        importantNotes: ['همیشه محور فرز را درون محیط دندان هدف نگه دارید.'],
        qualityChecks: ['فضای آزاد کافی بین دندان‌ها وجود دارد و دندان‌های کناری بدون خراش هستند.'],
        imageIds: ['img-fp-veneer-vs-crown-svg'],
        referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
      },
      {
        id: 'fp-ant-step-3',
        order: 3,
        titleFa: 'کاهش سطح پالاتال و یکپارچه‌سازی خط پایان ۳۶۰ درجه',
        titleEn: 'Palatal Reduction & Continuous Finish Line Refinement',
        explanation:
          'با فرز فوتبال، تقعر بالای سینگولوم را ۱ م‌م کاهش دهید و دیواره عمودی زیر سینگولوم و کل خط پایان شولدر گرد یا دیپ چمفر را یکدست کنید.',
        substeps: [
          'موازی‌سازی دیواره عمودی زیر سینگولوم با دیواره سرویکال لبیال (TOC حدود ۶–۱۰ درجه).',
          'یکپارچه‌کردن خط پایان با پیروی از قوس لثه‌ای بین‌پاپیلی (Scalloping).',
        ],
        importantNotes: ['فینیش لاین در پروگزیمال نباید صاف بریده شود؛ باید قوس پاپی را دنبال کند.'],
        qualityChecks: ['عرض خط پایان حدود ۰٫۸ تا ۱٫۲ م‌م یکنواخت و بدون Lip است.'],
        imageIds: ['img-fp-finish-lines-svg'],
        referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
      },
      {
        id: 'fp-ant-step-4',
        order: 4,
        titleFa: 'گرد کردن زوایای داخلی و پرداخت صیقلی با فرز نوار قرمز',
        titleEn: 'Internal Line Angle Rounding & Fine Finishing',
        explanation:
          'با فرز الماسی ریزدانه قرمز/زرد تمامی خطوط اتصال بین دیواره‌های آگزیال، انسیزال و لینگوال را مدور و سطح خط پایان را صاف نمایید.',
        substeps: [
          'حذف هرگونه شیار یا لبه تیز در لبه لبیو-انسیزال و لینگوال-انسیزال.',
          'تست استامپ با Putty Index از هر دو پلین ساجیتال و افقی.',
        ],
        importantNotes: ['فرز پرداخت قرمز را با اسپری آب به کار ببرید تا سطح هموار بماند.'],
        qualityChecks: ['زوایای داخلی گرد، خط پایان یکپارچه و بدون آندرکات در دید تک‌چشمی است.'],
        imageIds: ['img-fp-ceramic-crown-prep'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
      {
        id: 'fp-ant-step-5',
        order: 5,
        titleFa: 'ارزیابی نهایی با پروب، ایندکس و دید تک‌چشمی',
        titleEn: 'Comprehensive Final Prep Evaluation',
        explanation:
          'معیارهای فضاگیری اکلوزالی در فک بسته فانتوم و معیارهای تقارب و خط پایان را مستند و برای تایید آماده کنید.',
        substeps: [
          'چک فضاگیری پالاتال (~۱ تا ۱٫۵ م‌م) در اکلوژن فانتوم.',
          'خارج‌کردن نخ رترکشن و تکمیل چک‌لیست نهایی تحویل.',
        ],
        importantNotes: ['هرگز پس از فینیشینگ نخ رترکشن را درون شیار رها نکنید.'],
        qualityChecks: ['ایندکس سیلیکونی فضای آزاد ۱–۱٫۵ م‌م محیطی و ۱٫۵–۲ م‌م انسیزالی را تایید می‌کند.'],
        imageIds: ['img-fp-veneer-vs-crown-svg'],
        referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
      },
    ],
    checkpoints: [
      {
        id: 'fp-ant-cp-1',
        title: 'آزمون دوپلین و فضای تراش با Putty Index',
        description: 'فضای کافی در سرویکال، میانی و انسیزال بدون تماس لبه باکال استامپ با ایندکس دیده می‌شود.',
        relatedStepIds: ['fp-ant-step-1', 'fp-ant-step-5'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
      {
        id: 'fp-ant-cp-2',
        title: 'آزمون حذف آندرکات با نگاه تک‌چشمی',
        description: 'در دید از محور انسیزال با یک چشم، کل ۳۶۰ درجه فینیش لاین یکجا دیده می‌شود.',
        relatedStepIds: ['fp-ant-step-3', 'fp-ant-step-4'],
        referenceIds: ['ref-shillingburg-4e'],
      },
    ],
    commonMistakes: [
      {
        id: 'fp-ant-mk-1',
        title: 'تراش تک‌صفحه‌ای سطح لبیال و تیز کردن لبه انسیزالی',
        cause: 'کج نکردن فرز در یک‌سوم انسیزالی لبیال.',
        whyItMatters: 'فضای کافی برای سرامیک در انسیزال نمی‌ماند.',
        prevention: 'دو مجموعه شیار راهنمای لبیال با دو زاویه متمایز ایجاد کنید.',
        relatedStepIds: ['fp-ant-step-1'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
      {
        id: 'fp-ant-mk-2',
        title: 'ایجاد تراش مدادی شکل بر اثر حذف دیواره عمودی پالاتال',
        cause: 'حذف دیواره زیر سینگولوم و کشیدن فوسا تا نزدیک فینیش لاین.',
        whyItMatters: 'از دست رفتن گیر و لق‌شدن روکش.',
        prevention: 'دیواره عمودی یک‌سوم سرویکال پالاتال را با دیواره لبیال هم‌تراز و متقارب نگه دارید.',
        relatedStepIds: ['fp-ant-step-3'],
        referenceIds: ['ref-shillingburg-4e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'fp-ant-ev-1',
        title: 'هندسه استامپ قدامی و سلامت دندان‌های مجاور و لثه',
        acceptanceThreshold: 'کاهش دوپلین لبیال، تقعر پالاتال منظم، شولدر گرد/دیپ چمفر یکپارچه با پهنای حدود ۱ م‌م، صفر آسیب مجاور.',
        rejectionCriteria: 'آندرکات در دیواره‌ها، تقارب بیش از ۲۰ درجه، گوشه‌های تیز یا خراش شدید لثه و دندان کناری.',
        referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
      },
    ],
    completionIndicators: ['ارائه سانترال تراش‌خورده در قوس تایپودونت همراه با Putty Index برش‌خورده به استاد'],
    deliverables: [
      {
        id: 'fp-ant-del-1',
        title: 'دندان ثنایای بالا با تراش کامل تمام‌سرامیک در قوس فانتوم',
        description: 'ارائه دندان در جای خود در مدل همراه با ایندکس سیلیکونی.',
        requiredCount: 1,
        criteria: ['کاهش دوپلین قابل رویت با ایندکس', 'فینیش لاین یکپارچه بدون Lip', 'زوایای داخلی گرد'],
        isMandatory: true,
        relatedStepIds: ['fp-ant-step-5'],
      },
    ],
    sampleCountPolicy: 'معمولاً یک یا دو دندان قدامی بالا مطابق راهنمای بخش درخواست می‌شود.',
    institutionalVariationNote: 'موقعیت خط پایان نسبت به لبه لثه در مدل فانتوم تابع جزوه همان دانشکده است.',
    safetyNotice: 'در تراش پرسرعت نزدیک لثه مصنوعی و دندان مجاور، همواره از تکیه‌گاه دو انگشتی محکم استفاده کنید.',
    glossary: [
      { termFa: 'کاهش دوپلین لبیال', termEn: 'Two-Plane Labial Reduction', definitionFa: 'تراش سطح لبیال در دو زاویه مجزا مطابق انحنای سرویکالی و انسیزالی تاج قدامی.' },
      { termFa: 'لبه بدون حمایت (لیپ)', termEn: 'Unsupported Enamel Lip', definitionFa: 'لبه تیزی که در اثر نشست عمیق بیش از نصف قطر فرز در مارجین ایجاد می‌شود.' },
    ],
    keywords: ['تمام سرامیک', 'روکش قدامی', 'شولدر گرد', 'دوپلین', 'All-Ceramic', 'Anterior Crown'],
    images: ['img-cand-025-fp-anterior-all-ceramic', 'img-fp-veneer-vs-crown-svg', 'img-fp-finish-lines-svg', 'img-fp-ceramic-crown-prep'],
    referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
    relatedTaskIds: ['fp-instruments-principles', 'fp-posterior-pfm-crown', 'fp-bridge-provisional-die'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  {
    id: 'fp-posterior-pfm-crown',
    slug: 'posterior-pfm-crown-preparation',
    categoryId: 'cat-fixed-prosthodontics',
    titleFa: 'تراش دندان خلفی برای روکش فلز-چینی (PFM) و تمام‌سرامیک خلفی',
    titleEn: 'Posterior Porcelain-Fused-to-Metal (PFM) Crown Preparation',
    shortDescription:
      'اجرای کاهش آناتومیک اکلوزال، پخ کاسپ عملکردی (Functional Cusp Bevel)، تراش متفاوت باکال برای پوشش چینی در برابر لینگوال چمفر و کنترل خط پایان.',
    fullIntroduction:
      'در دندان‌های خلفی نیروهای جویدن بالاتر و ارتفاع عمودی تاج کوتاه‌تر است؛ بنابراین تامین ثبات مکانیکی (Resistance Form) و کاهش آناتومیک سطح اکلوزال اهمیت حیاتی دارد. در روکش PFM خلفی، سطح باکال برای فریم فلزی و پرسلن به تراش ۱٫۲ تا ۱٫۵ م‌م و سطح لینگوال به چمفر ~۰٫۵ م‌م نیاز دارد.',
    educationalRelevance:
      'ایجاد پخ کاسپ عملکردی (Functional Cusp Bevel) و اجتناب از کوتاه کردن بیش‌ازحد تاج خلفی، مهارت کلیدی موفقیت در پروتز ثابت خلفی است.',
    difficulty: 'intermediate',
    estimatedDuration: '۱۲۰ دقیقه',
    modelRequirement: 'کست تایپودونت در سر فانتوم همراه با Putty Index و امکان بررسی اکلوژن مقابل',
    toothSpecification: 'مولر اول پایین (۳۶/۴۶) یا پرمولر دوم/مولر اول بالا روی تایپودونت',
    learningObjectives: [
      'انجام کاهش آناتومیک سطح اکلوزال (~۱٫۵ م‌م غیرعملکردی و ~۲ م‌م عملکردی)',
      'تراش دقیق Functional Cusp Bevel با زاویه ۴۵ درجه روی کاسپ متحمل فشار اکلوژن',
      'تامین فضاگیری نامتقارن PFM (شولدر/دیپ چمفر در باکال و چمفر کلاسیک در لینگوال) با انتقال صاف در پروگزیمال',
      'بررسی فضاگیری اکلوزال در موقعیت ایستا و حرکات جانبی فانتوم با موم یا ایندکس',
    ],
    prerequisites: ['گذراندن تمرین اصول تراش و ساخت Putty Index خلفی'],
    requiredInstruments: [
      'فرزهای الماسی Flat-End و Round-End Taper، فرز فوتبال کوچک، فرز Needle و فرز پرداخت قرمز',
      'آینه، اکسپلورر و ورق موم قرمز ۲ میلی‌متری برای چک فضاگیری اکلوزال',
    ],
    requiredMaterials: ['دندان مولر/پرمولر تایپودونت و نخ رترکشن آزمایشگاهی', 'ورق موم ۲ میلی‌متری'],
    instrumentIds: ['inst-crown-prep-burs', 'inst-high-low-handpiece', 'inst-periodontal-probe'],
    materialIds: ['mat-retraction-cord', 'mat-typodont-resin-teeth', 'mat-baseplate-modeling-wax'],
    preparation: [
      'برش Putty Index روی مولر هدف در جهت باکولینگوال.',
      'قرار دادن نخ رترکشن در شیار لثه‌ای مدل برای حفاظت از لثه سیلیکونی.',
    ],
    conceptualOverview:
      'صاف تراشیدن اکلوزال (Table-Top) موجب نزدیک شدن به پالپ در شیار مرکزی یا کمبود فضا روی نوک کاسپ‌ها می‌شود؛ پیروی از شیب هفت‌وهشت اکلوزال به همراه Functional Cusp Bevel این تعادل را برقرار می‌کند.',
    sections: [
      {
        id: 'fp-post-sec-bevel',
        titleFa: 'اصول پخ کاسپ عملکردی و بال‌های انتقالی پروگزیمال',
        titleEn: 'Functional Cusp Bevel & Proximal Transitional Wings',
        content:
          'در فک پایین کاسپ‌های باکال و در فک بالا کاسپ‌های پالاتال کاسپ عملکردی هستند و پخ ۴۵ درجه به میزان ۱٫۵–۲ م‌م روی آن‌ها الزامی است.',
        referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
      },
    ],
    steps: [
      {
        id: 'fp-post-step-1',
        order: 1,
        titleFa: 'شیارهای عمق اکلوزال، کاهش آناتومیک و پخ کاسپ عملکردی',
        titleEn: 'Occlusal Depth Grooves & Functional Cusp Bevel',
        explanation:
          'شیارهای راهنمای عمق را در طول شیب‌های کاسپی (۱٫۵ م‌م غیرعملکردی و ۲٫۰ م‌م عملکردی) بتراشید و ساختار بین آن‌ها را موازی شیب‌ها کاهش دهید.',
        substeps: [
          'سوراخ‌کاری عمقی در فوسای مرکزی و ستیغ‌های مثلثی کاسپ‌ها.',
          'تراش پخ ۴۵ درجه کاسپ عملکردی (باکال مولر پایین / پالاتال مولر بالا).',
          'چک اولیه فضاگیری اکلوزال با موم یا ایندکس.',
        ],
        importantNotes: ['از تخت بریدن سطح اکلوزال پرهیز کنید.'],
        qualityChecks: ['سطح اکلوزال شیار مرکزی و شیب کاسپ‌های کوچک‌شده را نشان می‌دهد.'],
        imageIds: ['img-fp-prep-comparison-svg'],
        referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
      },
      {
        id: 'fp-post-step-2',
        order: 2,
        titleFa: 'تراش دیواره باکال و لینگوال و شکل‌دهی خط پایان متناسب',
        titleEn: 'Differential Buccal/Lingual Axial Reduction',
        explanation:
          'تراش باکال (~۱٫۲ م‌م شولدر گرد یا دیپ چمفر) و لینگوال (~۰٫۵–۰٫۷ م‌م چمفر) را با همگرایی ۶ تا ۱۰ درجه اجرا کنید.',
        substeps: [
          'موازی‌سازی دو سوم سرویکال باکال و لینگوال با محور عمودی مولر.',
          'تثبیت خط پایان متفاوت یا سراسری وفق دستور بخش.',
        ],
        importantNotes: ['سطح لینگوال مولر پایین انحنای تیزتری به داخل دارد؛ محور فرز را بیش از حد کج نکنید.'],
        qualityChecks: ['پهنای شولدر باکال و چمفر لینگوال در دید عمودی واضح و هم‌محور است.'],
        imageIds: ['img-fp-finish-lines-svg'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
      {
        id: 'fp-post-step-3',
        order: 3,
        titleFa: 'آزادسازی تماس‌های مزیال و دیستال و یکپارچه‌سازی مارجین',
        titleEn: 'Interproximal Break-Through & 360° Margin Blending',
        explanation:
          'با فرز سوزنی تماس‌های پروگزیمال را بدون خراش دندان مجاور آزاد کنید و خط پایان را در پروگزیمال به نرمی متصل سازید.',
        substeps: [
          'حرکت اره‌ای فرز سوزنی درون محیط دندان هدف.',
          'تکمیل تراش پروگزیمال و حذف پله در محل تلاقی باکال و پروگزیمال.',
        ],
        importantNotes: ['در پروگزیمال باید حداقل ۰٫۵ م‌م فاصله پاکسازی بدون آسیب به دندان مجاور برقرار شود.'],
        qualityChecks: ['دندان‌های مجاور کاملاً بی‌خراش و مارجین پروگزیمال پیوسته است.'],
        imageIds: ['img-fp-ceramic-crown-prep'],
        referenceIds: ['ref-shillingburg-4e'],
      },
      {
        id: 'fp-post-step-4',
        order: 4,
        titleFa: 'گرد کردن زوایای اکلوزوآگزیال و پرداخت سطح',
        titleEn: 'Line Angle Rounding & Final Surface Refinement',
        explanation:
          'تمام لبه‌های تلاقی سطوح آگزیال با اکلوزال را با فرز الماسی قرمز گرد و خط پایان را صاف نمایید.',
        substeps: [
          'چک خط پایان با نوک اکسپلورر در کل ۳۶۰ درجه.',
          'ایجاد شیار ثبات عمودی در صورت کوتاه بودن تاج طبق دستور بخش.',
        ],
        importantNotes: ['زوایای تیز اکلوزوآگزیال باعث تمرکز تنش در پرسلن می‌شوند.'],
        qualityChecks: ['استامپ صیقلی و بدون آندرکات در دید تک‌چشمی است.'],
        imageIds: ['img-fp-ceramic-crown-prep'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
      {
        id: 'fp-post-step-5',
        order: 5,
        titleFa: 'چک فضاگیری اکلوزال نهایی با موم ۲ م‌م و Putty Index',
        titleEn: 'Occlusal Clearance Verification & Final Audit',
        explanation:
          'فک فانتوم را روی نوار موم ۲ م‌م ببندید و ضخامت باقیمانده و تطابق Putty Index را بررسی کنید.',
        substeps: [
          'بستن کامل فک فانتوم روی موم نرم و اطمینان از سوراخ‌نشدن آن در سنتریک و حرکات طرفی.',
          'چک نهایی با Putty Index برش‌خورده.',
        ],
        importantNotes: ['نخ رترکشن را قبل از تحویل خارج کنید.'],
        qualityChecks: ['فضای آزاد ۱٫۵ تا ۲ م‌م اکلوزال و ۱٫۲ م‌م باکال تایید شده است.'],
        imageIds: ['img-fp-finish-lines-svg'],
        referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
      },
    ],
    checkpoints: [
      {
        id: 'fp-post-cp-1',
        title: 'حفظ آناتومی اکلوزال و Functional Cusp Bevel',
        description: 'سطح اکلوزال تخت نشده و پخ ۴۵ درجه کاسپ عملکردی واضح است.',
        relatedStepIds: ['fp-post-step-1'],
        referenceIds: ['ref-shillingburg-4e'],
      },
      {
        id: 'fp-post-cp-2',
        title: 'تایید فضاگیری با موم ۲ م‌م و نبود آندرکات',
        description: 'عدم سوراخ‌شدن موم در اکلوژن فانتوم و رویت کامل ۳۶۰ درجه فینیش لاین.',
        relatedStepIds: ['fp-post-step-4', 'fp-post-step-5'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
    ],
    commonMistakes: [
      {
        id: 'fp-post-mk-1',
        title: 'فراموشی Functional Cusp Bevel',
        cause: 'نگه داشتن فرز بدون زاویه ۴۵ درجه در یک‌سوم اکلوزال کاسپ باکال پایین.',
        whyItMatters: 'ضخامت روکش در نقطه تماس سنگین ناکافی یا پرکانتور می‌شود.',
        prevention: 'بلافاصله پس از کاهش سطح اکلوزال، پخ ۴۵ درجه را اضافه کنید.',
        relatedStepIds: ['fp-post-step-1'],
        referenceIds: ['ref-shillingburg-4e'],
      },
      {
        id: 'fp-post-mk-2',
        title: 'تبدیل کردن تاج مولر به مخروط کوتاه (Over-Tapered)',
        cause: 'تقارب بیش از ۲۰ درجه دیواره‌ها.',
        whyItMatters: 'افت شدید ثبات در برابر نیروهای جانبی.',
        prevention: 'محور فرز را در دو سوم سرویکال موازی محور عمودی تاج نگه دارید.',
        relatedStepIds: ['fp-post-step-2'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'fp-post-ev-1',
        title: 'معیارهای تراش مولر PFM یا تمام‌سرامیک',
        acceptanceThreshold: 'کاهش آناتومیک اکلوزال ۱٫۵–۲ م‌م، پخ کاسپ عملکردی، TOC حدود ۶–۱۶ درجه، فینیش لاین پیوسته و صفر آسیب مجاور.',
        rejectionCriteria: 'کف اکلوزال صاف، پله یا Lip حاشیه‌ای، آندرکات یا آسیب به دندان مجاور.',
        referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
      },
    ],
    completionIndicators: ['تایید Putty Index، تست موم اکلوزال و دید تک‌چشمی ۳۶۰ درجه روی مولر خلفی تایپودونت'],
    deliverables: [
      {
        id: 'fp-post-del-1',
        title: 'دندان مولر/پرمولر با تراش کامل روکش در قوس تایپودونت',
        description: 'ارائه دندان تراش‌خورده همراه با ایندکس سیلیکونی.',
        requiredCount: 1,
        criteria: ['فضای اکلوژن ۱٫۵–۲ م‌م', 'TOC استاندارد', 'خط پایان هموار'],
        isMandatory: true,
        relatedStepIds: ['fp-post-step-5'],
      },
    ],
    sampleCountPolicy: 'معمولاً یک روکش تمام‌فلزی یا PFM در مولر/پرمولر درخواست می‌شود.',
    institutionalVariationNote: 'در تمرین روکش تمام‌فلزی، کاهش اکلوزال ۱–۱٫۵ م‌م و خط پایان چمفر ۰٫۵ م‌م سراسری خواهد بود.',
    safetyNotice: 'از قرار دادن انگشت آزاد در مسیر فرز هنگام تراش دیستال مولر خودداری کنید.',
    glossary: [
      { termFa: 'پخ کاسپ عملکردی', termEn: 'Functional Cusp Bevel', definitionFa: 'تراش مایل ۴۵ درجه روی یک‌سوم اکلوزال کاسپ‌های تحمل‌کننده بار اصلی اکلوژن.' },
      { termFa: 'فرم ثبات', termEn: 'Resistance Form', definitionFa: 'ویژگی‌های هندسی تراش که از جابه‌جایی روکش در برابر نیروهای مایل جلوگیری می‌کند.' },
    ],
    keywords: ['PFM', 'روکش خلفی', 'پخ کاسپ عملکردی', 'شولدر', 'چمفر', 'Posterior Crown'],
    images: ['img-cand-026-fp-posterior-pfm', 'img-fp-ceramic-crown-prep', 'img-fp-finish-lines-svg', 'img-fp-prep-comparison-svg'],
    referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
    relatedTaskIds: ['fp-instruments-principles', 'fp-anterior-all-ceramic', 'fp-bridge-provisional-die'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  {
    id: 'fp-bridge-provisional-die',
    slug: 'three-unit-bridge-prep-impression-and-provisional-crown',
    categoryId: 'cat-fixed-prosthodontics',
    titleFa: 'تراش هم‌محور اباتمنت‌های بریج سه‌واحدی، قالب‌گیری PVS و ساخت روکش موقت',
    titleEn: '3-Unit FPD Abutment Alignment, PVS Impression, Die & Provisional Restoration',
    shortDescription:
      'هم‌راستا کردن مسیر نشست دو پایه بریج، قالب‌گیری الاستومری دقیق با رترکشن، تهیه کست با دای تفکیک‌پذیر Type IV و ساخت بریج موقت اکریلیک.',
    fullIntroduction:
      'هر دو پایه بریج سه‌واحدی باید یک مسیر نشست مشترک بدون آندرکات زاویه‌ای داشته باشند. پس از هم‌محوری کامل، دانشجو مراحل رترکشن، قالب‌گیری PVS، تهیه دای گچی قابل تفکیک و ساخت بریج موقت اکریلیک با امبراژور باز را اجرا می‌کند.',
    educationalRelevance:
      'این تمرین کل زنجیره پروتز ثابت را از تراش پایه‌ها تا تحویل قالب و رستوریشن موقت به هم پیوند می‌دهد.',
    difficulty: 'advanced',
    estimatedDuration: '۱۵۰ تا ۱۸۰ دقیقه',
    modelRequirement: 'تایپودونت دارای فضای بی‌دندانی یک‌واحدی با ماسک لثه‌ای در سر فانتوم',
    toothSpecification: 'دو پایه مجاور ناحیه بی‌دندانی (پرمولر و مولر)',
    learningObjectives: [
      'هم‌راستا کردن دو اباتمنت در دید تک‌چشمی بدون آندرکات بین‌اباتمنتی',
      'قراردادن نخ رترکشن و اجرای قالب‌گیری دقیق PVS (Putty-Wash)',
      'تهیه کست اصلی با پین دای قابل تفکیک از دای‌استون Type IV و تریم زیر مارجین (Ditching)',
      'ساخت بریج موقت اکریلیک با تطابق مارجینال و امبراژور باز',
    ],
    prerequisites: ['تسلط بر تراش روکش قدامی و خلفی', 'آشنایی با اختلاط PVS و دای‌استون'],
    requiredInstruments: [
      'ست فرزهای تراش پروتز ثابت و آینه بزرگ دهانی',
      'پکر نخ رترکشن و سرنگ تزریق لایت‌بادی',
      'تری استاک، کاسه و اسپاتول گچ، فرزهای کاربیدی تریم اکریل و دیسک پرداخت',
    ],
    requiredMaterials: [
      'پوتی و لایت‌بادی PVS، نخ رترکشن و وازلین/جداکننده',
      'رزین اکریلیک خودسخت‌شونده، گچ Type IV و سمان موقت',
    ],
    instrumentIds: ['inst-crown-prep-burs', 'inst-provisional-trimming', 'inst-rubber-bowl-mixing', 'inst-dental-mirror'],
    materialIds: ['mat-elastomer-pvs', 'mat-dental-gypsum', 'mat-acrylic-self-heat', 'mat-retraction-cord', 'mat-zinc-phosphate-luting'],
    preparation: [
      'گرفتن ایندکس سیلیکونی پیش از تراش در صورت وجود پونتیک مومی برای ساخت موقت.',
      'تعیین محور نشست میانگین بین دو پایه.',
    ],
    conceptualOverview:
      'هم‌محوری دو پایه در بریج با نگاه تک‌چشمی مستقیم از بالا تایید می‌شود؛ هر دو خط پایان ۳۶۰ درجه باید هم‌زمان در یک زاویه دیده شوند.',
    sections: [
      {
        id: 'fp-br-sec-alignment',
        titleFa: 'اصول هم‌محوری پایه‌های بریج و معیارهای قالب PVS',
        titleEn: 'Path of Insertion Alignment & PVS Impression Inspection',
        content:
          'در قالب PVS موفق، ۳۶۰ درجه خط پایان هر دو پایه بدون حباب و پارگی همراه با ناحیه پونتیک بی‌دندانی به وضوح ثبت می‌شود.',
        referenceIds: ['ref-rosenstiel-6e', 'ref-shillingburg-4e'],
      },
    ],
    steps: [
      {
        id: 'fp-br-step-1',
        order: 1,
        titleFa: 'تراش دو پایه و هم‌راستاسازی مسیر نشست مشترک',
        titleEn: 'Dual Abutment Preparation & Common Path Alignment',
        explanation:
          'پایه اول را بتراشید و محور فرز در پایه دوم را دقیقاً هم‌راستا با پایه اول تنظیم کنید.',
        substeps: [
          'استفاده از آینه و پروب برای انتقال زاویه بین دو پایه.',
          'چک هم‌زمان دو پایه با دید تک‌چشمی از بالا.',
        ],
        importantNotes: ['نبود دید هم‌زمان نشانه آندرکات بین‌اباتمنتی است.'],
        qualityChecks: ['هر دو خط پایان به‌طور هم‌زمان در دید تک‌چشمی دیده می‌شوند.'],
        imageIds: ['img-fp-path-taper-svg'],
        referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
      },
      {
        id: 'fp-br-step-2',
        order: 2,
        titleFa: 'رترکشن و قالب‌گیری دقیق استومری (PVS)',
        titleEn: 'Cord Packing & PVS Impression',
        explanation:
          'نخ رترکشن را قرار دهید، لایت‌بادی را دور مارجین تزریق کنید و تری حاوی پوتی را ثابت بنشانید.',
        substeps: [
          'تزریق پیوسته لایت‌بادی با نوک سرنگ درون ماده برای حذف حباب.',
          'نگه‌داشتن ثابت تری تا پایان ست‌شدن کامل با دستکش نیتریل.',
        ],
        importantNotes: ['جابه‌جایی تری حین ست‌شدن باعث اعوجاج برگشت‌ناپذیر قالب می‌شود.'],
        qualityChecks: ['خط پایان هر دو پایه بدون حباب و پارگی در قالب دیده می‌شود.'],
        imageIds: ['img-lab-typodont-model'],
        referenceIds: ['ref-rosenstiel-6e', 'ref-phillips-13e'],
      },
      {
        id: 'fp-br-step-3',
        order: 3,
        titleFa: 'ریختن کست اصلی با Type IV و Ditching دای',
        titleEn: 'Type IV Die Stone Pouring & Ditching',
        explanation:
          'قالب را با گچ دای‌استون روی ویبراتور بریزید، پایه‌ها را برش بزنید و حاشیه زیر خط پایان دای را تمیز کنید.',
        substeps: [
          'ریختن آرام دای‌استون از یک گوشه بدون حبس هوا.',
          'تریم زیر فینیش لاین بدون ساییدن لبه مارجین.',
        ],
        importantNotes: ['خود خط پایان هرگز نباید با فرز تریم ساییده شود.'],
        qualityChecks: ['دای‌ها بدون لقی در پایه می‌نشینند و خط پایان کاملاً مشخص است.'],
        imageIds: ['img-mat-gypsum-alginate-svg'],
        referenceIds: ['ref-rosenstiel-6e', 'ref-phillips-13e'],
      },
      {
        id: 'fp-br-step-4',
        order: 4,
        titleFa: 'ساخت روکش/بریج موقت اکریلیک و تریم و پالیش نهایی',
        titleEn: 'Provisional Bridge Fabrication, Trimming & Cementation',
        explanation:
          'بریج موقت اکریلیک را با ایندکس بسازید، اضافات مارجین را بتراشید، امبراژورها را باز کنید و پالیش نمایید.',
        substeps: [
          'پمپینگ مکرر در مرحله لاستیکی برای جلوگیری از قفل شدن اکریل روی پایه‌ها.',
          'تریم دقیق مارجین با فرز کاربیدی و بازکردن امبراژور جینجیوال اطراف پونتیک.',
        ],
        importantNotes: ['جا ماندن اکریل تا سخت‌شدن کامل بدون برداشتن مکرر، آن را روی مدل قفل می‌کند.'],
        qualityChecks: ['تطابق مارجینال دقیق، امبراژور باز، اکلوژن متعادل و سطح براق.'],
        imageIds: ['img-fp-path-taper-svg'],
        referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
      },
    ],
    checkpoints: [
      {
        id: 'fp-br-cp-1',
        title: 'آزمون هم‌محوری مشترک دو اباتمنت',
        description: 'با دید تک‌چشمی دو خط پایان هر دو پایه هم‌زمان رویت می‌شوند.',
        relatedStepIds: ['fp-br-step-1'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
      {
        id: 'fp-br-cp-2',
        title: 'بازبینی تطابق حاشیه‌ای و امبراژور بریج موقت',
        description: 'مارجین‌ها هم‌تراز خط پایان و امبراژورهای جینجیوال باز و تمیز هستند.',
        relatedStepIds: ['fp-br-step-4'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
    ],
    commonMistakes: [
      {
        id: 'fp-br-mk-1',
        title: 'تفاوت محور تراش بین دو پایه',
        cause: 'تراش جداگانه هر پایه بدون مقایسه زاویه با پایه مقابل.',
        whyItMatters: 'بریج یک‌تکه روی هر دو پایه هم‌زمان نمی‌نشیند.',
        prevention: 'دیواره نزدیک پایه دوم را با مرجع قراردادن محور پایه اول بتراشید.',
        relatedStepIds: ['fp-br-step-1'],
        referenceIds: ['ref-shillingburg-4e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'fp-br-ev-1',
        title: 'کیفیت اباتمنت‌ها، قالب PVS، دای و بریج موقت',
        acceptanceThreshold: 'هم‌محوری بدون آندرکات، قالب PVS بی‌حباب، دای دقیق و بریج موقت با تطابق مارجینال و امبراژور باز.',
        rejectionCriteria: 'عدم نشست هم‌زمان، حباب مارجین در قالب، شکستن دای یا موقت نامنطبق.',
        referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
      },
    ],
    completionIndicators: ['ارائه دو اباتمنت هم‌محور، قالب PVS تاییدشده، دای Type IV و بریج موقت پالیش‌شده'],
    deliverables: [
      {
        id: 'fp-br-del-1',
        title: 'قالب PVS دو پایه + کست دای تفکیک‌پذیر + بریج موقت پالیش‌شده',
        description: 'تحویل مجموعه سه‌گانه آماده ارزیابی استاد.',
        requiredCount: 1,
        criteria: ['ثبت کامل مارجین ۳۶۰ درجه', 'نشست دقیق دای‌ها', 'مارجین و امبراژور تمیز موقت'],
        isMandatory: true,
        relatedStepIds: ['fp-br-step-2', 'fp-br-step-3', 'fp-br-step-4'],
      },
    ],
    sampleCountPolicy: 'اجرای یک بریج سه‌واحدی خلفی و یک دست روکش موقت در برنامه پره‌کلینیک معمول است.',
    institutionalVariationNote: 'روش ساخت دای (پین‌دکس یا تری اکولوسال) تابع تجهیزات آزمایشگاه بخش است.',
    safetyNotice: 'کار با مونومر اکریلیک تنها با تهویه مناسب و عینک محافظ انجام شود.',
    glossary: [
      { termFa: 'مسیر نشست مشترک', termEn: 'Common Path of Insertion', definitionFa: 'جهت خطی واحدی که کل پروتز بریج بدون گیر جانبی روی تمام پایه‌ها جا می‌گیرد.' },
      { termFa: 'تراش زیرخطی دای', termEn: 'Die Ditching', definitionFa: 'برداشتن گچ اضافه بلافاصله زیر خط پایان روی دای گچی برای وضوح لبه.' },
    ],
    keywords: ['بریج', 'پروتز ثابت', 'قالب PVS', 'دای گچی', 'روکش موقت', 'FPD', 'Provisional'],
    images: ['img-cand-027-fp-bridge-die', 'img-fp-path-taper-svg', 'img-lab-typodont-model', 'img-mat-gypsum-alginate-svg'],
    referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e', 'ref-phillips-13e'],
    relatedTaskIds: ['fp-posterior-pfm-crown', 'mat-elastomer-waxes-acrylic', 'mat-alginate-gypsum'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
];
