import type { PracticalTask } from '@/src/types/content';

/**
 * Practical phantom exercises for:
 * - 12. Dental Materials (مواد دندانی): 3 tasks
 */
export const TASKS_MATERIALS: PracticalTask[] = [
  {
    id: 'mat-alginate-gypsum',
    slug: 'dental-materials-alginate-mixing-and-gypsum-cast-pouring',
    categoryId: 'cat-dental-materials',
    titleFa: 'اصول اختلاط آلژینات و گچ‌های دندانی (Type II, III, IV) و ریختن کست بدون حباب',
    titleEn: 'Alginate Mixing, Water/Powder Ratios & Gypsum Cast Pouring Techniques',
    shortDescription:
      'کنترل دقیق نسبت آب و پودر و دمای آب در آلژینات، جلوگیری از سینرزیس و ایمبیبیشن، شناخت تفاوت Type II/III/IV گچ دندانی و تکنیک ویبراسیون دو مرحله‌ای برای ریختن کست مستحکم و بدون حباب.',
    fullIntroduction:
      'دقت تمام کارهای لابراتواری پروتز، ارتودنسی و تشخیص به دو مرحله وابسته است: برداشت قالب بدون حباب و تغییر شکل با آلژینات و ریختن کست متراکم و مستحکم با گچ دندانی استاندارد. تغییر دلخواه نسبت آب و پودر (W/P Ratio) توسط دانشجو، نظم بلوری گچ را به هم ریخته و به کست پوک و شکننده منجر می‌شود.',
    educationalRelevance:
      'فهم پدیده‌های سینرزیس (ازدست‌دادن آب و جمع‌شدگی) و ایمبیبیشن (جذب آب و تورم) در آلژینات توضیح می‌دهد که چرا قالب آلژیناتی نباید در آب غوطه‌ور یا در هوای باز رها شود و باید حداکثر ظرف ۱۵ دقیقه با گچ ریخته شود.',
    difficulty: 'introductory',
    estimatedDuration: '۹۰ دقیقه',
    modelRequirement: 'مدل تایپودونت کامل قوس بالا و پایین + تری استوک دندانی سوراخ‌دار + ویبراتور آزمایشگاهی و تریمر کست',
    toothSpecification: 'قوس دندانی کامل تایپودونت (بالا و پایین)',
    learningObjectives: [
      'رعایت نسبت دقیق پودر و آب آلژینات (هم‌زدن قوطی قبل از پیمانه، ریختن آب قبل از پودر و اسپاتولاسیون فشاری روی دیواره کاسه در ۳۰–۴۵ ثانیه)',
      'تکنیک بارگذاری تری، پیش‌بارگذاری شیارهای اکلوزال با انگشت آغشته به آلژینات، نشست و خروج ناگهانی (Snap Removal)',
      'رعایت قوانین نگهداری کوتاه‌مدت قالب (حداکثر ۱۵ دقیقه درون حوله کاغذی مرطوب در کیسه دربسته، بدون غوطه‌وری در آب)',
      'اختلاط و ریختن گچ Type III (با پیمانه و ترازو، ۲۸–۳۰ م‌ل آب به ۱۰۰ گرم پودر) روی ویبراتور از یک گوشه قالب تا خروج حباب‌ها و تهیه کست تریم‌شده',
    ],
    prerequisites: ['آشنایی مقدماتی با ابزارهای لابراتواری (کاسه لاستیکی، اسپاتول و ویبراتور)'],
    requiredInstruments: [
      'کاسه لاستیکی انعطاف‌پذیر، اسپاتول پهن آلژینات/گچ، پیمانه پودر و استوانه مدرج آب و ترازوی دیجیتال',
      'تری‌های استوک سوراخ‌دار، ویبراتور لابراتواری و دستگاه کست‌تریمر با آب',
    ],
    requiredMaterials: [
      'پودر آلژینات استاندارد دندانی (نرمال‌ست یا کروماتیک)',
      'گچ دندانی Type III (Dental Stone) و نمونه پودر Type II (پلاستر) و Type IV (دای‌استون) برای مقایسه نسبت آب',
    ],
    instrumentIds: ['inst-rubber-bowl-mixing', 'inst-lab-spatula-knives'],
    materialIds: ['mat-alginate-impression', 'mat-dental-gypsum'],
    preparation: [
      'هوادهی ملایم به قوطی پودر آلژینات (چند چرخش آرام با درب بسته) پیش از برداشتن پیمانه برای یکنواختی چگالی.',
      'چک سایز تری روی تایپودونت و شستن کامل باقیمانده گچ خشک قبلی از کاسه لاستیکی (باقیمانده گچ سرعت ست‌شدن را به شدت بالا می‌برد).',
    ],
    conceptualOverview:
      'اگر کست را بدون پر کردن آرام از یک طرف، یک‌جا پر از گچ کنید، هوا داخل شیارهای عمیق دندان‌ها محبوس می‌شود. گچ را با ویبراسیون متوسط-کم از دیواره خلفی/یک گوشه قالب به‌تدریج به سمت دندان به دندان هدایت کنید تا گچ خودش مثل موج به سمت جلو بخزد.',
    sections: [
      {
        id: 'mat-ag-sec-wp',
        titleFa: 'تاثیر نسبت آب به پودر و دما بر خواص مکانیکی آلژینات و گچ',
        titleEn: 'Water/Powder Ratio, Temperature & Dimensional Stability',
        content:
          'در آلژینات استفاده از آب خنک‌تر زمان کار را افزایش و آب گرم زمان کار را کاهش می‌دهد، بدون آن‌که نسبت پودر و آب تغییر کند. در گچ، افزودن آب اضافه فاصله بین بلورهای دی‌هیدرات کلسیم سولفات را افزایش داده و استحکام فشاری کست را تا نصف کاهش می‌دهد.',
        referenceIds: ['ref-phillips-13e', 'ref-zarb-boucher-13e'],
      },
    ],
    steps: [
      {
        id: 'mat-ag-step-1',
        order: 1,
        titleFa: 'اندازه‌گیری دقیق و اختلاط کرمی آلژینات (Figure-8 & Strop Mixing)',
        titleEn: 'Proportioning & Strop Mixing Dental Alginate',
        explanation:
          'ابتدا آب خنک/متعادل را داخل کاسه بریزید، سپس پیمانه‌های هم‌سطح‌شده پودر آلژینات را اضافه کنید؛ با اسپاتول پهن مخلوط را خیس کرده و سپس با فشردن سریع پشت تیغه روی دیواره کاسه ظرف ۳۰–۴۵ ثانیه به خمیر صاف و یکدست تبدیل کنید.',
        substeps: [
          'پرهیز از هم‌زدن دایره‌ای شبیه هم‌زدن تخم‌مرغ که هوا وارد خمیر می‌کند.',
          'تمیزکردن دو لبه تری هنگام بارگذاری بدون ایجاد درز هوا.',
        ],
        importantNotes: ['در هوای گرم آزمایشگاه، استفاده از آب با دمای ۱۸–۲۰ درجه سانتی‌گراد زمان کار راحت‌تری بدون کاهش کیفیت می‌دهد.'],
        qualityChecks: ['خمیر آلژینات کرمی، براق و عاری از گره‌های خشک پودر یا حباب‌های بزرگ است.'],
        imageIds: ['img-mat-alginate-impression'],
        referenceIds: ['ref-phillips-13e'],
      },
      {
        id: 'mat-ag-step-2',
        order: 2,
        titleFa: 'قالب‌گیری از تایپودونت، خروج سریع (Snap Removal) و ارزیابی قالب',
        titleEn: 'Impression Seating, Snap Removal & Quality Audit',
        explanation:
          'با انگشت مقدار کمی آلژینات روی شیارهای اکلوزال دندان‌ها بمالید، تری را بنشانید و تا ۱–۲ دقیقه بعد از ازبین‌رفتن چسبندگی انگشتی ثابت نگه دارید؛ سپس در یک حرکت عمودی سریع (Snap Removal) قالب را خارج، شستشو و بازبینی کنید.',
        substeps: [
          'برش اضافه آلژینات پشت کام با تیغه تیز تا وزن اضافه باعث جداشدن قالب از تری نشود.',
          'نگهداری در رطوبت بسته (محیط ۱۰۰٪ مرطوب، نه غرقاب) در صورت تأخیر چند دقیقه‌ای پیش از ریختن گچ.',
        ],
        importantNotes: ['بیرون کشیدن آهسته و تکان‌دادن جانبی تری به جای Snap Removal باعث پارگی یا کشیدگی دائمی آلژینات از آندرکات دندان‌ها می‌شود.'],
        qualityChecks: ['ثبت کامل لبه‌های کاسپ، خط لثه، وستیبول و عدم نمایان شدن فلز تری در نقاط فشار.'],
        imageIds: ['img-mat-alginate-impression'],
        referenceIds: ['ref-phillips-13e', 'ref-zarb-boucher-13e'],
      },
      {
        id: 'mat-ag-step-3',
        order: 3,
        titleFa: 'اختلاط استاندارد گچ Type III و ریختن تدریجی روی ویبراتور',
        titleEn: 'Vacuum/Hand Mixing Dental Stone (Type III) & Vibrated Pouring',
        explanation:
          'طبق نسبت دقیق کارخانه (معمولاً ۳۰ م‌ل آب به ۱۰۰ گرم استون)، پودر را آرام در آب بریزید تا ۳۰ ثانیه خیس بخورد، سپس ۶۰ ثانیه مخلوط کنید؛ قالب را روی ویبراتور گذاشته و از یک انتهای خلفی مقادیر کوچک گچ را رها کنید تا حفره به حفره دندان‌ها پر شوند.',
        substeps: [
          'ساخت پایه کست به ارتفاع ۱۲–۱۵ میلی‌متر (با تکنیک یک‌مرحله‌ای یا دو‌مرحله‌ای پس از گیرش اولیه تاج).',
          'نگه‌داشتن قالب روی کاشی یا پلاک صاف با احتیاط کامل تا آلژینات روی گچ وزن نیندازد (از آویزان ماندن لبه آلژینات در هوا جلوگیری شود).',
        ],
        importantNotes: ['غوطه‌ور کردن کست وارونه در گچ شل پایه (Invert Too Soon) قبل از گیرش اولیه باعث سرازیرشدن گچ دندان‌ها و ضعیف‌شدن نوک کاسپ‌ها می‌شود.'],
        qualityChecks: ['گچ در تمام دندان‌ها یکپارچه جاری شده و هیچ حباب بزرگی مشاهده نمی‌شود.'],
        imageIds: ['img-mat-gypsum-alginate-svg'],
        referenceIds: ['ref-phillips-13e'],
      },
      {
        id: 'mat-ag-step-4',
        order: 4,
        titleFa: 'جداسازی به‌موقع کست (۴۵–۶۰ دقیقه)، تریم پایه و مقایسه ۳ نوع گچ',
        titleEn: 'Cast Separation, Model Trimming & Type II/III/IV Comparison',
        explanation:
          'حداقل ۴۵ تا ۶۰ دقیقه پس از ریختن گچ، قالب آلژینات را جدا کنید (ماندن طولانی بیش از چند ساعت باعث خشک‌شدن آلژینات و کنده شدن لبه کاسپ‌ها یا پوسته گچ می‌شود) و با دستگاه تریمر پایه استاندارد ایجاد نمایید.',
        substeps: [
          'خیساندن مختصر کست در آب دارای دوغاب گچ (Slurry Water) پیش از تریم تا روی تریمر لجن گچ نچسبد و سایش نیاید.',
          'مقایسه لمسی و وزنی نمونه‌های Type II (متخلخل‌تر)، Type III (کست مطالعه) و Type IV (سطح بسیار سخت دای‌استون).',
        ],
        importantNotes: ['هرگز قالب آلژینات و کست گچی تازه را یک شب رها نکنید؛ خشک شدن آلژینات باعث زبری سطح گچ و شکستن دندان‌های قدامی هنگام جداسازی می‌شود.'],
        qualityChecks: ['کست خشک و تمیز با لبه‌های تریم‌شده منظم، نوک کاسپ‌های تیز و بدون حباب یا پوکی سطحی.'],
        imageIds: ['img-mat-gypsum-alginate-svg'],
        referenceIds: ['ref-phillips-13e', 'ref-zarb-boucher-13e'],
      },
    ],
    checkpoints: [
      {
        id: 'mat-ag-cp-1',
        title: 'سلامت کامل نوک کاسپ‌ها و لبه‌های انسیزال در کست گچی نهایی',
        description: 'قالب آلژینات بدون حباب بوده و کست Type III دارای سطح متراکم، تریم زیبا و عاری از تخلخل است.',
        relatedStepIds: ['mat-ag-step-2', 'mat-ag-step-4'],
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'mat-ag-mk-1',
        title: 'افزودن آب یا پودر چشمی و رها کردن قالب آلژینات بیش از زمان استاندارد قبل از ریختن گچ',
        cause: 'عدم استفاده از پیمانه و ترازو یا تاخیر در آماده‌سازی گچ.',
        whyItMatters: 'موجب تغییر ابعادی (سینرزیس) آلژینات و پوکی کست گچی می‌شود.',
        prevention: 'همواره پیمانه آب و پودر را قبل از اختلاط دقیق اندازه بگیرید و ظرف ۱۵ دقیقه کست را بریزید.',
        relatedStepIds: ['mat-ag-step-1', 'mat-ag-step-3'],
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'mat-ag-ev-1',
        title: 'دقت قالب آلژینات و کیفیت کست گچ استون تریم‌شده',
        acceptanceThreshold: 'عدم وجود حباب در سطوح اکلوزال و مارجینال، نسبت آب/پودر دقیق و پایه تریم‌شده استاندارد ۱۲–۱۵ م‌م.',
        rejectionCriteria: 'کاسپ‌های پُر از حباب، شکستگی تاج موقع جداسازی یا تخلخل واضح گچ.',
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    deliverables: [
      {
        id: 'mat-ag-del-1',
        title: 'یک جفت کست مطالعه ماگزیلا و مندیبل گچ Type III تریم‌شده از تایپودونت',
        description: 'تحویل کست‌های سالم و تمیز برای تایید استاد بخش مواد دندانی.',
        requiredCount: 1,
        criteria: ['بدون حباب روی دندان‌ها', 'تریم استاندارد پایه', 'سطح صاف و مستحکم'],
        isMandatory: true,
        relatedStepIds: ['mat-ag-step-4'],
      },
    ],
    comparisonTable: {
      titleFa: 'مقایسه انواع گچ‌های دندانی استاندارد (ADA Specification No. 25 / ISO 6873)',
      headers: ['نوع گچ', 'نام رایج', 'نسبت آب به ۱۰۰ گرم پودر', 'کاربرد اصلی آزمایشگاهی'],
      rows: [
        ['Type II', 'پلاستر مدل (Model Plaster)', '۴۵ تا ۵۰ میلی‌لیتر', 'مانت‌کردن روی آرتیکولاتور و پایه قالب‌گیری'],
        ['Type III', 'استون دندانی (Dental Stone)', '۲۸ تا ۳۰ میلی‌لیتر', 'کست‌های مطالعاتی، تشخیصی، پروتز کامل و ارتودنسی'],
        ['Type IV', 'دای‌استون پرمقاومت (Die Stone)', '۲۰ تا ۲۴ میلی‌لیتر', 'دای‌های دقیق پروتز ثابت و مسترکست فریم‌ورک فلزی'],
      ],
    },
    keywords: ['آلژینات', 'گچ دندانی', 'سینرزیس', 'ایمبیبیشن', 'Type IV', 'Alginate', 'Gypsum'],
    images: ['img-cand-123-stone-mixing', 'img-mat-alginate-impression', 'img-mat-gypsum-alginate-svg'],
    referenceIds: ['ref-phillips-13e', 'ref-zarb-boucher-13e'],
    relatedTaskIds: ['mat-elastomer-waxes-acrylic', 'cd-anatomy-primary-cast', 'ortho-cast-occlusion-analysis'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  {
    id: 'mat-elastomer-waxes-acrylic',
    slug: 'dental-materials-pvs-elastomers-waxes-and-acrylic-stages',
    categoryId: 'cat-dental-materials',
    titleFa: 'آزمایشگاه الاستومرهای PVS، رفتار حرارتی موم‌ها و مراحل پلیمریزاسیون اکریل خودسخت‌شونده',
    titleEn: 'PVS Elastomer Impressions, Wax Distortion Mechanics & PMMA Acrylic Dough Stages',
    shortDescription:
      'اجرای قالب‌گیری دو مرحله‌ای یا هم‌زمان Putty-Wash با پلی‌وینیل‌سیلوکسان، آزمون مهار ستینگ لاتکس، کنترل تاب‌برداشتن حرارتی موم‌ها و تشخیص ۵ مرحله اختلاط پودر و مایع اکریلیک PMMA.',
    fullIntroduction:
      'در پروتز ثابت و متحرک، کوچک‌ترین تخلخل یا تغییر ابعادی در مواد دقیق باعث عدم نشست روکش یا لق‌شدن پروتز می‌شود. این آزمایشگاه سه دسته متریال پرکاربرد دیگر—الاستومرهای سیلیکونی افزایشی (PVS)، موم‌های ترموپلاستیک و رزین‌های پلی‌متیل‌متاکریلات (PMMA)—را با رویکرد تجربی و کنترلی آموزش می‌دهد.',
    educationalRelevance:
      'تشخیص دقیق زمان خمیری (Dough Stage) در اکریل و رعایت قانون پرهیز از دستکش لاتکس هنگام کار با پوتی PVS، جلوی تکرار پرهزینه قالب‌های پروتز و سوختگی/لقی کار اکریلیک را می‌گیرد.',
    difficulty: 'intermediate',
    estimatedDuration: '۱۱۰ دقیقه',
    modelRequirement: 'تایپودونت دارای دندان تراش‌خورده پروتز ثابت + لیوان سرامیکی/شیشه‌ای اختلاط اکریل + دماسنج/ساعت کرنومتر',
    toothSpecification: 'دای یا دندان تراش‌خورده در تایپودونت جهت آزمایش دقت ثبت خط پایان با PVS',
    learningObjectives: [
      'تمیز دادن مراحل ۵گانه اختلاط پودر و مایع PMMA (شنی، رشته‌ای، خمیری Dough بدون چسبندگی به دستکش، لاستیکی و سخت) و ثبت زمان کار در مرحله Dough',
      'اجرای تکنیک دو مرحله‌ای Putty-Wash با پوتی سیلیکونی (فقط با دستکش نیتریل/وینیل)، ایجاد فضای اسپیسر/شیارهای خروج اضافه (Escape Channels) و سرنگ واش سبک (Light Body)',
      'توضیح علت مهار کاتالیزور پلاتینیوم PVS در تماس با دستکش لاتکس (گوگرد) یا سولفات فریک برخی مواد خون‌بند',
      'تجربه کاهش تاب‌برداشتن موم (Wax Distortion) با گرم‌کردن یکنواخت در آب ولرم ۴۵–۵۰ درجه و ریلیف تنش داخلی',
    ],
    prerequisites: ['گذراندن آزمایشگاه آلژینات و گچ دندانی'],
    requiredInstruments: [
      'تری سوراخ‌دار یا تری اختصاصی با ادهزیو تری، تفنگ تزریق اتومیکس Light Body با سرمیکس زرد و سرنگ درون‌دهانی',
      'جار شیشه‌ای درب‌دار اختلاط اکریل، اسپاتول سیمانی/اکریل، اسپاتول موم و چراغ بنزن/حمام آب گرم',
    ],
    requiredMaterials: [
      'پوتی و واش سیلیکون افزایشی (PVS)، دستکش نیتریل بدون پودر',
      'پودر و مایع رزین اکریلیک خودسخت‌شونده (PMMA) و موم بیس‌پلیت/اینله',
    ],
    instrumentIds: ['inst-lab-spatula-knives', 'inst-provisional-trimming'],
    materialIds: ['mat-elastomer-pvs', 'mat-acrylic-self-heat', 'mat-baseplate-modeling-wax'],
    preparation: [
      'تعویض اجباری دستکش لاتکس به نیتریل یا وینیل و شستشوی کامل پودر دست از روی مدل قبل از کار با PVS.',
      'کار با مایع مونومر اکریلیک حتماً در فضای دارای تهویه مناسب آزمایشگاه.',
    ],
    conceptualOverview:
      'در قالب‌گیری Putty-Wash، بخش پوتیِ سخت وظیفه فشردن و هدایت ماده رقیق Light Body به داخل شیار لثه و دور خط پایان تراش را دارد. اگر پوتی بدون فضای اسپیسر یا شیار تخلیه پس از سخت‌شدن دوباره با فشار با واش نشانده شود، به علت برگشت الاستیک پوتی (Rebound)، دای نهایی کوچک‌تر از حد واقعی درمی‌آید.',
    sections: [
      {
        id: 'mat-ew-sec-pmma',
        titleFa: 'مراحل فیزیکی اختلاط رزین اکریلیک (PMMA Polymerization Stages)',
        titleEn: 'Five Physical Stages of Acrylic Dough Mixing',
        content:
          'پس از افزودن پودر به مایع (نسبت حجمی حدود ۳ به ۱): ۱) Sandy (دانه شنی زبر)؛ ۲) Stringy (چسبنده و کشسان با رشته‌های تار عنکبوتی)؛ ۳) Dough (خمیر صاف و غیرچسبنده—زمان ایده‌آل فرم‌دهی)؛ ۴) Rubbery (کشسان و غیرقابل فرم‌دهی)؛ ۵) Stiff (سفت و گرمازا).',
        referenceIds: ['ref-phillips-13e', 'ref-zarb-boucher-13e'],
      },
    ],
    steps: [
      {
        id: 'mat-ew-step-1',
        order: 1,
        titleFa: 'ورز دادن پوتی PVS با دستکش نیتریل و قالب‌گیری مقدماتی + ایجاد شیار خروج',
        titleEn: 'Putty Kneading (Nitrile Gloves), Spacer Relief & Escape Channels',
        explanation:
          'پیمانه برابر بیس و کاتالیزور پوتی را با دستکش نیتریل ظرف ۳۰ ثانیه تا یکرنگ شدن کامل ورز دهید، روی مدل دارای پوشش اسپیسر (یا بدون اسپیسر با تراش بعدی) بنشانید و پس از سفت شدن، فضای آندرکات‌ها و شیارهای خروج ماده واش را برش دهید.',
        substeps: [
          'مقایسه آزمایشی کوچک با دستکش لاتکس روی یک قطعه ضایعه پوتی برای مشاهده مهار کامل یا چسبناک ماندن سطح.',
          'تمیز کردن و خشک‌کردن کامل سطح قالب پوتی پیش از تزریق واش.',
        ],
        importantNotes: ['هیچ‌گاه برای رقیق‌تر کردن یا زودتر بستن، کاتالیزور و بیس دو برند مختلف سیلیکون را با هم ترکیب نکنید.'],
        qualityChecks: ['پوتی یک‌دست، فاقد رگه‌های رنگی مخلوط‌نشده، بدون چسبندگی و دارای شیارهای خروج تمیز.'],
        imageIds: ['img-p4-mat-elastomer-properties-table'],
        referenceIds: ['ref-phillips-13e', 'ref-rosenstiel-6e'],
      },
      {
        id: 'mat-ew-step-2',
        order: 2,
        titleFa: 'تزریق هم‌زمان Light Body و تکمیل قالب‌گیری نهایی دقیق (Wash)',
        titleEn: 'Light-Body Wash Injection & Precision Seating',
        explanation:
          'سرمیکس اتومیکس را کمی هواگیری کنید تا دو خمیر برابر بیرون بیایند؛ نوک سرنگ را بدون بلند کردن از سطح مدل دور تا دور خط پایان تراش بچرخانید تا حباب نگیرد، پوتی پر از واش را آرام روی مدل بنشانید و تا پایان زمان ستینگ کارخانه بدون هیچ حرکتی نگه دارید.',
        substeps: [
          'نگه‌داشتن نوک سرنگ داخل توده ماده واش هنگام تزریق به دور مارجین تا هوا محبوس نشود.',
          'بررسی واضح‌بودن خط پایان تراش در تمام ۳۶۰ درجه پس از خروج قالب.',
        ],
        importantNotes: ['در پایان کار، انتظار یک دقیقه اضافه‌تر از زمان ست داخل دهان در دمای خنک‌تر اتاق، کلید جلوگیری از تغییر شکل الاستیک است.'],
        qualityChecks: ['ثبت یکپارچه، بدون حباب و تیز خط پایان تراش (Finish Line) و سطوح آگزیال.'],
        imageIds: ['img-p4-fp-cord-packing-putty-wash'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
      {
        id: 'mat-ew-step-3',
        order: 3,
        titleFa: 'مشاهده ۵ مرحله اختلاط اکریل خودسخت‌شونده PMMA و فرم‌دهی نمونه آزمایشگاهی',
        titleEn: 'Tracking the 5 Stages of PMMA Acrylic & Moulding in Dough Stage',
        explanation:
          'پودر و مایع اکریل را با نسبت ۳ به ۱ حجمی در ظرف دربدار مخلوط کنید؛ ظرف را ببندید و زمان عبور از مراحل Sandy، Stringy و رسیدن به مرحله Dough (کنده شدن تمیز از دیواره ظرف بدون چسبیدن به دستکش) را ثبت کرده و یک نوار یا نمونه تری کوچک با ضخامت ۲ م‌م فرم دهید.',
        substeps: [
          'توجه به افزایش دمای واکنش گرمازای اکریلیک در زمان عبور به مرحله سخت.',
          'نگهداری کست یا نمونه اکریل داخل آب ولرم هنگام سخت‌شدن نهایی (برای کاهش تخلخل گازی و حلالیت مونومر اضافی در صورت نیاز).',
        ],
        importantNotes: ['شکل‌دهی اکریل در مرحله Stringy باعث چسبندگی و تخلخل و در مرحله Rubbery باعث برگشت فنری و عدم انطباق می‌شود.'],
        qualityChecks: ['ثبت دقیق زمان رسیدن به Dough Stage و تهیه نمونه صاف بدون حباب سفید تخلخل.'],
        imageIds: ['img-p4-mat-pmma-dough-stages', 'img-p5-svg-mat-acrylic'],
        referenceIds: ['ref-phillips-13e', 'ref-zarb-boucher-13e'],
      },
      {
        id: 'mat-ew-step-4',
        order: 4,
        titleFa: 'آزمون تاب‌برداشتن موم (Wax Memory & Distortion Control)',
        titleEn: 'Demonstrating Wax Elastic Memory & Distortion Prevention',
        explanation:
          'دو نوار موم بیس‌پلیت را فرم دهید: یکی را با خم کردن در حالت نیمه‌سرد (دارای تنش داخلی) و رها کردن در آب گرم ۵۰ درجه و دیگری را با گرم کردن یکنواخت در حمام آب پیش از خم کردن، و تفاوت تغییر شکل آن‌ها را پس از ۳۰ دقیقه مقایسه و ثبت کنید.',
        substeps: [
          'اندازه‌گیری میزان بازشدن قوس نوار اول به علت حافظه الاستیک موم.',
          'ثبت نتیجه‌گیری برای نگهداری مدل‌های موم‌کاری‌شده (وکس‌آپ و چیدمان دندان) در محیط خنک و ریختن سریع.',
        ],
        importantNotes: ['موم‌های ترموپلاستیک بیشترین ضریب انبساط حرارتی را بین تمام مواد دندانی دارند؛ تغییر دمای آزمایشگاه شکل وکس‌آپ دقیق را تغییر می‌دهد.'],
        qualityChecks: ['درک علمی مکانیزم آزادشدن تنش (Stress Relaxation) و روش جلوگیری از تاب‌برداشتن موم.'],
        imageIds: ['img-p4-cd-master-cast-base-wax'],
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    checkpoints: [
      {
        id: 'mat-ew-cp-1',
        title: 'دقت ثبت مارجین تراش در PVS و زمان‌سنجی صحیح Dough Stage اکریلیک',
        description: 'قالب PVS عاری از حباب در خط پایان بوده و نمونه PMMA در مرحله غیرچسبنده Dough شکل‌دهی شد.',
        relatedStepIds: ['mat-ew-step-2', 'mat-ew-step-3'],
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'mat-ew-mk-1',
        title: 'ورز دادن پوتی سیلیکون با دستکش لاتکس یا باز گذاشتن ظرف اکریلیک حین پخت',
        cause: 'تماس گوگرد لاتکس با پلاتین PVS یا تبخیر سریع مونومر سطحی اکریل در هوای آزاد.',
        whyItMatters: 'سطح پوتی خیس و شل باقی می‌ماند یا سطح اکریل پوسته خشک پودری (Crust) و تخلخل پیدا می‌کند.',
        prevention: 'همیشه از دستکش نیتریل برای PVS استفاده کنید و درب ظرف اختلاط اکریل را تا رسیدن به مرحله Dough ببندید.',
        relatedStepIds: ['mat-ew-step-1', 'mat-ew-step-3'],
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'mat-ew-ev-1',
        title: 'کیفیت قالب دو مرحله‌ای PVS و گزارش آزمایشگاهی اکریلیک و موم',
        acceptanceThreshold: 'ثبت کامل خط پایان بدون حباب در واش PVS + نمونه اکریل متراکم + گزارش زمان‌بندی PMMA و موم.',
        rejectionCriteria: 'مهار ستینگ پوتی، حباب در مارجین یا نمونه اکریل پُر از تخلخل.',
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    deliverables: [
      {
        id: 'mat-ew-del-1',
        title: 'قالب دقیق Putty-Wash PVS از دندان تراش‌خورده + برگه ثبت زمان‌های ۵ مرحله PMMA و آزمون موم',
        description: 'تحویل قالب PVS و کاربرگ نتایج آزمایشگاهی به استاد بخش مواد دندانی.',
        requiredCount: 1,
        criteria: ['ثبت کامل مارجین PVS', 'گزارش زمان‌بندی اکریلیک', 'تحلیل آزمون موم'],
        isMandatory: true,
        relatedStepIds: ['mat-ew-step-2', 'mat-ew-step-4'],
      },
    ],
    keywords: ['سیلیکون PVS', 'اکریلیک PMMA', 'مرحله خمیری', 'موم', 'Putty-Wash', 'Dough Stage'],
    images: ['img-cand-124-mat-pvs-edge', 'img-p4-mat-elastomer-properties-table', 'img-p4-mat-pmma-dough-stages', 'img-p4-cd-master-cast-base-wax'],
    referenceIds: ['ref-phillips-13e', 'ref-rosenstiel-6e', 'ref-zarb-boucher-13e'],
    relatedTaskIds: ['mat-alginate-gypsum', 'mat-composites-cements', 'cd-custom-tray-final-cast'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  {
    id: 'mat-composites-cements',
    slug: 'dental-materials-composites-light-curing-and-luting-cements',
    categoryId: 'cat-dental-materials',
    titleFa: 'اصول اختلاط سمان‌های دندانی (زینک‌فسفات و GIC) و کارایی لایت‌کیورینگ کامپوزیت',
    titleEn: 'Dental Luting Cements Mixing (Zinc Phosphate / GIC) & Composite Light-Curing Physics',
    shortDescription:
      'اختلاط علمی سمان زینک‌فسفات روی اسلب شیشه‌ای خنک به صورت قطره‌ای و رسیدن به قوام رشته‌دار ۲۵ میلی‌متری، اختلاط صحیح گلاس‌آینومر و سنجش عمق پلیمریزاسیون رزین کامپوزیت در ضخامت‌های مختلف.',
    fullIntroduction:
      'سمان‌های دندانی و کامپوزیت‌های نوری حساس‌ترین واکنش‌های شیمیایی را در دندانپزشکی دارند. اگر سمان زینک‌فسفات به‌جای افزودن تدریجی بخش‌های کوچک روی اسلب شیشه‌ای خنک، یک‌جا با مایع مخلوط شود، دمای واکنش به شدت بالا رفته، سمان در چند ثانیه داخل ظرف سفت می‌شود و روکش سر جایش نمی‌نشیند؛ همچنین کامپوزیتی که ضخامت بالای ۲ م‌م کیور شود، کف نرم و سمی بر جای می‌گذارد.',
    educationalRelevance:
      'یادگیری قوام رشته‌ای (Primary Consistency) سمان چسباننده در برابر قوام بتونه‌ای (Secondary/Base Consistency) و درک قانون افت شدت نور لایت‌کیور با افزایش فاصله، مستقیم کیفیت تمام ترمیم‌ها و سمان‌گذاری‌ها را تضمین می‌کند.',
    difficulty: 'intermediate',
    estimatedDuration: '۹۰ دقیقه',
    modelRequirement: 'اسلب شیشه‌ای ضخیم و خنک + کاغذ اختلاط سمان + قالب‌های ضخامت ۲ و ۴ میلی‌متری کامپوزیت + لایت‌کیور LED',
    toothSpecification: 'آزمایشگاه مواد دندانی: دیسک‌های تست عمق کیور و تست قوام سمان برای تاج/حفره',
    learningObjectives: [
      'اختلاط علمی سمان زینک‌فسفات روی سطح وسیع اسلب شیشه‌ای خنک طی ۹۰–۱۲۰ ثانیه با تقسیم پودر به ۶ تا ۸ قسمت نامساوی (ابتدا کوچک‌ترین بخش‌ها)',
      'تشخیص دقیق قوام چسباننده (Luting Consistency: بلندشدن رشته سمان تا ۲۰–۲۵ میلی‌متر قبل از پاره شدن) از قوام بیس (Base)',
      'اختلاط صحیح سمان گلاس‌آینومر (تا کردن پودر درون مایع ظرف ۲۰–۳۰ ثانیه روی پد کاغذی برای حفظ ظاهر براق خیس)',
      'آزمون تجربی عمق کیورینگ کامپوزیت (Depth of Cure) در ضخامت‌های ۱٫۵ م‌م، ۲ م‌م و ۴ م‌م (رنگ روشن و تیره) و تاثیر فاصله نوک تیپ لایت‌کیور',
    ],
    prerequisites: ['آشنایی مقدماتی با ساختار رزین کامپوزیت و باندینگ'],
    requiredInstruments: [
      'اسلب شیشه‌ای ضخیم خشک و خنک، اسپاتول استیل سیمانی انعطاف‌پذیر و اسپاتول پلاستیکی غیرفلزی (برای GIC)',
      'دستگاه لایت‌کیور LED با شیلد نارنجی محافظ چشم، پلیت تست ضخامت و سوند تراش',
    ],
    requiredMaterials: [
      'پودر و مایع سمان زینک‌فسفات و سمان گلاس‌آینومر، سرنگ کامپوزیت نوری دو رنگ (مثلاً A2 و A3.5/Opaque)',
    ],
    instrumentIds: ['inst-light-curing-unit', 'inst-lab-spatula-knives', 'inst-explorer'],
    materialIds: ['mat-zinc-phosphate-luting', 'mat-glass-ionomer', 'mat-resin-composite'],
    preparation: [
      'خنک کردن اسلب شیشه‌ای و خشک‌کردن کامل سطح آن بالاتر از نقطه شبنم (بدون قطرات آب عرق روی شیشه).',
      'چکاندن مایع سمان‌ها تنها در لحظه شروع اختلاط و بستن فوری درب بطری مایع.',
    ],
    conceptualOverview:
      'نسبت سطح به حجم در اختلاط زینک‌فسفات کلید دفع گرمای واکنش اسید-باز است: تقسیم پودر و پهن‌کردن خمیر با حرکات چرخشی وسیع روی اسلب شیشه‌ای خنک، گرما را می‌گیرد و زمان کار را برای نشاندن روکش‌ها افزایش می‌دهد؛ برعکس، گلاس‌آینومر نباید پخش شود تا آب آن تبخیر نشود و سریع با تا زدن جمع می‌شود.',
    sections: [
      {
        id: 'mat-cc-sec-cements',
        titleFa: 'اصول اختصاصی اختلاط زینک‌فسفات در مقایسه با گلاس‌آینومر',
        titleEn: 'Zinc Phosphate vs. Glass Ionomer Mixing Rules',
        content:
          'در زینک‌فسفات اول بخش خیلی کوچک پودر به مایع اضافه می‌شود تا بافر اسیدیته تشکیل شود و سپس طی ۶۰–۹۰ ثانیه در سطح وسیع اسلب مخلوط می‌گردد. در گلاس‌آینومر پودر به دو نیمه تقسیم شده، در بخش کوچکی از پد کاغذی در مدت کوتاه ۲۵ ثانیه با هم تا می‌شوند؛ اگر سطح سمان GIC مات و گچی شد، دیگر قابل استفاده نیست (واکنش اسیدی با ژل‌شدگی مصرف شده است).',
        referenceIds: ['ref-phillips-13e', 'ref-rosenstiel-6e'],
      },
    ],
    steps: [
      {
        id: 'mat-cc-step-1',
        order: 1,
        titleFa: 'اختلاط استاندارد سمان زینک‌فسفات روی اسلب شیشه‌ای خنک و تست قوام ۲۵ م‌م',
        titleEn: 'Zinc Phosphate Mixing on Cooled Glass Slab & String Test',
        explanation:
          'پودر را روی گوشه اسلب به ۶–۸ قسمت (از کوچک به متوسط) تقسیم کنید؛ مایع را کنار آن بچکانید و قسمت‌ها را یک‌به‌یک با اسپاتول فلزی در سطح وسیع اسلب ۱۰–۱۵ ثانیه حل کنید تا به قوام رشته‌دار ۲۰–۲۵ م‌م برسید.',
        substeps: [
          'آزمون قوام چسباننده: بلند کردن خمیر با اسپاتول؛ رشته سمان باید حدود ۲ تا ۲٫۵ سانتی‌متر کش بیاید و سپس با فرود برگردد.',
          'پخش کردن و خنک نگه داشتن خمیر برای حفظ زمان کار استاندارد.',
        ],
        importantNotes: ['در صورت پدیدار شدن بخار/رطوبت شبنم روی اسلب خیلی سرد (زیر نقطه شبنم)، آب رطوبت مخلوط شده و سمان را ضعیف و سریع‌ست می‌کند.'],
        qualityChecks: ['خمیر صاف، بدون ذرات حل‌نشده و کشسان دقیقاً در حدود ۲۵ میلی‌متر.'],
        imageIds: ['img-p4-mat-cement-consistency-test', 'img-p5-svg-mat-cements'],
        referenceIds: ['ref-phillips-13e', 'ref-rosenstiel-6e'],
      },
      {
        id: 'mat-cc-step-2',
        order: 2,
        titleFa: 'اختلاط سریع و تاشدنی گلاس‌آینومر (GIC) روی پد غیرجاذب',
        titleEn: 'Fast Folding Mix of Glass Ionomer Cement',
        explanation:
          'یک پیمانه پودر و یک قطره مایع (با نگهداشتن عمودی بطری برای قطره بی‌حباب) روی کاغذ اختلاط قرار دهید؛ پودر را به دو نیم کرده و نیمه اول را ظرف ۱۰ ثانیه و نیمه دوم را ظرف ۱۵ ثانیه با حرکت تا کردن (Folding) در ناحیه کوچک ترکیب کنید.',
        substeps: [
          'تمیز نگه داشتن سطح کاغذ به جای پخش‌کردن گسترده سمان.',
          'مشاهده درخشش سطحی (Glossy Appearance) نشانه وجود اسید پلی‌اکریلیک آزاد برای پیوند شیمیایی.',
        ],
        importantNotes: ['استفاده از سمان گلاس‌آینومر مات‌شده و کدر سبب عدم پیوند شیمیایی و ریزنشت شدید می‌شود.'],
        qualityChecks: ['اتمام اختلاط در زیر ۳۰ ثانیه با سطح کاملاً براق و یکنواخت.'],
        imageIds: ['img-p4-mat-cement-consistency-test'],
        referenceIds: ['ref-phillips-13e', 'ref-sturdevant-7e'],
      },
      {
        id: 'mat-cc-step-3',
        order: 3,
        titleFa: 'آزمون عمق پلیمریزاسیون کامپوزیت (Depth of Cure) در ضخامت‌های متفاوت',
        titleEn: 'Composite Depth-of-Cure & Light Distance Experiment',
        explanation:
          'در دو قالب استوانه‌ای ۲ میلی‌متری و ۵ میلی‌متری، کامپوزیت را پر کرده و ۲۰ ثانیه با لایت‌کیور از بالا تابش دهید؛ سپس قالب را باز کرده و با سوند سطح زیرین را بخراشید و ضخامت بخش سخت باقی‌مانده را مقایسه کنید.',
        substeps: [
          'مقایسه عمق کیور کامپوزیت رنگ روشن (A1/A2) در برابر رنگ تیره (A4/Opaque) در یک زمان تابش یکسان.',
          'مقایسه تابش در فاصله ۱ میلی‌متر در برابر فاصله ۶ میلی‌متر از سطح.',
        ],
        importantNotes: ['در نمونه ۵ م‌م، سطح بالایی کاملاً سخت به نظر می‌رسد ولی بخش پایینی خمیری و سست می‌ماند؛ این دلیل اصلی توصیه لایه‌گذاری ≤ ۲ م‌م است.'],
        qualityChecks: ['ثبت اختلاف واقعی عمق کیور و اثر رنگ تیره و فاصله بر افت سختی کف لایه.'],
        imageIds: ['img-p5-wm-mat-composite-syringes', 'img-p4-op-composite-light-curing'],
        referenceIds: ['ref-phillips-13e', 'ref-sturdevant-7e'],
      },
      {
        id: 'mat-cc-step-4',
        order: 4,
        titleFa: 'ارزیابی ایمنی نور آبی LED و نگهداری ابزارهای اختلاط',
        titleEn: 'Light-Curing Eye Safety & Spatula Care',
        explanation:
          'شیلد نارنجی چشم را همیشه بین تیپ نور و نگاه خود قرار دهید، تیپ فیبر نوری را از باقی‌مانده کامپوزیت بررسی و تمیز کنید و اسلب شیشه‌ای را قبل از سخت‌شدن کامل زینک‌فسفات بشویید.',
        substeps: [
          'چک عدم شکستگی یا کدر شدن سر فیبر نوری دستگاه لایت‌کیور.',
          'تمیز کردن سمان GIC با دستمال مرطوب قبل از واکنش نهایی روی ابزار.',
        ],
        importantNotes: ['حتی یک لایه نازک کامپوزیت سخت‌شده روی سر تیپ لایت‌کیور، شدت نور خروجی را به شدت افت می‌دهد.'],
        qualityChecks: ['تیپ لایت‌کیور تمیز و سالم بوده و ابزارها بدون باقی‌مانده سمان تحویل می‌شوند.'],
        imageIds: ['img-op-selective-etch-svg'],
        referenceIds: ['ref-sturdevant-7e', 'ref-phillips-13e'],
      },
    ],
    checkpoints: [
      {
        id: 'mat-cc-cp-1',
        title: 'دستیابی به رشته ۲۵ م‌م زینک‌فسفات، سطح براق GIC و گزارش تست ۲ م‌م کامپوزیت',
        description: 'هر سه آزمون عملی بدون کلوخه‌شدن سمان و با ثبت دقیق عمق سخت‌شدگی کامپوزیت انجام شد.',
        relatedStepIds: ['mat-cc-step-1', 'mat-cc-step-2', 'mat-cc-step-3'],
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'mat-cc-mk-1',
        title: 'افزودن یک‌جای پودر زینک‌فسفات به مایع یا پخش‌کردن بیش‌ازحد گلاس‌آینومر',
        cause: 'شتاب‌زدگی در اختلاط زینک‌فسفات یا کاربرد تکنیک اسلب بزرگ برای GIC.',
        whyItMatters: 'سمان زینک‌فسفات می‌سوزد و سریع سفت می‌شود؛ گلاس‌آینومر خشک و کدر می‌گردد.',
        prevention: 'قاعده متضاد را به خاطر بسپارید: زینک‌فسفات = آهسته و گسترده روی شیشه خنک؛ گلاس‌آینومر = سریع و فشرده در نقطه کوچک پد.',
        relatedStepIds: ['mat-cc-step-1', 'mat-cc-step-2'],
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'mat-cc-ev-1',
        title: 'مهارت عملی اختلاط سمان‌ها و تحلیل نتایج Depth of Cure',
        acceptanceThreshold: 'قوام استاندارد ۲۵ م‌م زینک‌فسفات، اختلاط < ۳۰ ثانیه براق GIC و ثبت دقیق نتایج ضخامت کامپوزیت.',
        rejectionCriteria: 'سمان گچی/مات‌شده، وجود حباب و ذرات حل‌نشده یا خطا در استفاده ایمن از لایت‌کیور.',
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    deliverables: [
      {
        id: 'mat-cc-del-1',
        title: 'ارائه عملی دو نمونه سمان مخلوط‌شده + گزارش عددی آزمون عمق کیور کامپوزیت',
        description: 'مشاهده مستقیم قوام سمان توسط استاد و تحویل جدول اندازه‌گیری‌های دیسک کامپوزیت.',
        requiredCount: 1,
        criteria: ['قوام رشته‌ای زینک‌فسفات', 'براقیت GIC', 'اندازه‌گیری عمق کیور ۲/۵ م‌م'],
        isMandatory: true,
        relatedStepIds: ['mat-cc-step-1', 'mat-cc-step-3'],
      },
    ],
    keywords: ['سمان زینک فسفات', 'گلاس آینومر', 'لایت کیور', 'Depth of Cure', 'Luting Cement'],
    images: ['img-cand-125-mat-cement-mixing', 'img-p4-mat-cement-consistency-test', 'img-p5-wm-mat-composite-syringes', 'img-op-composite-layering-svg'],
    referenceIds: ['ref-phillips-13e', 'ref-sturdevant-7e', 'ref-rosenstiel-6e'],
    relatedTaskIds: ['mat-elastomer-waxes-acrylic', 'op-class-iii-iv-anterior', 'fp-bridge-provisional-die'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
];
