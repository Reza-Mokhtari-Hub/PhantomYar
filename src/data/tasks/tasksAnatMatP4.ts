import type { PracticalTask } from '@/src/types/content';

/**
 * Phase 4 Practical Preclinical Exercises (10 tasks):
 * - 11. Dental Anatomy & Morphology (آناتومی و مورفولوژی دندان): +5 tasks
 * - 12. Dental Materials (مواد دندانی): +5 tasks
 */
export const TASKS_ANAT_MAT_P4: PracticalTask[] = [
  // =========================================================================
  // 11. DENTAL ANATOMY & MORPHOLOGY (+5)
  // =========================================================================
  {
    id: 'anat-pulp-chamber-root-anatomy',
    slug: 'anat-pulp-chamber-and-root-canal-cross-sections',
    categoryId: 'cat-dental-anatomy',
    titleFa: 'بررسی آناتومی اتاقک پالپ، شاخک‌های پالپی و مقطع عرضی ریشه‌ها',
    titleEn: 'Pulp Chamber Architecture, Pulp Horns & Root Canal Cross-Sectional Anatomy',
    shortDescription:
      'تحلیل سه‌بعدی شکل اتاقک پالپ، ارتفاع شاخک‌های پالپی زیر کاسپ‌ها و الگوی مقطع عرضی ریشه‌ها در سطوح سرویکال، میانی و اپیکال.',
    fullIntroduction:
      'شناخت آناتومی درونی دندان پیش‌نیاز حیاتی هم در تراش حفره‌های ترمیمی عمیق (برای پیشگیری از اکسپوژر مکانیکی پالپ) و هم در دسترسی اندودانتیکس (برای یافتن تمام اریفیس‌ها بدون تخریب بیش‌ازحد عاج) است. طرح کلی اتاقک پالپ در دندان‌های سالم به‌طور هندسی بازتابی از کانتور خارجی تاج و ریشه است و در برش‌های افقی شکل‌های بیضی، دمبلی، مثلثی یا C-شکل ایجاد می‌کند.',
    educationalRelevance:
      'کسب درک ذهنی از محل شاخک‌های پالپی و عمق سقف تا کف اتاقک پالپ روی مدل‌های شفاف و دندان‌های مقطوع فانتوم باعث کاهش چشمگیر خطاهای حین تراش تاج و ریشه می‌شود.',
    difficulty: 'intermediate',
    estimatedDuration: '۷۵ دقیقه',
    modelRequirement: 'دندان‌های آکریلیک شفاف اندو یا دندان‌های طبیعی/رزینی برش‌خورده در مقاطع کرونالی و طولی + بلوک موم',
    toothSpecification: 'سانترال بالا، پره‌مولر اول بالا، مولر اول بالا و مولر اول پایین',
    learningObjectives: [
      'تشخیص موقعیت شاخک‌های پالپی متناظر با برجسته‌ترین کاسپ‌ها در برش طولی',
      'ترسیم الگوی مقطع عرضی ریشه در ثلث سرویکال و ثلث میانی (مانند مقطع کلیوی ریشه مزیوباکال مولر اول بالا یا دمبلی ریشه مزیال مولر پایین)',
      'تبیین قوانین موقعیت‌یابی کف اتاقک پالپ (مرکزیت، هم‌مرکزی و تغییر رنگ عاج) بدون تکیه بر حدس چشمی',
    ],
    prerequisites: ['anat-numbering-landmarks'],
    requiredInstruments: [
      'کالیپر اندازه‌گیری میلی‌متری یا گیج واکس‌آپ',
      'مجموعه کارورهای موم و اسپاتول لکرون',
      'آینه دهانی و پروب اندودانتیکس یا اکسپلورر',
    ],
    requiredMaterials: ['دندان‌های مدل شفاف فانتوم و بلوک موم آموزشی برای مدل‌سازی مقطع عرضی'],
    instrumentIds: ['inst-dental-mirror', 'inst-explorer', 'inst-wax-carving-kit'],
    materialIds: ['mat-typodont-resin-teeth', 'mat-baseplate-modeling-wax'],
    preparation: [
      'چیدمان منظم دندان‌های مقطوع یا مدل‌های شفاف بر اساس شماره FDI روی سینی روشن.',
      'آماده‌سازی کاربرگ ترسیم مقاطع سرویکال و میانی ریشه همراه با مداد رنگی برای تفکیک مینا، عاج و حفره پالپ.',
    ],
    conceptualOverview:
      'ریشه‌های پهن در جهت باکولینگوال (مانند پره‌مولر اول بالا یا ریشه مزیال مولر اول پایین) معمولاً دارای دو کانال یا یک کانال روبانی‌شکل با ایسموس باریک هستند؛ برش عرضی این ریشه‌ها شکل دمبلی (Dumbbell) یا ساعت‌شنی دارد.',
    sections: [
      {
        id: 'anat-pulp-sec-1',
        titleFa: 'رابطه کانتور خارجی ریشه با تعداد و شکل کانال‌ها',
        titleEn: 'External Root Contour & Canal Cross-Section Correlation',
        content:
          'هرجا روی سطح پروگزیمال ریشه فرورفتگی طولی (Root Depression / Developmental Groove) دیده شود، احتمال دوکاناله‌بودن ریشه یا وجود ایسموس داخلی به‌شدت افزایش می‌یابد. ضخامت دیواره عاجی رو به فورکیشن (Danger Zone) معمولاً نازک‌تر از دیواره بیرونی است.',
        referenceIds: ['ref-wheelers-11e', 'ref-cohen-12e'],
      },
    ],
    steps: [
      {
        id: 'anat-pulp-step-1',
        order: 1,
        titleFa: 'بررسی مقطع طولی و اندازه‌گیری فاصله شاخک پالپی تا لبه کاسپ',
        titleEn: 'Longitudinal Pulp Horn & Roof Landmark Mapping',
        explanation:
          'در مدل شفاف یا دندان برش‌خورده طولی، فاصله نوک هر کاسپ یا لبه اینسایزال تا سقف اتاقک پالپ را با خط‌کش میلی‌متری اندازه بگیرید و روی نمودار یادداشت کنید.',
        substeps: [
          'مقایسه ارتفاع شاخک پالپی باکال در برابر لینگوال در پره‌مولر اول پایین (شاخک باکال بسیار برجسته‌تر است).',
          'تعیین تراز عمودی CEJ نسبت به سقف و کف اتاقک پالپ.',
        ],
        importantNotes: ['در دندان‌های جوان شاخک‌های پالپی کشیده‌تر و نزدیک‌تر به DEJ هستند.'],
        qualityChecks: ['ثبت دقیق ضخامت مینا+عاج روی سقف پالپ در حداقل ۴ گروه دندانی.'],
        imageIds: ['img-p4-anat-tooth-cross-section-blausen', 'img-anat-tooth-layers-svg'],
        referenceIds: ['ref-wheelers-11e', 'ref-ten-cate-9e'],
      },
      {
        id: 'anat-pulp-step-2',
        order: 2,
        titleFa: 'تحلیل و ترسیم مقطع عرضی ریشه‌ها در سطح سرویکال و میانی',
        titleEn: 'Cervical & Mid-Root Cross-Section Diagramming',
        explanation:
          'برای دندان‌های سانترال بالا، پره‌مولر اول بالا، مولر اول بالا و مولر اول پایین، شکل هندسی مقطع ریشه (گرد، مثلثی با قاعده لبیال، کلیوی، بیضی کشیده با باریک‌شدگی وسط) و جایگاه اریفیس کانال‌ها را ترسیم کنید.',
        substeps: [
          'مشخص کردن دیواره خطر (Danger Zone) در سمت دیستال ریشه مزیال مولر پایین.',
          'مشخص کردن انحنای معمول ریشه پالاتال مولر اول بالا به سمت باکال در ثلث اپیکال.',
        ],
        importantNotes: ['مقطع تاج در ناحیه CEJ کلید پیش‌بینی شکل مثلثی یا ذوزنقه‌ای حفره دسترسی است.'],
        qualityChecks: ['انطباق ۱۰۰٪ جهت‌گیری باکال/لینگوال/مزیال/دیستال در همه طرح‌ها.'],
        imageIds: ['img-p4-anat-root-cross-sections', 'img-endo-molar-diagram'],
        referenceIds: ['ref-wheelers-11e', 'ref-cohen-12e'],
      },
      {
        id: 'anat-pulp-step-3',
        order: 3,
        titleFa: 'بازسازی مدل مومی سه‌بعدی مقطع سرویکال مولر و موقعیت اریفیس‌ها',
        titleEn: 'Wax Cross-Sectional Relief Model of Pulp Chamber Floor',
        explanation:
          'روی یک دیسک موم پهن‌شده با ضخامت ۴ میلی‌متر، الگوی کف اتاقک پالپ مولر اول بالا یا پایین را حکاکی کرده و شیارهای اتصالی تیره بین اریفیس‌ها را نشانه‌گذاری کنید.',
        substeps: [
          'رعایت زاویه و فاصله کانال MB2 در مسیر خط واصل بین MB1 و P در مولر اول بالا.',
          'تمیزکاری لبه‌های موم برای نمایش واضح کانتور ریشه و کانال.',
        ],
        importantNotes: ['در دندان‌های دوکاسپ یا سه‌ریشه‌ای، هم‌خطی اریفیس‌ها تابع قوانین هندسی کراسنر و رانکو است.'],
        qualityChecks: ['قابلیت تشخیص بی‌درنگ جهت باکال و مزیال مدل مومی بدون برچسب.'],
        imageIds: ['img-p4-anat-root-cross-sections', 'img-anat-basic-tooth-svg'],
        referenceIds: ['ref-cohen-12e'],
      },
    ],
    clinicalLabNotes: [
      'همیشه هنگام تراش حفره ترمیمی یا دسترسی روی مدل فانتوم، محور فرز را نسبت به جهت تاج و زاویه خمیدگی ریشه مقایسه کنید.',
    ],
    checkpoints: [
      {
        id: 'anat-pulp-cp-1',
        title: 'تطابق مقطع عرضی و موقعیت کانال‌ها با استاندارد ویلرز و کوهن',
        description: 'نقشه مقاطع طولی و عرضی بدون جابه‌جایی جهت باکولینگوال یا مزیودیستال ترسیم شد.',
        relatedStepIds: ['anat-pulp-step-1', 'anat-pulp-step-2'],
        referenceIds: ['ref-wheelers-11e', 'ref-cohen-12e'],
      },
    ],
    commonMistakes: [
      {
        id: 'anat-pulp-mk-1',
        title: 'نادیده‌گرفتن انحنای باکولینگوال یا وجود کانال دوم در ریشه‌های پهن',
        cause: 'نگاه تک‌بعدی فقط از نمای باکال یا رادیوگرافی دو‌بعدی.',
        whyItMatters: 'در عمل بالینی و آزمایشگاهی موجب جاگذاشتن کانال یا سوراخ‌شدن دیواره جانبی ریشه می‌شود.',
        prevention: 'بررسی هم‌زمان نمای پروگزیمال و مقطع عرضی در سطح CEJ برای هر گروه دندانی.',
        relatedStepIds: ['anat-pulp-step-2'],
        referenceIds: ['ref-cohen-12e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'anat-pulp-ev-1',
        title: 'صحت نقشه‌های آناتومیک داخلی و مدل مومی مقطع ریشه',
        acceptanceThreshold: 'نمایش دقیق محل شاخک‌های پالپی، فرورفتگی‌های ریشه، دیواره خطر و شماره‌گذاری صحیح کانال‌ها.',
        rejectionCriteria: 'جایگذاری اشتباه ریشه پالاتال/باکال یا عدم نمایش فرورفتگی پروگزیمال در ریشه‌های دوکاناله.',
        referenceIds: ['ref-wheelers-11e'],
      },
    ],
    completionIndicators: ['تحویل کاربرگ مقاطع طولی و عرضی برای ۴ دندان شاخص به همراه مدل مومی کف پالپ.'],
    deliverables: [
      {
        id: 'anat-pulp-del-1',
        title: 'کاربرگ ترسیمی مقاطع طولی و عرضی پالپ + مدل مومی مقطع سرویکال مولر',
        description: 'کاغذ میلی‌متری امضاشده و دیسک موم کدگذاری‌شده — ۱ مجموعه کامل (با کدگذاری سطوح B / L / M / D روی هر شکل.)',
        requiredCount: 1,
        criteria: ['اندازه ضخامت بافت سخت روی سقف پالپ در ۴ دندان ثبت شد.', 'مقطع سرویکال و میانی ریشه با مشخص‌کردن Danger Zone رسم شد.', 'مدل مومی کف اتاقک پالپ با اریفیس‌های دقیق آماده تحویل است.'],
        isMandatory: true,
        relatedStepIds: ['anat-pulp-step-1', 'anat-pulp-step-2', 'anat-pulp-step-3'],
      },
    ],
    keywords: ['اتاقک پالپ', 'شاخک پالپی', 'مقطع ریشه', 'Pulp Horn', 'Danger Zone', 'Root Cross Section'],
    relatedTaskIds: ['anat-numbering-landmarks', 'endo-canal-morphology-classification'],
    referenceIds: ['ref-wheelers-11e', 'ref-ten-cate-9e', 'ref-cohen-12e'],
    images: ['img-cand-115-anat-pulp-diagram', 'img-p4-anat-tooth-cross-section-blausen', 'img-p4-anat-root-cross-sections', 'img-anat-tooth-layers-svg'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'anat-anterior-tooth-identification',
    slug: 'anat-anterior-tooth-identification-and-line-angles',
    categoryId: 'cat-dental-anatomy',
    titleFa: 'تشخیص افتراقی دندان‌های قدامی، زوایای خطی و خطوط انحنا (Cervical Line)',
    titleEn: 'Anterior Tooth Identification, Line Angles & Cervical Curvature Traits',
    shortDescription:
      'تفکیک دقیق دندان‌های قدامی راست و چپ و فک بالا و پایین بر اساس زوایای اینسایزال مزیال/دیستال، خمیدگی CEJ و تکامل سینگولوم.',
    fullIntroduction:
      'تشخیص دقیق دندان‌های تک افتاده قدامی (سانترال، لترال و کانین بالا و پایین) در آزمون‌های عملی مورفولوژی و بازسازی زیبایی تاج اهمیت مستقیم دارد. ویژگی‌های کلاس، قوس، تیپ و سمت (Set, Arch, Class, Side Traits) از طریق تقارن زاویه‌ها، میزان انحنای خط سرویکال در سمت مزیال در برابر دیستال، عمق فوسای لینگوال و محور ریشه شناسایی می‌شوند.',
    educationalRelevance:
      'تسلط بر زوایای اینسایزال و موقعیت برجستگی‌های لبیال-لینگوال پایه موفقیت در تراش وکس‌آپ قدامی، ترمیم‌های کلاس IV و تطبیق پونتیک زیبایی است.',
    difficulty: 'introductory',
    estimatedDuration: '۶۰ دقیقه',
    modelRequirement: 'مجموعه ۱۲ دندان قدامی جداشده مدل فانتوم (۶ بالا و ۶ پایین) در سینی مخلوط بدون شماره‌گذاری',
    toothSpecification: 'سانترال، لترال و کانین ماگزیلا و مندیبل (راست و چپ)',
    learningObjectives: [
      'اعمال ۴ قانون تشخیص سمت (Side Trait) بر اساس زاویه مزیواینسایزال تیزتر در برابر دیستواینسایزال گردتر',
      'مقایسه میزان خمیدگی اپیکالی خط سرویکال (CEJ) در سمت مزیال در برابر دیستال',
      'تشخیص افتراقی لترال بالا از لترال پایین و کانین بالا از کانین پایین بر اساس طول شیب کاسپی و برجستگی سینگولوم',
    ],
    prerequisites: ['anat-numbering-landmarks'],
    requiredInstruments: ['ذربین یا لوپ آموزشی', 'کالیپر اندازه‌گیری تاج و ریشه', 'پنس پنبه‌گیر برای جابه‌جایی دندان‌ها'],
    requiredMaterials: ['ست مخلوط ۱۲ دندان قدامی کدگذاری‌نشده و جدول ثبت FDI'],
    instrumentIds: ['inst-dental-mirror', 'inst-cotton-pliers', 'inst-dental-loupes-ergo'],
    materialIds: ['mat-typodont-resin-teeth'],
    preparation: [
      'پاک‌کردن دندان‌های مخلوط با دستمال خشک و قرار دادن زیر نور کافی رومیزی.',
      'چاپ جدول ۱۲ خانه‌ای با ستون‌های کد دندان، فک، نوع دندان، سمت و دلیل کلیدی.',
    ],
    conceptualOverview:
      'در تقریباً همه دندان‌های قدامی (به‌جز سانترال پایین متقارن و استثنای زاویه برخی کانین‌ها با شیب کاسپی متفاوت)، زاویه مزیواینسایزال تیزتر (قائم‌تر) و زاویه دیستواینسایزال گردتر است؛ همچنین خط سرویکال در نمای مزیال بیشتر از نمای دیستال به سمت لبه برنده قوس برمی‌دارد.',
    sections: [
      {
        id: 'anat-ant-sec-1',
        titleFa: 'شاخص‌های کلیدی تفکیک کانین بالا و پایین',
        titleEn: 'Key Traits Distinguishing Maxillary vs Mandibular Canines',
        content:
          'در کانین بالا نوک کاسپ هم‌راستا یا کمی لبیال‌تر از محور ریشه است، سینگولوم و مارجینال ریج‌های لینگوال بسیار برجسته و دامنه مزیودیستال پهن‌تر است. در کانین پایین شیب مزیال کاسپ بسیار کوتاه‌تر از دیستال، لبه برنده متمایل به لینگوال، و نمای لینگوال تقریباً صاف و کم‌حفره است.',
        referenceIds: ['ref-wheelers-11e', 'ref-ada-tooth-numbering'],
      },
    ],
    steps: [
      {
        id: 'anat-ant-step-1',
        order: 1,
        titleFa: 'جداسازی دو گروه فک بالا و فک پایین (Arch Traits)',
        titleEn: 'Maxillary vs Mandibular Arch Separation',
        explanation:
          'با بررسی عرض مزیودیستال تاج، برجستگی سینگولوم و مارجینال ریج‌ها و موقعیت لبه برنده نسبت به محور ریشه، ۱۲ دندان مخلوط را به دو دسته بالا و پایین تقسیم کنید.',
        substeps: [
          'تفکیک سانترال و لترال پایین که پهن‌تر در بعد لبیولینگوال از مزیودیستال هستند.',
          'تشخیص شیب مسطح لینگوال در قدامی‌های پایین در برابر فوسای مشخص لینگوال در بالا.',
        ],
        importantNotes: ['در سانترال پایین نمای لبیال تقارن بالایی دارد، اما دیستال لبه اینسایزال کمی پیچش لینگوال دارد (Distolingual Twist در لترال پایین مشهودتر است).'],
        qualityChecks: ['دقت ۱۰۰٪ در جداکردن ۶ دندان ماگزیلا از ۶ دندان مندیبل.'],
        imageIds: ['img-p4-anat-canine-premolar-contours', 'img-anat-incisor-section-svg'],
        referenceIds: ['ref-wheelers-11e'],
      },
      {
        id: 'anat-ant-step-2',
        order: 2,
        titleFa: 'تشخیص نوع دندان (Class Traits) و تحلیل انحنای سرویکال',
        titleEn: 'Class Identification & CEJ Curvature Inspection',
        explanation:
          'در هر فک، سانترال، لترال و کانین را جدا کرده و عمق قوس خط سرویکال را در سطح مزیال و دیستال با نوک پنس یا خط‌کش مقایسه کنید.',
        substeps: [
          'مشاهده بزرگ‌ترین قوس CEJ در مزیال سانترال بالا (تا حدود ۳٫۵ میلی‌متر).',
          'ثبت کوتاه‌تر بودن شیب مزیال کاسپ در هر دو کانین بالا و پایین نسبت به شیب دیستال.',
        ],
        importantNotes: ['انحنای مزیال CEJ همواره حدود ۱ میلی‌متر عمیق‌تر از انحنای دیستال همان دندان است.'],
        qualityChecks: ['ثبت اختلاف مزیال در برابر دیستال CEJ برای حداقل ۶ دندان.'],
        imageIds: ['img-p4-anat-human-tooth-vector-en', 'img-anat-fdi-universal-svg'],
        referenceIds: ['ref-wheelers-11e'],
      },
      {
        id: 'anat-ant-step-3',
        order: 3,
        titleFa: 'تعیین سمت راست یا چپ (Side Trait) و چیدمان نهایی در قوس FDI',
        titleEn: 'Side Determination & Complete FDI Arch Arrangement',
        explanation:
          'با ترکیب زاویه مزیواینسایزال تیزتر، خمیدگی ریشه به دیستال در ثلث اپیکال، پیچش دیستولینگوال لترال پایین و عمق CEJ، سمت هر دندان را مشخص و طبق شماره‌گذاری FDI مرتب کنید.',
        substeps: [
          'بررسی انطباق نمای پروگزیمال با خط قوس‌دار مانت‌کردن روی کست آموزشی.',
          'تایید متقابل چیدمان توسط هم‌تیمی و مربی آزمایشگاه.',
        ],
        importantNotes: ['همیشه در ارزیابی سمت راست و چپ، نمای لبیال را به سمت بیننده نگه دارید تا جهت مزیال به سمت خط وسط برود.'],
        qualityChecks: ['چیدمان بی‌نقص تمام ۱۲ دندان قدامی با کد FDI صحیح.'],
        imageIds: ['img-anat-fdi-universal-svg', 'img-p4-anat-canine-premolar-contours'],
        referenceIds: ['ref-wheelers-11e', 'ref-ada-tooth-numbering'],
      },
    ],
    clinicalLabNotes: [
      'در لترال بالا گاهی پیت لینگوال (Lingual Pit) و حفره دندانی عمیق‌تر از سانترال مشاهده می‌شود که محل مستعد پوسیدگی است.',
    ],
    checkpoints: [
      {
        id: 'anat-ant-cp-1',
        title: 'دقت تشخیص ۱۲ از ۱۲ دندان قدامی بدون برچسب راهنما',
        description: 'هر ۱۲ دندان بر اساس Arch/Class/Side Trait به درستی در قوس جایگذاری شدند.',
        relatedStepIds: ['anat-ant-step-1', 'anat-ant-step-2', 'anat-ant-step-3'],
        referenceIds: ['ref-wheelers-11e'],
      },
    ],
    commonMistakes: [
      {
        id: 'anat-ant-mk-1',
        title: 'اشتباه گرفتن سانترال پایین راست و چپ به دلیل تقارن نمای لبیال',
        cause: 'نگاه نکردن به عمق خط سرویکال از نمای پروگزیمال و انحنای ظریف دیستالی ریشه.',
        whyItMatters: 'در آزمون شناسایی عملی خطای رایج محسوب می‌شود.',
        prevention: 'همواره مقایسه مزیال و دیستال CEJ و فرو‌رفتگی سطح دیستال ریشه به عنوان شاخص نهایی.',
        relatedStepIds: ['anat-ant-step-3'],
        referenceIds: ['ref-wheelers-11e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'anat-ant-ev-1',
        title: 'آزمون شناسایی عملی دندان‌های قدامی',
        acceptanceThreshold: 'تشخیص صحیح حداقل ۱۱ از ۱۲ دندان به همراه استدلال صحیح حداقل ۳ ویژگی آناتومیک.',
        rejectionCriteria: 'جایگذاری اشتباه دندان‌های فک بالا و پایین یا خطا در تشخیص کانین از لترال.',
        referenceIds: ['ref-wheelers-11e'],
      },
    ],
    completionIndicators: ['چیدمان تاییدشده قوس قدامی بالا و پایین و ارائه دلایل افتراقی مکتوب.'],
    deliverables: [
      {
        id: 'anat-ant-del-1',
        title: 'جدول شناسایی ۱۲ دندان قدامی با استدلال زوایای خطی و خط سرویکال',
        description: 'فرم عملی آزمایشگاه آناتومی دندان — ۱ فرم کامل',
        requiredCount: 1,
        criteria: ['۶ دندان بالا و ۶ دندان پایین بدون خطا تفکیک شدند.', 'تفاوت انحنای مزیال و دیستال CEJ روی مدل بررسی شد.', 'تمامی ۱۲ دندان بر اساس FDI از ۱۳ تا ۲۳ و ۴۳ تا ۳۳ چیده شدند.'],
        isMandatory: true,
        relatedStepIds: ['anat-ant-step-1', 'anat-ant-step-2', 'anat-ant-step-3'],
      },
    ],
    keywords: ['دندان قدامی', 'سانترال', 'لترال', 'کانین', 'خط سرویکال', 'Side Trait', 'Anterior Morphology'],
    relatedTaskIds: ['anat-numbering-landmarks', 'anat-anterior-premolar-carving'],
    referenceIds: ['ref-wheelers-11e', 'ref-ada-tooth-numbering'],
    images: ['img-cand-116-anat-anterior-views', 'img-p4-anat-canine-premolar-contours', 'img-anat-incisor-section-svg', 'img-anat-fdi-universal-svg'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'anat-premolar-occlusal-anatomy',
    slug: 'anat-premolar-occlusal-contours-and-grooves',
    categoryId: 'cat-dental-anatomy',
    titleFa: 'تحلیل مورفولوژی اکلوزال پره‌مولرها، شیار رشد مزیومارژینال و لینگوال تیلت',
    titleEn: 'Premolar Occlusal Morphotypes, Mesial Marginal Groove & Lingual Inclination',
    shortDescription:
      'بررسی دقیق تفاوت‌های پره‌مولر اول و دوم بالا و پایین (الگوهای شیار H، Y و U، فرورفتگی مزیال تاج-ریشه و شیب لینگوالی تاج در پره‌مولرهای پایین).',
    fullIntroduction:
      'پره‌مولرها گذرگاه مورفولوژیک از دندان‌های قدامی تک‌کاسپ به مولرهای چندکاسپ هستند و بیشترین تنوع در الگوی شیار اکلوزال (مانند الگوی H، U یا Y در پره‌مولر دوم پایین) و تعداد کاسپ‌ها را دارند. شناخت دقیق فرورفتگی سرویکومزیال (Canine Fossa) در پره‌مولر اول بالا و تیغه عرضی (Transverse Ridge) در پره‌مولر اول پایین در تطبیق ماتریکس کلاس II و تراش وکس‌آپ اکلوزال حیاتی است.',
    educationalRelevance:
      'درک زاویه مزیولینگوال مارجینال ریج پره‌مولر اول پایین و فرو‌رفتگی مزیال پره‌مولر اول بالا مستقیماً جلوی نشت گودال مزیال هنگام ماتریکس‌گذاری یا پرفوریشن دیستال-لینگوال در دسترسی اندو را می‌گیرد.',
    difficulty: 'intermediate',
    estimatedDuration: '۹۰ دقیقه',
    modelRequirement: 'دندان‌های پره‌مولر چهارگانه فانتوم (۱۴، ۱۵، ۴۴، ۴۵) به همراه کست تمرین وکس‌آپ بدون سطح اکلوزال پره‌مولر',
    toothSpecification: 'پره‌مولر اول و دوم ماگزیلا و مندیبل',
    learningObjectives: [
      'تفکیک قطعی پره‌مولر اول بالا (دو ریشه، شیار مزیومارژینال، فرو‌رفتگی مزیال تاج) از پره‌مولر دوم بالا (متقارن‌تر، کاسپ لینگوال هم‌ارتفاع‌تر، تک‌ریشه)',
      'تشخیص شیب حدود ۴۵ درجه سطح اکلوزال پره‌مولر اول پایین و حضور مزیولینگوال گروو و تیغه عرضی قوی',
      'بازسازی صحیح ۳ الگوی شیار H، Y و U و دو کاسپ لینگوال (مزیولینگوال بزرگ‌تر از دیستولینگوال) در پره‌مولر دوم پایین',
    ],
    prerequisites: ['anat-numbering-landmarks', 'anat-anterior-tooth-identification'],
    requiredInstruments: ['ست وکس‌آپ پی‌کی‌تی (PKT ۱ تا ۵)', 'اسپاتول لکرون', 'لوپ آموزشی و خط‌کش'],
    requiredMaterials: ['دندان‌های مدل پره‌مولر، موم باکسینگ/اینله، چراغ الکلی یا هیتر موم و پودر تالک'],
    instrumentIds: ['inst-wax-carving-kit', 'inst-dental-loupes-ergo'],
    materialIds: ['mat-typodont-resin-teeth', 'mat-baseplate-modeling-wax'],
    preparation: [
      'چیدمان چهار پره‌مولر شاخص (۱۴، ۱۵، ۴۴، ۴۵) و ترسیم کانتور شش‌ضلعی در برابر گرد/مربعی سطح اکلوزال.',
      'آماده‌کردن دو مدل کست تراش‌خورده سطح اکلوزال پره‌مولر اول بالا و دوم پایین برای تمرین بازسازی مومی.',
    ],
    conceptualOverview:
      'در پره‌مولر اول بالا شیار مرکزی دراز است و یک شیار تکاملی برجسته از روی مارجینال ریج مزیال عبور می‌کند (Mesial Marginal Developmental Groove)؛ اما در پره‌مولر دوم بالا شیار مرکزی کوتاه است و چند شیار تکمیلی ظاهری چروکیده و متقارن ایجاد می‌کنند.',
    sections: [
      {
        id: 'anat-pre-sec-1',
        titleFa: 'ویژگی‌های تشخیصی پره‌مولرهای مندیبل',
        titleEn: 'Mandibular Premolar Diagnostic Anatomy',
        content:
          'در پره‌مولر اول پایین تاج به‌وضوح به سمت لینگوال خم شده، کاسپ لینگوال بسیار کوچک و غیرعملکردی است و یک شیار شاخص مزیولینگوال بین مارجینال ریج مزیال و کاسپ لینگوال قرار دارد. در پره‌مولر دوم پایین نوع سه‌کاسپ (الگوی شیار Y) رایج‌ترین فرم است که سه فوسا یا حفره و یک شیار مرکزی V یا Y شکل دارد.',
        referenceIds: ['ref-wheelers-11e'],
      },
    ],
    steps: [
      {
        id: 'anat-pre-step-1',
        order: 1,
        titleFa: 'مقایسه مستقیم و نشانه‌گذاری تفاوت پره‌مولر اول و دوم بالا',
        titleEn: 'Maxillary 1st vs 2nd Premolar Comparative Inspection',
        explanation:
          'دو دندان ۱۴ و ۱۵ را کنار هم قرار دهید؛ شش شاخص: طول شیار مرکزی، عبور شیار از مزیال مارجینال ریج، عمق فرورفتگی مزیال سرویکال، انحنای نوک کاسپ باکال به مزیال یا دیستال (در پره‌مولر اول بالا شیب مزیال کاسپ باکال بلندتر است!) و تعداد ریشه را مقایسه کنید.',
        substeps: [
          'بررسی نکته استثنایی پره‌مولر اول بالا: شیب مزیال کاسپ باکال در این دندان بلندتر از شیب دیستال است (برخلاف اغلب دندان‌ها).',
          'ثبت تفاوت ارتفاع کاسپ باکال و لینگوال (اختلاف ۱ میلی‌متر در اول بالا و هم‌سطح بودن نسبی در دوم بالا).',
        ],
        importantNotes: ['طولانی‌تر بودن شیب مزیال در پره‌مولر اول بالا پرکاربردترین علامت تعیین سمت راست و چپ این دندان است.'],
        qualityChecks: ['ترسیم صحیح نمای اکلوزال شش‌ضلعی نامتقارن برای ۱۴ در برابر بیضی متقارن برای ۱۵.'],
        imageIds: ['img-p4-anat-canine-premolar-contours', 'img-p4-anat-occlusal-compass-pkt'],
        referenceIds: ['ref-wheelers-11e'],
      },
      {
        id: 'anat-pre-step-2',
        order: 2,
        titleFa: 'بررسی شیب لینگوالی و تفکیک الگوهای Y/H/U در پره‌مولرهای پایین',
        titleEn: 'Mandibular Premolar Lingual Inclination & Groove Patterns',
        explanation:
          'روی دندان‌های ۴۴ و ۴۵ از نمای مزیال میزان لینگوال تیلت تاج روی محور ریشه و تقاطع Transverse Ridge را ببینید، سپس الگوی شیار Y سه‌کاسپی پره‌مولر دوم پایین را تحلیل کنید.',
        substeps: [
          'مشخص‌کردن اندازه کاسپ مزیولینگوال نسبت به دیستولینگوال در فرم سه‌کاسپی پره‌مولر دوم پایین.',
          'نشانه‌گذاری مزیولینگوال دولوپمنتال گروو روی پره‌مولر اول پایین.',
        ],
        importantNotes: ['انحنای لینگوال تاج در پره‌مولر اول پایین باعث می‌شود هنگام تراش حفره کلاس I، فرز باید کمی به سمت لینگوال متمایل شود تا شاخک پالپی باکال اکسپوز نشود.'],
        qualityChecks: ['ترسیم و تفکیک کامل ۳ الگوی اکلوزال Y، H و U.'],
        imageIds: ['img-p4-anat-occlusal-compass-pkt', 'img-anat-basic-tooth-svg'],
        referenceIds: ['ref-wheelers-11e'],
      },
      {
        id: 'anat-pre-step-3',
        order: 3,
        titleFa: 'وکس‌آپ اکلوزال پره‌مولر اول بالا و دوم پایین با ابزارهای PKT',
        titleEn: 'Add-On Occlusal Wax-Up of Maxillary 1st & Mandibular 2nd Premolars',
        explanation:
          'با استفاده از مخروط‌های کاسپی (PKT #1) و تکمیل ستیغ‌های مثلثی (PKT #2) و حاشیه‌ای، سطح اکلوزال پره‌مولر اول بالا و فرم Y پره‌مولر دوم پایین را با موم بازسازی و با کارور شیارگذاری کنید.',
        substeps: [
          'شکل‌دهی دقیق فوساهای مثلثی مزیال و دیستال و عبور دادن شیار مزیومارژینال در پره‌مولر اول بالا.',
          'ایجاد دو کاسپ لینگوال تفکیک‌شده توسط شیار لینگوال در پره‌مولر دوم پایین.',
        ],
        importantNotes: ['مرز بین شیارهای اصلی و ریج‌های مثلثی باید تیز و خوانا باشد نه ساییده‌شده و پهن.'],
        qualityChecks: ['انطباق تماس اکلوزال و وجود وضوح کامل شیار مزیومارژینال و الگوی Y.'],
        imageIds: ['img-p4-anat-occlusal-compass-pkt', 'img-p4-anat-canine-premolar-contours'],
        referenceIds: ['ref-wheelers-11e'],
      },
    ],
    clinicalLabNotes: [
      'در پره‌مولر اول بالا هنگام قرار دادن وج مزیال برای کلاس II باید قوس فرورفتگی سرویکومزیال (Canine Fossa) را با وج اختصاصی یا تفلون به خوبی سیل کرد.',
    ],
    checkpoints: [
      {
        id: 'anat-pre-cp-1',
        title: 'ساخت وکس‌آپ اکلوزال پره‌مولرها با تفکیک دقیق کاسپ‌ها و شیارها',
        description: 'هر دو مدل مومی دارای شیار مرکزی، مارجینال ریج و انحنای صحیح کاسپ‌ها بدون حفره هوا در موم هستند.',
        relatedStepIds: ['anat-pre-step-2', 'anat-pre-step-3'],
        referenceIds: ['ref-wheelers-11e'],
      },
    ],
    commonMistakes: [
      {
        id: 'anat-pre-mk-1',
        title: 'حکاکی سطح صاف به جای ستیغ‌های مثلثی همگرا به سمت شیار مرکزی',
        cause: 'تخت‌کردن کامل سطح اکلوزال با اسپاتول قبل از ترسیم مثلث‌های ستیغ کاسپی.',
        whyItMatters: 'باعث از بین رفتن آناتومی عملکردی و شکنندگی نقاط تماس می‌شود.',
        prevention: 'ساخت مرحله‌ای با متد PKT: اول قله کاسپ‌ها، سپس ستیغ‌های محیطی و مارجینال ریج‌ها، و در آخر ستیغ‌های مثلثی.',
        relatedStepIds: ['anat-pre-step-3'],
        referenceIds: ['ref-wheelers-11e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'anat-pre-ev-1',
        title: 'ارزیابی وکس‌آپ اکلوزال و شناسنامه مورفولوژیک پره‌مولرها',
        acceptanceThreshold: 'وضوح شیار مزیومارژینال در ۱۴، تفاوت صحیح ارتفاع کاسپ‌ها، و تفکیک دو کاسپ لینگوال در ۴۵.',
        rejectionCriteria: 'برعکس بودن نسبت ارتفاع کاسپ‌ها، حذف تیغه عرضی ۴۴ یا نبود شیارهای مثلثی.',
        referenceIds: ['ref-wheelers-11e'],
      },
    ],
    completionIndicators: ['تحویل دو وکس‌آپ اکلوزال پره‌مولر به همراه برگه مقایسه ۴ پره‌مولر فک بالا و پایین.'],
    deliverables: [
      {
        id: 'anat-pre-del-1',
        title: 'دو مدل وکس‌آپ اکلوزال پره‌مولر (۱۴ و ۴۵) + برگه مقایسه مورفولوژیک',
        description: 'مدل مانت‌شده و فرم مکتوب — ۲ وکس‌آپ + ۱ برگه',
        requiredCount: 1,
        criteria: ['استثنای شیب مزیال بلندتر کاسپ باکال پره‌مولر اول بالا ثبت و کنترل شد.', 'فرورفتگی مزیال پره‌مولر اول بالا و مزیولینگوال گروو ۴۴ شناسایی شد.', 'الگوهای H، Y و U برای پره‌مولر دوم پایین مقایسه و وکس‌آپ Y تکمیل شد.'],
        isMandatory: true,
        relatedStepIds: ['anat-pre-step-1', 'anat-pre-step-2', 'anat-pre-step-3'],
      },
    ],
    keywords: ['پره‌مولر', 'شیار مزیومارژینال', 'الگوی Y', 'Lingual Tilt', 'PKT', 'Transverse Ridge'],
    relatedTaskIds: ['anat-anterior-premolar-carving', 'anat-molar-groove-cusp-patterns'],
    referenceIds: ['ref-wheelers-11e'],
    images: ['img-cand-117-anat-premolar-occlusal', 'img-p4-anat-canine-premolar-contours', 'img-p4-anat-occlusal-compass-pkt'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'anat-molar-groove-cusp-patterns',
    slug: 'anat-molar-cusp-arrangement-oblique-ridge-and-grooves',
    categoryId: 'cat-dental-anatomy',
    titleFa: 'تحلیل الگوی کاسپ‌ها، ستیغ مایل (Oblique Ridge) و شیارهای رشد مولرهای بالا و پایین',
    titleEn: 'Molar Cusp Proportions, Oblique Ridge & Groove Patterns (Maxillary vs Mandibular)',
    shortDescription:
      'تفکیک ساختاریافته مولرهای اول و دوم فک بالا و پایین بر اساس ستیغ مایل، کاسپ کارابلی، الگوی شیار + و Y5، و ترتیب بزرگی کاسپ‌ها.',
    fullIntroduction:
      'مولرهای دائمی ستون اصلی حمایت اکلوژن خلفی و شایع‌ترین دندان‌های مورد تمرین در بخش‌های ترمیمی، اندو و پروتز هستند. تفاوت بنیادی مولرهای بالا (طرح کلی لوزی با ستیغ مایل متصل‌کننده کاسپ ML به DB و ۴ کاسپ + کارابلی) با مولرهای پایین (طرح کلی پنج‌ضلعی/مستطیلی با ۵ کاسپ در مولر اول و ۴ کاسپ صلیبی در مولر دوم) پایه تمام کارهای بازسازی اکلوزال است.',
    educationalRelevance:
      'فهم دقیق محل Transverse Groove of Oblique Ridge و خط عبور شیارهای باکال و دیستولینگوال، امکان بازسازی ترمیم‌های کلاس I/II و تراش وکس‌آپ بدون ایجاد تداخل اکلوژنی (Working/Balancing Interference) را فراهم می‌کند.',
    difficulty: 'intermediate',
    estimatedDuration: '۷۵ دقیقه',
    modelRequirement: 'دندان‌های مولر اول و دوم بالا و پایین فانتوم (۱۶، ۱۷، ۴۶، ۴۷) به همراه پودر شاخص رنگی یا مداد آبی/قرمز',
    toothSpecification: 'مولر اول و دوم ماگزیلا و مندیبل',
    learningObjectives: [
      'رتبه‌بندی دقیق اندازه کاسپ‌ها در مولر اول بالا (ML > MB > DB > DL > Carabelli) و مولر اول پایین (MB > ML > DL > DB > D)',
      'نشانه‌گذاری دقیق مسیر Oblique Ridge بین کاسپ مزیوپالاتال و دیستوباکال در مولرهای بالا',
      'تمایز الگوی شیار پنج‌کاسپی (Dryopithecus Y-groove) مولر اول پایین از الگوی متقاطع صلیبی (+) چهارکاسپی مولر دوم پایین',
    ],
    prerequisites: ['anat-numbering-landmarks', 'anat-premolar-occlusal-anatomy'],
    requiredInstruments: ['لوپ آموزشی', 'مداد ترسیمی یا ماژیک بسیار نازک ضدآب', 'پنس و کالیپر اندازه‌گیری'],
    requiredMaterials: ['دندان‌های مدل مولر بالا و پایین (۴ عدد) + موم رنگی و کارور برای رفع خطا روی کست'],
    instrumentIds: ['inst-dental-loupes-ergo', 'inst-cotton-pliers', 'inst-wax-carving-kit'],
    materialIds: ['mat-typodont-resin-teeth', 'mat-baseplate-modeling-wax'],
    preparation: [
      'پاکسازی کامل سطوح اکلوزال دندان‌های مدل و رسم جدول مقایسه ۴ مولر.',
      'آماده‌سازی ماژیک‌های ظریف دو رنگ (قرمز برای قله کاسپ‌ها و ریج‌ها، آبی برای فوساها و شیارها).',
    ],
    conceptualOverview:
      'در نمای اکلوزال مولر اول بالا، زوایای حاده (کوچک‌تر از ۹۰ درجه) در نواحی مزیوباکال و دیستولینگوال قرار دارند و زوایای منفرجه در مزیولینگوال و دیستوباکال دیده می‌شوند (شکل لوزی Rhomboidal) که به تشخیص سمت راست و چپ کمک می‌کند.',
    sections: [
      {
        id: 'anat-molar-sec-1',
        titleFa: 'ویژگی‌های افتراقی مولر اول و دوم در هر دو فک',
        titleEn: '1st vs 2nd Molar Differentiation Traits',
        content:
          'در مولر اول بالا هر ۵ ویژگی (لوزی متعادل، کارابلی روی ML، کاسپ DL برجسته و سه ریشه واگرا) کامل‌تر است، در حالی که در مولر دوم بالا کاسپ DL به‌شدت کوچک یا حذف (فرم قلبی) و ریشه‌ها همگراتر به سمت دیستال می‌شوند. در پایین، مولر اول ۵ کاسپ (۳ باکال، ۲ لینگوال) با ۲ شیار باکالی (MB و DB) دارد، ولی مولر دوم ۴ کاسپ متقارن با تنها یک شیار باکال دارد.',
        referenceIds: ['ref-wheelers-11e'],
      },
    ],
    steps: [
      {
        id: 'anat-molar-step-1',
        order: 1,
        titleFa: 'ترسیم هندسه لوزی و ستیغ مایل در مولرهای اول و دوم بالا',
        titleEn: 'Maxillary Molar Rhomboid & Oblique Ridge Mapping',
        explanation:
          'روی سطح اکلوزال دندان‌های ۱۶ و ۱۷، قله چهار کاسپ اصلی و توبرکل کارابلی را با نقاط قرمز علامت بزنید و مسیر ستیغ مایل را از کاسپ مزیوپالاتال به دیستوباکال مشخص کنید.',
        substeps: [
          'رسم مسیر شیار دیستولینگوال که در موازات ستیغ مایل به سمت فوسای دیستال می‌رود.',
          'بررسی همگرایی بیشتر ریشه‌ها و کوچک‌تر بودن کاسپ DL در مولر دوم نسبت به مولر اول بالا.',
        ],
        importantNotes: ['در تراش کلاس I محافظه‌کارانه، حفظ ستیغ مایل (اگر پوسیده نباشد) باعث حفظ استحکام تاج مولر بالا می‌شود.'],
        qualityChecks: ['ترسیم دقیق زوایای حاده MB و DL روی تصویر اکلوزال ۱۶.'],
        imageIds: ['img-p4-anat-occlusal-compass-pkt', 'img-endo-molar-diagram'],
        referenceIds: ['ref-wheelers-11e'],
      },
      {
        id: 'anat-molar-step-2',
        order: 2,
        titleFa: 'تحلیل الگوی ۵ کاسپی و رتبه‌بندی ابعاد در مولر اول و دوم پایین',
        titleEn: 'Mandibular Molar Cusp Count & Y vs + Groove Analysis',
        explanation:
          'در دندان ۴۶، سه کاسپ باکال (MB، DB، Distal) و دو کاسپ لینگوال (ML، DL) را شماره‌گذاری کنید و تقاطع خطوط شیار Y را از تلاقی صلیبی (+) در مولر دوم پایین متمایز نمایید.',
        substeps: [
          'بررسی ابعاد باکولینگوال کاسپ‌های لینگوال که تیزتر و بلندتر از کاسپ‌های باکال گردشده (Supporting) هستند.',
          'مشاهده بزرگ‌تر بودن قطر مزیودیستال نسبت به باکولینگوال در مولرهای پایین (برخلاف مولرهای بالا).',
        ],
        importantNotes: ['در مولر اول پایین ریشه مزیال همیشه پهن‌تر، بلندتر و دوکاناله است و انحنای باکولینگوال مشهودتری دارد.'],
        qualityChecks: ['مشخص کردن صحیح محل ۲ شیار باکال در ۴۶ در برابر ۱ شیار باکال در ۴۷.'],
        imageIds: ['img-p4-anat-occlusal-compass-pkt', 'img-p4-anat-root-cross-sections'],
        referenceIds: ['ref-wheelers-11e'],
      },
      {
        id: 'anat-molar-step-3',
        order: 3,
        titleFa: 'تمرین عملی تشخیص سمت و کد FDI روی مجموعه مولرهای مخلوط',
        titleEn: 'Blind Molar Side & Arch Identification Drill',
        explanation:
          '۸ مدل مولر بالا و پایین راست و چپ را بدون برچسب با چشمان بسته با لمس کانتور یا با بررسی سریع نمای اکلوزال در جدول ۴ ویژگی کلیدی (شکل لوزی/پنج‌ضلعی، انحنای ریشه به دیستال، محل کوچک‌ترین کاسپ، موقعیت CEJ) کدگذاری کنید.',
        substeps: [
          'ثبت تفاوت جهت‌گیری انحنای ریشه‌ها به سمت دیستال در همه مولرها.',
          'ارائه دلایل تشخیص برای هر دندان به مربی یا هم‌تیمی.',
        ],
        importantNotes: ['در هر دو مولر بالا و پایین، بعد باکولینگوال تاج در نیمه مزیال پهن‌تر از نیمه دیستال است (Mesial Broadness).'],
        qualityChecks: ['دقت ۱۰۰٪ در تعیین شماره FDI تمام ۸ مولر.'],
        imageIds: ['img-anat-fdi-universal-svg', 'img-p4-anat-occlusal-compass-pkt'],
        referenceIds: ['ref-wheelers-11e', 'ref-ada-tooth-numbering'],
      },
    ],
    clinicalLabNotes: [
      'هنگام کاروینگ آمالگام کلاس I روی مولر اول پایین، تداوم طبیعی شیار مرکزی و شیار مزیوباکال باید بدون تیز کردن بیش‌ازحد دیواره حفره بازسازی شود.',
    ],
    checkpoints: [
      {
        id: 'anat-molar-cp-1',
        title: 'نشانه‌گذاری کامل ستیغ مایل و شیارهای چهار مولر شاخص',
        description: 'هر ۴ دندان از نظر ترتیب بزرگی کاسپ، الگوی شیار و جهت ریشه صحیح تحلیل شدند.',
        relatedStepIds: ['anat-molar-step-1', 'anat-molar-step-2'],
        referenceIds: ['ref-wheelers-11e'],
      },
    ],
    commonMistakes: [
      {
        id: 'anat-molar-mk-1',
        title: 'ترسیم ستیغ مایل بین کاسپ MB و DL در مولر اول بالا',
        cause: 'جابه‌جایی ذهنی جهت قطری لوزی تاج مولر.',
        whyItMatters: 'باعث تراش یا وکس‌آپ کاملاً معکوس و نامتوازن دندان مولر می‌شود.',
        prevention: 'به یاد سپردن جفت بزرگ-کوچک مقابل: ستیغ مایل بزرگ‌ترین کاسپ (ML) را به کاسپ DB وصل می‌کند.',
        relatedStepIds: ['anat-molar-step-1'],
        referenceIds: ['ref-wheelers-11e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'anat-molar-ev-1',
        title: 'دقت شناسایی و نقشه‌برداری مولرهای ۱ و ۲ بالا و پایین',
        acceptanceThreshold: 'تشخیص ۸ از ۸ مولر مخلوط و رسم صحیح ستیغ مایل و الگوی Y5 / +4.',
        rejectionCriteria: 'جابه‌جایی جهت ستیغ مایل یا اشتباه گرفتن تعداد کاسپ‌های ۴۶ و ۴۷.',
        referenceIds: ['ref-wheelers-11e'],
      },
    ],
    completionIndicators: ['تحویل فرم نقشه‌های اکلوزال مولرها و موفقیت کامل در آزمون شناسایی ۸ مولر.'],
    deliverables: [
      {
        id: 'anat-molar-del-1',
        title: 'کاربرگ نقشه‌برداری کاسپ‌ها و شیارهای ۴ مولر + نتیجه شناسایی ۸ دندان',
        description: 'برگه عملی امضاشده و مدل‌های نشانه‌گذاری‌شده (قابل پاک شدن) — ۱ مجموعه کامل',
        requiredCount: 1,
        criteria: ['مسیر ستیغ مایل بین ML و DB روی ۱۶ و ۱۷ نشانه‌گذاری شد.', 'تفاوت الگوی ۵ کاسپی ۴۶ و ۴ کاسپی ۴۷ مشخص شد.', 'کاهش عرض باکولینگوال از مزیال به دیستال و انحنای اپیکال ریشه‌ها بررسی شد.'],
        isMandatory: true,
        relatedStepIds: ['anat-molar-step-1', 'anat-molar-step-2', 'anat-molar-step-3'],
      },
    ],
    keywords: ['مولر', 'ستیغ مایل', 'کارابلی', 'Oblique Ridge', 'Dryopithecus Y5', 'Molar Morphology'],
    relatedTaskIds: ['anat-molar-morphology-waxup', 'anat-occlusion-functional-contacts'],
    referenceIds: ['ref-wheelers-11e', 'ref-ada-tooth-numbering'],
    images: ['img-cand-118-molar-occlusal', 'img-p4-anat-occlusal-compass-pkt', 'img-endo-molar-diagram', 'img-anat-fdi-universal-svg'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'anat-occlusion-functional-contacts',
    slug: 'anat-occlusal-compass-centric-stops-and-excursions',
    categoryId: 'cat-dental-anatomy',
    titleFa: 'قطب‌نمای اکلوژن (Occlusal Compass)، نقاط تماس مرکزی و مسیرهای حرکتی فک',
    titleEn: 'Occlusal Compass, Centric Supporting Contacts & Excursive Pathways',
    shortDescription:
      'نقشه‌برداری عملی نقاط تماس سنتریک (Cusp-to-Fossa و Cusp-to-Marginal Ridge)، کاسپ‌های نگهدارنده (BULL) و مسیر حرکات پروترزیو، لترورتروسیو و مدیوتروسیو روی کست.',
    fullIntroduction:
      'اکلوژن دندانی فصل مشترک آناتومی، ترمیمی، پروتز و ارتودنسی است. بدون درک اینکه کاسپ‌های پالاتال بالا و باکال پایین کاسپ‌های عملکردی/نگهدارنده (Stamp / Supporting Cusps) هستند و چگونه در حین حرکات طرفی (Laterotrusive / Working) و غیرکاری (Mediotrusive / Non-working) از میان شیارهای فرار عبور می‌کنند، هر وکس‌آپ یا ترمیم دچار تماس زودرس یا شکستگی خواهد شد.',
    educationalRelevance:
      'تمرین قطب‌نمای اکلوژن (PKT Occlusal Compass) روی کست فانتوم به دانشجو یاد می‌دهد پیش از افزودن یا تراش موم و کامپوزیت، مسیر ایمن شیارها و محل دقیق تماس سه‌نقطه‌ای (Tripodization) را پیش‌بینی کند.',
    difficulty: 'intermediate',
    estimatedDuration: '۹۰ دقیقه',
    modelRequirement: 'دو کست کامل فک بالا و پایین فانتوم مانت‌شده روی آرتیکولاتور با رابطه کلاس I',
    toothSpecification: 'قوس خلفی کامل بالا و پایین (پره‌مولرها و مولرها)',
    learningObjectives: [
      'تمایز کاسپ‌های عملکردی (نگهدارنده: پالاتال بالا و باکال پایین) از کاسپ‌های راهنما (BULL: باکال بالا و لینگوال پایین)',
      'تست و ثبت نقاط تماس در حداکثر درهم‌رفتگی (MIP) با کاغذ کاربن رنگی و نوار شیم‌استاک',
      'ترسیم بردارهای رنگی قطب‌نمای اکلوژن (Protrusive، Laterotrusive، Mediotrusive و Immediate Sideshift) روی سطح فوسای مولر بالا و پایین',
    ],
    prerequisites: ['anat-premolar-occlusal-anatomy', 'anat-molar-groove-cusp-patterns'],
    requiredInstruments: ['آرتیکولاتور نیمه‌تنظیم‌شونده با کست مانت‌شده', 'پنس میلر نگهدارنده کاغذ کاربن', 'کارور موم و قلم موی رنگ'],
    requiredMaterials: ['کاغذ کاربن دو‌رنگ (آبی و قرمز)، نوار تست شیم‌استاک ۸ میکرون و رنگ یا ماژیک بسیار نازک برای قطب‌نما'],
    instrumentIds: ['inst-articulator-facebow', 'inst-cotton-pliers', 'inst-wax-carving-kit'],
    materialIds: ['mat-typodont-resin-teeth', 'mat-baseplate-modeling-wax'],
    preparation: [
      'اطمینان از سفت بودن پین اینسایزال آرتیکولاتور روی صفر و قفل مرکزی محور لولایی هنگام ثبت تماس‌های اولیه.',
      'تمیزکردن دندان‌های کست فانتوم با الکل برای پاک‌کردن آثار کاغذ کاربن قبلی.',
    ],
    conceptualOverview:
      'قانون BULL بیان می‌کند که کاسپ‌های Buccal Upper و Lingual Lower غیرعملکردی (Guiding) هستند و لبه‌های تیزتری برای محافظت از گونه و زبان در برش غذا دارند؛ در مقابل کاسپ‌های پالاتال بالا در فوسای مرکزی پایین و کاسپ‌های باکال پایین در فوسای مرکزی یا مارجینال ریج بالا (مانند دندان-به-دو-دندان کلاس I ویلرز) قرار می‌گیرند.',
    sections: [
      {
        id: 'anat-occ-sec-1',
        titleFa: 'منطق شیارهای فرار در قطب‌نمای اکلوژن',
        titleEn: 'Escape Groove Geometry in the Occlusal Compass',
        content:
          'کاسپ عملکردی که در فوسای مرکزی قرار دارد هنگام حرکت فک پایین باید از میان شیارهای آناتومیک بدون برخورد با ستیغ کاسپ مقابل عبور کند: در فک بالا حرکت کاری به سمت باکال، حرکت غیرکاری به سمت مزیوپالاتال (بین ستیغ مایل و کاسپ ML) و حرکت جلویی (Protrusive) مستقیماً به سمت دیستال در شیار مرکزی هدایت می‌شود؛ در فک پایین جهت بردارها دقیقاً معکوس فک بالاست.',
        referenceIds: ['ref-wheelers-11e', 'ref-rosenstiel-6e'],
      },
    ],
    steps: [
      {
        id: 'anat-occ-step-1',
        order: 1,
        titleFa: 'ثبت تماس‌های استاتیک MIP با کاغذ کاربن آبی و شیم‌استاک',
        titleEn: 'Static MIP Contact Recording with Articulating Paper & Shimstock',
        explanation:
          'کاغذ کاربن آبی را بین دندان‌های خلفی بگذارید و آرتیکولاتور را در MIP چند بار ضربه بزنید تا نقاط تماس نقطه‌ای روی کاسپ‌های نگهدارنده و فوساها ثبت شود، سپس تداوم تماس هر جفت دندانی را با کشیدن نوار شیم‌استاک کنترل کنید.',
        substeps: [
          'تفکیک تماس‌های نقطه‌ای مطلوب (Pinpoint Contacts) از لکه‌های پهن تماس (Broad Smears).',
          'ثبت جفت‌دندان‌های درگیر در برگه نقشه اکلوژن.',
        ],
        importantNotes: ['کاسپ مزیوپالاتال مولر اول بالا در کلاس I دقیقاً داخل فوسای مرکزی مولر اول پایین می‌نشیند (کلید اکلوژن سنتریک).'],
        qualityChecks: ['ثبت تماس متقارن دوطرفه خلفی بدون بلند شدن پین اینسایزال.'],
        imageIds: ['img-p4-anat-occlusal-compass-pkt', 'img-p4-inst-hanau-semi-adjustable-articulator'],
        referenceIds: ['ref-wheelers-11e', 'ref-rosenstiel-6e'],
      },
      {
        id: 'anat-occ-step-2',
        order: 2,
        titleFa: 'رسم و ثبت مسیرهای حرکتی (پروتروژن، کاری و غیرکاری) با کاغذ قرمز',
        titleEn: 'Dynamic Excursive Pathway Mapping',
        explanation:
          'پس از ثبت نقاط آبی سنتریک، کاغذ قرمز را قرار داده و فک پایین آرتیکولاتور را به ترتیب به جلو (Protrusive)، سمت راست و سمت چپ هدایت کنید تا وجود راهنمای قدامی/کانینی و نبود تماس‌های مزاحم خلفی در حرکات غیرکاری ارزیابی شود.',
        substeps: [
          'مشاهده جدا شدن سریع دندان‌های خلفی هنگام راهنمایی کانین یا گروه قدامی (Posterior Disclusion).',
          'ترسیم بردارهای رنگی قطب‌نما روی نمونه مولر بالا و مولر پایین.',
        ],
        importantNotes: ['در دندان‌های طبیعی و بازسازی ثابت ایده آل، در حرکات طرفی نباید تداخل غیرکاری (Balancing Interference) وجود داشته باشد.'],
        qualityChecks: ['ترسیم ۴ بردار رنگ‌بندی‌شده استاندارد روی کاربرگ قطب‌نمای مولر اول بالا و پایین.'],
        imageIds: ['img-p4-anat-occlusal-compass-pkt', 'img-p4-cd-balanced-occlusion-curves'],
        referenceIds: ['ref-wheelers-11e', 'ref-rosenstiel-6e'],
      },
      {
        id: 'anat-occ-step-3',
        order: 3,
        titleFa: 'شبیه‌سازی و اصلاح تماس سه‌نقطه‌ای (Tripodization) روی وکس‌آپ تک‌دندان',
        titleEn: 'Tripodization Contact Verification on Waxed Molar',
        explanation:
          'در یک دندان ۱۶ یا ۴۶ دارای حفره وکس‌آپ آماده، تماس سه‌نقطه‌ای کاسپ مقابل را حول فوسای مرکزی با پودر شاخص مومی (Zinc Stearate / Talc) تنظیم کرده و عبور آزاد از شیارها را در آرتیکولاتور تایید کنید.',
        substeps: [
          'تراش ظریف مازاد موم از محل تداخل خطی بدون حذف نقاط سه‌گانه توقف مرکزی.',
          'تمیزکردن مدل و کنترل با شیم‌استاک در حالت بسته.',
        ],
        importantNotes: ['تماس سه‌نقطه‌ای روی دامنه‌های محدب فوسا از جابه‌جایی جانبی دندان جلوگیری کرده و ثبات اکلوژن را حفظ می‌کند.'],
        qualityChecks: ['تایید نگه‌داشتن شیم‌استاک در بسته شدن مرکزی و رها شدن فوری آن در حرکت طرفی.'],
        imageIds: ['img-p4-anat-occlusal-compass-pkt'],
        referenceIds: ['ref-rosenstiel-6e', 'ref-wheelers-11e'],
      },
    ],
    clinicalLabNotes: [
      'همیشه پیش از استفاده از کاغذ کاربن، سطح موم یا کامپوزیت را کاملاً خشک کنید تا آثار رنگ پخش نشوند.',
    ],
    checkpoints: [
      {
        id: 'anat-occ-cp-1',
        title: 'نقشه‌برداری کامل قطب‌نمای اکلوژن و تماس‌های MIP',
        description: 'نقاط تماس آبی و ردهای حرکتی قرمز به همراه نقشه برداری مولر اول بالا و پایین ثبت شد.',
        relatedStepIds: ['anat-occ-step-1', 'anat-occ-step-2'],
        referenceIds: ['ref-wheelers-11e'],
      },
    ],
    commonMistakes: [
      {
        id: 'anat-occ-mk-1',
        title: 'ساخت یک تماس تکی روی نوک کاسپ به جای سه‌نقطه‌ای در اطراف فوسا و یا باقی گذاشتن تداخل غیرکاری',
        cause: 'چک نکردن حرکات طرفی آرتیکولاتور پس از اتمام وکس‌آپ در حالت بسته.',
        whyItMatters: 'ایجاد ترومای اکلوژنی یا شکستگی موم و سرامیک در حرکت جانبی فک.',
        prevention: 'تست اجباری تمامی حرکات آرتیکولاتور با کاغذ قرمز بعد از تثبیت تماس آبی سنتریک.',
        relatedStepIds: ['anat-occ-step-2', 'anat-occ-step-3'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'anat-occ-ev-1',
        title: 'صحت ثبت تماس‌های استاتیک و دینامیک و ترسیم قطب‌نما',
        acceptanceThreshold: 'تشخیص صحیح کاسپ‌های نگهدارنده (BULL برعکس)، ثبت نقاط تماس MIP و نبود تماس غیرکاری در وکس‌آپ.',
        rejectionCriteria: 'برعکس بودن جهت بردارهای پروتروژن در فک بالا و پایین یا باقی ماندن تداخل Balancing.',
        referenceIds: ['ref-wheelers-11e', 'ref-rosenstiel-6e'],
      },
    ],
    completionIndicators: ['تحویل کست مانت‌شده با وکس‌آپ تست‌شده به همراه کاربرگ قطب‌نمای اکلوژن.'],
    deliverables: [
      {
        id: 'anat-occ-del-1',
        title: 'کاربرگ ترسیمی Occlusal Compass + نمونه وکس‌آپ مولر تست‌شده روی آرتیکولاتور',
        description: 'برگه دو‌رنگ اکلوژن و مدل مانت‌شده — ۱ مجموعه کامل',
        requiredCount: 1,
        criteria: ['کاسپ‌های عملکردی (پالاتال بالا، باکال پایین) و راهنما تفکیک شدند.', 'تماس‌های آبی MIP و مسیرهای قرمز حرکتی روی کست ثبت شدند.', 'هیچ تداخل طرفی در وکس‌آپ مولر تست‌شده با آرتیکولاتور باقی نماند.'],
        isMandatory: true,
        relatedStepIds: ['anat-occ-step-1', 'anat-occ-step-2', 'anat-occ-step-3'],
      },
    ],
    keywords: ['قطب‌نمای اکلوژن', 'تماس سنتریک', 'Occlusal Compass', 'BULL', 'Tripodization', 'Shimstock'],
    relatedTaskIds: ['anat-molar-morphology-waxup', 'cd-balanced-occlusion-setup'],
    referenceIds: ['ref-wheelers-11e', 'ref-rosenstiel-6e'],
    images: ['img-cand-119-anat-occlusal-compass', 'img-p4-anat-occlusal-compass-pkt', 'img-p4-inst-hanau-semi-adjustable-articulator', 'img-p4-cd-balanced-occlusion-curves'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  // =========================================================================
  // 12. DENTAL MATERIALS (+5)
  // =========================================================================
  {
    id: 'mat-amalgam-trituration-handling',
    slug: 'mat-amalgam-trituration-creep-and-mercury-hygiene',
    categoryId: 'cat-dental-materials',
    titleFa: 'آماده‌سازی کپسول آمالگام، کنترل زمان تریتوراسیون و اصول بهداشت جیوه در آزمایشگاه',
    titleEn: 'Dental Amalgam Trituration Control, Alloy Phases & Laboratory Mercury Hygiene',
    shortDescription:
      'شناخت فازهای متالورژیک آمالگام با مس بالا، تنظیم آمالگاماتور بر اساس دستور کارخانه، تشخیص مخلوط نرمال از Under/Over-triturated و رعایت پروتکل مدیریت ضایعات آمالگام.',
    fullIntroduction:
      'آمالگام دندانی با مس بالا (High-Copper Spherical یا Admixed) اگرچه از نظر تکنیکی مقاوم است، اما کیفیت مکانیکی و خوردگی آن به‌شدت به انرژی و زمان هم‌زدن مکانیکی (Trituration)، سرعت متراکم‌سازی (Condensation) پیش از افت پلاستیسیته و رعایت دقیق بهداشت جیوه در آزمایشگاه وابسته است.',
    educationalRelevance:
      'شناخت تفاوت مخلوط کم‌سایش‌شده (شکننده و خشن) در برابر بیش‌سایش‌شده (بسیار گرم و چسبنده با ست‌شدن سریع) به دانشجو امکان کنترل دقیق کیفیت ترمیم و حفظ ایمنی محیط آزمایشگاه را می‌دهد.',
    difficulty: 'introductory',
    estimatedDuration: '۶۰ دقیقه',
    modelRequirement: 'کپسول‌های آمالگام استاندارد (تک و دوز دوگانه) یا کپسول‌های تمرینی + قالب حفره‌دار آزمایشگاهی و دستگاه آمالگاماتور',
    toothSpecification: 'بلوک تست متالورژی یا حفره استاندارد فانتوم (تمرین آزمایشگاهی بدون تماس با بیمار)',
    learningObjectives: [
      'تفکیک ویژگی‌های پودری تراشه‌ای (Lathe-cut)، کروی (Spherical) و مخلوط (Admixed) از نظر نیاز به فشار کندانس',
      'تنظیم زمان و سرعت آمالگاماتور مطابق IFU سازنده و تشخیص چشمی-لمسی مخلوط نرمال، کم‌تریتوره و پرتریتوره',
      'اجرای پروتکل استاندارد جمع‌آوری و تفکیک پسماند آمالگام در ظرف درب‌دار با محلول تثبیت‌کننده طبق قوانین محیط‌زیست',
    ],
    prerequisites: ['mat-alginate-gypsum', 'ic-ppe-hand-hygiene'],
    requiredInstruments: ['دستگاه آمالگاماتور کپسولی با درب محافظ', 'ظرف داپن فلزی/شیشه‌ای', 'ست کریر و کندانسور و کارور آمالگام'],
    requiredMaterials: ['کپسول‌های آمالگام با مس بالا (High-Copper)، ماسک، دستکش نیتریل و ظرف زباله ضایعات آمالگام'],
    instrumentIds: ['inst-amalgam-carrier-condenser'],
    materialIds: ['mat-dental-amalgam', 'mat-ppe-barriers'],
    preparation: [
      'بستن پنجره یا روشن‌کردن تهویه محیطی، پوشیدن عینک، ماسک و دستکش و بستن کامل درب آمالگاماتور پیش از روشن کردن.',
      'مطالعه بروشور کارخانه کپسول برای یافتن زمان دقیق تریتوراسیون (معمولاً ۸ تا ۱۲ ثانیه بسته به قدرت دستگاه).',
    ],
    conceptualOverview:
      'افزودن مس بالای ۱۲٪ در آمالگام‌های مدرن فاز ضعیف و خورنده گاما-۲ (Sn7-8Hg) را حذف یا کاهش شدید می‌دهد و به جای آن فاز اتا (Cu6Sn5) ایجاد می‌کند؛ این امر مقاومت فشاری و دوام لبه‌های ترمیم را افزایش می‌دهد.',
    sections: [
      {
        id: 'mat-amg-sec-1',
        titleFa: 'تشخیص عینی کیفیت تریتوراسیون',
        titleEn: 'Visual & Tactile Assessment of Trituration Quality',
        content:
          'مخلوط نرمال (Properly Triturated) یکدست، براق، بدون خرده‌ریزه خشک، کمی گرم و به‌راحتی به صورت توده منسجم در کف داپن جمع می‌شود. مخلوط کم‌سایش‌شده (Under-triturated) کدر، پودری و شکننده است و مقاومت فشاری پایینی دارد. مخلوط بیش‌سایش‌شده (Over-triturated) خیلی براق، بسیار خمیری/شُل، داغ، چسبنده به جدار کپسول و با زمان کار بسیار کوتاه است.',
        referenceIds: ['ref-phillips-13e', 'ref-sturdevant-7e'],
      },
    ],
    steps: [
      {
        id: 'mat-amg-step-1',
        order: 1,
        titleFa: 'اجرای پروتکل سه‌گانه تریتوراسیون (عمدی کم، نرمال، بیش از حد) و مقایسه بافت',
        titleEn: 'Comparative Trituration Test (Under vs Normal vs Over)',
        explanation:
          'سه کپسول را تحت نظارت مربی به ترتیب در زمان کمتر از IFU (مثلاً ۳ ثانیه)، زمان استاندارد IFU و زمان زیاد (مثلاً ۲۰ ثانیه) در آمالگاماتور بسته هم بزنید و روی سینی شیشه‌ای یا داپن مقایسه کنید.',
        substeps: [
          'بررسی میزان باقی‌ماندن آلیاژ داخل کپسول و چسبندگی به پِستِل.',
          'لمس میزان انسجام و شکل‌پذیری با نوک کندانسور (بدون تماس دست برهنه!).',
        ],
        importantNotes: ['در برخی کپسول‌ها فعال‌سازی دستی (فشردن سر کپسول برای شکستن غشای جیوه) پیش از قرار دادن در چنگک آمالگاماتور ضروری است؛ همیشه IFU را بخوانید.'],
        qualityChecks: ['ثبت دقیق تفاوت ظاهری، چسبندگی و سرعت سخت‌شدن هر سه نمونه.'],
        imageIds: ['img-p4-mat-amalgam-capsule-alloy', 'img-p4-op-amalgam-finished-restoration', 'img-m35-126-amalgam-capsules-jar'],
        referenceIds: ['ref-phillips-13e'],
      },
      {
        id: 'mat-amg-step-2',
        order: 2,
        titleFa: 'تست کارپذیری (Working Time) و متراکم‌سازی کروی در برابر مخلوط',
        titleEn: 'Working Time & Condensation Pressure Demonstration',
        explanation:
          'مخلوط نرمال را در کمتر از ۲٫۵ تا ۳ دقیقه داخل قالب استاندارد متراکم کنید؛ از نوک کندانسور کوچک تا متوسط با ضربات هم‌پوشان استفاده کرده و لایه رویی غنی از جیوه را با کارور بردارید.',
        substeps: [
          'کنترل اینکه با گذشت بیش از ۳٫۵ دقیقه آمالگام پودر‌پودر می‌شود و نباید در حفره فشرده شود.',
          'اجتناب از تماس آمالگام با رطوبت (آلودگی رطوبتی در آمالگام حاوی روی باعث انبساط تاخیری شدید می‌شود).',
        ],
        importantNotes: ['هرگز خرده‌های آمالگام سخت‌شده یا نیمه‌سخت را به درون مخلوط تازه برنگردانید.'],
        qualityChecks: ['ایجاد سطح متراکم و بدون فضای خالی در قالب تست در بازه زمانی مجاز.'],
        imageIds: ['img-p4-mat-amalgam-capsule-alloy', 'img-m35-126-amalgamator-gm50', 'img-m35-126-amalgam-trituration-phases'],
        referenceIds: ['ref-phillips-13e', 'ref-sturdevant-7e'],
      },
      {
        id: 'mat-amg-step-3',
        order: 3,
        titleFa: 'جمع‌آوری ایمن کپسول خالی و خرده‌های آمالگام (Scrap Amalgam Management)',
        titleEn: 'Safe Amalgam Scrap Containment & Disposal',
        explanation:
          'تمام خرده‌های آمالگام، رول‌های پنبه‌ای آلوده و کپسول‌های مصرف‌شده را بدون شستن در سینک یا انداختن در زباله معمولی، با پنس جمع‌آوری کرده و به تفکیک در ظروف استاندارد ضایعات آمالگام قرار دهید.',
        substeps: [
          'بازبینی کف سینی و میز آزمایشگاه برای نبودن ذرات ریز آمالگام.',
          'بستن دوباره کپسول خالی و انداختن در محفظه مخصوص جمع‌آوری کپسول‌های مصرف‌شده.',
        ],
        importantNotes: ['آمالگام هرگز نباید همراه با زباله عفونی اتوکلاوشونده مخلوط شود زیرا حرارت اتوکلاو باعث تبخیر جیوه می‌شود!'],
        qualityChecks: ['پاکیزگی کامل میز، بسته بودن کپسول و جداسازی ۱۰۰٪ ضایعات از زباله اتوکلاوشونده.'],
        imageIds: ['img-p4-mat-amalgam-capsule-alloy', 'img-p5-wm-op-amalgam-clinical', 'img-m35-126-amalgam-mercury-hygiene'],
        referenceIds: ['ref-cdc-dental-2016', 'ref-phillips-13e'],
      },
    ],
    clinicalLabNotes: [
      'طبق تمام مراجع استاندارد، دست برهنه هرگز نباید برای چسباندن یا ورز دادن آمالگام (Mulling) با ماده تماس پیدا کند.',
    ],
    checkpoints: [
      {
        id: 'mat-amg-cp-1',
        title: 'تشخیص صحیح ۳ وضعیت تریتوراسیون و رعایت کامل بهداشت ضایعات',
        description: 'دانشجو تفاوت کم، نرمال و زیاد را توضیح داد و ضایعات را در ظرف مجزا ذخیره کرد.',
        relatedStepIds: ['mat-amg-step-1', 'mat-amg-step-3'],
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'mat-amg-mk-1',
        title: 'ریختن ضایعات آمالگام داخل سینک یا کیسه زرد اتوکلاو',
        cause: 'بی‌توجهی به قوانین پسماند فلزات سنگین در آزمایشگاه.',
        whyItMatters: 'خطر انتشار بخار جیوه در اتوکلاو و آلودگی محیط‌زیست فاضلاب.',
        prevention: 'تجهیز میز کار به ظرف مخصوص scrap آمالگام پیش از شکستن اولین کپسول.',
        relatedStepIds: ['mat-amg-step-3'],
        referenceIds: ['ref-cdc-dental-2016'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'mat-amg-ev-1',
        title: 'ارزیابی دانش متالورژیک و مدیریت ایمنی کپسول آمالگام',
        acceptanceThreshold: 'تشخیص دقیق سه حالت تریتوراسیون، متراکم‌سازی در زمان استاندارد و تفکیک کامل ضایعات.',
        rejectionCriteria: 'تماس پوست با آمالگام، فعال نکردن کپسول طبق IFU یا دفع نامناسب پسماند.',
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    completionIndicators: ['تحویل برگه مقایسه سه‌گانه تریتوراسیون و تمیزی کامل ایستگاه.'],
    deliverables: [
      {
        id: 'mat-amg-del-1',
        title: 'جدول مقایسه تست تریتوراسیون + نمونه قالب متراکم‌شده',
        description: 'برگه گزارش آزمایش مواد و قالب تست — ۱ مجموعه',
        requiredCount: 1,
        criteria: ['در دستگاه آمالگاماتور پیش از کار بسته و زمان مطابق IFU تنظیم شد.', 'تفاوت مخلوط کم، نرمال و بیش‌ازحد ثبت گردید.', 'پسماندها و کپسول‌ها در ظروف تفکیکی غیرقابل اتوکلاو تخلیه شدند.'],
        isMandatory: true,
        relatedStepIds: ['mat-amg-step-1', 'mat-amg-step-2', 'mat-amg-step-3'],
      },
    ],
    keywords: ['آمالگام', 'تریتوراسیون', 'فاز گاما ۲', 'Trituration', 'High-Copper Amalgam', 'Mercury Hygiene'],
    relatedTaskIds: ['op-amalgam-polishing-carving', 'ic-sharps-waste-management'],
    referenceIds: ['ref-phillips-13e', 'ref-sturdevant-7e', 'ref-cdc-dental-2016'],
    images: ['img-p4-mat-amalgam-capsule-alloy', 'img-p4-op-amalgam-finished-restoration', 'img-m35-126-amalgamator-gm50', 'img-m35-126-amalgam-capsules-jar', 'img-m35-126-amalgam-trituration-phases', 'img-m35-126-amalgam-mercury-hygiene', 'img-p2-126-spherodon-m-jar', 'img-p2-126-spherodon-m-capsules', 'img-p2-126-trituration-matrix-svg'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'mat-alginate-disinfection-pouring',
    slug: 'mat-alginate-dimensional-stability-disinfection-and-pouring',
    categoryId: 'cat-dental-materials',
    titleFa: 'ضدعفونی صحیح قالب آلژینات، کنترل تغییرات ابعادی (سینرزیس/ایمبیبیشن) و زمان ریختن گچ',
    titleEn: 'Alginate Disinfection, Syneresis/Imbibition Control & Immediate Gypsum Pouring',
    shortDescription:
      'مدیریت زمان طلایی بین خروج قالب آلژینات از مدل، شستشو، پاشش ضدعفونی‌کننده سازگار بدون غوطه‌وری طولانی و ریختن فوری گچ بدون اعوجاج.',
    fullIntroduction:
      'آلژینات (Irreversible Hydrocolloid) رایج‌ترین ماده قالب‌گیری اولیه در آزمایشگاه پروتز، ارتودنسی و تشخیص است، اما بزرگ‌ترین ضعف آن ناپایداری ابعادی شدید است. اگر قالب در هوای آزاد خشک بماند آب از دست داده و منقبض می‌شود (Syneresis)، و اگر در آب یا محلول ضدعفونی رها شود آب جذب کرده و متورم و دفرمه می‌گردد (Imbibition). علاوه بر آن، بزاق و مواد آلی می‌توانند قبل از ریختن کست منتقل شوند.',
    educationalRelevance:
      'اجرای پروتکل «شستشو -> اسپری ضدعفونی سازگار -> کیسه رطوبت صددرصد -> ریختن گچ در کمتر از ۱۰ تا ۱۵ دقیقه» تضمین‌کننده دقت کست مطالعاتی و تری اختصاصی است.',
    difficulty: 'introductory',
    estimatedDuration: '۷۵ دقیقه',
    modelRequirement: 'قالب گرفته‌شده آلژینات روی قوس مدل فانتوم کامل دارای دندان',
    toothSpecification: 'قوس کامل بالا یا پایین مدل فانتوم',
    learningObjectives: [
      'تبیین مکانیزم‌های تغییر ابعادی Syneresis، Evaporation و Imbibition در هیدروکلوئیدهای برگشت‌ناپذیر',
      'اجرای پروتکل استاندارد ضدعفونی قالب آلژینات (شستشوی ملایم با آب سرد، اسپری ضدعفونی تاییدشده و نگهداری زمان‌دار کوتاه در محیط مرطوب بسته)',
      'ریختن فوری گچ دندانی Type III پس از زدودن رطوبت اضافی سطح قالب با پوار هوای ملایم',
    ],
    prerequisites: ['mat-alginate-gypsum', 'ic-disinfectant-contact-time'],
    requiredInstruments: ['اسپاتول و کاسه لاستیکی مخلوط گچ', 'ویبراتور آزمایشگاهی', 'پوار هوای ملایم و تایمر'],
    requiredMaterials: ['پودر آلژینات، اسپری ضدعفونی‌کننده سطوح/قالب سازگار با هیدروکلوئید، دستمال مرطوب و کیسه پلاستیکی زیپ‌دار (Humidor موقت)'],
    instrumentIds: ['inst-rubber-bowl-mixing', 'inst-lab-spatula-knives'],
    materialIds: ['mat-alginate-impression', 'mat-dental-gypsum', 'mat-surface-disinfectant-wipes'],
    preparation: [
      'مطالعه بروشور اسپری ضدعفونی قالب برای زمان تماس مجاز (اغلب ۵ تا ۱۰ دقیقه بدون غوطه‌وری).',
      'آماده‌کردن وزن آب و گچ برای ریختن کست بلافاصله پس از پایان زمان تماس ضدعفونی.',
    ],
    conceptualOverview:
      'غوطه‌ور کردن قالب آلژینات بیش از زمان کوتاه یا قرار دادن دستمال خیس خیس (آغشته به آب روان) مستقیماً روی آلژینات باعث ایمبیبیشن می‌شود؛ تنها نگهداری کوتاه در محفظه با رطوبت اشباع نسبی (دستمال نمدار و کیسه بسته) تا ریختن فوری گچ مجاز است.',
    sections: [
      {
        id: 'mat-alg-dis-sec-1',
        titleFa: 'تاثیر رطوبت سطحی قالب روی کیفیت سطح گچ',
        titleEn: 'Impact of Residual Surface Moisture on Cast Surface Chalkiness',
        content:
          'اگر بلافاصله پیش از ریختن گچ، حوضچه‌های آب یا ضدعفونی در فرورفتگی دندان‌های قالب باقی بمانند، نسبت W/P گچ در تماس با قالب افزایش یافته و نوک کاسپ‌ها و لبه دندان‌های کست نهایی گچی، پودری و سست (Chalky Surface) می‌شوند.',
        referenceIds: ['ref-phillips-13e', 'ref-pmc-haralur-2012'],
      },
    ],
    steps: [
      {
        id: 'mat-alg-dis-step-1',
        order: 1,
        titleFa: 'گرفتن قالب بدون خطا و خارج‌سازی ضربه‌ای (Snap Removal)',
        titleEn: 'Snap Removal & Impression Inspection',
        explanation:
          'پس از مخلوط کردن آلژینات با آب خنک، قالب را روی مدل بنشانید و ۲ دقیقه پس از از دست دادن چسبندگی، با حرکت ناگهانی در امتداد محور طولی دندان‌ها خارج کنید.',
        substeps: [
          'بررسی پر بودن تمام حاشیه‌ها، نبود حباب در نوک کاسپ‌ها و عدم جداشدن آلژینات از تری.',
          'شستشوی فوری قالب زیر جریان ملایم آب سرد برای پاک کردن ذرات باقی‌مانده.',
        ],
        importantNotes: ['کشیدن آرام قالب باعث پارگی یا تغییر شکل پلاستیک آلژینات در نواحی آندرکات می‌شود.'],
        qualityChecks: ['ثبت کامل وستیبول و نبود حفره یا جداشدگی در لبه تری.'],
        imageIds: ['img-p4-mat-alginate-putty-consistency', 'img-p4-mat-alginate-mixing-spatula'],
        referenceIds: ['ref-phillips-13e'],
      },
      {
        id: 'mat-alg-dis-step-2',
        order: 2,
        titleFa: 'ضدعفونی اسپری‌ای و نگهداری کوتاه‌مدت در رطوبت متعادل',
        titleEn: 'Spray Disinfection & Humidor Holding Protocol',
        explanation:
          'آب اضافی را بتکانید، سطح قالب را کاملاً با محلول ضدعفونی تاییدشده اسپری کنید (طبق IFU بدون غرق کردن در لگن محلول)، قالب را به مدت زمان تماس مقرر داخل کیسه دربسته با دستمال نمدار قرار دهید و هم‌زمان گچ را آماده کنید.',
        substeps: [
          'تنظیم تایمر برای رعایت دقیق زمان تماس ضدعفونی (بدون تجاوز از سقف ۱۵ دقیقه).',
          'آماده‌سازی کاسه خشک و وزن‌کردن دقیق پودر گچ Type III و آب سرد.',
        ],
        importantNotes: ['مطالعات نشان می‌دهد شستشو همراه با اسپری صحیح بار میکروبی روی کست گچی را بدون آسیب جدی به ابعاد قالب به شدت کاهش می‌دهد.'],
        qualityChecks: ['حفظ ظاهر صاف سطح آلژینات بدون خشک‌شدگی یا تورم لبه‌ها.'],
        imageIds: ['img-mat-alginate-impression', 'img-mat-gypsum-alginate-svg'],
        referenceIds: ['ref-pmc-haralur-2012', 'ref-cdc-dental-2016'],
      },
      {
        id: 'mat-alg-dis-step-3',
        order: 3,
        titleFa: 'شستشوی نهایی، خشک‌کردن ملایم و ریختن فوری گچ روی ویبراتور',
        titleEn: 'Final Rinse, Gentle Drying & Vibratory Gypsum Pour',
        explanation:
          'قالب را از کیسه خارج کرده، مواد ضدعفونی باقیمانده را سریع بشویید، آب را با تکان دادن و پوار ملایم (بدون خشک کردن کامل آلژینات!) بگیرید و مخلوط گچ Type III را در مقادیر کوچک از یک سمت قوس روی ویبراتور هدایت کنید.',
        substeps: [
          'ساخت بیس گچ بدون فروبردن لبه تری در گچ (حداقل زمان برای گیرش اولیه تا پیش از جداسازی در ۴۵ تا ۶۰ دقیقه).',
          'نگهداری کست گچی و جدا کردن قالب در زمان توصیه‌شده تا بافت آلژینات روی گچ خشک نشده و گیر نکند.',
        ],
        importantNotes: ['ریختن بیش از ۳۰ دقیقه دیرتر بدون آلژینات‌های خاص پایدارکننده باعث اعوجاج قطعی است.'],
        qualityChecks: ['سطح کست عاری از حباب، بدون بافت گچی-پودری در نوک کاسپ‌ها و با دقت ابعادی کامل.'],
        imageIds: ['img-p4-mat-gypsum-stone-cast', 'img-mat-gypsum-alginate-svg'],
        referenceIds: ['ref-phillips-13e', 'ref-pmc-haralur-2012'],
      },
    ],
    clinicalLabNotes: [
      'اگر تری قالب در تماس با گچ تازه روی میز وارونه فشار داده شود، بخش اضافی آلژینات آویزان در پشت تری به پایه فشار آورده و کام کست را کج می‌کند (تری باید در هوا آویزان بماند یا پشت آن تمیز بریده شود).',
    ],
    checkpoints: [
      {
        id: 'mat-alg-dis-cp-1',
        title: 'ضدعفونی تاییدشده و ریختن کست در بازه زمانی استاندارد',
        description: 'زمان خروج تا شروع ریختن گچ زیر ۱۵ دقیقه بود و کست حاصله سطح صاف و بدون پوکی داشت.',
        relatedStepIds: ['mat-alg-dis-step-2', 'mat-alg-dis-step-3'],
        referenceIds: ['ref-pmc-haralur-2012'],
      },
    ],
    commonMistakes: [
      {
        id: 'mat-alg-dis-mk-1',
        title: 'گذاشتن قالب آلژینات تا جلسه بعد زیر دستمال کاغذی خیس',
        cause: 'پندار اشتباه حفظ رطوبت بدون اعوجاج در هیدروکلوئید.',
        whyItMatters: 'ایمبیبیشن و سینرزیس ناهمگن ابعاد دندان‌ها و کام را به‌طور غیرقابل جبران تغییر می‌دهد.',
        prevention: 'برنامه‌ریزی برای آماده کردن پیمانه گچ بلافاصله هم‌زمان با تایم کوتاه ضدعفونی.',
        relatedStepIds: ['mat-alg-dis-step-2'],
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'mat-alg-dis-ev-1',
        title: 'ارزیابی کیفیت کست حاصل از قالب آلژینات ضدعفونی‌شده',
        acceptanceThreshold: 'کست یکدست، بدون حباب نوک کاسپ، بدون ظاهر گچی/پودری و تطابق کامل ابعاد با مدل مرجع.',
        rejectionCriteria: 'ایجاد پوکی سطحی به علت ماندن آب داخل قالب یا کج شدن قالب پشتی تری.',
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    completionIndicators: ['تحویل کست گچی خشک‌شده از قالب ضدعفونی‌شده به همراه ثبت زمان‌سنجی مراحل.'],
    deliverables: [
      {
        id: 'mat-alg-dis-del-1',
        title: 'کست گچی Type III حاصل از قالب ضدعفونی‌شده + لاگ زمانی تمرین',
        description: 'کست گچی برچسب‌دار — ۱ عدد کست + ۱ لاگ',
        requiredCount: 1,
        criteria: ['خروج ناگهانی قالب و شستشوی اولیه انجام شد.', 'ضدعفونی اسپری‌ای طبق زمان IFU بدون غوطه‌وری طولانی اعمال گردید.', 'قالب قبل از ریختن گچ از آب مازاد پاک و در زیر ۱۵ دقیقه ریخته شد.'],
        isMandatory: true,
        relatedStepIds: ['mat-alg-dis-step-1', 'mat-alg-dis-step-2', 'mat-alg-dis-step-3'],
      },
    ],
    keywords: ['آلژینات', 'سینرزیس', 'ایمبیبیشن', 'ضدعفونی قالب', 'Syneresis', 'Imbibition'],
    relatedTaskIds: ['mat-alginate-gypsum', 'mat-gypsum-base-trimming'],
    referenceIds: ['ref-phillips-13e', 'ref-pmc-haralur-2012', 'ref-cdc-dental-2016'],
    images: ['img-cand-127-mat-alginate-disinfection', 'img-b7-127-mat-alginate-mixing', 'img-b8-127-gypsum-pouring-alginate', 'img-p4-mat-alginate-putty-consistency', 'img-p4-mat-gypsum-stone-cast', 'img-mat-gypsum-alginate-svg'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'mat-gypsum-base-trimming',
    slug: 'mat-gypsum-wp-ratio-setting-and-model-trimmer-basics',
    categoryId: 'cat-dental-materials',
    titleFa: 'تاثیر نسبت آب به پودر در گچ‌های دندانی و تراش اصولی بیس روی مدل‌تریمر',
    titleEn: 'Gypsum W/P Ratio Mechanics, Setting Expansion & Safe Model Trimming',
    shortDescription:
      'آزمایش تاثیر نسبت W/P و دمای آب بر زمان گیرش و استحکام گچ‌های Type II، III و IV، و کار ایمن با دستگاه مدل‌تریمر آبی برای ساخت بیس کست.',
    fullIntroduction:
      'محصولات گچی (Plaster Type II، Stone Type III و Die Stone Type IV) پایه ساخت تمام کست‌های تشخیصی، بیس‌های پروتزی و دای‌های لابراتواری هستند. تمام محصولات گچی فرمول شیمیایی همی‌هیدرات سولفات کلسیم دارند، اما تفاوت شکل بلوری (بتا در برابر آلفا و آلفای اصلاح‌شده) باعث تفاوت شدید نیاز به آب (نسبت W/P)، تخلخل، انبساط گیرشی و مقاومت فشاری می‌شود.',
    educationalRelevance:
      'یادگیری نسبت دقیق توزین پودر و آب و تسلط بر ایمنی و خنک‌کاری آب هنگام کار با چرخ مدل‌تریمر، از شکستن دندان‌های گچی و افت دقت دای در تمامی ترم‌های بعدی جلوگیری می‌کند.',
    difficulty: 'introductory',
    estimatedDuration: '۷۵ دقیقه',
    modelRequirement: 'دو کست گچی Type III دارای بیس خام + بلوک‌های کوچک آزمون گیرش گچ',
    toothSpecification: 'بدون دندان طبیعی؛ کار روی کست‌های گچی قوس کامل و نمونه‌های تست مواد',
    learningObjectives: [
      'مقایسه عددی نسبت W/P استاندارد در پلاستر (~۰٫۴۵–۰٫۵۰)، استون نوع ۳ (~۰٫۲۸–۰٫۳۰) و دای استون نوع ۴ (~۰٫۲۲–۰٫۲۴)',
      'بررسی عملی تاثیر تغییر نسبت آب به پودر و هم‌زدن زیاد بر زمان گیرش اولیه/نهایی و سختی سطحی',
      'تراش ایمن و مسطح‌کردن پایه کست (Base Trimming) در مجاورت جریان آب روی دستگاه مدل‌تریمر بدون آسیب به وستیبول یا دندان‌ها',
    ],
    prerequisites: ['mat-alginate-gypsum'],
    requiredInstruments: ['ترازوی دیجیتال، استوانه مدرج، کاسه و اسپاتول گچ', 'دستگاه مدل‌تریمر (Model Trimmer) مجهز به شیر آب و حفاظ چشم'],
    requiredMaterials: ['گچ Type II (پلاستر)، گچ Type III (استون)، آب دمای اتاق و عینک محافظ کاملاً پوشیده'],
    instrumentIds: ['inst-model-trimmer-lab', 'inst-rubber-bowl-mixing', 'inst-lab-spatula-knives'],
    materialIds: ['mat-dental-gypsum', 'mat-ppe-barriers'],
    preparation: [
      'چک کردن جریان آب و سیستم تخلیه لجن گچ در مدل‌تریمر پیش از روشن کردن موتور.',
      'خیساندن کامل کست گچی خشک به‌مدت ۵ تا ۱۰ دقیقه داخل آب اشباع گچ (Slurry Water) برای تسهیل تراش و جلوگیری از چسبیدن پودر به سنگ ساینده.',
    ],
    conceptualOverview:
      'کاهش نسبت W/P (افزودن پودر بیشتر نسبت به آب) یا هم‌زدن طولانی‌تر تعداد هسته‌های تبلور در واحد حجم را افزایش داده، زمان گیرش را کوتاه‌تر، انبساط گیرشی را بیشتر و استحکام نهایی را بالاتر می‌برد؛ اما مخلوط را غلیظ‌تر و مستعد حبس هوا می‌کند.',
    sections: [
      {
        id: 'mat-gyp-sec-1',
        titleFa: 'جداسازی شستشوی آب ساده از آب اشباع گچ (Slurry Water)',
        titleEn: 'Why Soaking Casts in Slurry Water Matters',
        content:
          'خیساندن طولانی کست در آب شیر خالص باعث حل شدن جزئی دی‌هیدرات سولفات کلسیم سطحی و زبری دندان‌های گچی می‌شود؛ لذا خیساندن پیش از تریمینگ همیشه باید در آب اشباع شده با گچ و با حفاظت قسمت دندانی انجام شود.',
        referenceIds: ['ref-phillips-13e', 'ref-pmc-darmawan-2020'],
      },
    ],
    steps: [
      {
        id: 'mat-gyp-step-1',
        order: 1,
        titleFa: 'آزمایش مقایسه نسبت‌های W/P و ثبت زمان گیرش (Loss of Gloss / Gillmore)',
        titleEn: 'W/P Ratio & Setting Time Comparative Experiment',
        explanation:
          'سه مخلوط کوچک گچ Type III با نسبت‌های ۲۴، ۳۰ و ۴۰ میلی‌لیتر آب برای ۱۰۰ گرم پودر آماده کنید و زمان از دست رفتن درخشش سطحی (Loss of Gloss) و زمان سخت‌شدن در برابر فشار ناخن یا سوزن را اندازه بگیرید.',
        substeps: [
          'پاشیدن تدریجی پودر داخل آب (همیشه ابتدا آب در کاسه ریخته شود) و صبر ۲۰ ثانیه‌ای برای خیس شدن کامل.',
          'هم‌زدن یکنواخت به صورت چرخشی و کوبیدن لبه کاسه به دیواره در ۳۰ ثانیه برای حذف حباب‌ها.',
        ],
        importantNotes: ['افزودن آب به مخلوط در حال سفت‌شدن ساختار بلوری در حال شکل‌گیری را خرد کرده و استحکام نهایی را به شدت تضعیف می‌کند.'],
        qualityChecks: ['ثبت منحنی افزایش زمان گیرش با افزایش آب و افت سختی در نمونه پرآب.'],
        imageIds: ['img-p4-mat-gypsum-stone-cast', 'img-mat-gypsum-alginate-svg'],
        referenceIds: ['ref-phillips-13e', 'ref-pmc-darmawan-2020'],
      },
      {
        id: 'mat-gyp-step-2',
        order: 2,
        titleFa: 'ایمن‌سازی کست و تنظیم میز کار مدل‌تریمر آبی',
        titleEn: 'Cast Pre-Soaking & Model Trimmer Safety Preparation',
        explanation:
          'پس از گذشت حداقل ۱ ساعت از گیرش کست و اتمام گرمازایی، کست را ۵ دقیقه در آب اشباع قرار دهید. عینک محافظ تمام‌محیطی بزنید، جریان آب مدل‌تریمر را باز کنید و از هم‌سطح بودن صفحه تکیه‌گاه اطمینان یابید.',
        substeps: [
          'چک نبودن هیچ جسم خارجی، موم یا تری داخل یا روی کست (موم صفحه ساینده مدل‌تریمر را پر و خراب می‌کند!).',
          'بستن آستین‌ها و قرار دادن کست با دو دست روی صفحه راهنما.',
        ],
        importantNotes: ['هرگز بدون جریان کامل آب روی سنگ ساینده مدل‌تریمر تراش نزنید؛ غبار گچ و گیرکردن لجن گچ ایمنی دستگاه را به خطر می‌اندازد.'],
        qualityChecks: ['برقراری جریان مداوم آب، نصب حفاظ چشمی و نبود موم روی کست.'],
        imageIds: ['img-p4-mat-gypsum-stone-cast', 'img-p4-ortho-study-cast-base'],
        referenceIds: ['ref-proffit-6e', 'ref-phillips-13e'],
      },
      {
        id: 'mat-gyp-step-3',
        order: 3,
        titleFa: 'تراش پایه موازی با پلان اکلوزال و پرداخت حاشیه‌های وستیبولار',
        titleEn: 'Parallel Base & Vestibular Land Area Trimming',
        explanation:
          'ابتدا پشت (Heel) کست را عمود بر خط وسط بتراشید، سپس پایه کست را موازی سطح اکلوزال تا ارتفاع ۳۳ میلی‌متر (حدود ۱۳ میلی‌متر بیس در زیر عمیق‌ترین نقطه وستیبول) مسطح کرده و کناره‌ها را تا فاصله ۳–۴ میلی‌متری عمق وستیبول حاشیه (Land Area) صاف کنید.',
        substeps: [
          'تمیزکردن دوغاب گچ از روی دندان‌های کست با آب سرد بلافاصله بعد از خاموش کردن دستگاه (قبل از خشک شدن لجن گچ روی دندان!).',
          'سمباده‌زدن نرم حاشیه‌های پخ یا خشک‌کردن روی دستمال در دمای اتاق.',
        ],
        importantNotes: ['اگر دوغاب گچ سفید روی دندان‌های کست خشک شود به سختی پاک شده و دقت سطح اکلوزال را مخدوش می‌کند.'],
        qualityChecks: ['ایستایی کامل کست روی میز بدون لقی و حفظ ۳–۴ میلی‌متر حاشیه سالم در عمق وستیبول.'],
        imageIds: ['img-p4-ortho-study-cast-base', 'img-p4-ortho-cast-trimming-angles'],
        referenceIds: ['ref-proffit-6e', 'ref-phillips-13e'],
      },
    ],
    clinicalLabNotes: [
      'برای تسریع خشک شدن کست هرگز آن را در آون با دمای بالای ۵۰–۶۰ درجه قرار ندهید؛ زیرا آب تبلور از گچ خارج شده و کست پوک و شکننده می‌شود.',
    ],
    checkpoints: [
      {
        id: 'mat-gyp-cp-1',
        title: 'ساخت بیس صاف و ایمن روی مدل‌تریمر و ثبت آزمایش W/P',
        description: 'هر دو کست دارای بیس موازی و بدون لقی بوده و جدول زمان گیرش ۳ نسبت آب/پودر کامل شده است.',
        relatedStepIds: ['mat-gyp-step-1', 'mat-gyp-step-3'],
        referenceIds: ['ref-phillips-13e', 'ref-pmc-darmawan-2020'],
      },
    ],
    commonMistakes: [
      {
        id: 'mat-gyp-mk-1',
        title: 'تراشیدن لبه وستیبول (Land Area) تا مرز ریشه دندان‌ها روی مدل‌تریمر',
        cause: 'فشار زیاد دست و نگاه نکردن به عمق سالکوس حین چرخاندن کست.',
        whyItMatters: 'اطلاعات مهم عمق فلنج تری و حدود آناتومیک از بین می‌رود و کست غیرقابل استفاده می‌شود.',
        prevention: 'خط‌کشی مدادی حاشیه ایمن با فاصله ۴ میلی‌متری بیرون از عمق وستیبول پیش از شروع تریمینگ.',
        relatedStepIds: ['mat-gyp-step-3'],
        referenceIds: ['ref-proffit-6e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'mat-gyp-ev-1',
        title: 'ارزیابی کست تراش‌خورده و گزارش تجربی گچ',
        acceptanceThreshold: 'کست بدون لقی، سطح صاف عاری از لجن خشک، حفظ حاشیه وستیبول ۳–۴ میلی‌متر و صحت داده‌های آزمون W/P.',
        rejectionCriteria: 'ساییده شدن دندان‌ها روی تریمر، تخریب عمق سالکوس یا لقی شدید بیس.',
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    completionIndicators: ['تحویل کست تراش‌خورده همراه با جدول داده‌های آزمایش نسبت آب به پودر.'],
    deliverables: [
      {
        id: 'mat-gyp-del-1',
        title: 'کست گچی تراش‌خورده + جدول آزمایش سه نسبت W/P',
        description: 'کست گچی و برگه گزارش آزمایش مواد — ۱ کست + ۱ گزارش',
        requiredCount: 1,
        criteria: ['همیشه ابتدا آب و سپس پودر گچ وزن‌شده به کاسه اضافه شد.', 'آب اشباع برای آماده‌سازی کست و آب جاری مداوم برای مدل‌تریمر باز بود.', 'پس از اتمام تریمینگ بلافاصله دوغاب گچ از روی دندان‌ها شسته شد.'],
        isMandatory: true,
        relatedStepIds: ['mat-gyp-step-1', 'mat-gyp-step-2', 'mat-gyp-step-3'],
      },
    ],
    keywords: ['گچ دندانی', 'نسبت آب به پودر', 'مدل تریمر', 'Gypsum W/P', 'Setting Time', 'Model Trimmer'],
    relatedTaskIds: ['mat-alginate-disinfection-pouring', 'ortho-cast-trimming-bases'],
    referenceIds: ['ref-phillips-13e', 'ref-pmc-darmawan-2020', 'ref-proffit-6e'],
    images: ['img-cand-128-mat-die-stone', 'img-p4-mat-gypsum-stone-cast', 'img-p4-ortho-study-cast-base', 'img-p4-ortho-cast-trimming-angles'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'mat-acrylic-resin-manipulation',
    slug: 'mat-pmma-dough-stages-powder-liquid-and-porosity',
    categoryId: 'cat-dental-materials',
    titleFa: 'مراحل خمیری رزین آکریلیک PMMA (Sandy تا Rubbery)، نسبت پودر/مایع و کنترل تخلخل',
    titleEn: 'PMMA Acrylic Resin Stages (Sandy to Stiff), Monomer-Polymer Ratio & Porosity Control',
    shortDescription:
      'شناخت و لمس مرحله‌به‌مرحله پنج فاز اختلاط پلی‌متیل‌متاکریلات (شنی، رشته‌ای، خمیری/ورکینگ، لاستیکی، سفت)، کاربرد نسبت استاندارد ۳:۱ حجمی و پیشگیری از تخلخل گازی و انقباضی.',
    fullIntroduction:
      'پلی‌متیل‌متاکریلات (PMMA) پایه ساخت بیس پروتز کامل، تری اختصاصی، پلاک‌های متحرک ارتودنسی و برخی رستوریشن‌های موقت است. کارکردن با آکریلیک در مرحله نادرست (مثلاً خیلی زود در مرحله Stringy یا خیلی دیر در مرحله Rubbery) منجر به چسبندگی شدید به دستکش، تاب‌برداشتن بعد از پخت، گرمازایی زیاد یا کاهش استحکام می‌شود.',
    educationalRelevance:
      'شناسایی دقیق پنجره زمانی طلایی «مرحله خمیری (Dough Stage)» و تشخیص علت تخلخل سطحی در برابر تخلخل داخلی در لابراتوار، مهارت پایه‌ای برای کارگاه‌های پروتز کامل، پارسیل و ارتودنسی است.',
    difficulty: 'intermediate',
    estimatedDuration: '۷۵ دقیقه',
    modelRequirement: 'کست آغشته به جداکننده جهت ساخت یک پلاکت نمونه یا تری آزمایشگاهی با آکریل خودسخت یا نمونه‌های آکریلیک پخت‌شده',
    toothSpecification: 'بدون مداخله دندانی مستقیم؛ تمرکز بر پلیمریزاسیون رزین در محیط دارای تهویه',
    learningObjectives: [
      'تشخیص عینی و ثبت زمان دقیق هر پنج فاز فیزیکی مخلوط پودر و مونومر آکریلیک',
      'اجرای دقیق نسبت ۳ به ۱ حجمی (یا حدود ۲:۱ وزنی) و هم‌زدن ظرف در بسته برای جلوگیری از تبخیر مونومر',
      'تفکیک علت و ظاهر سه نوع تخلخل (انقباضی Shrinkage، گازی Gaseous در گرمای بالای ۱۰۰.۸ درجه، و تخلخل ناشی از کمبود مونومر/فشار)',
    ],
    prerequisites: ['mat-elastomer-waxes-acrylic', 'ic-ppe-hand-hygiene'],
    requiredInstruments: ['ظرف شیشه‌ای یا چینی درب‌دار مخصوص آکریل (Dappen/Mixing Jar)', 'اسپاتول مخلوط‌کن غیرواکنش‌پذیر و ساعت تایمر', 'هود یا ایستگاه دارای تهویه مناسب آزمایشگاهی'],
    requiredMaterials: ['پودر پلیمر و مایع مونومر PMMA، سلفون مرطوب یا لایه جداکننده (Alginate Separator) و دستکش نیتریل'],
    instrumentIds: ['inst-lab-spatula-knives'],
    materialIds: ['mat-acrylic-resin-manipulation' in {} ? 'mat-acrylic-self-heat' : 'mat-acrylic-self-heat', 'mat-separating-medium', 'mat-ppe-barriers'],
    preparation: [
      'اجرای تمرین فقط زیر هود لابراتواری یا کنار تهویه فعال به دلیل بخار محرک متیل‌متاکریلات.',
      'پیمانه زدن دقیق پودر و مایع با استوانه‌های مدرج پیش از شروع هم‌زدن و گذاشتن درب ظرف بلافاصله بعد از خیس‌شدن کامل پودر.',
    ],
    conceptualOverview:
      'وقتی پودر و مایع در ظرف بسته مخلوط می‌شوند، مونومر با حل کردن لایه سطحی دانه‌های پلیمر ۵ مرحله را طی می‌کند: ۱) Sandy (شنی و سفت)، ۲) Stringy / Sticky (نخ‌کش و چسبنده با کشیدن اسپاتول)، ۳) Dough / Plastic (خمیری صاف، غیرچسبنده به دیواره ظرف و دستکش؛ زمان پَک یا فرم‌دهی)، ۴) Rubbery / Elastic (کشسان و برگردنده به حالت اول؛ نامناسب برای قالب‌گیری)، و ۵) Stiff (سخت).',
    sections: [
      {
        id: 'mat-pmma-sec-1',
        titleFa: 'سه نوع تخلخل در رزین آکریلیک پخته‌شده',
        titleEn: 'Porosity Mechanisms in Polymerized Acrylic',
        content:
          '۱) تخلخل گازی (Internal Spherical Voids): گرمایش بیش‌ازحد سریع تا نقطه جوش مونومر (۱۰۰٫۸ درجه سانتی‌گراد) در بخش‌های ضخیم پروتز باعث جوشیدن مونومر باقی‌مانده و ایجاد حباب‌های ریز کروی در عمق ضخیم می‌شود. ۲) تخلخل کمبود فشار/مونومر: حفره‌های نامنظم و سطحی سفیدگچی. ۳) تخلخل انقباضی: به علت فشار ناکافی پَک در حین پلیمریزاسیون.',
        referenceIds: ['ref-phillips-13e', 'ref-zarb-boucher-13e'],
      },
    ],
    steps: [
      {
        id: 'mat-pmma-step-1',
        order: 1,
        titleFa: 'اختلاط استاندارد در ظرف درب‌دار و زمان‌سنجی ۵ فاز فیزیکی',
        titleEn: 'Timed Mixing & Observation of All 5 Physical Stages',
        explanation:
          'ابتدا مایع مونومر و سپس ۳ برابر حجمی پودر پلیمر را به آرامی داخل ظرف شیشه‌ای بریزید تا تمام پودر خیس شود، به آرامی مخلوط کنید، درب ظرف را ببندید و زمان ورود به مراحل Sandy، Stringy و Dough (Snap Test بدون چسبندگی) را ثبت کنید.',
        substeps: [
          'کنترل اینکه در ظرف باز بماند سطح بالایی خشک و دارای پوسته زبر می‌شود.',
          'تست جدا شدن تمیز خمیر از دیواره ظرف شیشه‌ای و دستکش با اسپاتول (آغاز فاز Dough).',
        ],
        importantNotes: ['در آکریلیک خودسخت (Chemically Activated) گذر از فاز خمیری به لاستیکی بسیار سریع‌تر از نوع گرماسخت (Heat-Activated) است؛ هوشیار باشید!'],
        qualityChecks: ['ثبت دقیق ثانیه شروع و پایان فاز Dough بدون چسبندگی به ظرف.'],
        imageIds: ['img-p4-mat-pmma-dough-stages', 'img-p4-cd-denture-flasking-packing'],
        referenceIds: ['ref-phillips-13e'],
      },
      {
        id: 'mat-pmma-step-2',
        order: 2,
        titleFa: 'فرم‌دهی نمونه آکریلیک در فاز خمیری و کنترل گرمای پلیمریزاسیون',
        titleEn: 'Dough-Stage Molding & Exotherm Control',
        explanation:
          'خمیر را در فاز Dough برداشته، روی کست آغشته به جداکننده (با لایه عایق) به ضخامت یکنواخت ۲ میلی‌متر فرم دهید و در زمان پخت از نزدیک تماس دست برهنه با گرمای واکنش خودداری کنید (یا طبق IFU در آب گرم تحت فشار پخت شود).',
        substeps: [
          'اجتناب از چسباندن تکه آکریلیک در مرحله Stringy که باعث کش‌آمدن و افت شدید ضخامت در نقاط برجسته می‌شود.',
          'اجتناب از فشار در مرحله Rubbery که پس از رهاکردن دست باعث برگشت الاستیک (Rebound) و تاب برداشتن صفحه می‌شود.',
        ],
        importantNotes: ['شستن مکرر دست با مونومر خالص ممنوع است زیرا از طریق دستکش نفوذ کرده و باعث درماتیت تماسی و تضعیف آکریل می‌شود.'],
        qualityChecks: ['ساخت پلاک تست همگن، بدون حفره پودری سفید و با تطابق لبه با کست.'],
        imageIds: ['img-p4-mat-pmma-dough-stages'],
        referenceIds: ['ref-phillips-13e', 'ref-zarb-boucher-13e'],
      },
      {
        id: 'mat-pmma-step-3',
        order: 3,
        titleFa: 'بررسی نمونه‌های تخلخل پخت‌شده و تفکیک علت آزمایشگاهی هرکدام',
        titleEn: 'Porosity Specimen Audit & Diagnostic Classification',
        explanation:
          'نمونه‌های برش‌خورده آزمایشگاهی (سالم شفاف در برابر حباب‌دار در ضخامت بالا و گچی-حفره‌دار) را زیر ذره‌بین بررسی کرده و علت دقیق و راهکار پیشگیری هرکدام را در گزارش آزمایشگاهی بنویسید.',
        substeps: [
          'نشانه‌گذاری بخش ضخیم دارای حباب‌های کروی ریز به عنوان تخلخل گازی ناشی از بالا رفتن سریع دما.',
          'مشخص کردن تخلخل نامنظم لبه‌ای به عنوان کمبود فشار فلاسک یا نبود مونومر کافی.',
        ],
        importantNotes: ['سرد شدن تدریجی فلاسک تا دمای اتاق پیش از خارج کردن آکریلیک برای جلوگیری از تنش حرارتی و تاب برداشتن (Warpage) الزامی است.'],
        qualityChecks: ['دقت ۱۰۰٪ در تشخیص علت سه‌گانه تخلخل روی نمونه‌های مرجع.'],
        imageIds: ['img-p4-mat-pmma-dough-stages', 'img-p4-cd-denture-flasking-packing'],
        referenceIds: ['ref-phillips-13e', 'ref-zarb-boucher-13e'],
      },
    ],
    clinicalLabNotes: [
      'درب بطری مایع مونومر را بلافاصله بعد از پیمانه‌گیری ببندید تا هم نور موجب پلیمریزاسیون زودرس در بطری نشود و هم بخار سمی منتشر نگردد.',
    ],
    checkpoints: [
      {
        id: 'mat-pmma-cp-1',
        title: 'فرم‌دهی صحیح در فاز خمیری و تحلیل تخلخل',
        description: 'زمان‌سنجی ۵ فاز ثبت شد و پلاک نمونه بدون حفره‌های پودری در فاز Dough ساخته شد.',
        relatedStepIds: ['mat-pmma-step-1', 'mat-pmma-step-2'],
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'mat-pmma-mk-1',
        title: 'فشردن آکریلیک روی کست پس از ورود به فاز کشسان (Rubbery)',
        cause: 'تعلل پس از اتمام فاز خمیری یا نداشتن آمادگی قبلی کست.',
        whyItMatters: 'پلاک بعد از سخت‌شدن دچار حافظه کشسانی شده و از کست فاصله می‌گیرد (عدم تطابق شدید).',
        prevention: 'پیش‌ترک زدن جداکننده روی کست و بستن درب ظرف شیشه‌ای پیش از رسیدن به فاز Dough.',
        relatedStepIds: ['mat-pmma-step-2'],
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'mat-pmma-ev-1',
        title: 'ارزیابی پلاک نمونه آکریلیک و گزارش مراحل پنج‌گانه',
        acceptanceThreshold: 'پلاک همگن با ضخامت ۲ میلی‌متر بدون حفره پودری، ثبت کامل تایم ۵ فاز و تشخیص صحیح نمونه‌های تخلخل.',
        rejectionCriteria: 'ایجاد تخلخل شدید، تاب برداشتن آشکار به علت کار در فاز Rubbery یا ریختن مونومر بدون تهویه.',
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    completionIndicators: ['تحویل پلاک تست یکنواخت آکریلیک و کاربرگ ۵ فاز و تخلخل.'],
    deliverables: [
      {
        id: 'mat-pmma-del-1',
        title: 'پلاک نمونه PMMA + جدول زمان‌سنجی ۵ فاز و تشخیص ۳ نوع تخلخل',
        description: 'نمونه رزین سخت‌شده و برگه آزمایش — ۱ پلاک + ۱ برگه',
        requiredCount: 1,
        criteria: ['تمرین زیر هود/تهویه با رعایت نسبت حجمی ۳:۱ پودر به مایع انجام شد.', 'آکریلیک دقیقاً در فاز غیرچسبنده خمیری (Dough) فرم داده شد.', 'جداکننده قبل از کار روی کست زده شد و درب بطری مونومر بسته است.'],
        isMandatory: true,
        relatedStepIds: ['mat-pmma-step-1', 'mat-pmma-step-2', 'mat-pmma-step-3'],
      },
    ],
    keywords: ['آکریلیک', 'فاز خمیری', 'تخلخل گازی', 'PMMA', 'Dough Stage', 'Acrylic Porosity'],
    relatedTaskIds: ['mat-elastomer-waxes-acrylic', 'cd-flasking-acryl-processing'],
    referenceIds: ['ref-phillips-13e', 'ref-zarb-boucher-13e'],
    images: ['img-cand-129-mat-pmma-stages', 'img-p4-mat-pmma-dough-stages', 'img-p4-cd-denture-flasking-packing'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'mat-cement-mixing-slab',
    slug: 'mat-luting-cement-mixing-glass-slab-and-consistency-tests',
    categoryId: 'cat-dental-materials',
    titleFa: 'اختلاط سمان‌های لوتینگ و لاینر روی اسلب شیشه‌ای و تست قوام (نخی و گردشدن)',
    titleEn: 'Luting & Liner Cement Mixing on Chilled Glass Slab & String/Drop Consistency Tests',
    shortDescription:
      'کنترل واکنش گرمازای سمان فسفات روی با اختلاط تدریجی روی اسلب خنک و مقایسه روش اختلاط پودر/مایع در سمان گلاس‌آینومر (فوق‌تفاوت قوام Luting در برابر Base/Liner).',
    fullIntroduction:
      'با وجود رواج سمان‌های رزینی کپسولی و سرنگی، اختلاط دستی سمان فسفات روی (Zinc Phosphate) و گلاس‌آینومر پودر-مایع همچنان بخش کلیدی آزمون‌های پره‌کلینیک مواد دندانی و پروتز ثابت است. در سمان فسفات روی، پاشش یک‌جای تمام پودر باعث داغ شدن سریع مخلوط، سخت‌شدن آنی قبل از نشستن روکش و افزایش ضخامت فیلم می‌شود؛ در حالی که گلاس‌آینومر نیازمند اختلاط سریع دو قسمتی روی کاغذ واکس‌دار یا اسلب خشک است.',
    educationalRelevance:
      'تشخیص قوام استاندارد سمان‌چسب (Luting: کشش نخی حدود ۲–۲٫۵ سانتی‌متری) از قوام لاینر/بیس (خمیری و غیرچسبنده به ابزار) مستقیم روی نشستن کامل روکش (Seat) و کاهش حساسیت تاثیر دارد.',
    difficulty: 'intermediate',
    estimatedDuration: '۶۰ دقیقه',
    modelRequirement: 'اسلب شیشه‌ای ضخیم خنک‌شده، پد مخلوط کاغذی و قالب روکش آزمایشگاهی برای تست فیلم سمان',
    toothSpecification: 'تمرین نیمکت لابراتواری (Bench Exercise) بدون کار روی دندان بیمار',
    learningObjectives: [
      'اجرای اختلاط تدریجی ۶ تا ۸ قسمتی (Incremental Mixing) سمان فسفات روی روی مساحت وسیع اسلب شیشه‌ای خنک طی ۶۰ تا ۹۰ ثانیه',
      'انجام صحیح تست قوام Luting (نخ بستن ۱٫۵ تا ۲٫۵ سانتی‌متری قبل از قطع شدن) در برابر قوام Base',
      'اختلاط سریع ۲ قسمتی گلاس‌آینومر روی پد یا اسلب خشک و حفظ براقیت سطحی پیش از اتمام زمان کار (قبل از کدر شدن)',
    ],
    prerequisites: ['mat-composites-cements'],
    requiredInstruments: ['اسپاتول فلزی تخت منعطف مخصوص سمان (Cement Spatula)', 'اسلب شیشه‌ای ضخیم تمیز و خشک‌شده پس از خنک‌سازی', 'اسپاتول پلاستیکی/آگات برای گلاس‌آینومر یا کاغذ مخلوط'],
    requiredMaterials: ['ست پودر و مایع سمان فسفات روی، ست پودر و مایع گلاس‌آینومر لوتینگ/ترمیم، پد کاغذی مخلوط‌کن غیرجذب‌کننده'],
    instrumentIds: ['inst-lab-spatula-knives', 'inst-dycal-composite-instruments'],
    materialIds: ['mat-zinc-phosphate-luting', 'mat-glass-ionomer'],
    preparation: [
      'سرد کردن اسلب شیشه‌ای تا دمای خنک (اما بالاتر از نقطه شبنم محیط تا روی شیشه بخار عرق ننشیند!).',
      'هم‌زدن/تکان دادن ملایم شیشه پودر و ریختن قطره‌چکان مایع با زاویه کاملاً عمودی بلافاصله قبل از شروع اختلاط (نه ۲۰ دقیقه زودتر!).',
    ],
    conceptualOverview:
      'اسید فسفریک در سمان فسفات روی با هوای مرطوب رطوبت جذب یا از دست می‌دهد؛ لذا قطره مایع را تنها درست قبل از مخلوط کردن روی اسلب بچکانید. استفاده از بخش وسیع اسلب خنک گرمای واکنش را پخش کرده و زمان کار (Working Time) را به حداکثر می‌رساند.',
    sections: [
      {
        id: 'mat-cem-sec-1',
        titleFa: 'تفاوت کلیدی تکنیک اختلاط فسفات روی و گلاس‌آینومر',
        titleEn: 'Mixing Differences: Zinc Phosphate vs Glass Ionomer',
        content:
          'در فسفات روی پودر به قسمت‌های کوچک تقسیم شده و طی ۶۰–۹۰ ثانیه با حرکات رفت‌وبرگشتی پهن روی کل اسلب حل می‌شود تا دمای مخلوط خنثی بماند. در گلاس‌آینومر تمام پودر به دو نصف تقسیم شده، نیمه اول طی ۱۰–۱۵ ثانیه تا خیس شدن، و نیمه دوم طی ۱۵–۲۰ ثانیه در سطح کوچک‌تری تا حداکثر ۴۵ ثانیه مخلوط می‌شود؛ سمان تا زمانی که سطح آن براق (Glossy) است حاوی اسید پلی‌اکریلیک آزاد برای پیوند شیمیایی با کلسیم دندانی است.',
        referenceIds: ['ref-phillips-13e', 'ref-rosenstiel-6e'],
      },
    ],
    steps: [
      {
        id: 'mat-cem-step-1',
        order: 1,
        titleFa: 'تقسیم پودر فسفات روی و اختلاط تدریجی خنک (روش ۶ تا ۸ قسمتی)',
        titleEn: 'Incremental Zinc Phosphate Mixing on Chilled Slab',
        explanation:
          'پودر پیمانه‌شده را به ۶ تا ۸ توده نامساوی (کوچک تا بزرگ‌تر) تقسیم کنید. ابتدا کوچک‌ترین توده را ۱۰ ثانیه در مایع حل کنید تا اسید کمی خنثی شود، سپس قسمت‌های بعدی را به صورت گسترده روی اسلب خنک با اسپاتول تخت زیر فشار حل کنید.',
        substeps: [
          'پاک‌کردن دوره‌ای سمان از اطراف اسلب به مرکز برای یکنواختی کامل مخلوط.',
          'اجتناب از رسیدن به دمای تشکیل قطرات بخار (نقطه شبنم) روی اسلب شیشه‌ای.',
        ],
        importantNotes: ['در پایان اختلاط، اسپاتول را از سطح مخلوط عمود به بالا بکشید تا میزان کشش نخی (String Test) دیده شود.'],
        qualityChecks: ['ایجاد مخلوط کاملاً همگن و براق با کشش نخی ۲ سانتی‌متری بدون گره پودری.'],
        imageIds: ['img-p4-mat-cement-consistency-test'],
        referenceIds: ['ref-phillips-13e', 'ref-rosenstiel-6e'],
      },
      {
        id: 'mat-cem-step-2',
        order: 2,
        titleFa: 'آزمون تفاوت قوام Luting و قوام Base روی روکش آزمایشگاهی',
        titleEn: 'Luting String Test vs Base Consistency Comparison',
        explanation:
          'مقداری از سمان با قوام لوتینگ را داخل یک کپ روکش آزمایشگاهی قرار داده و نشستن کامل آن را روی دای تست کنید؛ در سوی دیگر اسلب با افزودن آخرین مقدار پودر به سمان پایه، قوام خمیری غیرچسبنده (Putty-like) را تجربه نمایید.',
        substeps: [
          'بررسی ضخامت لایه سمان خارج‌شده از حاشیه دای (باید نرم و سیال باشد تا حاشیه باز نماند).',
          'شستشوی فوری اسلب و اسپاتول پیش از سخت شدن کامل سمان روی شیشه.',
        ],
        importantNotes: ['تمیزکردن سمان خشک‌شده روی اسلب با چاقوی تیز به شیشه خط انداخته و اسلب را در دفعات بعدی خراب می‌کند.'],
        qualityChecks: ['نشستن کامل روکش تست روی دای با خروج نوار نازک یکنواخت از کل محیط مارجین.'],
        imageIds: ['img-p4-mat-cement-consistency-test', 'img-p4-fp-provisional-crown-cap'],
        referenceIds: ['ref-rosenstiel-6e', 'ref-phillips-13e'],
      },
      {
        id: 'mat-cem-step-3',
        order: 3,
        titleFa: 'اختلاط سریع دو قسمتی گلاس‌آینومر و آزمون زمان کدر شدن سطح',
        titleEn: 'Rapid 2-Increment Glass Ionomer Mixing & Gloss Check',
        explanation:
          'پودر و مایع گلاس‌آینومر را طبق IFU روی پد مخلوط قرار داده، در دو گام سریع زیر ۴۵ ثانیه با اسپاتول تاشده مخلوط کنید و براقیت سطح آن را تا لحظه مات شدن (از دست رفتن گروه‌های کربوکسیل آزاد) زیر تایمر مشاهده کنید.',
        substeps: [
          'تمیزکردن سریع اسپاتول پلاستیکی/آگات با گاز مرطوب بلافاصله بعد از اتمام تست.',
          'بستن فوری درپوش بطری پودر و مایع برای جلوگیری از جذب یا تبخیر آب از مایع پلی‌اکریلیک.',
        ],
        importantNotes: ['مخلوط مات یا کدر گلاس‌آینومر دیگر پیوند شیمیایی مطلوب با ساختار دندانی برقرار نمی‌کند و باید دور انداخته شود.'],
        qualityChecks: ['اتمام اختلاط در زمان زیر ۴۵ ثانیه و حفظ ظاهری صاف و براق در لحظه کاربرد.'],
        imageIds: ['img-p4-mat-cement-consistency-test'],
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    clinicalLabNotes: [
      'اگر روی اسلب خنک بخار یا شبنم آب ظاهر شد، قبل از استفاده آن را کاملاً خشک کرده یا اسلب را کمی گرم‌تر کنید؛ رطوبت باعث گیرش بسیار سریع فسفات روی می‌شود.',
    ],
    checkpoints: [
      {
        id: 'mat-cem-cp-1',
        title: 'اجرای دو تکنیک متمایز اختلاط سمان و تست نخی دقیق',
        description: 'مخلوط فسفات روی در ۶–۸ گام با کشش نخی ۲ سانتی‌متر و گلاس‌آینومر در ۴۵ ثانیه با سطح براق حاصل شد.',
        relatedStepIds: ['mat-cem-step-1', 'mat-cem-step-3'],
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'mat-cem-mk-1',
        title: 'ریختن تمام پودر فسفات روی به‌صورت یک‌جا در مایع یا چکاندن مایع بسیار زودتر از اختلاط',
        cause: 'شتاب‌زدگی یا آشنا نبودن با واکنش گرمازای اسید-باز.',
        whyItMatters: 'پودر گوله شده و حرارت واکنش زمان کار را به قدری کم می‌کند که روکش نیمه‌راه گیر می‌کند.',
        prevention: 'تقسیم پودر به ۶–۸ قسمت، سرد کردن اسلب بالاتر از نقطه شبنم و چکاندن مایع در آخرین لحظه.',
        relatedStepIds: ['mat-cem-step-1'],
        referenceIds: ['ref-phillips-13e', 'ref-rosenstiel-6e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'mat-cem-ev-1',
        title: 'ارزیابی عملی مهارت مخلوط کردن سمان‌ها',
        acceptanceThreshold: 'تست نخی صحیح لوتینگ، زمان‌بندی دقیق هر دو سمان، تمیزی اسلب و نبود گره پودری.',
        rejectionCriteria: 'ایجاد شبنم روی اسلب، مخلوط خشک/مات‌شده یا سخت‌شدن سمان روی ابزار شیشه‌ای.',
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    completionIndicators: ['تایید قوام هر دو سمان زیر نظر مربی و تمیزتحویل‌دادن اسلب و اسپاتول‌ها.'],
    deliverables: [
      {
        id: 'mat-cem-del-1',
        title: 'برگه ثبت زمان اختلاط و تست قوام سمان‌های فسفات روی و گلاس‌آینومر',
        description: 'گزارش تایم و قوام آزمایش مواد — ۱ برگه تاییدشده',
        requiredCount: 1,
        criteria: ['اسلب شیشه‌ای خنک و کاملاً عاری از میعان رطوبت بود.', 'تست کشش نخی ۲ سانتی‌متری لوتینگ ثبت و با قوام Base مقایسه شد.', 'گلاس‌آینومر زیر ۴۵ ثانیه و تا قبل از مات شدن سطح آماده گردید.'],
        isMandatory: true,
        relatedStepIds: ['mat-cem-step-1', 'mat-cem-step-2', 'mat-cem-step-3'],
      },
    ],
    keywords: ['سمان فسفات روی', 'گلاس آینومر', 'اسلب شیشه ای', 'تست قوام', 'Luting Consistency', 'Zinc Phosphate'],
    relatedTaskIds: ['mat-composites-cements', 'fp-provisional-direct-technique'],
    referenceIds: ['ref-phillips-13e', 'ref-rosenstiel-6e'],
    images: ['img-cand-130-mat-zinc-phosphate-kit', 'img-p4-mat-cement-consistency-test', 'img-p4-fp-provisional-crown-cap'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
];
