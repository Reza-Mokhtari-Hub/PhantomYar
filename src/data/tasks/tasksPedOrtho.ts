import type { PracticalTask } from '@/src/types/content';

/**
 * Practical phantom exercises for:
 * - 08. Pediatric Dentistry (دندانپزشکی کودکان): 3 tasks
 * - 09. Orthodontics (ارتودنسی): 3 tasks
 */
export const TASKS_PED_ORTHO: PracticalTask[] = [
  {
    id: 'ped-morphology-cavity',
    slug: 'pediatric-primary-tooth-morphology-and-class-ii-prep',
    categoryId: 'cat-pediatric-dentistry',
    titleFa: 'ویژگی‌های مورفولوژیک دندان‌های شیری و تراش محافظه‌کارانه حفره کلاس II در مولر شیری',
    titleEn: 'Primary Molar Morphology & Conservative Class II Cavity Preparation',
    shortDescription:
      'بررسی تفاوت‌های آناتومیک دندان‌های شیری و دائمی (پالپ بزرگ، شاخ پالپ برجسته مزیوباکال و انقباض سرویکال) و تراش حفره کلاس II محافظه‌کارانه با کف صعودی/گام پله‌ای و ایستموس باریک.',
    fullIntroduction:
      'دندان‌های شیری صرفاً نسخه کوچک‌شده دندان‌های دائمی نیستند؛ ضخامت مینا و عاج در آن‌ها تقریباً نصف دندان دائمی است، شاخ‌های پالپ (به‌ویژه مزیوباکال در مولر اول شیری) بسیار به سطح اکلوزال نزدیک‌اند و تاج دارای برجستگی شدید سرویکالی و تماس‌های پروگزیمال پهن و مسطح (Flat Contact) است. نادیده گرفتن این نکات در تراش فانتوم بلافاصله به پالپ اکسپوژر منجر می‌شود.',
    educationalRelevance:
      'توانایی تنظیم عمق بسیار محافظه‌کارانه (۱٫۲ تا ۱٫۵ م‌م)، عرض ایستموس باریک (حدود یک‌سوم فاصله بین کاسپی) و تیزنبودن خط زاویه اکزیوپالپال در مولر شیری، پیش‌نیاز ترمیم موفق آمالگام و رزین کودکان است.',
    difficulty: 'intermediate',
    estimatedDuration: '۹۰ دقیقه',
    modelRequirement: 'تایپودونت دندانپزشکی کودکان دارای ۲۰ دندان شیری (معمولاً مولر اول یا دوم شیری پایین مثل ۸۴ یا ۸۵)',
    toothSpecification: 'مولر اول یا دوم شیری پایین (دندان ۸۴/۷۴ یا ۸۵/۷۵ در سیستم FDI)',
    learningObjectives: [
      'نام‌گذاری صحیح ۲۰ دندان شیری در سیستم FDI (کدهای ۵۱–۸۵) و سیستم حروفی یونیورسال (A تا T)',
      'تشخیص تفاوت‌های آناتومیک کلیدی: سقف نازک مینا، شاخ پالپ مزیوباکال بالا، قوس شدید سرویکالی و ریشه‌های باز و کشیده',
      'تراش حفره کلاس II مولر شیری با فرز #330 با عمق ۱٫۲ تا ۱٫۵ میلی‌متر (۰٫۵ م‌م داخل عاج) و عرض ایستموس حدود یک‌سوم فاصله بین کاسپی',
      'شکل‌دهی باکس پروگزیمال با دیواره‌های باکال و لینگوال همگرا به اکلوزال، صافی کف جینجیوال بالای انقباض سرویکالی و ماتریکس‌بندی مناسب کودکان',
    ],
    prerequisites: ['تسلط بر تراش کلاس II دندان دائمی و شناخت مورفولوژی دندان شیری'],
    requiredInstruments: [
      'فرز کاربیدی #330 یا #245 مینی، توربین، آینه و پروب پریو مدرج',
      'نوار ماتریکس T-Band یا ماتریکس‌بند کودک و وج کوچک',
    ],
    requiredMaterials: [
      'دندان مولر شیری تایپودونت (D یا E)، گلاس‌آینومر یا آمالگام/کامپوزیت آموزشی',
    ],
    instrumentIds: ['inst-high-low-handpiece', 'inst-dental-mirror', 'inst-explorer', 'inst-sectional-matrix'],
    materialIds: ['mat-typodont-resin-teeth', 'mat-glass-ionomer', 'mat-resin-composite'],
    preparation: [
      'مطالعه موقعیت برجسته‌ترین شاخ پالپ در مولر اول شیری (شاخ مزیوباکال) پیش از شروع تراش.',
      'حفاظت سطح پروگزیمال دندان شیری مجاور با نوار فلزی نازک و وج کوچک.',
    ],
    conceptualOverview:
      'در مولر شیری، خط لثه در سطح باکال یک برجستگی بارز سرویکالی (Cervical Ridge) دارد و زیر آن تاج ناگهان باریک می‌شود. اگر کف جینجیوال باکس پروگزیمال را بیش‌ازحد پایین ببرید، کف حفره از داخل به بیرون سوراخ می‌شود یا پایه مینا از بین می‌رود.',
    sections: [
      {
        id: 'ped-mc-sec-diff',
        titleFa: 'تفاوت‌های بحرانی حفره کلاس II در مولر شیری نسبت به مولر دائمی',
        titleEn: 'Primary vs. Permanent Molar Cavity Design',
        content:
          'عمق پالپال در مولر شیری حدود ۱٫۲ تا ۱٫۵ م‌م (۰٫۵ م‌م زیر DEJ) است؛ فرز #330 طول سر ۱٫۵ میلی‌متر دارد و راهنمای طبیعی عمق محسوب می‌شود. تمام زوایای داخلی باید کاملاً مدور باشند و دیواره محوری (Axial Wall) انحنای محدب سطح بیرونی را دنبال کند تا به پالپ نزدیک نشود.',
        referenceIds: ['ref-mcdonald-11e', 'ref-wheelers-11e'],
      },
    ],
    steps: [
      {
        id: 'ped-mc-step-1',
        order: 1,
        titleFa: 'شناسایی دندان هدف در سیستم FDI و مرور نقشه پالپ دندان شیری',
        titleEn: 'Primary Tooth Numbering & Pulp Horn Mapping',
        explanation:
          'جدول دندان‌های شیری را با مدل تایپودونت کودکان مطابقت دهید و برجستگی کاسپ مزیوباکال و انقباض سرویکالی مولر شیری را لمس و مشاهده نمایید.',
        substeps: [
          'تطبیق کدهای FDI (ربع ۵ تا ۸) و حروف یونیورسال (A–T).',
          'پیش‌بینی عمق مجاز حفره با مقایسه اندازه سر فرز #330.',
        ],
        importantNotes: ['در مولر اول شیری پایین، شاخ پالپ مزیوباکال بسیار بزرگ و نزدیک سطح است؛ ایستموس را عمیق یا پهن به سمت باکال نبرید.'],
        qualityChecks: ['شماره‌گذاری درست و آگاهی کامل از مرز خطر شاخ پالپ.'],
        imageIds: ['img-ped-primary-chart-svg', 'img-m35-079-primary-max-1st-molar-specimen'],
        referenceIds: ['ref-mcdonald-11e'],
      },
      {
        id: 'ped-mc-step-2',
        order: 2,
        titleFa: 'بازکردن طرح اکلوزال محافظه‌کارانه با فرز #330',
        titleEn: 'Conservative Occlusal Outline with #330 Pear Bur',
        explanation:
          'با فرز گلابی‌شکل #330 در شیار مرکزی وارد شوید و طرح حفره را در عمق ۱٫۲ تا ۱٫۵ م‌م و پهنای محدود (یک‌سوم فاصله کاسپ‌ها) شکل دهید و برجستگی‌های عرضی سالم را در صورت نبود پوسیدگی حفظ کنید.',
        substeps: [
          'ایجاد دم‌چلچله‌ای ملایم در شیار مقابل برای گیر مکانیکی در ترمیم آمالگام و حفظ دیواره مارجینال مقابل.',
          'گرد کردن خط تلاقی دیواره‌ها بدون زوایای تیز داخلی.',
        ],
        importantNotes: ['تخریب ستیغ مایل در مولر دوم شیری بالا (Oblique Ridge) بدون دلیل، تاج را به شدت تضعیف می‌کند.'],
        qualityChecks: ['عمق ۱٫۲–۱٫۵ م‌م یکنواخت و پهنای ایستموس باریک و دقیق.'],
        imageIds: ['img-ped-ssc-space-svg'],
        referenceIds: ['ref-mcdonald-11e'],
      },
      {
        id: 'ped-mc-step-3',
        order: 3,
        titleFa: 'شکل‌دهی باکس پروگزیمال با کنترل کف جینجیوال و دیواره‌های همگرا',
        titleEn: 'Proximal Box Preparation Above the Cervical Constriction',
        explanation:
          'با حرکت پاندولی ظریف فرز #330، باکس پروگزیمال را باز کنید به‌طوری‌که تماس‌های باکال و لینگوال به اندازه عبور نوک سوند باز شوند، کف جینجیوال صاف و بالای انقباض سرویکال بماند و دیواره محوری موازی سطح بیرونی محدب باشد.',
        substeps: [
          'پخ‌زدن (گرد کردن) خط زاویه اکزیوپالپال (Axio-pulpal Line Angle) با فرز یا بیلچه.',
          'حفاظت کامل از سطح مجاور تاج مولر همسایه.',
        ],
        importantNotes: ['در دندان شیری به دلیل انحنای شدید سطح سرویکال، از پخ‌زدن (Bevel) در کف جینجیوال هنگام ترمیم آمالگام پرهیز کنید؛ مینای لبه جینجیوال باید حمایت عاجی داشته باشد.'],
        qualityChecks: ['کف جینجیوال در حد زیر تماس (بدون ورود عمیق به سرویکس)، همگرایی ملایم دیواره‌ها و سلامت دندان کناری.'],
        imageIds: ['img-op-class-ii-box-svg', 'img-m35-079-primary-class2-columbia', 'img-m35-079-primary-class2-clinical'],
        referenceIds: ['ref-mcdonald-11e', 'ref-sturdevant-7e'],
      },
      {
        id: 'ped-mc-step-4',
        order: 4,
        titleFa: 'نصب ماتریکس T-Band و ترمیم مدل با گلاس‌آینومر یا کامپوزیت/آمالگام',
        titleEn: 'T-Band Matrix Adaptation & Primary Tooth Restoration',
        explanation:
          'نوار T-Band متناسب با تاج کوتاه شیری را ببندید و با وج کوچک تثبیت کنید؛ سپس حفره را طبق استاندارد ماده ترمیمی پر کرده و کانتور مارجینال ریج و اکلوژن را بازسازی نمایید.',
        substeps: [
          'تنظیم ارتفاع نوار تنها ۱ میلی‌متر بالای مارجینال ریج مجاور.',
          'حذف اضافات مارجین و کنترل اکلوژن پس از برداشتن ماتریکس.',
        ],
        importantNotes: ['برای تایپودونت شیری با پوسیدگی عمیق شبیه‌سازی‌شده، درک زمان کاربرد گلاس‌آینومر رزین‌مودیفاید و کامپوزیت حائز اهمیت است.'],
        qualityChecks: ['تماس پروگزیمال محکم، نداشتن پله جینجیوال و ارتفاع مناسب مارجینال ریج.'],
        imageIds: ['img-ped-primary-chart-svg'],
        referenceIds: ['ref-mcdonald-11e'],
      },
    ],
    checkpoints: [
      {
        id: 'ped-mc-cp-1',
        title: 'کنترل عمق پالپال و حفظ انقباض سرویکال در باکس پروگزیمال',
        description: 'عمق پالپال حدود ۱٫۵ م‌م و کف جینجیوال فاقد سوراخ‌شدگی بیرون در طوق دندان است.',
        relatedStepIds: ['ped-mc-step-2', 'ped-mc-step-3'],
        referenceIds: ['ref-mcdonald-11e'],
      },
    ],
    commonMistakes: [
      {
        id: 'ped-mc-mk-1',
        title: 'گسترش بیش‌ازحد عمقی کف جینجیوال و عبور از ناحیه انقباض سرویکالی',
        cause: 'ادامه دادن باکس پروگزیمال به سمت پایین با الگوی دندان دائمی.',
        whyItMatters: 'به علت باریک‌شدن ناگهانی تاج شیری در سرویکس، کف جینجیوال محو می‌شود و هیچ مینایی زیر دیواره باقی نمی‌ماند.',
        prevention: 'توقف کف جینجیوال بلافاصله پس از آزادشدن تماس با دندان مجاور (حدود ۰٫۵ م‌م).',
        relatedStepIds: ['ped-mc-step-3'],
        referenceIds: ['ref-mcdonald-11e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'ped-mc-ev-1',
        title: 'محافظه‌کاری حفره، گردی زاویه اکزیوپالپال و تطبیق ماتریکس T-Band',
        acceptanceThreshold: 'عمق ۱٫۲–۱٫۵ م‌م، ایستموس یک‌سوم پهنای کاسپی، بدون آسیب به دندان همسایه و ترمیم بدون اورهنگ.',
        rejectionCriteria: 'اکسپوژر پالپ شبیه‌سازی‌شده یا از بین رفتن دیواره‌های پروگزیمال.',
        referenceIds: ['ref-mcdonald-11e'],
      },
    ],
    deliverables: [
      {
        id: 'ped-mc-del-1',
        title: 'مولر شیری مدل دارای تراش کلاس II و ترمیم نهایی با T-Band',
        description: 'تحویل مرحله تراش حفره برای تایید عمق و سپس تحویل ترمیم پرداخت‌شده به استاد بخش کودکان.',
        requiredCount: 1,
        criteria: ['ابعاد محافظه‌کارانه', 'کف جینجیوال سالم', 'تماس پروگزیمال بدون پله'],
        isMandatory: true,
        relatedStepIds: ['ped-mc-step-3', 'ped-mc-step-4'],
      },
    ],
    keywords: ['دندان شیری', 'فرز 330', 'T-Band', 'کلاس II کودکان', 'Primary Molar'],
    images: ['img-cand-079-ped-molar-morphology', 'img-b9-079-primary-max-1st-molar', 'img-b9-079-primary-molars-set', 'img-ped-primary-chart-svg', 'img-ped-ssc-space-svg', 'img-op-class-ii-box-svg', 'img-m35-079-primary-max-1st-molar-specimen', 'img-m35-079-primary-class2-columbia', 'img-m35-079-primary-class2-clinical'],
    referenceIds: ['ref-mcdonald-11e', 'ref-wheelers-11e', 'ref-sturdevant-7e'],
    relatedTaskIds: ['ped-ssc-crown-prep', 'ped-pulp-space-maintainer', 'op-class-ii-proximal-box'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  {
    id: 'ped-ssc-crown-prep',
    slug: 'pediatric-stainless-steel-crown-preparation-and-adaptation',
    categoryId: 'cat-pediatric-dentistry',
    titleFa: 'تراش، انتخاب، برش، کانتورینگ و کریپینگ روکش استیل ضدزنگ (SSC) در مولر شیری',
    titleEn: 'Stainless Steel Crown (SSC) Tooth Preparation, Contouring & Crimping',
    shortDescription:
      'آماده‌سازی مولر شیری برای روکش پیش‌ساخته SSC (کاهش اکلوزال ۱–۱٫۵ م‌م، بازکردن پروگزیمال بدون شولدر، حفظ آندرکات باکوسرویکال)، انتخاب سایز، کوتاه‌کردن، کانتور و کریپ لبه سرویکال.',
    fullIntroduction:
      'تراش روکش استیل ضدزنگ (Stainless Steel Crown) در دندانپزشکی کودکان کاملاً با تراش روکش پروتز ثابت بزرگسالان متفاوت است: در SSC نیازی به خط پایان شولدر یا چمفر نیست و دیواره باکال و لینگوال معمولاً تراش نمی‌خورند (یا فقط زوایای تیز خطی گرد می‌شوند)، زیرا انحنای طبیعی برجستگی سرویکالی باکال (Cervical Bulge) گیر مکانیکی اصلی روکش انعطاف‌پذیر SSC را تامین می‌کند.',
    educationalRelevance:
      'ساخت پله (Ledge) در پروگزیمال مانع نشست روکش می‌شود و تیز ماندن لبه بریده‌شده SSC بدون کریپینگ و پالیش به لثه آسیب می‌زند؛ این تمرین تمام نکات ظریف Snap Fit را آموزش می‌دهد.',
    difficulty: 'intermediate',
    estimatedDuration: '۱۱۰ دقیقه',
    modelRequirement: 'تایپودونت دندان‌های شیری + جعبه کیت روکش‌های پیش‌ساخته استیل مولرهای شیری (سایز ۲ تا ۷)',
    toothSpecification: 'مولر اول یا دوم شیری پایین در قوس کامل تایپودونت کودکان',
    learningObjectives: [
      'کاهش یکنواخت سطح اکلوزال به اندازه ۱ تا ۱٫۵ میلی‌متر با پیروی از شیب طبیعی کاسپ‌ها',
      'باز کردن کامل تماس‌های مزیال و دیستال با فرز سوزنی نازک و ایجاد خط پایان پرمانند (Feather-Edge) بدون هیچ‌گونه پله',
      'حفظ برجستگی باکوسرویکال برای قفل مکانیکی و گرد کردن تمام ۸ خط زاویه خطی تاج',
      'انتخاب کوچک‌ترین سایز SSC مناسب و انجام برش ارتفاع، کانتورینگ با انبر #114، کریپینگ لبه با انبر #800-417 و پولیش مارجین تا صدای Snap Fit',
    ],
    prerequisites: ['آشنایی با مورفولوژی مولرهای شیری و تفاوت تاج شیری با دائمی'],
    requiredInstruments: [
      'فرز الماسی فوتبال یا #169L / فلیم و فرز سوزنی نازک برای پروگزیمال، توربین',
      'قیچی خمیده برش تاج فلزی (Crown & Collar Scissors)',
      'انبر کانتورینگ (#114 Ball-and-Socket) و انبر کریپینگ (#800-417)، ویل ساینده سبز و رابر پرداخت فلز',
    ],
    requiredMaterials: [
      'مولر شیری تایپودونت، روکش استیل ضدزنگ (SSC) با سایز متناسب',
      'سمان گلاس‌آینومر (GIC) یا RMGI برای سمان‌کردن آزمایشگاهی',
    ],
    instrumentIds: ['inst-ssc-crimping-pliers', 'inst-high-low-handpiece', 'inst-dental-mirror'],
    materialIds: ['mat-typodont-resin-teeth', 'mat-zinc-phosphate-luting', 'mat-glass-ionomer'],
    preparation: [
      'اندازه‌گیری پهنای مزیودیستال مولر هدف پیش از تراش با پروب یا کولیس برای برآورد سایز روکش SSC.',
      'قرار دادن وج بین‌دندانی محافظ در سمت مجاور پیش از بازکردن تماس پروگزیمال.',
    ],
    conceptualOverview:
      'سه خطای اصلی که باعث نشست ناقص یا لقی SSC می‌شوند عبارتند از: ۱) وجود پله (Ledge) در زیر سطح لثه‌ای پروگزیمال؛ ۲) تراش بیش‌ازحد برجستگی باکال؛ ۳) کریپ نکردن (Crimping) لبه سرویکال روکش به داخل.',
    sections: [
      {
        id: 'ped-ssc-sec-prep',
        titleFa: 'اصول اختصاصی تراش مولر شیری برای SSC (تفاوت با روکش بزرگسال)',
        titleEn: 'Key Differences Between SSC and Adult Full Crown Preparation',
        content:
          'در تراش SSC دیواره‌های باکال و لینگوال به‌جز حذف برجستگی‌های بیش‌ازحد و گرد کردن زوایای تلاقی، تراش عمودی گسترده نمی‌خورند؛ خط پایان پروگزیمال باید با فرز سوزنی عمودی کاملاً بدون پله تا زیر شیار لثه (یا هم‌سطح لبه مدل) هموار شود تا تیغه نازک استیل عبور کند.',
        referenceIds: ['ref-mcdonald-11e'],
      },
    ],
    steps: [
      {
        id: 'ped-ssc-step-1',
        order: 1,
        titleFa: 'کاهش سطح اکلوزال (۱ تا ۱٫۵ میلی‌متر) هماهنگ با آناتومی کاسپ‌ها',
        titleEn: 'Occlusal Reduction Following Natural Cusp Planes',
        explanation:
          'ابتدا شیار عمق ۱ تا ۱٫۵ میلی‌متر در پیت‌ها و کاسپ‌های مولر شیری ایجاد کنید و سپس با پیروی از شیب‌های طبیعی کاسپ‌ها سطح اکلوزال را به‌طور یکنواخت کاهش دهید.',
        substeps: [
          'بررسی فضای ایجادشده با دندان مقابل در اکلوژن تایپودونت (باید حداقل ۱٫۵ م‌م فضای آزاد باشد).',
          'اجتناب از صاف کردن تخت سطح اکلوزال که موجب آسیب به شاخ پالپ مزیوباکال می‌شود.',
        ],
        importantNotes: ['تخت کردن افقی سطح اکلوزال، کوتاه‌شدن دیواره‌های محوری و کاهش گیر یا اکسپوژر پالپ را به دنبال دارد.'],
        qualityChecks: ['کاهش یکنواخت ۱٫۵ میلی‌متری و باز بودن اکلوژن با دندان مقابل.'],
        imageIds: ['img-ped-ssc-space-svg'],
        referenceIds: ['ref-mcdonald-11e'],
      },
      {
        id: 'ped-ssc-step-2',
        order: 2,
        titleFa: 'تراش سطوح مزیال و دیستال بدون پله و گرد کردن تمام زوایای تاج',
        titleEn: 'Ledge-Free Proximal Slice & Line-Angle Rounding',
        explanation:
          'با فرز سوزنی نازک الماسی در جهت باکال-لینگوال حرکت اره‌ای عمودی انجام دهید تا تماس مزیال و دیستال به‌کلی باز شود و نوک پروب بتواند بدون برخورد به پله، روان از خط پایان تراش عبور کند؛ سپس زوایای خطی اکلوزوباکی، اکلوزولینگوال و پروگزیموباکال را کاملاً گرد کنید.',
        substeps: [
          'لمس مداوم شیار زیرلثه‌ای پروگزیمال با سوند اکسپلورر تا از نبودن هرگونه پله (Ledge) اطمینان حاصل شود.',
          'حفظ کامل انحنای سرویکالی سطح باکال.',
        ],
        importantNotes: ['در مولر اول شیری، تنها برآمدگی شدید مزیوباکال در یک‌سوم اکلوزال کمی گرد می‌شود و برجستگی سرویکالی برای قفل روکش حفظ می‌گردد.'],
        qualityChecks: ['عبور آزاد سوند در پروگزیمال بدون پله، و نبود هیچ‌گونه گوشه تیز در سطوح تاج.'],
        imageIds: ['img-ped-ssc-space-svg'],
        referenceIds: ['ref-mcdonald-11e'],
      },
      {
        id: 'ped-ssc-step-3',
        order: 3,
        titleFa: 'انتخاب سایز روکش SSC، کوتاه‌کردن، کانتورینگ و کریپینگ',
        titleEn: 'Crown Selection, Trimming, Contouring & Cervical Crimping',
        explanation:
          'کوچک‌ترین سایزی که روی دندان می‌نشیند انتخاب کنید؛ اگر روکش بلند بود و مارجین روی لثه فشار می‌آورد لبه را با قیچی خمیده کوتاه کنید، دیواره را با انبر #114 به شکل بشکه‌ای کانتور دهید و با انبر کریپینگ مارجین را به داخل جمع کنید.',
        substeps: [
          'نشاندن روکش از سمت لینگوال به باکال تا لبه روی برجستگی باکال با صدای تق (Snap Fit) قفل شود.',
          'پرداخت کامل لبه بریده‌شده با ویل سبز و رابر پرداخت تا کوچک‌ترین تیزی روی لبه فلز نماند.',
        ],
        importantNotes: ['چک اکلوژن دندان‌های همسایه هنگام نشستن روکش بسیار مهم است؛ اگر دندان‌های مجاور در اکلوژن باز بمانند، روکش هنوز بلند است.'],
        qualityChecks: ['شنیده شدن صدای قفل مکانیکی (Snap Fit)، نشست تا ۰٫۵–۱ م‌م زیر لبه لثه مدل و اکلوژن متوازن.'],
        imageIds: ['img-ped-ssc-space-svg'],
        referenceIds: ['ref-mcdonald-11e'],
      },
      {
        id: 'ped-ssc-step-4',
        order: 4,
        titleFa: 'سمان‌کردن آزمایشگاهی SSC با گلاس‌آینومر و تمیزکردن اضافات',
        titleEn: 'Lab Cementation & Margin Excess Removal',
        explanation:
          'پس از تایید نشست و اکلوژن، دوسوم داخلی روکش را با سمان RMGI یا GIC خامه‌ای پر کنید، با فشار انگشت و بایت استیک روکش را تا انتها بنشانید و پس از سفت‌شدن اولیه، اضافات سمان را از سالکوس و بین دندان‌ها با سوند و نخ دندان گره‌دار پاک کنید.',
        substeps: [
          'خشک‌کردن کامل تاج مدل پیش از قرار دادن روکش آغشته به سمان.',
          'کنترل نهایی اکلوژن و تماس پروگزیمال با دندان مجاور.',
        ],
        importantNotes: ['باقیماندن تکه‌های سفت‌شده سمان داخل سالکوس بین‌دندانی مهم‌ترین علت التهاب لثه پس از SSC است.'],
        qualityChecks: ['روکش غیرمتحرک، دارای مهر حاشیه‌ای بسته، بدون اضافه سمان و اکلوژن هم‌تراز.'],
        imageIds: ['img-ped-ssc-space-svg'],
        referenceIds: ['ref-mcdonald-11e'],
      },
    ],
    checkpoints: [
      {
        id: 'ped-ssc-cp-1',
        title: 'آزمون نشست با Snap Fit و نبود پله پروگزیمال پیش از سمان‌کردن',
        description: 'روکش با فشار دست از جای خود در نمی‌آید، سوند لبه باز حس نمی‌کند و اکلوژن قوس مقابل بسته است.',
        relatedStepIds: ['ped-ssc-step-2', 'ped-ssc-step-3'],
        referenceIds: ['ref-mcdonald-11e'],
      },
    ],
    commonMistakes: [
      {
        id: 'ped-ssc-mk-1',
        title: 'ساختن پله پروگزیمال هنگام باز کردن تماس یا نچرخاندن کامل لبه با انبر کریپینگ',
        cause: 'کج‌گرفتن فرز به سمت وسط دندان به جای عمودی صاف، یا فراموش‌کردن انبر #800-417 پس از کوتاه‌کردن روکش.',
        whyItMatters: 'پله مانع نشست کامل روکش شده و نبود کریپینگ باعث ایجاد شکاف باز لثه‌ای و لق‌شدن روکش می‌شود.',
        prevention: 'تست حتمی نبود پله با سوند پیش از انتخاب روکش، و کاربرد انبر کریپینگ دور تا دور ۳۶۰ درجه مارجین.',
        relatedStepIds: ['ped-ssc-step-2', 'ped-ssc-step-3'],
        referenceIds: ['ref-mcdonald-11e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'ped-ssc-ev-1',
        title: 'کیفیت تطابق حاشیه‌ای SSC، اکلوژن و پاکسازی کامل سمان',
        acceptanceThreshold: 'نشست کامل با Snap Fit، لبه صاف و جمع‌شده زیر لثه مدل، اکلوژن صحیح و نبود اضافه سمان.',
        rejectionCriteria: 'لق‌بودن روکش، ایجاد تماس پیش‌رس (High Occlusion) یا لبه‌های تیز برنده.',
        referenceIds: ['ref-mcdonald-11e'],
      },
    ],
    deliverables: [
      {
        id: 'ped-ssc-del-1',
        title: 'تاج آماده مولر شیری (تایید پیش از سمان) و روکش SSC سمان‌شده نهایی در تایپودونت',
        description: 'ارائه دو مرحله کار: بازبینی تراش بدون پله و بازبینی نهایی روکش سمان‌شده.',
        requiredCount: 1,
        criteria: ['نبود پله پروگزیمال', 'تطابق دقیق حاشیه‌ای', 'اکلوژن سالم'],
        isMandatory: true,
        relatedStepIds: ['ped-ssc-step-2', 'ped-ssc-step-4'],
      },
    ],
    keywords: ['روکش استیل', 'SSC', 'کریپینگ', 'انبر 114', 'Stainless Steel Crown', 'Crimping'],
    images: ['img-cand-080-ped-ssc-crown', 'img-cand-080-ssc-typodont', 'img-p5-wm-ped-ssc-clinical', 'img-ped-ssc-space-svg', 'img-ped-primary-chart-svg'],
    referenceIds: ['ref-mcdonald-11e'],
    relatedTaskIds: ['ped-morphology-cavity', 'ped-pulp-space-maintainer'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  {
    id: 'ped-pulp-space-maintainer',
    slug: 'pediatric-pulpotomy-and-band-and-loop-space-maintainer',
    categoryId: 'cat-pediatric-dentistry',
    titleFa: 'شبیه‌سازی پالپوتومی دندان شیری و طراحی و ساخت فضانگهدار بند و لوپ',
    titleEn: 'Primary Tooth Pulpotomy Simulation & Band-and-Loop Space Maintainer',
    shortDescription:
      'برداشت کامل سقف اتاقک پالپ و پانسمان کف اتاقک در مولر شیری مصنوعی، تطبیق بند پیش‌ساخته روی مولر اباتمنت، خم‌کردن لوپ با سیم ۰٫۹ میلی‌متر بدون فشار به لثه و لحیم/تثبیت آزمایشگاهی.',
    fullIntroduction:
      'حفظ طول قوس دندانی شیری تا رویش دندان دائمی جانشین دو رکن اساسی در دندانپزشکی کودکان دارد: اول، نگهداری دندان‌های درگیر با درمان پالپ (مثل پالپوتومی درگیر شدن پالپ کرونالی با پالپ ریشه‌ای سالم) و دوم، در صورت از دست رفتن زودرس مولر شیری، ساخت فضانگهدار ثابت مثل «بند و لوپ» (Band and Loop) برای جلوگیری از مزیال‌شدن دندان‌های خلفی.',
    educationalRelevance:
      'در شبیه‌سازی آزمایشگاهی پالپوتومی، باقی‌ماندن سقف بالای شاخ‌های پالپ یا ورود فایل به کانال ریشه خطای اساسی است؛ در فضانگهدار نیز تماس لوپ با سطح دیستال کانین دقیقاً زیر نقطه تماس و فاصله ۱ میلی‌متری بازوها از لثه کلیدی است.',
    difficulty: 'advanced',
    estimatedDuration: '۱۲۰ دقیقه',
    modelRequirement: 'دندان مولر شیری شفاف/آموزشی دارای محفظه پالپ + کست گچی دارای فضای بی‌دندانی مولر اول شیری + بند استیل',
    toothSpecification: 'مولر شیری برای پالپوتومی و مولر اول دائمی یا مولر دوم شیری اباتمنت برای بند و لوپ',
    learningObjectives: [
      'حذف کامل سقف محفظه پالپ با فرز گرد و بدون تغییر یا سوراخ‌کردن کف اتاقک پالپ',
      'شبیه‌سازی جایگذاری پانسمان اتاقک پالپ (ZOE / MTA) و لایه پایه آماده برای SSC',
      'تطبیق و فست‌نشاندن بند استنلس‌استیل پیش‌ساخته روی دندان پایه در مدل/کست گچی',
      'خم‌کردن لوپ با سیم ۰٫۰۳۶ اینچ (۰٫۹ م‌م) که پهن‌تر از مسیر رویش دندان پرمولر، با فاصله ~۱ م‌م از لثه و مماس زیر نقطه تماس دندان قدامی باشد',
    ],
    prerequisites: ['آشنایی با آناتومی دندان شیری و کار با انبرهای خم‌کاری سیم'],
    requiredInstruments: [
      'فرز گرد الماسی/کاربیدی، اکسکاواتور قاشقی تیز و آمالگام کندانسور ظریف',
      'پنس بردز-بیک (#139) / سه شاخه و کاتر سخت سیم، پوشر بند (Band Pusher) و گیره تثبیت',
    ],
    requiredMaterials: [
      'مواد شبیه‌سازی پالپوتومی (پودر و مایع ZOE یا خمیر بیوسرامیک آزمایشگاهی)',
      'بند فلزی ارتودنسی/کودکان متناسب با کست، سیم استیل ۰٫۹ میلی‌متر (0.036") و موم ثابت‌کننده',
    ],
    instrumentIds: ['inst-high-low-handpiece', 'inst-ortho-pliers', 'inst-ssc-crimping-pliers'],
    materialIds: ['mat-zoe-formocresol-mta', 'mat-ortho-ss-wire', 'mat-baseplate-modeling-wax'],
    preparation: [
      'آماده‌سازی کست گچی دارای جای خالی مولر اول شیری و بررسی فضای باکولینگوال کافی برای رویش پرمولر زیرین.',
      'چک سایز بند فلزی متناسب با محیط طوق دندان اباتمنت.',
    ],
    conceptualOverview:
      'در ساخت فضانگهدار بند و لوپ، لوپ سیمی باید مثل یک اسب زین‌دار پهن حول فضای رویش باز بماند؛ اگر دو شاخه لوپ خیلی به هم نزدیک شوند، هنگام رویش پرمولر دائمی داخل لوپ گیر می‌کند. همچنین لبه جلویی لوپ نباید روی شیب سطح لینگوال کانین بلغزد و به داخل لثه فروبرود.',
    sections: [
      {
        id: 'ped-ps-sec-loop',
        titleFa: 'معیارهای طراحی بیومکانیکی لوپ فضانگهدار',
        titleEn: 'Biomechanics of the Band-and-Loop Wire Design',
        content:
          'سیم ۰٫۰۳۶ اینچ در دو سمت باکال و لینگوال به نیمه لثه‌ای-اکلوزالی بند جوش/لحیم می‌شود، حدود ۱ تا ۱٫۵ میلی‌متر با بافت نرم ریج فاصله می‌گیرد تا به لثه فرونرود، پهنای داخلی آن دست‌کم ۸ میلی‌متر است و بخش قدامی آن با انحنای ملایم دقیقاً زیر ناحیه تماس سطح دیستال دندان قدامی (کانین) تکیه می‌کند.',
        referenceIds: ['ref-mcdonald-11e', 'ref-proffit-6e'],
      },
    ],
    steps: [
      {
        id: 'ped-ps-step-1',
        order: 1,
        titleFa: 'برداشت کامل سقف محفظه پالپ و پاکسازی کرونالی در مدل پالپوتومی',
        titleEn: 'Complete Pulp Chamber Deroofing & Coronal Pulp Removal Simulation',
        explanation:
          'پس از دسترسی به سقف اتاقک پالپ، تمام سقف اتاقک را تا هم‌سطح شدن دیواره‌ها بردارید و بدون دست زدن به کانال‌های ریشه، محتوای شبیه‌سازی‌شده اتاقک کرونالی را با اکسکاواتور تیز خارج کنید.',
        substeps: [
          'بررسی دیواره‌های داخلی با سوند تا از نبودن لبه‌های معلق (Overhang) بر فراز شاخ‌های پالپ مطمئن شوید.',
          'اجتناب از تماس فرز با کف اتاقک پالپ (خطر پرفوریشن فورکیشن در مولرهای شیری بسیار بالاست).',
        ],
        importantNotes: ['در دندان شیری، ضخامت کف محفظه پالپ تا فورکیشن بسیار نازک است؛ از فرزهای غیرتیز یا سرعت پایین با کنترل کامل استفاده کنید.'],
        qualityChecks: ['کف اتاقک پالپ دست‌نخورده، تمام سقف برداشته شده و ورود مستقیم به اوریفیس‌ها دیده می‌شود.'],
        imageIds: ['img-ped-ssc-space-svg'],
        referenceIds: ['ref-mcdonald-11e'],
      },
      {
        id: 'ped-ps-step-2',
        order: 2,
        titleFa: 'پانسمان کف اتاقک پالپ با ZOE ضخیم و آماده‌سازی برای روکش',
        titleEn: 'Base Placement (ZOE / Bioceramic Putty) & Core Seal',
        explanation:
          'خمیر ZOE سفت یا بیوسرامیک آزمایشگاهی را با قوام غلیظ بدون وارد کردن فشار شدید روی اوریفیس‌ها قرار دهید و روی آن را با سمان پایه بپوشانید تا آماده تاج‌گذاری SSC شود.',
        substeps: [
          'تمیز کردن ذرات ZOE از دیواره‌های مینایی و عاجی تاج.',
          'تراکم ملایم و یکنواخت بدون حفره هوا روی کف اتاقک.',
        ],
        importantNotes: ['خمیر رقیق در تمرین باعث چسبندگی به ابزار و عدم ایجاد بستر یکپارچه می‌شود؛ پودر و مایع ZOE را به قوام بتونه‌ای سفت مخلوط کنید.'],
        qualityChecks: ['سیل یکنواخت کف محفظه و پاکیزگی دیواره‌های کرونالی.'],
        imageIds: ['img-ped-ssc-space-svg'],
        referenceIds: ['ref-mcdonald-11e'],
      },
      {
        id: 'ped-ps-step-3',
        order: 3,
        titleFa: 'تطبیق دقیق بند استیل روی مولر پایه در کست گچی',
        titleEn: 'Band Adaptation & Seating on the Abutment Molar Cast',
        explanation:
          'بند پیش‌ساخته را انتخاب کرده و با بند پوشر بر روی مولر اباتمنت کست بنشانید تا لبه اکلوزالی آن هم‌تراز یا ۰٫۵ م‌م زیر مارجینال ریج قرار گیرد و بدون لقی محکم شود.',
        substeps: [
          'اطمینان از نشست کامل بند بدون تداخل با اکلوژن دندان مقابل.',
          'علامت‌گذاری محل اتصال دو بازوی لوپ روی سطوح مزیوباکال و مزیولینگوال بند.',
        ],
        importantNotes: ['بند خیلی گشاد با تکیه صرف به سمان دوام نمی‌آورد و خیلی سریع جدا می‌شود.'],
        qualityChecks: ['تطابق محکم بند با دیواره‌های مولر و عدم تداخل با ریج‌های مجاور.'],
        imageIds: ['img-ped-ssc-space-svg'],
        referenceIds: ['ref-mcdonald-11e'],
      },
      {
        id: 'ped-ps-step-4',
        order: 4,
        titleFa: 'خم‌کردن لوپ با سیم ۰٫۹ م‌م و تثبیت آزمایشگاهی روی بند',
        titleEn: 'Bending & Adapting the 0.036" Stainless Steel Loop',
        explanation:
          'سیم ۰٫۹ میلی‌متری استیل را با انبر بردز-بیک خم کنید به‌گونه‌ای که دو بازوی موازی در دو سمت ریج به اندازه کافی باز باشند (حدود ۸ م‌م پهنا)، ۱ م‌م بالاتر از گچ لثه بمانند و قوس قدامی دقیقاً به سطح دیستال دندان قدامی زیر نقطه تماس بچسبد.',
        substeps: [
          'پهن و U-شکل بودن خم قدامی و مماس بودن دقیق با سطح دیستال دندان قدامی (بدون فرورفتن در بافت).',
          'ثابت کردن دو انتهای سیم روی بند با موم چسب یا خمیر تمرینی جهت بررسی و لحیم‌کاری لابراتواری (Soldering).',
        ],
        importantNotes: ['سیم نباید هیچ تماسی با مخاط ریج داشته باشد و نباید سد راه رویش پرمولر زیرین گردد.'],
        qualityChecks: ['فاصله ~۱ م‌م از ریج گچی، پهنای بازوی کافی و تماس دقیق و پایدار با دیستال دندان قدامی.'],
        imageIds: ['img-ped-ssc-space-svg', 'img-ortho-adams-svg'],
        referenceIds: ['ref-mcdonald-11e', 'ref-proffit-6e'],
      },
    ],
    checkpoints: [
      {
        id: 'ped-ps-cp-1',
        title: 'کنترل کف اتاقک پالپ سالم + پهنا و تکیه‌گاه قدامی لوپ فضانگهدار',
        description: 'عدم سوراخ‌شدگی کف پالپ و استقرار دقیق لوپ زیر تماس کانین با فاصله ۱ م‌م از لثه مدل تایید شد.',
        relatedStepIds: ['ped-ps-step-1', 'ped-ps-step-4'],
        referenceIds: ['ref-mcdonald-11e'],
      },
    ],
    commonMistakes: [
      {
        id: 'ped-ps-mk-1',
        title: 'چسباندن لوپ به لثه یا خم کردن بازوهای خیلی نزدیک به هم',
        cause: 'عدم درنظر گرفتن عرض تاج پرمولر جانشین و تکیه ندادن نوک لوپ بر نقطه تماس کانین.',
        whyItMatters: 'لوپ درون بافت لثه فرو می‌رود یا مانع رویش دندان دائمی زیرین می‌شود.',
        prevention: 'دو بازوی لوپ را در حدود پهنای باکولینگوال ریج باز نگه دارید و یک لایه موم ۱ م‌م حین ساخت زیر سیم قرار دهید.',
        relatedStepIds: ['ped-ps-step-4'],
        referenceIds: ['ref-mcdonald-11e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'ped-ps-ev-1',
        title: 'پاکیزگی حفره پالپوتومی و هندسه استاندارد فضانگهدار بند و لوپ',
        acceptanceThreshold: 'اتاقک پالپ بدون سقف و کف سالم + بند متناسب با لوپ پهن و بدون تماس با لثه مدل.',
        rejectionCriteria: 'پرفوریشن کف اتاقک پالپ یا فشار سیم لوپ روی لثه ریج.',
        referenceIds: ['ref-mcdonald-11e'],
      },
    ],
    deliverables: [
      {
        id: 'ped-ps-del-1',
        title: 'مدل پالپوتومی آماده پانسمان‌شده و مجموعه بند و لوپ موم‌کاری‌شده روی کست گچی',
        description: 'ارائه هر دو خروجی شبیه‌سازی به استاد بخش دندانپزشکی کودکان.',
        requiredCount: 1,
        criteria: ['کف پالپ دست‌نخورده', 'فاصله ۱ م‌م لوپ از ریج', 'تماس درست با دیستال دندان قدامی'],
        isMandatory: true,
        relatedStepIds: ['ped-ps-step-2', 'ped-ps-step-4'],
      },
    ],
    keywords: ['پالپوتومی', 'فضانگهدار', 'بند و لوپ', 'Pulpotomy', 'Space Maintainer', 'Band and Loop'],
    images: ['img-cand-081-ped-pulpotomy', 'img-ped-ssc-space-svg', 'img-ortho-adams-svg'],
    referenceIds: ['ref-mcdonald-11e', 'ref-proffit-6e'],
    relatedTaskIds: ['ped-ssc-crown-prep', 'ortho-wire-bending-appliances'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  // =========================================================
  // 09. ORTHODONTICS
  // =========================================================
  {
    id: 'ortho-cast-occlusion-analysis',
    slug: 'orthodontic-study-cast-and-space-analysis',
    categoryId: 'cat-orthodontics',
    titleFa: 'تحلیل کست مطالعاتی ارتودنسی، طبقه‌بندی مال‌اکلوژن انگل و محاسبه کمبود فضا',
    titleEn: 'Orthodontic Study Cast Analysis, Angle Classification & Space Analysis',
    shortDescription:
      'شناخت استاندارد تریم کست‌های ارتودنسی، تشخیص روابط مولری و کانینی کلاس I، II و III انگل، اندازه‌گیری اورجت، اوربایت، منحنی اسپی و آنالیز فضای قوس (Space Analysis / Bolton).',
    fullIntroduction:
      'تشخیص ارتودنتیک و برنامه‌ریزی درمان بدون بررسی سیستماتیک کست‌های مطالعاتی غیرممکن است. کست‌های ارتودنسی به شکل چندضلعی‌های متقارن (Angle-Trimmed) تریم می‌شوند به‌گونه‌ای که با قراردادن پشت کست‌ها روی میز، رابطه صحیح بین دو فک دقیقاً همانند دهان بیمار دیده شود.',
    educationalRelevance:
      'تمیز دادن روابط مولری و کانینی کلاس I، II (دیویژن ۱ و ۲) و III انگل و محاسبه دقیق اختلاف فضای موجود و فضای موردنیاز با کولیس نوک‌تیز، بنیاد تمام طراحی‌های پلاک متحرک و ثابت است.',
    difficulty: 'introductory',
    estimatedDuration: '۹۰ دقیقه',
    modelRequirement: 'مجموعه کست‌های مطالعاتی ارتودنسی (دارای مال‌اکلوژن‌های کلاس I، II و III) و کست مختلط',
    toothSpecification: 'قوس کامل بالا و پایین در کست‌های گچی ارتودنسی',
    learningObjectives: [
      'ارزیابی تقارن و زاویه‌دهی پایه کست مطالعاتی ارتودنسی (تماس هم‌زمان پشت دو کست در اکلوژن مرکزی)',
      'تشخیص دقیق رابطه مولری و کانینی در کلاس I، کلاس II دیویژن ۱ و ۲ و کلاس III انگل روی کست',
      'اندازه‌گیری دقیق اورجت (میلی‌متری افقی)، اوربایت (درصدی/میلی‌متری عمودی)، میدلاین و کراس‌بایت قدامی و خلفی',
      'اجرای آنالیز فضا (Space Available minus Space Required) با کولیس نوک‌تیز و سیم برنجی و مقایسه بولتون قدامی/کامل',
    ],
    prerequisites: ['آشنایی کامل با آناتومی تاج دندان‌ها و شماره‌گذاری FDI'],
    requiredInstruments: [
      'کولیس نوک‌تیز مدرج میلی‌متری (Boley Gauge / Divider) و خط‌کش پلاستیکی شفاف انعطاف‌پذیر',
      'مداد مکانیکی ظریف و فرم برگه آنالیز کست ارتودنسی',
    ],
    requiredMaterials: ['کست‌های مطالعاتی گچی کلاس I، II و III', 'سیم برنجی/سرب انعطاف‌پذیر برای اندازه‌گیری محیط قوس'],
    instrumentIds: ['inst-dental-mirror'],
    materialIds: ['mat-dental-gypsum', 'mat-alginate-impression'],
    preparation: [
      'بررسی سلامت لبه‌های کاسپ و نقاط تماس روی کست‌های گچی (پاک‌کردن حباب‌های احتمالی سطوح اکلوزال).',
      'قرار دادن دو کست روی سطح صاف پشت کست تا از تطابق اکلوژن طبیعی آن‌ها مطمئن شوید.',
    ],
    conceptualOverview:
      'فرمول بنیادین آنالیز فضا: فضای در دسترس (محیط قوس از مزیال مولر اول چپ تا مزیال مولر اول راست در ۴ تا ۶ سگمان مستقیم با کولیس) منهای فضای موردنیاز (مجموع بیشترین عرض مزیودیستال دندان‌های ۵ تا ۵). عدد منفی نشانگر کمبود فضا (Crowding) و عدد مثبت نشانگر فضای اضافی (Spacing) است.',
    sections: [
      {
        id: 'ortho-co-sec-angle',
        titleFa: 'معیارهای سه‌گانه طبقه‌بندی انگل (Angle’s Classification)',
        titleEn: 'Angle Molar & Canine Relationship Criteria',
        content:
          'در کلاس I کاسپ مزیوباکال مولر اول بالا در شیار مزیوباکال مولر اول پایین و نوک کانین بالا بین کانین و پرمولر اول پایین قرار می‌گیرد. در کلاس II قوس پایین دیستال‌تر است (دیویژن ۱ با اورجت زیاد و شیب لبیال ثنایا؛ دیویژن ۲ با شیب پالاتال سانترال‌ها و اوربایت عمیق). در کلاس III شیار مولر اول پایین مزیال‌تر از کاسپ مزیوباکال بالا قرار دارد.',
        referenceIds: ['ref-proffit-6e'],
      },
    ],
    steps: [
      {
        id: 'ortho-co-step-1',
        order: 1,
        titleFa: 'ارزیابی اکلوژن سه‌بعدی، تقارن قوس، میدلاین، اورجت و اوربایت',
        titleEn: '3D Occlusion Assessment, Midline, Overjet & Overbite',
        explanation:
          'کست‌ها را در سه نمای قدامی، جانبی و اکلوزالی بررسی کنید؛ انحراف میدلاین دندانی را به میلی‌متر، بیشترین اورجت افقی از لبه انسیزال ثنایای بالا تا سطح لبیال پایین و میزان پوشش عمودی (اوربایت) را اندازه‌گیری و ثبت کنید.',
        substeps: [
          'بررسی وجود کراس‌بایت خلفی یک‌طرفه یا دوطرفه و اپن‌بایت قدامی یا خلفی.',
          'اندازه‌گیری عمق منحنی اسپی (Curve of Spee) با خط‌کش صاف از لبه انسیزال پایین تا کاسپ دیستوباکال مولر دوم.',
        ],
        importantNotes: ['کاسپ مولر بالا نباید هنگام بستن کست روی میز پشت لبه‌ها با حباب گچ تماس کاذب داشته باشد.'],
        qualityChecks: ['تمام پارامترهای عرضی، عمودی و قدامی-خلفی با خط‌کش دقیق ثبت شده‌اند.'],
        imageIds: ['img-ortho-angle-i'],
        referenceIds: ['ref-proffit-6e'],
      },
      {
        id: 'ortho-co-step-2',
        order: 2,
        titleFa: 'تشخیص دقیق کلاس I، کلاس II (Div 1/2) و کلاس III انگل روی کست‌ها',
        titleEn: 'Diagnosing Angle Class I, II & III Relationships',
        explanation:
          'نمای پهلویی چپ و راست هر کست را با تصاویر مرجع انگل تطبیق دهید و هم رابطه مولرها و هم رابطه کانین‌ها را در سمت راست و چپ به صورت مجزا گزارش کنید.',
        substeps: [
          'تمیز دادن کلاس II کامل (Full-Cusp) از نیم‌کاسپ (End-to-End).',
          'توجه به امکان تفاوت کلاس سمت راست و سمت چپ (Subdivision در کلاس II و III).',
        ],
        importantNotes: ['در صورت کشیده شدن یا مزیال شدن مولر اول به علت پوسیدگی، رابطه کانینی راهنمای دقیق‌تری از وضعیت اسکلتی/دندانی است.'],
        qualityChecks: ['تشخیص صحیح کلاس مولری و کانینی راست و چپ روی هر سه نمونه کست.'],
        imageIds: ['img-ortho-angle-i', 'img-ortho-angle-ii', 'img-ortho-angle-iii'],
        referenceIds: ['ref-proffit-6e'],
      },
      {
        id: 'ortho-co-step-3',
        order: 3,
        titleFa: 'اندازه‌گیری فضای در دسترس و فضای موردنیاز با کولیس (Space Analysis)',
        titleEn: 'Arch Perimeter vs. Tooth Size Space Analysis',
        explanation:
          'پهنای مزیودیستال تک‌تک ۱۰ دندان قدامی تا پرمولر دوم را با نوک تیز کولیس اندازه‌گیری و جمع کنید؛ سپس طول قوس در دسترس را در ۴ تا ۶ قطعه خط مستقیم روی نقاط تماس ایده‌آل بسنجید و اختلاف را محاسبه نمایید.',
        substeps: [
          'نگهداری نوک‌های کولیس کاملاً عمود بر محور طولی هر دندان در بیشترین پهنای آن.',
          'تخمین فضای موردنیاز رویش کانین و پرمولرهای دائمی در کست‌های دندانی مختلط با جداول مویرز (Moyers) در صورت نیاز.',
        ],
        importantNotes: ['کولیس باید در نقاط تماس فرضی و روی قوس ایده‌آل حرکت کند نه روی دندان‌های کج و بیرون‌زده.'],
        qualityChecks: ['محاسبه دقیق Crowding یا Spacing به میلی‌متر (با خطای کمتر از ۰٫۵ م‌م).'],
        imageIds: ['img-ortho-angle-i'],
        referenceIds: ['ref-proffit-6e'],
      },
      {
        id: 'ortho-co-step-4',
        order: 4,
        titleFa: 'محاسبه نسبت بولتون (Bolton Tooth-Size Discrepancy)',
        titleEn: 'Anterior & Overall Bolton Ratio Calculation',
        explanation:
          'جمع عرض ۶ دندان قدامی پایین را بر جمع عرض ۶ دندان قدامی بالا تقسیم و در ۱۰۰ ضرب کنید (نسبت ایده‌آل قدامی ۷۷٫۲٪ و نسبت کل ۱۲تایی ۹۱٫۳٪) و در صورت اختلاف، فک دارای اضافه عرض دندانی را مشخص کنید.',
        substeps: [
          'مقایسه نتیجه به‌دست‌آمده با استانداردهای بولتون (Anterior 77.2% ± 1.65, Overall 91.3% ± 1.91).',
          'ثبت نتیجه نهایی آنالیز در برگه گزارش تشخیصی کست.',
        ],
        importantNotes: ['ناهمخوانی عرض لترال‌های بالا (Peg Lateral) شایع‌ترین علت اختلاف نسبت بولتون قدامی است.'],
        qualityChecks: ['تکمیل برگه تشخیص ارتودنسی شامل انگل، فضا و نسبت بولتون.'],
        imageIds: ['img-ortho-angle-ii', 'img-ortho-angle-iii'],
        referenceIds: ['ref-proffit-6e'],
      },
    ],
    checkpoints: [
      {
        id: 'ortho-co-cp-1',
        title: 'تطبیق بدون خطای کلاس‌های انگل چپ/راست و صحت محاسبه فضا و بولتون',
        description: 'اندازه‌گیری‌های کولیس تکرارپذیر بوده و خطا در برگه تشخیص کمتر از ۰٫۵ میلی‌متر است.',
        relatedStepIds: ['ortho-co-step-2', 'ortho-co-step-3', 'ortho-co-step-4'],
        referenceIds: ['ref-proffit-6e'],
      },
    ],
    commonMistakes: [
      {
        id: 'ortho-co-mk-1',
        title: 'اندازه‌گیری محیط قوس از روی دندان‌های خارج از قوس (Ectopic/Crowded)',
        cause: 'دنبال کردن لبه کج هر دندان به جای مسیر قوس صاف ایده‌آل.',
        whyItMatters: 'محاسبه فضای در دسترس را به‌اشتباه بزرگ‌تر نشان داده و میزان کمبود فضا را پنهان می‌کند.',
        prevention: 'قوس ایده‌آل را به صورت ۴ سگمان خطی (مزیال مولر ۶ تا کانین و کانین تا میدلاین) روی استخوان قوس بسنجید.',
        relatedStepIds: ['ortho-co-step-3'],
        referenceIds: ['ref-proffit-6e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'ortho-co-ev-1',
        title: 'دقت برگه آنالیز کست مطالعاتی',
        acceptanceThreshold: 'تشخیص درست کلاس انگل، ثبت دقیق اورجت/اوربایت و اختلاف کمتر از ۰٫۵–۱ م‌م در آنالیز فضا.',
        rejectionCriteria: 'تشخیص اشتباه کلاس مولری یا محاسبه نادرست فرمول بولتون.',
        referenceIds: ['ref-proffit-6e'],
      },
    ],
    deliverables: [
      {
        id: 'ortho-co-del-1',
        title: 'برگه تکمیل‌شده آنالیز کست ارتودنسی (کلاس انگل، فضا، بولتون، اورجت و اوربایت)',
        description: 'تحویل برگه تشخیص امضاشده به همراه کست‌های مطالعاتی علامت‌گذاری‌نشده.',
        requiredCount: 1,
        criteria: ['محاسبه کامل فضا', 'ثبت نسبت بولتون', 'کلاس چپ و راست مولر/کانین'],
        isMandatory: true,
        relatedStepIds: ['ortho-co-step-2', 'ortho-co-step-4'],
      },
    ],
    keywords: ['کست مطالعاتی', 'انگل', 'آنالیز فضا', 'بولتون', 'Angle Class', 'Space Analysis'],
    images: ['img-cand-090-ortho-study-casts', 'img-ortho-angle-i', 'img-ortho-angle-ii', 'img-ortho-angle-iii'],
    referenceIds: ['ref-proffit-6e'],
    relatedTaskIds: ['ortho-wire-bending-appliances', 'ortho-typodont-brackets'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  {
    id: 'ortho-wire-bending-appliances',
    slug: 'orthodontic-wire-bending-adams-clasp-and-labial-bow',
    categoryId: 'cat-orthodontics',
    titleFa: 'خم‌کاری سیم ارتودنسی: ساخت کلسپ آدامز، کمان لبیال هاولی و فنر Z روی کست',
    titleEn: 'Orthodontic Wire Bending: Adams Clasp, Hawley Labial Bow & Z-Spring',
    shortDescription:
      'آموزش اصول حرکت انگشت شست در خم‌کاری سیم استیل ۰٫۷ میلی‌متری، ساخت کلسپ آدامز با دو سر آروهِد در آندرکات مولر اول، کمان لبیال هاولی با حلقه‌های U و فنر Z برای حرکت قدامی ثنایا.',
    fullIntroduction:
      'ساخت اجزای سیمی پلاک‌های متحرک ارتودنسی نیازمند کنترل مکانیک فلز استنلس‌استیل فنری است. قانون طلایی خم‌کاری سیم می‌گوید: «انبر سیم را ثابت نگه می‌دارد و انگشت شست و دست دیگر سیم را روی لبه فک انبر خم می‌کنند»؛ حرکت دادن خود انبر باعث کج‌شدن صفحه سیم و خستگی یا شکستن فلز می‌شود.',
    educationalRelevance:
      'کلسپ آدامز اصلی‌ترین جزء نگهدارنده در ارتودنسی متحرک است؛ استقرار دقیق دو پیکان (Arrowheads) آن در آندرکات مزیوباکال و دیستوباکال بدون تداخل با اکلوژن، معیار کلیدی قبولی در آزمایشگاه ارتودنسی است.',
    difficulty: 'intermediate',
    estimatedDuration: '۱۵۰ دقیقه',
    modelRequirement: 'کست کاری گچ استون (Working Cast) ماگزیلا + سیم استیل ارتودنسی ۰٫۷ و ۰٫۵ میلی‌متری',
    toothSpecification: 'مولر اول بالا (۱۶/۲۶) برای کلسپ آدامز، ۶ قدامی برای کمان لبیال و یک ثنایای قدامی برای فنر Z',
    learningObjectives: [
      'اجرای خم‌های تیز ۹۰ درجه (با لبه هرمی انبر #139) و قوس‌های روان (با لبه مخروطی انبر #139) روی کاغذ شطرنجی و سیم ۰٫۷ م‌م',
      'ساخت کلسپ آدامز (Adams Clasp) با پل صاف موازی شیب باکال در فاصله ۱–۲ م‌م از لثه، دو پیکان ۴۵ درجه در آندرکات‌های مزیو/دیستوباکال و بازوهای عبوری از آمبراژور بدون مزاحمت اکلوزال',
      'ساخت کمان لبیال هاولی (Hawley Labial Bow) با قوس منطبق بر یک‌سوم میانی ثنایا و حلقه‌های U متقارن روی کانین',
      'ساخت فنر فعال Z (Z-Spring) با سیم ۰٫۵ م‌م منطبق بر سطح پالاتال ثنایا و تثبیت تمام اجزا روی کست با موم چسب',
    ],
    prerequisites: ['آشنایی با آناتومی تاج مولرها و ثنایاهای فک بالا'],
    requiredInstruments: [
      'انبر بردز-بیک (#139 Bird Beak)، انبر آدامز (Adams Plier)، انبر سه‌شاخه (Three-Prong)',
      'کاتر سیم سخت ارتودنسی (Hard Wire Cutter) و مداد علامت‌گذار سیم (Wax Pencil)',
    ],
    requiredMaterials: [
      'سیم استنلس‌استیل سخت ۰٫۷ میلی‌متر (0.028") برای آدامز و کمان لبیال، و ۰٫۵ میلی‌متر (0.020") برای فنر Z',
      'کست گچی فک بالا و موم ثابت‌کننده پایه',
    ],
    instrumentIds: ['inst-ortho-pliers', 'inst-lab-spatula-knives'],
    materialIds: ['mat-ortho-ss-wire', 'mat-dental-gypsum', 'mat-baseplate-modeling-wax'],
    preparation: [
      'تراش مختصر گچ لثه در زاویه مزیوباکال و دیستوباکال گردن مولر اول روی کست (مشابه عمق سالکوس زنده برای استقرار آروهِد آدامز) با کارور.',
      'اندازه‌گیری دقیق فاصله بین دو آروهِد مولر اول پیش از خم اولیه سیم.',
    ],
    conceptualOverview:
      'اگر دو بازوی کلسپ آدامز که از فضای آمبراژور اکلوزال عبور می‌کنند با خط تماس بین دو دندان مماس نباشند و بالاتر بروند، در دهان باعث تماس پیش‌رس و شکستن سیم می‌شوند؛ و اگر انتهای پایینی آن‌ها در کام کاملاً به گچ بچسبد و فاصله ۰٫۵–۱ میلی‌متری نداشته باشد، آکریلیک بیس نمی‌تواند سیم را دربرگیرد.',
    sections: [
      {
        id: 'ortho-wb-sec-adams',
        titleFa: 'اجزای استاندارد چهارگانه کلسپ آدامز (Adams Clasp Anatomy)',
        titleEn: 'Geometry of the Adams Clasp',
        content:
          'کلسپ آدامز متشکل از: ۱) پل افقی (Bridge) با فاصله حدود ۱٫۵–۲ م‌م از سطح باکال تاج و با شیب موازی شیب دندان؛ ۲) دو پیکان گیرنده (Arrowheads) با زاویه ۴۵ درجه در آندرکات‌های مزیال و دیستال؛ ۳) دو بازوی عبوری هم‌تراز با آمبراژور؛ ۴) دنباله‌های رتنتیو در کام با فاصله ۰٫۵–۱ م‌م از گچ.',
        referenceIds: ['ref-proffit-6e'],
      },
    ],
    steps: [
      {
        id: 'ortho-wb-step-1',
        order: 1,
        titleFa: 'تمرین خم‌های زاویه‌دار و منحنی پیش‌ساز با انبر #139',
        titleEn: 'Basic 90° & Curved Wire-Bending Drills',
        explanation:
          'قطعه ۱۰ سانتی‌متری سیم ۰٫۷ م‌م را بر الگوهای مربع و منحنی تمرینی خم کنید و با نگاه عمودی مطمئن شوید کل ساختار روی یک صفحه مسطح قرار می‌گیرد (بدون پیچش سه‌بعدی یا Twist).',
        substeps: [
          'برقراری حرکت کامل با شست روی سطح پهن فک انبر برای خم تیز و روی مخروط گرد برای خم هلالی.',
          'اجتناب از خم کردن مکرر یک نقطه سیم به عقب و جلو (Work Hardening باعث شکست سیم می‌شود).',
        ],
        importantNotes: ['در هر بار خم، علامت ماژیک دقیقاً کنار فک انبر دیده شود تا طول قطعه دقیق بماند.'],
        qualityChecks: ['سیم روی سطح صاف شیشه لق نمی‌زند (مسطح بودن کامل در یک پلین).'],
        imageIds: ['img-ortho-adams-svg'],
        referenceIds: ['ref-proffit-6e'],
      },
      {
        id: 'ortho-wb-step-2',
        order: 2,
        titleFa: 'ساخت کلسپ آدامز برای مولر اول فک بالا (۰٫۷ میلی‌متر)',
        titleEn: 'Fabrication of the Adams Clasp on Maxillary First Molar',
        explanation:
          'ابتدا طول پل را بین دو آندرکات پروگزیمال روی سیم خم کنید و دو حلقه U-شکل آروهِد بسازید؛ سپس آروهِدها را ۴۵ درجه به سمت محور دندان خم نمایید و بازوها را به داخل آمبراژورهای اکلوزال و به سقف کام هدایت کنید.',
        substeps: [
          'نشست دقیق نوک آروهِدها در آندرکات‌های مزیال و دیستال بدون فرو رفتن پل در لثه.',
          'تنظیم زاویه بازوها در کام با فاصله ۰٫۵–۱ م‌م از سطح کام و خم انتهای تگ رتنتیو.',
        ],
        importantNotes: ['پل کلسپ نباید بیش از ۲ میلی‌متر از سطح باکال بیرون بزند که گونه را زخم کند، و نباید به تاج بچسبد که ناخن یا ابزار کشش نتواند به آن برسد.'],
        qualityChecks: ['دو آروهِد در تماس محکم با آندرکات‌ها هستند، کلسپ روی کست ثابت می‌ماند و سیم‌های آمبراژور با اکلوژن تداخل ندارند.'],
        imageIds: ['img-ortho-adams-svg'],
        referenceIds: ['ref-proffit-6e'],
      },
      {
        id: 'ortho-wb-step-3',
        order: 3,
        titleFa: 'ساخت کمان لبیال هاولی (Hawley Labial Bow) با سیم ۰٫۷ م‌م',
        titleEn: 'Fabrication of the Hawley Labial Bow with U-Loops',
        explanation:
          'قوس پیشین سیم را با فشار انگشت شست (بدون له کردن با فک تیز انبر) منطبق بر سطح لبیال یک‌سوم میانی ۶ دندان قدامی فرم دهید و در حد وسط کانین‌ها دو حلقه عمودی U-Loop متقارن تا حدود ۲ م‌م بالای مارجین لثه بسازید و از دیستال کانین وارد کام شوید.',
        substeps: [
          'برقراری تماس هموار بخش قدامی با سطوح لبیال بدون پله و زاویه شکسته.',
          'ایجاد دو حلقه U متقارن و هم‌ارتفاع در چپ و راست بدون تماس با لثه.',
        ],
        importantNotes: ['در قوس قدامی لبیال به جای انبر، از کشیدن نرم سیم بین انگشتان شست و اشاره استفاده کنید تا قوسی کاملاً هموار بسازید.'],
        qualityChecks: ['تقارن دو لوپ کانین، تماس صاف با ثنایاها و عبور تمیز بازوها از بین کانین و پرمولر اول.'],
        imageIds: ['img-ortho-adams-svg'],
        referenceIds: ['ref-proffit-6e'],
      },
      {
        id: 'ortho-wb-step-4',
        order: 4,
        titleFa: 'ساخت فنر Z پالاتال (۰٫۵ م‌م) و تثبیت اجزای سیمی روی کست',
        titleEn: 'Fabrication of Z-Spring (0.5mm) & Cast Wax Mounting',
        explanation:
          'یک فنر Z دولوپی ظریف با سیم ۰٫۵ م‌م و پهنای برابر با تاج ثنایای سانترال بسازید که عمود بر سطح پالاتال دندان فشار بیاورد؛ سپس کلسپ‌ها، کمان لبیال و فنر Z را بدون تغییر وضعیت با موم در سمت باکال/لبیال روی کست ثابت کنید (آماده آکریل‌گذاری).',
        substeps: [
          'نگهداری دو کویل بسته فنر Z موازی یکدیگر و کاملاً چسبیده به کست بدون تداخل با اکلوژن پایین.',
          'بررسی فاصله تمام دنباله‌های رتنتیو در کام (~۱ م‌م از گچ) و پوشاندن فنر از زیر با موم محافظ (Boxing/Blocking).',
        ],
        importantNotes: ['اگر سیم فنر Z هنگام بستن روی کست در جهت اکلوزال شیب داشته باشد، هنگام فعال‌کردن، دندان را از سوکت به بیرون (Intrude/Extrude نادرست) هل می‌دهد.'],
        qualityChecks: ['تمام اجزا بدون لقی، دارای دنباله رتنتیو آزاد از گچ و آماده آکریل‌گذاری هستند.'],
        imageIds: ['img-ortho-adams-svg'],
        referenceIds: ['ref-proffit-6e'],
      },
    ],
    checkpoints: [
      {
        id: 'ortho-wb-cp-1',
        title: 'آزمون گیر کلسپ آدامز و تقارن کمان لبیال بدون تماس با لثه',
        description: 'کلسپ آدامز با تکان‌دادن کست نمی‌افتد، بازوها در آمبراژور هستند و دنباله‌ها ۱ م‌م از کام فاصله دارند.',
        relatedStepIds: ['ortho-wb-step-2', 'ortho-wb-step-3', 'ortho-wb-step-4'],
        referenceIds: ['ref-proffit-6e'],
      },
    ],
    commonMistakes: [
      {
        id: 'ortho-wb-mk-1',
        title: 'ایجاد پل آدامز بیش‌ازحد چسبیده به دندان یا خم کردن آروهِدها در بیرون از آندرکات',
        cause: 'کوتاه بودن فاصله دو پیکان یا نزدن خم ۴۵ درجه رو به گردن دندان.',
        whyItMatters: 'کلسپ فاقد گیر خواهد بود و از جای خود بیرون می‌پرد.',
        prevention: 'تست مستقیم هر دو پیکان در آندرکات‌های تراش‌خورده پیش از ادامه خم کردن بازوهای آمبراژور.',
        relatedStepIds: ['ortho-wb-step-2'],
        referenceIds: ['ref-proffit-6e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'ortho-wb-ev-1',
        title: 'کیفیت خم‌کاری کلسپ آدامز، کمان لبیال هاولی و فنر Z',
        acceptanceThreshold: 'سیم صاف بدون آثار ضربه پنس، آدامز محکم در آندرکات، کمان متقارن و فاصله ۱ م‌م دنباله‌ها از کام.',
        rejectionCriteria: 'برخورد دنباله‌ها به گچ، کج بودن حلقه‌های U یا جایگذاری نادرست سیم روی آمبراژور.',
        referenceIds: ['ref-proffit-6e'],
      },
    ],
    deliverables: [
      {
        id: 'ortho-wb-del-1',
        title: 'کست گچی فک بالا مجهز به ۲ کلسپ آدامز، ۱ کمان لبیال هاولی و ۱ فنر Z موم‌گذاری‌شده',
        description: 'تحویل کست با اجزای سیمی تکمیل‌شده پیش از آکریل‌گذاری به استاد بخش ارتودنسی.',
        requiredCount: 1,
        criteria: ['گیر عالی کلسپ‌ها', 'قوس متقارن کمان لبیال', 'عدم تماس دنباله‌ها با گچ کام'],
        isMandatory: true,
        relatedStepIds: ['ortho-wb-step-2', 'ortho-wb-step-4'],
      },
    ],
    keywords: ['کلسپ آدامز', 'خم سیم', 'کمان لبیال', 'فنر Z', 'Adams Clasp', 'Hawley Bow'],
    images: ['img-cand-095-hawley-retainer', 'img-ortho-adams-svg', 'img-ortho-braces-parts'],
    referenceIds: ['ref-proffit-6e'],
    relatedTaskIds: ['ortho-cast-occlusion-analysis', 'ped-pulp-space-maintainer', 'ortho-typodont-brackets'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  {
    id: 'ortho-typodont-brackets',
    slug: 'orthodontic-bracket-positioning-bonding-and-archwire-ligation',
    categoryId: 'cat-orthodontics',
    titleFa: 'باندینگ مستقیم براکت‌های ثابت ارتودنسی روی تایپودونت و بستن آرچ‌وایر',
    titleEn: 'Direct Orthodontic Bracket Positioning, Bonding & Archwire Ligation',
    shortDescription:
      'شناخت اجزای براکت (اسلات، باله‌ها، پایه مش‌بندی و نشانگر رنگی دیستو-جینجیوال)، اندازه‌گیری ارتفاع استاندارد هر دندان با گیج براکت، باندینگ مستقیم با رزین کامپوزیت و بستن آرچ‌وایر با لیگاچور الاستومری و فلزی.',
    fullIntroduction:
      'در سیستم براکت‌های ازپیش‌تنظیم‌شده (Straight-Wire / MBT)، انحراف تنها نیم میلی‌متر در ارتفاع براکت یا کج چسباندن براکت نسبت به محور طولی تاج (FA Point) مستقیماً به خطای اکلوزالی در ارتفاع کاسپ یا چرخش ناخواسته دندان منجر می‌شود. تمرین تایپودونت دقیق‌ترین بستر برای تسلط بر موقعیت‌یابی و پاک‌سازی کامل رزین اضافی پیش از لایت‌کیور است.',
    educationalRelevance:
      'تشخیص علامت رنگی دیستو-جینجیوال روی براکت، هم‌تراز کردن اسلات با خط افقی تاج و بستن ایمن سیم نیکل‌تیتانیوم با لیگاچور الاستومری و خم‌کردن انتهای سیم (Cinch-Back)، اساس دستگاه‌های ثابت ارتودنسی است.',
    difficulty: 'intermediate',
    estimatedDuration: '۱۲۰ دقیقه',
    modelRequirement: 'کست تایپودونت ارتودنسی + ست کامل براکت‌های استیل MBT (از مولر یا پرمولر تا پرمولر بالا و پایین) و باکل تیوب',
    toothSpecification: 'دندان‌های قوس فک بالا و پایین تایپودونت ارتودنسی (۱۱–۲۶ و ۳۶–۴۶)',
    learningObjectives: [
      'شناسایی اجزای براکت ثابت (Slot 0.022" / 0.018", Tie Wings, Mesh Base, Color-Coded Distogingival Dot)',
      'تعیین محور طولی تاج بالینی (FACC) و نقطه مرکز تاج (FA Point) در هر دندان با آینه مستقیم و گیج ارتفاع',
      'باندینگ دقیق براکت‌ها با اسید اچ/باندینگ و کامپوزیت براکت، فشردن کامل برای ضخامت حداقل چسب، پاک کردن فلاش اطراف بیس و کیورینگ',
      'نصب آرچ‌وایر انعطاف‌پذیر، بستن لیگاچورهای الاستومری (O-Rings) با هموستات متیو و بستن لیگاچور استیل با گره پیچی کوتاه',
    ],
    prerequisites: ['آشنایی با آناتومی تاج دندان و کاربرد سیستم اچ و باندینگ'],
    requiredInstruments: [
      'پنس معکوس استقرار براکت (Bracket Tweezers) و گیج ارتفاع براکت (Boone / MBT Gauge)',
      'سوند دستی پاک‌کننده رزین، هموستات متیو (Mathieu Plier) و دستگاه لایت‌کیور LED با شیلد محافظ',
      'آینه دهانی و کاتر انتهای سیم (Distal End Cutter)',
    ],
    requiredMaterials: [
      'کیت براکت‌های ارتودنسی کدگذاری‌شده، آرچ‌وایر NiTi نازک (مثلاً ۰٫۰۱۴ یا ۰٫۰۱۶ اینچ) و او-رینگ الاستومری',
      'اسید اچ، پرایمر باندینگ، کامپوزیت مخصوص براکت و سیم لیگاچور فلزی',
    ],
    instrumentIds: ['inst-bracket-tweezers-gauge', 'inst-light-curing-unit', 'inst-ortho-pliers', 'inst-explorer'],
    materialIds: ['mat-resin-composite', 'mat-etch-adhesive', 'mat-ortho-ss-wire', 'mat-typodont-resin-teeth'],
    preparation: [
      'تمیز کردن سطح باکال/لبیال دندان‌های تایپودونت با خمیر پامیس بدون فلوراید (یا الکل آزمایشگاهی) و خشک‌کردن کامل.',
      'چیدن تک‌تک براکت‌ها روی صفحه سازمان‌دهی (Bracket Tray) بر اساس شماره دندان و اطمینان از محل نقطه دیستو-جینجیوال.',
    ],
    conceptualOverview:
      'اسلات افقی براکت باید عمود بر محور طولی تاج (FACC) و باله‌های عمودی موازی محور طولی تاج باشند. در تمام سیستم‌های MBT، نقطه نشانگر رنگی روی یکی از باله‌ها همیشه به سمت دیستال و لثه (Distogingival) قرار می‌گیرد.',
    sections: [
      {
        id: 'ortho-tb-sec-heights',
        titleFa: 'جدول مرجع ارتفاع استاندارد براکت‌ها در قوس بالا (نمونه MBT)',
        titleEn: 'Typical MBT Bracket Height Reference (From Incisal/Occlusal Edge)',
        content:
          'به‌طور معمول روی مدل استاندارد: سانترال بالا ~۵٫۰ م‌م، لترال بالا ~۴٫۵ م‌م، کانین بالا ~۵٫۰ م‌م، پرمولر اول و دوم بالا ~۴٫۵ م‌م؛ در پایین: ثنایاها ~۴٫۰ م‌م، کانین ~۴٫۵ م‌م، پرمولرها ~۴٫۰ م‌م (با تنظیم ۱٫۰–۰٫۵ م‌م متناسب با طول تاج تایپودونت).',
        referenceIds: ['ref-proffit-6e'],
      },
    ],
    steps: [
      {
        id: 'ortho-tb-step-1',
        order: 1,
        titleFa: 'شناسایی براکت هر دندان و علامت‌گذاری محور طولی تاج (FACC)',
        titleEn: 'Bracket Sorting & Marking Clinical Crown Long Axis',
        explanation:
          'براکت هر دندان را بر پایه شماره و علامت رنگی دیستو-جینجیوال تایید کنید و روی سطح لبیال دندان‌های تایپودونت خط محور طولی تاج را برای راهنمایی دقیق‌تر پیش‌فرض ذهنی یا با مداد رقیق مشخص نمایید.',
        substeps: [
          'بررسی جهت هوک‌های کانین و پرمولر (هوک همیشه به سمت دیستال و جینجیوال است).',
          'اطمینان از تطابق کامل کانتور بیس مش‌بندی براکت با انحنای سطح تاج هر دندان.',
        ],
        importantNotes: ['جایگذاری اشتباه براکت چپ و راست (مثلاً برعکس شدن تورک یا تیپ کانین) دندان را در جهت معکوس حرکت می‌دهد.'],
        qualityChecks: ['چیدمان بی‌نقص براکت‌ها و شناسایی دقیق نقطه دیستو-جینجیوال در تمام دندان‌ها.'],
        imageIds: ['img-ortho-braces-parts'],
        referenceIds: ['ref-proffit-6e'],
      },
      {
        id: 'ortho-tb-step-2',
        order: 2,
        titleFa: 'اچ، باندینگ، قرارگیری براکت با گیج ارتفاع و حذف رزین اضافی (Flash)',
        titleEn: 'Etching, Bonding, Gauge Positioning & Flash Removal',
        explanation:
          'ناحیه مرکز تاج را اچ و باند کنید؛ مقدار کمی کامپوزیت روی پایه مش‌بندی براکت بمالید، با پنس معکوس براکت را روی مرکز تاج فشار دهید، ارتفاع را با گیج میلی‌متری کالیبره کنید، رزین بیرون‌زده (Flash) را کاملاً با سوند پاک کنید و ۱۰–۲۰ ثانیه از دو طرف کیور نمایید.',
        substeps: [
          'نگه‌داشتن گیج ارتفاع کاملاً عمود بر سطح لبیال (موازی پلن اکلوزال) هنگام اندازه‌گیری ارتفاع از لبه انسیزال.',
          'تمیز کردن بی‌نقص رزین اضافی اطراف تمام ۴ لبه پایه قبل از تابش نور.',
        ],
        importantNotes: ['باقی‌ماندن کامپوزیت اضافی دور بیس براکت در محیط واقعی منجر به تجمع شدید پلاک و دکلسیفیکاسیون سفید مینا (White Spot Lesions) می‌شود.'],
        qualityChecks: ['براکت کاملاً محکم، هم‌ارتفاع جدول مرجع، موازی محور تاج و بدون هیچ رزین اضافه‌ای در اطراف پایه.'],
        imageIds: ['img-ortho-braces-parts'],
        referenceIds: ['ref-proffit-6e', 'ref-sturdevant-7e'],
      },
      {
        id: 'ortho-tb-step-3',
        order: 3,
        titleFa: 'قرار دادن آرچ‌وایر و بستن لیگاچورهای الاستومری و فلزی',
        titleEn: 'Archwire Insertion & Elastomeric / Stainless Steel Ligation',
        explanation:
          'سیم NiTi نازک را با تطبیق علامت میدلاین وارد اسلات‌های براکت و باکل‌تیوب‌ها کنید؛ با هموستات متیو حلقه الاستومری را دور هر ۴ باله بیاندازید و روی یک یا دو دندان تمرین بستن لیگاچور سیم نازک استیل را انجام دهید.',
        substeps: [
          'اطمینان از نشستن کامل سیم در ته اسلات قبل از بستن باله‌ها.',
          'در بستن لیگاچور فلزی: پیچاندن تمیز انتهای سیم، بریدن به طول ۲ م‌م و خم‌کردن دم تیز به زیر آرچ‌وایر (رو به لثه تا گونه را زخم نکند).',
        ],
        importantNotes: ['هرگز دنباله سیم بریده‌شده لیگاچور را رو به لبیال یا گونه رها نکنید؛ همیشه آن را زیر سیم اصلی در گوشه جینجیوال ببندید.'],
        qualityChecks: ['سیم بدون بیرون‌زدگی انتهایی در تیوب مولرها نشسته و تمام حلقه‌ها روی هر ۴ باله قرار دارند.'],
        imageIds: ['img-ortho-braces-parts'],
        referenceIds: ['ref-proffit-6e'],
      },
      {
        id: 'ortho-tb-step-4',
        order: 4,
        titleFa: 'ارزیابی تراز اسلات‌ها، خط لبخند و ایمنی انتهای دیستال سیم',
        titleEn: 'Bracket Slot Alignment Check & Distal Wire End Safety',
        explanation:
          'با آینه از نمای اکلوزالی و قدامی تایپودونت، پیوستگی خط اسلات‌ها و هم‌ارتفاعی براکت‌ها را بررسی کنید و انتهای بیرون‌زده سیم در دیستال تیوب مولرها را با کاتر انتهایی کوتاه و ایمن سازید.',
        substeps: [
          'بررسی تراز بودن نقاط تماس مزیودیستال لبه انسیزال با خطوط اسلات.',
          'تست لمسی عدم وجود بخش برنده یا تیز در دیستال تیوب‌های مولر اول.',
        ],
        importantNotes: ['در پایان جلسه، کل مدل را از نظر نبود برآمدگی سیم تیز در ناحیه خلفی با دستکش لمس و کنترل کنید.'],
        qualityChecks: ['آرایش هموار آرچ‌وایر داخل تمام اسلات‌ها، پاکیزگی کامل رزین اطراف براکت‌ها و انتهای دیستال ایمن.'],
        imageIds: ['img-ortho-braces-parts'],
        referenceIds: ['ref-proffit-6e'],
      },
    ],
    checkpoints: [
      {
        id: 'ortho-tb-cp-1',
        title: 'کنترل ارتفاع و محور طولی براکت‌ها پیش از لایت‌کیور و نبود Flash',
        description: 'ارتفاع تمام براکت‌ها با گیج تایید شد و اطراف پایه‌ها عاری از رزین اضافی است.',
        relatedStepIds: ['ortho-tb-step-2', 'ortho-tb-step-4'],
        referenceIds: ['ref-proffit-6e'],
      },
    ],
    commonMistakes: [
      {
        id: 'ortho-tb-mk-1',
        title: 'نگهداشتن کج گیج ارتفاع یا تابش نور قبل از پاک‌سازی کامل رزین اضافی',
        cause: 'نگاه غیرعمودی به سطح لبیال یا شتاب در استفاده از دستگاه لایت‌کیور.',
        whyItMatters: 'ارتفاع نادرست براکت دندان را اینترود یا اکسترود می‌کند و کامپوزیت سفت‌شده اطراف براکت پاک کردن دشواری دارد.',
        prevention: 'همواره از روبروی سطح لبیال زاویه عمود گیج را چک کنید و سوند را دور تمام ۴ ضلع براکت بکشید، سپس نور بزنید.',
        relatedStepIds: ['ortho-tb-step-2'],
        referenceIds: ['ref-proffit-6e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'ortho-tb-ev-1',
        title: 'دقت موقعیت‌یابی براکت‌ها، استحکام باندینگ و کیفیت بستن آرچ‌وایر',
        acceptanceThreshold: 'خطای ارتفاع کمتر از ۰٫۵ م‌م، هم‌محوری کامل با FACC، بدون Flash و بسته‌شدن کامل او-رینگ/لیگاچور.',
        rejectionCriteria: 'جایگذاری برعکس براکت چپ/راست، کج بودن مشهود براکت یا باقی‌ماندن سیم تیز در دیستال.',
        referenceIds: ['ref-proffit-6e'],
      },
    ],
    deliverables: [
      {
        id: 'ortho-tb-del-1',
        title: 'قوس فک تایپودونت دارای براکت‌های باندشده استاندارد و آرچ‌وایر بسته‌شده',
        description: 'تحویل تایپودونت ارتودنسی آماده با براکت‌های دقیق و سیم NiTi لیگاتورشده برای ارزیابی استاد.',
        requiredCount: 1,
        criteria: ['دقت ارتفاع و زاویه اسلات', 'نبود رزین اضافی', 'بستن کامل او-رینگ و ایمنی انتهای سیم'],
        isMandatory: true,
        relatedStepIds: ['ortho-tb-step-2', 'ortho-tb-step-3'],
      },
    ],
    keywords: ['براکت', 'باندینگ ارتودنسی', 'آرچ وایر', 'گیج براکت', 'Bracket Bonding', 'MBT'],
    images: ['img-cand-092-ortho-brackets', 'img-ortho-braces-parts'],
    referenceIds: ['ref-proffit-6e', 'ref-sturdevant-7e'],
    relatedTaskIds: ['ortho-cast-occlusion-analysis', 'ortho-wire-bending-appliances', 'op-class-iii-iv-anterior'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
];
