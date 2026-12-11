import type { Competency } from '@/src/types/content';

/**
 * Ten structured preclinical dental competencies for PhantomYar.
 * Curriculum design is inspired by ADEA Competencies for the New General Dentist
 * and preclinical dental laboratory education principles, without claiming formal accreditation.
 */
export const COMPETENCIES: Competency[] = [
  {
    id: 'comp-01-infection-control',
    code: 'PY-C01',
    titleFa: 'ایمنی، آسپسی و کنترل عفونت در محیط فانتوم',
    titleEn: 'Preclinical Asepsis, PPE & Infection Control',
    domainFa: 'ایمنی محیط کار و کنترل عفونت',
    domainEn: 'Safety & Infection Prevention',
    frameworkAlignmentNoteFa:
      'ساختاریافته با الهام از حیطه‌های صلاحیت ایمنی ADEA و دستورالعمل‌های CDC (بدون ادعای تأییدیه یا اعتباربخشی رسمی).',
    descriptionFa:
      'توانایی آماده‌سازی ایمن ایستگاه فانتوم، استفاده صحیح از وسایل حفاظت فردی، مدیریت پسماندهای تیز و اجرای چرخه صحیح ضدعفونی و استریلیزاسیون مطابق استاندارد CDC.',
    relatedCategoryIds: ['cat-infection-control', 'cat-oral-surgery'],
    requiredTaskIds: [
      'ic-ppe-hand-hygiene',
      'ic-unit-barriers-waste',
      'ic-spaudling-sterilization',
      'ic-instrument-transport-cleaning',
      'ic-duwl-waterline-flushing',
      'ic-sharps-waste-management',
      'os-asepsis-instruments',
    ],
    requiredQuestionIds: ['q-ic-01', 'q-ic-02', 'q-ic-03', 'q-os-01'],
    referenceIds: ['ref-cdc-dental-2016', 'ref-cdc-2003-guidelines', 'ref-cdc-duwl-quality'],
    outcomes: [
      {
        id: 'comp-01-out-1',
        titleFa: 'تفکیک سطوح اسپالدینگ و زنجیره پردازش ابزار',
        titleEn: 'Spaulding Classification & Instrument Reprocessing',
        bloomLevel: 'understand',
        descriptionFa:
          'تمایز بین ابزارهای بحرانی، نیمه‌بحرانی و غیربحرانی و توصیف مراحل تمیزسازی تا بسته‌بندی و اتوکلاو.',
        evidenceIndicatorsFa: [
          'پاسخ صحیح به پرسش‌های رده‌بندی اسپالدینگ و پایش بیولوژیکی اتوکلاو',
          'تکمیل چک‌لیست ایمنی پیش از آغاز تمرین عملی',
        ],
      },
      {
        id: 'comp-01-out-2',
        titleFa: 'اجرای استاندارد فلاشینگ خطوط آب و ایزولاسیون سطوح لمسی',
        titleEn: 'DUWL Flushing & Surface Barrier Discipline',
        bloomLevel: 'apply-simulation',
        descriptionFa:
          'آماده‌سازی یونیت شبیه‌سازی، نصب پوشش‌های یک‌بارمصرف و مدیریت ایمن ابزارهای تیز.',
        evidenceIndicatorsFa: [
          'اجرای کامل سناریوی آماده‌سازی ایستگاه در آزمایشگاه مجازی',
        ],
      },
    ],
  },
  {
    id: 'comp-02-ergonomics-vision',
    code: 'PY-C02',
    titleFa: 'ارگونومی دندانپزشکی، وضعیت نشستن و دید غیرمستقیم',
    titleEn: 'Dental Ergonomics, Posture & Indirect Vision',
    domainFa: 'مهارت‌های پایه‌ای کار با یونیت',
    domainEn: 'Ergonomics & Psychomotor Control',
    frameworkAlignmentNoteFa:
      'طراحی‌شده بر پایه مبانی پیشگیری از اختلالات اسکلتی-عضلانی در دانشجویان و ارگونومی مدرن دندانپزشکی.',
    descriptionFa:
      'حفظ وضعیت خنثی ستون فقرات و گردن، تنظیم دقیق ارتفاع صندلی و سر فانتوم، کار در مناطق ساعتی صحیح و تسلط بر تکیه‌گاه انگشتی پایدار و دید غیرمستقیم با آینه.',
    relatedCategoryIds: ['cat-ergonomics-setup'],
    requiredTaskIds: [
      'erg-posture-clock-zones',
      'erg-indirect-vision-transfer',
      'erg-phantom-head-adjustment',
      'erg-finger-rest-grasps',
      'erg-four-handed-transfer',
    ],
    requiredQuestionIds: ['q-erg-01', 'q-erg-02', 'q-erg-03'],
    referenceIds: ['ref-modern-dental-14e', 'ref-pmc-talpos-2022', 'ref-pmc-khan-2013'],
    outcomes: [
      {
        id: 'comp-02-out-1',
        titleFa: 'تنظیم ساعت کاری و پوسچر خنثی در شبیه‌سازی',
        titleEn: 'Clock Zone & Neutral Posture Setup',
        bloomLevel: 'apply-simulation',
        descriptionFa:
          'کالیبراسیون صندلی اپراتور، تنظیم زاویه پلان اکلوزال فک بالا و پایین و پیشگیری از خم‌شدن گردن بیش از ۲۰ درجه.',
        evidenceIndicatorsFa: [
          'امتیاز قبولی در روبریک ارگونومی آزمایشگاه مجازی',
        ],
      },
      {
        id: 'comp-02-out-2',
        titleFa: 'کنترل ابزار با گرفتن مدادی اصلاح‌شده و تکیه‌گاه داخل‌دهانی',
        titleEn: 'Modified Pen Grasp & Intraoral Fulcrum',
        bloomLevel: 'apply-simulation',
        descriptionFa:
          'کار با فرز و قلم دستی زیر دید آینه بدون لغزش ناخواسته.',
        evidenceIndicatorsFa: [
          'ثبت چک‌لیست کنترل حرکت در تمرین‌های دید غیرمستقیم',
        ],
      },
    ],
  },
  {
    id: 'comp-03-anatomy-morphology',
    code: 'PY-C03',
    titleFa: 'مورفولوژی دندانی، سیستم‌های شماره‌گذاری و بازسازی آناتومیک',
    titleEn: 'Dental Anatomy, Tooth Numbering & Morphological Wax-Up',
    domainFa: 'علوم پایه دندانی و آناتومی کاربردی',
    domainEn: 'Applied Dental Anatomy & Morphology',
    frameworkAlignmentNoteFa:
      'منطبق با مبانی ویلر، استاندارد نام‌گذاری ADA/FDI و اهداف آموزش موم‌تراشی پره‌کلینیک.',
    descriptionFa:
      'تشخیص دقیق دندان‌های دائمی و شیری در سیستم‌های Universal، FDI و Palmer، شناسایی لندمارک‌های تاج و ریشه و بازسازی سه‌بعدی برجستگی‌ها، شیارها و تماس‌های اکلوزال.',
    relatedCategoryIds: ['cat-dental-anatomy'],
    requiredTaskIds: [
      'anat-numbering-landmarks',
      'anat-anterior-premolar-carving',
      'anat-molar-morphology-waxup',
      'anat-pulp-chamber-root-anatomy',
      'anat-anterior-tooth-identification',
      'anat-premolar-occlusal-anatomy',
    ],
    requiredQuestionIds: ['q-anat-01', 'q-anat-02', 'q-anat-03'],
    referenceIds: ['ref-wheelers-11e', 'ref-ada-tooth-numbering', 'ref-openstax-23-3'],
    outcomes: [
      {
        id: 'comp-03-out-1',
        titleFa: 'تبدیل و خوانش سریع کدهای دندانی در سه سیستم',
        titleEn: 'Cross-System Tooth Designation',
        bloomLevel: 'remember',
        descriptionFa:
          'تبدیل بدون خطای شماره دندان بین FDI، Universal و Palmer برای دندان‌های دائمی و شیری.',
        evidenceIndicatorsFa: [
          'پاسخ صحیح به پرسش‌های شناسایی دندان و شماره‌گذاری',
        ],
      },
      {
        id: 'comp-03-out-2',
        titleFa: 'تراش و موم‌گذاری دقیق برجستگی‌های اکلوزال و مارجینال ریج',
        titleEn: 'Three-Dimensional Anatomical Carving',
        bloomLevel: 'apply-simulation',
        descriptionFa:
          'بازسازی ارتفاع کاسپ‌ها، شیارهای اولیه و فرعی و کانتور سرویکال مطابق با مدل استاندارد.',
        evidenceIndicatorsFa: [
          'ارزیابی تقارن و خطوط آناتومیک در اطلس و روبریک تراش موم',
        ],
      },
    ],
  },
  {
    id: 'comp-04-materials-handling',
    code: 'PY-C04',
    titleFa: 'شناخت، نسبت‌گذاری و هندلینگ علمی مواد دندانی',
    titleEn: 'Dental Materials Selection, Proportioning & Manipulation',
    domainFa: 'علم مواد دندانی آزمایشگاهی',
    domainEn: 'Dental Biomaterials Science',
    frameworkAlignmentNoteFa:
      'بر پایه اصول علمی فیلیپس و رعایت دقیق دستورالعمل سازنده (IFU) در محیط آزمایشگاهی.',
    descriptionFa:
      'درک رفتار فیزیکی-شیمیایی گچ‌ها، آلژینات، الاستومرها، سمان‌ها، رزین‌های آکریلیک، کامپوزیت و آمالگام، کنترل نسبت آب به پودر، زمان کار و زمان ست‌شدن.',
    relatedCategoryIds: ['cat-dental-materials'],
    requiredTaskIds: [
      'mat-alginate-gypsum',
      'mat-elastomer-waxes-acrylic',
      'mat-composites-cements',
      'mat-amalgam-trituration-handling',
      'mat-alginate-disinfection-pouring',
      'mat-gypsum-base-trimming',
    ],
    requiredQuestionIds: ['q-mat-01', 'q-mat-02', 'q-mat-03'],
    referenceIds: ['ref-phillips-13e', 'ref-pmc-haralur-2012', 'ref-pmc-darmawan-2020'],
    outcomes: [
      {
        id: 'comp-04-out-1',
        titleFa: 'تنظیم نسبت آب به پودر و کنترل حباب در گچ و قالب',
        titleEn: 'W/P Ratio & Void-Free Mixing',
        bloomLevel: 'apply-simulation',
        descriptionFa:
          'آماده‌سازی کست بدون تخلخل و جلوگیری از اعوجاج سینرزیس یا ایمبیبیشن آلژینات.',
        evidenceIndicatorsFa: [
          'چک‌لیست کنترل کیفیت کست و شناخت خطای مخلوط‌کردن',
        ],
      },
      {
        id: 'comp-04-out-2',
        titleFa: 'انتخاب سمان و سیستم چسبندگی متناسب با بستر شبیه‌سازی',
        titleEn: 'Luting & Adhesive System Selection',
        bloomLevel: 'analyze',
        descriptionFa:
          'تفکیک کاربرد سمان‌های گلاس‌آینومر، رزین‌مودیفای‌شد و رزین‌سمان و کنترل C-Factor.',
        evidenceIndicatorsFa: [
          'تحلیل مقایسه‌ای در جدول مقایسه و آزمون بانک پرسش',
        ],
      },
    ],
  },
  {
    id: 'comp-05-operative-restorative',
    code: 'PY-C05',
    titleFa: 'اصول تراش حفره‌های ترمیمی و بازسازی محافظه‌کارانه تاج',
    titleEn: 'Conservative Cavity Preparation & Coronal Restoration',
    domainFa: 'دندانپزشکی ترمیمی پره‌کلینیک',
    domainEn: 'Preclinical Operative Dentistry',
    frameworkAlignmentNoteFa:
      'الهام‌گرفته از اصول استوردونت و طبقه‌بندی بلک با تأکید بر حفظ نسج سالم و کنترل ایزولاسیون.',
    descriptionFa:
      'طراحی و اجرای تراش حفره‌های کلاس I تا V برای آمالگام و کامپوزیت، نصب رابردم و ماتریکس سکشنال/تافل‌مایر، محافظت پالپ و کانتورینگ و پالیش نهایی.',
    relatedCategoryIds: ['cat-operative'],
    requiredTaskIds: [
      'op-instruments-isolation',
      'op-class-i-amalgam-prep',
      'op-class-ii-proximal-box',
      'op-class-iii-iv-anterior',
      'op-class-v-finishing-assessment',
      'op-posterior-composite-prep',
    ],
    requiredQuestionIds: ['q-op-01', 'q-op-02', 'q-op-03', 'q-op-04'],
    referenceIds: ['ref-sturdevant-7e', 'ref-merck-dental'],
    outcomes: [
      {
        id: 'comp-05-out-1',
        titleFa: 'کنترل عمق، همگرایی/واگرایی دیواره‌ها و زاویه اکزیوپالپال',
        titleEn: 'Cavity Wall Geometry & Depth Control',
        bloomLevel: 'apply-simulation',
        descriptionFa:
          'حفظ عمق کافی در عاج سطحی، گردکردن زاویه داخلی اکزیوپالپال و جلوگیری از آسیب به دندان مجاور.',
        evidenceIndicatorsFa: [
          'نمره روبریک تراش کلاس I و II و گزارش خودارزیابی',
        ],
      },
      {
        id: 'comp-05-out-2',
        titleFa: 'ایزولاسیون رابردم و بازسازی نقطه تماس پروگزیمال',
        titleEn: 'Rubber Dam Isolation & Proximal Contact',
        bloomLevel: 'evaluate',
        descriptionFa:
          'تثبیت کلمپ و ورق رابردم و جای‌گذاری صحیح وج و ماتریکس برای جلوگیری از اورهنگ جینجیوال.',
        evidenceIndicatorsFa: [
          'شناسایی خطای اورهنگ در آزمون و تکمیل چک‌لیست تحویل',
        ],
      },
    ],
  },
  {
    id: 'comp-06-endodontics-access',
    code: 'PY-C06',
    titleFa: 'تشخیص آناتومی کانال، تراش حفره دسترسی و آماده‌سازی ریشه',
    titleEn: 'Endodontic Access Cavity, Working Length & Canal Shaping',
    domainFa: 'اندودانتیکس پره‌کلینیک',
    domainEn: 'Preclinical Endodontics',
    frameworkAlignmentNoteFa:
      'بر پایه اصول کوهن و اینگل و راهنمای بالینی AAE برای تمرین روی بلوک شفاف و دندان‌های تمرینی.',
    descriptionFa:
      'طراحی حفره دسترسی مستقیم در دندان‌های قدامی، پرمولر و مولر، شناسایی دهانه‌های کانال بر پایه قوانین کرسنر-رانک، تعیین طول کارکرد و پرکردن ایمن کانال.',
    relatedCategoryIds: ['cat-endodontics'],
    requiredTaskIds: [
      'endo-instruments-anatomy',
      'endo-access-anterior-premolar',
      'endo-access-molar',
      'endo-wl-cleaning-obturation',
      'endo-working-length-radiograph',
    ],
    requiredQuestionIds: ['q-endo-01', 'q-endo-02', 'q-endo-03'],
    referenceIds: ['ref-cohen-12e', 'ref-ingle-7e', 'ref-aae-guide-clinical', 'ref-pmc-siddheswaran-2022'],
    outcomes: [
      {
        id: 'comp-06-out-1',
        titleFa: 'حذف کامل سقف اتاقک پالپ بدون پرفوراسیون کف',
        titleEn: 'Roof Removal & Pulp Floor Preservation',
        bloomLevel: 'apply-simulation',
        descriptionFa:
          'برقراری مسیر دسترسی مستقیم تا مدخل کانال با حفظ توپوگرافی کف اتاقک پالپ.',
        evidenceIndicatorsFa: [
          'روبریک حفره دسترسی مولر و شناسایی خطای لج/زیپ',
        ],
      },
      {
        id: 'comp-06-out-2',
        titleFa: 'اجرای تکنیک استپ‌بک / روتاری و تطبیق مخروط اصلی گوتاپرکا',
        titleEn: 'Canal Instrumentation & Master Cone Fit',
        bloomLevel: 'evaluate',
        descriptionFa:
          'ایجاد مخروطیت پیوسته تا نقطه انقباض آپیکال و ثبت تگ‌بک مناسب گوتاپرکا.',
        evidenceIndicatorsFa: [
          'ارزیابی تراکم پرکردن و فقدان حفره در گراف پره‌کلینیک',
        ],
      },
    ],
  },
  {
    id: 'comp-07-prosthodontics-fixed-removable',
    code: 'PY-C07',
    titleFa: 'طراحی و اجرای تراش پروتز ثابت، بیس و قالب‌گیری پروتز متحرک',
    titleEn: 'Fixed Tooth Preparation & Removable Prosthodontic Design',
    domainFa: 'پروتزهای دندانی ثابت و متحرک',
    domainEn: 'Fixed, Complete & Removable Partial Prosthodontics',
    frameworkAlignmentNoteFa:
      'منطبق با شیلینگبرگ، روزنستیل، بوچر و مک‌کراکن در شبیه‌سازی پره‌کلینیک.',
    descriptionFa:
      'کنترل تقارن تراش اکلوزال و آگزیال، ایجاد خط خاتمه واضح (شولدر/چمفر)، ساخت تری اختصاصی و ریم اکلوژن در بی‌دندانی، و تحلیل مسیر نشست با سرویور در پارسیل.',
    relatedCategoryIds: [
      'cat-fixed-prosthodontics',
      'cat-complete-denture',
      'cat-removable-partial-denture',
    ],
    requiredTaskIds: [
      'fp-instruments-principles',
      'fp-anterior-all-ceramic',
      'fp-posterior-pfm-crown',
      'cd-custom-tray-final-cast',
      'cd-record-base-occlusion-rim',
      'rpd-kennedy-surveying',
      'rpd-components-design',
    ],
    requiredQuestionIds: ['q-fp-01', 'q-fp-02', 'q-cd-01', 'q-rpd-01'],
    referenceIds: [
      'ref-shillingburg-4e',
      'ref-rosenstiel-6e',
      'ref-zarb-boucher-13e',
      'ref-mccracken-13e',
    ],
    outcomes: [
      {
        id: 'comp-07-out-1',
        titleFa: 'کنترل زاویه همگرایی کلی (TOC) و تداوم فینیش لاین',
        titleEn: 'Total Occlusal Convergence & Margin Integrity',
        bloomLevel: 'apply-simulation',
        descriptionFa:
          'دستیابی به تقارب ۶ تا ۱۰ درجه در تراش کرون بدون ایجاد آندرکات و پله مارجینال.',
        evidenceIndicatorsFa: [
          'تأیید روبریک تراش تاج و بازرسی با دید اکلوزال',
        ],
      },
      {
        id: 'comp-07-out-2',
        titleFa: 'تعیین مسیر نشست و آندرکات نگهدارنده روی سرویور',
        titleEn: 'RPD Cast Surveying & Path of Insertion',
        bloomLevel: 'analyze',
        descriptionFa:
          'کار با سرویور نی، میله آنالیز و گیج‌های ۰.۰۱ اینچی برای طراحی کلاسپ و رست‌سیت.',
        evidenceIndicatorsFa: [
          'کامل‌کردن طراحی چارچوب کندی بدون خطای تداخل',
        ],
      },
    ],
  },
  {
    id: 'comp-08-periodontal-surgical-skills',
    code: 'PY-C08',
    titleFa: 'ابزارشناسی پریودنتال، اسکیلینگ، آسپسی و بخیه‌زنی جراحی',
    titleEn: 'Periodontal Instrumentation & Preclinical Suturing Mechanics',
    domainFa: 'پریودنتیکس و جراحی دهان شبیه‌سازی‌شده',
    domainEn: 'Periodontal & Oral Surgery Simulation',
    frameworkAlignmentNoteFa:
      'بر پایه کارانزا و هاپ؛ محدود به مدل تایپودانت پریودنتال و پد بخیه فانتوم.',
    descriptionFa:
      'تفکیک سیکل‌اسکیلر از کورت‌های یونیورسال و گریسی، انطباق زاویه تیغه و جرم‌گیری بدون تروما، و اجرای برش، الویشن فلاپ و گره‌زدن بخیه ساده روی پد آموزشی.',
    relatedCategoryIds: ['cat-periodontics', 'cat-oral-surgery'],
    requiredTaskIds: [
      'perio-anatomy-charting',
      'perio-hand-scaling-curettes',
      'perio-instrument-sharpening',
      'os-extraction-flap-simulation',
      'os-suturing-knot-tying',
      'os-elevator-luxation-biomechanics',
    ],
    requiredQuestionIds: ['q-perio-01', 'q-perio-02', 'q-os-02', 'q-os-03'],
    referenceIds: ['ref-carranza-13e', 'ref-hupp-7e', 'ref-pmc-huang-2023', 'ref-pmc-zhang-2021'],
    outcomes: [
      {
        id: 'comp-08-out-1',
        titleFa: 'تنظیم زاویه ۷۰ تا ۸۰ درجه تیغه کورت گریسی',
        titleEn: 'Gracey Curette Adaptation & Angulation',
        bloomLevel: 'apply-simulation',
        descriptionFa:
          'تشخیص ساقه انتهایی موازی با سطح ریشه و حرکات کنترل‌شده با تکیه‌گاه محکم.',
        evidenceIndicatorsFa: [
          'شناخت خطای زاویه در شبیه‌سازی پریو و پاسخ به پرسش‌های تصویری',
        ],
      },
      {
        id: 'comp-08-out-2',
        titleFa: 'بخیه‌زنی منقطع ساده و گره جراحی متقارن',
        titleEn: 'Simple Interrupted Suturing & Knot Security',
        bloomLevel: 'apply-simulation',
        descriptionFa:
          'ورود عمودی سوزن در فاصله یکسان از لبه زخم و بستن گره مربع بدون کشش اضافی.',
        evidenceIndicatorsFa: [
          'تکمیل روبریک پد بخیه در آزمایشگاه مجازی',
        ],
      },
    ],
  },
  {
    id: 'comp-09-pediatric-ortho-prevention',
    code: 'PY-C09',
    titleFa: 'درمان‌های پالپ و روکش کودکان و مبانی مکانیک ارتودنسی',
    titleEn: 'Pediatric Pulp/SSC Care & Preclinical Orthodontic Mechanics',
    domainFa: 'دندانپزشکی کودکان و ارتودنسی آزمایشگاهی',
    domainEn: 'Pediatric & Orthodontic Simulation',
    frameworkAlignmentNoteFa:
      'هماهنگ با راهنماهای AAPD، مک‌دونالد و پروفیت برای تمرین‌های آزمایشگاهی.',
    descriptionFa:
      'آماده‌سازی دندان مولر شیری برای روکش استیل ضدزنگ (SSC)، ساخت فضانگهدار بند و لوپ، فیشورسیلانت، آنالیز کست ارتودنسی و خم‌کاری سیم‌های کاربردی.',
    relatedCategoryIds: ['cat-pediatric-dentistry', 'cat-orthodontics'],
    requiredTaskIds: [
      'ped-ssc-crown-prep',
      'ped-pulp-space-maintainer',
      'ped-hall-technique-intro',
      'ortho-cast-occlusion-analysis',
      'ortho-wire-bending-appliances',
      'ortho-typodont-brackets',
    ],
    requiredQuestionIds: ['q-ped-01', 'q-ped-02', 'q-ortho-01', 'q-ortho-02'],
    referenceIds: [
      'ref-mcdonald-11e',
      'ref-aapd-pediatric-manual',
      'ref-proffit-6e',
      'ref-pmc-moslemi-2022',
    ],
    outcomes: [
      {
        id: 'comp-09-out-1',
        titleFa: 'تراش محافظه‌کارانه SSC و پیشگیری از پله پروگزیمال',
        titleEn: 'SSC Tooth Preparation & Crown Adaptation',
        bloomLevel: 'apply-simulation',
        descriptionFa:
          'کاهش اکلوزال متناسب و باز کردن کانتاکت پروگزیمال بدون ایجاد لج زیرلثه‌ای.',
        evidenceIndicatorsFa: [
          'نشست صدای کلیک (Snap Fit) روکش در شبیه‌سازی کودکان',
        ],
      },
      {
        id: 'comp-09-out-2',
        titleFa: 'خم‌کاری دقیق سیم با انبر بردز-بیک و آنالیز فضای قوس',
        titleEn: 'Orthodontic Wire Bending & Space Analysis',
        bloomLevel: 'analyze',
        descriptionFa:
          'خم کردن لوپ‌ها و کلاپس‌های بدون شکست تنشی در صفحه افقی کست.',
        evidenceIndicatorsFa: [
          'پاسخ به سوالات طبقه‌بندی انگل و تکمیل تمرین سیم‌خم‌کنی',
        ],
      },
    ],
  },
  {
    id: 'comp-10-radiology-interpretation',
    code: 'PY-C10',
    titleFa: 'تصویربرداری دندانی، حفاظت پرتوی و تفسیر ساختاریافته گرافی',
    titleEn: 'Radiographic Technique, Protection & Diagnostic Interpretation',
    domainFa: 'رادیولوژی دهان و فک و صورت',
    domainEn: 'Oral & Maxillofacial Radiology',
    frameworkAlignmentNoteFa:
      'بر پایه اصول وایت و فارو و توصیه‌های حفاظت پرتوی ADA/FDA روی مانکن DXTTR.',
    descriptionFa:
      'اجرای تکنیک موازی پری‌اپیکال و بایت‌وینگ، تنظیم صحیح هولدر XCP و زاویه عمودی/افقی، کاربرد قانون SLOB برای مکان‌یابی باکولینگوال و شناسایی خطاهای تکنیکی رایج.',
    relatedCategoryIds: ['cat-oral-radiology'],
    requiredTaskIds: [
      'rad-equipment-protection',
      'rad-periapical-bitewing',
      'rad-landmarks-errors-interpretation',
      'rad-film-mounting-landmarks',
      'rad-slob-localization',
    ],
    requiredQuestionIds: ['q-rad-01', 'q-rad-02', 'q-rad-03'],
    referenceIds: [
      'ref-white-pharoah-8e',
      'ref-ada-fda-radiography',
      'ref-pmc-elnawawy-2022',
      'ref-pmc-siddique-2024',
    ],
    outcomes: [
      {
        id: 'comp-10-out-1',
        titleFa: 'تشخیص خطاهای کشیدگی، کوتاه‌شدگی و هم‌پوشانی پروگزیمال',
        titleEn: 'Radiographic Technique Error Recognition',
        bloomLevel: 'analyze',
        descriptionFa:
          'تشخیص علل Cone-cut، Elongation، Foreshortening و Overlapping و نحوه اصلاح زاویه اشعه.',
        evidenceIndicatorsFa: [
          'نمره آزمون تشخیص خطای رادیوگرافی و مرور اطلس خطاها',
        ],
      },
      {
        id: 'comp-10-out-2',
        titleFa: 'تعیین موقعیت باکالی/لینگوالی با قانون SLOB',
        titleEn: 'Buccal Object Rule (SLOB) Localization',
        bloomLevel: 'evaluate',
        descriptionFa:
          'تحلیل جابه‌جایی نسبی تصویر شیء یا کانال ریشه با تغییر زاویه افقی تیوب.',
        evidenceIndicatorsFa: [
          'پاسخ صحیح به سناریوهای قانون SLOB در بانک پرسش',
        ],
      },
    ],
  },
];
