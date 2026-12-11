import type { KnowledgeCheckQuestion } from '@/src/types/content';

/**
 * Knowledge-check question bank — Part 1 (Categories 1 to 7, 77 questions).
 * Strictly educational and preclinical simulation-oriented.
 */
export const KNOWLEDGE_QUESTIONS_PART_1: KnowledgeCheckQuestion[] = [
  // =========================================================================
  // 01. OPERATIVE DENTISTRY (11 questions)
  // =========================================================================
  {
    id: 'q-op-01',
    categoryId: 'cat-operative',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'حفره کلاس I جی. وی. بلک (Class I) در آزمایشگاه ترمیمی شامل کدام نواحی آناتومیک است؟',
    promptEn: 'G.V. Black Class I cavity locations',
    options: [
      'چاله‌ها و شیارهای سطوح اکلوزال مولرها/پرمولرها، دو سوم اکلوزالی باکال/لینگوال مولرها و چاله لینگوال قدامی بالا',
      'فقط سطوح پروگزیمال دندان‌های خلفی همراه با لبه انسیزال',
      'ناحیه یک‌سوم لثه‌ای (سرویکال) سطوح باکال و لینگوال همه دندان‌ها',
      'سطوح پروگزیمال دندان‌های قدامی بدون درگیری زاویه انسیزال',
    ],
    correctAnswer:
      'چاله‌ها و شیارهای سطوح اکلوزال مولرها/پرمولرها، دو سوم اکلوزالی باکال/لینگوال مولرها و چاله لینگوال قدامی بالا',
    correctOptionIndex: 0,
    explanationFa:
      'طبق طبقه‌بندی بلک، حفره کلاس I محدود به نواحی دارای چاله و شیار تکاملی (Pits and Fissures) است؛ نه سطوح صاف سرویکال (کلاس V) یا پروگزیمال (کلاس II، III و IV).',
    relatedTaskId: 'op-class-i-amalgam-prep',
    relatedImageId: 'img-op-black-classes-chart',
    referenceIds: ['ref-sturdevant-7e'],
  },
  {
    id: 'q-op-02',
    categoryId: 'cat-operative',
    questionType: 'image-identification',
    difficulty: 'introductory',
    promptFa: 'بر اساس نمودار نمای داخلی حفره کلاس II، کدام جز برای جلوگیری از تمرکز تنش و شکست آمالگام در مرز کف پالپال و دیواره اکزیال ایجاد می‌شود؟',
    promptEn: 'Axio-pulpal line angle modification in Class II amalgam preparation',
    options: [
      'تیزکردن زاویه اکزیوپالپال به صورت ۹۰ درجه کامل',
      'گرد کردن (Beveling / Rounding) زاویه خطی اکزیوپالپال',
      'واگراکردن کامل دیواره‌های باکال و لینگوال به سمت اکلوزال',
      'حذف کامل استپ اکلوزالی و تبدیل به باکس مجزا',
    ],
    correctAnswer: 'گرد کردن (Beveling / Rounding) زاویه خطی اکزیوپالپال',
    correctOptionIndex: 1,
    explanationFa:
      'گرد کردن زاویه خطی اکزیوپالپال (Axio-pulpal Line Angle) باعث افزایش ضخامت آمالگام در ناحیه گذر استپ به باکس و توزیع یکنواخت تنش‌های اکلوزالی در مدل می‌شود.',
    relatedTaskId: 'op-class-ii-proximal-box',
    relatedImageId: 'img-op-class-ii-box-svg',
    referenceIds: ['ref-sturdevant-7e'],
  },
  {
    id: 'q-op-03',
    categoryId: 'cat-operative',
    questionType: 'error-recognition',
    difficulty: 'intermediate',
    promptFa: 'در بررسی حفره کلاس II آمالگام روی تایپودونت، وجود خط شکست در ایستموس و ضخامت ناکافی آمالگام روی دیواره پالپال نشان‌دهنده کدام خطای تراش است؟',
    options: [
      'عمق ناکافی کف پالپال (کمتر از ۱٫۵ میلی‌متر) و تیزماندن زاویه اکزیوپالپال',
      'ایجاد همگرایی جزئی دیواره‌های باکال و لینگوال در نمای مزیال/دیستال',
      'حذف منشورهای مینایی بدون تکیه‌گاه در کف جینجیوال با GMT',
      'استقرار صحیح وج چوبی هم‌زمان با رینگ جداکننده',
    ],
    correctAnswer: 'عمق ناکافی کف پالپال (کمتر از ۱٫۵ میلی‌متر) و تیزماندن زاویه اکزیوپالپال',
    correctOptionIndex: 0,
    explanationFa:
      'آمالگام برای تحمل فشار بدون شکست ترد حداقل به عمق ۱٫۵ تا ۲ میلی‌متر نیاز دارد و زاویه تیز اکزیوپالپال مستقیماً موجب تمرکز تنش و ترک در ناحیه ایستموس می‌شود.',
    relatedTaskId: 'op-class-ii-proximal-box',
    relatedImageId: 'img-p4-op-black-class-i-vs-ii',
    referenceIds: ['ref-sturdevant-7e'],
  },
  {
    id: 'q-op-04',
    categoryId: 'cat-operative',
    questionType: 'multiple-choice',
    difficulty: 'intermediate',
    promptFa: 'حداکثر ضخامت توصیه‌شده هر لایه کامپوزیت رزینی متعارف برای اطمینان از پلیمریزاسیون کافی و کنترل انقباض چیست؟',
    options: ['تا ۲ میلی‌متر', '۴ تا ۵ میلی‌متر در یک لایه یک‌تکه', '۰٫۲ میلی‌متر', '۶ میلی‌متر در حفره‌های خلفی'],
    correctAnswer: 'تا ۲ میلی‌متر',
    correctOptionIndex: 0,
    explanationFa:
      'لایه‌گذاری افزایشی با ضخامت حداکثر ۲ میلی‌متر (به‌ویژه به‌صورت مایل/Oblique) باعث عبور کافی نور لایت‌کیور به کف لایه و کاهش استرس انقباضی دیواره به دیواره (C-Factor) می‌شود.',
    relatedTaskId: 'op-posterior-composite-prep',
    relatedImageId: 'img-p4-op-composite-c-factor-bevel',
    referenceIds: ['ref-sturdevant-7e', 'ref-phillips-13e'],
  },
  {
    id: 'q-op-05',
    categoryId: 'cat-operative',
    questionType: 'matching',
    difficulty: 'introductory',
    promptFa: 'کدام تطابق بین ابزار دستی ترمیمی و کاربرد اصلی آن روی مدل آزمایشگاهی صحیح است؟\n۱) هولن‌بک کارور  ۲) تریمر لبه لثه‌ای (GMT)  ۳) اکسکاواتور قاشقی',
    options: [
      '۱- حکاکی آناتومیک آمالگام و حذف اضافات مارجین، ۲- پخ لبه جینجیوال باکس، ۳- برداشت بافت نرم‌شدۀ شبیه‌سازی‌شده',
      '۱- پخ لبه جینجیوال باکس، ۲- برداشت بافت نرم‌شدۀ شبیه‌سازی‌شده، ۳- فشرده‌سازی اولیه آمالگام',
      '۱- انتقال آمالگام به حفره، ۲- کاروینگ شیارهای اکلوزال، ۳- قرارگیری نقطه‌ای لاینر کلسیم هیدروکساید',
      '۱- بازکردن کلمپ رابردم، ۲- صاف‌کردن ریشه در پریو، ۳- پخ‌زدن لبه مینای قدامی',
    ],
    correctAnswer:
      '۱- حکاکی آناتومیک آمالگام و حذف اضافات مارجین، ۲- پخ لبه جینجیوال باکس، ۳- برداشت بافت نرم‌شدۀ شبیه‌سازی‌شده',
    correctOptionIndex: 0,
    explanationFa:
      'هولن‌بک کارور برای شکل‌دهی سطح و مارجین آمالگام، GMT برای پخ‌زدن کف جینجیوال و حذف منشورهای بدون حمایت، و اکسکاواتور قاشقی برای برداشت کنترل‌شده ساختار نرم‌شده استفاده می‌شود.',
    relatedTaskId: 'op-instruments-isolation',
    referenceIds: ['ref-sturdevant-7e'],
  },
  {
    id: 'q-op-06',
    categoryId: 'cat-operative',
    questionType: 'comparison',
    difficulty: 'intermediate',
    promptFa: 'تفاوت کلیدی حفره کلاس I آمالگام با حفره محافظه‌کارانه کامپوزیت خلفی در تایپودونت چیست؟',
    options: [
      'حفره آمالگام نیازمند همگرایی اکلوزالی دیواره‌ها، کف صاف و عمق حداقل ۱٫۵ م‌م برای گیر مکانیکی است؛ اما حفره کامپوزیت مبتنی بر باندینگ بوده و شکل محافظه‌کارانه بدون گسترش غیرضروری دارد',
      'حفره کامپوزیت نیازمند عمق بیشتر از ۳ میلی‌متر و زاویه‌های داخلی تیزتر نسبت به آمالگام است',
      'در آمالگام باید تمام لبه‌های کووسرفیس با زاویه ۴۵ درجه پخ عریض بخورند و باندینگ اعمال شود',
      'هیچ تفاوتی در اصول خط پایان و فرم نگهداری وجود ندارد',
    ],
    correctAnswer:
      'حفره آمالگام نیازمند همگرایی اکلوزالی دیواره‌ها، کف صاف و عمق حداقل ۱٫۵ م‌م برای گیر مکانیکی است؛ اما حفره کامپوزیت مبتنی بر باندینگ بوده و شکل محافظه‌کارانه بدون گسترش غیرضروری دارد',
    correctOptionIndex: 0,
    explanationFa:
      'آمالگام فاقد پیوند شیمیایی/میکرومکانیکی به دندان است و به زاویه کووسرفیس ۹۰ درجه و گیر مکانیکی نیاز دارد، در حالی که کامپوزیت از چسبندگی ادهزیو بهره می‌برد.',
    relatedTaskId: 'op-posterior-composite-prep',
    relatedImageId: 'img-p4-op-black-class-i-vs-ii',
    referenceIds: ['ref-sturdevant-7e'],
  },
  {
    id: 'q-op-07',
    categoryId: 'cat-operative',
    questionType: 'scenario',
    difficulty: 'intermediate',
    promptFa: 'در حین ترمیم کامپوزیت کلاس II، پس از قراردادن نوار ماتریکس سکشنال متوجه می‌شوید فضای کوچکی بین لبه جینجیوال نوار و دیواره دندان باقی مانده است. صحیح‌ترین اقدام پیش از باندینگ و کامپوزیت چیست؟',
    options: [
      'استقرار محکم وج (Wedge) مناسب از سمت پهن‌تر آمبراژور لثه‌ای برای تطابق کامل نوار با دیواره جینجیوال و جبران ضخامت نوار',
      'پرکردن فضای خالی با کامپوزیت فلو بدون تغییر ماتریکس',
      'برداشتن نوار ماتریکس و تراش پهن‌تر دیواره باکال',
      'کیورکردن لایه اول و سپس قراردادن وج پس از اتمام ترمیم',
    ],
    correctAnswer:
      'استقرار محکم وج (Wedge) مناسب از سمت پهن‌تر آمبراژور لثه‌ای برای تطابق کامل نوار با دیواره جینجیوال و جبران ضخامت نوار',
    correctOptionIndex: 0,
    explanationFa:
      'وج چوبی یا پلاستیکی با تطابق‌دادن نوار به کف جینجیوال از ایجاد پله/آویزان‌شدگی (Overhang) جلوگیری کرده و هم‌زمان جداسازی خفیف دندان‌ها را برای تماس محکم فراهم می‌کند.',
    relatedTaskId: 'op-class-ii-proximal-box',
    relatedImageId: 'img-op-sectional-matrix-svg',
    referenceIds: ['ref-sturdevant-7e'],
  },
  {
    id: 'q-op-08',
    categoryId: 'cat-operative',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'در نمودار اصول محافظت پالپ و لایه‌ها، لاینر کلسیم هیدروکساید در چه شرایطی و به چه نحوی روی عاج عمقی مدل قرار می‌گیرد؟',
    options: [
      'به‌صورت نقطه‌ای و بسیار نازک (< ۰٫۵ م‌م) فقط روی عمیق‌ترین نقطه نزدیک شاخک پالپ و سپس پوشش آن با بیس RMGI پیش از اسید اچ',
      'به‌عنوان پوشش ضخیم روی کل دیواره‌های جانبی تا لبه مینایی کووسرفیس',
      'به‌عنوان ماده جایگزین کامل لایه کامپوزیت نهایی در سطح اکلوزال',
      'به‌صورت مستقیم روی مینای اچ‌شده برای افزایش باند کامپوزیت',
    ],
    correctAnswer:
      'به‌صورت نقطه‌ای و بسیار نازک (< ۰٫۵ م‌م) فقط روی عمیق‌ترین نقطه نزدیک شاخک پالپ و سپس پوشش آن با بیس RMGI پیش از اسید اچ',
    correctOptionIndex: 0,
    explanationFa:
      'کلسیم هیدروکساید استحکام مکانیکی پایینی دارد و در تماس با اسید اچ حل می‌شود؛ بنابراین فقط نقطه‌ای در کف عمقی قرار گرفته و با بیس گلاس‌آینومر محافظت می‌شود.',
    relatedTaskId: 'op-pulp-protection-liners',
    relatedImageId: 'img-p4-op-pulp-protection-liners',
    referenceIds: ['ref-sturdevant-7e'],
  },
  {
    id: 'q-op-09',
    categoryId: 'cat-operative',
    questionType: 'short-answer',
    difficulty: 'introductory',
    promptFa: 'در استفاده از دیسک‌های پرداخت آلومینیوم اکسید روی کامپوزیت قدامی، چرا شستشو و خشک‌کردن نمونه بین هر مرحله زبری (Coarse به Superfine) ضروری است؟',
    correctAnswer:
      'تا ذرات ساینده درشت باقی‌مانده از مرحله قبل از سطح ترمیم پاک شوند و هنگام کار با دیسک نرم‌تر، خراش جدید روی سطح ایجاد نکنند.',
    explanationFa:
      'اگر ذرات ساینده زبر مرحله قبل روی سطح دندان باقی بمانند، هنگام استفاده از دیسک پولیش نهایی باعث خط و خش مجدد و کاهش جلای سطحی می‌شوند.',
    relatedTaskId: 'op-class-iii-iv-anterior',
    relatedImageId: 'img-op-selective-etch-svg',
    referenceIds: ['ref-sturdevant-7e'],
  },
  {
    id: 'q-op-10',
    categoryId: 'cat-operative',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'هنگام پرداخت (Polishing) ترمیم آمالگام در جلسه دوم آزمایشگاهی، کدام اصل برای جلوگیری از آسیب حرارتی و افت کیفیت سطحی ضروری است؟',
    options: [
      'استفاده از سرعت پایین، فشار سبک و ضربه‌های متناوب با زمان استراحت (به‌همراه آب یا پامیس مرطوب) پس از گذشت حداقل ۲۴ ساعت از تراکم',
      'پرداخت بلافاصله ۱۰ دقیقه پس از تریتوریشن با توربین سرعت بالا و بدون آب',
      'تراش عمیق تمام شیارها با فرز فیشور تیز در انتهای کار',
      'استفاده از اسید اچ ۳۷٪ برای افزایش براقیت آمالگام',
    ],
    correctAnswer:
      'استفاده از سرعت پایین، فشار سبک و ضربه‌های متناوب با زمان استراحت (به‌همراه آب یا پامیس مرطوب) پس از گذشت حداقل ۲۴ ساعت از تراکم',
    correctOptionIndex: 0,
    explanationFa:
      'تولید حرارت اصطکاکی بالای ۶۰ درجه سانتی‌گراد موجب کشیده‌شدن فازهای غنی از جیوه به سطح و افت استحکام و تغییر رنگ آمالگام می‌شود؛ لذا پرداخت پس از ست‌شدن کامل و با سرعت پایین انجام می‌گیرد.',
    relatedTaskId: 'op-amalgam-polishing-carving',
    relatedImageId: 'img-p4-op-amalgam-finished-restoration',
    referenceIds: ['ref-sturdevant-7e'],
  },
  {
    id: 'q-op-11',
    categoryId: 'cat-operative',
    questionType: 'error-recognition',
    difficulty: 'advanced',
    promptFa: 'در بررسی رابردم نصب‌شده روی مدل تایپودونت، دیده می‌شود که شیت لاستیکی دور طوق دندان هدف حالت کشیده و معلق دارد و مایعات از حاشیه آن عبور می‌کنند. علت رایج این خطا کدام است؟',
    options: [
      'عدم برگرداندن لبه سوراخ لاستیک به داخل سالکوس (Inversion) یا سوراخ‌کردن بیش‌ازحد بزرگ/بیش‌ازحد نزدیک به هم',
      'استفاده از کلمپ دارای دو بال متناسب با قطر سرویکال دندان',
      'عبوردادن ایمن نخ دندان از نقاط تماس پروگزیمال برای نشستن لاستیک',
      'تست پایداری چهارنقطه‌ای پخ‌های فک کلمپ روی طوق دندان',
    ],
    correctAnswer:
      'عدم برگرداندن لبه سوراخ لاستیک به داخل سالکوس (Inversion) یا سوراخ‌کردن بیش‌ازحد بزرگ/بیش‌ازحد نزدیک به هم',
    correctOptionIndex: 0,
    explanationFa:
      'برای ایجاد سیل کامل رطوبتی، لبه لاستیک باید با جریان ملایم هوا و ابزار پلاستیکی به سمت اپیکالی داخل سالکوس برگردانده (Invert) شود و فاصله سوراخ‌ها متناسب با الگو باشد.',
    relatedTaskId: 'op-instruments-isolation',
    relatedImageId: 'img-op-rubber-dam',
    referenceIds: ['ref-sturdevant-7e'],
  },

  // =========================================================================
  // 02. ENDODONTICS (11 questions)
  // =========================================================================
  {
    id: 'q-endo-01',
    categoryId: 'cat-endodontics',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'در سیستم کدگذاری رنگی بین‌المللی ISO برای فایل‌های دستی اندودانتیکس، کدام رنگ‌ها به ترتیب بیانگر سایزهای ۱۵، ۲۰، ۲۵ و ۳۰ هستند؟',
    options: [
      'سفید (۱۵)، زرد (۲۰)، قرمز (۲۵)، آبی (۳۰)',
      'زرد (۱۵)، قرمز (۲۰)، سبز (۲۵)، سیاه (۳۰)',
      'صورتی (۱۵)، سفید (۲۰)، زرد (۲۵)، سبز (۳۰)',
      'آبی (۱۵)، سفید (۲۰)، سیاه (۲۵)، قرمز (۳۰)',
    ],
    correctAnswer: 'سفید (۱۵)، زرد (۲۰)، قرمز (۲۵)، آبی (۳۰)',
    correctOptionIndex: 0,
    explanationFa:
      'چرخه ۶ رنگی استاندارد ISO از سایز ۱۵ (سفید) شروع شده و به ترتیب زرد (۲۰)، قرمز (۲۵)، آبی (۳۰)، سبز (۳۵) و سیاه (۴۰) ادامه می‌یابد.',
    relatedTaskId: 'endo-instruments-anatomy',
    relatedImageId: 'img-endo-hand-files',
    referenceIds: ['ref-cohen-12e', 'ref-ingle-7e'],
  },
  {
    id: 'q-endo-02',
    categoryId: 'cat-endodontics',
    questionType: 'image-identification',
    difficulty: 'introductory',
    promptFa: 'با توجه به الگوی شماتیک حفره‌های دسترسی اندو، فرم کلی حفره دسترسی در دندان ثنایای بالا، پرمولر بالا و مولر اول بالا به ترتیب کدام است؟',
    options: [
      'قدامی بالا: مثلثی با قاعده انسیزال؛ پرمولر بالا: بیضی کشیده باکولینگوال؛ مولر بالا: لوزی/مثلثی متمایل به مزیال',
      'قدامی بالا: بیضی؛ پرمولر بالا: دایره‌ای کوچک؛ مولر بالا: مستطیلی در ثلث دیستال',
      'همه گروه‌های دندانی دارای حفره دسترسی دایره‌ای مرکز تاج هستند',
      'قدامی بالا: ذوزنقه‌ای؛ پرمولر بالا: مثلثی؛ مولر بالا: خطی مزیودیستال',
    ],
    correctAnswer:
      'قدامی بالا: مثلثی با قاعده انسیزال؛ پرمولر بالا: بیضی کشیده باکولینگوال؛ مولر بالا: لوزی/مثلثی متمایل به مزیال',
    correctOptionIndex: 0,
    explanationFa:
      'شکل حفره دسترسی انعکاسی از آناتومی اتاقک پالپ و تعداد اوریفیس‌هاست: ثنایا مثلثی (پوشش دو شاخک پالپ)، پرمولر بالا بیضی باکولینگوال و مولر بالا لوزی مزیالی بدون عبور از ابلیگ ریج در صورت سالم‌بودن.',
    relatedTaskId: 'endo-access-anterior-premolar',
    relatedImageId: 'img-endo-access-outlines-svg',
    referenceIds: ['ref-cohen-12e'],
  },
  {
    id: 'q-endo-03',
    categoryId: 'cat-endodontics',
    questionType: 'multiple-choice',
    difficulty: 'intermediate',
    promptFa: 'در ریشه مزیوباکال مولر اول بالا یا بسیاری از ریشه‌های پرمولر، پیکربندی Vertucci Type II چه ویژگی‌ای دارد؟',
    options: [
      'دو کانال مجزا از اتاقک پالپ خارج می‌شوند و پیش از اپکس به یک کانال مشترک ادغام می‌گردند (2-1)',
      'یک کانال از اتاقک پالپ خارج شده و در میانه ریشه به دو کانال مجزا تقسیم می‌شود (1-2)',
      'دو کانال کاملاً مجزا با دو فورامن اپیکال جداگانه وجود دارد (2-2)',
      'یک کانال به دو شاخه تقسیم شده و دوباره در اپکس به هم می‌رسند (1-2-1)',
    ],
    correctAnswer:
      'دو کانال مجزا از اتاقک پالپ خارج می‌شوند و پیش از اپکس به یک کانال مشترک ادغام می‌گردند (2-1)',
    correctOptionIndex: 0,
    explanationFa:
      'در طبقه‌بندی ورتوچی: Type I (1)، Type II (2-1)، Type III (1-2-1) و Type IV (2) از الگوهای کلیدی مورد ارزیابی در تمرین‌های تشریح آناتومی کانال هستند.',
    relatedTaskId: 'endo-canal-morphology-classification',
    relatedImageId: 'img-p4-endo-vertucci-canal-configs',
    referenceIds: ['ref-cohen-12e', 'ref-ingle-7e'],
  },
  {
    id: 'q-endo-04',
    categoryId: 'cat-endodontics',
    questionType: 'error-recognition',
    difficulty: 'intermediate',
    promptFa: 'دانشجو هنگام دسترسی به کانال ریشه دندان قدامی روی مدل فانتوم، حفره را فقط از روی نقطه وسط لینگوال به صورت مستقیم عمود بر محور تاج هدایت کرده و متوجه دیواره پله‌دار در سطح لینگوال شده است. پیامد اصلی باقی‌ماندن شولدر لینگوال (Lingual Shoulder) چیست؟',
    options: [
      'عدم دستیابی به مسیر مستقیم فایل (Straight-Line Access)، خم‌شدن مداوم فایل، احتمال ایجاد پله (Ledge) در دیواره لبیال و باقی‌ماندن دبری در شاخک پالپی',
      'افزایش استحکام تاج و سهولت بیشتر در یافتن طول کارکرد',
      'کاهش نیاز به شستشو و جلوگیری از زردشدن عاج',
      'ایجاد گوتاپرکای فشرده‌تر بدون نیاز به اسپریدر',
    ],
    correctAnswer:
      'عدم دستیابی به مسیر مستقیم فایل (Straight-Line Access)، خم‌شدن مداوم فایل، احتمال ایجاد پله (Ledge) در دیواره لبیال و باقی‌ماندن دبری در شاخک پالپی',
    correctOptionIndex: 0,
    explanationFa:
      'شولدر لینگوال و سقف باقیمانده اتاقک پالپ فایل را منحرف کرده و باعث فشار نامتعادل روی دیواره مقابل و خطای لج یا ترانسپورتیشن می‌شود.',
    relatedTaskId: 'endo-access-anterior-premolar',
    relatedImageId: 'img-p4-endo-procedural-errors-ledge-perf',
    referenceIds: ['ref-cohen-12e', 'ref-aae-guide-clinical'],
  },
  {
    id: 'q-endo-05',
    categoryId: 'cat-endodontics',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'در نمودار تعیین طول کارکرد (Working Length)، رابر استاپ فایل اندو باید روی کدام بخش تنظیم شود و انتهای فایل در رادیوگرافی کنترل آزمایشگاهی کجا قرار گیرد؟',
    options: [
      'استاپ عمود بر یک نقطه مرجع کرونالی پایدار (نوک کاسپ یا لبه انسیزال صاف) و نوک فایل در فاصله ۰٫۵ تا ۱ میلی‌متری کوتاه‌تر از اپکس رادیوگرافیک',
      'استاپ روی سقف پلاستیکی رابردم و نوک فایل ۲ میلی‌متر بیرون‌زده از اپکس',
      'استاپ مماس با لبه لثه مدل و نوک فایل ۵ میلی‌متر کوتاه‌تر از اپکس',
      'نیازی به نقطه مرجع ثابت نیست و می‌توان با هر لبه دیواره تغییریافته اندازه‌گیری کرد',
    ],
    correctAnswer:
      'استاپ عمود بر یک نقطه مرجع کرونالی پایدار (نوک کاسپ یا لبه انسیزال صاف) و نوک فایل در فاصله ۰٫۵ تا ۱ میلی‌متری کوتاه‌تر از اپکس رادیوگرافیک',
    correctOptionIndex: 0,
    explanationFa:
      'نقطه مرجع ثابت تضمین می‌کند در تمام طول تمرین فایل‌ها و مخروط‌های گوتاپرکا به طول یکسان و تا تنگی اپیکال (حدود ۰٫۵–۱ م‌م کوتاه‌تر از اپکس رادیوگرافیک) برسند.',
    relatedTaskId: 'endo-working-length-radiograph',
    relatedImageId: 'img-p4-endo-working-length-radiograph',
    referenceIds: ['ref-cohen-12e', 'ref-aae-guide-clinical'],
  },
  {
    id: 'q-endo-06',
    categoryId: 'cat-endodontics',
    questionType: 'scenario',
    difficulty: 'advanced',
    promptFa: 'در حین شکل‌دهی یک کانال منحنی در بلوک شفاف اندو، فایل دستی به طول کارکرد نمی‌رسد و در فاصله ۳ میلی‌متری مانده به انتها به یک مانع سفت برخورد می‌کند. محتمل‌ترین خطا و اقدام آموزشی صحیح چیست؟',
    options: [
      'ایجاد پله (Ledge)؛ از فشار عمودی با فایل ضخیم‌تر خودداری کرده و با فایل نازک‌تر ازقبل‌خمیده (Pre-curved #10 K-file) همراه با روانکار/شستشو مسیر اصلی را بازیابی کنید',
      'استفاده از فایل #40 مستقیم با فشار قوی برای سوراخ‌کردن دیواره مانع',
      'بریدن نوک فایل و شروع فوری پرکردن با گوتاپرکا در همان طول کوتاه‌شده',
      'ورود مستقیم دریل گیتس گلیدن تا محل مانع',
    ],
    correctAnswer:
      'ایجاد پله (Ledge)؛ از فشار عمودی با فایل ضخیم‌تر خودداری کرده و با فایل نازک‌تر ازقبل‌خمیده (Pre-curved #10 K-file) همراه با روانکار/شستشو مسیر اصلی را بازیابی کنید',
    correctOptionIndex: 0,
    explanationFa:
      'فشاردادن فایل ضخیم و مستقیم روی پله فقط دیواره خارجی انحنا را عمیق‌تر کرده و منجر به پرفوریشن جانبی می‌شود؛ بای‌پس پله با فایل شماره ۸ یا ۱۰ خم‌شده انجام می‌شود.',
    relatedTaskId: 'endo-procedural-errors-management',
    relatedImageId: 'img-p4-endo-procedural-errors-ledge-perf',
    referenceIds: ['ref-cohen-12e', 'ref-ingle-7e'],
  },
  {
    id: 'q-endo-07',
    categoryId: 'cat-endodontics',
    questionType: 'multiple-choice',
    difficulty: 'intermediate',
    promptFa: 'پیش از وارد کردن فایل چرخشی نیکل‌تیتانیوم (NiTi Rotary) به کانال مدل در آزمایشگاه، ایجاد Glide Path با فایل دستی حداقل تا چه سایزی ضروری است؟',
    options: [
      'دست‌کم تا فایل دستی #۱۵ (و تداوم باز بودن کانال / Patency) به طول کارکرد کامل',
      'فایل دستی #۴۰ به‌عنوان اولین ابزار ورودی به کانال منحنی',
      'فایل چرخشی NiTi نیازی به پیش‌گشادسازی و مسیر راهنما ندارد',
      'فقط استفاده از باربد بروچ در انتهای کانال',
    ],
    correctAnswer: 'دست‌کم تا فایل دستی #۱۵ (و تداوم باز بودن کانال / Patency) به طول کارکرد کامل',
    correctOptionIndex: 0,
    explanationFa:
      'ایجاد Glide Path باز با فایل دستی ظریف (#10 و #15) خطر قفل‌شدن نوک فایل چرخشی در دیواره کانال (Taper Lock) و شکستگی پیچشی (Torsional Fracture) را به‌شدت کاهش می‌دهد.',
    relatedTaskId: 'endo-rotary-niti-glidepath',
    relatedImageId: 'img-p4-endo-separated-file-hazard',
    referenceIds: ['ref-cohen-12e', 'ref-aae-guide-clinical'],
  },
  {
    id: 'q-endo-08',
    categoryId: 'cat-endodontics',
    questionType: 'comparison',
    difficulty: 'introductory',
    promptFa: 'تفاوت ساختاری و حرکتی فایل K-File با فایل Hedstrom (H-File) در پره‌کلینیک چیست؟',
    options: [
      'K-File با مقطع مربعی/مثلثی برای حرکت Watch-Winding و ایجاد مسیر راهنما مناسب است؛ H-File با مقطع حلقوی مارپیچ برنده فقط در حرکت کششی رو به بیرون (Filing/Pull) کاربرد دارد و نباید در کانال چرخانده شود',
      'H-File برای چرخش کامل ۳۶۰ درجه در کانال‌های تنگ و منحنی طراحی شده است',
      'K-File تنها برای برداشت گوتاپرکا و H-File فقط برای اندازه‌گیری رادیوگرافیک است',
      'هر دو فایل ساختاری یکسان دارند و تنها رنگ دسته آن‌ها متفاوت است',
    ],
    correctAnswer:
      'K-File با مقطع مربعی/مثلثی برای حرکت Watch-Winding و ایجاد مسیر راهنما مناسب است؛ H-File با مقطع حلقوی مارپیچ برنده فقط در حرکت کششی رو به بیرون (Filing/Pull) کاربرد دارد و نباید در کانال چرخانده شود',
    correctOptionIndex: 0,
    explanationFa:
      'چرخاندن H-File در کانال باریک باعث گیرکردن شیارهای عمیق آن در عاج و شکستن سریع فایل می‌شود؛ H-File منحصراً برای کشیدن روی دیواره در مسیر خروج استفاده می‌شود.',
    relatedTaskId: 'endo-instruments-anatomy',
    relatedImageId: 'img-endo-instruments-kit',
    referenceIds: ['ref-cohen-12e', 'ref-ingle-7e'],
  },
  {
    id: 'q-endo-09',
    categoryId: 'cat-endodontics',
    questionType: 'short-answer',
    difficulty: 'intermediate',
    promptFa: 'مفهوم Tug-Back هنگام انتخاب مخروط اصلی گوتاپرکا (Master Cone) در تمرین پرکردن کانال چیست؟',
    correctAnswer:
      'احساس مقاومت کششی خفیف و اصطکاک کنترل‌شده هنگام تلاش برای بیرون کشیدن مخروط گوتاپرکا پس از نشست کامل در طول کارکرد، که نشان‌دهنده تطابق مخروط با یک‌سوم اپیکال کانال است.',
    explanationFa:
      'نبود Tug-Back نشانه شل‌بودن مخروط یا کوتاه‌تر قرارگرفتن آن از تنگی اپیکال آماده شده است و نیاز به بررسی مجدد سایز مخروط یا طول کارکرد دارد.',
    relatedTaskId: 'endo-wl-cleaning-obturation',
    relatedImageId: 'img-endo-blausen-rootcanal',
    referenceIds: ['ref-cohen-12e'],
  },
  {
    id: 'q-endo-10',
    categoryId: 'cat-endodontics',
    questionType: 'matching',
    difficulty: 'intermediate',
    promptFa: 'کدام تطابق بین خطای فنی در ابزاراندازی کانال ریشه و تعریف آن صحیح است؟\n۱) Zipping  ۲) Strip Perforation  ۳) Apical Transportation',
    options: [
      '۱- گشادشدن بیضی‌شکل فورامن اپیکال در دیواره بیرونی انحنا، ۲- سوراخ‌شدگی طولی دیواره داخلی (Danger Zone) انحنا، ۳- منحرف‌شدن مسیر انتهایی کانال از محور اصلی',
      '۱- باقی‌ماندن شاخک پالپ، ۲- شکستن فرز در اتاقک پالپ، ۳- پرکردن بیش از حد سیلر',
      '۱- سوراخ‌شدن سقف اتاقک پالپ، ۲- گشادشدن کرونالی، ۳- تغییر رنگ عاج',
      '۱- استفاده از رابردم، ۲- تعیین طول با سوند، ۳- استفاده از فایل سفید',
    ],
    correctAnswer:
      '۱- گشادشدن بیضی‌شکل فورامن اپیکال در دیواره بیرونی انحنا، ۲- سوراخ‌شدگی طولی دیواره داخلی (Danger Zone) انحنا، ۳- منحرف‌شدن مسیر انتهایی کانال از محور اصلی',
    correctOptionIndex: 0,
    explanationFa:
      'فایل‌های سفت در کانال منحنی تمایل به صاف‌شدن دارند؛ لذا در اپکس دیواره بیرونی را زیپ می‌کنند و در کرونال/میانی به دیواره داخلی فورکیشن (Danger Zone) آسیب می‌زنند.',
    relatedTaskId: 'endo-procedural-errors-management',
    relatedImageId: 'img-p4-endo-procedural-errors-ledge-perf',
    referenceIds: ['ref-cohen-12e', 'ref-ingle-7e'],
  },
  {
    id: 'q-endo-11',
    categoryId: 'cat-endodontics',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'قوانین آناتومیک کراسنر و رانکو (Krasner & Rankow) در کف اتاقک پالپ مولرها بر چه اصلی تاکید دارد؟',
    options: [
      'رنگ کف اتاقک پالپ همیشه تیره‌تر از دیواره‌های اطراف است و اوریفیس کانال‌ها در مرز محل اتصال دیواره به کف تیره قرار دارند',
      'اوریفیس کانال‌ها همیشه در روشن‌ترین نقطه سفید دیواره تاجی هستند',
      'دیواره‌های محوری اتاقک پالپ هیچ ارتباط متقارنی با موقعیت ریشه‌ها ندارند',
      'سقف اتاقک پالپ باید فقط در مرکز سوراخ شود و شاخک‌ها دست‌نخورده بمانند',
    ],
    correctAnswer:
      'رنگ کف اتاقک پالپ همیشه تیره‌تر از دیواره‌های اطراف است و اوریفیس کانال‌ها در مرز محل اتصال دیواره به کف تیره قرار دارند',
    correctOptionIndex: 0,
    explanationFa:
      'قانون تغییر رنگ (Law of Color Change) و خط نقشه رشد عاج (Developmental Fusion Lines) کلیدی‌ترین راهنمای پیدا کردن دقیق اوریفیس‌های پنهان مثل MB2 روی مدل مولر هستند.',
    relatedTaskId: 'endo-access-molar',
    relatedImageId: 'img-p4-endo-molar-rct-step-by-step',
    referenceIds: ['ref-cohen-12e'],
  },

  // =========================================================================
  // 03. FIXED PROSTHODONTICS (11 questions)
  // =========================================================================
  {
    id: 'q-fp-01',
    categoryId: 'cat-fixed-prosthodontics',
    questionType: 'image-identification',
    difficulty: 'introductory',
    promptFa: 'در نمودار مقایسه خطوط پایان تراش (Finish Lines)، کدام خط پایان برای روکش تمام‌فلزی و همچنین برای روکش تمام‌سرامیک لیتیوم دی‌سیلیکات/فلسپاتیک به‌ترتیب مناسب‌تر است؟',
    options: [
      'چمفر (Chamfer) برای تمام‌فلزی و شولدر ۹۰ درجه گردشده / چمفر عمیق برای تمام‌سرامیک',
      'شولدر تیز بدون حمایت برای فلزی و لبه پَرمانند (Feather-edge) برای سرامیک فلدسپاتیک',
      'فقط لبه نامشخص (Knife-edge) برای همه انواع روکش‌ها',
      'تراش پله‌دار معکوس در هر دو گروه',
    ],
    correctAnswer:
      'چمفر (Chamfer) برای تمام‌فلزی و شولدر ۹۰ درجه گردشده / چمفر عمیق برای تمام‌سرامیک',
    correctOptionIndex: 0,
    explanationFa:
      'روکش تمام‌فلزی با حداقل تراش چمفر استحکام کافی دارد؛ در حالی که تمام‌سرامیک‌های شیشه‌ای نیازمند ضخامت مارجینال یکنواخت (۰٫۸–۱ م‌م شولدر با زاویه داخلی گرد یا دیپ چمفر) بدون زاویه تیز داخلی هستند.',
    relatedTaskId: 'fp-instruments-principles',
    relatedImageId: 'img-fp-finish-lines-svg',
    referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
  },
  {
    id: 'q-fp-02',
    categoryId: 'cat-fixed-prosthodontics',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'میزان بهینه زاویه همگرایی کلی (Total Occlusal Convergence / Taper) در تراش تک‌روکش در آزمایشگاه پروتز ثابت چقدر است؟',
    options: ['۶ تا ۱۰ درجه (یا به طور عملی ۶ تا ۱۲ درجه بدون آندرکات)', '۰ درجه مطلق با دیواره‌های کاملاً موازی عمودی', '۳۰ تا ۴۰ درجه مخروطی', '۵۰ درجه در تمام دیواره‌ها'],
    correctAnswer: '۶ تا ۱۰ درجه (یا به طور عملی ۶ تا ۱۲ درجه بدون آندرکات)',
    correctOptionIndex: 0,
    explanationFa:
      'تقارب بیش‌ازحد (Over-tapering) موجب از دست رفتن شدید گیر و مقاومت روکش می‌شود و تقارب صفر درجه مانع خروج سمان و نشست کامل روکش می‌گردد.',
    relatedTaskId: 'fp-instruments-principles',
    relatedImageId: 'img-fp-path-taper-svg',
    referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
  },
  {
    id: 'q-fp-03',
    categoryId: 'cat-fixed-prosthodontics',
    questionType: 'error-recognition',
    difficulty: 'intermediate',
    promptFa: 'در تراش سطح لبیال دندان ثنایای بالا برای روکش تمام‌سرامیک یا ونیر، تراش تک‌صفحه‌ای (یک پلین صاف از سرویکال تا انسیزال) چه خطایی ایجاد می‌کند؟',
    options: [
      'کاهش ناکافی در ثلث انسیزالی همراه با نزدیک‌شدن خطرناک به شاخک پالپ یا شکل‌گیری روکش بیش‌ازحد برآمده (Over-contoured)',
      'بهبود زیبایی و تطابق بهتر ضخامت سرامیک در هر سه ثلث',
      'حفظ تمامیت ساختار مارجینال بدون نیاز به لبه انسیزال',
      'کاهش احتمال پریدگی لبه سرامیک',
    ],
    correctAnswer:
      'کاهش ناکافی در ثلث انسیزالی همراه با نزدیک‌شدن خطرناک به شاخک پالپ یا شکل‌گیری روکش بیش‌ازحد برآمده (Over-contoured)',
    correctOptionIndex: 0,
    explanationFa:
      'سطح لبیال ثنایاها خمیدگی دوپلینه (سرویکال موازی مسیر نشست و انسیزال مایل به پالاتال) دارد؛ تراش با فرز در دو جهت (Two-Plane Reduction) هم ضخامت یکنواخت سرامیک را تامین می‌کند و هم پالپ را حفظ می‌نماید.',
    relatedTaskId: 'fp-anterior-all-ceramic',
    relatedImageId: 'img-p4-fp-depth-orientation-grooves',
    referenceIds: ['ref-rosenstiel-6e', 'ref-shillingburg-4e'],
  },
  {
    id: 'q-fp-04',
    categoryId: 'cat-fixed-prosthodontics',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'تصویر شماتیک خط پایان تراش برای لمینیت ونیر سرامیکی کدام نوع مارجین و محل قرارگیری را نشان می‌دهد؟',
    options: [
      'چمفر کم‌عمق (Light Chamfer) ۰٫۳ تا ۰٫۵ میلی‌متری محدود به لایه مینا در نزدیکی مارجین لثه',
      'شولدر عمیق ۲ میلی‌متری در عمق عاج ساب‌جینجیوال',
      'خط پایان نامشخص روی ریشه',
      'تراش کامل ۳۶۰ درجه با دیواره پالاتال صاف',
    ],
    correctAnswer: 'چمفر کم‌عمق (Light Chamfer) ۰٫۳ تا ۰٫۵ میلی‌متری محدود به لایه مینا در نزدیکی مارجین لثه',
    correctOptionIndex: 0,
    explanationFa:
      'حفظ مینای سرویکال در تراش ونیر حیاتی است زیرا استحکام باند ادهزیو به مینا بسیار بالاتر از عاج است و لبه چمفر خفیف باعث استقرار دقیق ونیر بدون اورکانتور می‌شود.',
    relatedTaskId: 'fp-ceramic-veneer-prep',
    relatedImageId: 'img-p4-fp-veneer-light-chamfer-margin',
    referenceIds: ['ref-rosenstiel-6e'],
  },
  {
    id: 'q-fp-05',
    categoryId: 'cat-fixed-prosthodontics',
    questionType: 'multiple-choice',
    difficulty: 'intermediate',
    promptFa: 'در تراش روکش PFM مولر، چه میزان کاهش اکلوزالی روی کاسپ‌های فانکشنال (پالاتال بالا و باکال پایین) در مقایسه با کاسپ‌های غیرفانکشنال مورد نیاز است؟',
    options: [
      'حدود ۱٫۵ تا ۲ میلی‌متر روی کاسپ فانکشنال (برای پرسلن + فلز) و ۱ تا ۱٫۵ میلی‌متر روی کاسپ غیرفانکشنال، همراه با ایجاد بیول کاسپ فانکشنال (Functional Cusp Bevel)',
      '۰٫۵ میلی‌متر روی کاسپ فانکشنال و ۳ میلی‌متر روی کاسپ غیرفانکشنال',
      'کاهش یکسان ۰٫۳ میلی‌متری کل سطح اکلوزال بدون پخ کاسپ',
      'حذف کامل تمام کاسپ‌ها تا سطح لثه',
    ],
    correctAnswer:
      'حدود ۱٫۵ تا ۲ میلی‌متر روی کاسپ فانکشنال (برای پرسلن + فلز) و ۱ تا ۱٫۵ میلی‌متر روی کاسپ غیرفانکشنال، همراه با ایجاد بیول کاسپ فانکشنال (Functional Cusp Bevel)',
    correctOptionIndex: 0,
    explanationFa:
      'Functional Cusp Bevel ضخامت کافی ماده ترمیمی را دقیقاً در ناحیه‌ای فراهم می‌کند که در تماس‌های اکلوژنی بیشترین بار فشاری را تحمل می‌کند.',
    relatedTaskId: 'fp-posterior-pfm-crown',
    relatedImageId: 'img-fp-ceramic-crown-prep',
    referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
  },
  {
    id: 'q-fp-06',
    categoryId: 'cat-fixed-prosthodontics',
    questionType: 'scenario',
    difficulty: 'intermediate',
    promptFa: 'هنگام ارزیابی قالب دومرحله‌ای PVS پس از بستن نخ رترکشن در آزمایشگاه، متوجه وجود پاره شدن نازک ماده لایت‌بادی در خط پایان و حباب هوا در مارجین می‌شوید. محتمل‌ترین علت کدام است؟',
    options: [
      'باقی‌ماندن رطوبت در سالکوس، قراردادن ناکافی نخ رترکشن یا نرسیدن سرنگ تزریق لایت‌بادی به دور ۳۶۰ درجه خط پایان',
      'استفاده از دستکش وینیل هنگام ورزدادن خمیر پوتی',
      'ایجاد مسیر خروج و کانال‌های آزادکننده (Vents) روی پوتی اولیه',
      'استفاده از سینی قالب‌گیری صلب بدون انعطاف',
    ],
    correctAnswer:
      'باقی‌ماندن رطوبت در سالکوس، قراردادن ناکافی نخ رترکشن یا نرسیدن سرنگ تزریق لایت‌بادی به دور ۳۶۰ درجه خط پایان',
    correctOptionIndex: 0,
    explanationFa:
      'سرنگ لایت‌بادی باید با نوک درون سالکوس به‌صورت پیوسته و بدون بلندکردن نوک تزریق شود تا هوا حبس نشود و رترکشن کافی فضای لازم را برای ضخامت ماده فراهم کرده باشد.',
    relatedTaskId: 'fp-impressions-retraction-cord',
    relatedImageId: 'img-p4-fp-cord-packing-putty-wash',
    referenceIds: ['ref-rosenstiel-6e', 'ref-shillingburg-4e'],
  },
  {
    id: 'q-fp-07',
    categoryId: 'cat-fixed-prosthodontics',
    questionType: 'comparison',
    difficulty: 'intermediate',
    promptFa: 'در تراش انله (Onlay) سرامیکی در مقایسه با تراش روکش کامل، مزیت اصلی و الزام هندسی کلیدی چیست؟',
    options: [
      'حفظ ساختار سالم دیواره باکال یا لینگوال باقی‌مانده؛ همراه با دیواره‌های داخلی واگرا (Divergent) و زوایای داخلی گردشده بدون آندرکات',
      'ایجاد دیواره‌های کاملاً همگرا به سمت اکلوزال مانند حفره آمالگام',
      'تراش ساب‌جینجیوال در هر چهار سطح محوری',
      'نیاز نداشتن به پوشش کاسپ‌های تضعیف‌شده',
    ],
    correctAnswer:
      'حفظ ساختار سالم دیواره باکال یا لینگوال باقی‌مانده؛ همراه با دیواره‌های داخلی واگرا (Divergent) و زوایای داخلی گردشده بدون آندرکات',
    correctOptionIndex: 0,
    explanationFa:
      'رستوریشن‌های غیرمستقیم اینتراکرونال (اینله و انله) برخلاف حفره‌های آمالگام نیازمند دیواره‌های واگرای ۶ تا ۱۰ درجه به سمت اکلوزال هستند تا الگوی مومی یا سرامیک بدون گیر بنشیند.',
    relatedTaskId: 'fp-partial-coverage-onlay',
    relatedImageId: 'img-p4-fp-partial-coverage-onlay',
    referenceIds: ['ref-rosenstiel-6e', 'ref-sturdevant-7e'],
  },
  {
    id: 'q-fp-08',
    categoryId: 'cat-fixed-prosthodontics',
    questionType: 'image-identification',
    difficulty: 'advanced',
    promptFa: 'در بریج زیرکونیا (تصویر پیوست)، کدام نکته در طراحی مارجین اباتمنت و کانکتور حیاتی است؟',
    options: [
      'چمفر یکنواخت یا شولدر گردشده بدون لبه تیز (J-Margin) و سطح مقطع کافی کانکتور با فضای آمبراژور لثه‌ای پاک‌شدنی',
      'فیدر-اج بسیار نازک همراه با بستن کامل فضای بین‌دندانی تا کست لثه',
      'ایجاد زاویه داخلی ۹۰ درجه بسیار تیز روی لبه اکلوزوآگزیال',
      'کاهش سطح مقطع کانکتور به کمتر از ۲ میلی‌متر مربع',
    ],
    correctAnswer:
      'چمفر یکنواخت یا شولدر گردشده بدون لبه تیز (J-Margin) و سطح مقطع کافی کانکتور با فضای آمبراژور لثه‌ای پاک‌شدنی',
    correctOptionIndex: 0,
    explanationFa:
      'لبه‌های لب‌پریده (J-Margin / Lip) در سرامیک‌های کد/کم زیرکونیا یا تمرکز تنش در کانکتور باریک موجب شکستگی حین میلینگ یا بارگذاری می‌شود.',
    relatedTaskId: 'fp-zirconia-crown-margin',
    relatedImageId: 'img-p4-fp-zirconia-bridge-connector',
    referenceIds: ['ref-rosenstiel-6e'],
  },
  {
    id: 'q-fp-09',
    categoryId: 'cat-fixed-prosthodontics',
    questionType: 'short-answer',
    difficulty: 'introductory',
    promptFa: 'در ساخت روکش موقت مستقیم با رزین اکریلیک PMMA روی دندان تایپودونت، چرا باید پیش از سفت‌شدن کامل، روکش را چند بار از روی دندان بلند کرده و جا گذاشت (Pumping)؟',
    correctAnswer:
      'برای جلوگیری از گیر افتادن اکریل سخت‌شده در آندرکات‌های دندان مجاور و پیشگیری از انتقال گرمای واکنش گرمازای پلیمریزاسیون به دندان و مدل.',
    explanationFa:
      'در فاز لاستیکی (Rubbery Stage) پیش از سختی نهایی و پیک حرارتی، خارج‌کردن و سردکردن متناوب روکش موقت از تغییر شکل و گیرکردن دائمی روی اباتمنت جلوگیری می‌کند.',
    relatedTaskId: 'fp-provisional-direct-technique',
    relatedImageId: 'img-p4-fp-provisional-crown-cap',
    referenceIds: ['ref-rosenstiel-6e', 'ref-shillingburg-4e'],
  },
  {
    id: 'q-fp-10',
    categoryId: 'cat-fixed-prosthodontics',
    questionType: 'matching',
    difficulty: 'intermediate',
    promptFa: 'کدام تطابق بین فرز الماسی تراش و نقش آن در پروتز ثابت صحیح است؟\n۱) فرز تیپر سرگرد (Round-End Taper)  ۲) فرز فوتبال  ۳) فرز تیپر باریک سوزنی',
    options: [
      '۱- تراش محور دیواره‌ها و خط پایان چمفر، ۲- تقعر سطح پالاتال/لینگوال قدامی، ۳- بازکردن تماس پروگزیمال بدون آسیب به دندان مجاور',
      '۱- بازکردن تماس پروگزیمال، ۲- خط پایان شولدر ۹۰ درجه، ۳- پولیش کامپوزیت',
      '۱- تراش کف جینجیوال، ۲- پهن‌کردن آمبراژور، ۳- حکاکی آمالگام',
      '۱- تقعر سطح لینگوال، ۲- چمفر عمقی، ۳- تریم آکریل موقت',
    ],
    correctAnswer:
      '۱- تراش محور دیواره‌ها و خط پایان چمفر، ۲- تقعر سطح پالاتال/لینگوال قدامی، ۳- بازکردن تماس پروگزیمال بدون آسیب به دندان مجاور',
    correctOptionIndex: 0,
    explanationFa:
      'انتخاب فرم صحیح فرز (تیپر سرگرد برای چمفر، فوتبال برای تقعر سینگولوم تا لبه انسیزال و سوزنی باریک با محافظت دندان مجاور برای برش پروگزیمال) پایه تراش استاندارد است.',
    relatedTaskId: 'fp-instruments-principles',
    relatedImageId: 'img-p4-inst-diamond-burs-set',
    referenceIds: ['ref-shillingburg-4e', 'ref-rosenstiel-6e'],
  },
  {
    id: 'q-fp-11',
    categoryId: 'cat-fixed-prosthodontics',
    questionType: 'error-recognition',
    difficulty: 'intermediate',
    promptFa: 'در مونت کست دای قابل تفکیک (Removable Die) پروتز ثابت، اگر پین‌های برنجی دای موازی نباشند یا حباب گچ در پایه وجود داشته باشد، چه مشکلی رخ می‌دهد؟',
    options: [
      'دای هنگام خارج و وارد کردن گیر می‌کند یا دچار لق‌شدن و جابه‌جایی می‌شود و خطای تماس پروگزیمال و اکلوژن ایجاد می‌گردد',
      'ماده جداکننده گچ سریع‌تر خشک می‌شود',
      'خط پایان تراش روی دای پررنگ‌تر و دقیق‌تر دیده می‌شود',
      'گیر روکش موقت روی تایپودونت افزایش می‌یابد',
    ],
    correctAnswer:
      'دای هنگام خارج و وارد کردن گیر می‌کند یا دچار لق‌شدن و جابه‌جایی می‌شود و خطای تماس پروگزیمال و اکلوژن ایجاد می‌گردد',
    correctOptionIndex: 0,
    explanationFa:
      'پین‌های راهنمای دای باید کاملاً موازی مسیر خروج و دارای پایه صاف بدون چرخش (ثبات دوپین یا شیار ضدچرخش) باشند تا دقت رابطه‌سازی اکلوژنی حفظ شود.',
    relatedTaskId: 'fp-bridge-provisional-die',
    referenceIds: ['ref-rosenstiel-6e'],
  },

  // =========================================================================
  // 04. COMPLETE DENTURE (11 questions)
  // =========================================================================
  {
    id: 'q-cd-01',
    categoryId: 'cat-complete-denture',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'منطقه اصلی تحمل فشار (Primary Stress-Bearing Area) در فک پایین بی‌دندان کدام ناحیه آناتومیک است؟',
    options: [
      'شلف باکال (Buccal Shelf) — محدود بین خط اوبلیک خارجی و کرست ریج خلفی',
      'تیغه تیز کرست ریج آلوئولار قدامی (Mylohyoid / Sharp Anterior Crest)',
      'توروس مندیبولاریس و فرنوم زبانی',
      'ناحیه سوراخ چانه‌ای (Mental Foramen)',
    ],
    correctAnswer: 'شلف باکال (Buccal Shelf) — محدود بین خط اوبلیک خارجی و کرست ریج خلفی',
    correctOptionIndex: 0,
    explanationFa:
      'شلف باکال دارای استخوان کورتیکال متراکم و جهت عمود بر نیروهای جونده است و به‌عنوان ناحیه اولیه تحمل فشار مندیبل عمل می‌کند، در حالی که کرست تیز و فرنوم‌ها نیاز به ریلیف دارند.',
    relatedTaskId: 'cd-anatomy-primary-cast',
    relatedImageId: 'img-cd-landmarks-tray-svg',
    referenceIds: ['ref-zarb-boucher-13e'],
  },
  {
    id: 'q-cd-02',
    categoryId: 'cat-complete-denture',
    questionType: 'image-identification',
    difficulty: 'introductory',
    promptFa: 'بر اساس نمودار طراحی تری اختصاصی پروتز کامل، لبه تری آکریلی پیش از بردرمولدینگ چه فاصله‌ای باید از عمق وستیبول علامت‌گذاری‌شده روی کست اولیه داشته باشد؟',
    options: [
      'حدود ۲ میلی‌متر کوتاه‌تر از عمق سالکوس (برای ایجاد فضای کافی برای کامپاند سبز بردرمولدینگ)',
      'درست لب‌به‌لب با کف سالکوس و روی فرنوم‌ها',
      '۱۰ میلی‌متر کوتاه‌تر از لبه کرست ریج',
      'فراتر از عمق وستیبول به میزان ۳ میلی‌متر',
    ],
    correctAnswer: 'حدود ۲ میلی‌متر کوتاه‌تر از عمق سالکوس (برای ایجاد فضای کافی برای کامپاند سبز بردرمولدینگ)',
    correctOptionIndex: 0,
    explanationFa:
      'کوتاه‌بودن ۲ میلی‌متری لبه تری اختصاصی اجازه می‌دهد کامپاند سبز یا الاستومر بردرمولدینگ دقیقاً حدود فانکشنال عمق وستیبول و فرنوم‌ها را بدون امتداد بیش‌ازحد ثبت کند.',
    relatedTaskId: 'cd-custom-tray-final-cast',
    relatedImageId: 'img-cd-landmarks-tray-svg',
    referenceIds: ['ref-zarb-boucher-13e'],
  },
  {
    id: 'q-cd-03',
    categoryId: 'cat-complete-denture',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'در نمودار ناحیه مهر خلفی کام (Posterior Palatal Seal / Post-Dam)، محدوده قدامی و خلفی این ناحیه با کدام نشانه‌های آناتومیک مشخص می‌شود؟',
    options: [
      'بین خط لرزان قدامی و خط لرزان خلفی در امتداد بین دو ناچ همولار و در مجاورت فوآ پالاتینا',
      'از پاپیلای انسیزیوال تا کام سخت قدامی (روگای پالاتال)',
      'فقط بر روی توروس پالاتینوس در مرکز کام سخت',
      'روی تیوبرسیته ماگزیلا به سمت وستیبول لبیال',
    ],
    correctAnswer:
      'بین خط لرزان قدامی و خط لرزان خلفی در امتداد بین دو ناچ همولار و در مجاورت فوآ پالاتینا',
    correctOptionIndex: 0,
    explanationFa:
      'پست‌دم پروانه‌ای‌شکل در امتداد ناچ‌های همولار و حوالی فوآ پالاتینا با تراش کنترل‌شده روی مستر کست، جبران‌کننده انقباض پلیمریزاسیون آکریل و تضمین‌کننده مهر خلفی پروتز کامل بالا است.',
    relatedTaskId: 'cd-posterior-palatal-seal',
    relatedImageId: 'img-p4-cd-posterior-palatal-seal',
    referenceIds: ['ref-zarb-boucher-13e'],
  },
  {
    id: 'q-cd-04',
    categoryId: 'cat-complete-denture',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'ابعاد استاندارد ارتفاع قدامی ریم اکلوزال مومی ماگزیلا و مندیبل از عمق وستیبول لبیال هنگام آماده‌سازی اولیه لابراتواری به‌ترتیب چقدر است؟',
    options: [
      'حدود ۲۲ میلی‌متر برای بالا و ۱۸ میلی‌متر برای پایین',
      '۱۰ میلی‌متر برای بالا و ۳۰ میلی‌متر برای پایین',
      '۴۰ میلی‌متر برای بالا و ۴۰ میلی‌متر برای پایین',
      'فقط ۵ میلی‌متر بالای بیس آکریل در هر دو فک',
    ],
    correctAnswer: 'حدود ۲۲ میلی‌متر برای بالا و ۱۸ میلی‌متر برای پایین',
    correctOptionIndex: 0,
    explanationFa:
      'ارتفاع استاندارد ریم مومی (۲۲ م‌م بالا از عمق وستیبول مجاور فرنوم لبیال و ۱۸ م‌م پایین، و مجموعاً ۴۰ م‌م) مبنای شبیه‌سازی تنظیم صفحه اکلوژن و بعد عمودی است.',
    relatedTaskId: 'cd-record-base-occlusion-rim',
    relatedImageId: 'img-p4-cd-record-base-rim-dimensions',
    referenceIds: ['ref-zarb-boucher-13e'],
  },
  {
    id: 'q-cd-05',
    categoryId: 'cat-complete-denture',
    questionType: 'matching',
    difficulty: 'intermediate',
    promptFa: 'صفحه اکلوژن فاکس (Fox Occlusal Plane) در بخش قدامی و خلفی باید با کدام خطوط مرجع صورت/سر فانتوم موازی باشد؟',
    options: [
      'در نمای روبه‌رو موازی خط بین‌مردمکی (Interpupillary Line) و در نمای جانبی موازی خط کمپر (Ala-Tragus Line)',
      'در نمای روبه‌رو موازی محور عمودی بینی و در نمای جانبی موازی خط فرانکفورت با شیب ۴۵ درجه',
      'در نمای روبه‌رو موازی لب پایین و در نمای جانبی عمود بر کف لابراتوار',
      'فقط موازی کف رزین آکریلی مستر کست بدون توجه به سر فانتوم',
    ],
    correctAnswer:
      'در نمای روبه‌رو موازی خط بین‌مردمکی (Interpupillary Line) و در نمای جانبی موازی خط کمپر (Ala-Tragus Line)',
    correctOptionIndex: 0,
    explanationFa:
      'هم‌ترازی صفحه اکلوژن با خط بین‌مردمکی (قدامی) و خط آلا-تراگوس/کمپر (خلفی) پیش‌نیاز تقارن لبخند و انتقال صحیح فیس‌بو است.',
    relatedTaskId: 'cd-facebow-articulator-mounting',
    relatedImageId: 'img-p4-inst-hanau-semi-adjustable-articulator',
    referenceIds: ['ref-zarb-boucher-13e'],
  },
  {
    id: 'q-cd-06',
    categoryId: 'cat-complete-denture',
    questionType: 'multiple-choice',
    difficulty: 'intermediate',
    promptFa: 'در اکلوژن متعادل دوطرفه (Bilateral Balanced Occlusion) پروتز کامل، هدف از تنظیم منحنی‌های جبرانی اسپی (Spee) و ویلسون (Wilson) چیست؟',
    options: [
      'برقراری تماس هم‌زمان دندان‌ها در هر دو سمت کاری و متعادل‌کننده در حرکات طرفی و قدامی/خلفی برای جلوگیری از واژگونی و لقی پروتز',
      'ایجاد تماس صرفاً روی ثنایاهای قدامی و جداکردن تمام دندان‌های خلفی در حرکت طرفی',
      'کاهش تعداد دندان‌های مصنوعی به دو دندان مولر',
      'افزایش ارتفاع عمودی اکلوژن در یک سمت فقط',
    ],
    correctAnswer:
      'برقراری تماس هم‌زمان دندان‌ها در هر دو سمت کاری و متعادل‌کننده در حرکات طرفی و قدامی/خلفی برای جلوگیری از واژگونی و لقی پروتز',
    correctOptionIndex: 0,
    explanationFa:
      'برخلاف دندان‌های طبیعی، در پروتز کامل تماس دوطرفه متعادل هنگام لغزش‌های خارج مرکزی پایداری بیس متحرک را روی ریج بی‌دندان حفظ می‌کند.',
    relatedTaskId: 'cd-balanced-occlusion-setup',
    relatedImageId: 'img-p4-cd-balanced-occlusion-curves',
    referenceIds: ['ref-zarb-boucher-13e'],
  },
  {
    id: 'q-cd-07',
    categoryId: 'cat-complete-denture',
    questionType: 'error-recognition',
    difficulty: 'intermediate',
    promptFa: 'پس از پخت و فلاسک‌گذاری پروتز کامل، افزایش غیرعمدی میله انسیزال آرتیکولاتور در لاب‌ریمانت (مثلاً ۲ میلی‌متر بازشدن میله از میز) به کدام خطای لابراتواری مربوط می‌شود؟',
    options: [
      'بسته‌نشدن کامل فلز-به-فلز لبه‌های مُفل (Flask) در زیر پرس یا سرد/سفت‌شدن زودهنگام آکریل پیش از Trial Pack',
      'قراردادن شیارهای شاخص (Index Grooves) زیر مستر کست',
      'تمیزکردن کامل موم در آب جوش موم‌شویی',
      'استفاده از ریم مومی با عرض ۸ میلی‌متر در خلف',
    ],
    correctAnswer:
      'بسته‌نشدن کامل فلز-به-فلز لبه‌های مُفل (Flask) در زیر پرس یا سرد/سفت‌شدن زودهنگام آکریل پیش از Trial Pack',
    correctOptionIndex: 0,
    explanationFa:
      'باقی‌ماندن لایه اضافی آکریل (Flash) بین دو نیمه مفل باعث ضخیم‌شدن بیس و جابه‌جایی رو به بالای دندان‌ها می‌شود که فقط با لاب‌ریمانت (Laboratory Remount) پیش از خارج‌کردن کست اصلاح‌پذیر است.',
    relatedTaskId: 'cd-flasking-acryl-processing',
    relatedImageId: 'img-p4-cd-denture-flasking-packing',
    referenceIds: ['ref-zarb-boucher-13e', 'ref-phillips-13e'],
  },
  {
    id: 'q-cd-08',
    categoryId: 'cat-complete-denture',
    questionType: 'scenario',
    difficulty: 'advanced',
    promptFa: 'هنگام تعدیل اکلوزالی پروتز پخته‌شده در مرحله Lab Remount، متوجه تماس پیش‌رس تنها بین یک کاسپ باکال مولر بالا و فوسای مرکزی پایین در اکلوژن مرکزی (CO) می‌شوید، ولی در حرکت طرفی تداخلی وجود ندارد. کدام سطح را باید به‌صورت انتخابی بسایید (Selective Grinding)؟',
    options: [
      'فوسای متناظر را عمیق کنید (تعمیر فوسا) و نوک کاسپ نگهدارنده (Functional Cusp) را تا حد امکان حفظ نمایید',
      'کل نوک کاسپ پالاتال بالا و باکال پایین را هم‌زمان صاف و کوتاه کنید',
      'تمام دندان‌های قدامی بالا را کوتاه کنید',
      'کل بیس اکریلی زیر دندان را بتراشید',
    ],
    correctAnswer:
      'فوسای متناظر را عمیق کنید (تعمیر فوسا) و نوک کاسپ نگهدارنده (Functional Cusp) را تا حد امکان حفظ نمایید',
    correctOptionIndex: 0,
    explanationFa:
      'قانون طلایی لاب‌ریمانت در اکلوژن مرکزی: اگر کاسپی در اکلوژن مرکزی و هم در حرکات طرفی بلند باشد نوک کاسپ اصلاح می‌شود، اما اگر فقط در مرکزی تماس زودرس داشته باشد فوسا عمیق می‌شود تا حمایت طرفی حفظ گردد.',
    relatedTaskId: 'cd-lab-remount-finishing',
    relatedImageId: 'img-p4-cd-finished-complete-denture',
    referenceIds: ['ref-zarb-boucher-13e'],
  },
  {
    id: 'q-cd-09',
    categoryId: 'cat-complete-denture',
    questionType: 'short-answer',
    difficulty: 'introductory',
    promptFa: 'در گچ‌گذاری و مونت‌کردن مستر کست‌های پروتز کامل روی آرتیکولاتور، چرا قبل از مونت‌کردن در پایه کست‌ها شیارهای V-شکل (Remount Index / Split-Cast) ایجاد می‌کنیم؟',
    correctAnswer:
      'تا پس از پخت آکریل بتوان کست و پروتز پخته‌شده را دقیقاً به موقعیت اولیه خود روی آرتیکولاتور بازگرداند (Lab Remount) و خطاهای اکلوزالی ناشی از پردازش را برطرف کرد.',
    explanationFa:
      'شیارهای ایندکس اجازه می‌دهند کست دقیقاً بدون خطای چرخش روی پلاک مانت آرتیکولاتور قفل شود.',
    relatedTaskId: 'cd-lab-remount-finishing',
    relatedImageId: 'img-p4-cd-master-cast-base-wax',
    referenceIds: ['ref-zarb-boucher-13e'],
  },
  {
    id: 'q-cd-10',
    categoryId: 'cat-complete-denture',
    questionType: 'comparison',
    difficulty: 'introductory',
    promptFa: 'تفاوت قدامی‌های بالا در چیدن دندان مصنوعی نسبت به کرست ریج آلوئولار بالا با موقعیت مولرها و پرمولرهای پایین نسبت به ریج پایین چیست؟',
    options: [
      'دندان‌های قدامی بالا لبیال‌تر از پاپیلای انسیزیوال (برای حمایت لب و زیبایی) چیده می‌شوند، در حالی که دندان‌های خلفی پایین بر روی خط استرس مرکزی (خط بین وسط کنین تا پد رتروپولار/رترومولار) قرار می‌گیرند',
      'قدامی‌های بالا کاملاً در پشت پاپیلای انسیزیوال و مولرهای پایین خارج از پد رترومولار قرار می‌گیرند',
      'هر دو فک فقط روی عمق وستیبول باکال چیده می‌شوند',
      'دندان‌های بالا روی کام سخت و دندان‌های پایین روی زبان مدل قرار می‌گیرند',
    ],
    correctAnswer:
      'دندان‌های قدامی بالا لبیال‌تر از پاپیلای انسیزیوال (برای حمایت لب و زیبایی) چیده می‌شوند، در حالی که دندان‌های خلفی پایین بر روی خط استرس مرکزی (خط بین وسط کنین تا پد رتروپولار/رترومولار) قرار می‌گیرند',
    correctOptionIndex: 0,
    explanationFa:
      'فاصله حدود ۸ تا ۱۰ میلی‌متری سطح لبیال ثنایاهای بالا از مرکز پاپیلای انسیزیوال ظاهر طبیعی لب را تامین می‌کند، در حالی که استقرار خلفی‌های پایین بر روی کرست ریج ثبات مکانیکی را حفظ می‌نماید.',
    relatedTaskId: 'cd-tooth-setup-processing',
    relatedImageId: 'img-cd-wax-try-in',
    referenceIds: ['ref-zarb-boucher-13e'],
  },
  {
    id: 'q-cd-11',
    categoryId: 'cat-complete-denture',
    questionType: 'multiple-choice',
    difficulty: 'intermediate',
    promptFa: 'در مرحله مفل‌گذاری و بسته‌بندی آکریل پخت‌گرمایی (Heat-Cure PMMA)، مالیدن لایه جداکننده (Cold Mould Seal) نباید روی کدام بخش انجام شود؟',
    options: [
      'بر روی سطح گردن و حفره‌های زیرین دندان‌های مصنوعی (چون مانع پیوند شیمیایی دندان با آکریل بیس می‌شود)',
      'بر روی سطح گچ درون نیمه‌های مفل',
      'بر روی سطح مستر کست گچی پیش از Trial Pack',
      'بر روی دیواره‌های گچی اطراف فلاسک',
    ],
    correctAnswer:
      'بر روی سطح گردن و حفره‌های زیرین دندان‌های مصنوعی (چون مانع پیوند شیمیایی دندان با آکریل بیس می‌شود)',
    correctOptionIndex: 0,
    explanationFa:
      'تماس ماده جداکننده آلژیناتی با دندان‌های آکریلی موجب جداشدن و افتادن دندان از بیس پروتز پس از پخت می‌شود؛ لذا دندان‌ها پیش از پک با مونومر خالص یا تمیزکننده چربی‌زدایی می‌شوند.',
    relatedTaskId: 'cd-flasking-acryl-processing',
    referenceIds: ['ref-zarb-boucher-13e', 'ref-phillips-13e'],
  },

  // =========================================================================
  // 05. REMOVABLE PARTIAL DENTURE (11 questions)
  // =========================================================================
  {
    id: 'q-rpd-01',
    categoryId: 'cat-removable-partial-denture',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'بر اساس قوانین اپیلگیت (Applegate Rules) در طبقه‌بندی کندی، اگر فک دارای دو ناحیه بی‌دندانی دوطرفه در خلف و یک ناحیه بی‌دندانی اضافه در قدام (بین دندان‌های باقی‌مانده) باشد، طبقه‌بندی صحیح کدام است؟',
    options: [
      'Kennedy Class I Modification 1',
      'Kennedy Class IV Modification 2',
      'Kennedy Class III Modification 1',
      'Kennedy Class II Modification 2',
    ],
    correctAnswer: 'Kennedy Class I Modification 1',
    correctOptionIndex: 0,
    explanationFa:
      'ناحیه بی‌دندانی خلفی‌تر (دو ناحیه آزاد انتهایی خلفی = Class I) همیشه طبقه‌بندی اصلی را تعیین می‌کند و یک ناحیه بی‌دندانی اضافی قدامی‌تر به‌عنوان Modification 1 ثبت می‌شود.',
    relatedTaskId: 'rpd-kennedy-surveying',
    relatedImageId: 'img-rpd-kennedy-svg',
    referenceIds: ['ref-mccracken-13e'],
  },
  {
    id: 'q-rpd-02',
    categoryId: 'cat-removable-partial-denture',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'بر اساس نمودار کانکتورهای اصلی پروتز پارسیل (Major Connectors)، حداقل فاصله مجاز لبه فلزی لینگوال بار پایین و پالاتال استرپ بالا از حاشیه لثه آزاد دندان‌ها به ترتیب چقدر است؟',
    options: [
      'حداقل ۳ تا ۴ میلی‌متر در مندیبل و حداقل ۶ میلی‌متر در ماگزیلا',
      'چسبیده به لبه لثه با فاصله ۰ میلی‌متر در هر دو فک',
      '۱ میلی‌متر در ماگزیلا و ۱۰ میلی‌متر در مندیبل',
      'فقط ۰٫۵ میلی‌متر روی پاپیلای بین‌دندانی',
    ],
    correctAnswer: 'حداقل ۳ تا ۴ میلی‌متر در مندیبل و حداقل ۶ میلی‌متر در ماگزیلا',
    correctOptionIndex: 0,
    explanationFa:
      'حفظ فاصله ایمن ۳–۴ م‌م در پایین و ۶ م‌م در بالا مانع گیر غذایی، التهاب حاشیه لثه آزاد و آزردگی بافت لثه در مدل و عمل می‌شود.',
    relatedTaskId: 'rpd-major-connectors-selection',
    relatedImageId: 'img-p4-rpd-major-connectors-map',
    referenceIds: ['ref-mccracken-13e', 'ref-finlay-sutton'],
  },
  {
    id: 'q-rpd-03',
    categoryId: 'cat-removable-partial-denture',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'در طراحی رست‌سیت اکلوزال (Occlusal Rest Seat)، زاویه بین کف قاشقی‌شکل رست‌سیت با محور عمودی کانکتور فرعی (Minor Connector) و کاهش مارجینال ریج باید چگونه باشد؟',
    options: [
      'زاویه کمتر از ۹۰ درجه (متمایل به مرکز دندان) با کاهش ۱٫۵ میلی‌متری روی مارجینال ریج و عرض یک‌سوم پهنای باکولینگوال',
      'زاویه ۱۲۰ درجه باز به سمت ناحیه بی‌دندانی با کف صاف افقی',
      'کاهش ۰٫۲ میلی‌متری بدون برداشت از مارجینال ریج',
      'کف دارای زوایای ۹۰ درجه تیز و دیواره آندرکاتی',
    ],
    correctAnswer:
      'زاویه کمتر از ۹۰ درجه (متمایل به مرکز دندان) با کاهش ۱٫۵ میلی‌متری روی مارجینال ریج و عرض یک‌سوم پهنای باکولینگوال',
    correctOptionIndex: 0,
    explanationFa:
      'زاویه کمتر از ۹۰ درجه باعث هدایت نیروهای اکلوزالی در امتداد محور طولی دندان پایه و جلوگیری از لغزش رست به خارج از حفره می‌شود.',
    relatedTaskId: 'rpd-rest-seat-preparation',
    relatedImageId: 'img-p4-rpd-rest-seat-designs',
    referenceIds: ['ref-mccracken-13e'],
  },
  {
    id: 'q-rpd-04',
    categoryId: 'cat-removable-partial-denture',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'کدام بخش از مجموعه کلاسپ (Clasp Assembly) مسئول جلوگیری از چرخش و لغزش افقی دندان پایه حین ورود و خروج نوک بازوی نگهدارنده از ارتفاع کانتور است؟',
    options: [
      'بازوی متقابل (Reciprocal Arm) — مستقر روی یا بالای خط سروینگ پیش از درگیرشدن نوک نگهدارنده',
      'نوک یک‌سوم انتهایی بازوی نگهدارنده (Retentive Tip)',
      'شبکه اکریلی زین (Denture Base Mesh)',
      'گیره مستقیم قدامی فقط',
    ],
    correctAnswer:
      'بازوی متقابل (Reciprocal Arm) — مستقر روی یا بالای خط سروینگ پیش از درگیرشدن نوک نگهدارنده',
    correctOptionIndex: 0,
    explanationFa:
      'بازوی متقابل صلب هم‌زمان یا پیش از عبور بازوی ارتجاعی نگهدارنده از بلندی کانتور با دیواره راهنمای دندان تماس می‌گیرد و نیروی افقی وارد به دندان پایه را خنثی می‌کند.',
    relatedTaskId: 'rpd-clasp-assembly-selection',
    relatedImageId: 'img-p4-rpd-clasp-components-function',
    referenceIds: ['ref-mccracken-13e', 'ref-finlay-sutton'],
  },
  {
    id: 'q-rpd-05',
    categoryId: 'cat-removable-partial-denture',
    questionType: 'error-recognition',
    difficulty: 'intermediate',
    promptFa: 'در آزمون آزمایشگاهی طراحی RPD روی سرویور، مشاهده می‌شود که کل بازوی نگهدارنده کلاسپ زیر خط سروینگ (Survey Line) طراحی شده و تنها نوک آن روی خط سروینگ قرار دارد. این طراحی چه پیامدی دارد؟',
    options: [
      'شانه صلب کلاسپ در آندرکات قرار گرفته و فریم‌ورک فلزی قادر به نشستن روی دندان پایه نیست (عدم نشست کامل)',
      'میزان گیر پروتز به‌طور ایده‌آل به ۰٫۰۱ اینچ می‌رسد',
      'بازوی متقابل دو برابر تقویت می‌شود',
      'زیبایی پروتز در ناحیه قدامی افزایش می‌یابد',
    ],
    correctAnswer:
      'شانه صلب کلاسپ در آندرکات قرار گرفته و فریم‌ورک فلزی قادر به نشستن روی دندان پایه نیست (عدم نشست کامل)',
    correctOptionIndex: 0,
    explanationFa:
      'در یک کلاسپ صحیح، شانه و دو سوم ابتدایی صلب بالای خط سروینگ قرار می‌گیرند و تنها یک‌سوم انتهایی انعطاف‌پذیر برای تامین گیر وارد آندرکات کالیبره زیر خط سروینگ می‌شود.',
    relatedTaskId: 'rpd-kennedy-surveying',
    relatedImageId: 'img-rpd-kennedy-svg',
    referenceIds: ['ref-mccracken-13e'],
  },
  {
    id: 'q-rpd-06',
    categoryId: 'cat-removable-partial-denture',
    questionType: 'scenario',
    difficulty: 'advanced',
    promptFa: 'برای یک پروتز پارسیل کندی کلاس I مندیبل روی پرمولر پایه مجاور ناحیه بی‌دندانی آزاد انتهایی (Distal Extension)، با وجود آندرکات دیستوباکال، استفاده از کلاسپ آکرز ساده از دیستال چه خطری دارد و کلاسپ جایگزین استاندارد کدام است؟',
    options: [
      'ایجاد گشتاور کششی زیان‌بار روی پایه هنگام فرورفتن زین در مخاط؛ جایگزین استاندارد کلاسپ RPI (رست مزیال، صفحه راهنمای دیستال و بار-کلاسپ I-Bar)',
      'کاهش گیر عمودی؛ جایگزین بهتر تغییر رست از مزیال به دیستال با کلاسپ حلقوی',
      'افزایش صلبیت کانکتور؛ جایگزین بهتر پالاتال بار در فک پایین',
      'بی‌نیازی از رست اکلوزال در پرمولرها',
    ],
    correctAnswer:
      'ایجاد گشتاور کششی زیان‌بار روی پایه هنگام فرورفتن زین در مخاط؛ جایگزین استاندارد کلاسپ RPI (رست مزیال، صفحه راهنمای دیستال و بار-کلاسپ I-Bar)',
    correctOptionIndex: 0,
    explanationFa:
      'سیستم RPI با قرارگیری رست در مزیال، نقطه تکیه‌گاه اهرم را جابه‌جا می‌کند و هنگام حرکت زین انتهای آزاد به سمت بافت، بازوی I-Bar به سمت مزیال-جینجیوال آزاد شده و گشتاور روی پایه را کاهش می‌دهد.',
    relatedTaskId: 'rpd-clasp-assembly-selection',
    relatedImageId: 'img-p4-rpd-clasp-components-function',
    referenceIds: ['ref-mccracken-13e', 'ref-finlay-sutton'],
  },
  {
    id: 'q-rpd-07',
    categoryId: 'cat-removable-partial-denture',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'عملکرد اصلی گیر غیرمستقیم (Indirect Retainer) در پروتزهای پارسیل دارای انتهای آزاد چیست؟',
    options: [
      'ممانعت از بلندشدن و چرخش زین بی‌دندانی انتهای آزاد به دور خط چرخش (Fulcrum Line) در اثر غذاهای چسبنده یا جاذبه',
      'تامین تمام گیر اصلی پروتز در ناحیه مولر',
      'حذف نیاز به کانکتور اصلی در ماگزیلا',
      'ایجاد فاصله ۶ میلی‌متری با لثه در دندان‌های قدامی',
    ],
    correctAnswer:
      'ممانعت از بلندشدن و چرخش زین بی‌دندانی انتهای آزاد به دور خط چرخش (Fulcrum Line) در اثر غذاهای چسبنده یا جاذبه',
    correctOptionIndex: 0,
    explanationFa:
      'گیر غیرمستقیم معمولاً به‌صورت یک رست کمکی (مثل رست سینگولوم روی کانین یا رست اکلوزال مزیال پرمولر اول) در سمت مقابل زین انتهایی و تا حد ممکن دور از خط چرخش قرار می‌گیرد.',
    relatedTaskId: 'rpd-components-design',
    referenceIds: ['ref-mccracken-13e'],
  },
  {
    id: 'q-rpd-08',
    categoryId: 'cat-removable-partial-denture',
    questionType: 'comparison',
    difficulty: 'intermediate',
    promptFa: 'تفاوت اصلی بین صفحه لینگوال (Lingual Plate) و میله لینگوال (Lingual Bar) در انتخاب کانکتور اصلی فک پایین چیست؟',
    options: [
      'میله لینگوال وقتی استفاده می‌شود که حداقل ۸ میلی‌متر فضا بین کف دهان و حاشیه لثه آزاد وجود داشته باشد؛ صفحه لینگوال زمانی به کار می‌رود که این فضا کمتر از ۸ میلی‌متر باشد یا به ثبات قدامی نیاز باشد',
      'صفحه لینگوال فقط در کلاس III و میله لینگوال فقط در بیماران بی‌دندان کامل استفاده می‌شود',
      'میله لینگوال روی کل سطح لینگوال دندان‌های قدامی را می‌پوشاند و صفحه لینگوال زیر زبان قرار می‌گیرد',
      'میله لینگوال فاقد صلبیت بوده و برای انعطاف ساخته می‌شود',
    ],
    correctAnswer:
      'میله لینگوال وقتی استفاده می‌شود که حداقل ۸ میلی‌متر فضا بین کف دهان و حاشیه لثه آزاد وجود داشته باشد؛ صفحه لینگوال زمانی به کار می‌رود که این فضا کمتر از ۸ میلی‌متر باشد یا به ثبات قدامی نیاز باشد',
    correctOptionIndex: 0,
    explanationFa:
      'ارتفاع میله لینگوال حدود ۴ میلی‌متر به علاوه ۳–۴ میلی‌متر فاصله از حاشیه لثه، مجموعاً به حداقل ۷–۸ میلی‌متر فضا در کف دهان مدل نیاز دارد.',
    relatedTaskId: 'rpd-major-connectors-selection',
    relatedImageId: 'img-p4-rpd-major-connectors-map',
    referenceIds: ['ref-mccracken-13e'],
  },
  {
    id: 'q-rpd-09',
    categoryId: 'cat-removable-partial-denture',
    questionType: 'short-answer',
    difficulty: 'intermediate',
    promptFa: 'در تکنیک قالب تغییریافته (Altered Cast Technique) در آزمایشگاه پروتز پارسیل، پس از امتحان فریم‌ورک فلزی و ثبت قالب ثانویه زیر زین انتهای آزاد، کدام بخش از مستر کست اولیه بریده و دوباره با گچ ریخته می‌شود؟',
    correctAnswer:
      'ناحیه ریج بی‌دندانی انتهای آزاد در مستر کست اولیه با اره گچ‌بر بریده و با شیارهای قفل‌کننده آماده می‌شود و سپس فریم‌ورک دارای قالب ثانویه روی دندان‌های باقیمانده کست تثبیت شده و ناحیه ریج مجدداً با گچ رنگی متمایز ریخته می‌شود.',
    explanationFa:
      'این تکنیک آزمایشگاهی، ارتباط دقیق شکل آناتومیک دندان‌ها و شکل فانکشنال تحت فشار بافت بی‌دندان انتهای آزاد را در یک کست واحد ترکیب می‌کند.',
    relatedTaskId: 'rpd-altered-cast-lab-concept',
    referenceIds: ['ref-mccracken-13e'],
  },
  {
    id: 'q-rpd-10',
    categoryId: 'cat-removable-partial-denture',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'چرا در ساخت پروتز پارسیل موقت آکریلی با کلاسپ سیمی (Interim Acrylic RPD)، بلاک‌اوت کردن آندرکات‌های شدید بین‌دندانی با موم پیش از ریختن آکریل ضروری است؟',
    options: [
      'برای ممانعت از قفل‌شدن آکریل پخته‌شده درون آندرکات‌ها و شکستگی کست گچی یا عدم امکان جای‌گذاری پروتز',
      'برای افزایش ضخامت سیم کلاسپ به بیش از ۲ میلی‌متر',
      'برای کاهش صیقل‌خوردن سطح بیرونی پروتز',
      'برای حذف کامل تماس دندان‌های مصنوعی با کست',
    ],
    correctAnswer:
      'برای ممانعت از قفل‌شدن آکریل پخته‌شده درون آندرکات‌ها و شکستگی کست گچی یا عدم امکان جای‌گذاری پروتز',
    correctOptionIndex: 0,
    explanationFa:
      'رزین آکریلی صلب در آندرکات‌های ناخواسته زیر طوق دندان‌ها قفل می‌شود؛ بنابراین آندرکات‌های غیراستفاده حتماً پیش از ساخت بیس با موم بلاک‌اوت می‌شوند.',
    relatedTaskId: 'rpd-acrylic-interim-partial',
    relatedImageId: 'img-p4-rpd-tissue-fitting-surface-744',
    referenceIds: ['ref-mccracken-13e'],
  },
  {
    id: 'q-rpd-11',
    categoryId: 'cat-removable-partial-denture',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'در ارزیابی نشست فریم‌ورک فلزی کروم‌کبالت روی مستر کست، چه علامتی نشان‌دهنده موفقیت‌آمیز بودن تطابق نهایی روی کست است؟',
    options: [
      'نشست کامل تمام رست‌ها در کف رست‌سیت بدون هیچ لقی الاکلنگی (Rocking) و تطابق دقیق کانکتورهای فرعی با سطوح راهنما',
      'باقی‌ماندن فاصله ۱٫۵ میلی‌متری زیر رست‌های اکلوزال برای جای سمان',
      'لغزش آزادانه تمام بازوهای کلاسپ به زیر لثه آزاد',
      'تکیه‌کردن لبه بیس روی خط میانی کام بدون تماس با دندان‌ها',
    ],
    correctAnswer:
      'نشست کامل تمام رست‌ها در کف رست‌سیت بدون هیچ لقی الاکلنگی (Rocking) و تطابق دقیق کانکتورهای فرعی با سطوح راهنما',
    correctOptionIndex: 0,
    explanationFa:
      'در بررسی فریم‌ورک روی کست با خمیر نشانگر (Disclosing Medium)، هر گونه فشار بیش‌ازحد روی سطوح راهنما یا حباب فلزی که مانع نشست کامل رست شود باید شناسایی و تعدیل گردد.',
    relatedTaskId: 'rpd-wax-pattern-evaluation',
    relatedImageId: 'img-rpd-metal-framework',
    referenceIds: ['ref-mccracken-13e'],
  },

  // =========================================================================
  // 06. PERIODONTICS (11 questions)
  // =========================================================================
  {
    id: 'q-perio-01',
    categoryId: 'cat-periodontics',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'نحوه صحیح محاسبه سطح چسبندگی بالینی (CAL: Clinical Attachment Level) هنگامی که حاشیه لثه ۱ میلی‌متر اپیکالی‌تر از CEJ قرار گرفته (تحلیل ۱ م‌م) و عمق پاکت (PD) ۴ میلی‌متر باشد کدام است؟',
    options: ['CAL = ۵ میلی‌متر (مجموع عمق پاکت + میزان تحلیل اپیکالی نسبت به CEJ)', 'CAL = ۳ میلی‌متر', 'CAL = ۴ میلی‌متر', 'CAL = ۱ میلی‌متر'],
    correctAnswer: 'CAL = ۵ میلی‌متر (مجموع عمق پاکت + میزان تحلیل اپیکالی نسبت به CEJ)',
    correctOptionIndex: 0,
    explanationFa:
      'فاصله CEJ تا کف پاکت سطح چسبندگی ازدست‌رفته (CAL) است: در صورت تحلیل، فاصله CEJ تا GM به PD اضافه می‌شود؛ در صورت تورم تاجی لثه، میزان پوشش تاج توسط لثه از PD کم می‌شود.',
    relatedTaskId: 'perio-anatomy-charting',
    relatedImageId: 'img-perio-anatomy-svg',
    referenceIds: ['ref-carranza-13e'],
  },
  {
    id: 'q-perio-02',
    categoryId: 'cat-periodontics',
    questionType: 'image-identification',
    difficulty: 'introductory',
    promptFa: 'بر اساس نمودار ابزارهای دستی پریودانتیکس، تفاوت مقطع عرضی اسکیلر داسی با کورت و زاویه کاری بهینه (Working Angulation) برای جرم‌گیری کدام است؟',
    options: [
      'اسکیلر مقطع مثلثی با نوک تیز (فوق‌لثه‌ای) و کورت مقطع نیم‌دایره با پشت و نوک گرد (فوق و زیرلثه‌ای)؛ زاویه کاری بهینه بین ۷۰ تا ۸۰ درجه',
      'اسکیلر مقطع گرد با زاویه ۱۵ درجه و کورت مقطع مربعی با زاویه ۱۱۰ درجه',
      'هر دو مقطع مثلثی دارند و با زاویه ۰ درجه نسبت به سطح ریشه حرکت داده می‌شوند',
      'کورت فقط برای شکستن تاج استفاده می‌شود و زاویه کاری ۹۰ تا ۱۲۰ درجه دارد',
    ],
    correctAnswer:
      'اسکیلر مقطع مثلثی با نوک تیز (فوق‌لثه‌ای) و کورت مقطع نیم‌دایره با پشت و نوک گرد (فوق و زیرلثه‌ای)؛ زاویه کاری بهینه بین ۷۰ تا ۸۰ درجه',
    correctOptionIndex: 0,
    explanationFa:
      'پشت و نوک گرد کورت از پاره‌شدن کف سالکوس لثه در کار زیرلثه‌ای جلوگیری می‌کند و حفظ زاویه ۷۰–۸۰ درجه لبه برنده بیشترین کارایی برداشت رسوب را ایجاد می‌کند.',
    relatedTaskId: 'perio-hand-scaling-curettes',
    relatedImageId: 'img-perio-angulation-svg',
    referenceIds: ['ref-carranza-13e'],
  },
  {
    id: 'q-perio-03',
    categoryId: 'cat-periodontics',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'در نمودار ناحیه‌بندی کورت‌های تخصصی گریسی (Gracey Curettes)، کدام شماره‌ها به ترتیب برای سطوح مزیال خلفی و دیستال خلفی انتخاب می‌شوند؟',
    options: [
      'گریسی ۱۱/۱۲ برای سطوح مزیال دندان‌های خلفی و گریسی ۱۳/۱۴ برای سطوح دیستال دندان‌های خلفی',
      'گریسی ۱/۲ برای دیستال مولرها و گریسی ۵/۶ برای مزیال مولرها',
      'گریسی ۱۳/۱۴ برای سطوح مزیال قدامی و گریسی ۷/۸ برای دیستال مولر',
      'همه کورت‌های گریسی در هر سطح و بدون تمایز مزیال و دیستال کاربرد یکسان دارند',
    ],
    correctAnswer:
      'گریسی ۱۱/۱۲ برای سطوح مزیال دندان‌های خلفی و گریسی ۱۳/۱۴ برای سطوح دیستال دندان‌های خلفی',
    correctOptionIndex: 0,
    explanationFa:
      'کورت‌های گریسی ناحیه‌محور هستند: ۱/۲ و ۳/۴ برای قدامی، ۵/۶ برای قدامی و پرمولر، ۷/۸ و ۹/۱۰ برای باکال و لینگوال خلفی، ۱۱/۱۲ برای مزیال خلفی و ۱۳/۱۴ برای دیستال خلفی.',
    relatedTaskId: 'perio-subgingival-root-planing',
    relatedImageId: 'img-p4-perio-gracey-areas-sharpening',
    referenceIds: ['ref-carranza-13e'],
  },
  {
    id: 'q-perio-04',
    categoryId: 'cat-periodontics',
    questionType: 'multiple-choice',
    difficulty: 'intermediate',
    promptFa: 'در درجه‌بندی درگیری فورکیشن با پروب خمیده نبرز (Nabers Probe)، اگر پروب به‌طور کامل از یک طرف فورکیشن وارد شده و از طرف مقابل خارج شود (Through-and-Through) در حالی که لثه هنوز روی ناحیه را پوشانده باشد، درجه فورکیشن کدام است؟',
    options: ['Grade III (درجه ۳)', 'Grade I (درجه ۱)', 'Grade II (درجه ۲)', 'Grade IV (تنها وقتی به صورت بالینی در دهان بدون پوشش لثه نمایان باشد)'],
    correctAnswer: 'Grade III (درجه ۳)',
    correctOptionIndex: 0,
    explanationFa:
      'در طبقه‌بندی همپ/گلیکمن: Grade I فرورفتگی اولیه <۳ م‌م؛ Grade II ورود عمیق (Cul-de-sac) بدون عبور کامل؛ Grade III عبور سرتاسری زیر پوشش بافت نرم و Grade IV عبور سرتاسری همراه با نمایانی بالینی فورکیشن به‌دلیل تحلیل لثه.',
    relatedTaskId: 'perio-furcation-mobility-assessment',
    relatedImageId: 'img-p4-perio-furcation-mobility-chart',
    referenceIds: ['ref-carranza-13e'],
  },
  {
    id: 'q-perio-05',
    categoryId: 'cat-periodontics',
    questionType: 'error-recognition',
    difficulty: 'intermediate',
    promptFa: 'هنگام تیزکردن کورت پریودنتال با سنگ آرکانزاس، قرارگیری سنگ در زاویه ۴۵ درجه نسبت به صورت تیغه یا تیزکردن مکرر سطح رویی تیغه (Face) چه مشکلی ایجاد می‌کند؟',
    options: [
      'ایجاد زاویه لبه برنده غیرصحیح یا نازک و شکننده‌شدن تیغه کورت (افزایش احتمال شکستن تیغه هنگام کار زیرلثه‌ای)',
      'حفظ کامل زاویه ۷۰–۸۰ درجه لبه برنده با عمر طولانی‌تر ابزار',
      'تبدیل کورت گریسی به پروب مدرج ویلیامز',
      'از بین رفتن رنگ‌دانه‌های پلاک روی تایپودونت',
    ],
    correctAnswer:
      'ایجاد زاویه لبه برنده غیرصحیح یا نازک و شکننده‌شدن تیغه کورت (افزایش احتمال شکستن تیغه هنگام کار زیرلثه‌ای)',
    correctOptionIndex: 0,
    explanationFa:
      'برای حفظ زاویه داخلی ۷۰–۸۰ درجه تیغه، سنگ همیشه با زاویه ۱۰۰ تا ۱۱۰ درجه نسبت به صورت افقی تیغه روی دیواره جانبی (Lateral Surface) قرار گرفته و به سمت پایین تمام می‌شود.',
    relatedTaskId: 'perio-instrument-sharpening',
    relatedImageId: 'img-p4-perio-gracey-areas-sharpening',
    referenceIds: ['ref-carranza-13e'],
  },
  {
    id: 'q-perio-06',
    categoryId: 'cat-periodontics',
    questionType: 'image-identification',
    difficulty: 'introductory',
    promptFa: 'بر اساس نمودار نواحی تماس ایمن قلم اولتراسونیک، کدام بخش از قلم و با چه زاویه‌ای باید با سطح دندان مدل تماس یابد؟',
    options: [
      'پهلوی ۱ تا ۲ میلی‌متر انتهایی قلم با زاویه ۰ تا ۱۵ درجه نسبت به سطح دندان و فشار بسیار سبک',
      'نوک تیز انتهای قلم با زاویه ۹۰ درجه مستقیم روی سمان ریشه',
      'پشت خمیده گردن قلم بدون بازکردن جریان آب خنک‌کننده',
      'انحنای میانی قلم با حرکت کوبشی شدید عمودی',
    ],
    correctAnswer:
      'پهلوی ۱ تا ۲ میلی‌متر انتهایی قلم با زاویه ۰ تا ۱۵ درجه نسبت به سطح دندان و فشار بسیار سبک',
    correctOptionIndex: 0,
    explanationFa:
      'بیشترین انرژی لرزشی در نوک و کناره‌های ۱–۲ میلی‌متری قلم قرار دارد؛ برخورد عمودی نوک قلم با زاویه بزرگتر سطح دندان مدل را خراش و شیار (Gouging) می‌اندازد.',
    relatedTaskId: 'perio-ultrasonic-maintenance',
    relatedImageId: 'img-p4-perio-ultrasonic-tip-zones',
    referenceIds: ['ref-carranza-13e', 'ref-pmc-huang-2023'],
  },
  {
    id: 'q-perio-07',
    categoryId: 'cat-periodontics',
    questionType: 'matching',
    difficulty: 'introductory',
    promptFa: 'کدام تطابق بین تفاوت عملکرد سوند اکسپلورر #11/12 (Explorer) و پروب پریودنتال در تمرین فانتوم صحیح است؟',
    options: [
      'اکسپلورر برای تشخیص لمسی جرم و ناهمواری زیرلثه‌ای و پروب مدرج برای اندازه‌گیری میلی‌متری عمق پاکت و سطح چسبندگی',
      'پروب مدرج برای حکاکی آمالگام و اکسپلورر برای اندازه‌گیری عرض باکس کلاس II',
      'هر دو برای شکستن تکه‌های بزرگ جرم به جای کورت استفاده می‌شوند',
      'اکسپلورر دارای نوک کند میلی‌متری و پروب دارای نوک تیز قلاب‌دار است',
    ],
    correctAnswer:
      'اکسپلورر برای تشخیص لمسی جرم و ناهمواری زیرلثه‌ای و پروب مدرج برای اندازه‌گیری میلی‌متری عمق پاکت و سطح چسبندگی',
    correctOptionIndex: 0,
    explanationFa:
      'سوند ODU 11/12 یا #23 حس لمسی ارتعاش روی جرم‌های ریز باقیمانده را منتقل می‌کند در حالی که پروب پریو دارای نوک کند و خطوط کالیبره است.',
    relatedTaskId: 'perio-calculus-detection-explorer',
    relatedImageId: 'img-p4-inst-explorer-perio-probe-pair',
    referenceIds: ['ref-carranza-13e'],
  },
  {
    id: 'q-perio-08',
    categoryId: 'cat-periodontics',
    questionType: 'scenario',
    difficulty: 'intermediate',
    promptFa: 'هنگام جرم‌گیری سطح دیستال مولر دوم فک پایین روی مدل تایپودونت با کورت گریسی ۱۳/۱۴، حس می‌کنید تیغه به جای گرفتن لبه جرم روی سطح دندان می‌لغزد. چگونه از روی شینک پایینی (Terminal Shank) مطمئن شوید لبه برنده صحیح را انتخاب کرده‌اید؟',
    options: [
      'شینک پایینی کورت گریسی را موازی سطح دیستال دندان نگه دارید؛ در صورت موازی‌بودن شینک، لبه برنده پایین‌تر (دورتر از دسته) و صحیح روی دندان قرار دارد',
      'شینک پایینی را کاملاً عمود (۹۰ درجه) بر سطح دیستال نگه دارید',
      'از گریسی ۵/۶ به جای ۱۳/۱۴ بدون تغییر وضعیت استفاده کنید',
      'زاویه کار را به ۱۱۰ درجه برسانید تا پشت گرد تیغه با جرم درگیر شود',
    ],
    correctAnswer:
      'شینک پایینی کورت گریسی را موازی سطح دیستال دندان نگه دارید؛ در صورت موازی‌بودن شینک، لبه برنده پایین‌تر (دورتر از دسته) و صحیح روی دندان قرار دارد',
    correctOptionIndex: 0,
    explanationFa:
      'قانون تشخیص بصری گریسی: اگر شینک پایینی موازی سطح دندانی مورد نظر باشد و لبه برنده شیب‌دار به سمت پایین رو به دندان قرار گیرد، سمت کاری درست انتخاب شده است.',
    relatedTaskId: 'perio-hand-scaling-curettes',
    relatedImageId: 'img-p4-perio-gracey-areas-sharpening',
    referenceIds: ['ref-carranza-13e'],
  },
  {
    id: 'q-perio-09',
    categoryId: 'cat-periodontics',
    questionType: 'short-answer',
    difficulty: 'introductory',
    promptFa: 'در بررسی وضعیت سایش نوک قلم اولتراسونیک روی کارت استاندارد کارخانه (Tip Wear Guide)، کاهش طول نوک به میزان ۲ میلی‌متر چه تأثیری بر کارایی قلم می‌گذارد؟',
    correctAnswer:
      'کاهش ۲ میلی‌متر از طول نوک قلم اولتراسونیک می‌تواند تا حدود ۵۰ درصد از راندمان ارتعاش و حذف جرم را کاهش دهد و قلم باید کنار گذاشته یا تعویض شود.',
    explanationFa:
      'بررسی دوره‌ای قلم اولتراسونیک روی کارت مرجع سایش بخشی از نگهداری تجهیزات آزمایشگاهی است تا به علت کاهش کارایی، فشار دستی اضافی روی سطح ریشه مدل اعمال نشود.',
    relatedTaskId: 'perio-ultrasonic-maintenance',
    relatedImageId: 'img-p4-perio-ultrasonic-tip-zones',
    referenceIds: ['ref-carranza-13e'],
  },
  {
    id: 'q-perio-10',
    categoryId: 'cat-periodontics',
    questionType: 'comparison',
    difficulty: 'introductory',
    promptFa: 'تفاوت اصلی بین «ضربه اکتشافی» (Exploratory Stroke) و «ضربه کاری جرم‌گیری» (Scaling Stroke) با کورت در مدل پریو چیست؟',
    options: [
      'ضربه اکتشافی با فشار پرگونه بسیار سبک و بازشدن لبه از جرم برای حس‌کردن زیر جرم و سپس ضربه کاری کوتاه، محکم و کنترل‌شده با فشار جانبی (Lateral Pressure) به سمت کرونال انجام می‌شود',
      'ضربه اکتشافی نیازمند حداکثر فشار دستی مچ و ضربه کاری بدون تکیه‌گاه انگشتی است',
      'ضربه کاری همیشه به سمت آپیکال (فروکردن به عمق پاکت) انجام می‌شود',
      'هر دو ضربه با زاویه ۱۵ درجه و بدون حرکت انگشتی انجام می‌گیرند',
    ],
    correctAnswer:
      'ضربه اکتشافی با فشار پرگونه بسیار سبک و بازشدن لبه از جرم برای حس‌کردن زیر جرم و سپس ضربه کاری کوتاه، محکم و کنترل‌شده با فشار جانبی (Lateral Pressure) به سمت کرونال انجام می‌شود',
    correctOptionIndex: 0,
    explanationFa:
      'کشش شدید مداوم بدون تشخیص محل لبه اپیکالی جرم، موجب صیقلی‌شدن سطح جرم (Burnished Calculus) به جای کنده‌شدن یک‌پارچه آن می‌شود.',
    relatedTaskId: 'perio-subgingival-root-planing',
    referenceIds: ['ref-carranza-13e'],
  },
  {
    id: 'q-perio-11',
    categoryId: 'cat-periodontics',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'هدف اصلی استفاده از قرص یا محلول آشکارساز پلاک (Disclosing Solution) و محاسبه شاخص O’Leary در تمرین بهداشت دهان پره‌کلینیک چیست؟',
    options: [
      'رنگ‌آمیزی عینی بیوفیلم باقیمانده روی سطوح مزیال، دیستال، باکال و لینگوال و محاسبه درصد سطوح دارای پلاک برای آموزش دقیق مسواک‌زدن و نخ‌دندان',
      'سخت‌کردن مینا به جای فلورایدتراپی',
      'ضدعفونی کردن هندپیس‌های توربین و آنگل',
      'جداکردن جرم‌های زیرلثه‌ای بدون نیاز به ابزار',
    ],
    correctAnswer:
      'رنگ‌آمیزی عینی بیوفیلم باقیمانده روی سطوح مزیال، دیستال، باکال و لینگوال و محاسبه درصد سطوح دارای پلاک برای آموزش دقیق مسواک‌زدن و نخ‌دندان',
    correctOptionIndex: 0,
    explanationFa:
      'شاخص اولیری با بررسی ۴ سطح از هر دندان، عددی دقیق و قابل اندازه‌گیری از محل‌های جاافتاده (به‌ویژه مارجین لثه و بین دندانی) برای اصلاح تکنیک‌های بهداشتی ارائه می‌دهد.',
    relatedTaskId: 'perio-plaque-index-oral-hygiene',
    referenceIds: ['ref-carranza-13e'],
  },

  // =========================================================================
  // 07. ORAL SURGERY (11 questions)
  // =========================================================================
  {
    id: 'q-os-01',
    categoryId: 'cat-oral-surgery',
    questionType: 'image-identification',
    difficulty: 'introductory',
    promptFa: 'در تصویر ابزارهای جراحی و فورسپس‌ها، چرا در حین تمرین کشیدن دندان مدل، نوک منقار فورسپس (Beak) باید تا حداکثر عمق ممکن در امتداد محور طولی روی سمان ریشه (نه روی تاج) نشانده شود؟',
    options: [
      'برای انتقال مرکز چرخش به سمت اپیکال، کاهش بازوی اهرم روی تاج شکننده و جلوگیری از شکستن تاج دندان',
      'برای گیرانداختن لثه اطراف در بین منقارهای فورسپس',
      'برای کاهش نیاز به لق‌کردن اولیه با الواتور',
      'برای جلوگیری از تماس فورسپس با استخوان آلوئول مدل',
    ],
    correctAnswer:
      'برای انتقال مرکز چرخش به سمت اپیکال، کاهش بازوی اهرم روی تاج شکننده و جلوگیری از شکستن تاج دندان',
    correctOptionIndex: 0,
    explanationFa:
      'گرفتن سطح بالای تاج با منقار فورسپس، گشتاور خمشی شدیدی در گردن دندان ایجاد کرده و به‌سرعت باعث شکستگی تاج می‌شود.',
    relatedTaskId: 'os-extraction-flap-simulation',
    relatedImageId: 'img-os-forceps-set',
    referenceIds: ['ref-hupp-7e'],
  },
  {
    id: 'q-os-02',
    categoryId: 'cat-oral-surgery',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'بر اساس نمودار بیومکانیک الواتور جراحی، کدام سه اصل فیزیکی در کاربرد ایمن الواتور به کار می‌رود و تکیه‌گاه آن کجا قرار دارد؟',
    options: [
      'اصول گوه (Wedge)، اهرم (Lever) و چرخ و محور (Wheel & Axle)؛ تکیه‌گاه منحصراً روی استخوان کرست آلوئول بین‌دندانی (و نه دندان سالم مجاور)',
      'اهرم با تکیه‌گاه مستقیم بر روی تاج دندان مجاور برای بیشترین فشار',
      'فقط فشار عمودی مستقیم به سمت داخل حفره سینوس',
      'چرخش سریع ۳۶۰ درجه با الواتور لكلوز روی ریشه قدامی',
    ],
    correctAnswer:
      'اصول گوه (Wedge)، اهرم (Lever) و چرخ و محور (Wheel & Axle)؛ تکیه‌گاه منحصراً روی استخوان کرست آلوئول بین‌دندانی (و نه دندان سالم مجاور)',
    correctOptionIndex: 0,
    explanationFa:
      'تکیه‌کردن الواتور به دندان مجاور (به‌خصوص دندان دارای پرکردگی یا روکش) موجب آسیب، لق‌شدن یا بیرون‌آمدن ناخواسته دندان سالم مجاور می‌شود؛ انگشت دست غیرعامل نیز همیشه به‌عنوان محافظ بافت مدل قرار می‌گیرد.',
    relatedTaskId: 'os-elevator-luxation-biomechanics',
    relatedImageId: 'img-p4-os-elevator-biomechanics',
    referenceIds: ['ref-hupp-7e'],
  },
  {
    id: 'q-os-03',
    categoryId: 'cat-oral-surgery',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'بر اساس اصول طراحی فلپ جراحی در مدل، چرا قاعده (Base) فلپ باید پهن‌تر از رأس آن باشد؟',
    options: [
      'برای تضمین خون‌رسانی کافی به رأس فلپ، پیشگیری از نکروز لبه فلپ و تسهیل برگرداندن ایمن روی استخوان سالم',
      'برای کاهش دید جراح در ناحیه عمقی حفره استخوانی',
      'برای ایجاد برش عمودی دقیقاً از وسط پاپیلای بین‌دندانی',
      'برای اینکه لبه فلپ روی حفره خالی استخوانی قرار بگیرد و بخیه نشود',
    ],
    correctAnswer:
      'برای تضمین خون‌رسانی کافی به رأس فلپ، پیشگیری از نکروز لبه فلپ و تسهیل برگرداندن ایمن روی استخوان سالم',
    correctOptionIndex: 0,
    explanationFa:
      'علاوه بر پهن‌تر بودن قاعده نسبت به راس، برش آزادکننده باید از گوشه خطی دندان (Line Angle) عبور کند (نه از وسط پاپیلا یا مرکز باکال ریشه) و در پایان روی استخوان سالم تکیه داشته باشد.',
    relatedTaskId: 'os-flap-design-elevation',
    relatedImageId: 'img-p4-os-flap-design-principles',
    referenceIds: ['ref-hupp-7e'],
  },
  {
    id: 'q-os-04',
    categoryId: 'cat-oral-surgery',
    questionType: 'image-identification',
    difficulty: 'introductory',
    promptFa: 'در تصویر مقایسه الگوهای بخیه روی پد جراحی، در بخیه ساده منقطع (Simple Interrupted Suture) فاصله استاندارد ورود سوزن از لبه برش و محل قرارگیری گره نهایی کدام است؟',
    options: [
      'ورود سوزن با زاویه ۹۰ درجه در فاصله ۳ تا ۵ میلی‌متری از لبه برش و قرارگیری گره نهایی در یک سمت کنار خط برش (نه روی خط برش)',
      'ورود سوزن ۰٫۵ میلی‌متری از لبه و قراردادن گره دقیقاً روی شکاف برش',
      'کشیدن حداکثری گره تا تغییر رنگ و جمع‌شدگی کامل پد سیلیکونی',
      'ورود سوزن با زاویه موازی سطح پد و بخیه یک سمت عمیق و سمت دیگر سطحی',
    ],
    correctAnswer:
      'ورود سوزن با زاویه ۹۰ درجه در فاصله ۳ تا ۵ میلی‌متری از لبه برش و قرارگیری گره نهایی در یک سمت کنار خط برش (نه روی خط برش)',
    correctOptionIndex: 0,
    explanationFa:
      'ورود عمودی سوزن در فاصله مساوی ۳–۵ م‌م و عمق یکسان دو طرف موجب هم‌ترازی دقیق لبه‌ها (Eversion خفیف) شده و قراردادن گره در کنار خط برش مانع تحریک و تجمع پلاک روی خط التیام می‌شود.',
    relatedTaskId: 'os-suturing-knot-tying',
    relatedImageId: 'img-p4-os-suture-patterns-comparison',
    referenceIds: ['ref-hupp-7e'],
  },
  {
    id: 'q-os-05',
    categoryId: 'cat-oral-surgery',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'روش صحیح و ایمن برای نصب و جداکردن تیغ بیستوری #۱۵ بر روی دسته #۳ جراحی چیست؟',
    options: [
      'گرفتن قسمت غیربرنده پشت تیغ با سوزن‌گیر یا هموستات، کشیدن تا قفل شدن صدا و خارج‌کردن مجدد با هموستات رو به دور از بدن و دفع مستقیم در Safety Box',
      'گرفتن لبه تیز تیغ با انگشتان دستکش معاینه برای کنترل بیشتر',
      'خم‌کردن و شکستن تیغ قبل از انداختن در سطل زباله معمولی',
      'بازگذاشتن تیغ روی سینی ابزار پس از پایان تمرین',
    ],
    correctAnswer:
      'گرفتن قسمت غیربرنده پشت تیغ با سوزن‌گیر یا هموستات، کشیدن تا قفل شدن صدا و خارج‌کردن مجدد با هموستات رو به دور از بدن و دفع مستقیم در Safety Box',
    correctOptionIndex: 0,
    explanationFa:
      'هرگز نباید تیغ جراحی را با انگشت لمس، نصب یا جدا کرد؛ استفاده از هموستات/سوزن‌گیر استانداردترین روش پیشگیری از بریدگی است.',
    relatedTaskId: 'os-asepsis-instruments',
    relatedImageId: 'img-p4-inst-mayo-hegar-needle-holder',
    referenceIds: ['ref-hupp-7e', 'ref-cdc-dental-2016'],
  },
  {
    id: 'q-os-06',
    categoryId: 'cat-oral-surgery',
    questionType: 'error-recognition',
    difficulty: 'intermediate',
    promptFa: 'دانشجو هنگام صاف‌کردن لبه‌های تیز آلوئول مدل با سوهان استخوانی میلر (Miller Bone File)، سوهان را با حرکت سریع رفت‌وبرگشتی (Push-Pull) روی استخوان می‌کشد. اشکال این تکنیک چیست؟',
    options: [
      'دندانه‌های سوهان میلر تنها برای برش در حرکت کششی (Pull Stroke) طراحی شده‌اند و حرکت هل‌دادن (Push) موجب فشرده‌شدن دبری و صیقل‌یافتن بی‌اثر یا آسیب به بافت می‌شود',
      'سوهان در حرکت رفت‌وبرگشتی سه برابر سریع‌تر استخوان را صاف می‌کند',
      'حرکت کششی تنها مخصوص کورت لوکاس است',
      'سوهان استخوانی فقط با توربین سرعت بالا به کار می‌رود',
    ],
    correctAnswer:
      'دندانه‌های سوهان میلر تنها برای برش در حرکت کششی (Pull Stroke) طراحی شده‌اند و حرکت هل‌دادن (Push) موجب فشرده‌شدن دبری و صیقل‌یافتن بی‌اثر یا آسیب به بافت می‌شود',
    correctOptionIndex: 0,
    explanationFa:
      'در آلوئولوپلاستی آزمایشگاهی، سوهان استخوانی میلر با فشار ملایم فقط به سمت خود (Pull Stroke) کشیده می‌شود تا لبه‌های تیز صاف و دبری‌ها به بیرون هدایت شوند.',
    relatedTaskId: 'os-root-sectioning-alveoloplasty',
    referenceIds: ['ref-hupp-7e'],
  },
  {
    id: 'q-os-07',
    categoryId: 'cat-oral-surgery',
    questionType: 'scenario',
    difficulty: 'intermediate',
    promptFa: 'در تمرین کشیدن نخ بخیه سیلیکونی روی مدل، اگر نخ بخیه بریده شده از سمت بیرون را به داخل بافت بکشید تا از زیر بافت عبور کند چه خطای کنترل عفونت شبیه‌سازی‌شده رخ می‌دهد؟',
    options: [
      'آلودگی سطحی نخ بیرون‌افتاده به داخل مسیر بافتی تمیز کشیده می‌شود؛ لذا باید نخ را دقیقاً نزدیک محل خروج از بافت برید تا بخش بیرون‌مانده از داخل مسیر عبور نکند',
      'سرعت بهبودی افزایش می‌یابد زیرا نخ گره‌دار کل مسیر را پاک می‌کند',
      'سوزن برای بخیه‌های بعدی قابل استفاده مجدد می‌شود',
      'لبه‌های زخم بهتر به هم نزدیک می‌شوند',
    ],
    correctAnswer:
      'آلودگی سطحی نخ بیرون‌افتاده به داخل مسیر بافتی تمیز کشیده می‌شود؛ لذا باید نخ را دقیقاً نزدیک محل خروج از بافت برید تا بخش بیرون‌مانده از داخل مسیر عبور نکند',
    correctOptionIndex: 0,
    explanationFa:
      'اصل کلیدی کشیدن بخیه (Suture Removal) بریدن نخ مماس با سطح لثه/پد از یک طرف گره و کشیدن آرام از طرف گره است تا هیچ بخشی که در معرض محیط دهان بوده از زیر بافت عبور نکند.',
    relatedTaskId: 'os-suture-removal-asepsis',
    referenceIds: ['ref-hupp-7e'],
  },
  {
    id: 'q-os-08',
    categoryId: 'cat-oral-surgery',
    questionType: 'matching',
    difficulty: 'introductory',
    promptFa: 'کدام تطابق بین ابزار جراحی و کاربرد اختصاصی آن در آزمایشگاه جراحی دهان صحیح است؟\n۱) پریواستئال مولت #9  ۲) الواتور کرایر (Cryer)  ۳) فورسپس #23 Cowhorn',
    options: [
      '۱- کنارزدن فلپ موکوپریوستئال، ۲- خارج‌کردن ریشه باقیمانده از ساکت مجاور خالی، ۳- مولرهای دو ریشه‌ای فک پایین با فورکیشن مشخص',
      '۱- برش نخ بخیه، ۲- بخیه‌زدن، ۳- دندان‌های قدامی فک بالا',
      '۱- تیزکردن سوزن، ۲- سوراخ‌کردن استخوان، ۳- پرمولرهای بالا',
      '۱- کشیدن دندان با حرکت چرخشی، ۲- کشیدن بخیه، ۳- ثنایاهای فک پایین',
    ],
    correctAnswer:
      '۱- کنارزدن فلپ موکوپریوستئال، ۲- خارج‌کردن ریشه باقیمانده از ساکت مجاور خالی، ۳- مولرهای دو ریشه‌ای فک پایین با فورکیشن مشخص',
    correctOptionIndex: 0,
    explanationFa:
      'سر پهن و سر نوک‌باریک مولت برای کنارزدن فلپ، الواتور مثلثی کرایر برای بالابردن ریشه باقیمانده با محور ساکت مجاور، و منقار نوک‌تیز فورسپس #23 برای ورود به فورکیشن مولر پایین کاربرد دارد.',
    relatedTaskId: 'os-asepsis-instruments',
    relatedImageId: 'img-p4-inst-warwick-james-elevators',
    referenceIds: ['ref-hupp-7e'],
  },
  {
    id: 'q-os-09',
    categoryId: 'cat-oral-surgery',
    questionType: 'comparison',
    difficulty: 'intermediate',
    promptFa: 'تفاوت جهت حرکت لوکساسیون با فورسپس در دندان‌های تک‌ریشه‌ای مخروطی (مانند ثنایاهای بالا و پرمولر دوم پایین) در مقایسه با مولرهای چندریشه‌ای چیست؟',
    options: [
      'در دندان‌های تک‌ریشه‌ای مخروطی می‌توان از حرکات چرخشی کنترل‌شده (Rotational Forces) نیز در کنار باکولینگوال بهره برد، اما در مولرهای چندریشه‌ای چرخش کامل خطر شکستن ریشه را دارد و نیروی اصلی باکولینگوال است',
      'مولرهای چندریشه‌ای با چرخش کامل ۳۶۰ درجه و ثنایاهای بالا فقط با فشار اپیکالی خارج می‌شوند',
      'هرگز برای هیچ دندانی نباید نیروی چرخشی یا باکولینگوال اعمال کرد',
      'ثنایاهای پایین به دلیل ریشه کاملاً گرد بیشتر از ثنایاهای بالا با چرخش خارج می‌شوند',
    ],
    correctAnswer:
      'در دندان‌های تک‌ریشه‌ای مخروطی می‌توان از حرکات چرخشی کنترل‌شده (Rotational Forces) نیز در کنار باکولینگوال بهره برد، اما در مولرهای چندریشه‌ای چرخش کامل خطر شکستن ریشه را دارد و نیروی اصلی باکولینگوال است',
    correctOptionIndex: 0,
    explanationFa:
      'آناتومی مقطع ریشه تعیین‌کننده حرکت لوکساسیون است: ریشه گرد (ثنایای بالا، پرمولر دوم پایین) چرخش کنترل‌شده را می‌پذیرد اما ریشه‌های پهن مزیودیستالی یا چندشاخه نیاز به اتساع استخوانی باکولینگوال (بیشتر به سمت کورتکس نازک‌تر) دارند.',
    relatedTaskId: 'os-extraction-flap-simulation',
    referenceIds: ['ref-hupp-7e'],
  },
  {
    id: 'q-os-10',
    categoryId: 'cat-oral-surgery',
    questionType: 'short-answer',
    difficulty: 'introductory',
    promptFa: 'در کاربرد الواتور T-شکل لكلوز (Lecluse Elevator) روی مدل فانتوم مولر سوم پایین، چرا این ابزار نیازمند کنترل شدید گشتاور و احتیاط است؟',
    correctAnswer:
      'زیرا دسته عرضی T-شکل بازوی گشتاور مکانیکی بسیار بلندی ایجاد می‌کند و اگر نیروی کنترل‌نشده یا تکیه‌گاه غلط روی دندان مجاور اعمال شود، خطر شکستن فک یا آسیب به دندان مجاور را بالا می‌برد.',
    explanationFa:
      'آشنایی با هندسه اهرم‌های پرقدرت در تمرین فانتوم به دانشجو می‌آموزد که همیشه از حداقل نیروی کنترل‌شده همراه با حفاظت انگشتی استفاده کند.',
    relatedTaskId: 'os-elevator-luxation-biomechanics',
    relatedImageId: 'img-p4-inst-lecluse-elevator',
    referenceIds: ['ref-hupp-7e'],
  },
  {
    id: 'q-os-11',
    categoryId: 'cat-oral-surgery',
    questionType: 'multiple-choice',
    difficulty: 'intermediate',
    promptFa: 'در شبیه‌سازی کنترل خونریزی و مدیریت ساکت مدل پس از خارج‌کردن دندان (Socket Packing & Figure-of-Eight Suture)، اولویت مراحل کدام است؟',
    options: [
      'بررسی یکپارچگی ریشه‌های خارج‌شده، کورتاژ ملایم لبه‌های ساکت، شستشو با سرم شبیه‌ساز، قراردادن اسفنج هموستاتیک/گاز تاشده و بستن گره Figure-of-Eight در صورت نیاز',
      'بخیه‌زدن کامل قبل از بررسی خروج تمام قطعات ریشه یا شستشو',
      'پرکردن ساکت با موم بیس‌پلیت داغ بدون شستشو',
      'بریدن و حذف کل تیغه استخوانی باکال در تمام موارد ساده',
    ],
    correctAnswer:
      'بررسی یکپارچگی ریشه‌های خارج‌شده، کورتاژ ملایم لبه‌های ساکت، شستشو با سرم شبیه‌ساز، قراردادن اسفنج هموستاتیک/گاز تاشده و بستن گره Figure-of-Eight در صورت نیاز',
    correctOptionIndex: 0,
    explanationFa:
      'بررسی تکه‌نشدن ریشه، پاکسازی خرده‌ذرات استخوانی (Spicules) و ایجاد فشار ثابت/بخیه ضربدری بدون کشش روی پاپیلاها، چرخه استاندارد مدیریت ساکت در آزمایشگاه است.',
    relatedTaskId: 'os-hemostasis-socket-packing',
    referenceIds: ['ref-hupp-7e'],
  },
];
