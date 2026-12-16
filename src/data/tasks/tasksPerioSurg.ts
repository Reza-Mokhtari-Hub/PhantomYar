import type { PracticalTask } from '@/src/types/content';

/**
 * Practical phantom exercises for:
 * - 06. Periodontics (پریودانتیکس): 3 tasks
 * - 07. Oral Surgery (جراحی دهان): 3 tasks
 */
export const TASKS_PERIO_SURG: PracticalTask[] = [
  {
    id: 'perio-anatomy-charting',
    slug: 'periodontal-anatomy-probing-and-charting',
    categoryId: 'cat-periodontics',
    titleFa: 'آناتومی پریودنشیوم، اصول پروبینگ مدرج و ثبت چارت پریودنتال روی مدل',
    titleEn: 'Periodontal Anatomy, Pocket Probing Technique & Periodontal Charting',
    shortDescription:
      'شناخت اجزای پریودنشیوم و تفاوت عمق پروبینگ (PD) با سطح چسبندگی بالینی (CAL)، خواندن درجه‌بندی پروب‌های ویلیامز و UNC-15 و تکنیک گام‌برداری پروب در ۶ نقطه هر دندان.',
    fullIntroduction:
      'ارزیابی وضعیت بافت‌های نگهدارنده دندان در آزمایشگاه پره‌کلینیک با درک آناتومی سالکوس لثه‌ای، اپی‌تلیوم چسبنده (Junctional Epithelium)، لیگامان پریودنتال و استخوان آلوئول آغاز می‌شود. دانشجو با استفاده از پروب پریودنتال کند و مدرج، حرکت پیاده‌روی محیطی (Walking Stroke) و حفظ محور طولی را با نیروی ایمن ۲۰–۲۵ گرم تمرین می‌کند.',
    educationalRelevance:
      'تمیز دادن پروبینگ واقعی عمق پاکت از میزان تحلیل لثه و خواندن سریع میلی‌مترها در ناحیه بین‌دندانی (Col Area)، پایه معاینه پریودنتال و طرح درمان جرم‌گیری است.',
    difficulty: 'introductory',
    estimatedDuration: '۷۵ دقیقه',
    modelRequirement: 'مدل پریودانتیکس تایپودونت دارای لثه سیلیکونی نرم و شیارهای شبیه‌سازی‌شده (به همراه نمونه پاکت)',
    toothSpecification: 'دندان‌های قدامی و خلفی تایپودونت پریودانتیکس و برگه چارت پریودنتال ۶نقطه‌ای',
    learningObjectives: [
      'تفکیک ۴ جزء اصلی پریودنشیوم: لثه، لیگامان پریودنتال (PDL)، سمنتوم و استخوان آلوئول',
      'تشخیص درجه‌بندی پروب ویلیامز (۱-۲-۳-۵-۷-۸-۹-۱۰) و UNC-15 (تک‌میلی‌متری با نشانگرهای ۵، ۱۰، ۱۵)',
      'اجرای تکنیک Walking Stroke در ۶ نقطه هر دندان (MB، B، DB، ML، L، DL) با زاویه ۱۰ تا ۱۵ درجه در تماس بین‌دندانی',
      'محاسبه دقیق سطح چسبندگی بالینی (CAL) بر اساس عمق پاکت (PD) و فاصله CEJ تا مارجین لثه',
    ],
    prerequisites: ['آشنایی با موقعیت CEJ در گروه‌های مختلف دندانی', 'اصول ارگونومی و تکیه‌گاه انگشتی'],
    requiredInstruments: [
      'پروب پریودنتال مدرج (Williams یا UNC-15) و پروب فورکیشن نبرز (Nabers #2N)',
      'آینه دهانی سطح اول و سوند معاینه',
    ],
    requiredMaterials: ['مدل تایپودونت پریودانتیکس با ماسک لثه‌ای', 'فرم چارت پریودنتال'],
    instrumentIds: ['inst-periodontal-probe', 'inst-dental-mirror'],
    materialIds: ['mat-typodont-resin-teeth'],
    preparation: [
      'کالیبره‌کردن نیروی دست (حدود ۲۰–۲۵ گرم) با قرار دادن نوک پروب زیر ناخن خود بدون ایجاد درد.',
      'تنظیم سر فانتوم و ساعت کاری متناسب با ربع هدف و آماده کردن برگه چارت.',
    ],
    conceptualOverview:
      'در ناحیه زیر تماس بین‌دندانی، پروب نباید کاملاً عمودی بماند؛ بلکه به محض رسیدن به ناحیه تماس باید حدود ۱۰–۱۵ درجه به سمت خط وسط بین‌دندانی کج (Tilt) شود تا دقیقاً قله ناحیه Col زیر نقطه تماس را بسنجد.',
    sections: [
      {
        id: 'perio-ch-sec-cal',
        titleFa: 'تفاوت عمق پاکت (PD) و ازدست‌رفتن چسبندگی بالینی (CAL)',
        titleEn: 'Probing Depth vs. Clinical Attachment Loss (CAL)',
        content:
          'عمق پروبینگ فاصله مارجین آزاد لثه تا کف سالکوس/پاکت است، اما CAL فاصله ثابت CEJ تا کف پاکت را می‌سنجد. در هیپرتروفی لثه ممکن است PD بالا باشد اما CAL صفر باشد؛ برعکس در تحلیل لثه همراه با عقب‌رفتن مارجین، CAL از PD بیشتر است.',
        referenceIds: ['ref-carranza-13e'],
      },
    ],
    steps: [
      {
        id: 'perio-ch-step-1',
        order: 1,
        titleFa: 'بازبینی ساختارهای پریودنشیوم و خواندن خطوط پروب',
        titleEn: 'Periodontal Anatomy & Probe Calibration Reading',
        explanation:
          'انطباق لایه‌های سالکوس، CEJ، کرست استخوانی و الیاف لثه را روی نمودار آموزشی بررسی کنید و با خط‌کش میلی‌متری شیارهای پروب ویلیامز و UNC-15 را مرور نمایید.',
        substeps: [
          'تمرکز بر شکاف غیرمدرج ۴ و ۶ میلی‌متری در پروب ویلیامز تا هنگام خواندن عدد دچار خطای ۱ میلی‌متری نشوید.',
          'تمیز دادن پروب فورکیشن منحنی نبرز برای ارزیابی درگیری ریشه‌های مولرها.',
        ],
        importantNotes: ['در پروب ویلیامز اعداد ۴ و ۶ روی میله علامت‌گذاری نشده‌اند و بین ۳–۵ و ۵–۷ تخمین زده می‌شوند.'],
        qualityChecks: ['توانایی خواندن سریع تمام اعداد از ۱ تا ۱۰ روی پروب بدون مکث.'],
        imageIds: ['img-perio-anatomy-svg'],
        referenceIds: ['ref-carranza-13e'],
      },
      {
        id: 'perio-ch-step-2',
        order: 2,
        titleFa: 'گرفتن قلمی اصلاح‌شده (Modified Pen Grasp) و تنظیم تکیه‌گاه',
        titleEn: 'Modified Pen Grasp & Intraoral Fulcrum Setup',
        explanation:
          'پروب را با گریپ قلمی اصلاح‌شده بسیار سبک بین شست، اشاره و پد انگشت میانی نگه دارید و انگشت حلقه را روی دندان مجاور همان قوس مستقر سازید.',
        substeps: [
          'نگه‌داشتن انگشتان ریلکس تا حس لمسی انتهای پروب در برخورد با کف سالکوس مدل منتقل شود.',
          'تنظیم مچ دست هم‌راستای با ساعد هنگام تغییر بین باکال و لینگوال.',
        ],
        importantNotes: ['گرفتن محکم و فشرده پروب باعث از بین رفتن حس لمسی و پارگی سیلیکون لثه مدل می‌شود.'],
        qualityChecks: ['تکیه‌گاه محکم بر دندان مجاور و زاویه موازی شفت پروب با محور طولی دندان.'],
        imageIds: ['img-perio-anatomy-svg'],
        referenceIds: ['ref-carranza-13e'],
      },
      {
        id: 'perio-ch-step-3',
        order: 3,
        titleFa: 'اجرای حرکت گام‌برداری (Walking Stroke) در ۶ ناحیه دندان',
        titleEn: 'Circumferential Walking Stroke & 6-Point Measurement',
        explanation:
          'نوک پروب را به‌آرامی وارد سالکوس کرده و با حرکات کوتاه عمودی ۱–۲ میلی‌متری و گام‌های افقی ۱ میلی‌متری به دور تاج دندان بپیمایید و عمیق‌ترین عدد هر یک از ۶ بخش را ثبت کنید.',
        substeps: [
          'حفظ تماس مداوم پهلوی نوک پروب با سطح ریشه بدون بیرون آوردن کامل پروب بین گام‌ها.',
          'کج کردن جزئی ۱۰ تا ۱۵ درجه به زیر نقطه تماس در بخش‌های مزیوباکال و دیستوباکال.',
        ],
        importantNotes: ['هنگام پروبینگ زیر تماس، از زاویه زیاد (> ۱۵ درجه) که عدد کاذب بزرگ می‌دهد خودداری کنید.'],
        qualityChecks: ['تمام ۶ عدد (MB، B، DB، ML، L، DL) به‌درستی اندازه‌گیری و در چارت ثبت شده‌اند.'],
        imageIds: ['img-perio-anatomy-svg'],
        referenceIds: ['ref-carranza-13e'],
      },
      {
        id: 'perio-ch-step-4',
        order: 4,
        titleFa: 'اندازه‌گیری تحلیل لثه و محاسبه سطح چسبندگی بالینی (CAL)',
        titleEn: 'Gingival Recession Measurement & CAL Calculation',
        explanation:
          'فاصله مارجین لثه تا CEJ را ثبت کنید؛ اگر مارجین اپیکال‌تر از CEJ باشد عدد را به PD بیفزایید و اگر کرونال‌تر از CEJ باشد مقدار پوشش لثه‌ای را از PD کسر نمایید.',
        substeps: [
          'ثبت خونریزی هنگام پروبینگ (BOP فرضی روی سناریوی مدل) و درگیری فورکیشن با پروب نبرز.',
          'مقایسه چارت تکمیل‌شده با مقادیر مرجع مدل پریودانتیکس.',
        ],
        importantNotes: ['یکپارچه‌سازی ثبت PD و موقعیت مارجین لثه نسبت به CEJ، تصویر کامل تخریب یا سلامت پریودنتال را می‌سازد.'],
        qualityChecks: ['فرمول CAL در تمام دندان‌های سنجیده‌شده بدون خطای ریاضی محاسبه شده است.'],
        imageIds: ['img-perio-anatomy-svg'],
        referenceIds: ['ref-carranza-13e'],
      },
    ],
    checkpoints: [
      {
        id: 'perio-ch-cp-1',
        title: 'هم‌راستایی محور پروب با محور طولی ریشه در حین Walking Stroke',
        description: 'زاویه پروب در سطوح باکال/لینگوال موازی دندان و در پروگزیمال ۱۰–۱۵ درجه متمایل به Col است.',
        relatedStepIds: ['perio-ch-step-3'],
        referenceIds: ['ref-carranza-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'perio-ch-mk-1',
        title: 'بیرون کشیدن پروب بین هر نقطه و سوراخ‌کردن متوالی لبه لثه',
        cause: 'تکرار ضربه عمودی با بیرون آوردن پروب به جای حرکت پیمایشی پیوسته.',
        whyItMatters: 'باعث ترومای بافتی در بیمار و پاره شدن سریع ماسک لثه‌ای در فانتوم و جا انداختن پاکت‌های موضعی باریک می‌شود.',
        prevention: 'نوک پروب را همواره درون سالکوس نگه دارید و با گام‌های ۱ میلی‌متری بپیمایید.',
        relatedStepIds: ['perio-ch-step-3'],
        referenceIds: ['ref-carranza-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'perio-ch-ev-1',
        title: 'دقت چارت ۶نقطه‌ای، تسلط بر زاویه بین‌دندانی و صحت CAL',
        acceptanceThreshold: 'اختلاف حداکثر ±۱ م‌م با کلید استاندارد مدل و رعایت کامل گریپ قلمی و نیروی ایمن.',
        rejectionCriteria: 'زاویه افقی اشتباه در بین‌دندان یا خطا در خواندن اعداد ۴/۶ ویلیامز.',
        referenceIds: ['ref-carranza-13e'],
      },
    ],
    deliverables: [
      {
        id: 'perio-ch-del-1',
        title: 'فرم تکمیل‌شده چارت پریودنتال برای یک کوادرانت کامل مدل (شامل PD، Recession، CAL)',
        description: 'تحویل برگه چارت امضاشده پس از پروبینگ زنده روی سر فانتوم.',
        requiredCount: 1,
        criteria: ['ثبت کامل ۶ نقطه برای هر دندان', 'محاسبه دقیق CAL'],
        isMandatory: true,
        relatedStepIds: ['perio-ch-step-3', 'perio-ch-step-4'],
      },
    ],
    keywords: ['پروبینگ', 'چارت پریودنتال', 'ویلیامز', 'CAL', 'Periodontal Probe', 'Walking Stroke'],
    images: ['img-cand-057-perio-probing', 'img-perio-anatomy-svg'],
    referenceIds: ['ref-carranza-13e'],
    relatedTaskIds: ['perio-hand-scaling-curettes', 'perio-ultrasonic-maintenance', 'op-class-v-finishing-assessment'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  {
    id: 'perio-hand-scaling-curettes',
    slug: 'periodontal-hand-scaling-sickle-and-gracey-curettes',
    categoryId: 'cat-periodontics',
    titleFa: 'تکنیک جرم‌گیری دستی روی مدل فانتوم با اسکیلر داسی و کورت‌های گریسی و یونیورسال',
    titleEn: 'Hand Instrumentation: Sickle Scaler, Universal & Gracey Curette Scaling',
    shortDescription:
      'تمیز دادن اسکیلر داسی از کورت یونیورسال و ناحیه‌محور گریسی، تشخیص صحیح سطح برنده در کورت‌های گریسی، حفظ زاویه کاری ۷۰ تا ۸۰ درجه و اجرای ضربات پاک‌کننده با جرم مصنوعی.',
    fullIntroduction:
      'ابزارشناسی و کنترل حرکت قلم‌های دستی پریودنتال قلب آموزش پره‌کلینیک پریودانتیکس است. اسکیلر داسی با مقطع مثلثی و نوک تیز فقط برای جرم فوق‌لثه‌ای (Supragingival) طراحی شده، درحالی‌که کورت‌ها با نوک گرد و پشت منحنی برای دسترسی امن به نواحی زیرلثه‌ای و تسطیح ریشه استفاده می‌شوند.',
    educationalRelevance:
      'تشخیص لبه برنده فعال (Lower Cutting Edge) در کورت گریسی و تنظیم شینک انتهایی موازی سطح دندان (Terminal Shank Parallel) کلید پاک‌سازی کامل جرم مصنوعی بدون خراشیدن سمنتوم یا آسیب به لثه سیلیکونی است.',
    difficulty: 'intermediate',
    estimatedDuration: '۱۲۰ دقیقه',
    modelRequirement: 'تایپودونت پریو پوشیده‌شده با جرم مصنوعی (Artificial Calculus) در ناحیه سمان و لبه لثه',
    toothSpecification: 'دندان‌های قدامی و خلفی تایپودونت در نواحی مزیال، دیستال، باکال و لینگوال',
    learningObjectives: [
      'تفکیک دقیق اسکیلر داسی، کورت یونیورسال (Columbia 13/14) و سری کورت‌های گریسی (#1/2 قدامی، #7/8 سطوح باکال/لینگوال، #11/12 مزیال خلفی، #13/14 دیستال خلفی)',
      'تشخیص صحیح لبه برنده پایین‌تر (Lower Cutting Edge) در کورت گریسی با نگاه از نوک تیغه',
      'نگه‌داشتن یک‌سوم انتهایی تیغه (Terminal Third) چسبیده به سطح دندان و تنظیم زاویه ورود صفر درجه و زاویه کاری ۷۰–۸۰ درجه',
      'اجرای ضربه کوتاه و کنترل‌شده (Pull Stroke) با حرکت هماهنگ مچ و ساعد و حفظ تکیه‌گاه انگشتی محکم',
    ],
    prerequisites: ['آشنایی با پروبینگ و آناتومی ریشه/CEJ'],
    requiredInstruments: [
      'اسکیلر داسی (H6/H7 یا #204S)',
      'کورت یونیورسال (Columbia 13/14 یا 4R/4L)',
      'ست کورت‌های گریسی (#1/2، #7/8، #11/12، #13/14)، آینه دهانی و پروب اکتشافی (Explorer #11/12 ODU)',
    ],
    requiredMaterials: ['تایپودونت پریودانتیکس با جرم مصنوعی خشک‌شده روی ریشه', 'گاز تمیزکننده نوک قلم'],
    instrumentIds: ['inst-sickle-curette', 'inst-dental-mirror', 'inst-explorer'],
    materialIds: ['mat-prophy-paste-disclosing', 'mat-typodont-resin-teeth'],
    preparation: [
      'اعمال لاک یا جرم مصنوعی روی سطوح مزیال، دیستال و باکولینگوال ریشه‌های دندان منتخب پیش از جلسه.',
      'قراردادن درست کل ست قلم‌ها به ترتیب شماره و چک بصری زاویه تیغه‌ها زیر نور.',
    ],
    conceptualOverview:
      'قانون طلایی کورت گریسی: شینک انتهایی (Terminal Shank) را موازی سطح دندان موردنظر قرار دهید؛ لبه‌ای که پایین‌تر و رو به زمین است (یا وقتی تیغه رو به بالا باشد، لبه بیرونی‌تر)، لبه برنده فعال محسوب می‌شود و زاویه ذاتی ۷۰ درجه به خودی خود برقرار می‌گردد.',
    sections: [
      {
        id: 'perio-sc-sec-gracey',
        titleFa: 'راهنمای کاربرد ناحیه‌ای کورت‌های گریسی (Area-Specific Curettes)',
        titleEn: 'Area-Specific Gracey Curette Selection',
        content:
          'کورت #1/2 و #3/4 برای دندان‌های قدامی، #5/6 برای قدامی و پرمولرها، #7/8 و #9/10 برای سطوح مستقیم باکال و لینگوال خلفی، #11/12 برای سطوح مزیال دندان‌های خلفی و #13/14 برای سطوح دیستال دندان‌های خلفی طراحی شده‌اند.',
        referenceIds: ['ref-carranza-13e'],
      },
    ],
    steps: [
      {
        id: 'perio-sc-step-1',
        order: 1,
        titleFa: 'تمیز دادن اسکیلر، کورت یونیورسال و کورت گریسی و تشخیص لبه برنده',
        titleEn: 'Instrument Identification & Active Cutting Edge Verification',
        explanation:
          'هر دو سر یک کورت گریسی را کنار سطح دندان بگیرید و ببینید کدام سر به‌درستی شینک انتهایی را موازی محور طولی دندان قرار می‌دهد و از طریق نگاه بصری لبه پایین‌تر را به‌عنوان لبه برنده بشناسید.',
        substeps: [
          'مقایسه سطح مقطع مثلثی اسکیلر (دو لبه برنده) با مقطع نیم‌دایره‌ای کورت (یک لبه فعال در گریسی و دو لبه در یونیورسال).',
          'چک عدم ورود اسکیلر داسی نوک‌تیز به زیر لبه لثه مدل.',
        ],
        importantNotes: ['در صورت قراردادن سر اشتباه کورت #11/12 در دیستال مولر، کمان شینک به دندان قدامی برخورد کرده و تیغه برعکس می‌نشیند.'],
        qualityChecks: ['تشخیص بی‌خطای لبه برنده و کاربرد هر شماره کورت روی دندان‌های مدل.'],
        imageIds: ['img-p4-inst-gracey-curettes', 'img-perio-angulation-svg'],
        referenceIds: ['ref-carranza-13e'],
      },
      {
        id: 'perio-sc-step-2',
        order: 2,
        titleFa: 'جرم‌گیری فوق‌لثه‌ای و بین‌دندانی با اسکیلر داسی (Sickle Scaler)',
        titleEn: 'Supragingival Calculus Removal with Sickle Scaler',
        explanation:
          'یک‌سوم انتهایی تیغه اسکیلر را با زاویه ۷۰ تا ۸۰ درجه درست زیر پله جرم فوق‌لثه‌ای قرار دهید، انگشت حلقه را محکم روی سطح اکلوزال مجاور تکیه دهید و با چرخش یک‌پارچه مچ-ساعد جرم را بکنید.',
        substeps: [
          'نگهداری نوک تیز اسکیلر به‌طور کامل چسبیده به سطح دندان تا داخل لثه سیلیکونی فرونرود.',
          'اجرای ضربه‌های کوتاه و کنترل‌شده از اپیکال به کرونال.',
        ],
        importantNotes: ['حرکت جرم‌گیری نباید صرفاً با خم و راست کردن انگشتان انجام شود (Finger Flexing موجب خستگی مفرط و تاندونیت می‌شود).'],
        qualityChecks: ['حذف جرم مصنوعی فوق‌لثه‌ای بدون ایجاد خط و خش روی رزین تاج یا بریدگی لثه.'],
        imageIds: ['img-perio-angulation-svg'],
        referenceIds: ['ref-carranza-13e'],
      },
      {
        id: 'perio-sc-step-3',
        order: 3,
        titleFa: 'جرم‌گیری زیرلثه‌ای سطح باکال/لینگوال و مزیال/دیستال با کورت گریسی',
        titleEn: 'Subgingival Scaling with Gracey Curettes (#7/8, #11/12, #13/14)',
        explanation:
          'تیغه کورت گریسی را با زاویه صفر درجه (بسته) وارد سالکوس کرده تا به کف پاکت یا زیر جرم برسید؛ سپس زاویه کاری را به ۷۰–۸۰ درجه باز کنید و با ضربه‌های روی‌هم‌افتاده (Overlapping Strokes) جرم را خارج نمایید.',
        substeps: [
          'استفاده از گریسی #11/12 از لاین انگل باکال/لینگوال به سمت وسط تماس مزیال (پیچاندن مداوم دسته بین انگشتان حین عبور از زاویه خطی دندان).',
          'استفاده از گریسی #13/14 برای سطوح دیستال خلفی با تکیه‌گاه پایدار و کشش کنترل‌شده.',
        ],
        importantNotes: ['فراموش‌کردن چرخاندن دسته (Rolling the Handle) در زوایای خطی دندان، باعث می‌شود نوک تیز لبه کورت در لثه فروبرود.'],
        qualityChecks: ['پاکسازی کامل جرم در سطوح مزیال و دیستال و یکپارچگی کامل لبه لثه سیلیکونی مدل.'],
        imageIds: ['img-p5-svg-perio-subgingival', 'img-perio-angulation-svg'],
        referenceIds: ['ref-carranza-13e'],
      },
      {
        id: 'perio-sc-step-4',
        order: 4,
        titleFa: 'ارزیابی صافی ریشه با سوند #11/12 و مقایسه تطبیق تیغه',
        titleEn: 'Tactile Calculus Detection & Root Smoothness Verification',
        explanation:
          'پس از شستن ذرات جرم مصنوعی، با سوند اکتشافی ODU #11/12 تمام سطوح ریشه را از نظر زبری یا خرده‌جرم باقی‌مانده بررسی کنید و در صورت لزوم نواحی باقی‌مانده را تکرار نمایید.',
        substeps: [
          'بررسی دقیق خط لاین انگل‌ها و ناحیه فورکیشن (پهن‌ترین کانون‌های جا ماندن جرم).',
          'پاک‌کردن نهایی ابزار و بررسی عدم آسیب به سطح سمان تایپودونت.',
        ],
        importantNotes: ['چشم می‌تواند خطا کند، اما حس لمس با سوند باریک #11/12 کوچک‌ترین پله جرم زیرلثه‌ای را نشان می‌دهد.'],
        qualityChecks: ['عدم وجود جرم قابل لمس با سوند و صاف بودن یکنواخت ریشه مدل.'],
        imageIds: ['img-p5-wm-perio-probing-sites'],
        referenceIds: ['ref-carranza-13e'],
      },
    ],
    checkpoints: [
      {
        id: 'perio-sc-cp-1',
        title: 'موازی بودن شینک انتهایی کورت گریسی با سطح هدف و تکیه‌گاه محکم',
        description: 'زاویه کاری ۷۰–۸۰ درجه و ورود بسته صفر درجه در زیر لثه به‌درستی اجرا شد.',
        relatedStepIds: ['perio-sc-step-3'],
        referenceIds: ['ref-carranza-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'perio-sc-mk-1',
        title: 'قرار دادن پشت تیغه رو به دندان یا انتخاب زاویه بیش از ۹۰ درجه',
        cause: 'عدم شناخت لبه پایین‌تر در گریسی یا بازکردن زیاد تیغه در سالکوس.',
        whyItMatters: 'زاویه باز (> ۹۰ درجه) بافت نرم لثه را می‌برد و زاویه بسته (< ۴۵ درجه) روی جرم سر می‌خورد و جرم را صیقلی می‌کند (Burnished Calculus).',
        prevention: 'همواره شینک انتهایی را موازی سطح دندان ببینید و پیش از کشیدن تیغه، زاویه ۷۰–۸۰ درجه را برقرار سازید.',
        relatedStepIds: ['perio-sc-step-1', 'perio-sc-step-3'],
        referenceIds: ['ref-carranza-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'perio-sc-ev-1',
        title: 'حذف کامل جرم مصنوعی و حفظ کامل سلامت بافت لثه فانتوم',
        acceptanceThreshold: 'پاک‌شدن کامل جرم در تمام سطوح (ازجمله پروگزیمال) بدون بریدگی لثه سیلیکونی یا خط‌افتادگی عمیق ریشه.',
        rejectionCriteria: 'بریدگی شدید لثه، جا ماندن جرم در لاین انگل‌ها یا استفاده از گریسی معکوس.',
        referenceIds: ['ref-carranza-13e'],
      },
    ],
    deliverables: [
      {
        id: 'perio-sc-del-1',
        title: 'کوادرانت تایپودونت جرم‌گیری‌شده و ارزیابی‌شده زیر نظر استاد بخش',
        description: 'تحویل مدل جرم‌گیری‌شده برای بررسی لمسی با سوند و معاینه آسیب لثه.',
        requiredCount: 1,
        criteria: ['پاکسازی کامل جرم مصنوعی', 'سلامت کامل لثه مدل', 'ارائه کورت‌های درست سر میز'],
        isMandatory: true,
        relatedStepIds: ['perio-sc-step-3', 'perio-sc-step-4'],
      },
    ],
    comparisonTable: {
      titleFa: 'مقایسه ساختاری و کاربردی قلم‌های دستی اصلی پریودانتیکس',
      headers: ['ابزار', 'مقطع و نوک تیغه', 'زاویه تیغه به شینک', 'کاربرد اصلی در فانتوم'],
      rows: [
        ['اسکیلر داسی (Sickle)', 'مثلثی، نوک تیز، دو لبه برنده', '۹۰ درجه', 'فقط جرم فوق‌لثه‌ای و بین‌دندانی کرونالی'],
        ['کورت یونیورسال', 'نیم‌دایره، نوک گرد، دو لبه برنده', '۹۰ درجه', 'فوق‌لثه‌ای و زیرلثه‌ای تمام نواحی (با کج کردن شینک)'],
        ['کورت گریسی (Gracey)', 'نیم‌دایره، نوک گرد، یک لبه فعال', '۷۰ درجه (خودکار)', 'ناحیه‌محور زیرلثه‌ای دقیق (#7/8 باکال/لینگوال، #11/12 مزیال، #13/14 دیستال)'],
      ],
    },
    keywords: ['کورت گریسی', 'اسکیلر داسی', 'جرم گیری', 'Gracey', 'Sickle Scaler', 'Angulation'],
    images: ['img-cand-058-gracey-scaling', 'img-p4-inst-gracey-curettes', 'img-perio-angulation-svg', 'img-perio-anatomy-svg'],
    referenceIds: ['ref-carranza-13e'],
    relatedTaskIds: ['perio-anatomy-charting', 'perio-ultrasonic-maintenance'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  {
    id: 'perio-ultrasonic-maintenance',
    slug: 'periodontal-ultrasonic-scaling-and-instrument-sharpening',
    categoryId: 'cat-periodontics',
    titleFa: 'اصول جرم‌گیری اولتراسونیک، پولیشینگ با رابرکاپ و تیز کردن قلم‌های پریو',
    titleEn: 'Ultrasonic Scaling Simulation, Rubber-Cup Polishing & Instrument Sharpening',
    shortDescription:
      'شناخت قلم‌های پیزوالکتریک و مگنتواستریکتیو و سطوح فعال نوک قلم، کاربرد ایمن بدون فشار نوک به دندان، پروفیلاکسی با رابرکاپ و اصول تیز کردن کورت با سنگ تیزکننده.',
    fullIntroduction:
      'در کنار ابزار دستی، جرم‌گیر اولتراسونیک با لرزش میکروویبره‌کننده (۲۰ تا ۴۵ هزار هرتز) و جریان آب خنک‌کننده و کاویتاسیون کار می‌کند. همچنین کندشدن لبه کورت‌ها مهم‌ترین عامل آسیب به دست اپراتور و ناتوانی در کندن جرم است؛ ازاین‌رو مهارت تیزکردن استاندارد با سنگ آرکانزاس یا سرامیک اهمیت حیاتی دارد.',
    educationalRelevance:
      'تماس دادن عمودی نوک قلم اولتراسونیک به سطح دندان باعث ایجاد گودال روی مینا و سمان مدل می‌شود؛ درحالی‌که قراردادن کنار ۲–۳ میلی‌متر انتهایی قلم با زاویه ۰ تا ۱۵ درجه بیشترین راندمان را دارد.',
    difficulty: 'intermediate',
    estimatedDuration: '۹۰ دقیقه',
    modelRequirement: 'یونیت دارای اسکیلر اولتراسونیک و هندپیس سرعت پایین + سنگ تیزکننده کورت + بلوک تست تیزبودن (پلاستیکی)',
    toothSpecification: 'دندان‌های تایپودونت با جرم/پلاک مصنوعی رنگی و کورت کند تمرینی',
    learningObjectives: [
      'تفکیک الگوی حرکت خطی قلم پیزوالکتریک (پهلو فعال) و بیضوی مگنتواستریکتیو و اجتناب مطلق از تماس عمودی نوک قلم (Point-to-Tooth)',
      'تنظیم دوز آب کافی (اسپری مه ظریف) و کنترل توان خروجی متناسب با جرم',
      'اجرای پولیشینگ با رابرکاپ نرم و خمیر پروفیلاکسی در سرعت پایین با حرکت دایره‌ای متناوب جهت پیشگیری از گرمای مخرب',
      'تیز کردن کورت با حفظ زاویه داخلی ۷۰ تا ۸۰ درجه بین سطح رویی تیغه و سنگ تیزکننده (تکنیک Moving Stone یا Moving Instrument)',
    ],
    prerequisites: ['آشنایی با آناتومی کورت و اسکیلر دستی'],
    requiredInstruments: [
      'قلم اولتراسونیک آزمایشگاهی (تنظیم جریان آب و ساکشن سر فانتوم)',
      'آنگل سرعت پایین + پروفی‌کاپ لاستیکی (Rubber Cup)',
      'سنگ تیزکننده دندانی (Arkansas / India / Ceramic Stone) و میله تست پلاستیکی (Plastic Test Stick)',
    ],
    requiredMaterials: ['خمیر پروفیلاکسی و آشکارساز پلاک', 'آب یا روانکار مخصوص سنگ تیزکننده'],
    instrumentIds: ['inst-sickle-curette', 'inst-high-low-handpiece', 'inst-dental-mirror'],
    materialIds: ['mat-prophy-paste-disclosing', 'mat-typodont-resin-teeth'],
    preparation: [
      'پوشیدن کامل تجهیزات حفاظت فردی (به‌ویژه شیلد صورت/عینک و ماسک به دلیل آئروسل شدید اولتراسونیک).',
      'راه‌اندازی ساکشن پرحجم (HVE) در دهان فانتوم پیش از فشردن پدال اولتراسونیک.',
    ],
    conceptualOverview:
      'در تیزکردن کورت باید شکل نیم‌دایره‌ای پشت تیغه و انحنای کل لبه حفظ شود و زاویه بین سنگ و سطح رویی تیغه (Lateral Surface to Stone) تقریباً ۱۰ تا ۲۰ درجه از خط عمود (معادل زاویه ۷۰–۸۰ درجه لبه برنده) نگه داشته شود.',
    sections: [
      {
        id: 'perio-us-sec-tips',
        titleFa: 'سطوح فعال و غیرفعال نوک قلم اولتراسونیک',
        titleEn: 'Ultrasonic Tip Adaptation & Power Calibration',
        content:
          'در قلم‌های پیزوالکتریک فقط دو سطح جانبی نوک قلم دارای لرزش خطی کارآمد هستند و استفاده از پشت یا قوس قدامی قلم ضربات کوبنده مخرب تولید می‌کند. نوک تیز قلم هرگز عمود بر مینا قرار نمی‌گیرد و حرکت مداوم «پاک‌کن‌مانند» با فشار بسیار سبک الزامی است.',
        referenceIds: ['ref-carranza-13e'],
      },
    ],
    steps: [
      {
        id: 'perio-us-step-1',
        order: 1,
        titleFa: 'تنظیم اولتراسونیک، جریان آب خنک‌کننده و ساکشن آزمایشگاهی',
        titleEn: 'Ultrasonic Unit Calibration, Water Flow & Aerosol Control',
        explanation:
          'سرقلم را با آچار مخصوص محکم ببندید، قدرت را در محدوده متوسط-کم تنظیم کنید و میزان جریان آب را طوری باز کنید که مه پودری خنک‌کننده بدون چکه شدید ایجاد شود.',
        substeps: [
          'بررسی سلامت طول نوک قلم با کارت سایش (Tip Wear Card)؛ قلمی که بیش از ۲ میلی‌متر کوتاه شده باشد حدود ۵۰٪ کارایی خود را از دست می‌دهد.',
          'اجرای آب‌گیری کوتاه خط لوله (Flushing) برای خروج حباب‌های هوا.',
        ],
        importantNotes: ['کار با قلم اولتراسونیک بدون جریان آب کافی باعث داغ‌شدن مفرط دندان مدل/طبیعی و ذوب شدن رزین تایپودونت می‌شود.'],
        qualityChecks: ['پاشش آب پیوسته، نبود نشتی از بدنه قلم و سفت بودن نوک سرجای خود.'],
        imageIds: ['img-p5-wm-perio-calculus-clinical', 'img-p4-perio-ultrasonic-tip-zones'],
        referenceIds: ['ref-carranza-13e'],
      },
      {
        id: 'perio-us-step-2',
        order: 2,
        titleFa: 'جرم‌گیری با زاویه ۰ تا ۱۵ درجه پهلو قلم روی دندان‌های مدل',
        titleEn: 'Ultrasonic Lateral Tip Adaptation (0–15° Angulation)',
        explanation:
          'پهلوی ۲–۳ میلی‌متر انتهایی قلم را موازی سطح دندان (زاویه ۰–۱۵ درجه) با حرکات پیوسته و بسیار سبک شبیه مدادپاک‌کن روی جرم مصنوعی حرکت دهید و هرگز در یک نقطه مکث نکنید.',
        substeps: [
          'پوشش نظام‌مند سطوح باکال، لینگوال و پروگزیمال بدون توقف نوک بر روی مینا.',
          'مکث کوتاه برای ساکشن آب جمع‌شده در دهان فانتوم.',
        ],
        importantNotes: ['در تایپودونت رزینی، فشار زیاد قلم اولتراسونیک به سرعت شیار دائمی در سطح دندان ایجاد می‌کند.'],
        qualityChecks: ['حذف جرم مصنوعی بدون هیچ‌گونه حفره یا سوختگی روی دندان تایپودونت.'],
        imageIds: ['img-p4-perio-ultrasonic-scaling-demo', 'img-p5-wm-perio-calculus-clinical'],
        referenceIds: ['ref-carranza-13e'],
      },
      {
        id: 'perio-us-step-3',
        order: 3,
        titleFa: 'پولیش تاج دندان‌ها با رابرکاپ و خمیر پروفیلاکسی',
        titleEn: 'Selective Rubber-Cup Polishing',
        explanation:
          'مقدار کمی خمیر پروفیلاکسی داخل کاپ لاستیکی قرار دهید، در سرعت پایین آنگل و با حرکات کوتاه و متناوب ضربه‌ای (Patting / Dabbing) از سرویکال به سمت اکلوزال سطوح تاج را پاک و صاف کنید.',
        substeps: [
          'باز کردن ملایم لبه کاپ لاستیکی در ناحیه سرویکال بدون چرخش سریع و طولانی در یک نقطه.',
          'شستشوی کامل خمیر با پوآر آب و بررسی تمیزی سطوح با آشکارساز رنگ.',
        ],
        importantNotes: ['توقف کاپ چرخان در یک نقطه موجب بالا رفتن سریع دما و آسیب به مینای تاج/پالپ می‌شود.'],
        qualityChecks: ['حذف کامل رنگ‌دانه مصنوعی و براق شدن یکنواخت تاج دندان‌ها.'],
        imageIds: ['img-perio-anatomy-svg'],
        referenceIds: ['ref-carranza-13e'],
      },
      {
        id: 'perio-us-step-4',
        order: 4,
        titleFa: 'تیز کردن استاندارد کورت با سنگ تیزکننده و تست روی میله تست پلاستیکی',
        titleEn: 'Curette Sharpening & Plastic Test Stick Verification',
        explanation:
          'سطح رویی (Face) کورت را کاملاً افقی و موازی زمین نگه دارید؛ سنگ تیزکننده را در زاویه ساعت ۱۱ (یا ۱ برای سمت مخالف) حدود ۱۰۵–۱۱۰ درجه نسبت به سطح رویی کورت (یعنی زاویه داخلی ۷۰–۸۰ درجه لبه) با حرکات عمودی بالا و پایین حرکت دهید و با آخرین حرکت به سمت پایین تمام کنید.',
        substeps: [
          'دور زدن انحنای نوک کورت در حین تیز کردن برای حفظ شکل گرد انتها.',
          'تست تیزی با کشیدن ملایم لبه روی میله تست پلاستیکی: باید صدای تق/چسبندگی (Bite) و لایه نازک تراش پلاستیک دیده شود، نه سر خوردن.',
        ],
        importantNotes: ['پایان دادن حرکت سنگ به سمت بالا روی لبه، پلیسه فلزی (Wire Edge) به جای لبه برنده می‌سازد.'],
        qualityChecks: ['تیزی یکنواخت در کل طول تیغه بدون پهن‌شدن یا نوک‌تیزشدن انتهای کورت.'],
        imageIds: ['img-p4-perio-gracey-areas-sharpening', 'img-m35-059-sharpening-test-stick', 'img-p2-059-arkansas-stone', 'img-p2-059-plastic-test-stick-svg'],
        referenceIds: ['ref-carranza-13e'],
      },
    ],
    checkpoints: [
      {
        id: 'perio-us-cp-1',
        title: 'تست موفقیت لبه کورت تیزشده روی میله تست پلاستیکی',
        description: 'تیغه با زاویه استاندارد به میله تست پلاستیکی گیر می‌کند و تراش ظریف می‌گیرد، نه لغزش.',
        relatedStepIds: ['perio-us-step-4'],
        referenceIds: ['ref-carranza-13e'],
      },
    ],
    commonMistakes: [
      {
        id: 'perio-us-mk-1',
        title: 'عمود گرفتن نوک قلم اولتراسونیک بر سطح دندان',
        cause: 'نگهداشتن قلم مثل اسکیلر دستی برای کندن تکه‌های سخت جرم.',
        whyItMatters: 'موجب خرد شدن رزین دندان مدل و آسیب شدید مینای طبیعی در بیمار می‌شود.',
        prevention: 'همواره پهلوی ۱–۳ م‌م انتهایی قلم را با زاویه ۰–۱۵ درجه به موازات سطح دندان حرکت دهید.',
        relatedStepIds: ['perio-us-step-2'],
        referenceIds: ['ref-carranza-13e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'perio-us-ev-1',
        title: 'رعایت زاویه پهلویی اولتراسونیک، پولیش ایمن و حفظ شکل گرد نوک کورت پس از تیزکاری',
        acceptanceThreshold: 'مدل عاری از آسیب قلم و جرم + کورت دارای لبه برنده استاندارد و نوک گرد بدون پلیسه.',
        rejectionCriteria: 'خطوط حکاکی‌شده اولتراسونیک روی دندان یا تیز شدن بیش‌ازحد و نوک‌پیکانی شدن کورت.',
        referenceIds: ['ref-carranza-13e'],
      },
    ],
    deliverables: [
      {
        id: 'perio-us-del-1',
        title: 'مدل تایپودونت جرم‌گیری و پولیش‌شده به همراه کورت تیزشده و تست میله آکریلیک',
        description: 'تحویل مدل تمیز و تست عملی تیزی کورت در حضور استاد.',
        requiredCount: 1,
        criteria: ['پاکسازی کامل رنگ پلاک', 'گازگرفتن لبه کورت روی میله آکریلیک'],
        isMandatory: true,
        relatedStepIds: ['perio-us-step-2', 'perio-us-step-4'],
      },
    ],
    keywords: ['اولتراسونیک', 'پروفیلاکسی', 'تیز کردن کورت', 'Ultrasonic', 'Sharpening'],
    images: ['img-cand-196-inst-ultrasonic-scaler', 'img-b7-059-perio-rubber-prophy-cup', 'img-p5-wm-perio-calculus-clinical', 'img-p4-perio-ultrasonic-scaling-demo', 'img-p4-perio-gracey-areas-sharpening', 'img-m35-059-sharpening-test-stick', 'img-p2-059-arkansas-stone', 'img-p2-059-plastic-test-stick-svg'],
    referenceIds: ['ref-carranza-13e'],
    relatedTaskIds: ['perio-hand-scaling-curettes', 'ic-ppe-hand-hygiene'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  // =========================================================
  // 07. ORAL SURGERY
  // =========================================================
  {
    id: 'os-asepsis-instruments',
    slug: 'oral-surgery-instrument-recognition-and-biomechanics',
    categoryId: 'cat-oral-surgery',
    titleFa: 'شناخت ابزارهای جراحی دهان، چیدمان سینی استریل و اصول مکانیک الواتور و فورسپس',
    titleEn: 'Oral Surgery Instrument Identification, Sterile Setup & Biomechanical Principles',
    shortDescription:
      'تفکیک انواع فورسپس‌های قدامی و خلفی بالا و پایین، الواتورهای مستقیم و کرایر، پریواستئال مولت، سوزن‌گیر، اسکالپل و اصول علمی دست‌گیری و تکیه‌گاه‌گذاری بدون آسیب به دندان مجاور.',
    fullIntroduction:
      'جراحی ایمن در دهان بر شناخت دقیق ابزار تخصصی، نگهداری اصولی (Palm Grasp و Thumb-in-Ring Grasp)، کاربرد اهرم کنترل‌شده و برقراری زنجیره آسپسیس در میز جراحی استوار است. این تمرین دانشجو را پیش از شبیه‌سازی کشیدن دندان یا بخیه، به تسلط کامل بر ارگونومی و عملکرد مکانیکی ست کامل جراحی می‌رساند.',
    educationalRelevance:
      'انتخاب فورسپس نامناسب یا قرار دادن تکیه‌گاه الواتور روی تاج دندان مجاور، از شایع‌ترین علل شکستن تاج یا لق‌کردن ناخواسته دندان کناری در تمرین‌های آزمایشگاهی است.',
    difficulty: 'introductory',
    estimatedDuration: '۷۵ دقیقه',
    modelRequirement: 'ست کامل ابزار جراحی دهان روی سینی استریل آموزشی + شان پارچه‌ای/کاغذی',
    toothSpecification: 'آشنایی تطبیقی منقار فورسپس‌ها با دندان‌های ماگزیلا و مندیبل روی کست کامل',
    learningObjectives: [
      'چیدمان استاندارد سینی جراحی (دسته تیغ #3 با تیغه #15، پریواستئال مولت #9، هموستات، رانژور، کورت، سوزن‌گیر و قیچی)',
      'تفکیک فورسپس‌های فک بالا (زاویه منقار هم‌راستا با دسته، مانند #150 یونیورسال، #18R/#18L با زبانه باکالی دوپیک) از فک پایین (زاویه ۹۰ درجه بین دسته و منقار، مانند #151، #17، #23 Cowhorn)',
      'توضیح ۳ اصل مکانیکی الواتور (اهرم نوع اول، گوه Wedge و چرخ و محور Wheel & Axle) و کاربرد تکیه‌گاه استخوانی',
      'اجرای تکنیک محافظتی دست مقابل (Protecting Finger Guard) حین گرفتن الواتور با انگشت اشاره روی شینک',
    ],
    prerequisites: ['آشنایی مقدماتی با اصول کنترل عفونت و بسته‌های استریل'],
    requiredInstruments: [
      'ست فورسپس‌های اصلی بالا و پایین (#150، #151، #18R/L، #23، #69 ریشه)',
      'الواتورهای مستقیم (Straight #301 / #34)، الواتورهای مثلثی (Cryer)، پریواستئال مولت #9، هموستات و سوزن‌گیر',
    ],
    requiredMaterials: ['شان میز کار آموزشی، مدل آناتومیک فک با ریشه دندان‌های مختلف برای تطبیق منقار'],
    instrumentIds: ['inst-extraction-forceps', 'inst-elevators-periosteal', 'inst-needle-holder-scissors'],
    materialIds: ['mat-ppe-barriers', 'mat-typodont-resin-teeth'],
    preparation: [
      'باز کردن بسته آموزشی با رعایت تکنیک عدم تماس با ناحیه استریل داخلی شان.',
      'دسته‌بندی ابزارها به ترتیب زمان مصرف در عمل روی میز سینی از راست به چپ (یا برعکس متناسب با دست اپراتور).',
    ],
    conceptualOverview:
      'تفاوت فورسپس بالا و پایین در یک نگاه: در فورسپس‌های ماگزیلا منقار و دسته تقریباً در یک خط مستقیم (یا با خمیدگی خفیف سرنیزه‌ای در خلف) هستند؛ در فورسپس‌های مندیبل منقار با زاویه حدود ۹۰ درجه نسبت به دسته قرار دارد. زبانه نوک‌تیز (Pointed Beak) همیشه به سمت فورکیشن باکالی/لینگوال ریشه دوتایی می‌رود.',
    sections: [
      {
        id: 'os-as-sec-biomech',
        titleFa: 'اصول سه گانه الواتور و ممنوعیت تکیه‌گاه روی دندان مجاور',
        titleEn: 'Mechanical Principles of Dental Elevators',
        content:
          'تیغه مقعر الواتور با اصل «گوه» بین ریشه و دیواره آلوئولار فشار وارد می‌کند، با اصل «اهرم» روی استخوان کرست آلوئول می‌چرخد و در الواتور مثلثی کرایر با اصل «چرخ و محور» ریشه را بالا می‌آورد. تکیه‌گاه هرگز نباید دندان مجاور باشد مگراین‌که آن دندان نیز قرار است کشیده شود.',
        referenceIds: ['ref-hupp-7e'],
      },
    ],
    steps: [
      {
        id: 'os-as-step-1',
        order: 1,
        titleFa: 'چیدمان منظم سینی جراحی بر اساس ترتیب کاربرد',
        titleEn: 'Organizing the Basic Oral Surgery Instrument Tray',
        explanation:
          'ابزارهای برش و کنارزدن (اسکالپل، پریواستئال #9)، ابزارهای لوکساسیون و کشیدن (الواتورها و فورسپس)، ابزارهای تمیزسازی استخوان و حفره (فایل استخوانی، کورت حفره آلوئولار) و ابزارهای بستن زخم (هموستات، آدسون، سوزن‌گیر، قیچی) را ردیف کنید.',
        substeps: [
          'بررسی نام و کاربرد دقیق هر یک از ابزارهای فرعی (مانند رانژور برای بریدن لبه‌های تیز استخوان و کورت لوکاس برای پاکسازی حفره).',
          'چک عملکرد قفل رچت سوزن‌گیر و هموستات.',
        ],
        importantNotes: ['هرگز تیغه اسکالپل را با انگشتان روی دسته قرار ندهید؛ همواره از هموستات یا سوزن‌گیر برای نصب و برداشت تیغه استفاده کنید.'],
        qualityChecks: ['چیدمان سینی استاندارد، مرتب و بدون وجود ابزار بدون کاربرد یا اشتباه است.'],
        imageIds: ['img-os-forceps-set'],
        referenceIds: ['ref-hupp-7e'],
      },
      {
        id: 'os-as-step-2',
        order: 2,
        titleFa: 'تطبیق تخصصی منقار فورسپس‌ها با دندان‌های ماگزیلا و مندیبل',
        titleEn: 'Matching Forceps Beak Geometry to Arch Anatomy',
        explanation:
          'تمام فورسپس‌های ست را بردارید و منقار هر یک را روی تاج و سرویکس دندان متناظر در مدل فک آزمایش کنید؛ تشخیص دهید منقار #18R با #18L یا منقار Cowhorn #23 چگونه روی فورکیشن می‌نشیند.',
        substeps: [
          'تمیز دادن فورسپس‌های قدامی بالا (دسته صاف، منقار متقارن) از یونیورسال #150 (خم خفیف Sشکل).',
          'تشخیص جهت منقار مولرهای بالا: طرف دارای زبانه نوک‌تیز روی فورکیشن باکال (بین دو ریشه باکالی) و طرف پهن‌تر گرد روی تک‌ریشه پالاتال می‌نشیند.',
        ],
        importantNotes: ['فورسپس یونیورسال #151 ویژه فک پایین دارای انحنای ۹۰ درجه بین دسته و منقار متقارن است.'],
        qualityChecks: ['تطبیق صددرصد فورسپس‌ها با گروه‌های دندانی چپ، راست، بالا و پایین بدون خطا.'],
        imageIds: ['img-os-forceps-set'],
        referenceIds: ['ref-hupp-7e'],
      },
      {
        id: 'os-as-step-3',
        order: 3,
        titleFa: 'شبیه‌سازی گرفتن استاندارد فورسپس و الواتور همراه با حفاظت انگشتی',
        titleEn: 'Proper Instrument Grasp & Opposite-Hand Protection',
        explanation:
          'الواتور را با کف دست بگیرید به‌طوری‌که انگشت اشاره دراز شده تا نزدیک نوک تیغه را مهار کند؛ فورسپس بالا را با کف دست رو به بالا (Palm-Up) و فورسپس پایین را با کف دست رو به پایین (Palm-Down) بگیرید و موقعیت دو انگشت دست مقابل را روی باکال و لینگوال ریج تنظیم نمایید.',
        substeps: [
          'قرار دادن دست مخالف بین دو دیواره استخوان آلوئول برای احساس اتساع استخوان و محافظت از بافت نرم مدل در صورت لغزش.',
          'تنظیم انگشت کوچک یا بند شست در زیر لولا هنگام باز کردن فورسپس (تنظیم عرض بازشدن منقار).',
        ],
        importantNotes: ['نبود انگشت اشاره کشیده روی ساقه الواتور، خطر لیزخوردن ناگهانی ابزار به سمت کام نرم یا کف دهان را ایجاد می‌کند.'],
        qualityChecks: ['تسلط کامل بر گرفتن الواتور و فورسپس‌های بالا/پایین و نقش دست محافظ.'],
        imageIds: ['img-os-forceps-set'],
        referenceIds: ['ref-hupp-7e'],
      },
      {
        id: 'os-as-step-4',
        order: 4,
        titleFa: 'تشخیص جهت نیروی فورسپس در دندان‌های تک‌ریشه، پرمولر و مولر',
        titleEn: 'Directional Force Mechanics During Extraction Simulation',
        explanation:
          'بر پایه ضخامت استخوان کورتیکال باکال و لینگوال، توالی نیروهای فورسپس (فشار اپیکالی، سپس لود آهسته به باکال با مکث، سپس پالاتال/لینگوال یا چرخش در تک‌ریشه‌های مخروطی) را تمرین ذهنی و عملی کنید.',
        substeps: [
          'درک علت حرکت چرخشی (Rotational) در سنترال بالا و پرمولر اول پایین در مقابل ممنوعیت چرخش در پرمولر اول بالا (دوریشه نازک) و مولرها.',
          'اجتناب از کشیدن ناگهانی (Pulling) قبل از گشادشدن آلوئول.',
        ],
        importantNotes: ['در دندان‌های ماگزیلا و ناحیه قدام/پرمولر مندیبل، دیواره باکال نازک‌تر است؛ اما در مولرهای پایین دیواره لینگوال نازک‌تر بوده و نیروی نهایی متمایل به باکال-کرونال است.'],
        qualityChecks: ['درک کامل جهت اصلی اتساع آلوئول و انتخاب ایمن ابزار در تمام نواحی فک.'],
        imageIds: ['img-os-flap-suture-svg'],
        referenceIds: ['ref-hupp-7e'],
      },
    ],
    checkpoints: [
      {
        id: 'os-as-cp-1',
        title: 'آزمون عملی انتخاب سریع فورسپس و گرفتن ایمن الواتور',
        description: 'تشخیص درست تمام فورسپس‌ها، زبانه باکال در مولر بالا و موقعیت انگشت محافظ الواتور تایید شد.',
        relatedStepIds: ['os-as-step-2', 'os-as-step-3'],
        referenceIds: ['ref-hupp-7e'],
      },
    ],
    commonMistakes: [
      {
        id: 'os-as-mk-1',
        title: 'استفاده از دندان مجاور سالم به‌عنوان تکیه‌گاه الواتور',
        cause: 'قرار دادن لبه پهن الواتور افقی روی خط تماس بین دو تاج.',
        whyItMatters: 'نیروی اهرمی دندان سالم را لق کرده یا پرکردگی و مینای آن را می‌شکند.',
        prevention: 'الواتور را با زاویه ۴۵ درجه در فضای مزیوباکال زیر CEJ روی استخوان کرست آلوئولار مستقر کنید.',
        relatedStepIds: ['os-as-step-3'],
        referenceIds: ['ref-hupp-7e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'os-as-ev-1',
        title: 'صحت شناسایی ابزارها، چیدمان سینی و ارگونومی گرفتن فورسپس و الواتور',
        acceptanceThreshold: 'شناخت دقیق نام و شماره ابزارها، تطبیق منقار بدون خطا و قرارگیری صحیح انگشت اشاره روی الواتور.',
        rejectionCriteria: 'جایگذاری اشتباه تیغه اسکالپل با دست برهنه یا انتخاب معکوس فورسپس مولر چپ/راست بالا.',
        referenceIds: ['ref-hupp-7e'],
      },
    ],
    deliverables: [
      {
        id: 'os-as-del-1',
        title: 'سینی جراحی چیده‌شده به ترتیب کاربرد و آزمون شفاهی تطبیق فورسپس روی مدل',
        description: 'نمایش چیدمان مرتب سینی و توضیح نحوه گرفتن فورسپس‌های بالا و پایین به استاد.',
        requiredCount: 1,
        criteria: ['ترتیب صحیح ابزارها', 'تطبیق بدون خطای فورسپس‌ها', 'ارگونومی دست محافظ'],
        isMandatory: true,
        relatedStepIds: ['os-as-step-1', 'os-as-step-2'],
      },
    ],
    keywords: ['فورسپس', 'الواتور', 'سینی جراحی', 'Forceps', 'Elevator', 'Cowhorn'],
    images: ['img-cand-068-os-instruments', 'img-os-forceps-set', 'img-os-flap-suture-svg'],
    referenceIds: ['ref-hupp-7e'],
    relatedTaskIds: ['os-extraction-flap-simulation', 'os-suturing-knot-tying'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  {
    id: 'os-extraction-flap-simulation',
    slug: 'oral-surgery-extraction-simulation-and-flap-design',
    categoryId: 'cat-oral-surgery',
    titleFa: 'شبیه‌سازی کشیدن غیرآتروماتیک دندان و طراحی اصولی فلپ موکوپریواستئال',
    titleEn: 'Atraumatic Tooth Extraction Simulation & Mucoperiosteal Flap Design',
    shortDescription:
      'کنارزدن شیار لثه با پریواستئال، لوکساسیون آهسته با الواتور، استقرار عمودی منقار فورسپس در زیر طوق ریشه، کشیدن دندان مدل بدون شکستن تاج و ترسیم هندسه استاندارد فلپ.',
    fullIntroduction:
      'تمرین کشیدن دندان روی مدل جراحی فانتوم به دانشجو می‌آموزد که کشیدن دندان بر پایه «اتساع آهسته استخوان و گسست تدریجی لیگامان (PDL)» با فشار کنترل‌شده است نه زور بازو و ضربه. همزمان درک قوانین هندسی فلپ جراحی (قاعده پهن‌تر از رأس، برش تمام‌ضخامت و اجتناب از عصب و رگ) برای جراحی‌های پیشرفته ضروری است.',
    educationalRelevance:
      'قرار دادن منقار فورسپس روی مینای تاج به جای ریشه و ایجاد فلپ‌هایی با پایه باریک، دو خطای کلاسیک هستند که در مدل آزمایشگاهی تمرین و پیشگیری می‌شوند.',
    difficulty: 'intermediate',
    estimatedDuration: '۹۰ دقیقه',
    modelRequirement: 'مدل جراحی فانتوم با ریشه‌های نشسته در سوکت آلوئولار سیلیکونی/فوم و پد طراحی فلپ',
    toothSpecification: 'دندان‌های تک‌ریشه و چندریشه در مدل استخراج آزمایشگاهی جراحی',
    learningObjectives: [
      'اجرای ۴ مرحله پیوسته کشیدن: کنارزدن بافت نرم سالکوس با مولت #9، لوکساسیون با الواتور، استقرار فورسپس و استخراج دندان',
      'نشاندن مکرر منقار فورسپس به حداکثر عمق اپیکالی روی سمان ریشه (برای پایین آوردن مرکز چرخش به نزدیک اپکس)',
      'کنترل سرعت و مکث در حرکت باکولینگوال برای اتساع دیواره سوکت در مدل',
      'طراحی فلپ‌های انولوپ (Envelope) و سه‌گوش/چهارگوش بر روی مدل با نسبت قاعده بزرگ‌تر از لبه آزاد و لبه برش روی استخوان سالم',
    ],
    prerequisites: ['شناخت ابزارهای جراحی دهان و تطبیق فورسپس‌ها'],
    requiredInstruments: [
      'پریواستئال مولت #9، الواتور مستقیم، فورسپس متناسب (#150، #151 یا #18R/L / #23)',
      'دسته تیغ جراحی #3 با تیغه تمرینی، هموستات و کورت حفره',
    ],
    requiredMaterials: ['مدل استخراج جراحی (Extraction Typodont)', 'پد شبیه‌سازی لثه'],
    instrumentIds: ['inst-extraction-forceps', 'inst-elevators-periosteal'],
    materialIds: ['mat-typodont-resin-teeth', 'mat-ppe-barriers'],
    preparation: [
      'بررسی ساعت ایستادن/نشستن اپراتور (معمولاً ساعت ۷–۸ روبروی سر فانتوم برای اکثر دندان‌ها و پشت سر در ساعت ۱۱ برای کوادرانت پایین راست).',
      'تنظیم ارتفاع سر فانتوم در وضعیت کمی پایین‌تر از آرنج (برای پایین) یا هم‌سطح شانه (برای بالا).',
    ],
    conceptualOverview:
      'هرچه منقار فورسپس اپیکال‌تر روی ریشه بنشیند، مرکز چرخش (Fulcrum) به انتهای ریشه نزدیک‌تر شده، نیروی کشش استخوانی کمتر و احتمال شکستن ریشه کاهش چشمگیری می‌یابد.',
    sections: [
      {
        id: 'os-ext-sec-flap',
        titleFa: 'اصول هندسی طراحی فلپ موکوپریواستئال بدون نکروز',
        titleEn: 'Principles of Flap Design & Blood Supply Preservation',
        content:
          'قاعده فلپ باید همواره پهن‌تر از رأس آن باشد تا خون‌رسانی انتهای فلپ تامین شود؛ برش عمودی (Releasing Incision) باید در لاین انگل دندان مجاور (نه وسط پاپیلا و نه روی وسط برجستگی ریشه) با زاویه واگرا و به گونه‌ای طراحی شود که خط بخیه روی استخوان سالم (حداقل ۶–۸ م‌م دور از نقص استخوانی) قرار گیرد.',
        referenceIds: ['ref-hupp-7e'],
      },
    ],
    steps: [
      {
        id: 'os-ext-step-1',
        order: 1,
        titleFa: 'کنارزدن چسبندگی لثه‌ای مدل (Syndesmosectomy / Tissue Reflection)',
        titleEn: 'Loosening Soft-Tissue Attachment with Periosteal Elevator',
        explanation:
          'با سر تیز پریواستئال مولت #9 دور تا دور شیار لثه‌ای دندان را آزاد کنید تا مسیر دید طوق ریشه باز شود و لثه سیلیکونی هنگام نشاندن فورسپس پاره نگردد.',
        substeps: [
          'برقراری تکیه‌گاه انگشتی محکم روی تاج مجاور و حرکت رفت‌وبرگشتی ظریف در سالکوس.',
          'اطمینان از جداشدن پاپیلاهای مزیال و دیستال اطراف دندان هدف.',
        ],
        importantNotes: ['عدم کنارزدن اولیه لثه، منقار فورسپس را به جای ریشه روی بافت نرم می‌بندد و موجب پارگی لثه می‌شود.'],
        qualityChecks: ['لثه اطراف طوق دندان کاملاً آزاد و بدون پارگی است.'],
        imageIds: ['img-os-forceps-set'],
        referenceIds: ['ref-hupp-7e'],
      },
      {
        id: 'os-ext-step-2',
        order: 2,
        titleFa: 'لوکساسیون اولیه ریشه با الواتور مستقیم',
        titleEn: 'Initial Luxation with Straight Elevator',
        explanation:
          'الواتور مستقیم را با زاویه ۴۵ درجه در فضای بین‌دندانی مزیوباکال و روی سپتوم استخوانی قرار دهید، با انگشت دست محافظ از ریشه همسایه مراقبت کنید و با چرخش آهسته دسته، دندان را مختصراً به عقب و بالا حرکت دهید.',
        substeps: [
          'نگه‌داشتن فشار ملایم چرخشی به مدت ۲–۳ ثانیه تا ساختار نگهدارنده مدل تسلیم شود.',
          'خودداری کامل از تکیه دادن به تاج دندان مجاور.',
        ],
        importantNotes: ['در صورت مقاومت زیاد، از الواتور برای زورآزمایی طولانی‌مدت استفاده نکنید؛ بررسی فلپ یا طراحی مسیر جراحی مطرح می‌شود.'],
        qualityChecks: ['لقی اولیه دندان در حفره بدون هیچ حرکت در دندان همسایه مشاهده می‌شود.'],
        imageIds: ['img-os-forceps-set'],
        referenceIds: ['ref-hupp-7e'],
      },
      {
        id: 'os-ext-step-3',
        order: 3,
        titleFa: 'استقرار عمیق فورسپس و اجرای حرکات کنترل‌شده استخراج',
        titleEn: 'Apical Forceps Seating & Controlled Luxation Forces',
        explanation:
          'منقار فورسپس را تا جای ممکن به سمت اپکس ریشه هدایت کنید (ابتدا فک لینگوال/پالاتال و سپس باکال)، دسته را با فشار ثابت محکم بگیرید و حرکات آهسته باکال-پالاتال با مکث در انتهای هر قوس انجام دهید.',
        substeps: [
          'در فک دست مخالف، حفره آلوئولار را لمس و حمایت کنید.',
          'خروج نهایی دندان به سمت باکال-اکلوزال پس از گشادشدن کامل حفره.',
        ],
        importantNotes: ['هیچ‌گاه حین حرکت باکولینگوال نیروی بیرون‌کشیدن سریع وارد نکنید تا تاج به دندان مقابل برخورد نکند.'],
        qualityChecks: ['دندان به‌صورت کامل و سالم از سوکت خارج شده و دیواره آلوئولار مدل تخریب نشده است.'],
        imageIds: ['img-os-forceps-set'],
        referenceIds: ['ref-hupp-7e'],
      },
      {
        id: 'os-ext-step-4',
        order: 4,
        titleFa: 'طراحی و بلند کردن شبیه‌سازی‌شده فلپ تمام‌ضخامت (Full-Thickness Flap)',
        titleEn: 'Mucoperiosteal Flap Incision & Reflection Simulation',
        explanation:
          'روی پد جراحی یا مدل دارای لثه، برش پاکتی یا برش عمودی رهاکننده با نسبت قاعده پهن‌تر را ترسیم/اجرا کنید و با انتهای پهن مولت #9 فلپ را با حرکات فشار-کشش ملایم بلند نمایید.',
        substeps: [
          'شروع برش عمودی از زاویه خطی دندان (Line Angle) نه وسط پاپیلا.',
          'قرار دادن رترکتور مینسوتا روی استخوان مدل برای کنار زدن فلپ بدون کشش آسیب‌زا.',
        ],
        importantNotes: ['تیغه اسکالپل باید عمود بر سطح استخوان قرار گیرد تا لبه برش پله‌دار نشود.'],
        qualityChecks: ['قاعده فلپ پهن‌تر از رأس، لبه برش صاف و رئوس بدون پارگی است.'],
        imageIds: ['img-os-flap-suture-svg'],
        referenceIds: ['ref-hupp-7e'],
      },
    ],
    checkpoints: [
      {
        id: 'os-ext-cp-1',
        title: 'خروج یکپارچه دندان مدل همراه با حفظ دیواره لثه و استخوان آلوئول',
        description: 'ریشه کامل بدون شکستن از سوکت خارج شد و هندسه فلپ تمام معیارها را دارد.',
        relatedStepIds: ['os-ext-step-3', 'os-ext-step-4'],
        referenceIds: ['ref-hupp-7e'],
      },
    ],
    commonMistakes: [
      {
        id: 'os-ext-mk-1',
        title: 'نهادن منقار فورسپس بر روی مینای تاج به جای سرویکس و ریشه',
        cause: 'عدم فشار اپیکالی مستمر پیش از شروع لوکساسیون.',
        whyItMatters: 'فشار متمرکز بر تاج سبب خردشدن مینا و باقی‌ماندن ریشه داخل سوکت می‌شود.',
        prevention: 'پس از نشست اول فورسپس و پیش از هر حرکت جانبی، یک فشار اپیکالی عمیق به فورسپس بدهید.',
        relatedStepIds: ['os-ext-step-3'],
        referenceIds: ['ref-hupp-7e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'os-ext-ev-1',
        title: 'سلامت دندان خارج‌شده، محافظت از بافت مدل و اصول فلپ',
        acceptanceThreshold: 'استخراج کامل دندان بدون آسیب به دندان مجاور + فلپ با قاعده پهن و برش تمیز در لاین انگل.',
        rejectionCriteria: 'پارگی گسترده لثه، تکیه‌گاه اشتباه روی دندان کناری یا فلپ با قاعده تنگ.',
        referenceIds: ['ref-hupp-7e'],
      },
    ],
    deliverables: [
      {
        id: 'os-ext-del-1',
        title: 'دندان کشیده‌شده مدل، سوکت سالم و نمونه فلپ طراحی‌شده برای بازبینی',
        description: 'تحویل دندان استخراج‌شده در مدل به همراه نمای فلپ آماده‌شده به استاد جراحی.',
        requiredCount: 1,
        criteria: ['ریشه سالم', 'سلامت دندان مجاور', 'هندسه درست فلپ'],
        isMandatory: true,
        relatedStepIds: ['os-ext-step-3', 'os-ext-step-4'],
      },
    ],
    keywords: ['کشیدن دندان', 'لوکساسیون', 'طراحی فلپ', 'Extraction', 'Flap Design'],
    images: ['img-cand-069-os-extraction-sim', 'img-os-forceps-set', 'img-os-flap-suture-svg'],
    referenceIds: ['ref-hupp-7e'],
    relatedTaskIds: ['os-asepsis-instruments', 'os-suturing-knot-tying'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },

  {
    id: 'os-suturing-knot-tying',
    slug: 'oral-surgery-suturing-and-surgical-knot-tying',
    categoryId: 'cat-oral-surgery',
    titleFa: 'اصول بخیه‌زنی جراحی دهان، بخیه ساده منقطع، تشکی و گره جراحی روی پد آموزشی',
    titleEn: 'Oral Surgery Suturing Techniques & Instrument Tie on Training Pad',
    shortDescription:
      'نحوه گرفتن سوزن در سوزن‌گیر، عبور عمودی سوزن در فاصله ۳ تا ۴ میلی‌متری از لبه برش با قوس مچ، اجرای بخیه ساده منقطع، تشکی افقی و عمودی و گره‌زنی دوطرفه جراحی بدون کشش مخرب.',
    fullIntroduction:
      'هدف بخیه بازگرداندن بی‌کشش (Tension-Free) لبه‌های فلپ روی بستر استخوانی سالم، حفاظت از لخته خون و تسریع ترمیم زخم است. در آزمایشگاه جراحی دهان، دانشجو پیش از کار روی بیمار، حرکات چرخشی مچ در عبور سوزن منحنی و تکنیک گره جراحی (Surgeon’s Knot) را روی پد سیلیکونی تمرین می‌کند.',
    educationalRelevance:
      'گرفتن نوک سوزن توسط سوزن‌گیر باعث کندشدن نوک و بازنشدن مسیر می‌شود و گره زدن در جهت یکسان به جای معکوس، گره لغزان (Granny Knot) می‌سازد که سریع باز می‌شود.',
    difficulty: 'intermediate',
    estimatedDuration: '۹۰ دقیقه',
    modelRequirement: 'پد بخیه سیلیکونی چندلایه با برش‌های خطی و سه‌گوش + نخ بخیه آموزشی سیلک/نایلون ۳-۰ یا ۴-۰',
    toothSpecification: 'تمرین روی پد سیلیکونی جراحی دهان و مدل فک دارای لثه قابل بخیه',
    learningObjectives: [
      'جاگذاری صحیح سوزن خمیده (۳/۸ دایره) در یک‌سوم خلفی یا حد فاصل دوسوم قدامی و یک‌سوم انتهایی با زاویه ۹۰ درجه با فک سوزن‌گیر',
      'ورود و خروج سوزن با زاویه ۹۰ درجه به بافت پد و چرخش هماهنگ ساعد-مچ (Wrist Supination/Pronation) هم‌راستا با انحنای سوزن',
      'اجرای دقیق بخیه ساده منقطع (Simple Interrupted)، تشکی افقی (Horizontal Mattress) و شکل ۸ (Figure-of-Eight)',
      'بستن گره جراحی ایمن (۲ چرخش دور سوزن‌گیر در پایه + ۱ چرخش معکوس + ۱ چرخش تثبیتی) و قرار دادن گره در کنار خط برش نه روی آن',
    ],
    prerequisites: ['آشنایی با ابزارهای جراحی دهان (سوزن‌گیر مایو-هگار، پنس آدسون، قیچی بخیه)'],
    requiredInstruments: [
      'سوزن‌گیر مایو-هگار (Mayo-Hegar Needle Holder)',
      'پنس بافتی دندانه‌دار ظریف (Adson Tissue Forceps) و قیچی برش نخ بخیه (Suture Scissors)',
    ],
    requiredMaterials: [
      'پد بخیه سیلیکونی آزمایشگاهی',
      'نخ بخیه آموزشی ۳-۰ یا ۴-۰ سیلک یا نایلون با سوزن Reverse Cutting و سطل ایمنی سوزن (Safety Box)',
    ],
    instrumentIds: ['inst-needle-holder-scissors'],
    materialIds: ['mat-suture-thread', 'mat-ppe-barriers'],
    preparation: [
      'گرفتن سوزن‌گیر با انگشت شست و انگشت چهارم (حلقه) داخل حلقه‌ها و تثبیت شاخه با انگشت اشاره.',
      'باز کردن بسته نخ بخیه و کشیدن ایمن سوزن از پایه بدنه (هرگز از نوک تیز آن نگیرید).',
    ],
    conceptualOverview:
      'نخ هرگز نباید بیش از حد کشیده شود: لبه‌ها باید به‌آرامی به یکدیگر برسند (Approximate). کشیدن شدید گره، خون‌رسانی لبه‌ها را در بافت قطع کرده و پد سیلیکونی را پاره می‌کند؛ همچنین گره همیشه باید روی دیواره لبه فلپ در یک سمت خط برش بنشیند، نه دقیقاً روی شکاف.',
    sections: [
      {
        id: 'os-sut-sec-knotting',
        titleFa: 'الگوی گره مربعی و جراحی (Instrument Tie Mechanics)',
        titleEn: 'Surgeon’s Knot & Square Knot Mechanics',
        content:
          'در دور اول دو حلقه به سمت بیرون روی سوزن‌گیر بین دو لبه زخم بپیچید و دم کوتاه نخ را به سمت مقابل بکشید تا لبه بدون بازگشت تثبیت شود؛ در دور دوم یک حلقه در جهت معکوس روی سوزن‌گیر ببندید و دست‌ها را به سمت دیگر ببرید؛ دور سوم یک حلقه دیگر در جهت اول برای قفل نهایی انجام دهید.',
        referenceIds: ['ref-hupp-7e'],
      },
    ],
    steps: [
      {
        id: 'os-sut-step-1',
        order: 1,
        titleFa: 'استقرار ایمن سوزن در سوزن‌گیر و عبور عمودی از لبه متحرک فلپ',
        titleEn: 'Loading the Needle & Entering the Flap Margin at 90°',
        explanation:
          'سوزن‌گیر را در فاصله حدود یک‌سوم انتهایی (پشت نقطه میانی به سمت اتصال نخ) قفل کنید، لبه متحرک پد را با پنس آدسون بالا بگیرید و سوزن را عمود بر سطح در فاصله ۳–۴ میلی‌متری از لبه برش وارد نمایید.',
        substeps: [
          'حرکت دادن سوزن از لبه آزاد (متحرک) به لبه ثابت (Attached Tissue) با چرخش مچ در قوس سوزن.',
          'خروج از لبه دوم نیز با فاصله ۳–۴ میلی‌متری و عمق متقارن (هرگز با فشار مستقیم و صاف سوزن را خم نکنید).',
        ],
        importantNotes: ['در صورت قرار گرفتن ناهم‌تراز عمق دو طرف، لبه‌های زخم پس از گره‌زدن روی هم می‌لغزند (Stepped Margin).'],
        qualityChecks: ['سوزن خم نشده، فواصل از لبه برش در دو طرف متقارن (۳–۴ م‌م) و ورود عمودی است.'],
        imageIds: ['img-p4-inst-mayo-hegar-needle-holder', 'img-os-flap-suture-svg'],
        referenceIds: ['ref-hupp-7e'],
      },
      {
        id: 'os-sut-step-2',
        order: 2,
        titleFa: 'اجرای گره جراحی (Surgeon’s Knot) و کنار زدن گره از خط برش',
        titleEn: 'Performing the Instrument Tie & Lateral Knot Positioning',
        explanation:
          'نخ را بکِشید تا حدود ۳–۴ سانتی‌متر دم کوتاه در سمت خروج باقی بماند؛ سوزن‌گیر را بین دو رشته قرار داده، دو دور بپیچید، دم کوتاه را بگیرید و به‌طرف مقابل بکشید و سپس دورهای دوم و سوم معکوس را قفل کنید.',
        substeps: [
          'کشیدن مختصر گره نهایی به یک سمت خط برش تا گره روی خود زخم قرار نگیرد.',
          'بریدن دو سر نخ با قیچی با باقی گذاشتن ۳–۴ میلی‌متر دم در انتها (بسته به نوع نخ سیلک/نایلون).',
        ],
        importantNotes: ['کشش بیش‌ازحد گره باعث بریده شدن پد یا سفیدشدن بافت لثه (Ischemia) می‌شود؛ لبه‌ها فقط باید با هم مماس شوند.'],
        qualityChecks: ['گره مربعی محکم، غیرلغزان، کنار خط برش و بدون کشش فرورفته در لبه پد.'],
        imageIds: ['img-p4-mat-surgical-suture-needles', 'img-os-flap-suture-svg'],
        referenceIds: ['ref-hupp-7e'],
      },
      {
        id: 'os-sut-step-3',
        order: 3,
        titleFa: 'اجرای ردیف منظم بخیه‌های ساده منقطع و بخیه تشکی افقی (Horizontal Mattress)',
        titleEn: 'Simple Interrupted Row & Horizontal Mattress Suture',
        explanation:
          'یک ردیف حداقل ۵ بخیه ساده منقطع با فاصله ۵ میلی‌متر بین بخیه‌ها روی برش خطی بزنید و سپس روی برش دیگر بخیه تشکی افقی (که باعث بیرون‌زدگی مختصر لبه‌ها/Eversion و تحمل تنش بیشتر می‌شود) را تمرین کنید.',
        substeps: [
          'رعایت یکنواختی فاصله ۵–۶ م‌م بین بخیه‌ها و ردیف بودن گره‌ها در یک سمت.',
          'اجرای مسیر U-شکل در بخیه تشکی افقی و بررسی برگشت صحیح لبه‌ها به سمت بیرون (Eversion).',
        ],
        importantNotes: ['اگر لبه‌ها به سمت داخل بپیچند (Inversion)، بافت پوششی وارد شیار زخم شده و جوش‌خوردن را مختل می‌کند.'],
        qualityChecks: ['بخیه‌ها موازی، دارای فواصل یکنواخت ۵ م‌م، گره‌های منظم در یک طرف و فاقد هم‌پوشانی لبه‌ها هستند.'],
        imageIds: ['img-os-flap-suture-svg'],
        referenceIds: ['ref-hupp-7e'],
      },
      {
        id: 'os-sut-step-4',
        order: 4,
        titleFa: 'دفع ایمن سوزن و تمرین کشیدن بخیه بدون آلوده کردن بافت',
        titleEn: 'Safe Needle Disposal & Suture Removal Simulation',
        explanation:
          'پس از ارزیابی بخیه‌ها، سوزن را با سوزن‌گیر مستقیماً داخل سطل Safety Box بیندازید و برای تمرین بازکردن بخیه، یک طرف نخ را نزدیک سطح پد بریده و به سمت خط برش بیرون بکشید.',
        substeps: [
          'عدم عبور دادن بخش رویی نخ آلوده از داخل بافت پد هنگام کشیدن بخیه.',
          'تحویل پد بخیه‌زده‌شده پیش از برش تمرینی نهایی.',
        ],
        importantNotes: ['هرگز سوزن جراحی را با دست برهنه برندارید و در زباله معمولی نیندازید.'],
        qualityChecks: ['رعایت صددرصدی ایمنی اجسام تیز (Sharps Safety) و کیفیت تاییدشده گره‌ها.'],
        imageIds: ['img-os-flap-suture-svg'],
        referenceIds: ['ref-hupp-7e', 'ref-cdc-dental-2016'],
      },
    ],
    checkpoints: [
      {
        id: 'os-sut-cp-1',
        title: 'آزمون استحکام گره و یکنواختی فواصل بخیه‌های ساده منقطع',
        description: 'لبه‌ها بدون تنش و بدون لغزش گره به هم رسیده‌اند و تمام گره‌ها در یک سمت برش قرار دارند.',
        relatedStepIds: ['os-sut-step-2', 'os-sut-step-3'],
        referenceIds: ['ref-hupp-7e'],
      },
    ],
    commonMistakes: [
      {
        id: 'os-sut-mk-1',
        title: 'پیچیدن دورهای گره در جهت یکسان و ایجاد گره لغزان (Granny Knot)',
        cause: 'قرار دادن سوزن‌گیر در جهت نادرست یا عدم معکوس کردن مسیر پیچش نخ در مرحله دوم.',
        whyItMatters: 'گره با کمترین کشش شل شده و زخم باز می‌شود.',
        prevention: 'پس از دور اول (۲ دور به سمت راست/بیرون)، حتماً در دور دوم سوزن‌گیر را بین نخ‌ها گذاشته و به جهت معکوس بپیچید.',
        relatedStepIds: ['os-sut-step-2'],
        referenceIds: ['ref-hupp-7e'],
      },
    ],
    evaluationCriteria: [
      {
        id: 'os-sut-ev-1',
        title: 'کیفیت ۵ بخیه ساده منقطع و بخیه تشکی افقی روی پد',
        acceptanceThreshold: 'فواصل ۳–۴ م‌م از لبه و ۵ م‌م بین بخیه‌ها، گره‌های مربعی کنار برش، عدم پارگی پد.',
        rejectionCriteria: 'پارگی لبه سیلیکون بر اثر فشار زیاد، گره روی خط شکاف یا گره شل.',
        referenceIds: ['ref-hupp-7e'],
      },
    ],
    deliverables: [
      {
        id: 'os-sut-del-1',
        title: 'پد سیلیکونی آموزشی دارای یک ردیف بخیه ساده منقطع و حداقل ۲ بخیه تشکی افقی',
        description: 'تحویل پد بخیه‌زده‌شده برای ارزیابی تقارن، کشش و ساختار گره‌ها به استاد بخش.',
        requiredCount: 1,
        criteria: ['۵ بخیه منقطع مرتب', 'گره‌های قرارگرفته در کنار خط برش', 'عدم بریدگی پد'],
        isMandatory: true,
        relatedStepIds: ['os-sut-step-3'],
      },
    ],
    keywords: ['بخیه', 'گره جراحی', 'سوزن گیر', 'بخیه ساده منقطع', 'تشکی افقی', 'Suturing'],
    images: ['img-cand-070-suturing-pad', 'img-p4-mat-surgical-suture-needles', 'img-p4-inst-mayo-hegar-needle-holder', 'img-os-flap-suture-svg'],
    referenceIds: ['ref-hupp-7e', 'ref-cdc-dental-2016'],
    relatedTaskIds: ['os-asepsis-instruments', 'os-extraction-flap-simulation', 'ic-unit-barriers-waste'],
    contentStatus: 'needs-review',
    verificationStatus: 'source-verified',
    imageStatus: 'image-integrated',
    academicReviewStatus: 'academic-review-pending',
    lastReviewed: null,
  },
];
