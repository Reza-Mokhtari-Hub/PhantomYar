import type { PracticalTask } from '@/src/types/content';

/**
 * Phase 4 Expansion — Practical phantom exercises:
 * - 03. Fixed Prosthodontics (پروتز ثابت): 5 new exercises (total 9 in category)
 * - 04. Complete Denture (پروتز کامل): 5 new exercises (total 9 in category)
 */
export const TASKS_FIXED_COMPLETE_P4: PracticalTask[] = [
  // =========================================================================
  // 03. FIXED PROSTHODONTICS (+5)
  // =========================================================================
  {
    id: 'fp-ceramic-veneer-prep',
    slug: 'fixed-prosthodontics-porcelain-laminate-veneer-preparation',
    categoryId: 'cat-fixed-prosthodontics',
    titleFa: 'تراش ونیر سرامیکی قدامی (Porcelain Laminate Veneer): شیارهای عمق، فینیش لاین چمفر ملایم و هم‌پوشانی انسیزال',
    titleEn: 'Anterior Porcelain Veneer Preparation: Depth Cuts, Light Chamfer Margin & Incisal Butt/Overlap',
    shortDescription:
      'کنترل دقیق ضخامت ۰٫۳ تا ۰٫۷ میلی‌متر با فرزهای چرخ عمقی (Depth-Cutting Burs) روی سه صفحه لیبیال و ایندکس سیلیکونی، ایجاد فینیش لاین چمفر سبک تماماً درون مینا و طراحی لبه انسیزال.',
    fullIntroduction:
      'ونیر سرامیکی محافظه‌کارترین درمان پروتز ثابت زیبایی است به شرطی که تراش در لایه مینا (Enamel Preservation) باقی بماند تا پیوند باندینگ حداکثر استحکام را داشته باشد. عمق‌سنجی با شیارهای راهنما و چک مداوم با ایندکس سیلیکونی (Putty Index) از عاج‌زدایی غیرضروری در ناحیه سرویکال جلوگیری می‌کند.',
    educationalRelevance:
      'خطای رایج دانشجویان در تراش ونیر، هم‌سطح تراشیدن سطح لیبیال در یک صفحه به جای پیروی از سه شیب آناتومیک سرویکال، میانی و انسیزال است که یا به پالپ نزدیک می‌شود یا سرامیک نازک می‌گردد.',
    difficulty: 'advanced',
    estimatedDuration: '۱۰۰ دقیقه',
    modelRequirement: 'تایپودونت قدامی با دندان سانترال بالا (#11 یا #21) به همراه ایندکس سیلیکونی قبل از تراش (Pre-prep Putty Index)',
    toothSpecification: 'سانترال فک بالا (#11)',
    learningObjectives: [
      'ساخت ایندکس برش‌خورده سیلیکونی (Sagittal & Incisal Silicone Index) قبل از شروع تراش',
      'ایجاد شیارهای راهنمای عمق در دو سطح ۰٫۳-۰٫۴ م‌م سرویکال و ۰٫۵-۰٫۷ م‌م میانی-انسیزال',
      'تراش پیوسته در سه صفحه کانتور لیبیال همراه با ختم چمفر سبک (Light Chamfer) ۰٫۳ تا ۰٫۴ میلی‌متر',
      'امتداد کنترل‌شده دیستال و مزیال به سمت تماس پروگزیمال بدون بازکردن کانتاکت مگر در صورت نیاز آموزشی',
    ],
    prerequisites: ['fp-instruments-principles', 'fp-anterior-all-ceramic'],
    requiredInstruments: [
      'فرز چرخ عمق‌سنج (Depth Cutter 0.3 & 0.5 mm)، فرز توربینی Tapered Round-End Diamond (سبز و قرمز)',
      'توربین با کنترل دید مستقیم، پروب میلی‌متری، راهنمای رنگ VITA و تیغ برش ایندکس',
    ],
    requiredMaterials: ['پوتی سیلیکونی برای ایندکس قبل از تراش، مداد گرافیتی و دندان سانترال رزینی'],
    instrumentIds: ['inst-crown-prep-burs', 'inst-vita-shade-guide', 'inst-high-low-handpiece'],
    materialIds: ['mat-elastomer-pvs', 'mat-typodont-resin-teeth'],
    preparation: [
      'گرفتن ایندکس پوتی از دندان سالم قبل از تراش و برش آن در دو مقطع افقی میانی و عمودی مدیولبیا‌ل.',
      'ثبت سایز و عمق دقیق فرز الماسی روی دفترچه کار.',
    ],
    sections: [
      {
        id: 'fp-ven-sec-1',
        titleFa: 'سه صفحه تراش لیبیال و حفاظت از مینای سرویکال',
        titleEn: 'Three-Plane Facial Reduction & Cervical Enamel Preservation',
        content:
          'مینای دندان در یک‌سوم سرویکال بسیار نازک (حدود ۰٫۳ تا ۰٫۵ میلی‌متر) است؛ لذا تراش در آن منطقه نباید از ۰٫۳ تا ۰٫۴ میلی‌متر فراتر برود تا بستر تماماً مینایی برای باندینگ حفظ شود.',
        referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
      },
    ],
    steps: [
      {
        id: 'fp-ven-step-1',
        order: 1,
        titleFa: 'ساخت ایندکس سیلیکونی و تراش شیارهای راهنمای عمق لیبیال',
        titleEn: 'Silicone Index Fabrication & Depth Orientation Cuts',
        explanation:
          'پیش از هر برشی، ایندکس سیلیکونی را تهیه و برش بزنید؛ سپس با فرز چرخ‌دار عمق‌سنجی ۰٫۳ و ۰٫۵ میلی‌متر یا نوک فرز گرد مشخص، شیارهای افقی راهنما در یک‌سوم سرویکال و میانی-انسیزال بسازید و کف شیار را با مداد علامت بزنید.',
        substeps: [
          'ایجاد دو شیار راهنمای ۱ تا ۱٫۵ میلی‌متری در لبه انسیزال در صورت طراحی Incisal Overlap.',
          'پاک‌نشدن علامت مداد پیش از تراش نهایی عمق.',
        ],
        importantNotes: ['در صورت قراردادن مستقیم فرز بدون شیار عمق، عمق تراش در سرویکال ناخواسته از نیم میلی‌متر عبور می‌کند.'],
        qualityChecks: ['عمق شیارها در سرویکال حدود ۰٫۳ تا ۰٫۴ م‌م و در میانی ۰٫۵ م‌م و بدون پله عمیق است.'],
        imageIds: ['img-p4-fp-depth-orientation-grooves', 'img-p4-fp-veneer-light-chamfer-margin'],
        referenceIds: ['ref-shillingburg-4e'],
      },
      {
        id: 'fp-ven-step-2',
        order: 2,
        titleFa: 'تراش سه صفحه لیبیال، امتداد پروگزیمال (Dog-leg) و خط پایان چمفر سبک',
        titleEn: 'Three-Plane Reduction, Proximal Extension & Light Chamfer Finish Line',
        explanation:
          'با فرز الماسی سرگرد مخروطی با زاویه متناسب با هر صفحه (سرویکال، میانی، انسیزال)، بافت بین شیارهای علامت‌خورده را هم‌سطح کنید و فینیش لاین چمفر سبک (۰٫۳–۰٫۴ م‌م) را هم‌سطح یا کمی بالاتر از لبه لثه‌ای مدل رسم کنید.',
        substeps: [
          'امتداد خط پایان به زیر لبه دید در امبراژور مزیال و دیستال (Elbow/Dog-leg Extension) بدون برش کانتاکت پروگزیمال.',
          'ایجاد پخ انسیزال (Butt Joint) یا خم لینگوال گرد بر اساس الگو.',
        ],
        importantNotes: ['تمام زوایای بین سطوح لیبیال و انسیزال باید نرم و گرد (Rounded Line Angles) باشند تا تمرکز تنش در سرامیک ایجاد نشود.'],
        qualityChecks: ['ایندکس سیلیکونی فضای یکنواخت ۰٫۴-۰٫۶ م‌م لیبیال و ۱ م‌م انسیزال را نشان می‌دهد.'],
        imageIds: ['img-p4-fp-veneer-light-chamfer-margin', 'img-fp-veneer-vs-crown-svg'],
        referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
      },
      {
        id: 'fp-ven-step-3',
        order: 3,
        titleFa: 'پرداخت نهایی سطح تراش با فرز دانه قرمز و ارزیابی ایندکس',
        titleEn: 'Fine Finishing & Silicone Index Verification',
        explanation:
          'با فرز الماسی نوار قرمز تمام خطوط و لبه‌های تیز را صاف و خط چمفر سرویکال را پیوسته و بدون لب‌پریدگی پرداخت کنید و در نهایت با قراردادن ایندکس پوتی روی فک ضخامت کاهش‌یافته را در هر سه ناحیه با پروب اندازه بگیرید.',
        substeps: [
          'کنترل نبود آندرکات از نمای اینسیزالی (Path of Insertion از سمت لیبیال-انسیزال).',
          'ثبت شید پایه دندان با راهنمای VITA پیش از ارسال به لابراتوار.',
        ],
        importantNotes: ['لبه تیز انسیزال یا گوشه‌های زاویه‌دار باعث شکستگی ونیر پرسلنی هنگام چسباندن می‌شوند.'],
        qualityChecks: ['سطح تراش صاف، فینیش لاین پیوسته و مقادیر اندازه‌گیری با ایندکس منطبق است.'],
        imageIds: ['img-p4-fp-veneer-light-chamfer-margin'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
    ],
    clinicalLabNotes: ['برنامه شستشو و درمان سطح داخلی ونیر پرسلنی (اسیدهیدروفلوریک و سایلن) بر اساس نوع سرامیک و دستور کارخانه تنظیم می‌شود.'],
    checkpoints: [
      {
        id: 'fp-ven-cp-1',
        title: 'کنترل ضخامت تراش با ایندکس سیلیکونی در ۳ سطح و تداوم چمفر',
        description: 'سنجش ایندکس در سرویکال، میانی و انسیزال در محدوده مجاز بوده و تماس پروگزیمال سالم است.',
        relatedStepIds: ['fp-ven-step-1', 'fp-ven-step-2', 'fp-ven-step-3'],
        referenceIds: ['ref-shillingburg-4e'],
      },
    ],
    commonMistakes: [
      {
        id: 'fp-ven-mk-1',
        title: 'تراش عمیق و تک‌صفحه‌ای و صاف‌کردن بیش از حد سطح لیبیال',
        cause: 'گرفتن فرز به صورت عمودی ثابت بدون پیروی از قوس آناتومیک تاج.',
        whyItMatters: 'باعث برش بیش از حد در میانه و نزدیک‌شدن به پالپ و یا باقی‌ماندن تراش ناکافی در ناحیه سرویکال می‌شود.',
        prevention: 'تراش را به سه زاویه متوالی تقسیم کرده و از شیارهای راهنما و ایندکس پوتی پیروی کنید.',
        relatedStepIds: ['fp-ven-step-2'],
        referenceIds: ['ref-shillingburg-4e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'fp-ven-ev-1',
        title: 'حفظ ساختار دندان، چمفر سبک پیوسته و صافی سطح ونیر',
        acceptanceThreshold: 'کاهش ۰٫۳-۰٫۷ م‌م طبق ایندکس، نبود آندرکات، زوایای گرد و چمفر یکنواخت.',
        rejectionCriteria: 'برش عرضی کانتاکت پروگزیمال ناخواسته، تراش بالای ۱ میلی‌متر در سرویکال یا لبه تیز انسیزال.',
        referenceIds: ['ref-shillingburg-4e'],
      },
    ],
    deliverables: [
      {
        id: 'fp-ven-del-1',
        title: 'دندان سانترال تراش‌خورده ونیر همراه با ایندکس سیلیکونی برش‌خورده',
        description: 'تحویل تایپودونت و دو نیمه ایندکس سیلیکونی برای بررسی عمق تراش.',
        requiredCount: 1,
        criteria: ['یکنواختی چمفر سبک', 'صحت ضخامت داخل ایندکس', 'گردبودن زوایای انسیزال'],
        isMandatory: true,
        relatedStepIds: ['fp-ven-step-1', 'fp-ven-step-2', 'fp-ven-step-3'],
      },
    ],
    keywords: ['ونیر سرامیکی', 'Laminate Veneer', 'ایندکس سیلیکونی', 'چمفر سبک', 'شیار عمق'],
    images: ['img-cand-028-veneer-depth-cuts', 'img-p4-fp-veneer-light-chamfer-margin', 'img-p4-fp-depth-orientation-grooves', 'img-fp-veneer-vs-crown-svg'],
    referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
    relatedTaskIds: ['fp-anterior-all-ceramic', 'fp-instruments-principles', 'fp-impressions-retraction-cord'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'fp-partial-coverage-onlay',
    slug: 'fixed-prosthodontics-ceramic-onlay-partial-coverage-prep',
    categoryId: 'cat-fixed-prosthodontics',
    titleFa: 'تراش رستوریشن پوشش نسبی خلفی (Ceramic Onlay): کاهش کاسپ، ایستموس و باکس بدون آندرکات',
    titleEn: 'Posterior Ceramic Onlay Preparation: Cusp Reduction, Isthmus & Divergent Box Design',
    shortDescription:
      'آماده‌سازی دندان خلفی برای آنلی سرامیکی با حفظ حداکثری ساختار سالم دندان؛ طراحی دیواره باکس با واگرایی ۶ تا ۱۰ درجه، ضخامت ۱٫۵ تا ۲ میلی‌متری کاسپ‌های عملکردی و لبه‌های شولدر/بات‌جوینت گرد.',
    fullIntroduction:
      'آنلی سرامیکی پیوند ایده‌آل میان تراش محافظه‌کارانه ترمیمی و استحکام روکش کامل پروتز ثابت است. برخلاف آمالگام که نیازمند دیواره‌های همگرا برای گیر مکانیکی بود، آنلی نیازمند مسیر خروج بدون آندرکات (واگرایی خفیف دیواره‌ها)، حداقل ضخامت سرامیک و زوایای داخلی کاملاً گرد است.',
    educationalRelevance:
      'دانشجویان هنگام تبدیل تراش کلاس II به آنلی سرامیکی، اغلب فراموش می‌کنند دیواره‌های باکس را واگرا کنند یا روی کاسپ‌های باقی‌مانده بیش از ۲ میلی‌متر از ارتفاع دندان را از دست می‌دهند.',
    difficulty: 'advanced',
    estimatedDuration: '۱۰۵ دقیقه',
    modelRequirement: 'دندان مولر اول پایین تایپودونت (#36 یا #46) و ایندکس سیلیکونی قبل از تراش',
    toothSpecification: 'مولر اول پایین (#46) — آنلی سرامیکی پوشاننده کاسپ‌های عملکردی یا کامل (Overlay)',
    learningObjectives: [
      'کاهش آناتومیک کاسپ‌ها با حفظ ساختار پایه تاج (۱٫۵ م‌م کاسپ غیرعملکردی و ۱٫۵–۲ م‌م کاسپ عملکردی)',
      'ایجاد باکس پروگزیمال و ایستموس اکلوزال با واگرایی ۶ تا ۱۰ درجه برای مسیر خروج بدون مانع',
      'تبدیل تمام زاویه‌های داخلی تیز به خطوط گرد (Rounded Internal Line Angles) برای جلوگیری از شکست سرامیک',
      'طراحی خط پایان بات‌جوینت (Butt Joint) ۹۰ درجه یا شولدر گرد روی کاسپ‌های پوشیده‌شده بدون پخ نازک (Feather-edge)',
    ],
    prerequisites: ['fp-instruments-principles', 'op-class-ii-proximal-box'],
    requiredInstruments: [
      'فرز الماسی استوانه‌ای-مخروطی سرگرد دانه متوسط و نرم، فرز فوتبال اکلوزالی، ایندکس سیلیکونی و پروب میلی‌متری',
    ],
    requiredMaterials: ['دندان مولر رزینی تایپودونت، پوتی سیلیکونی برای چک کاهش کاسپ'],
    instrumentIds: ['inst-crown-prep-burs', 'inst-high-low-handpiece', 'inst-dental-mirror'],
    materialIds: ['mat-elastomer-pvs', 'mat-typodont-resin-teeth'],
    preparation: [
      'ساخت ایندکس پوتی با برش باکولینگوال روی کاسپ‌های مزیال و دیستال.',
      'علامت‌گذاری کاسپ‌های عملکردی با مداد پیش از کاهش ارتفاع.',
    ],
    sections: [
      {
        id: 'fp-onlay-sec-1',
        titleFa: 'مقایسه هندسه تراش آنلی سرامیکی و آمالگام/طلا',
        titleEn: 'Ceramic Onlay vs Metal/Amalgam Design',
        content:
          'در آنلی طلا می‌توان پخ‌های ظریف (Bevel) در مارجین داد؛ اما در سرامیک‌های شیشه‌ای یا لیتیوم دی‌سیلیکات هر لبه نازک‌تر از ۱ میلی‌متر زیر فشار اکلوزال می‌شکند. بنابراین تمام مارجین‌های کووسرفیس باکس و کاهش کاسپ در آنلی سرامیکی باید زوایای حدود ۹۰ درجه شفاف با شولدر یا بات‌جوینت گرد و ضخامت حداقل ۱٫۵ میلی‌متر داشته باشند.',
        referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
      },
    ],
    steps: [
      {
        id: 'fp-onlay-step-1',
        order: 1,
        titleFa: 'طراحی حفره مرکزی و باکس پروگزیمال با واگرایی ۶ تا ۱۰ درجه',
        titleEn: 'Divergent Internal Cavity & Box Preparation',
        explanation:
          'با فرز الماسی مخروطی سرگرد (با زاویه ذاتی واگرایی)، کف پالپال را به عمق ۱٫۵ م‌م و عرض ایستموس حداقل ۲ میلی‌متر تراش داده و باکس پروگزیمال را با دیواره‌های واگرا به سمت اکلوزال باز کنید تا از دید اکلوزال کل کف جینجیوال و دیواره‌ها یک‌جا دیده شوند.',
        substeps: [
          'بررسی حذف تمامی آندرکات‌ها با تک‌چشم از بالای سطح اکلوزال.',
          'گرد کردن کامل زاویه خطی اکزیوپالپال.',
        ],
        importantNotes: ['اگر از فرز #245 استفاده کنید آندرکات غیرقابل اسکن/قالب‌گیری ایجاد می‌کنید؛ فقط از فرز مخروطی واگرا برای آنلی استفاده کنید.'],
        qualityChecks: ['تمام دیواره‌های داخلی واگرا، بدون آندرکات و کف باکس حداقل ۱ میلی‌متر عرض دارد.'],
        imageIds: ['img-p4-fp-partial-coverage-onlay'],
        referenceIds: ['ref-shillingburg-4e'],
      },
      {
        id: 'fp-onlay-step-2',
        order: 2,
        titleFa: 'شیارهای راهنما و کاهش آناتومیک کاسپ‌ها با چک ایندکس',
        titleEn: 'Anatomical Cusp Reduction & Index Verification',
        explanation:
          'روی شیب کاسپ‌های مورد پوشش، شیارهای راهنمای ۱٫۵ تا ۲ میلی‌متری زده و با پیروی از شیب طبیعی کاسپ‌ها تراش را انجام دهید و یک شولدر یا بات‌جوینت گرد در بیرون کاسپ عملکردی ایجاد کنید.',
        substeps: [
          'سنجش فاصله اکلوزالی در ایندکس پوتی در گودی مرکزی و نوک کاسپ‌ها.',
          'ایجاد لبه واضح ۱ م‌م شولدر گرد روی دیواره بیرونی کاسپ‌های عملکردی (Shoulder/Chamfer for Cusp Hooding).',
        ],
        importantNotes: ['تخت‌کردن مسطح سطح اکلوزال به جای کاهش آناتومیک باعث حذف بیش از حد عاج مرکزی یا نازکی سرامیک روی راس کاسپ‌ها می‌شود.'],
        qualityChecks: ['فضای اکلوزال ۱٫۵–۲ میلی‌متر در سراسر مسیر با ایندکس تایید شد.'],
        imageIds: ['img-p4-fp-partial-coverage-onlay', 'img-p4-fp-depth-orientation-grooves'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
      {
        id: 'fp-onlay-step-3',
        order: 3,
        titleFa: 'گردسازی تمام زوایای تیز و پرداخت مارجین‌ها بدون پخ نازک',
        titleEn: 'Line Angle Rounding & Margin Finishing',
        explanation:
          'با فرز دانه نرم (قرمز)، تمام زاویه‌های انتقال بین باکس، ایستموس و شولدر کاسپ را گرد کنید و از نبود هرگونه پخ نازک (Feather-edge) یا مینای معلق اطمینان یابید.',
        substeps: [
          'بازبینی پیوستگی کل حاشیه محیطی با آینه.',
          'بررسی فضای آزاد پروگزیمال بین دندان مجاور و کف باکس.',
        ],
        importantNotes: ['در لبه‌های کووسرفیس از پخ زدن لبه‌های باکس پرهیز کنید تا لبه سرامیک نازک نشود.'],
        qualityChecks: ['تراش صاف، تمام زوایا گرد، باکس بدون آندرکات و فضا کافی است.'],
        imageIds: ['img-p4-fp-partial-coverage-onlay'],
        referenceIds: ['ref-shillingburg-4e'],
      },
    ],
    clinicalLabNotes: ['آنلی سرامیکی نمونه برجسته دندانپزشکی چسبنده است که بقای ساختار باقیمانده ریشه را در مقایسه با روکش کامل بسیار افزایش می‌دهد.'],
    checkpoints: [
      {
        id: 'fp-onlay-cp-1',
        title: 'نبود کامل آندرکات در باکس و تایید کاهش ۱٫۵-۲ م‌م در ایندکس',
        description: 'باکس واگرا، مارجین بات‌جوینت/شولدر شفاف و کاهش آناتومیک در ایندکس کامل است.',
        relatedStepIds: ['fp-onlay-step-1', 'fp-onlay-step-2', 'fp-onlay-step-3'],
        referenceIds: ['ref-shillingburg-4e'],
      },
    ],
    commonMistakes: [
      {
        id: 'fp-onlay-mk-1',
        title: 'تراش باکس با همگرایی اکلوزال یا گذاشتن زوایای تیز داخلی',
        cause: 'عادت‌داشتن به تراش کلاس II آمالگام.',
        whyItMatters: 'باعث شکستن یا گیرکردن نمونه آنلی حین آزمایش نشستن و ایجاد تمرکز تنش در پرسلن می‌شود.',
        prevention: 'همواره از فرز مخروطی سرگرد استفاده کنید و تمام گوشه‌ها را با ایندکس و آینه بررسی نمایید.',
        relatedStepIds: ['fp-onlay-step-1', 'fp-onlay-step-3'],
        referenceIds: ['ref-shillingburg-4e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'fp-onlay-ev-1',
        title: 'ارزیابی واگرایی دیواره‌ها، مارجین‌ها و فضای اکلوزالی آنلی',
        acceptanceThreshold: 'واگرایی ۶-۱۰ درجه، کاهش ۱٫۵-۲ م‌م، مارجین ۹۰ درجه تمیز و زوایای گرد.',
        rejectionCriteria: 'وجود آندرکات در باکس، شکستگی در ریدج یا کاهش مسطح غیرآناتومیک.',
        referenceIds: ['ref-shillingburg-4e'],
      },
    ],
    deliverables: [
      {
        id: 'fp-onlay-del-1',
        title: 'تراش کامل آنلی سرامیکی مولر با ایندکس پوتی بررسی‌شده',
        description: 'تحویل دندان تراش‌خورده و ایندکس سیلیکونی برای کنترل فضای سرامیک.',
        requiredCount: 1,
        criteria: ['نبود آندرکات', 'ضخامت مناسب اکلوزال', 'گردی زوایای انتقال'],
        isMandatory: true,
        relatedStepIds: ['fp-onlay-step-1', 'fp-onlay-step-2', 'fp-onlay-step-3'],
      },
    ],
    keywords: ['آنلی سرامیکی', 'Ceramic Onlay', 'پوشش نسبی', 'کاهش کاسپ', 'Butt Joint', 'واگرایی'],
    images: ['img-cand-029-ceramic-onlay', 'img-p4-fp-partial-coverage-onlay', 'img-p4-fp-depth-orientation-grooves'],
    referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
    relatedTaskIds: ['fp-instruments-principles', 'fp-posterior-pfm-crown', 'fp-impressions-retraction-cord'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'fp-zirconia-crown-margin',
    slug: 'fixed-prosthodontics-monolithic-zirconia-crown-prep',
    categoryId: 'cat-fixed-prosthodontics',
    titleFa: 'تراش روکش زیرکونیای مونولیتیک خلفی: فینیش لاین چمفر محافظه‌کارانه، همگرایی و زوایای قابل اسکن',
    titleEn: 'Monolithic Zirconia Posterior Crown Prep: Conservative Chamfer, Convergence & CAD/CAM Geometry',
    shortDescription:
      'آماده‌سازی دندان مولر با کاهش محافظه‌کارانه‌تر اکلوزال (۱ تا ۱٫۵ میلی‌متر) و محوری (۰٫۸ تا ۱ میلی‌متر) متناسب با زیرکونیا، فینیش لاین چمفر منظم و زوایای کاملاً گرد برای فرزکاری CAD/CAM بدون خطای Overshoot.',
    fullIntroduction:
      'با گسترش روکش‌های تمام‌سرامیک زیرکونیای مونولیتیک، دیگر نیاز به تراش سنگین ۲ میلی‌متری همانند PFM در همه سطوح نیست؛ اما چون رستوریشن توسط فرزهای استوانه‌ای CAD/CAM ساخته می‌شود، وجود لبه‌های تیز، شیارهای J-Shaped یا زوایای تند باعث خطای اسکن و تراش بیش‌ازحد دیواره داخلی روکش (Drill Compensation Error) می‌گردد.',
    educationalRelevance:
      'تلفیق اصول تراش محافظه‌کارانه با الزامات طراحی دیجیتال (چمفر تمیز، همگرایی کل ۱۰ تا ۱۲ درجه، نبود لبه‌های J-Shape و گوشه‌های گرد) مهارت کلیدی دندانپزشکی مدرن است.',
    difficulty: 'intermediate',
    estimatedDuration: '۹۵ دقیقه',
    modelRequirement: 'تایپودونت خلفی با مولر اول بالا یا پایین (#16 یا #46) و ایندکس پوتی',
    toothSpecification: 'مولر اول بالا (#16) — آماده‌سازی برای زیرکونیای مونولیتیک',
    learningObjectives: [
      'کاهش اکلوزال ۱ تا ۱٫۵ میلی‌متری در شیب کاسپ‌ها و گودی مرکزی با حفظ شکل دو-صفحه‌ای اکلوزال',
      'ایجاد همگرایی محوری مجموع ۱۰ تا ۱۲ درجه بدون ایجاد شیار یا آندرکات در دیواره',
      'طراحی خط پایان چمفر پیوسته (۰٫۵ تا ۰٫۸ م‌م) با زاویه ۹۰ تا ۱۲۰ درجه بدون لبه J-Shape (لبه باله‌دار)',
      'حذف تمام خطوط تیز نقطه‌ای و اکلوزو-اکزیال به منظور جلوگیری از تمرکز تنش و خطای تراش CAD/CAM',
    ],
    prerequisites: ['fp-instruments-principles', 'fp-posterior-pfm-crown'],
    requiredInstruments: ['فرز چمفر سرگرد مخروطی، فرز فوتبال اکلوزالی، فرز پرداخت قرمز، پروب میلی‌متری و آینه'],
    requiredMaterials: ['دندان مولر رزینی، ایندکس سیلیکونی و مداد علامت‌گذاری'],
    instrumentIds: ['inst-crown-prep-burs', 'inst-high-low-handpiece', 'inst-dental-mirror'],
    materialIds: ['mat-elastomer-pvs', 'mat-typodont-resin-teeth'],
    preparation: [
      'تهیه ایندکس پوتی برش‌خورده باکو-لینگوال و مزیو-دیستال.',
      'اندازه‌گیری قطر سر فرز چمفر جهت کنترل عرض خط پایان (نصف قطر سر فرز).',
    ],
    sections: [
      {
        id: 'fp-zirc-sec-1',
        titleFa: 'چرا خط پایان بدون J-Shape در زیرکونیا حیاتی است؟',
        titleEn: 'Avoiding J-Shaped Margins for CAD/CAM Milling',
        content:
          'اگر بیشتر از نصف قطر فرز داخل دندان فرو رود، لبه بیرونی مینا یک لبه باله‌دار شکننده و گودی (J-Shape / Lipped Margin) می‌سازد که اسکنر نمی‌تواند قعر آن را ببیند و مته فرز CAD/CAM آن را ناهنجار می‌تراشد. زاویه چمفر باید باز، بدون لبه معلق و با قطر ثابت نصف سر فرز باشد.',
        referenceIds: ['ref-rosenstiel-6e', 'ref-shillingburg-4e'],
      },
    ],
    steps: [
      {
        id: 'fp-zirc-step-1',
        order: 1,
        titleFa: 'بازکردن کانتاکت پروگزیمال و کاهش آناتومیک اکلوزال ۱ تا ۱٫۵ میلی‌متری',
        titleEn: 'Proximal Clearance & Anatomical Occlusal Reduction (1.0–1.5 mm)',
        explanation:
          'ابتدا با فرز سوزنی الماسی بدون آسیب به دندان مجاور کانتاکت مزیال و دیستال را باز کنید؛ سپس شیارهای ۱٫۲ م‌م در شیب کاسپ‌ها زده و کاهش دو-صفحه‌ای اکلوزال و Bevel کاسپ عملکردی را اجرا نمایید.',
        substeps: [
          'حفظ پروفیل آناتومیک کاسپ‌ها (عدم تراش مسطح) برای حفظ ارتفاع دیواره محوری و گیر.',
          'تایید کاهش فضا با ایندکس سیلیکونی در اکلوژن مرکزی و حرکات جانبی.',
        ],
        importantNotes: ['در دندان‌های کوتاه، حفظ ارتفاع کافی دیواره محوری (≥ ۴ میلی‌متر) برای گیر و مقاومت (Resistance Form) حیاتی است.'],
        qualityChecks: ['فضای ۱ تا ۱٫۵ م‌م اکلوزالی فراهم و دندان مجاور کاملاً دست‌نخورده است.'],
        imageIds: ['img-p4-fp-depth-orientation-grooves', 'img-fp-prep-comparison-svg'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
      {
        id: 'fp-zirc-step-2',
        order: 2,
        titleFa: 'تراش محوری دو-صفحه‌ای و ترسیم چمفر منظم ۰٫۵-۰٫۸ میلی‌متری در ۳۶۰ درجه',
        titleEn: 'Axial Reduction & Continuous 360° Chamfer Margin',
        explanation:
          'با نگه‌داشتن نصف قطر فرز سرگرد مخروطی در محیط دندان، چمفر ۰٫۵ تا ۰٫۸ میلی‌متری پیوسته در کل ۳۶۰ درجه بتراشید؛ از نگه‌داشتن عمودی کامل فرز در یک‌سوم اکلوزالی دیواره باکال بپرهیزید تا پیرو کانتور تاج باشد.',
        substeps: [
          'کنترل شیب همگرایی حدود ۶ درجه در هر دیواره (۱۰ تا ۱۲ درجه مجموع).',
          'چک‌کردن عدم وجود لبه باله‌دار J-Shape در سرتاسر مارجین.',
        ],
        importantNotes: ['در تراش زیرکونیا از شولدر پله‌دار ۹۰ درجه تیز اجتناب کنید چون تمرکز تنش در مارجین ایجاد کرده و چمفر ملایم خوانایی بهتر دارد.'],
        qualityChecks: ['چمفر پیوسته، بدون پله و خط خروج بدون آندرکات از بالا قابل دید است.'],
        imageIds: ['img-fp-finish-lines-svg', 'img-p4-fp-zirconia-bridge-connector'],
        referenceIds: ['ref-rosenstiel-6e', 'ref-shillingburg-4e'],
      },
      {
        id: 'fp-zirc-step-3',
        order: 3,
        titleFa: 'گرد کردن لبه اکلو-اکزیال و پرداخت نهایی سطح برای اسکن/قالب',
        titleEn: 'Line Angle Rounding & Digital-Ready Surface Finishing',
        explanation:
          'تمام زوایای اکلوزو-اکزیال را گرد و سطح تراش را با فرز قرمز پرداخت کنید؛ ضخامت دیواره‌ها و شفافیت مارجین را در نور مستقیم و آینه بازبینی نمایید.',
        substeps: [
          'بررسی هم‌سطح بودن ارتفاع فینیش لاین در نواحی بین‌دندانی.',
          'مقایسه چشمی مسیر نشستن روکش (Path of Insertion).',
        ],
        importantNotes: ['هر نوک تیز اکلوزو-اکزیال در مدل‌های پرینت و فرز CAD/CAM باعث بیش‌تراشی داخلی و شلی روکش می‌شود.'],
        qualityChecks: ['سطح صاف، چمفر باز و گرد، همگرایی متقارن و زوایای گرد کامل است.'],
        imageIds: ['img-fp-path-taper-svg', 'img-p4-fp-zirconia-bridge-connector'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
    ],
    clinicalLabNotes: ['پروتکل آماده‌سازی سطح داخلی روکش زیرکونیا (سندبلاست اکسید آلومینیوم و پرایمر MDP) تابع دستورالعمل لابراتوار و سازنده است.'],
    checkpoints: [
      {
        id: 'fp-zirc-cp-1',
        title: 'شفافیت ۳۶۰ درجه فینیش لاین چمفر و نبود لبه J-Shape',
        description: 'تمام محیط چمفر ۰٫۵-۰٫۸ م‌م بدون آندرکات، لبه معلق یا زاویه تیز داخلی است.',
        relatedStepIds: ['fp-zirc-step-1', 'fp-zirc-step-2', 'fp-zirc-step-3'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
    ],
    commonMistakes: [
      {
        id: 'fp-zirc-mk-1',
        title: 'فرورفتن بیش از حد سر فرز و ایجاد لبه J-Shaped در لثه',
        cause: 'تمایل به عمق زیاد در حاشیه چمفر با کل قطر فرز.',
        whyItMatters: 'باعث شکستن لب مینایی، خطای قالب/اسکن و نشت مارجینال می‌شود.',
        prevention: 'همیشه فقط نصف قطر سر فرز مخروطی را در تماس با لبه قرار دهید.',
        relatedStepIds: ['fp-zirc-step-2'],
        referenceIds: ['ref-shillingburg-4e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'fp-zirc-ev-1',
        title: 'دقت همگرایی، چمفر بدون لبه معلق و گردی زوایا',
        acceptanceThreshold: 'همگرایی ۱۰-۱۲ درجه، چمفر پیوسته ۰٫۵-۰٫۸ م‌م و زوایای کاملاً گرد برای CAD/CAM.',
        rejectionCriteria: 'برش دندان مجاور، آندرکات محوری، یا مارجین شولدر تیز و J-Shaped.',
        referenceIds: ['ref-rosenstiel-6e'],
      },
    ],
    deliverables: [
      {
        id: 'fp-zirc-del-1',
        title: 'مولر اول تراش‌خورده زیرکونیا همراه با تایید ایندکس اکلوزال',
        description: 'تحویل تایپودونت به همراه ایندکس برش‌خورده جهت تایید همگرایی و مارجین.',
        requiredCount: 1,
        criteria: ['چمفر پیوسته و بدون J-Shape', 'همگرایی مناسب', 'گردی تمام خطوط'],
        isMandatory: true,
        relatedStepIds: ['fp-zirc-step-1', 'fp-zirc-step-2', 'fp-zirc-step-3'],
      },
    ],
    keywords: ['زیرکونیا', 'Zirconia', 'چمفر', 'J-Shape', 'CAD/CAM', 'همگرایی'],
    images: ['img-b7-030-zirconia-posterior-prep', 'img-p4-fp-zirconia-bridge-connector', 'img-fp-finish-lines-svg', 'img-fp-path-taper-svg'],
    referenceIds: ['ref-rosenstiel-6e', 'ref-shillingburg-4e'],
    relatedTaskIds: ['fp-posterior-pfm-crown', 'fp-partial-coverage-onlay', 'fp-impressions-retraction-cord'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'fp-impressions-retraction-cord',
    slug: 'fixed-prosthodontics-retraction-cord-and-pvs-two-step-impression',
    categoryId: 'cat-fixed-prosthodontics',
    titleFa: 'نخ‌گذاری کنارزننده لثه و قالب‌گیری دومرحله‌ای با سیلیکون افزایشی (Putty-Wash)',
    titleEn: 'Gingival Retraction Cord Placement & Two-Step PVS Putty-Wash Impression',
    shortDescription:
      'کنارزدن ملایم بافت لثه مصنوعی با نخ رترکشن بدون آسیب به اتصال لثه، و اجرای استاندارد قالب‌گیری دو مرحله‌ای با پوتی و لایت‌بادی PVS جهت ثبت دقیق فینیش لاین و ناحیه ۳۶۰ درجه ساب‌جینجیوال.',
    fullIntroduction:
      'زیباترین تراش پروتز ثابت اگر فینیش لاین آن در قالب با وضوح ۱۰۰٪ ثبت نشود یا در اثر حباب و کشیدگی مخدوش گردد، روکش نهایی فاقد تطابق لبه‌ای خواهد بود. شناخت زمان‌بندی دقیق واکنش سیلیکون افزایشی و تکنیک نخ‌گذاری، پل ارتباطی آزمایشگاه و کلینیک است.',
    educationalRelevance:
      'دانشجویان معمولاً هنگام نخ‌گذاری با ابزار تیز لثه را پاره می‌کنند یا دستکش لاتکس را حین ورزدادن پوتی PVS فراموش کرده و باعث مهار پلیمریزاسیون (گوگرد لاتکس) می‌شوند.',
    difficulty: 'intermediate',
    estimatedDuration: '۹۰ دقیقه',
    modelRequirement: 'تایپودونت دارای لثه سیلیکونی نرم و دندان تراش‌خورده با مارجین مشخص همراه با تری استوک فلزی سوراخ‌دار',
    toothSpecification: 'دندان تراش‌خورده روکش قدامی یا خلفی در تایپودونت',
    learningObjectives: [
      'بریدن، اندازه‌گیری و جاگذاری نرم نخ رترکشن در شیار لثه‌ای با ابزار غیربرنده (Cord Packer) بدون تروما',
      'پرهیز از دستکش لاتکس حین کار با پوتی PVS (استفاده از دستکش وینیل یا نیتریل) برای جلوگیری از مهار ست‌شدن',
      'ایجاد فضای کافی داخل پوتی اولیه (Spacer / Relief) برای لایه یکنواخت لایت‌بادی',
      'تزریق پیوسته لایت‌بادی با سرمیکس‌کن داخل شیار لثه‌ای بدون حبس هوا و ارزیابی دقیق قالب نهایی',
    ],
    prerequisites: ['fp-anterior-all-ceramic', 'fp-posterior-pfm-crown'],
    requiredInstruments: ['پکر نخ لثه (Cord Packer) کنده‌سر/غیربرنده، پنس ظریف، قیچی کوچک، تری استوک مناسب و گان تزریق PVS'],
    requiredMaterials: ['نخ رترکشن بافته‌شده سایز #00 و #0، سیلیکون افزایشی PVS پوتی و لایت‌بادی، دستکش نیتریل/وینیل و چسب تری'],
    instrumentIds: ['inst-retraction-cord-packer', 'inst-cotton-pliers', 'inst-dental-mirror'],
    materialIds: ['mat-retraction-cord', 'mat-elastomer-pvs', 'mat-polyether-impression'],
    preparation: [
      'چک‌کردن اندازه تری روی مدل و اعمال لایه نازک چسب تری (Tray Adhesive) ۱۵ دقیقه پیش از قالب‌گیری.',
      'تعویض دستکش لاتکس با نیتریل پیش از تماس با پوتی سیلیکون افزایشی.',
    ],
    sections: [
      {
        id: 'fp-imp-sec-1',
        titleFa: 'منطق تکنیک پوتی-واش دارای فضاگذاری (Spaced Putty-Wash)',
        titleEn: 'Spaced Two-Step Putty-Wash Impression Concept',
        content:
          'گرفتن قالب اولیه پوتی با یک لایه نایلون فاصله‌انداز روی دندان‌ها یا تراشیدن دقیق فضا داخل پوتی پس از ست‌شدن، موجب می‌شود در مرحله دوم فشار هیدرولیک متوازن لایه نازک ۱ تا ۲ میلی‌متری لایت‌بادی را به عمق شیار لثه‌ای هدایت کند بدون آن‌که پوتی لثه را فشار دهد و برگشت الاستیک ایجاد کند.',
        referenceIds: ['ref-rosenstiel-6e', 'ref-phillips-13e'],
      },
    ],
    steps: [
      {
        id: 'fp-imp-step-1',
        order: 1,
        titleFa: 'آماده‌سازی، حلقه‌گذاری و پک ملایم نخ رترکشن در شیار لثه',
        titleEn: 'Atraumatic Gingival Retraction Cord Placement',
        explanation:
          'قطعه نخ به اندازه دور دندان ببرید، حلقه را دور دندان بیندازید و با پکر از ناحیه بین‌دندانی مزیال (عمیق‌ترین شیار) شروع کرده و نوک ابزار را با زاویه ۴۵ درجه به سمت ریشه و نه به سمت دندان هدایت کنید تا نخ سر نخورد.',
        substeps: [
          'پرهیز از روی‌هم‌افتادن دو سر نخ مگر حدود ۱ میلی‌متر انتها؛ گذاشتن دم کوتاه برای خروج آسان.',
          'مشاهده نوار روشن لبه فینیش لاین در تمام ۳۶۰ درجه.',
        ],
        importantNotes: ['در شبیه‌سازی روی لثه نرم مدل، فشار عمودی بیش از حد لثه مصنوعی را پاره یا از پایه جدا می‌کند.'],
        qualityChecks: ['نخ کاملاً در شیار نشسته، هیچ حلقه‌ای بیرون نزده و تمام خط پایان قابل دید است.'],
        imageIds: ['img-p4-fp-cord-packing-putty-wash'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
      {
        id: 'fp-imp-step-2',
        order: 2,
        titleFa: 'گرفتن قالب اولیه پوتی همراه با ایجاد فضا و شیارهای خروج (Escape Vents)',
        titleEn: 'Primary Putty Impression & Spacer Relief',
        explanation:
          'با دستکش نیتریل، پیمانه پایه و کاتالیست پوتی را ۳۰ ثانیه یکنواخت ورز دهید، داخل تری قرار داده و یک لایه سلفون روی آن بگذارید و با فشار ثابت روی تایپودونت بگیرید؛ سپس سلفون را جدا کرده و فضای اضافی دندان‌ها و امبراژورها را برای خروج لایت‌بادی باز کنید.',
        substeps: [
          'سوراخ‌کردن یا ایجاد شیارهای تخلیه در ناحیه آندرکات‌های بین‌دندانی داخل پوتی.',
          'تمیز و خشک‌کردن پوتی پیش از تزریق لایت‌بادی.',
        ],
        importantNotes: ['نبود فضای کافی در پوتی منجر به ایجاد پله یا اعوجاج در لایه لایت‌بادی هنگام نشستن تری می‌شود.'],
        qualityChecks: ['پوتی کاملاً یک‌دست بدون رگه، فضای ۱–۲ م‌م در کل قوس و بدون نفوذ به آندرکات سفت ایجاد شده است.'],
        imageIds: ['img-p4-fp-cord-packing-putty-wash'],
        referenceIds: ['ref-rosenstiel-6e', 'ref-phillips-13e'],
      },
      {
        id: 'fp-imp-step-3',
        order: 3,
        titleFa: 'خارج کردن نخ، تزریق پیوسته لایت‌بادی در شیار و نشاندن قالب تا ست کامل',
        titleEn: 'Cord Removal, Sulcular Wash Syringing & Final Tray Seating',
        explanation:
          'نخ را به‌آرامی خارج کنید، سرمیکس‌کن لایت‌بادی را در کف شیار لثه و دور دندان تراش‌خورده قرار داده و پیوسته با سرمدفون‌شده داخل ماده تزریق کنید (هم‌زمان داخل پوتی نیز لایت‌بادی بریزید)؛ سپس تری را بدون لرزش در مسیر مشخص بنشانید تا زمان ست کارخانه کامل شود.',
        substeps: [
          'برون‌آوردن سرمیکس‌کن از داخل توده ماده برای پرهیز از حباب در سطح اکلوزال.',
          'ارزیابی ۳۶۰ درجه خط مارجین در قالب زیر نور مناسب.',
        ],
        importantNotes: ['بیرون‌کشیدن تری پیش از اتمام کامل زمان ست (Setting Time) موجب تغییر شکل دائم الاستومر و تنگ‌شدن دای خواهد شد.'],
        qualityChecks: ['در تمام ۳۶۰ درجه قالب، خط پایان تیز (Sharp Finish Line)، لبه فلش نازک لایت‌بادی بدون حباب یا کشیدگی و نبود سوراخ‌شدگی پوتی تا تری تایید است.'],
        imageIds: ['img-p4-fp-cord-packing-putty-wash'],
        referenceIds: ['ref-rosenstiel-6e', 'ref-phillips-13e'],
      },
    ],
    clinicalLabNotes: ['برچسب مشخصات روی دستکش و بروشور PVS را پیش از اختلاط جهت پیشگیری از مهار سولفور لاتکس کنترل کنید.'],
    checkpoints: [
      {
        id: 'fp-imp-cp-1',
        title: 'ثبت خط پایان ۳۶۰ درجه با لایت‌بادی عاری از حباب و Show-through پوتی',
        description: 'تمام مارجین بدون پارگی، کشیدگی و نمایان شدن پوتی یا تری داخل ناحیه تراش ثبت شده است.',
        relatedStepIds: ['fp-imp-step-1', 'fp-imp-step-2', 'fp-imp-step-3'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
    ],
    commonMistakes: [
      {
        id: 'fp-imp-mk-1',
        title: 'ورز دادن پوتی سیلیکون افزایشی با دستکش لاتکس یا نبود Relief در پوتی',
        cause: 'فراموش‌کردن اثر مهارکنندگی گوگرد روی کاتالیست پلاتینوم PVS یا تزریق روی پوتی سفت بدون فضا.',
        whyItMatters: 'سطح پوتی چسبنده باقی مانده یا فشار زیاد باعث اعوجاج لایه لایت‌بادی و لقی/تنگی روکش می‌شود.',
        prevention: 'همیشه از دستکش نیتریل و روش پوتی-واش فاصله‌دار (Spaced/Cutback) استفاده کنید.',
        relatedStepIds: ['fp-imp-step-2'],
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'fp-imp-ev-1',
        title: 'کیفیت ثبت مارجین، نبود حباب و پیوستگی لایه لایت‌بادی',
        acceptanceThreshold: 'وضوح ۱۰۰٪ خط پایان در ۳۶۰ درجه، نبود حباب و عدم تماس دندان تراش‌خورده با بدنه تری یا پوتی.',
        rejectionCriteria: 'پارگی لبه قالب در شیار، کشیدگی (Drag)، حباب روی مارجین یا نمایان شدن پوتی در کف تراش.',
        referenceIds: ['ref-rosenstiel-6e'],
      },
    ],
    deliverables: [
      {
        id: 'fp-imp-del-1',
        title: 'قالب دو مرحله‌ای PVS تاییدشده در تری استوک',
        description: 'تحویل قالب ضدعفونی‌شدۀ آماده ریختن کست گچی برای بازبینی استاد.',
        requiredCount: 1,
        criteria: ['ثبت کامل ۳۶۰ درجه مارجین', 'نداشتن حباب در ناحیه دندان تراش‌خورده', 'نبود پوتی نمایان‌شده'],
        isMandatory: true,
        relatedStepIds: ['fp-imp-step-1', 'fp-imp-step-2', 'fp-imp-step-3'],
      },
    ],
    keywords: ['نخ لثه', 'Retraction Cord', 'قالب PVS', 'Putty-Wash', 'لایت بادی', 'مهار لاتکس'],
    images: ['img-cand-031-pvs-putty-wash', 'img-p4-fp-cord-packing-putty-wash'],
    referenceIds: ['ref-rosenstiel-6e', 'ref-phillips-13e'],
    relatedTaskIds: ['fp-anterior-all-ceramic', 'fp-zirconia-crown-margin', 'mat-elastomer-waxes-acrylic'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'fp-provisional-direct-technique',
    slug: 'fixed-prosthodontics-direct-bis-acryl-provisional-crown',
    categoryId: 'cat-fixed-prosthodontics',
    titleFa: 'ساخت روکش موقت مستقیم با رزین بیس-آکریل و ماتریکس پوتی، تنظیم مارجین و سمان موقت',
    titleEn: 'Direct Bis-Acryl Provisional Crown Fabrication, Margin Trim & Non-Eugenol Cementation',
    shortDescription:
      'ساخت روکش موقت دقیق روی دندان تراش‌خورده به کمک ایندکس پوتی اولیه و کارتریج بیس-آکریل (یا آکریل)، فرم‌دهی امبراژورها و پروفیل خروجی، تطابق لبه با متد Bead و چسباندن با سمان موقت بدون اوژنول.',
    fullIntroduction:
      'روکش موقت تنها یک پوشش زیبا نیست؛ بلکه ضامن ثبات موقعیت دندان (جلوگیری از حرکت جانبی و اکستروژن)، سلامت لثه به دلیل پروفیل خروجی (Emergence Profile) درست و محافظ ساختار تراش‌خورده تا زمان تحویل پروتز نهایی است.',
    educationalRelevance:
      'شایع‌ترین مشکلات دانشجویان در ساخت روکش موقت شامل قفل‌شدن رزین داخل آندرکات دندان‌های مجاور، اورهنگ شدید لثه‌ای در ناحیه امبراژور و خط سیاه و فاصله لبه‌ای (Open Margin) است.',
    difficulty: 'intermediate',
    estimatedDuration: '۹۰ دقیقه',
    modelRequirement: 'تایپودونت دارای دندان تراش‌خورده روکش قدامی یا خلفی و ایندکس پوتی قبل از تراش',
    toothSpecification: 'سانترال بالا (#11) یا پرمولر اول بالا (#14) تراش‌خورده',
    learningObjectives: [
      'آماده‌سازی ماتریکس سیلیکونی و برش اضافات تا ناحیه ۱ تا ۲ میلی‌متر بالای خط لثه و ایزوله‌کردن دندان‌ها با وازلین',
      'تزریق رزین بیس-آکریل از داخل ماتریکس از ته حفره به بالا برای جلوگیری از حباب انسیزال/اکلوزال',
      'خارج‌کردن به موقع قالب در مرحله لاستیکی-خميري قبل از قفل‌شدن در آندرکات‌ها',
      'پالیش، تنظیم اکلوژن، تطابق ۳۶۰ درجه خط مارجین با مداد و چسباندن تمیز با سمان موقت بدون اوژنول',
    ],
    prerequisites: ['fp-anterior-all-ceramic', 'fp-posterior-pfm-crown'],
    requiredInstruments: ['گان بیس-آکریل و سرمیکس‌کن، آنگل با فرزهای آکریلی، دیسک پرداخت و برس پالیش، اسپاتول سمان'],
    requiredMaterials: ['رزین بیس-آکریل موقت، ایندکس سیلیکونی قبل از تراش، وازلین یا ژل جداکننده، سمان موقت بدون اوژنول و کاغذ آرتیکولیشن'],
    instrumentIds: ['inst-provisional-trimming', 'inst-high-low-handpiece', 'inst-explorer'],
    materialIds: ['mat-bis-acryl-provisional', 'mat-temp-cement-noneugenol', 'mat-elastomer-pvs'],
    preparation: [
      'برش لبه ایندکس پوتی به صورت موج‌دار تا با لبه تری به دندان برخورد نکند و جای‌گذاری راحت داشته باشد.',
      'آغشته‌کردن بسیار نازک دندان تراش‌خورده و دندان‌های مجاور با وازلین (به جز وقتی از بیس-آکریل بدون حلال خشک استفاده می‌شود طبق IFU).',
    ],
    sections: [
      {
        id: 'fp-prov-sec-1',
        titleFa: 'چرا سمان موقت بدون اوژنول (Non-Eugenol) ارجح است؟',
        titleEn: 'Non-Eugenol Temporary Cement Rationale',
        content:
          'اوژنول موجود در سمان‌های ZOE سنتی به داخل عاج نفوذ کرده و پلیمریزاسیون رادیکال آزاد سمان‌های رزینی و کامپوزیت‌های باندینگ بعدی را مختل می‌کند؛ لذا سمان‌های موقت فاقد اوژنول انتخاب استاندارد برای روکش‌های تمام‌سرامیک و باندینگ هستند.',
        referenceIds: ['ref-rosenstiel-6e', 'ref-shillingburg-4e'],
      },
    ],
    steps: [
      {
        id: 'fp-prov-step-1',
        order: 1,
        titleFa: 'تزریق بیس-آکریل داخل ماتریکس و نشاندن دقیق روی دندان تراش‌خورده',
        titleEn: 'Matrix Loading & Controlled Intraoral/Phantom Seating',
        explanation:
          'مقدار کمی از ابتدای سرمیکس‌کن را دور بریزید؛ سپس از عمیق‌ترین نقطه اکلوزال/انسیزال ماتریکس شروع به تزریق کنید در حالی که نوک داخل خمیر غوطه‌ور می‌ماند، و ماتریکس را با فشار مساوی روی قوس بنشانید.',
        substeps: [
          'چک‌کردن نشانه‌های کلیدنشینی روی دندان‌های مجاور برای جلوگیری از کج‌شدن روکش.',
          'تست سفتی نمونه اضافی بیرون از قالب برای تعیین زمان دقیق خارج‌کردن.',
        ],
        importantNotes: ['در مرحله بیس-آکریل، سطح رویی دارای لایه مهارشده اکسیژن (چسبنده) است؛ پس از خارج‌کردن با الکل یا پنبه مرطوب سطح را پاک کنید.'],
        qualityChecks: ['روکش موقت بدون حباب انسیزال یا پارگی دیواره از قالب خارج شده است.'],
        imageIds: ['img-p4-fp-provisional-crown-cap'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
      {
        id: 'fp-prov-step-2',
        order: 2,
        titleFa: 'خط‌کشی مارجین با مداد، حذف فلش و فرم‌دهی پروفیل خروجی',
        titleEn: 'Margin Pencil Marking & Emergence Profile Contouring',
        explanation:
          'با مداد نوک‌تیز دقیقاً خط مارجین تراش‌خورده داخل روکش موقت را مشخص کنید و اضافات بیرونی را با فرز آکریلی و دیسک تا نزدیکی خط مداد بتراشید، سپس امبراژورها را برای عبور جریان و سلامت لثه باز کنید.',
        substeps: [
          'پرهیز از کوتاه‌کردن روکش بالاتر از خط مداد (Under-contour / Open Margin).',
          'امتحان‌کردن نشست کامل روکش روی دندان و رفع نقاط گیر داخل دیواره‌ها.',
        ],
        importantNotes: ['مهم‌ترین دلیل التهاب لثه زیر روکش موقت، اضافه لبه (Overhang) و برآمدگی شکم‌دار در یک‌سوم سرویکال است.'],
        qualityChecks: ['با عبور سوند در تمام ۳۶۰ درجه، بین روکش و فینیش لاین دندان پله یا شکاف احساس نمی‌شود.'],
        imageIds: ['img-p4-fp-provisional-crown-cap'],
        referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
      },
      {
        id: 'fp-prov-step-3',
        order: 3,
        titleFa: 'تنظیم اکلوژن، پالیش و چسباندن تمیز با سمان موقت بدون اوژنول',
        titleEn: 'Occlusal Adjustment, Polishing & Non-Eugenol Cementation',
        explanation:
          'تماس‌های اکلوژن مرکزی و لاترال را با کاغذ آرتیکولیشن تنظیم و سطح روکش را با پومایس/لاستیک پالیش براق کنید؛ سمان موقت بدون اوژنول را مخلوط کرده و فقط در حاشیه داخلی مارجینال روکش بمالید (نه پرکردن کامل روکش)، بنشانید و اضافات سمان را پس از ست اولیه پاک کنید.',
        substeps: [
          'عبوردادن نخ دندان گره‌خورده از امبراژور مزیال و دیستال برای پاکسازی کامل سمان اضافی.',
          'بررسی تمیزی سرتاسر شیار لثه‌ای مدل.',
        ],
        importantNotes: ['مالیدن یک لایه نازک وازلین به سطح بیرونی روکش موقت پیش از سمان‌گذاری باعث کنده‌شدن آسان‌تر سمان اضافی از دیواره بیرونی می‌شود.'],
        qualityChecks: ['اکلوژن متوازن، سطح براق و نبود هیچ ذره سمان باقیمانده در بین دندان‌ها تایید است.'],
        imageIds: ['img-p4-fp-provisional-crown-cap'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
    ],
    clinicalLabNotes: ['در استفاده از آکریل خودپخت PMMA به جای بیس-آکریل، واکنش گرمازاست و در محیط کلینیکی نیازمند خنک‌کردن متناوب است.'],
    checkpoints: [
      {
        id: 'fp-prov-cp-1',
        title: 'تطابق دقیق ۳۶۰ درجه مارجین با سوند و نبود سمان در شیار لثه',
        description: 'مارجین بدون شکاف یا اورهنگ بوده و امبراژورها و اکلوژن به خوبی تنظیم شده‌اند.',
        relatedStepIds: ['fp-prov-step-2', 'fp-prov-step-3'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
    ],
    commonMistakes: [
      {
        id: 'fp-prov-mk-1',
        title: 'پرکردن کامل حفره روکش موقت با سمان یا جاانداختن اضافات زیر لثه',
        cause: 'ریختن سمان زیاد به دلیل نگرانی از لقی روکش.',
        whyItMatters: 'فشار هیدروستاتیک مانع نشستن کامل روکش شده (اکلوژن بالا می‌رود) و سمان جا مانده باعث التهاب شدید لثه می‌شود.',
        prevention: 'یک لایه نازک فقط بر دیواره داخلی ۱-۲ م‌م نزدیک مارجین بمالید و پس از ست، نخ دندان بکشید.',
        relatedStepIds: ['fp-prov-step-3'],
        referenceIds: ['ref-rosenstiel-6e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'fp-prov-ev-1',
        title: 'تطابق مارجین، کانتور امبراژور، پالیش و پاکسازی سمان',
        acceptanceThreshold: 'بدون شکاف یا اورهنگ مارجینال، پروفیل خروجی هم‌سطح، سطح براق و اکلوژن متقارن.',
        rejectionCriteria: 'لبه کوتاه (Open Margin)، دیواره ضخیم چاقویی، اکلوژن بلند یا سمان مانده.',
        referenceIds: ['ref-rosenstiel-6e'],
      },
    ],
    deliverables: [
      {
        id: 'fp-prov-del-1',
        title: 'روکش موقت ساخته‌شده، پالیش و سمان‌شده (یا آماده تحویل برای بررسی داخلی)',
        description: 'تحویل روکش موقت روی تایپودونت جهت ارزیابی نشست، کانتاکت و مارجین.',
        requiredCount: 1,
        criteria: ['تطابق ۳۶۰ درجه با مداد و سوند', 'کانتاکت‌های سالم', 'جلای آکریلی صاف'],
        isMandatory: true,
        relatedStepIds: ['fp-prov-step-1', 'fp-prov-step-2', 'fp-prov-step-3'],
      },
    ],
    keywords: ['روکش موقت', 'بیس آکریل', 'Bis-Acryl', 'سمان موقت', 'مارجین', 'Emergence Profile'],
    images: ['img-cand-032-fp-bisacryl-provisional', 'img-p4-fp-provisional-crown-cap'],
    referenceIds: ['ref-rosenstiel-6e', 'ref-shillingburg-4e'],
    relatedTaskIds: ['fp-bridge-provisional-die', 'fp-zirconia-crown-margin', 'mat-cement-mixing-slab'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  // =========================================================================
  // 04. COMPLETE DENTURE (+5)
  // =========================================================================
  {
    id: 'cd-posterior-palatal-seal',
    slug: 'complete-denture-posterior-palatal-seal-anatomy-and-scoring',
    categoryId: 'cat-complete-denture',
    titleFa: 'آناتومی ناحیه مهروموم کام خلفی (Posterior Palatal Seal) و حکاکی استاندارد روی کست نهایی ماگزیلا',
    titleEn: 'Posterior Palatal Seal Anatomy, Vibrating Line & Master Cast Scoring',
    shortDescription:
      'شناسایی حفره‌های فووآ پالاتینی، شیار هامولار و خط ارتعاش (Vibrating Line) روی کست نهایی بی‌دندانی فک بالا و اجرای حکاکی پروانه‌ای‌شکل (Butterfly Scoring) با عمق متناسب برای جبران انقباض پلیمریزاسیون آکریل و حفظ گیر پروتز.',
    fullIntroduction:
      'گیر (Retention) پروتز کامل ماگزیلا بدون ایجاد مهروموم محیطی کامل در مرز خلفی امکان‌پذیر نیست. در ناحیه کام خلفی بافت نرم از حرکت برخوردار است و پلیمریزاسیون آکریل نیز در خط میانی کام بیشترین اعوجاج را ایجاد می‌کند؛ بنابراین تراش کنترل‌شده روی کست گچی برای ایجاد لبه مهروموم الزامی است.',
    educationalRelevance:
      'حکاکی عمیق‌تر از حد مجاز یا در محل غلط (روی تیغه سفت میانی یا روی بافت سخت بدون تراکم‌پذیری) در پروتز نهایی باعث درد شدید یا از دست رفتن فوری گیر می‌شود.',
    difficulty: 'intermediate',
    estimatedDuration: '۷۵ دقیقه',
    modelRequirement: 'کست نهایی گچ سخت (Type IV Dental Stone) فک بالا بی‌دندان آماده برای مفل‌گذاری یا ساخت بیس',
    toothSpecification: 'فک بالا بی‌دندان (Edentulous Maxillary Master Cast)',
    learningObjectives: [
      'رسم دقیق شیارهای هامولار (Hamular Notches) چپ و راست و فووآ پالاتینی روی کست نهایی',
      'تعیین خط ارتعاش قدامی و خلفی بر اساس آناتومی مدل و ترسیم محدوده پروانه‌ای‌شکل (Cupid’s Bow)',
      'تراش کست با اسکریپر تیز (Kingsley Scraper) با عمق ۱ تا ۱٫۵ م‌م در طرفین خط میانی و ۰٫۵ م‌م در رافه میانی',
      'شیب‌دار کردن تدریجی لبه قدامی حکاکی (Feathered Anterior Edge) و عمودنگه‌داشتن دیواره خلفی (Beading)',
    ],
    prerequisites: ['cd-anatomy-primary-cast', 'cd-custom-tray-final-cast'],
    requiredInstruments: ['چاقو و اسکریپر گچ (Kingsley Scraper / Cleoid Carver)، پروب میلی‌متری مدرج و مداد کپی'],
    requiredMaterials: ['کست نهایی فک بالا از گچ سنگ تیپ IV'],
    instrumentIds: ['inst-lab-spatula-knives', 'inst-wax-carving-kit', 'inst-periodontal-probe'],
    materialIds: ['mat-dental-gypsum'],
    preparation: [
      'بازبینی کست نهایی جهت اطمینان از سالم‌بودن ناحیه توبروزیتی و شیارهای هامولار.',
      'خشک و تمیز بودن سطح گچ پیش از علامت‌گذاری با مداد.',
    ],
    sections: [
      {
        id: 'cd-pps-sec-1',
        titleFa: 'هندسه حکاکی پروانه‌ای و عمق در سه ناحیه',
        titleEn: 'Butterfly Pattern Depth Distribution',
        content:
          'در ناحیه رافه میانی کام (Midpalatine Raphe) بافت پوشاننده بسیار نازک است لذا عمق تراش در آن فقط حدود ۰٫۵ میلی‌متر است؛ در دو سمت جانبی بین رافه و توبروزیتی که بافت غددی زیرمخاطی ضخیم‌تر وجود دارد عمق تراش ۱ تا ۱٫۵ میلی‌متر و در کف شیار هامولار به ۰٫۵–۱ میلی‌متر می‌رسد.',
        referenceIds: ['ref-zarb-boucher-13e', 'ref-pmc-turkyilmaz-2023'],
      },
    ],
    steps: [
      {
        id: 'cd-pps-step-1',
        order: 1,
        titleFa: 'ترسیم شاخص‌های آناتومیک و محدوده پروانه‌ای مهروموم خلفی',
        titleEn: 'Anatomical Landmarks & Butterfly Outline Mapping',
        explanation:
          'مراکز دو شیار هامولار را با مداد علامت بزنید، فووآ پالاتینی را مشخص و خط ارتعاش خلفی (مرز کام سفت/نرم) و خط ارتعاش قدامی (حداکثر عرض ۵ تا ۷ م‌م در بال‌های جانبی و ۱ تا ۲ م‌م در مرکز) را با طرح کمان کوپید ترسیم کنید.',
        substeps: [
          'عبور خط خلفی از مرکز شیار هامولار چپ به فووآ و سپس شیار هامولار راست.',
          'رعایت باریک‌شدن ناحیه در عبور از رافه میانی.',
        ],
        importantNotes: ['در شبیه‌سازی آزمایشگاهی موقعیت استاندارد حفره‌های فووآ به عنوان مرجع نزدیک به خط ارتعاش علامت‌گذاری می‌شود.'],
        qualityChecks: ['شکل پروانه‌ای متقارن بوده و شیارهای هامولار کاملاً درون محدوده قرار گرفته‌اند.'],
        imageIds: ['img-p4-cd-posterior-palatal-seal'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
      {
        id: 'cd-pps-step-2',
        order: 2,
        titleFa: 'حکاکی تدریجی کست با شیب قدامی نرم و لبه خلفی مشخص',
        titleEn: 'Controlled Master Cast Scoring with Anterior Taper',
        explanation:
          'با سر گرد اسکریپر از خط قدامی با زاویه صفر شروع کرده و به تدریج تا خط خلفی به عمق ۱ تا ۱٫۵ م‌م (در نواحی کناری) و ۰٫۵ م‌م (در خط وسط) برسید تا مقطع آن مثلث یا گوه شیب‌دار باشد.',
        substeps: [
          'سنجش عمق حکاکی شده در ۵ نقطه (هامولار چپ، بال چپ، وسط، بال راست، هامولار راست) با پروب.',
          'محوشدن نرم مرز قدامی روی کام تا با زبان هیچ پله‌ای حس نشود.',
        ],
        importantNotes: ['حکاکی با دیواره عمودی در مرز قدامی خطا است و باعث ایجاد زائده تیز آزاردهنده در کام می‌شود.'],
        qualityChecks: ['عمق اندازه‌گیری‌شده در بال‌ها ۱–۱٫۵ م‌م و در خط وسط ۰٫۵ م‌م و شیب قدامی کاملاً پیوسته است.'],
        imageIds: ['img-p4-cd-posterior-palatal-seal'],
        referenceIds: ['ref-zarb-boucher-13e', 'ref-pmc-turkyilmaz-2023'],
      },
      {
        id: 'cd-pps-step-3',
        order: 3,
        titleFa: 'صاف‌کاری سطح حکاکی و آماده‌سازی برای مفل‌گذاری یا بیس دائمی',
        titleEn: 'Smooth Finishing & Final Cast Cleaning',
        explanation:
          'سطح گودال حکاکی را از براده‌های گچ پاک کرده و بدون حذف عمق استاندارد، خط تلاقی دیواره خلفی را صاف و پیوسته نمایید تا هنگام ریختن یا فشرده‌سازی آکریل یک برجستگی ملایم یکپارچه تشکیل دهد.',
        substeps: [
          'دمیدن هوا برای پاکسازی پودر گچ.',
          'عدم استفاده از سنباده زبر که عمق تراشیده را از بین ببرد.',
        ],
        importantNotes: ['این مرحله دقیقاً پیش از پخت آکریل بیس نهایی (نه روی کست اولیه) انجام می‌گیرد.'],
        qualityChecks: ['سطح حکاکی صاف و آماده تطابق بیس نهایی پروتز است.'],
        imageIds: ['img-p4-cd-posterior-palatal-seal', 'img-p4-cd-master-cast-base-wax'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    clinicalLabNotes: ['در پروتز کلینیکی واقعی، خط ارتعاش و تراکم‌پذیری بافت با گفتن «آه» و لمس با برنیشر تعیین و روی کست منتقل می‌شود.'],
    checkpoints: [
      {
        id: 'cd-pps-cp-1',
        title: 'تایید عمق پنج‌نقطه‌ای و محوشدگی شیب قدامی حکاکی PPS',
        description: 'پروب مدرج عمق درست را در ۵ ناحیه ثبت کرده و لبه قدامی بدون پله است.',
        relatedStepIds: ['cd-pps-step-1', 'cd-pps-step-2'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'cd-pps-mk-1',
        title: 'حکاکی یکنواخت عمیق (≥ ۱٫۵ م‌م) در خط وسط کام و روی توبروزیتی',
        cause: 'ناآشنایی با نازک‌بودن بافت روی رافه میانی.',
        whyItMatters: 'باعث فشار بیش از حد روی برآمدگی استخوانی میانی (Torus) و ایجاد لقی الاکلنگی پروتز می‌شود.',
        prevention: 'در عبور از خط وسط همیشه عمق حکاکی را به حدود ۰٫۵ میلی‌متر کاهش دهید.',
        relatedStepIds: ['cd-pps-step-2'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'cd-pps-ev-1',
        title: 'دقت هندسه پروانه‌ای، عمق‌سنجی و نبود پله در مرز قدامی',
        acceptanceThreshold: 'محدوده دقیق بین دو شیار هامولار، عمق متناسب در ۵ نقطه و شیب قدامی ملایم.',
        rejectionCriteria: 'حکاکی روی دیواره استخوانی توبروزیتی، عمق بیش از ۲ م‌م یا گودی پله‌دار در جلو.',
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    deliverables: [
      {
        id: 'cd-pps-del-1',
        title: 'کست نهایی فک بالا دارای حکاکی تاییدشده مهروموم کام خلفی',
        description: 'تحویل کست گچی حکاکی‌شده برای اندازه‌گیری توسط استاد پیش از پخت آکریل.',
        requiredCount: 1,
        criteria: ['دقت خطوط آناتومیک', 'عمق استاندارد در طرفین و وسط', 'شیب تدریجی به قدام'],
        isMandatory: true,
        relatedStepIds: ['cd-pps-step-1', 'cd-pps-step-2', 'cd-pps-step-3'],
      },
    ],
    keywords: ['مهروموم خلفی کام', 'Posterior Palatal Seal', 'شیار هامولار', 'خط ارتعاش', 'فووآ پالاتینی'],
    images: ['img-cand-039-pps-cast', 'img-p4-cd-posterior-palatal-seal', 'img-p4-cd-master-cast-base-wax'],
    referenceIds: ['ref-zarb-boucher-13e', 'ref-pmc-turkyilmaz-2023'],
    relatedTaskIds: ['cd-custom-tray-final-cast', 'cd-record-base-occlusion-rim', 'cd-flasking-acryl-processing'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'cd-facebow-articulator-mounting',
    slug: 'complete-denture-facebow-transfer-and-articulator-mounting',
    categoryId: 'cat-complete-denture',
    titleFa: 'ثبت بایت‌فورک و کمان چهره‌ای (Facebow) و مانت کردن کست‌های بالا و پایین در آرتیکولاتور نیمه‌تنظیم‌شونده',
    titleEn: 'Facebow Transfer & Semi-Adjustable Articulator Mounting of Edentulous Casts',
    shortDescription:
      'تنظیم صفحه فاکس برای هم‌سطح‌کردن اکلوژن‌ریم بالا، اتصال بایت‌فورک و ثبت کمان چهره‌ای روی سر فانتوم (یا رفرنس اربیتال/ایرنز) و مانت دقیق کست بالا و سپس پایین با رکورد سن‌تریک ریلیشن (CR) در آرتیکولاتور هانائو/ویپ‌میکس.',
    fullIntroduction:
      'آرتیکولاتور نیمه‌تنظیم‌شونده بدون انتقال سه‌بعدی صحیح فک بالا نسبت به محور لولایی کندیل‌ها (توسط فیس‌بو) قادر به بازتولید مسیر حرکات باز و بسته‌شدن و جانبی واقعی نخواهد بود. مانتینگ دقیق زیربنای چیدمان دندان‌های با اکلوژن متوازن است.',
    educationalRelevance:
      'جاگذاشتن پین انسیزال روی عدد صفر یا تکان‌خوردن ریم‌های مومی حین بستن گچ مانتینگ، تمام ارتفاع عمودی (VDO) محاسبه‌شده را خراب می‌کند.',
    difficulty: 'intermediate',
    estimatedDuration: '۱۰۰ دقیقه',
    modelRequirement: 'آرتیکولاتور نیمه‌تنظیم‌شونده (نوع Arcon مانند Whip Mix یا Non-Arcon مانند Hanau)، فیس‌بو، سر فانتوم تمرینی و کست‌های دارای رکورد بیس و ریم',
    toothSpecification: 'کست‌های بی‌دندانی فک بالا و پایین دارای رکورد بیس و ریم مومی تنظیم‌شده',
    learningObjectives: [
      'هم‌راستاسازی اکلوژن‌ریم بالا با خط بین‌پاپیلاری و خط کمپر (آلا-تراگوس) با صفحه فاکس',
      'نصب صحیح بایت‌فورک روی ریم مومی فک بالا در خط وسط بدون تغییر فرم سطح اکلوزالی ریم',
      'انتقال فیس‌بو به آرتیکولاتور با تنظیم شیب کندیلی و قفل‌کردن پین انسیزال در نقطه صفر',
      'مانت کست بالا با گچ مانتینگ (Mounting Plaster) بدون حباب و سپس مانت کست پایین با ایندکس CR',
    ],
    prerequisites: ['cd-record-base-occlusion-rim'],
    requiredInstruments: ['آرتیکولاتور نیمه‌تنظیم‌شونده همراه با فیس‌بو و بایت‌فورک، صفحه فاکس (Fox Plane)، کاسه لاستیکی و اسپاتول گچ'],
    requiredMaterials: ['گچ مانتینگ کم‌انبساط، موم بیس‌پلیت، وازلین و مدل کست‌های نهایی دارای شیار V شکل در پایه (Index Grooves)'],
    instrumentIds: ['inst-articulator-facebow', 'inst-fox-occlusal-plane-plate', 'inst-rubber-bowl-mixing', 'inst-lab-spatula-knives'],
    materialIds: ['mat-dental-gypsum', 'mat-baseplate-modeling-wax'],
    preparation: [
      'ایجاد ۳ شیار تمیز V شکل (Indexing) در پشت و دو طرف پایه کست‌های بالا و پایین برای مانت مجدد.',
      'صفرکردن آرتیکولاتور: قراردادن پین انسیزال روی صفر، قفل کردن محور سن‌تریک و چرب‌کردن ملایم پیچ‌های پلیت.',
    ],
    sections: [
      {
        id: 'cd-fb-sec-1',
        titleFa: 'اصول ثبت قوس بسته شدن (Arc of Closure) با فیس‌بو',
        titleEn: 'Hinge Axis & Arc of Closure Principle',
        content:
          'وقتی کست بالا در فاصله فضایی صحیح از لولای کندیلی آرتیکولاتور قرار می‌گیرد، حتی اگر به اندازه ضخامت ورق موم بین‌اکلوزالی پین تغییر کند، مسیر تماس و زاویه برخورد دندان‌ها با مدل واقعی هماهنگ می‌ماند و انحراف اکلوژن در کلینیک به حداقل می‌رسد.',
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    steps: [
      {
        id: 'cd-fb-step-1',
        order: 1,
        titleFa: 'تنظیم ریم مومی بالا با صفحه فاکس و نصب بایت‌فورک فیس‌بو روی سر فانتوم',
        titleEn: 'Fox Plane Orientation & Facebow Registration on Phantom',
        explanation:
          'ابتدا ریم مومی بالا را با صفحه فاکس موازی با خط افقی قدامی و خط آلا-تراگوس بررسی کنید؛ سپس شاخک‌های بایت‌فورک را کمی گرم کرده و وسط سطح اکلوزال ریم بالا بنشانید، کمان فیس‌بو را به گوش‌گیرهای سر فانتوم و رفرنس سوم (نازیون/پوینتر اربیتال) متصل و محکم قفل کنید.',
        substeps: [
          'بررسی تراز بودن خط وسط ساقه بایت‌فورک با مدلاین صورت فانتوم.',
          'اطمینان از سفتی تمام پیچ‌های اتصال فیس‌بو پیش از برداشتن.',
        ],
        importantNotes: ['در شبیه‌سازی سر فانتوم، از قراردادن نازیون ریلاتور با فشار بیش از حد که کست را کج کند بپرهیزید.'],
        qualityChecks: ['بایت‌فورک دقیقاً در وسط و صفحه ریم صاف و متقارن در فیس‌بو قفل شده است.'],
        imageIds: ['img-p4-inst-hanau-semi-adjustable-articulator', 'img-p4-cd-record-base-rim-dimensions'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
      {
        id: 'cd-fb-step-2',
        order: 2,
        titleFa: 'انتقال فیس‌بو به آرتیکولاتور و مانت کست فک بالا با گچ مانتینگ',
        titleEn: 'Upper Cast Mounting via Facebow Transfer',
        explanation:
          'فیس‌بو را روی پین‌های گوشی آرتیکولاتور نصب و با جک یا نگهدارنده زیر بایت‌فورک از افتادن زیر وزن گچ پیشگیری کنید؛ گچ مانتینگ را بدون حباب روی شیارهای ایندکس کست بالا بریزید و بازوی بالایی آرتیکولاتور را تا نشیمن پین انسیزال در صفحه ببندید.',
        substeps: [
          'گذاشتن ساپورت زیر چنگال بایت‌فورک حین بستن بازوی بالا.',
          'صاف‌کردن کناره‌های گچ مانتینگ و صبر تا ست کامل قبل از بازکردن فیس‌بو.',
        ],
        importantNotes: ['قبل از ست‌شدن کامل گچ مانتینگ، فیس‌بو را باز نکنید و بازوی بالا را نچرخانید.'],
        qualityChecks: ['پین انسیزال دقیقاً روی صفحه نشسته، خط وسط کست با پین هم‌راستا و گچ مانتینگ صاف است.'],
        imageIds: ['img-p4-inst-hanau-semi-adjustable-articulator'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
      {
        id: 'cd-fb-step-3',
        order: 3,
        titleFa: 'جفت‌کردن رکورد CR بالا و پایین و مانت کست پایین به صورت وارونه',
        titleEn: 'Centric Relation Record & Inverted Lower Cast Mounting',
        explanation:
          'کست بالا و پایین را از طریق شیارهای قفل CR روی ریم‌های مومی با موم چسب یا گیره موقت فیکس کنید (ضمن بررسی عدم تماس پاشنه دو کست در عقب!)، آرتیکولاتور را وارونه کرده و کست پایین را با گچ مانتینگ در حالت قفل کامل پین انسیزال به حلقه پایین متصل نمایید.',
        substeps: [
          'کنترل فاصله آزاد حداقل ۳ تا ۵ م‌م بین دو ناحیه خلفی کست‌های گچی بالا و پایین (پیشگیری از تماس کاذب گچ).',
          'چک پس از ست‌شدن که پین انسیزال باز نمانده باشد.',
        ],
        importantNotes: ['تماس ناخواسته پاشنه گچی دو کست در انتهای خلفی باعث بازماندن بایت در جلو هنگام چیدن دندان‌ها می‌شود.'],
        qualityChecks: ['پین انسیزال روی صفر در تماس کامل، هر دو کست محکم مانت و گچ تمیز و بدون حباب است.'],
        imageIds: ['img-p4-inst-hanau-semi-adjustable-articulator', 'img-p4-cd-record-base-rim-dimensions'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    clinicalLabNotes: ['انواع آرتیکولاتورها (Arcon vs Non-Arcon) دستورالعمل تنظیم کندیلی اختصاصی دارند که قبل از کار باید در دفترچه دستگاه مطالعه شود.'],
    checkpoints: [
      {
        id: 'cd-fb-cp-1',
        title: 'نشیمن صفر پین انسیزال، فاصله آزاد خلفی کست‌ها و صافی گچ مانتینگ',
        description: 'هر دو کست در خط وسط و ارتفاع عمودی بدون تماس کاذب پاشنه کست مانت شده‌اند.',
        relatedStepIds: ['cd-fb-step-2', 'cd-fb-step-3'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'cd-fb-mk-1',
        title: 'تماس پاشنه گچی کست‌ها در خلف یا کج‌شدن کست هنگام ست‌شدن گچ',
        cause: 'کوتاه‌نکردن انتهای اضافی کست‌های گچی پیش از تثبیت CR یا نبود فشار یکنواخت دست روی بازوی آرتیکولاتور.',
        whyItMatters: 'باعث تغییر کامل ارتفاع عمودی و اکلوژن غلط در تمام مراحل بعدی چیدمان دندان می‌شود.',
        prevention: 'همیشه پیش از ریختن گچ، از جانب راست و چپ نبود تماس بین گچ دو کست را تایید کنید.',
        relatedStepIds: ['cd-fb-step-3'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'cd-fb-ev-1',
        title: 'دقت محور مانتینگ، تراز خط وسط و کیفیت کار گچ مانتینگ',
        acceptanceThreshold: 'تماس کامل پین انسیزال در صفر، تراز صفحه اکلوزال، نبود تماس خلفی کست و صافی گچ.',
        rejectionCriteria: 'بازماندن پین انسیزال، جابه‌جایی خط وسط یا وجود حباب و گچ ناهموار روی بدنه دستگاه.',
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    deliverables: [
      {
        id: 'cd-fb-del-1',
        title: 'آرتیکولاتور دارای دو کست مانت‌شده آماده چیدمان دندان',
        description: 'تحویل مجموعه آرتیکولاتور با ریم‌های قفل‌شده CR برای تایید استاد.',
        requiredCount: 1,
        criteria: ['پین روی صفر', 'نداشتن تماس کاذب گچ خلفی', 'کیفیت مانتینگ تمیز'],
        isMandatory: true,
        relatedStepIds: ['cd-fb-step-1', 'cd-fb-step-2', 'cd-fb-step-3'],
      },
    ],
    keywords: ['فیس بو', 'Facebow', 'آرتیکولاتور', 'مانتینگ', 'Centric Relation', 'صفحه فاکس'],
    images: ['img-cand-181-articulator', 'img-p4-inst-hanau-semi-adjustable-articulator', 'img-p4-cd-record-base-rim-dimensions'],
    referenceIds: ['ref-zarb-boucher-13e'],
    relatedTaskIds: ['cd-record-base-occlusion-rim', 'cd-balanced-occlusion-setup', 'cd-lab-remount-finishing'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'cd-balanced-occlusion-setup',
    slug: 'complete-denture-bilateral-balanced-occlusion-setup',
    categoryId: 'cat-complete-denture',
    titleFa: 'چیدمان اصولی دندان‌های قدامی و خلفی برای اکلوژن متوازن دوطرفه (Bilateral Balanced Occlusion)',
    titleEn: 'Complete Denture Anterior Aesthetics & Bilateral Balanced Occlusion Setup',
    shortDescription:
      'چیدمان دندان‌های مصنوعی بر اساس منحنی اسپی و ویلسون (Compensating Curves)، رعایت اوربایت و اورجت ایمن در قدام برای پیشگیری از کوبش ریم، و تحقق تماس‌های هم‌زمان دوطرفه در حرکات اکلوژن مرکزی، پروتروژن و طرفی.',
    fullIntroduction:
      'در پروتز کامل مخاط-متکی، برخلاف دندان‌های طبیعی، اگر هنگام جویدن در یک سمت یا پیش‌بردن فک در قدام فقط یک نقطه تماس داشته باشد، پروتز در سمت مقابل از روی لثه بلند شده (Tipping) و تعادل آن به هم می‌ریزد. اکلوژن متوازن دوطرفه این نیروهای واژگون‌کننده را خنثی می‌کند.',
    educationalRelevance:
      'دانشجویان معمولاً برای زیباترکردن دندان‌های قدامی اوربایت عمیق بدون اورجت می‌چینند که در حرکت جلوآمدن فک (Protrusive) باعث ضربه مستقیم به دندان‌های قدامی و بلندشدن پروتز در عقب می‌شود.',
    difficulty: 'advanced',
    estimatedDuration: '۱۲۰ دقیقه',
    modelRequirement: 'آرتیکولاتور با کست‌های مانت‌شده، ست کامل دندان‌های مصنوعی آکریلی بالا و پایین، پایه موم ریم',
    toothSpecification: 'چیدمان کامل ۲۸ دندان (سوم تا سوم در هر چهار کوادرانت بدون مولر سوم)',
    learningObjectives: [
      'چیدمان قدامی بالا با اورجت ۱ تا ۲ میلی‌متر و اوربایت کم (۱ تا ۱٫۵ م‌م) منطبق با صفحه اکلوزال',
      'قرارگیری دندان‌های خلفی پایین بر روی خط کرست ریدج (Pounder Triangle) و حفظ ثبات زبانی-گونه‌ای',
      'تشکیل قوس اسپی (قدامی-خلفی) و قوس ویلسون (باکولینگوال) جهت برقراری تعادل در حرکت آرتیکولاتور',
      'تایید تماس‌های سه‌نقطه‌ای هم‌زمان در Centric Occlusion، Protrusion و حرکات Working/Balancing',
    ],
    prerequisites: ['cd-facebow-articulator-mounting', 'cd-tooth-setup-processing'],
    requiredInstruments: ['اسپاتول موم شماره‌دار، چراغ الکلی یا تورچ، صفحه شفاف منحنی، کاغذ آرتیکولیشن نازک و کارور موم'],
    requiredMaterials: ['ست کامل دندان‌های مصنوعی آکریلی ۲۸ عددی، موم بیس‌پلیت و چسب موم'],
    instrumentIds: ['inst-articulator-facebow', 'inst-wax-carving-kit', 'inst-lab-spatula-knives'],
    materialIds: ['mat-baseplate-modeling-wax'],
    preparation: [
      'رسم خطوط امتداد کرست ریدج پایین و خط میانی (Medline) روی لبه کست‌ها که زیر موم پنهان نشوند.',
      'تنظیم شیب کندیلی آرتیکولاتور روی ۳۰ درجه و زاویه بنت روی ۱۵ درجه (مقادیر استاندارد آزمایشگاهی).',
    ],
    sections: [
      {
        id: 'cd-bal-sec-1',
        titleFa: 'پنج عامل هانائو (Hanau’s Quint) در تعادل پروتز',
        titleEn: 'Hanau’s Five Laws of Articulation',
        content:
          'در چیدمان آزمایشگاهی، دو فاکتور هدایت کندیلی و انسیزال ثابت فرض می‌شوند و دانشجو تعادل دوطرفه را با تنظیم سه عامل قابل کنترل تنظیم می‌کند: شیب صفحه اکلوزال، عمق منحنی‌های جبرانی (اسپی و ویلسون) و زاویه کاسپ دندان‌های انتخابی.',
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    steps: [
      {
        id: 'cd-bal-step-1',
        order: 1,
        titleFa: 'چیدمان ۶ دندان قدامی بالا و پایین با اورجت و اوربایت متوازن',
        titleEn: 'Anterior Esthetic & Low-Angle Overbite/Overjet Setup',
        explanation:
          'قدامی‌های بالا را از خط وسط با شیب لبه‌ای متناسب با ریم مومی بچینید به طوری که سانترال و کانین با صفحه اکلوزال مماس و لترال ۰٫۵ م‌م بالاتر باشد؛ سپس قدامی‌های پایین را با ۱ تا ۲ م‌م اورجت و اوربایت ملایم ۱ م‌م بچینید تا در اکلوژن مرکزی تماس محکم نداشته باشند.',
        substeps: [
          'بررسی فضای آزاد ۲-۱ میلی‌متری بین لبه انسیزال پایین و سطح لینگوال بالا در حالت بسته.',
          'تست حرکت جلویی فک؛ نباید در تماس تک‌نقطه‌ای قفل شود.',
        ],
        importantNotes: ['در پروتز کامل، تماس سنگین قدامی در Centric باعث تحلیل استخوان قدام فک بالا و ناپایداری می‌شود.'],
        qualityChecks: ['خط وسط متقارن، قوس لبخند موزون و بدون تماس زودرس در حرکت جلوآمدن قدام.'],
        imageIds: ['img-cd-wax-try-in', 'img-p4-cd-balanced-occlusion-curves'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
      {
        id: 'cd-bal-step-2',
        order: 2,
        titleFa: 'چیدمان خلفی بالا و پایین روی کرست ریدج با منحنی اسپی و ویلسون',
        titleEn: 'Posterior Alignment & Compensating Curves Formation',
        explanation:
          'دندان‌های خلفی پایین را در مثلث پاوندر (برفراز کرست ریدج تا لبه مزیال/رتروپد) قرار دهید و مولر اول/دوم را با بالاآوردن ملایم دیستال، مطابق منحنی اسپی و شیب جانبی ویلسون بچینید؛ سپس دندان‌های خلفی بالا را در حداکثر تماس کاسپ و فوسا (Maximal Intercuspation) روی آن‌ها بنشانید.',
        substeps: [
          'بررسی قرارگیری کاسپ لینگوال بالا داخل فوسای مرکزی پایین (تماس کلاس I متعارف).',
          'اطمینان از نداشتن بایت باز یا تماس یک‌طرفه.',
        ],
        importantNotes: ['اگر دندان‌ها خارج از ریدج باکالی پایین چیده شوند، فشار گونه هنگام صحبت پروتز را جابه‌جا می‌کند.'],
        qualityChecks: ['منحنی اسپی و ویلسون به صورت نرم قابل دید است و پین انسیزال در حین بسته شدن روی صفر می‌نشیند.'],
        imageIds: ['img-p4-cd-balanced-occlusion-curves'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
      {
        id: 'cd-bal-step-3',
        order: 3,
        titleFa: 'تایید تعادل دوطرفه در حرکات پروتروزیو و چپ/راست با کاغذ آرتیکولیشن و موم‌کاری لثه',
        titleEn: 'Excursive Balance Check & Wax Festooning',
        explanation:
          'پین انسیزال آرتیکولاتور را کمی بالا ببرید تا تماس‌ها کنترل شوند؛ در حرکت به جلو باید هم‌زمان در قدام و آخرین مولرهای دو طرف تماس باشد و در حرکت طرفی هم در سمت کار (Working) و هم سمت تعادل (Balancing) تماس وجود داشته باشد؛ در پایان موم‌کاری طوق لثه (Festooning) را انجام دهید.',
        substeps: [
          'بازگرداندن پین انسیزال به صفر و اطمینان از تماس یکنواخت با کاغذ آرتیکولیشن دوطرفه.',
          'تمیزکردن موم از روی سطوح اکلوزال و طوق‌های سرامیکی/آکریلی دندان‌ها.',
        ],
        importantNotes: ['در حرکت طرفی سمت Balancing، تماس باید بین شیب باکال کاسپ لینگوال بالا و شیب لینگوال کاسپ باکال پایین برقرار باشد.'],
        qualityChecks: ['کاغذ آرتیکولیشن تماس دوطرفه متوازن در اکلوژن مرکزی، پروتروژن و لاترال را ثبت کرده است.'],
        imageIds: ['img-cd-wax-try-in', 'img-p4-cd-balanced-occlusion-curves'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    clinicalLabNotes: ['در مرحله Try-in واقعی با بیمار، زیبایی، تکلم و تطابق اکلوژن پیش از پخت مفل نهایی کنترل می‌گردد.'],
    checkpoints: [
      {
        id: 'cd-bal-cp-1',
        title: 'توازن تماس دوطرفه در حرکات Centric، Protrusive و Lateral',
        description: 'هر سه وضعیت حرکتی در آرتیکولاتور دارای تماس هم‌زمان طرفین بوده و پین انسیزال در صفر است.',
        relatedStepIds: ['cd-bal-step-2', 'cd-bal-step-3'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'cd-bal-mk-1',
        title: 'چیدمان مسطح دندان‌های خلفی بدون منحنی اسپی یا قراردادن دندان‌ها بیرون از کرست ریدج',
        cause: 'بی‌توجهی به علامت‌گذاری خط کرست روی کست و زاویه شیب کندیلی.',
        whyItMatters: 'موجب پدیدار شدن پدیده کریستنسن (بازشدن عقب در حرکت به جلو) و لقی شدید پروتز می‌شود.',
        prevention: 'شیب مولر اول و دوم را به آرامی به بالا متمایل کنید تا مسیر کندیلی ۳۰ درجه را جبران نماید.',
        relatedStepIds: ['cd-bal-step-2'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'cd-bal-ev-1',
        title: 'توازن اکلوژن، موقعیت کرست ریدج و کیفیت موم‌کاری لثه',
        acceptanceThreshold: 'تماس متوازن سه‌بعدی در تمام حرکات آرتیکولاتور، دندان‌ها روی ریدج و موم‌کاری تمیز و آناتومیک.',
        rejectionCriteria: 'برخورد تک‌نقطه‌ای جلو و بازشدن عقب، پین بالامانده یا دندان بیرون از پایه ریدج.',
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    deliverables: [
      {
        id: 'cd-bal-del-1',
        title: 'دست‌دندان کامل موم‌کاری‌شده (Try-in Wax Denture) مانت‌شده در آرتیکولاتور',
        description: 'تحویل مجموعه برای بررسی اکلوژن متوازن پیش از مرحله مفل‌گذاری.',
        requiredCount: 1,
        criteria: ['تماس دوطرفه در CR و اکلوژن متوازن', 'موم‌کاری آناتومیک لثه و طوق تمیز'],
        isMandatory: true,
        relatedStepIds: ['cd-bal-step-1', 'cd-bal-step-2', 'cd-bal-step-3'],
      },
    ],
    keywords: ['اکلوژن متوازن', 'Balanced Occlusion', 'منحنی اسپی', 'ویلسون', 'چیدمان دندان', 'Festooning'],
    images: ['img-cand-041-wax-trial-dentures', 'img-p4-cd-balanced-occlusion-curves', 'img-cd-wax-try-in'],
    referenceIds: ['ref-zarb-boucher-13e'],
    relatedTaskIds: ['cd-facebow-articulator-mounting', 'cd-flasking-acryl-processing', 'cd-tooth-setup-processing'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'cd-flasking-acryl-processing',
    slug: 'complete-denture-flasking-wax-elimination-and-acrylic-curing',
    categoryId: 'cat-complete-denture',
    titleFa: 'مراحل مفل‌گذاری (Flasking)، موم‌شویی (Boil-Out)، تراکم آکریل پخت‌گرم و چرخه پخت استاندارد',
    titleEn: 'Denture Flasking, Wax Elimination, Separating Medium, Trial Packing & Long Curing Cycle',
    shortDescription:
      'جاگذاری بدون تماس فلزی کست در نیمه زیرین مفل، اینوستمنت چندمرحله‌ای، ذوب کامل موم با آب جوش، اجرای ماده جداکننده روی گچ تمیز و دو-سه مرحله پک آزمایشی خمیر PMMA همراه با چرخه پخت استاندارد برای پیشگیری از تخلخل.',
    fullIntroduction:
      'تبدیل دقیق نمونه مومی به پایه رزینی آکریل سخت، بدون ایجاد تخلخل گازی، تغییر رنگ، ترک‌خوردن دندان‌ها یا بالارفتن بایت (Raised Bite) نیازمند تسلط کامل بر گچ‌ریزی لایه‌ای مفل، حذف ۱۰۰٪ چربی موم و تراکم کنترل‌شده خمیر PMMA در مرحله خمیری (Dough Stage) است.',
    educationalRelevance:
      'عجله در آب‌گرفتن موم یا پک‌کردن آکریل در مرحله رشته‌ای یا سفت، یکی از عوامل اصلی حباب‌های زیرسطحی و بازشدن مفل (Flush) و در نتیجه افزایش عمودی بایت است.',
    difficulty: 'intermediate',
    estimatedDuration: '۱۲۰ دقیقه',
    modelRequirement: 'دست‌دندان مومی آماده روی کست نهایی، مفل برنجی سه‌تکه (Flask)، پرس هیدرولیک/دستی، حمام آب جوش و پخت',
    toothSpecification: 'دست‌دندان بالا یا پایین آماده پخت',
    learningObjectives: [
      'چک نشست آزاد کست با موم داخل مفل (حداقل ۶ م‌م فاصله از دیواره و لبه دندان‌ها با نیمه بالا)',
      'ریختن لایه‌ای گچ مفل (اینوستمنت سه‌مرحله‌ای) با حذف کامل حباب دور دندان‌ها و پرهیز از آندرکات در گچ',
      'اجرای موم‌شویی کامل با آب تمیز جوش، پاکسازی دندان‌ها از واکس و مالیدن Separating Medium روی گچ گرم (نه روی دندان!)',
      'آماده‌سازی خمیر PMMA، اجرای دو مرحله آزمایشی (Trial Packing) با ورق سلفون و بستن نهایی مفل در پرس با تماس فلز به فلز',
    ],
    prerequisites: ['cd-balanced-occlusion-setup', 'cd-posterior-palatal-seal'],
    requiredInstruments: ['مفل برنجی کامل (Drag, Cope, Cap)، پرس آزمایشگاهی دستی/هیدرولیک، گیره مفل (Clamp)، کاسه و اسپاتول گچ'],
    requiredMaterials: ['آکریل پخت‌گرم پودر و مایع (PMMA)، ماده جداکننده آلژیناتی (Separating Medium)، گچ دندانپزشکی Type II/III، ورق سلفون و شوینده'],
    instrumentIds: ['inst-denture-flask-press', 'inst-rubber-bowl-mixing', 'inst-lab-spatula-knives'],
    materialIds: ['mat-acrylic-self-heat', 'mat-separating-medium', 'mat-dental-gypsum'],
    preparation: [
      'چرب‌کردن سطح داخلی مفل برنجی با لایه نازک وازلین جهت جداسازی آسان گچ در پایان.',
      'خیساندن کوتاه کست گچی خشک در آب زلال (گچ اشباع‌شده) پیش از ریختن در نیمه اول مفل.',
    ],
    sections: [
      {
        id: 'cd-fl-sec-1',
        titleFa: 'چرخه پخت آهسته در برابر سریع و پیشگیری از تخلخل گازی',
        titleEn: 'Slow vs Rapid Curing & Porosity Prevention',
        content:
          'واکنش پلیمریزاسیون PMMA گرمازا است؛ اگر دمای آب سریع به ۱۰۰ درجه برسد، حرارت داخلی در بخش‌های ضخیم از نقطه جوش مونومر متیل‌متاکریلات (۱۰۰٫۸ درجه) عبور کرده و تخلخل گازی (Gaseous Porosity) در مرکز بیس می‌سازد. چرخه استاندارد آزمایشگاهی (۷۴ درجه برای ۸ ساعت یا ۷۴ درجه برای ۱٫۵ ساعت + ۱۰۰ درجه برای ۱ ساعت) پختی متراکم و بدون حباب می‌سازد.',
        referenceIds: ['ref-zarb-boucher-13e', 'ref-phillips-13e'],
      },
    ],
    steps: [
      {
        id: 'cd-fl-step-1',
        order: 1,
        titleFa: 'تثبیت کست در نیمه زیرین و گچ‌ریزی مرحله‌ای نیمه بالایی مفل',
        titleEn: 'Multi-Stage Dental Flask Investment',
        explanation:
          'کست را با گچ معمولی در نیمه زیرین (Drag) قرار دهید به طوری که لبه کست هم‌سطح لبه فلزی مفل و فاقد آندرکات باشد؛ پس از ست و مالیدن جداکننده روی گچ، نیمه بالایی (Cope) را روی آن بگذارید و با دو لایه گچ سنگ روی لبه‌های دندان و گچ تا لبه مفل پر کنید و درب مفل را ببندید.',
        substeps: [
          'تمیزکردن سطح اکلوزال دندان‌ها با پنبه پیش از ریختن درب یا برقراری کنتراست واضح.',
          'اطمینان از تماس کامل فلز به فلز لبه‌های مفل هنگام بستن.',
        ],
        importantNotes: ['آندرکات در گچ نیمه اول باعث شکستن کست هنگام بازکردن مفل در مرحله موم‌شویی می‌شود.'],
        qualityChecks: ['فلز مفل کاملاً بر هم نشسته و هیچ دندانی از درب مفل بیرون نزده است.'],
        imageIds: ['img-p4-cd-denture-flasking-packing'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
      {
        id: 'cd-fl-step-2',
        order: 2,
        titleFa: 'موم‌شویی (Boil-Out) و پوشش با Separating Medium بدون تماس با دندان‌ها',
        titleEn: 'Wax Elimination & Tin-Foil Substitute Application',
        explanation:
          'مفل را ۵ دقیقه در آب جوش بگذارید تا موم نرم (نه ذوب کامل داخل گچ) شود، مفل را باز کرده و با آب تمیز در حال جوش و کمی مایع شوینده آثار چربی موم را بشویید؛ پس از اندکی خنک‌شدن با دو لایه نازک جداکننده روی کل گچ تمیز بکشید بدون آن‌که روی پایه دندان‌های آکریلی بخورد.',
        substeps: [
          'ایجاد شیارهای کمکی کوچک روی لبه طوق دندان‌ها یا سوراخ مکانیکی (در صورت نیاز) برای پیوند بهتر به آکریل.',
          'اجازه دادن به خشک‌شدن کامل جداکننده پیش از پک آکریل.',
        ],
        importantNotes: ['تماس ماده جداکننده (آلژینات سدیم) با سطح دندان‌ها مانع پیوند شیمیایی آکریل بیس به دندان و افتادن دندان‌ها می‌شود.'],
        qualityChecks: ['قالب گچی تمیز، بدون باقیمانده موم و دارای فیلم براق و یکنواخت جداکننده فقط روی گچ است.'],
        imageIds: ['img-p4-cd-denture-flasking-packing'],
        referenceIds: ['ref-zarb-boucher-13e', 'ref-phillips-13e'],
      },
      {
        id: 'cd-fl-step-3',
        order: 3,
        titleFa: 'اختلاط آکریل، پک آزمایشی با سلفون و بستن نهایی مفل در کلمپ پخت',
        titleEn: 'PMMA Dough Stage Packing, Trial Closure & Curing Setup',
        explanation:
          'پودر و مایع را طبق نسبت حجمی ۳:۱ در ظرف دربسته مخلوط و در مرحله Dough Stage (وقتی دیگر به دیواره ظرف یا دستکش تمیز نمی‌چسبد) به قالب منتقل کنید؛ با ورق سلفون مرطوب ۲ تا ۳ بار در پرس بفشارید و اضافات حاشیه (Flash) را بچینید تا در بار آخر بدون سلفون با تماس فلز به فلز در کلمپ قفل شود.',
        substeps: [
          'نگهداری پرس بسته برای ۱۰ تا ۳۰ دقیقه پیش از قراردادن در حمام آب گرم برای تطابق فشار.',
          'اجرای چرخه پخت استاندارد ۷۴ درجه مطابق دستورالعمل کارخانه.',
        ],
        importantNotes: ['تراکم ناکافی آکریل یا بازنکردن اضافه در حاشیه باعث تخلخل انقباضی یا افزایش ضخامت بایت در تمام فک می‌شود.'],
        qualityChecks: ['در تست آخر هیچ اضافه آکریلی بیرون نمی‌زند و دو نیمه مفل فلز-به-فلز به هم چفت هستند.'],
        imageIds: ['img-p4-cd-denture-flasking-packing', 'img-p4-mat-pmma-dough-stages'],
        referenceIds: ['ref-phillips-13e', 'ref-zarb-boucher-13e'],
      },
    ],
    clinicalLabNotes: ['برنامه زمان و دمای حمام آب (Curing Bath) تابع مشخصات کارخانه رزین آکریلی موجود در آزمایشگاه است.'],
    checkpoints: [
      {
        id: 'cd-fl-cp-1',
        title: 'تمیزی موم‌شویی، جداسازی صحیح گچ و تماس فلز به فلز مفل',
        description: 'مفل بدون آندرکات باز شده، جداکننده روی دندان نریخته و کلمپ در تماس فلزی کامل قفل شده است.',
        relatedStepIds: ['cd-fl-step-1', 'cd-fl-step-2', 'cd-fl-step-3'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'cd-fl-mk-1',
        title: 'فشردن سریع پرس یک‌باره یا پک‌کردن آکریل در مرحله سفت و لاستیکی',
        cause: 'شتاب در بستن پرس و صبر نکردن برای گذر مرحله Stringy یا از دست رفتن Dough Stage.',
        whyItMatters: 'باعث شکستن کست گچی داخلی، جابه‌جا شدن دندان‌ها و بالا رفتن شدید ارتفاع عمودی می‌شود.',
        prevention: 'پرس را به آرامی ببندید تا اضافات فرصت خروج داشته باشند و زمان Dough Stage را دقیقاً پایش کنید.',
        relatedStepIds: ['cd-fl-step-3'],
        referenceIds: ['ref-phillips-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'cd-fl-ev-1',
        title: 'صحت گچ‌ریزی مفل، پاکسازی موم و بسته شدن کامل مفل',
        acceptanceThreshold: 'بدون تخلخل یا فلش ضخیم حاشیه، دندان‌ها محکم و لبه‌های مفل کاملاً مماس.',
        rejectionCriteria: 'ایجاد حباب گازی درون آکریل، افتادن دندان یا فلش ضخیم در مرز مفل.',
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    deliverables: [
      {
        id: 'cd-fl-del-1',
        title: 'دست‌دندان پخته‌شده آماده خروج از مفل و مانت مجدد',
        description: 'تحویل پروتز خام پخته‌شده متصل به کست اصلی پیش از جداکردن کست (برای Lab Remount).',
        requiredCount: 1,
        criteria: ['آکریل متراکم بدون تخلخل', 'نداشتن حباب در گچ مفل', 'حفظ کست سالم در پایه'],
        isMandatory: true,
        relatedStepIds: ['cd-fl-step-1', 'cd-fl-step-2', 'cd-fl-step-3'],
      },
    ],
    keywords: ['مفل گذاری', 'Flasking', 'موم شویی', 'PMMA', 'Dough Stage', 'تخلخل آکریل'],
    images: ['img-cand-042-denture-flasking', 'img-p4-cd-denture-flasking-packing', 'img-p4-mat-pmma-dough-stages'],
    referenceIds: ['ref-zarb-boucher-13e', 'ref-phillips-13e'],
    relatedTaskIds: ['cd-balanced-occlusion-setup', 'cd-lab-remount-finishing', 'mat-acrylic-resin-manipulation'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
  {
    id: 'cd-lab-remount-finishing',
    slug: 'complete-denture-laboratory-remount-selective-grinding-and-polishing',
    categoryId: 'cat-complete-denture',
    titleFa: 'مانت مجدد آزمایشگاهی (Lab Remount)، اصلاح انتخابی اکلوژن (Selective Grinding) و پرداخت و پالیش پروتز کامل',
    titleEn: 'Laboratory Remount, Selective Occlusal Grinding & Final Denture Finishing & Polishing',
    shortDescription:
      'خارج‌کردن بدون شکستگی کست از مفل (Deflasking)، بازگرداندن کست‌ها به پلیت آرتیکولاتور برای جبران خطاهای پخت با تراش انتخابی (قانون BULL)، سپس جداسازی از کست، پرداخت فلنج و پالیش دو مرحله‌ای با پومایس مرطوب.',
    fullIntroduction:
      'هیچ فرآیند پخت آکریلی عاری از تغییرات ابعادی جزئی و بالا آمدن میکرونی پین انسیزال نیست. اگر پروتز را پیش از Lab Remount از روی کست بشکنید، دیگر نمی‌توانید بدون زحمت کلینیکی خطاهای پخت اکلوژن را در آرتیکولاتور اصلاح کنید.',
    educationalRelevance:
      'اجرای قانون BULL در تراش انتخابی بدون کاهش ارتفاع کاسپ‌های نگهدارنده (Centric Cusps) و حفظ صافی بافتی بدون آسیب به لبه مهروموم، امضای مهارت پروتز آزمایشگاهی است.',
    difficulty: 'advanced',
    estimatedDuration: '۱۰۵ دقیقه',
    modelRequirement: 'دست‌دندان پخته‌شده متصل به کست داخل مفل خنک‌شده، آرتیکولاتور با گچ مانتینگ قبلی دست‌نخورده و چرخ پالیش',
    toothSpecification: 'دست‌دندان کامل بالا و پایین پخته‌شده روی کست‌های اصلی',
    learningObjectives: [
      'خارج‌کردن سالم مجموعه پروتز و کست از مفل (Deflasking) بدون صدمه به لبه بیس یا شیارهای ایندکس پایه کست',
      'نصب مجدد کست‌ها روی گچ مانتینگ آرتیکولاتور و ثبت میزان بازماندن پین انسیزال ناشی از پخت',
      'اصلاح اکلوژن مرکزی با قانون عمقی (Fossa Depth) و اصلاح اکلوژن کار/تعادل با قانون BULL (Buccal Upper, Lingual Lower)',
      'حذف فلش آکریلی، پرداخت ملایم لبه‌ها بدون از بین بردن مرز مهروموم و پالیش با پومایس مرطوب و رژ (Rouge)',
    ],
    prerequisites: ['cd-flasking-acryl-processing', 'cd-facebow-articulator-mounting'],
    requiredInstruments: ['اره گچ‌بری، چکش مفل، فرزهای تنگستن کاربید آزمایشگاهی آکریل، چرخ پارچه‌ای پالیش و کاغذ آرتیکولیشن دوطرفه'],
    requiredMaterials: ['پومایس خیس آزمایشگاهی، پاستا/شمع پالیش آکریل (Tripoli / High-Gloss)، عینک محافظ'],
    instrumentIds: ['inst-articulator-facebow', 'inst-denture-flask-press', 'inst-high-low-handpiece'],
    materialIds: ['mat-acrylic-self-heat', 'mat-finishing-polishing-discs'],
    preparation: [
      'اجازه دادن به مفل برای سردشدن آهسته تا دمای اتاق پیش از بازکردن (هرگز مفل داغ را در آب یخ نیندازید).',
      'تمیزکردن ذرات گچ مفل از روی دندان‌ها و شیارهای پایه کست پیش از قراردادن در آرتیکولاتور.',
    ],
    sections: [
      {
        id: 'cd-rem-sec-1',
        titleFa: 'منطق قانون BULL در تراش انتخابی (Selective Grinding)',
        titleEn: 'BULL Rule in Selective Occlusal Equilibration',
        content:
          'در اکلوژن مرکزی، با تراش ملایم فوسای مرکزی (نه نوک کاسپ‌های نگهدارنده لینگوال بالا و باکال پایین) پین انسیزال را به صفر برگردانید تا ارتفاع عمودی با ثبات حفظ شود. در حرکت طرفی سمت کار، فقط شیب‌های درونی کاسپ‌های باکال بالا و لینگوال پایین (BULL) را تراش دهید تا تماس‌های Centric قبلی از بین نروند.',
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    steps: [
      {
        id: 'cd-rem-step-1',
        order: 1,
        titleFa: 'بازکردن مفل (Deflasking) با حفظ سلامت کست و مانت مجدد روی آرتیکولاتور',
        titleEn: 'Safe Deflasking & Laboratory Remounting',
        explanation:
          'گچ مفل اطراف پروتز را با برش‌های کنترل‌شده از پشت جدا کنید در حالی که پروتز همچنان محکم روی کست اصلی نشسته است؛ سپس کست بالا و پایین را روی ایندکس‌های گچی مانتینگ خود در آرتیکولاتور قرار داده و با موم چسب تثبیت کنید.',
        substeps: [
          'تمیزکردن کامل پشت شیارهای ایندکس کست برای نشست دقیق بدون ذره گچ اضافی.',
          'ثبت فاصله بازماندن پین انسیزال از صفحه (معمولاً ۰٫۳ تا ۱ میلی‌متر).',
        ],
        importantNotes: ['در صورت گیر ذره گچ در شیار ایندکس، مانت مجدد کاملاً غیرواقعی خواهد بود.'],
        qualityChecks: ['کست‌ها بدون لقی دقیقاً در ایندکس مانتینگ خود در آرتیکولاتور قرار گرفته‌اند.'],
        imageIds: ['img-p4-cd-finished-complete-denture', 'img-p4-inst-hanau-semi-adjustable-articulator'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
      {
        id: 'cd-rem-step-2',
        order: 2,
        titleFa: 'اجرای تراش انتخابی (Selective Grinding) تا نشست کامل پین و توازن طرفی',
        titleEn: 'Selective Grinding for Centric & Excursive Balance',
        explanation:
          'ابتدا با کاغذ آرتیکولیشن آبی در اکلوژن مرکزی، نقاط زودرس فوسا و شیب‌های هم‌جهت را بدون تراشیدن راس کاسپ‌های لینگوال بالا و باکال پایین اصلاح کنید تا پین به صفر برسد؛ سپس با کاغذ قرمز نقاط مداخله‌گر حرکتی را طبق قانون BULL (در سمت کار) و شیب غیرحمایتی (در سمت تعادل) بتراشید.',
        substeps: [
          'بررسی حذف نقاط مزاحم قدامی در حرکت جلوآمدن بدون حذف زیبایی.',
          'تست توزیع نقاط تماس دوطرفه با کاغذ نازک.',
        ],
        importantNotes: ['هرگز کل راس کاسپ‌های عملکردی (Stamp Cusps) را صاف نکنید، وگرنه در اکلوژن مرکزی لقی ایجاد می‌شود.'],
        qualityChecks: ['پین انسیزال دقیقاً روی صفر تماس دارد و تمام دندان‌های خلفی تماس دوطرفه منظم دارند.'],
        imageIds: ['img-p4-cd-balanced-occlusion-curves'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
      {
        id: 'cd-rem-step-3',
        order: 3,
        titleFa: 'جداسازی از کست، حذف اضافات فلنج و پالیش مرطوب آینه‌ای (بدون تماس با سطح بافتی)',
        titleEn: 'Cast Separation, Border Finishing & Wet Rag-Wheel Polishing',
        explanation:
          'کست را با برش‌های ایمن در زیر پروتز جدا کنید؛ تمام حباب‌ها و تیغه‌های آکریلی فلش را با فرز آکریل تمیز و فرنوم‌ها را به صورت V باز نمایید؛ سپس سطح بیرونی (Polished Surface) را با دوغاب خیس پومایس و چرخ پارچه‌ای با حرکت مداوم پالیش کنید در حالی که سطح داخلی بافتی (Intaglio) را کاملاً دست‌نخورده و با محافظ دست می‌پوشانید.',
        substeps: [
          'شستشوی کامل با برس نرم و آب و صابون برای حذف تمام آثار گچ و پومایس.',
          'کنترل ضخامت استاندارد و گردی لبه‌های فلنج (۲-۳ م‌م در لبه مهروموم).',
        ],
        importantNotes: ['هرگز سطح بافتی (Intaglio) پروتز را با سنباده یا چرخ پالیش نزنید؛ این کار تمام تطابق دقیق قالب نهایی را نابود می‌کند.'],
        qualityChecks: ['سطح بیرونی آینه‌ای، طوق دندان‌ها تمیز، لبه‌ها گرد و سطح بافتی کاملاً دست‌نخورده است.'],
        imageIds: ['img-p4-cd-finished-complete-denture'],
        referenceIds: ['ref-zarb-boucher-13e', 'ref-phillips-13e'],
      },
    ],
    clinicalLabNotes: ['نگهداری پروتز پخته‌شده و تحویل‌داده نشده داخل آب یا کیسه مرطوب از تغییر شکل خفیف ناشی از خشک‌شدن آکریل جلوگیری می‌کند.'],
    checkpoints: [
      {
        id: 'cd-rem-cp-1',
        title: 'نشستن پین انسیزال در صفر پس از تراش انتخابی و سلامت سطح بافتی',
        description: 'تراش انتخابی با BULL انجام شد، لبه مهروموم دست‌نخورده است و سطح بیرونی پالیش آینه‌ای دارد.',
        relatedStepIds: ['cd-rem-step-1', 'cd-rem-step-2', 'cd-rem-step-3'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'cd-rem-mk-1',
        title: 'سائیدن یا پالیش سطح بافتی داخل پروتز یا کوتاه‌کردن لبه مهروموم محیطی',
        cause: 'تلاش برای تمیزکردن ظاهر داخل پروتز با موتور یا فرز درشت.',
        whyItMatters: 'باعث از دست رفتن کامل گیر و مکش پروتز روی فک می‌شود.',
        prevention: 'برای تمیزکردن ذرات گچ از داخل سطح بافتی فقط از برس نرم یا اسکن بصری و برش صرفاً مهره‌های گچ تیز (Pearls) با سر کارور ریز استفاده کنید.',
        relatedStepIds: ['cd-rem-step-3'],
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'cd-rem-ev-1',
        title: 'دقت اکلوژن اصلاح‌شده، جلای سطح بیرونی و ایمنی سطح بافتی',
        acceptanceThreshold: 'پین روی صفر، تماس دوطرفه متقارن، لبه گرد و مهروموم شده و پالیش براق بیرونی.',
        rejectionCriteria: 'پالیش خوردن دندان‌ها و محو آناتومی، آسیب به سطح بافتی یا اکلوژن نامتوازن.',
        referenceIds: ['ref-zarb-boucher-13e'],
      },
    ],
    deliverables: [
      {
        id: 'cd-rem-del-1',
        title: 'دست‌دندان کامل بالا و پایین پالیش و تنظیم‌شده نهایی',
        description: 'تحویل پروتزهای پالیش‌شده درون ظرف تمیز و مرطوب به استاد.',
        requiredCount: 1,
        criteria: ['پالیش براق بدون خراش', 'سلامت کامل لبه فلنج', 'تاییدیه توازن اکلوژن'],
        isMandatory: true,
        relatedStepIds: ['cd-rem-step-1', 'cd-rem-step-2', 'cd-rem-step-3'],
      },
    ],
    keywords: ['Lab Remount', 'تراش انتخابی', 'قانون BULL', 'پالیش پروتز', 'Deflasking', 'سطح بافتی'],
    images: ['img-cand-043-selective-grinding', 'img-p4-cd-finished-complete-denture', 'img-p4-cd-balanced-occlusion-curves'],
    referenceIds: ['ref-zarb-boucher-13e', 'ref-phillips-13e'],
    relatedTaskIds: ['cd-flasking-acryl-processing', 'cd-facebow-articulator-mounting', 'cd-posterior-palatal-seal'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
];
