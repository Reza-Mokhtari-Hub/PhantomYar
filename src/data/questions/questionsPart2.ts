import type { KnowledgeCheckQuestion } from '@/src/types/content';

/**
 * Knowledge-check question bank — Part 2 (Categories 8 to 14, 77 questions).
 * Strictly educational and preclinical simulation-oriented.
 */
export const KNOWLEDGE_QUESTIONS_PART_2: KnowledgeCheckQuestion[] = [
  // =========================================================================
  // 08. PEDIATRIC DENTISTRY (11 questions)
  // =========================================================================
  {
    id: 'q-ped-01',
    categoryId: 'cat-pediatric-dentistry',
    questionType: 'image-identification',
    difficulty: 'introductory',
    promptFa: 'در نمودار مقایسه آناتومی مولر شیری با مولر دائمی، کدام ویژگی‌های مورفولوژیک مستقیماً طراحی حفره ترمیمی در دندان شیری را هدایت می‌کنند؟',
    options: [
      'مینای نازک‌تر (~۱ م‌م)، شاخک‌های پالپی بلند و نزدیک به سطح (به‌ویژه مزیوباکال) و تنگ‌شدگی مشخص سرویکال با برجستگی مزیوباکال سرویکال',
      'ضخامت مینا دو برابر مولر دائمی و ریشه‌های کوتاه موازی بدون تنگ‌شدگی گردن',
      'اتاقک پالپ بسیار کوچک در عمق ۶ میلی‌متری از سطح اکلوزال',
      'دیواره‌های باکال و لینگوال کاملاً عمود بدون همگرایی اکلوزالی',
    ],
    correctAnswer:
      'مینای نازک‌تر (~۱ م‌م)، شاخک‌های پالپی بلند و نزدیک به سطح (به‌ویژه مزیوباکال) و تنگ‌شدگی مشخص سرویکال با برجستگی مزیوباکال سرویکال',
    correctOptionIndex: 0,
    explanationFa:
      'به‌دلیل نازک‌بودن مینا و برجستگی شاخک پالپی مزیوباکال و تنگ‌شدگی سرویکال، حفره کلاس II در مولر شیری عمق کمتر، ایستموس باریک‌تر و باکس پروگزیمال کم‌عمق‌تری دارد تا پالپ اکسپوز نشود.',
    relatedTaskId: 'ped-morphology-cavity',
    relatedImageId: 'img-p4-ped-primary-vs-permanent-pulp',
    referenceIds: ['ref-mcdonald-11e', 'ref-aapd-pediatric-manual'],
  },
  {
    id: 'q-ped-02',
    categoryId: 'cat-pediatric-dentistry',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'در تراش مولر شیری برای روکش استیل ضدزنگ (SSC)، چه میزان کاهش اکلوزالی و چگونه تراش سطوح باکال/لینگوال در آزمایشگاه توصیه می‌شود؟',
    options: [
      'کاهش ۱ تا ۱٫۵ میلی‌متری اکلوزال، بازکردن تماس پروگزیمال بدون ایجاد شولدر (لبه پَرمانند/Feather-Edge) و حفظ برجستگی باکال سرویکال برای گیر روکش',
      'تراش شولدر عمیق ۹۰ درجه در کل محیط ۳۶۰ درجه سرویکال',
      'تراش کامل برجستگی مزیوباکال سرویکال تا زیر لثه',
      'فقط کاهش ۰٫۲ میلی‌متری اکلوزال بدون بازکردن تماس پروگزیمال',
    ],
    correctAnswer:
      'کاهش ۱ تا ۱٫۵ میلی‌متری اکلوزال، بازکردن تماس پروگزیمال بدون ایجاد شولدر (لبه پَرمانند/Feather-Edge) و حفظ برجستگی باکال سرویکال برای گیر روکش',
    correctOptionIndex: 0,
    explanationFa:
      'حذف تنگ‌شدگی سرویکال یا ایجاد لبه پله‌دار (Ledge) در پروگزیمال مانع نشست روکش SSC و از بین رفتن گیر ارتجاعی Snap-Fit می‌شود.',
    relatedTaskId: 'ped-ssc-crown-prep',
    relatedImageId: 'img-p4-ped-preformed-ssc-crown',
    referenceIds: ['ref-mcdonald-11e', 'ref-aapd-pediatric-manual'],
  },
  {
    id: 'q-ped-03',
    categoryId: 'cat-pediatric-dentistry',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'در تصویر فضانگهدارهای ثابت کودکان، کدام استاندارد ساختاری برای حلقه لوپ (Loop) در فضانگهدار یک‌طرفه بند و لوپ (Band-and-Loop) الزامی است؟',
    options: [
      'سیم ۰٫۹ میلی‌متری با تماس در نقطه تماس زیر خط مارجینال دندان مجاور، با حدود ۱ تا ۱٫۵ میلی‌متر فاصله آزاد از بافت نرم لثه و پهنای کافی برای رویش دندان جایگزین دائمی',
      'فشرده‌کردن محکم سیم داخل بافت لثه برای جلوگیری از رشد دندان دائمی',
      'تکیه‌کردن مستقیم نوک لوپ روی سطح اکلوزال دندان مقابل',
      'جوش‌ندادن کامل لوپ به بدنه بند مولر',
    ],
    correctAnswer:
      'سیم ۰٫۹ میلی‌متری با تماس در نقطه تماس زیر خط مارجینال دندان مجاور، با حدود ۱ تا ۱٫۵ میلی‌متر فاصله آزاد از بافت نرم لثه و پهنای کافی برای رویش دندان جایگزین دائمی',
    correctOptionIndex: 0,
    explanationFa:
      'اگر لوپ داخل لثه فرو برود موجب آزردگی بافت می‌شود و اگر بسیار باریک باشد مانع رویش تاج پهن‌تر پرمولر دائمی از میان بازوهای لوپ می‌گردد.',
    relatedTaskId: 'ped-space-maintainers-band-loop',
    relatedImageId: 'img-p4-ped-space-maintainers-types',
    referenceIds: ['ref-mcdonald-11e', 'ref-aapd-pediatric-manual'],
  },
  {
    id: 'q-ped-04',
    categoryId: 'cat-pediatric-dentistry',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'در نمودار توالی شبیه‌سازی پالپوتومی مولر شیری، چرا برداشت سقف اتاقک پالپ و قطع بافت تاجی باید با فرز راند سرعت پایین یا اکسکاواتور قاشقی انجام شود و ابزار نباید وارد اوریفیس کانال‌ها گردد؟',
    options: [
      'زیرا پالپوتومی تنها بافت تاجی را برمی‌دارد تا بافت ریشه‌ای در کانال‌ها سالم و دست‌نخورده باقی بماند و کف نازک بین‌ریشه‌ای سوراخ نشود',
      'زیرا مولرهای شیری هیچ ریشه یا کانالی ندارند',
      'برای پرکردن کل کانال‌های ریشه با گوتاپرکا مانند دندان دائمی',
      'برای نازک‌کردن کف اتاقک پالپ تا زیر ۱ میلی‌متر',
    ],
    correctAnswer:
      'زیرا پالپوتومی تنها بافت تاجی را برمی‌دارد تا بافت ریشه‌ای در کانال‌ها سالم و دست‌نخورده باقی بماند و کف نازک بین‌ریشه‌ای سوراخ نشود',
    correctOptionIndex: 0,
    explanationFa:
      'کف اتاقک پالپ مولرهای شیری بسیار نازک و نزدیک به جوانه دندان دائمی زیرین است؛ فشار یا تراش در کف پالپ باعث پرفوریشن فورکیشن می‌شود.',
    relatedTaskId: 'ped-pulpotomy-bioceramic-sim',
    relatedImageId: 'img-p4-ped-pulpotomy-layering-steps',
    referenceIds: ['ref-mcdonald-11e', 'ref-aapd-pediatric-manual'],
  },
  {
    id: 'q-ped-05',
    categoryId: 'cat-pediatric-dentistry',
    questionType: 'comparison',
    difficulty: 'intermediate',
    promptFa: 'تفاوت اصلی شبیه‌سازی تکنیک هال (Hall Technique) با تراش کلاسیک روکش SSC در مدل آزمایشگاهی چیست؟',
    options: [
      'در تکنیک هال هیچ‌گونه برداشت پوسیدگی یا تراش با فرز روی دندان شیری مدل انجام نمی‌شود و پس از ایجاد فضا (در صورت نیاز با سپریتور ارتودنسی) کوچک‌ترین سایز روکش مناسب مستقیم با گلاس‌آینومر سمان می‌شود',
      'در تکنیک هال تمام دیواره‌های تاج ۲ میلی‌متر تراش داده می‌شوند و سپس آمالگام گذاشته می‌شود',
      'در تکنیک هال روکش روی دندان دائمی ثنایای میانی بسته می‌شود',
      'تکنیک هال نیاز به هیچ نوع سمانی ندارد',
    ],
    correctAnswer:
      'در تکنیک هال هیچ‌گونه برداشت پوسیدگی یا تراش با فرز روی دندان شیری مدل انجام نمی‌شود و پس از ایجاد فضا (در صورت نیاز با سپریتور ارتودنسی) کوچک‌ترین سایز روکش مناسب مستقیم با گلاس‌آینومر سمان می‌شود',
    correctOptionIndex: 0,
    explanationFa:
      'در تمرین آزمایشگاهی تکنیک هال، تاکید بر انتخاب دقیق سایز، نشست کامل بدون لبه بلند (به علت نبود تراش اکلوزالی) و کنترل اکلوژن پس از سمان‌گذاری است.',
    relatedTaskId: 'ped-hall-technique-intro',
    relatedImageId: 'img-p4-ped-hall-technique-crown-demo',
    referenceIds: ['ref-mcdonald-11e', 'ref-aapd-pediatric-manual'],
  },
  {
    id: 'q-ped-06',
    categoryId: 'cat-pediatric-dentistry',
    questionType: 'error-recognition',
    difficulty: 'intermediate',
    promptFa: 'در مرحله آزمایش نشست روکش استیل SSC پیش از سمان‌گذاری روی تایپودونت، روکش با فشار زیاد وارد لثه مدل شده و لبه سیمی‌سرکل آن باعث سفیدی بافت مدل می‌شود. علت این مشکل کدام خطاست؟',
    options: [
      'بلند بودن بیش‌ازحد ارتفاع روکش (نیاز به کوتاه‌کردن ~۱ م‌م با قیچی روکش‌بر و صاف‌کردن با سنگ سبز) یا تراش ناکافی اکلوزالی',
      'انجام کریپینگ سرویکال با انبر #800-417 پس از تنظیم طول',
      'انتخاب سمان گلاس‌آینومر به جای زینک‌اکساید بدون اوژنول',
      'کاهش ۱٫۵ میلی‌متری سطح اکلوزال',
    ],
    correctAnswer:
      'بلند بودن بیش‌ازحد ارتفاع روکش (نیاز به کوتاه‌کردن ~۱ م‌م با قیچی روکش‌بر و صاف‌کردن با سنگ سبز) یا تراش ناکافی اکلوزالی',
    correctOptionIndex: 0,
    explanationFa:
      'لبه روکش SSC باید تنها حدود ۰٫۵ تا ۱ میلی‌متر زیر حاشیه لثه قرار گیرد؛ طول بیش‌ازحد با علامت‌گذاری خط لثه روی روکش، کوتاه‌سازی و سپس کانتور و کریپینگ اصلاح می‌شود.',
    relatedTaskId: 'ped-ssc-crown-prep',
    relatedImageId: 'img-p4-ped-ssc-glass-ionomer-cementation',
    referenceIds: ['ref-mcdonald-11e'],
  },
  {
    id: 'q-ped-07',
    categoryId: 'cat-pediatric-dentistry',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'در سیستم نام‌گذاری الفبایی یونیورسال (Universal) و سیستم FDI برای دندان‌های شیری، حرف «K» و کد «75» به‌ترتیب کدام دندان شیری را نشان می‌دهند؟',
    options: [
      'مولر دوم شیری پایین چپ (در هر دو سیستم کد معادل است)',
      'کانین شیری بالا راست',
      'ثنایای میانی شیری بالا چپ',
      'مولر اول شیری بالا راست',
    ],
    correctAnswer: 'مولر دوم شیری پایین چپ (در هر دو سیستم کد معادل است)',
    correctOptionIndex: 0,
    explanationFa:
      'در سیستم یونیورسال A تا J قوس بالا (راست به چپ) و K تا T قوس پایین (چپ به راست) هستند؛ بنابراین K و در FDI ربع ۷ شماره ۵ (75) هر دو به مولر دوم شیری فک پایین چپ اشاره دارند.',
    relatedTaskId: 'ped-morphology-cavity',
    relatedImageId: 'img-ped-primary-chart-svg',
    referenceIds: ['ref-ada-tooth-numbering', 'ref-mcdonald-11e'],
  },
  {
    id: 'q-ped-08',
    categoryId: 'cat-pediatric-dentistry',
    questionType: 'scenario',
    difficulty: 'intermediate',
    promptFa: 'در تمرین آزمایشگاهی استریپ‌کراون (Strip Crown) قدامی برای ثنایای شیری مدل، پیش از قراردادن فرم شفاف پرشده از کامپوزیت روی دندان، چرا باید سوراخ کوچکی در گوشه دیستو-انسیزال پوسته پلاستیکی ایجاد کرد؟',
    options: [
      'برای خروج حباب‌های هوا و اضافات خمیر کامپوزیت هنگام فشردن قالب شفاف روی دندان (Vent Hole)',
      'برای عبور سیم ارتودنسی از داخل تاج',
      'برای تزریق سمان زینک فسفات بعد از کیورینگ',
      'برای کاهش ضخامت دیواره کامپوزیت در سمت لینگوال',
    ],
    correctAnswer:
      'برای خروج حباب‌های هوا و اضافات خمیر کامپوزیت هنگام فشردن قالب شفاف روی دندان (Vent Hole)',
    correctOptionIndex: 0,
    explanationFa:
      'سوراخ خروجی کوچک (Vent Hole) مانع حبس هوا و ایجاد تخلخل‌های خالی (Voids) در گوشه‌های انسیزالی استریپ‌کراون کامپوزیتی می‌شود.',
    relatedTaskId: 'ped-strip-crown-anterior',
    referenceIds: ['ref-mcdonald-11e', 'ref-aapd-pediatric-manual'],
  },
  {
    id: 'q-ped-09',
    categoryId: 'cat-pediatric-dentistry',
    questionType: 'short-answer',
    difficulty: 'introductory',
    promptFa: 'در پروتکل فیشور سیلانت روی مولر مدل کودکان، چرا برای تمیزکردن شیارها پیش از اسید اچ باید از خمیر پامیس فاقد فلوراید (Non-Fluoridated Pumice) استفاده کرد و از خمیرهای روغنی/فلورایددار اجتناب نمود؟',
    correctAnswer:
      'زیرا چربی یا فلوراید باقی‌مانده در شیارهای مینا می‌تواند مانع نفوذ موثر اسید اچ و ایجاد تخلخل‌های ریز لازم برای گیر میکرومکانیکی رزین سیلانت شود.',
    explanationFa:
      'پاکسازی مکانیکی با برس و پامیس ساده و آب‌کشی کامل، حداکثر انرژی سطحی و گیر سیلانت را پس از اسید اچ ۳۷٪ و خشک‌شدن گچی سفید تامین می‌کند.',
    relatedTaskId: 'ped-pit-fissure-sealant',
    referenceIds: ['ref-aapd-pediatric-manual', 'ref-mcdonald-11e'],
  },
  {
    id: 'q-ped-10',
    categoryId: 'cat-pediatric-dentistry',
    questionType: 'matching',
    difficulty: 'intermediate',
    promptFa: 'کدام تطابق بین نوع فضانگهدار ثابت کودکان و مورد کاربرد آموزشی آن صحیح است؟\n۱) بند و لوپ (Band & Loop)  ۲) لینگوال آرچ (Lingual Arch)  ۳) قوس نانس (Nance Holding Arch)',
    options: [
      '۱- از دست رفتن یک‌طرفه یک مولر شیری، ۲- از دست رفتن دوطرفه دندان‌های خلفی پایین پس از رویش ثنایاهای دائمی پایین، ۳- از دست رفتن دوطرفه مولرهای شیری بالا با دکمه آکریلی کامی',
      '۱- قدامی بالا، ۲- تک‌دندان پایین، ۳- فضانگهدار متحرک بدون بند',
      '۱- دوطرفه فک بالا، ۲- تک‌دندان بالا، ۳- بدون نیاز به بند مولر',
      '۱- فک بی‌دندان کامل، ۲- کشیدن ثنایا، ۳- اصلاح کراس‌بایت قدامی',
    ],
    correctAnswer:
      '۱- از دست رفتن یک‌طرفه یک مولر شیری، ۲- از دست رفتن دوطرفه دندان‌های خلفی پایین پس از رویش ثنایاهای دائمی پایین، ۳- از دست رفتن دوطرفه مولرهای شیری بالا با دکمه آکریلی کامی',
    correctOptionIndex: 0,
    explanationFa:
      'بند و لوپ برای فضای یک‌طرفه، لینگوال آرچ برای حفظ دوطرفه قوس پایین (در صورت رویش ثنایاهای دائمی پایین) و قوس نانس برای حفظ محیط قوس بالا به کار می‌روند.',
    relatedTaskId: 'ped-space-maintainers-band-loop',
    relatedImageId: 'img-p4-ped-space-maintainers-types',
    referenceIds: ['ref-mcdonald-11e', 'ref-aapd-pediatric-manual'],
  },
  {
    id: 'q-ped-11',
    categoryId: 'cat-pediatric-dentistry',
    questionType: 'multiple-choice',
    difficulty: 'intermediate',
    promptFa: 'در بررسی گرافی پالپوتومی پس از عمل روی مدل مولر شیری (تصویر پیوست)، کدام شاخص نشان‌دهنده جای‌گذاری موفق ماده بیوسرامیک/MTA پیش از بستن روکش استیل است؟',
    options: [
      'تماس یکنواخت، بدون حباب و متراکم ماده روی تمام ورودی‌های کانال‌ها در کف محفظه پالپ بدون ورود به فضای فورکیشن',
      'وجود حباب هوای وسیع زیر پانسمان و پرکردن نصف کانال مزیال با گوتاپرکا',
      'نفوذ ماده پرکننده به زیر انتهای ریشه‌ها',
      'باقی‌ماندن پانسمان بیرون از لبه مارجینال تاج',
    ],
    correctAnswer:
      'تماس یکنواخت، بدون حباب و متراکم ماده روی تمام ورودی‌های کانال‌ها در کف محفظه پالپ بدون ورود به فضای فورکیشن',
    correctOptionIndex: 0,
    explanationFa:
      'تطابق بی‌درز بیوسرامیک یا ZOE روی کف محفظه پالپ همراه با لایه محافظ بیس و سپس روکش SSC، استاندارد ارزیابی در تمرین آزمایشگاهی کودکان است.',
    relatedTaskId: 'ped-pulpotomy-bioceramic-sim',
    relatedImageId: 'img-p4-ped-pulpotomy-postop-radiograph',
    referenceIds: ['ref-mcdonald-11e', 'ref-aapd-pediatric-manual'],
  },

  // =========================================================================
  // 09. ORTHODONTICS (11 questions)
  // =========================================================================
  {
    id: 'q-ortho-01',
    categoryId: 'cat-orthodontics',
    questionType: 'image-identification',
    difficulty: 'introductory',
    promptFa: 'در تصاویر مقایسه طبقه‌بندی مال‌اکلوژن انگل، ویژگی تشخیصی کلاس I در رابطه مولرهای اول دائمی چیست؟',
    options: [
      'کاسپ مزیوباکال مولر اول دائمی بالا در شیار مزیوباکال مولر اول دائمی پایین قرار می‌گیرد',
      'شیار باکال مولر اول پایین کاملاً دیستال‌تر از کاسپ مزیوباکال بالا است',
      'شیار باکال مولر اول پایین مزیال‌تر از کاسپ مزیوباکال بالا قرار گرفته است',
      'هیچ تماسی بین دندان‌های خلفی وجود ندارد',
    ],
    correctAnswer: 'کاسپ مزیوباکال مولر اول دائمی بالا در شیار مزیوباکال مولر اول دائمی پایین قرار می‌گیرد',
    correctOptionIndex: 0,
    explanationFa:
      'کلید اکلوژن انگل قرارگیری کاسپ مزیوباکال مولر ۶ بالا داخل شیار باکال مولر ۶ پایین است؛ اگر مولر پایین دیستال‌تر باشد کلاس II و اگر مزیال‌تر باشد کلاس III نامیده می‌شود.',
    relatedTaskId: 'ortho-cast-occlusion-analysis',
    relatedImageId: 'img-ortho-angle-i',
    referenceIds: ['ref-proffit-6e'],
  },
  {
    id: 'q-ortho-02',
    categoryId: 'cat-orthodontics',
    questionType: 'image-identification',
    difficulty: 'introductory',
    promptFa: 'بر اساس نمودار تریم پایه کست‌های مطالعاتی ارتودنسی، فرم قدامی پایه کست ماگزیلا و پایه کست مندیبل روی ماشین مدل‌تریمر چگونه باید باشد؟',
    options: [
      'کست ماگزیلا دارای نوک تیز قدامی (Pointed Apex هم‌راستا با خط میانی) و کست مندیبل دارای قوس مدور قدامی (Rounded Curve از کانین تا کانین)',
      'هر دو کست بالا و پایین باید قدامی تیز مثلثی داشته باشند',
      'هر دو کست باید کاملاً دایره‌ای شکل بدون زاویه خلفی باشند',
      'کست بالا مدور و کست پایین با نوک تیز ۹۰ درجه',
    ],
    correctAnswer:
      'کست ماگزیلا دارای نوک تیز قدامی (Pointed Apex هم‌راستا با خط میانی) و کست مندیبل دارای قوس مدور قدامی (Rounded Curve از کانین تا کانین)',
    correctOptionIndex: 0,
    explanationFa:
      'فرم متقارن استاندارد (زاویه پشت هر دو کست در اکلوژن عمود بر صفحه کار و یکسان، پاشنه ~۱۱۵ درجه و بخش قدامی تیز در بالا / مدور در پایین) اجازه می‌دهد کست‌ها بدون تغییر رابطه روی میز قرار گیرند.',
    relatedTaskId: 'ortho-cast-trimming-bases',
    relatedImageId: 'img-p4-ortho-cast-trimming-angles',
    referenceIds: ['ref-proffit-6e'],
  },
  {
    id: 'q-ortho-03',
    categoryId: 'cat-orthodontics',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'در نمودار آنالیز سفالومتری اشتاینر (Steiner Analysis)، زاویه ANB چه رابطه‌ای را بیان می‌کند و مقدار طبیعی تقریبی آن چقدر است؟',
    options: [
      'رابطه قدامی-خلفی فک بالا (نقطه A) نسبت به فک پایین (نقطه B)؛ مقدار هنجار حدود ۲ ± ۲ درجه (بین ۰ تا ۴ درجه نشان‌دهنده رابطه اسکلتی کلاس I)',
      'زاویه شیب صفحه اکلوزال نسبت به استخوان فمور؛ مقدار هنجار ۴۵ درجه',
      'عرض عرضی قوس ماگزیلا بر حسب میلی‌متر',
      'میزان اوربایت عمودی ثنایاها بر حسب میلی‌متر',
    ],
    correctAnswer:
      'رابطه قدامی-خلفی فک بالا (نقطه A) نسبت به فک پایین (نقطه B)؛ مقدار هنجار حدود ۲ ± ۲ درجه (بین ۰ تا ۴ درجه نشان‌دهنده رابطه اسکلتی کلاس I)',
    correctOptionIndex: 0,
    explanationFa:
      'ANB = SNA - SNB؛ مقادیر بزرگ‌تر از ۴ درجه بیانگر گرایش به کلاس II اسکلتی و مقادیر کمتر از ۰ (منفی) بیانگر کلاس III اسکلتی است.',
    relatedTaskId: 'ortho-cephalometric-tracing',
    relatedImageId: 'img-p4-ortho-cephalometric-landmarks',
    referenceIds: ['ref-proffit-6e'],
  },
  {
    id: 'q-ortho-04',
    categoryId: 'cat-orthodontics',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'در ساخت کلسپ آدامز (Adams Clasp) با سیم ۰٫۷ میلی‌متری روی مولر اول، بخش‌های نوک پیکانی کلسپ (Arrowheads) باید در کجای دندان گچی قرار بگیرند؟',
    options: [
      'در آندرکات‌های مزیوباکال و دیستوباکال نزدیکی حاشیه لثه با تماس نقطه‌ای و با زاویه ۴۵ درجه بدون فرورفتن در سطوح پروگزیمال یا آسیب به کست',
      'در مرکز سطح اکلوزال روی کاسپ‌های فانکشنال',
      'در سطح پالاتال بالای خط سروینگ',
      'فاصله ۵ میلی‌متری از تاج در هوا بدون تماس با دندان',
    ],
    correctAnswer:
      'در آندرکات‌های مزیوباکال و دیستوباکال نزدیکی حاشیه لثه با تماس نقطه‌ای و با زاویه ۴۵ درجه بدون فرورفتن در سطوح پروگزیمال یا آسیب به کست',
    correctOptionIndex: 0,
    explanationFa:
      'پل آدامز از سطح باکال با فاصله ۱–۲ میلی‌متر عبور می‌کند و تنها دو سر پیکانی آن در آندرکات‌های مزیوباکال و دیستوباکال می‌نشینند؛ بازوها نیز به‌دقت از آمبراژورهای اکلوزال بدون تداخل بایت رد می‌شوند.',
    relatedTaskId: 'ortho-wire-bending-appliances',
    relatedImageId: 'img-ortho-adams-svg',
    referenceIds: ['ref-proffit-6e'],
  },
  {
    id: 'q-ortho-05',
    categoryId: 'cat-orthodontics',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'در نمودار باندینگ براکت‌های ارتودنسی روی تایپودونت، باله‌های براکت و خط عمودی براکت باید نسبت به کدام مرجع تاج تنظیم شوند؟',
    options: [
      'خط عمودی براکت هم‌راستا با محور طولی تاج بالینی (LACC) و مرکز اسلات در نقطه مرکز تاج (FA Point) با گیج ارتفاع استاندارد',
      'کاملاً مایل با زاویه ۳۰ درجه نسبت به محور طولی برای همه دندان‌ها',
      'چسبیده به حاشیه لثه در همه دندان‌ها بدون اندازه‌گیری با گیج',
      'بر روی سطح لینگوال دندان‌ها فقط در روش باندینگ مستقیم لبیال',
    ],
    correctAnswer:
      'خط عمودی براکت هم‌راستا با محور طولی تاج بالینی (LACC) و مرکز اسلات در نقطه مرکز تاج (FA Point) با گیج ارتفاع استاندارد',
    correctOptionIndex: 0,
    explanationFa:
      'هم‌راستایی اسلات با لبه انسیزال یا محور LACC در سیستم Straight-Wire باعث بروز صحیح مقادیر Tip، Torque و ارتفاع هر دندان می‌شود.',
    relatedTaskId: 'ortho-typodont-brackets',
    relatedImageId: 'img-p4-ortho-bracket-gauge-torque',
    referenceIds: ['ref-proffit-6e'],
  },
  {
    id: 'q-ortho-06',
    categoryId: 'cat-orthodontics',
    questionType: 'error-recognition',
    difficulty: 'intermediate',
    promptFa: 'در بررسی پلاک متحرک هاولی ساخته‌شده روی کست گچی، مشاهده می‌شود که بیس آکریلی در کام و ناحیه لینگوال بیش‌ازحد نازک یا متخلخل است و به آندرکات‌های شدید لینگوال دندان‌ها گیر کرده و از کست جدا نمی‌شود. کدام مرحله لابراتواری فراموش شده است؟',
    options: [
      'بلاک‌اوت مومی آندرکات‌های نسج نرم و دندانی و اعمال دقیق جداکننده (Cold Mould Seal) پیش از پاشش پودر-مایع اکریل (Salt-and-Pepper)',
      'کوتاه‌کردن پل کلسپ آدامز به زیر ۱ میلی‌متر',
      'جوش‌دادن حلقه U-شکل کمان لبیال به سیم ۰٫۹ میلی‌متری',
      'تریم‌پایه کست به شکل شش‌ضلعی',
    ],
    correctAnswer:
      'بلاک‌اوت مومی آندرکات‌های نسج نرم و دندانی و اعمال دقیق جداکننده (Cold Mould Seal) پیش از پاشش پودر-مایع اکریل (Salt-and-Pepper)',
    correctOptionIndex: 0,
    explanationFa:
      'روش پاشش متناوب پودر و مایع اکریل در آکریل‌گذاری پلاک هاولی نیازمند خیس‌شدن کامل کست با جداکننده، بلاک‌اوت آندرکات‌ها و پخت در دیگ فشار (Pressure Pot) برای حذف تخلخل است.',
    relatedTaskId: 'ortho-hawley-appliance-design',
    relatedImageId: 'img-p4-ortho-hawley-retainer-model',
    referenceIds: ['ref-proffit-6e'],
  },
  {
    id: 'q-ortho-07',
    categoryId: 'cat-orthodontics',
    questionType: 'scenario',
    difficulty: 'intermediate',
    promptFa: 'هنگام گرم‌کردن ورق شفاف ترموپلاستیک PETG در دستگاه وکیوم‌فرمر برای ساخت ریتینر شفاف (Essix)، بیش‌ازحد صبر می‌کنید تا ورق بیش از ۴ سانتی‌متر آویزان و بسیار داغ شود. پیامد این خطا پس از مکش روی کست چیست؟',
    options: [
      'نازک‌شدن شدید و شکنندگی پلاستیک روی لبه‌های انسیزال و نوک کاسپ‌ها و ایجاد چین‌خوردگی روی کام',
      'افزایش مقاومت و ضخامت ریتینر روی سطوح اکلوزال',
      'چسبندگی بهتر بدون نیاز به تریم لبه‌ها',
      'کاهش شفافیت بدون تغییر ضخامت',
    ],
    correctAnswer:
      'نازک‌شدن شدید و شکنندگی پلاستیک روی لبه‌های انسیزال و نوک کاسپ‌ها و ایجاد چین‌خوردگی روی کام',
    correctOptionIndex: 0,
    explanationFa:
      'بلافاصله وقتی ورق حدود ۱٫۵ تا ۲٫۵ سانتی‌متر به صورت یکنواخت افتادگی (Sag) پیدا کرد و براق شد، باید قاب روی کست پایین آورده و مکش وکیوم فعال گردد.',
    relatedTaskId: 'ortho-thermoplastic-retainer-lab',
    relatedImageId: 'img-p4-ortho-vacuum-and-wire-retainers',
    referenceIds: ['ref-proffit-6e'],
  },
  {
    id: 'q-ortho-08',
    categoryId: 'cat-orthodontics',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'در تکنیک صحیح خم‌کردن سیم ارتودنسی با انبر بردز-بیک (#139)، نیروی اصلی خم‌کاری چگونه باید اعمال شود؟',
    options: [
      'سیم با یک دست در میان فک انبر کاملاً ثابت نگه داشته شود و با شست دست مقابل، سیم حول فک گرد یا تخت انبر خم شود (به جای چرخاندن خود انبر)',
      'انبر به سرعت چرخانده شود در حالی که سیم آزادانه لغزش دارد',
      'خم‌کردن مکرر و رفت‌وبرگشتی یک نقطه با دو انبر تیز برای شکستن تنش',
      'داغ‌کردن سیم استیل تا سرخ‌شدن روی شعله قبل از هر خم',
    ],
    correctAnswer:
      'سیم با یک دست در میان فک انبر کاملاً ثابت نگه داشته شود و با شست دست مقابل، سیم حول فک گرد یا تخت انبر خم شود (به جای چرخاندن خود انبر)',
    correctOptionIndex: 0,
    explanationFa:
      'تکنیک صحیح نگهداشتن سیم با انبر در دست غالب و خم‌دادن با انگشت شست دست دیگر روی فک گرد (برای منحنی) یا فک هرمی مسطح (برای زاویه تیز) بیشترین کنترل صفحه‌ای (Flatness) را می‌دهد.',
    relatedTaskId: 'ortho-wire-bending-appliances',
    referenceIds: ['ref-proffit-6e'],
  },
  {
    id: 'q-ortho-09',
    categoryId: 'cat-orthodontics',
    questionType: 'short-answer',
    difficulty: 'introductory',
    promptFa: 'هنگام بستن لیگاچورهای فلزی (Steel Ligatures) به باله‌های براکت روی تایپودونت، پس از پیچاندن دم لیگاچور، چرا باید انتهای بریده شده سیم («Pigtail») حتماً با ابزار به زیر آرچ‌وایر در فضای زیر باله جمع (Tuck) شود؟',
    correctAnswer:
      'برای جلوگیری از خراشیدگی و زخم‌شدن بافت نرم گونه و لب شبیه‌سازی‌شده در دهان و پرهیز از گیرکردن مواد غذایی و پلاک.',
    explanationFa:
      'کنترل لمسی همه انتهاهای سیم (در تایپودونت با لمس دستکش یا پنبه بدون گیر کردن الیاف) یکی از موارد الزامی تحویل تمرین براکت‌بندی است.',
    relatedTaskId: 'ortho-wire-ligature-elastomeric',
    relatedImageId: 'img-ortho-braces-parts',
    referenceIds: ['ref-proffit-6e'],
  },
  {
    id: 'q-ortho-10',
    categoryId: 'cat-orthodontics',
    questionType: 'comparison',
    difficulty: 'intermediate',
    promptFa: 'تفاوت اصلی ریتینر متحرک هاولی (Hawley) با ریتینر وکیوم‌فرمد شفاف (VFR / Essix) در پوشش اکلوزالی و اجازه تهی‌نشینی اکلوژن (Settling) چیست؟',
    options: [
      'هاولی سطوح اکلوزال را نمی‌پوشاند و اجازه نشست طبیعی تماس‌های خلفی (Settling) را می‌دهد، در حالی که ریتینر شفاف کل سطوح اکلوزال را می‌پوشاند و در برابر فشارهای دندانی ساییدگی‌پذیرتر است',
      'ریتینر شفاف تنها سطح کام را می‌پوشاند و تماس دندانی ندارد',
      'هاولی کل سطوح جونده را با اکریل ۲ میلی‌متری می‌پوشاند',
      'هر دو دقیقاً فاقد پوشش دندانی هستند',
    ],
    correctAnswer:
      'هاولی سطوح اکلوزال را نمی‌پوشاند و اجازه نشست طبیعی تماس‌های خلفی (Settling) را می‌دهد، در حالی که ریتینر شفاف کل سطوح اکلوزال را می‌پوشاند و در برابر فشارهای دندانی ساییدگی‌پذیرتر است',
    correctOptionIndex: 0,
    explanationFa:
      'تسلط بر طراحی هر دو نوع پلاک در آزمایشگاه ارتودنسی، دانشجو را با انتخاب نوع ریتینر متناسب با ثبات عرضی، زیبایی و نیاز به Settling آشنا می‌کند.',
    relatedTaskId: 'ortho-thermoplastic-retainer-lab',
    relatedImageId: 'img-p4-ortho-vacuum-and-wire-retainers',
    referenceIds: ['ref-proffit-6e'],
  },
  {
    id: 'q-ortho-11',
    categoryId: 'cat-orthodontics',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'در آنالیز فضای مختلط کست مطالعاتی (Mixed Dentition Space Analysis) با روش مویرز (Moyers)، کدام گروه دندانی به‌عنوان کلید پیش‌بینی پهنای کانین و پرمولرهای رویش‌نیافته اندازه‌گیری می‌شوند؟',
    options: [
      'مجموع عرض مزیودیستال چهار دندان ثنایای دائمی فک پایین',
      'پهنای مولر اول دائمی بالا و کانین شیری پایین',
      'فاصله بین‌تغییری تاج مولرهای دوم شیری',
      'فقط عرض ثنایای میانی بالا',
    ],
    correctAnswer: 'مجموع عرض مزیودیستال چهار دندان ثنایای دائمی فک پایین',
    correctOptionIndex: 0,
    explanationFa:
      'چهار ثنایای دائمی پایین زودتر رویش می‌یابند، به‌دقت روی کست گچی اندازه‌گیری می‌شوند و ارتباط آماری خوبی با مجموع عرض کانین و پرمولرهای اول و دوم در جداول مویرز دارند.',
    relatedTaskId: 'ortho-cast-occlusion-analysis',
    relatedImageId: 'img-p4-ortho-study-cast-base',
    referenceIds: ['ref-proffit-6e', 'ref-mcdonald-11e'],
  },

  // =========================================================================
  // 10. ORAL RADIOLOGY (11 questions)
  // =========================================================================
  {
    id: 'q-rad-01',
    categoryId: 'cat-oral-radiology',
    questionType: 'image-identification',
    difficulty: 'introductory',
    promptFa: 'بر اساس نمودار کدگذاری رنگی هولدرهای XCP، هر رنگ به ترتیب برای کدام نمای رادیوگرافی آزمایشگاهی به کار می‌رود؟',
    options: [
      'آبی: قدامی پری‌اپیکال؛ زرد: خلفی پری‌اپیکال؛ قرمز: بایت‌وینگ (Bitewing)',
      'قرمز: قدامی؛ آبی: بایت‌وینگ؛ زرد: اکلوزال',
      'سبز: قدامی؛ سفید: خلفی؛ سیاه: پانورامیک',
      'رنگ هولدرها صرفاً تزئینی و بدون تفاوت هندسی است',
    ],
    correctAnswer: 'آبی: قدامی پری‌اپیکال؛ زرد: خلفی پری‌اپیکال؛ قرمز: بایت‌وینگ (Bitewing)',
    correctOptionIndex: 0,
    explanationFa:
      'در ست استاندارد Rinn XCP: آبی برای قدامی عمودی، زرد برای خلفی افقی و قرمز برای هولدرهای بایت‌وینگ طراحی شده و حلقه باید همیشه مماس با لبه استوانه (PID) قرار گیرد.',
    relatedTaskId: 'rad-equipment-protection',
    relatedImageId: 'img-p4-rad-xcp-color-codes-alara',
    referenceIds: ['ref-white-pharoah-8e', 'ref-ada-fda-radiography'],
  },
  {
    id: 'q-rad-02',
    categoryId: 'cat-oral-radiology',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'در مانت‌کردن رادیوگرافی‌ها با روش Labial Mounting (برجستگی نقطه فیلم به سمت بیننده)، کدام نشانه‌های آناتومیک تشخیص ربع فک بالا راست از فک پایین چپ را قطعی می‌سازند؟',
    options: [
      'در فک بالا کف سینوس ماگزیلاری (منحنی رادیوپک بالای ریشه خلفی) و حفره بینی دیده می‌شود و تاج‌ها رو به پایین قرار دارند؛ در فک پایین کانال آلوئولار تحتانی و لبه تحتانی مندیبل دیده شده و تاج‌ها رو به بالا هستند',
      'همیشه تاج‌های فک پایین رو به پایین مانت می‌شوند',
      'سینوس ماگزیلاری تنها در ربع پایین چپ دیده می‌شود',
      'نقطه برجسته (Dot) در پشت فیلم به سمت زبان چرخانده می‌شود',
    ],
    correctAnswer:
      'در فک بالا کف سینوس ماگزیلاری (منحنی رادیوپک بالای ریشه خلفی) و حفره بینی دیده می‌شود و تاج‌ها رو به پایین قرار دارند؛ در فک پایین کانال آلوئولار تحتانی و لبه تحتانی مندیبل دیده شده و تاج‌ها رو به بالا هستند',
    correctOptionIndex: 0,
    explanationFa:
      'در روش استاندارد لبه‌ای/لبیال (ADA)، برجستگی نقطه رو به بیننده قرار می‌گیرد تا سمت راست رادیوگراف معادل سمت راست بدن باشد؛ سپس لندمارک‌های ماگزیلا/مندیبل و شیب Curve of Spee رو به بالا در دیستال محل دقیق هر فیلم را ثابت می‌کنند.',
    relatedTaskId: 'rad-film-mounting-landmarks',
    relatedImageId: 'img-p4-rad-film-mounting-landmarks',
    referenceIds: ['ref-white-pharoah-8e'],
  },
  {
    id: 'q-rad-03',
    categoryId: 'cat-oral-radiology',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'بر اساس قانون SLOB (Same Lingual, Opposite Buccal)، اگر استوانه اشعه در نمای دوم به سمت مزیال (قدام) حرکت داده شود و تصویر جسم مجهول یا کانال دوم هم به سمت مزیال جابه‌جا گردد، موقعیت آن جسم چیست؟',
    options: [
      'لینگوال یا پالاتال (Same Direction = Lingual)',
      'باکال یا لبیال (Same Direction = Buccal)',
      'درست در وسط تاج دندان مجاور',
      'بیرون از کست فک',
    ],
    correctAnswer: 'لینگوال یا پالاتال (Same Direction = Lingual)',
    correctOptionIndex: 0,
    explanationFa:
      'طبق قاعده کلارک (SLOB)، شیء نزدیک‌تر به گیرنده (لینگوال/پالاتال) با جابه‌جایی افقی تیوب در همان جهت حرکت تیوب دیده می‌شود و شیء باکالی در جهت مخالف.',
    relatedTaskId: 'rad-slob-localization',
    relatedImageId: 'img-p4-rad-slob-buccal-object-rule',
    referenceIds: ['ref-white-pharoah-8e', 'ref-cohen-12e'],
  },
  {
    id: 'q-rad-04',
    categoryId: 'cat-oral-radiology',
    questionType: 'error-recognition',
    difficulty: 'introductory',
    promptFa: 'در گرافی پری‌اپیکال آزمایشگاهی گرفته‌شده از سر فانتوم، تصویر دندان‌ها بیش از اندازه کوتاه و پهن (Foreshortening) ثبت شده است. خطای زاویه‌دهی انجام‌شده در تکنیک نیمساز کدام است؟',
    options: [
      'زاویه عمودی (Vertical Angulation) بیش از حد زیاد بوده است (پرتو مرکزی عمود بر فیلم به جای نیمساز)',
      'زاویه عمودی بیش از حد کم (تخت) بوده است',
      'خطای زاویه افقی موجب هم‌پوشانی پروگزیمال شده است',
      'استوانه پرتو خارج از حلقه هولدر قرار گرفته و کن‌کات ایجاد کرده است',
    ],
    correctAnswer: 'زاویه عمودی (Vertical Angulation) بیش از حد زیاد بوده است (پرتو مرکزی عمود بر فیلم به جای نیمساز)',
    correctOptionIndex: 0,
    explanationFa:
      'در تکنیک نیمساز، زاویه عمودی بیش از حد موجب کوتاه‌شدگی (Foreshortening) و زاویه عمودی کمتر از حد موجب کشیدگی تصویر (Elongation) می‌شود.',
    relatedTaskId: 'rad-bisecting-angle-rescue',
    relatedImageId: 'img-rad-techniques-errors-svg',
    referenceIds: ['ref-white-pharoah-8e', 'ref-pmc-siddique-2024'],
  },
  {
    id: 'q-rad-05',
    categoryId: 'cat-oral-radiology',
    questionType: 'multiple-choice',
    difficulty: 'intermediate',
    promptFa: 'در تفسیر رادیوگرافی پانورامیک (OPG)، اگر چانه سر فانتوم بیش از حد رو به بالا (Chin Up) یا بیش از حد رو به پایین (Chin Down) تنظیم شود، قوس اکلوژن به چه شکلی تغییر می‌یابد؟',
    options: [
      'چانه بالا: صاف یا معکوس شدن قوس اکلوژن (لبخند ناراحت) و پوشانده‌شدن ریشه‌های بالا توسط کام سخت؛ چانه پایین: قوس لبخند بیش‌ازحد عمیق (Exaggerated Smile) و کوتاهی قدامی پایین',
      'چانه بالا موجب قوس لبخند بسیار عمیق می‌شود',
      'هر دو خطا باعث بزرگ‌شدن دندان‌های تنها یک سمت فک می‌شوند',
      'زاویه چانه هیچ تاثیری بر شکل قوس پانورامیک ندارد',
    ],
    correctAnswer:
      'چانه بالا: صاف یا معکوس شدن قوس اکلوژن (لبخند ناراحت) و پوشانده‌شدن ریشه‌های بالا توسط کام سخت؛ چانه پایین: قوس لبخند بیش‌ازحد عمیق (Exaggerated Smile) و کوتاهی قدامی پایین',
    correctOptionIndex: 0,
    explanationFa:
      'تنظیم هم‌ترازی صفحه فرانکفورت با افق و صفحه میانی-ساجیتال با عمود برای جلوگیری از اعوجاج فرم لبخند یا عدم تقارن عرض راموس‌ها حیاتی است.',
    relatedTaskId: 'rad-panoramic-orientation-errors',
    relatedImageId: 'img-p4-rad-panoramic-opg-landmarks',
    referenceIds: ['ref-white-pharoah-8e'],
  },
  {
    id: 'q-rad-06',
    categoryId: 'cat-oral-radiology',
    questionType: 'comparison',
    difficulty: 'introductory',
    promptFa: 'چرا تکنیک موازی (Paralleling Technique) با هولدر XCP در مقایسه با تکنیک نیمساز (Bisecting Angle) استاندارد اولویت‌دار آموزشی و بالینی محسوب می‌شود؟',
    options: [
      'چون گیرنده تصویر موازی محور طولی دندان و پرتو عمود بر هر دو است، اعوجاج هندسی، کوتاه‌شدگی/کشیدگی و هم‌پوشانی زایگوماتیک روی مولرهای بالا به حداقل می‌رسد',
      'چون فیلم بدون هولدر با انگشت در دهان نگه داشته می‌شود',
      'چون فاصله منبع تا جسم بسیار کوتاه (۲ سانتی‌متر) است',
      'چون نیازی به حلقه هدف‌گیری ندارد',
    ],
    correctAnswer:
      'چون گیرنده تصویر موازی محور طولی دندان و پرتو عمود بر هر دو است، اعوجاج هندسی، کوتاه‌شدگی/کشیدگی و هم‌پوشانی زایگوماتیک روی مولرهای بالا به حداقل می‌رسد',
    correctOptionIndex: 0,
    explanationFa:
      'فاصله بیشتر و عمودبودن هم‌زمان پرتو بر فیلم و دندان در تکنیک موازی، تصویری دقیق، تکرارپذیر و با کمترین بزرگنمایی ارائه می‌دهد.',
    relatedTaskId: 'rad-periapical-bitewing',
    relatedImageId: 'img-p4-rad-cone-positioning-alignment',
    referenceIds: ['ref-white-pharoah-8e'],
  },
  {
    id: 'q-rad-07',
    categoryId: 'cat-oral-radiology',
    questionType: 'scenario',
    difficulty: 'intermediate',
    promptFa: 'در بررسی یک گرافی بایت‌وینگ آزمایشگاهی، متوجه می‌شوید بخش پروگزیمال دندان‌های پرمولر روی هم افتادگی افقی (Horizontal Overlap) دارند و ناحیه تماس مینا غیرقابل تشخیص است. دلیل خطا و اصلاح آن کدام است؟',
    options: [
      'پرتو مرکزی افقی عمود بر انحنای قوس و نواحی تماس پروگزیمال نبوده است؛ بازوی هولدر یا استوانه را دقیقاً در راستای فضاهای بین‌دندانی هم‌راستا کنید',
      'تغییر زاویه عمودی از +۱۰ به +۳۰ درجه',
      'افزایش طول زمان نگهداری فیلم پس از تابش',
      'قراردادن گیره فیلم به‌صورت معکوس از پشت',
    ],
    correctAnswer:
      'پرتو مرکزی افقی عمود بر انحنای قوس و نواحی تماس پروگزیمال نبوده است؛ بازوی هولدر یا استوانه را دقیقاً در راستای فضاهای بین‌دندانی هم‌راستا کنید',
    correctOptionIndex: 0,
    explanationFa:
      'خطای زاویه افقی (Horizontal Angulation Error) موجب هم‌پوشانی سطوح پروگزیمال و مخفی‌ماندن پوسیدگی بین‌دندانی روی بایت‌وینگ می‌شود.',
    relatedTaskId: 'rad-periapical-bitewing',
    relatedImageId: 'img-rad-techniques-errors-svg',
    referenceIds: ['ref-white-pharoah-8e', 'ref-pmc-elnawawy-2022'],
  },
  {
    id: 'q-rad-08',
    categoryId: 'cat-oral-radiology',
    questionType: 'multiple-choice',
    difficulty: 'intermediate',
    promptFa: 'تغییر در کدام عامل فیزیکی تصویربرداری مستقیماً «کنتراست» (تفاوت درجات سیاه تا سفید) تصویر رادیوگرافیک را تغییر می‌دهد؟',
    options: [
      'کیلوولتاژ پیک (kVp): افزایش kVp کنتراست پایین‌تر (طیف خاکستری طولانی‌تر) و کاهش kVp کنتراست بالاتر (سیاه و سفید مشخص‌تر) ایجاد می‌کند',
      'طول بازوی مکانیکی دیوار',
      'رنگ هولدر پلاستیکی XCP',
      'حذف میله فلزی راهنما',
    ],
    correctAnswer:
      'کیلوولتاژ پیک (kVp): افزایش kVp کنتراست پایین‌تر (طیف خاکستری طولانی‌تر) و کاهش kVp کنتراست بالاتر (سیاه و سفید مشخص‌تر) ایجاد می‌کند',
    correctOptionIndex: 0,
    explanationFa:
      'kVp تعیین‌کننده انرژی و نفوذ پرتو (کنترل کنتراست) است، در حالی که میلی‌آمپر-ثانیه (mAs) تعداد فوتون‌ها و میزان کلی تیرگی (Density) را کنترل می‌کند.',
    relatedTaskId: 'rad-radiographic-density-contrast',
    referenceIds: ['ref-white-pharoah-8e'],
  },
  {
    id: 'q-rad-09',
    categoryId: 'cat-oral-radiology',
    questionType: 'short-answer',
    difficulty: 'introductory',
    promptFa: 'در یک تمرین استاندارد شبیه‌سازی با سر فانتوم رادیولوژی، اصل ALARA چیست و سه رکن اصلی حفاظت پرتوی در محیط‌های پرتونگاری کدامند؟',
    correctAnswer:
      'ALARA مخفف As Low As Reasonably Achievable (کمترین دوز منطقاً دست‌یافتنی) است و سه رکن آن شامل زمان (Time کمتر)، فاصله (Distance بیشتر از منبع و پشت مانع مناسب) و حفاظ‌گذاری (Shielding مانند دیواره سربی/گیرنده سریع) می‌شود.',
    explanationFa:
      'تسلط بر ALARA و دقت هولدرگذاری روی سر فانتوم پیش‌نیاز پرهیز از تکرار غیرضروری تصاویر در آینده است.',
    relatedTaskId: 'rad-equipment-protection',
    relatedImageId: 'img-p4-rad-xcp-color-codes-alara',
    referenceIds: ['ref-ada-fda-radiography', 'ref-white-pharoah-8e'],
  },
  {
    id: 'q-rad-10',
    categoryId: 'cat-oral-radiology',
    questionType: 'matching',
    difficulty: 'introductory',
    promptFa: 'کدام تطابق بین خطای فنی رادیوگرافی و نمای حاصل روی فیلم یا سنسور صحیح است؟\n۱) Cone-Cut  ۲) Double Exposure  ۳) Reversed Film (گذاشتن پشت‌وروی فیلم آنالوگ)',
    options: [
      '۱- ناحیه شفاف/سفید هلالی بدون تابش در لبه تصویر، ۲- روی‌هم‌افتادن دو تصویر دندان در یک فیلم، ۳- تصویر کم‌رنگ با نقش فویل سربی (شکل لاستیک/استخوان ماهی)',
      '۱- سیاه‌شدن کل فیلم در تاریک‌خانه، ۲- کشیدگی ریشه‌ها، ۳- خمیدگی گوشه فیلم',
      '۱- هم‌پوشانی پروگزیمال، ۲- تیره‌شدن ریشه، ۳- وجود خط کج',
      '۱- ناپیدایی لامینا دورا، ۲- کوتاه‌شدن تاج، ۳- افزایش کنتراست',
    ],
    correctAnswer:
      '۱- ناحیه شفاف/سفید هلالی بدون تابش در لبه تصویر، ۲- روی‌هم‌افتادن دو تصویر دندان در یک فیلم، ۳- تصویر کم‌رنگ با نقش فویل سربی (شکل لاستیک/استخوان ماهی)',
    correctOptionIndex: 0,
    explanationFa:
      'تشخیص دقیق ریشه خطاهای فنی (Cone-Cut، پشت‌وروی فیلم، نوردهی مجدد و خمیدگی) مهارت کلیدی آزمایشگاه رادیولوژی دهان است.',
    relatedTaskId: 'rad-landmarks-errors-interpretation',
    relatedImageId: 'img-rad-periapical-molar',
    referenceIds: ['ref-white-pharoah-8e', 'ref-pmc-siddique-2024'],
  },
  {
    id: 'q-rad-11',
    categoryId: 'cat-oral-radiology',
    questionType: 'multiple-choice',
    difficulty: 'intermediate',
    promptFa: 'در یک گرافی پری‌اپیکال سالم (تصویر پیوست)، خط سفید باریک و پیوسته‌ای که حفره آلوئول دور ریشه را آستر می‌کند و فضای سیاه‌رنگ نازک مجاور ریشه به ترتیب کدام ساختارها هستند؟',
    options: [
      'لامینا دورا (Lamina Dura) و فضای لیگامان پریودنتال (PDL Space)',
      'عاج ثانویه و لایه مینای ریشه',
      'کانال اینفریور آلوئولار و توروس',
      'سینوس ماگزیلاری و سپتوم بینی',
    ],
    correctAnswer: 'لامینا دورا (Lamina Dura) و فضای لیگامان پریودنتال (PDL Space)',
    correctOptionIndex: 0,
    explanationFa:
      'تداوم لامینا دورای رادیوپک و یکنواختی فضای PDL رادیولوسنت از مهم‌ترین شاخص‌های سلامت پری‌اپیکال در ارزیابی فیلم‌ها است.',
    relatedTaskId: 'rad-landmarks-errors-interpretation',
    relatedImageId: 'img-rad-periapical-anterior',
    referenceIds: ['ref-white-pharoah-8e'],
  },

  // =========================================================================
  // 11. DENTAL ANATOMY & MORPHOLOGY (11 questions)
  // =========================================================================
  {
    id: 'q-anat-01',
    categoryId: 'cat-dental-anatomy',
    questionType: 'image-identification',
    difficulty: 'introductory',
    promptFa: 'در سیستم شماره‌گذاری بین‌المللی FDI (دو رقمی)، دندان‌های «۱۶»، «۳۴» و «۸۵» به‌ترتیب کدام دندان‌ها هستند؟',
    options: [
      'مولر اول دائمی بالا راست (۱۶)، پرمولر اول دائمی پایین چپ (۳۴)، مولر دوم شیری پایین راست (۸۵)',
      'ثنایای میانی بالا راست، مولر دوم پایین راست، کانین شیری بالا چپ',
      'مولر اول دائمی بالا چپ، پرمولر دوم پایین راست، ثنایای کناری شیری بالا',
      'مولر سوم بالا راست، مولر اول پایین چپ، مولر اول شیری پایین راست',
    ],
    correctAnswer:
      'مولر اول دائمی بالا راست (۱۶)، پرمولر اول دائمی پایین چپ (۳۴)، مولر دوم شیری پایین راست (۸۵)',
    correctOptionIndex: 0,
    explanationFa:
      'در FDI رقم اول ربع (۱–۴ دائمی و ۵–۸ شیری در جهت عقربه‌های ساعت از بالا-راست به پایین-راست) و رقم دوم شماره دندان از خط وسط به عقب است.',
    relatedTaskId: 'anat-numbering-landmarks',
    relatedImageId: 'img-anat-fdi-universal-svg',
    referenceIds: ['ref-wheelers-11e', 'ref-ada-tooth-numbering'],
  },
  {
    id: 'q-anat-02',
    categoryId: 'cat-dental-anatomy',
    questionType: 'image-identification',
    difficulty: 'introductory',
    promptFa: 'بر اساس نمودار ساختار تشریحی دندان و ریشه، کدام بافت سطح خارجی ریشه را می‌پوشاند و الیاف لیگامان پریودنتال (PDL) به آن متصل می‌شوند؟',
    options: ['سمنتوم (Cementum)', 'مینای تاجی (Enamel)', 'پالپ تاجی', 'عاج اولیه'],
    correctAnswer: 'سمنتوم (Cementum)',
    correctOptionIndex: 0,
    explanationFa:
      'تاج توسط مینای سخت غیرسلولی و ریشه توسط سمنتوم پوشیده شده است که محل اتصال الیاف کلاژنی شارپی لیگامان پریودنتال است.',
    relatedTaskId: 'anat-pulp-chamber-root-anatomy',
    relatedImageId: 'img-p4-anat-tooth-cross-section-blausen',
    referenceIds: ['ref-wheelers-11e', 'ref-ten-cate-9e'],
  },
  {
    id: 'q-anat-03',
    categoryId: 'cat-dental-anatomy',
    questionType: 'multiple-choice',
    difficulty: 'intermediate',
    promptFa: 'در تمایز بین ثنایاهای فک بالا و پرمولر اول بالا، کدام نشانه اختصاصی در پرمولر اول بالا کمک می‌کند سمت مزیال و دیستال و خود دندان را به‌سرعت تشخیص دهید؟',
    options: [
      'وجود فرورفتگی رشدی مشخص مزیال (Mesial Developmental Depression) از تاج تا تنه ریشه، شیار تکاملی مزیومارجینال که از مارجینال ریج مزیال عبور می‌کند و داشتن دو ریشه (باکال و پالاتال)',
      'شیب دیستال کاسپ باکال کوتاه‌تر از شیب مزیال',
      'فقط وجود یک ریشه گرد و بدون شیار مارجینال',
      'وجود برجستگی کارابلی روی سطح لینگوال',
    ],
    correctAnswer:
      'وجود فرورفتگی رشدی مشخص مزیال (Mesial Developmental Depression) از تاج تا تنه ریشه، شیار تکاملی مزیومارجینال که از مارجینال ریج مزیال عبور می‌کند و داشتن دو ریشه (باکال و پالاتال)',
    correctOptionIndex: 0,
    explanationFa:
      'برخلاف اکثر دندان‌ها که شیب مزیال کاسپ کوتاه‌تر است، در پرمولر اول بالا شیب مزیال کاسپ باکال بلندتر از دیستال است و شیار مزیومارجینال مشخصی مارجینال ریج مزیال را قطع می‌کند.',
    relatedTaskId: 'anat-premolar-occlusal-anatomy',
    relatedImageId: 'img-p4-anat-canine-premolar-contours',
    referenceIds: ['ref-wheelers-11e'],
  },
  {
    id: 'q-anat-04',
    categoryId: 'cat-dental-anatomy',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'در نمودار قله کانتور (Height of Contour / Crest of Curvature) کانین و پرمولر، قله کانتور باکال و قله کانتور لینگوال در کدام ثلث دندان‌های خلفی قرار دارند؟',
    options: [
      'قله کانتور باکال همه دندان‌ها در ثلث سرویکال (گردنی)؛ قله کانتور لینگوال در دندان‌های قدامی در ثلث سرویکال (سینگولوم) و در دندان‌های خلفی در ثلث میانی',
      'هر دو قله باکال و لینگوال در ثلث اکلوزال',
      'هر دو قله همیشه در لبه سرویکال CEJ',
      'قله کانتور باکال فقط در مولر سوم در ثلث میانی و بقیه در اکلوزال',
    ],
    correctAnswer:
      'قله کانتور باکال همه دندان‌ها در ثلث سرویکال (گردنی)؛ قله کانتور لینگوال در دندان‌های قدامی در ثلث سرویکال (سینگولوم) و در دندان‌های خلفی در ثلث میانی',
    correctOptionIndex: 0,
    explanationFa:
      'این قانون معروف ویلر (ثلث سرویکال باکال همه دندان‌ها + ثلث سرویکال لینگوال قدامی‌ها + ثلث میانی لینگوال خلفی‌ها) پایه فرم‌دهی صحیح کانتور در کاروینگ و روکش‌هاست.',
    relatedTaskId: 'anat-anterior-premolar-carving',
    relatedImageId: 'img-p4-anat-canine-premolar-contours',
    referenceIds: ['ref-wheelers-11e'],
  },
  {
    id: 'q-anat-05',
    categoryId: 'cat-dental-anatomy',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'در نمودار ترتیب افزایشی وکس‌آپ PKT (Additive Wax-Up)، ترتیب استاندارد بازسازی عناصر آناتومیک سطح اکلوزال مولر روی مدل کدام است؟',
    options: [
      '۱) ایجاد مخروط‌های نوک کاسپ‌ها، ۲) دیواره‌های مارجینال ریج و شیب‌های بیرونی، ۳) ریج‌های مثلثی (Triangular Ridges) و شیارهای تکاملی در فوساها',
      '۱) کشیدن شیارهای مرکزی با سوزن در بلوک صاف موم، ۲) چسباندن کاسپ‌ها در انتها',
      '۱) پرکردن کل حفره با یک لایه موم داغ بدون ابزار PKT',
      '۱) تراش مارجینال ریج‌ها به زیر سطح لثه',
    ],
    correctAnswer:
      '۱) ایجاد مخروط‌های نوک کاسپ‌ها، ۲) دیواره‌های مارجینال ریج و شیب‌های بیرونی، ۳) ریج‌های مثلثی (Triangular Ridges) و شیارهای تکاملی در فوساها',
    correctOptionIndex: 0,
    explanationFa:
      'روش افزایشی PKT اجازه می‌دهد موقعیت کاسپ‌های فانکشنال ابتدا در اکلوژن مقابل بررسی شود و سپس ریج‌ها و شیارها با دقت هندسی کامل متصل گردند.',
    relatedTaskId: 'anat-molar-morphology-waxup',
    relatedImageId: 'img-p4-anat-occlusal-compass-pkt',
    referenceIds: ['ref-wheelers-11e'],
  },
  {
    id: 'q-anat-06',
    categoryId: 'cat-dental-anatomy',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'در مولر اول دائمی بالا، دو کاسپی که با به‌هم پیوستن ریج‌های مثلثی‌شان ستیغ مایل معروف «Oblique Ridge» را می‌سازند کدامند؟',
    options: [
      'کاسپ مزیوپالاتال (مزیولینگوال) و کاسپ دیستوباکال',
      'کاسپ مزیوباکال و کاسپ دیستوپالاتال',
      'کاسپ مزیوباکال و کاسپ کارابلی',
      'کاسپ دیستوباکال و دیستولینگوال',
    ],
    correctAnswer: 'کاسپ مزیوپالاتال (مزیولینگوال) و کاسپ دیستوباکال',
    correctOptionIndex: 0,
    explanationFa:
      'ستیغ مایل (Oblique Ridge) از پیوند ریج مثلثی کاسپ مزیوپالاتال با ریج دیستوباکال شکل می‌گیرد و یکی از شاخص‌های کلیدی مورفولوژی مولرهای فک بالا و نقطه حیاتی حفظ در ترمیم‌های محافظه‌کارانه است.',
    relatedTaskId: 'anat-molar-groove-cusp-patterns',
    referenceIds: ['ref-wheelers-11e'],
  },
  {
    id: 'q-anat-07',
    categoryId: 'cat-dental-anatomy',
    questionType: 'comparison',
    difficulty: 'intermediate',
    promptFa: 'تفاوت اصلی الگوی شیارهای اکلوزال بین پرمولر دوم پایین (نوع سه کاسپی Y-شکل) و مولر اول پایین (پنج کاسپی) چیست؟',
    options: [
      'پرمولر دوم پایین یک کاسپ باکال بزرگ و دو کاسپ لینگوال کوچک (مزیولینگوال بزرگ‌تر از دیستولینگوال) با شیار Y دارد، اما مولر اول پایین دارای سه کاسپ باکال (مزیوباکال، دیستوباکال، دیستال) و دو کاسپ لینگوال است',
      'مولر اول پایین تنها سه کاسپ دارد و پرمولر دوم پنج کاسپ',
      'هر دو دارای یک کاسپ و بدون فوسای مرکزی هستند',
      'در پرمولر دوم پایین دو کاسپ باکال مساوی و یک کاسپ پالاتال وجود دارد',
    ],
    correctAnswer:
      'پرمولر دوم پایین یک کاسپ باکال بزرگ و دو کاسپ لینگوال کوچک (مزیولینگوال بزرگ‌تر از دیستولینگوال) با شیار Y دارد، اما مولر اول پایین دارای سه کاسپ باکال (مزیوباکال، دیستوباکال، دیستال) و دو کاسپ لینگوال است',
    correctOptionIndex: 0,
    explanationFa:
      'پرمولر دوم سه کاسپی پایین با الگوی Y و مولر اول پنج‌کاسپی پایین با پنج کاسپ (مزیوباکال، دیستوباکال، دیستال، مزیولینگوال، دیستولینگوال) و سه ریشه/شکل کلی پنج‌ضلعی مشخص می‌شوند.',
    relatedTaskId: 'anat-molar-groove-cusp-patterns',
    referenceIds: ['ref-wheelers-11e'],
  },
  {
    id: 'q-anat-08',
    categoryId: 'cat-dental-anatomy',
    questionType: 'error-recognition',
    difficulty: 'introductory',
    promptFa: 'در تراش بلوک صابون یا موم دندان ثنایای بالا، دانشجو خط CEJ (خط گردنی) را به‌صورت یک خط صاف دایره‌ای در همه سطوح می‌تراشد. اشکال آناتومیک این کار چیست؟',
    options: [
      'در سطح مزیال و دیستال دندان‌های قدامی، خط گردنی CEJ دارای انحنای محدب مشخص به سمت تاج (انسیزال) است و در مزیال عمیق‌تر از دیستال می‌باشد (حدود ۳٫۵ م‌م در مزیال)',
      'خط CEJ باید به‌سمت اپیکال در سطح مزیال فرو برود',
      'خط CEJ در تمام دندان‌ها از جمله قدامی کاملاً خط مستقیم افقی است',
      'فقط در دیستال ثنایا انحنای ۵ میلی‌متری به سمت ریشه وجود دارد',
    ],
    correctAnswer:
      'در سطح مزیال و دیستال دندان‌های قدامی، خط گردنی CEJ دارای انحنای محدب مشخص به سمت تاج (انسیزال) است و در مزیال عمیق‌تر از دیستال می‌باشد (حدود ۳٫۵ م‌م در مزیال)',
    correctOptionIndex: 0,
    explanationFa:
      'انحنای خط گردنی به سمت تاج در سطوح پروگزیمال بیشترین میزان را در ثنایای میانی بالا (حدود ۳٫۵ م‌م مزیال و ۲٫۵ م‌م دیستال) دارد و از قدام به خلف به‌تدریج کم می‌شود.',
    relatedTaskId: 'anat-anterior-premolar-carving',
    relatedImageId: 'img-anat-incisor-section-svg',
    referenceIds: ['ref-wheelers-11e'],
  },
  {
    id: 'q-anat-09',
    categoryId: 'cat-dental-anatomy',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'بر اساس نمودار مقاطع عرضی ریشه‌ها، سطح مقطع ریشه مزیال مولر اول پایین در یک‌سوم میانی چه شکلی دارد و معمولاً حاوی چند کانال است؟',
    options: [
      'پهن باکولینگوالی و فرورفته از دو طرف (کلیوی یا دمبلی‌شکل) و دارای دو کانال (مزیوباکال و مزیولینگوال)',
      'کاملاً دایره‌ای و همیشه دارای یک کانال گرد مرکزی',
      'مثلثی پهن مزیودیستالی با سه کانال لینگوال',
      'چهارگوش بدون کانال میانی',
    ],
    correctAnswer:
      'پهن باکولینگوالی و فرورفته از دو طرف (کلیوی یا دمبلی‌شکل) و دارای دو کانال (مزیوباکال و مزیولینگوال)',
    correctOptionIndex: 0,
    explanationFa:
      'فرورفتگی دیواره دیستال ریشه مزیال (Danger Zone) در مولر اول پایین که ریشه را دمبلی‌شکل می‌کند، دلیل اصلی پرفوریشن استریپ هنگام گشادسازی بیش‌ازحد است.',
    relatedTaskId: 'anat-pulp-chamber-root-anatomy',
    relatedImageId: 'img-p4-anat-root-cross-sections',
    referenceIds: ['ref-wheelers-11e', 'ref-cohen-12e'],
  },
  {
    id: 'q-anat-10',
    categoryId: 'cat-dental-anatomy',
    questionType: 'short-answer',
    difficulty: 'introductory',
    promptFa: 'منظور از «کاسپ‌های حامی / نگهدارنده» (Supporting / Centric Holding Cusps) در اکلوژن طبیعی دندان‌های دائمی کدام کاسپ‌ها هستند؟',
    correctAnswer:
      'کاسپ‌های پالاتال (لینگوال) دندان‌های خلفی بالا و کاسپ‌های باکال دندان‌های خلفی پایین (قانون BULL reversed: باکال پایین و لینگوال بالا) که با فوساها و مارجینال ریج‌های فک مقابل جفت می‌شوند.',
    explanationFa:
      'کاسپ‌های نگهدارنده وظیفه حفظ بعد عمودی اکلوژن (VDO) و خردکردن غذا را دارند و در مقایسه با کاسپ‌های راهنما، گردتر و پهن‌ترند.',
    relatedTaskId: 'anat-occlusion-functional-contacts',
    referenceIds: ['ref-wheelers-11e'],
  },
  {
    id: 'q-anat-11',
    categoryId: 'cat-dental-anatomy',
    questionType: 'matching',
    difficulty: 'introductory',
    promptFa: 'کدام تطابق بین دندان قدامی و مشخصه تشخیصی کلیدی آن صحیح است؟\n۱) ثنایای میانی بالا  ۲) ثنایای کناری بالا  ۳) کانین فک پایین',
    options: [
      '۱- زاویه مزیوانسیزال تیز و دیستوانسیزال گرد، ۲- بیشترین تنوع و فوسای پالاتال عمیق‌تر/شبیه شکل میخی، ۳- تاج باریک‌تر و کشیده‌تر با سینگولوم کمتر برجسته نسبت به بالا',
      '۱- تاج کوچکتر از کناری پایین، ۲- همیشه دو ریشه دارد، ۳- شیب دیستال کاسپ کوتاه‌تر از مزیال',
      '۱- بدون سینگولوم، ۲- سه کاسپ، ۳- خط وسط کاملاً متقارن',
      '۱- لبه انسیزال در دیستال بالا، ۲- دو کاسپ، ۳- تاج کوتاه‌تر از عرض',
    ],
    correctAnswer:
      '۱- زاویه مزیوانسیزال تیز و دیستوانسیزال گرد، ۲- بیشترین تنوع و فوسای پالاتال عمیق‌تر/شبیه شکل میخی، ۳- تاج باریک‌تر و کشیده‌تر با سینگولوم کمتر برجسته نسبت به بالا',
    correctOptionIndex: 0,
    explanationFa:
      'نسبت ارتفاع به عرض، تیزی زاویه مزیوانسیزال و صاف‌تر بودن نمای لبیال کانین پایین از نشانه‌های کلاسیک شناسایی دندان‌های منفرد در آزمایشگاه مورفولوژی هستند.',
    relatedTaskId: 'anat-anterior-tooth-identification',
    referenceIds: ['ref-wheelers-11e'],
  },

  // =========================================================================
  // 12. DENTAL MATERIALS (11 questions)
  // =========================================================================
  {
    id: 'q-mat-01',
    categoryId: 'cat-dental-materials',
    questionType: 'image-identification',
    difficulty: 'introductory',
    promptFa: 'بر اساس نمودار نسبت آب به پودر گچ‌های دندانی، تفاوت نسبت آب/پودر در گچ Type II (پلاستر)، Type III (استون) و Type IV (دای استون) کدام است؟',
    options: [
      'پلاستر Type II: حدود ۴۵–۵۰ م‌ل، استون Type III: حدود ۲۸–۳۰ م‌ل، و دای‌استون Type IV: حدود ۲۰–۲۴ م‌ل به ازای هر ۱۰۰ گرم پودر',
      'دای‌استون Type IV بیشترین آب (۶۰ م‌ل) و پلاستر کمترین آب (۱۵ م‌ل) را نیاز دارد',
      'همه انواع گچ با نسبت مساوی ۱:۱ پودر و آب مخلوط می‌شوند',
      'دای‌استون اصلاً با آب مخلوط نمی‌شود',
    ],
    correctAnswer:
      'پلاستر Type II: حدود ۴۵–۵۰ م‌ل، استون Type III: حدود ۲۸–۳۰ م‌ل، و دای‌استون Type IV: حدود ۲۰–۲۴ م‌ل به ازای هر ۱۰۰ گرم پودر',
    correctOptionIndex: 0,
    explanationFa:
      'ذرات منظم، متراکم و مکعبی آلفا-همی‌هیدرات در دای‌استون Type IV آب کمتری برای خیس‌شدن نیاز دارند و به همین علت استحکام فشاری بسیار بالا و حداقل تخلخل را تولید می‌کنند.',
    relatedTaskId: 'mat-alginate-gypsum',
    relatedImageId: 'img-mat-gypsum-alginate-svg',
    referenceIds: ['ref-phillips-13e', 'ref-pmc-darmawan-2020'],
  },
  {
    id: 'q-mat-02',
    categoryId: 'cat-dental-materials',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'اگر قالب آلژینات پس از خروج از دهان مدل به جای ریختن فوری گچ، برای چند ساعت در هوای آزاد خشک رها شود یا در یک لیوان آب غوطه‌ور گردد، به ترتیب چه دو پدیده‌ای رخ می‌دهد؟',
    options: [
      'در هوای خشک: از دست دادن آب و چروکیدگی (سینرزیس / Syneresis)؛ در غوطه‌وری طولانی در آب: جذب آب و تورم اعوجاجی (ایمبیبیشن / Imbibition)',
      'در هوای خشک منبسط و در آب منقبض می‌شود',
      'هیچ تغییر ابعادی تا ۴۸ ساعت در آلژینات رخ نمی‌دهد',
      'تنها تغییر رنگ سطحی بدون تغییر اندازه رخ می‌دهد',
    ],
    correctAnswer:
      'در هوای خشک: از دست دادن آب و چروکیدگی (سینرزیس / Syneresis)؛ در غوطه‌وری طولانی در آب: جذب آب و تورم اعوجاجی (ایمبیبیشن / Imbibition)',
    correctOptionIndex: 0,
    explanationFa:
      'ژل آلژینات بیش از ۸۰٪ آب دارد؛ لذا قالب پس از شستشو و اسپری ضدعفونی باید ظرف کمتر از ۱۵ دقیقه (و حداکثر تا نیم ساعت با حفظ رطوبت ۱۰۰٪ بدون تماس مستقیم با آب) با گچ ریخته شود.',
    relatedTaskId: 'mat-alginate-disinfection-pouring',
    relatedImageId: 'img-p4-mat-alginate-putty-consistency',
    referenceIds: ['ref-phillips-13e', 'ref-pmc-haralur-2012'],
  },
  {
    id: 'q-mat-03',
    categoryId: 'cat-dental-materials',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'بر اساس نمودار خواص الاستومرها، چرا هنگام ورزدادن خمیر پوتی سیلیکون افزایشی (PVS) نباید از دستکش لاتکس پودری استفاده کرد؟',
    options: [
      'ترکیبات گوگردی (سولفور) موجود در دستکش لاتکس باعث مسمومیت کاتالیزور پلاتینیوم PVS شده و پلیمریزاسیون سطحی قالب را مهار می‌کنند',
      'دستکش لاتکس باعث سریع‌تر خشک‌شدن گچ داخل قالب می‌شود',
      'دستکش لاتکس تنها برای پلی‌اتر ممنوع است و برای PVS هیچ مشکلی ندارد',
      'سولفور باعث افزایش استحکام قالب PVS می‌شود',
    ],
    correctAnswer:
      'ترکیبات گوگردی (سولفور) موجود در دستکش لاتکس باعث مسمومیت کاتالیزور پلاتینیوم PVS شده و پلیمریزاسیون سطحی قالب را مهار می‌کنند',
    correctOptionIndex: 0,
    explanationFa:
      'تماس مستقیم خمیر پوتی PVS با لاتکس موجب چسبناک ماندن و ست‌نشدن سطح ماده می‌شود؛ بنابراین دستکش نیتریل یا وینیل برای هندلینگ PVS الزامی است.',
    relatedTaskId: 'mat-elastomer-waxes-acrylic',
    relatedImageId: 'img-p4-mat-elastomer-properties-table',
    referenceIds: ['ref-phillips-13e', 'ref-rosenstiel-6e'],
  },
  {
    id: 'q-mat-04',
    categoryId: 'cat-dental-materials',
    questionType: 'image-identification',
    difficulty: 'introductory',
    promptFa: 'در نمودار پنج مرحله اختلاط رزین اکریلیک PMMA، کدام مرحله زمان مناسب و بدون تنش برای شکل‌دهی دستی یا پک‌کردن داخل مُفل است؟',
    options: [
      'مرحله خمیری (Dough Stage): زمانی که مخلوط دیگر به انگشتان یا دیواره ظرف شیشه‌ای نمی‌چسبد',
      'مرحله شنی (Sandy Stage): بلافاصله بعد از مخلوط‌کردن',
      'مرحله رشته‌ای (Stringy Stage): وقتی مخلوط به دستکش کش می‌آید و نخ می‌شود',
      'مرحله سخت‌شدن نهایی (Stiff Stage)',
    ],
    correctAnswer: 'مرحله خمیری (Dough Stage): زمانی که مخلوط دیگر به انگشتان یا دیواره ظرف شیشه‌ای نمی‌چسبد',
    correctOptionIndex: 0,
    explanationFa:
      'کارکردن در مرحله رشته‌ای موجب چسبندگی و پلاستیکی ناکافی و کارکردن در مرحله لاستیکی موجب پرنشدن قالب و ایجاد تنش داخلی در آکریل می‌شود.',
    relatedTaskId: 'mat-acrylic-resin-manipulation',
    relatedImageId: 'img-p4-mat-pmma-dough-stages',
    referenceIds: ['ref-phillips-13e', 'ref-zarb-boucher-13e'],
  },
  {
    id: 'q-mat-05',
    categoryId: 'cat-dental-materials',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'بر اساس نمودار تست قوام سمان چسباننده (Cement Consistency Test)، چرا پودر سمان زینک‌فسفات در بخش‌های کوچک (۶–۸ قسمت) روی اسلب شیشه‌ای خنک و در سطح گسترده مخلوط می‌شود؟',
    options: [
      'برای دفع گرمای واکنش گرمازای اسید-باز، افزایش زمان کارکرد و امکان گنجاندن پودر بیشتر برای استحکام بالاتر و حلالیت کمتر در عین حفظ قوام رشته‌ای ۲۰–۲۵ میلی‌متری',
      'برای ایجاد حباب‌های هوای بیشتر داخل سمان',
      'برای گرم‌کردن اسلب شیشه‌ای تا ۵۰ درجه سانتی‌گراد',
      'برای تبدیل سمان به قوام بتونه‌ای پانسمان موقت',
    ],
    correctAnswer:
      'برای دفع گرمای واکنش گرمازای اسید-باز، افزایش زمان کارکرد و امکان گنجاندن پودر بیشتر برای استحکام بالاتر و حلالیت کمتر در عین حفظ قوام رشته‌ای ۲۰–۲۵ میلی‌متری',
    correctOptionIndex: 0,
    explanationFa:
      'مخلوط‌کردن یک‌جای پودر زینک‌فسفات باعث واکنش حرارتی ناگهانی، سخت‌شدن سریع و ضخامت لایه بیش از حد (>۲۵ میکرومتر) می‌شود که مانع نشست کامل روکش می‌گردد.',
    relatedTaskId: 'mat-cement-mixing-slab',
    relatedImageId: 'img-p4-mat-cement-consistency-test',
    referenceIds: ['ref-phillips-13e'],
  },
  {
    id: 'q-mat-06',
    categoryId: 'cat-dental-materials',
    questionType: 'error-recognition',
    difficulty: 'intermediate',
    promptFa: 'پس از تریتوریشن آمالگام در آمالگاماتور و بیرون‌آوردن توده از کپسول، توده آمالگام بسیار خشک، پودری و شکننده است و ذراتش به هم نمی‌چسبد (تودۀ پراکنده). علت این خطا کدام است؟',
    options: [
      'کم‌بودن زمان یا سرعت تریتوریشن (Under-trituration) یا فعال‌نشدن صحیح کپسول پیش از مخلوط‌کردن',
      'بیش‌ازحد بودن زمان تریتوریشن (Over-trituration)',
      'استفاده از آمالگام بدون جیوه با مس بالا',
      'متراکم‌سازی با کندانسور استوانه‌ای صاف',
    ],
    correctAnswer: 'کم‌بودن زمان یا سرعت تریتوریشن (Under-trituration) یا فعال‌نشدن صحیح کپسول پیش از مخلوط‌کردن',
    correctOptionIndex: 0,
    explanationFa:
      'آمالگام کم‌مخلوط‌شده (Under-triturated) کدر و خردشونده بوده و استحکام پایینی دارد، در حالی که آمالگام بیش‌ازحد مخلوط‌شده (Over-triturated) بسیار داغ، خیس، چسبنده به جداره کپسول و دارای انقباض و زمان کار خیلی کوتاه است.',
    relatedTaskId: 'mat-amalgam-trituration-handling',
    relatedImageId: 'img-p4-mat-amalgam-capsule-alloy',
    referenceIds: ['ref-phillips-13e', 'ref-sturdevant-7e'],
  },
  {
    id: 'q-mat-07',
    categoryId: 'cat-dental-materials',
    questionType: 'comparison',
    difficulty: 'intermediate',
    promptFa: 'در مقایسه بین سمان گلاس‌آینومر متعارف (GIC) و سمان گلاس‌آینومر اصلاح‌شده با رزین (RMGI)، تفاوت کلیدی در مکانیسم سخت‌شدن و حساسیت اولیه چیست؟',
    options: [
      'GIC تنها با واکنش اسید-باز سخت می‌شود و در ۲۴ ساعت اول به رطوبت یا خشک‌شدن بسیار حساس است؛ RMGI علاوه بر اسید-باز دارای پلیمریزاسیون نوری/شیمیایی رزین HEMA بوده و استحکام اولیه و مقاومت رطوبتی بالاتری دارد',
      'RMGI فاقد هرگونه فلوراید و پیوند شیمیایی به دندان است',
      'GIC تنها با نور آبی لایت‌کیور سفت می‌شود',
      'هر دو ماده باید روی اسلب منجمد ۶ قسمت شوند',
    ],
    correctAnswer:
      'GIC تنها با واکنش اسید-باز سخت می‌شود و در ۲۴ ساعت اول به رطوبت یا خشک‌شدن بسیار حساس است؛ RMGI علاوه بر اسید-باز دارای پلیمریزاسیون نوری/شیمیایی رزین HEMA بوده و استحکام اولیه و مقاومت رطوبتی بالاتری دارد',
    correctOptionIndex: 0,
    explanationFa:
      'در تمرین آزمایشگاهی، سطح ترمیم GIC متعارف پس از کاروینگ باید با وارنیش یا رزین محافظ پوشانده شود تا تبادل آب واکنش اسید-باز مختل نگردد.',
    relatedTaskId: 'mat-composites-cements',
    referenceIds: ['ref-phillips-13e'],
  },
  {
    id: 'q-mat-08',
    categoryId: 'cat-dental-materials',
    questionType: 'scenario',
    difficulty: 'intermediate',
    promptFa: 'در ریختن گچ استون داخل قالب آلژینات روی ویبراتور، پس از سخت‌شدن کست و جداسازی قالب متوجه وجود سطح گچ‌پودری و حفره‌های ریز (Chalky Surface) روی نوک کاسپ‌ها می‌شوید. محتمل‌ترین علت چیست؟',
    options: [
      'باقی‌ماندن آب اضافی جمع‌شده در نوک کاسپ‌های قالب آلژینات هنگام ریختن گچ، تماس طولانی کست با آلژینات تر یا مخلوط‌کردن خیلی شُل با آب زیاد',
      'استفاده از دای‌استون Type IV با نسبت صحیح ۲۰ م‌ل به ۱۰۰ گرم',
      'جداکردن کست پس از ۴۵ دقیقه و خشک‌بودن محیط قالب',
      'کارکردن با اسپاتول فلزی روی ویبراتور با سرعت ملایم',
    ],
    correctAnswer:
      'باقی‌ماندن آب اضافی جمع‌شده در نوک کاسپ‌های قالب آلژینات هنگام ریختن گچ، تماس طولانی کست با آلژینات تر یا مخلوط‌کردن خیلی شُل با آب زیاد',
    correctOptionIndex: 0,
    explanationFa:
      'پیش از ریختن گچ، تمام قطرات آب درون حفره‌های قالب آلژینات باید با جریان ملایم هوا خشک (نه بیش‌ازحد دهیدراته) شوند تا سطح کاسپ‌ها گچی و سست نشود.',
    relatedTaskId: 'mat-gypsum-base-trimming',
    relatedImageId: 'img-p4-mat-gypsum-stone-cast',
    referenceIds: ['ref-phillips-13e', 'ref-pmc-darmawan-2020'],
  },
  {
    id: 'q-mat-09',
    categoryId: 'cat-dental-materials',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'هنگام مخلوط‌کردن گچ در کاسه لاستیکی برای تهیه کست بی‌حباب، ترتیب صحیح اضافه‌کردن مواد و حرکت ویبراتور چیست؟',
    options: [
      'ابتدا آب اندازه‌گیری‌شده داخل کاسه ریخته می‌شود و سپس پودر گچ به‌آرامی روی آب پاشیده شده تا ۳۰ ثانیه خیس بخورد، سپس هم‌زدن یکنواخت و ریختن تدریجی از یک گوشه قالب روی ویبراتور',
      'ابتدا پودر داخل کاسه و سپس آب یکجا همراه با همزدن شدید به مدت ۵ ثانیه',
      'ریختن تمام گچ به مرکز قالب در یک مرحله بدون ویبراتور',
      'استفاده از آب جوش ۶۰ درجه سانتی‌گراد برای کاهش حباب',
    ],
    correctAnswer:
      'ابتدا آب اندازه‌گیری‌شده داخل کاسه ریخته می‌شود و سپس پودر گچ به‌آرامی روی آب پاشیده شده تا ۳۰ ثانیه خیس بخورد، سپس هم‌زدن یکنواخت و ریختن تدریجی از یک گوشه قالب روی ویبراتور',
    correctOptionIndex: 0,
    explanationFa:
      'ریختن پودر به آب (Powder into Water) همراه با ۳۰ ثانیه زمان خیس‌خوردن از به دام افتادن هوای خشک در کف کاسه جلوگیری می‌کند و ریختن از یک انتها اجازه می‌دهد موج گچ هوا را به جلو براند.',
    relatedTaskId: 'mat-alginate-gypsum',
    relatedImageId: 'img-p4-mat-alginate-mixing-spatula',
    referenceIds: ['ref-phillips-13e'],
  },
  {
    id: 'q-mat-10',
    categoryId: 'cat-dental-materials',
    questionType: 'short-answer',
    difficulty: 'introductory',
    promptFa: 'چرا در استفاده از اسید اچ فسفریک ۳۷٪ روی دندان مدل در تکنیک باندینگ، باید پیش از خشک‌کردن بیش‌ازحد و کلاپس فیبرهای کلاژن، عاج مرطوب (Moist Dentin) و مینای گچی سفید حاصل شود؟',
    correctAnswer:
      'چون مینا برای نفوذ رزین نیاز به خشک‌بودن گچی و مات دارد، اما عاج پس از شستشو در صورت خشک‌شدن شدید دچار کلاپس شبکه کلاژنی شده و نفوذ پرایمر/باند برای تشکیل لایه هیبرید را دشوار می‌کند (اصل Wet Bonding برای عاج در Total-Etch).',
    explanationFa:
      'همین چالش حساسیت رطوبتی عاج، دلیل اهمیت آموزش تفاوت تکنیک‌های Total-Etch و Selective Enamel Etch با باندینگ‌های یونیورسال در آزمایشگاه مواد است.',
    relatedTaskId: 'mat-composites-cements',
    referenceIds: ['ref-phillips-13e', 'ref-sturdevant-7e'],
  },
  {
    id: 'q-mat-11',
    categoryId: 'cat-dental-materials',
    questionType: 'matching',
    difficulty: 'intermediate',
    promptFa: 'کدام تطابق بین ماده قالب‌گیری الاستومری و ویژگی بارز آن صحیح است؟\n۱) پلی‌وینیل‌سیلوکسان (PVS)  ۲) پلی‌اتر (Polyether)  ۳) سیلیکون تراکمی (Condensation Silicone)',
    options: [
      '۱- پایداری ابعادی عالی و بدون محصول جانبی، ۲- آب‌دوستی بالا و صلبیت زیاد (نیازمند احتیاط در آندرکات‌ها و ضدعفونی کوتاه)، ۳- آزادسازی الکل و نیاز به ریختن فوری تا ۳۰ دقیقه',
      '۱- آزادسازی آب، ۲- بیشترین انعطاف و مهار با لاتکس، ۳- بدون نیاز به کاتالیزور',
      '۱- آب‌دوستی ۱۰۰٪ و نرم‌ترین قوام، ۲- مهار با دستکش لاتکس، ۳- پایداری ۳ هفته در آب',
      '۱- یک‌بارمصرف مومی، ۲- پخت با نور آبی، ۳- نیاز به آب ۴۵ درجه',
    ],
    correctAnswer:
      '۱- پایداری ابعادی عالی و بدون محصول جانبی، ۲- آب‌دوستی بالا و صلبیت زیاد (نیازمند احتیاط در آندرکات‌ها و ضدعفونی کوتاه)، ۳- آزادسازی الکل و نیاز به ریختن فوری تا ۳۰ دقیقه',
    correctOptionIndex: 0,
    explanationFa:
      'پلی‌اتر صلب و آب‌دوست است (غوطه‌وری طولانی آب جذب می‌کند)، سیلیکون تراکمی به‌دلیل تبخیر الکل اتیلیک منقبض می‌شود و PVS بیشترین ثبات ابعادی را دارد.',
    relatedTaskId: 'mat-elastomer-waxes-acrylic',
    relatedImageId: 'img-p4-mat-elastomer-properties-table',
    referenceIds: ['ref-phillips-13e'],
  },

  // =========================================================================
  // 13. INFECTION CONTROL (11 questions)
  // =========================================================================
  {
    id: 'q-ic-01',
    categoryId: 'cat-infection-control',
    questionType: 'image-identification',
    difficulty: 'introductory',
    promptFa: 'در نمودار استاندارد ترتیب پوشیدن (Donning) و درآوردن (Doffing) تجهیزات حفاظت فردی (PPE)، کدام توالی برای جلوگیری از آلوده‌شدن صورت و دست‌ها در هنگام درآوردن تجهیزات صحیح است؟',
    options: [
      'درآوردن دستکش‌ها (یا گان و دستکش با هم به سمت داخل) -> بهداشت دست -> برداشتن عینک/شیلد از دسته‌ها -> درآوردن ماسک از بندهای پشت گوش -> بهداشت نهایی دست',
      'درآوردن ماسک از جلو با دستکش کارشده -> عینک -> دستکش -> گان',
      'برداشتن عینک با دستکش کارشده و درآوردن گان در انتها بدون شستشوی دست',
      'ترتیب درآوردن اهمیتی ندارد و هر طور راحت‌تر باشد کافی است',
    ],
    correctAnswer:
      'درآوردن دستکش‌ها (یا گان و دستکش با هم به سمت داخل) -> بهداشت دست -> برداشتن عینک/شیلد از دسته‌ها -> درآوردن ماسک از بندهای پشت گوش -> بهداشت نهایی دست',
    correctOptionIndex: 0,
    explanationFa:
      'قانون بنیادین Doffing: بخش‌های بیرونی دستکش، جلوی گان و جلوی ماسک آلوده فرض می‌شوند؛ ابتدا آلوده‌ترین بخش (دستکش) بدون تماس با پوست خارج شده و قبل از نزدیک‌کردن دست به صورت (عینک/ماسک) بهداشت دست اجرا می‌شود.',
    relatedTaskId: 'ic-ppe-hand-hygiene',
    relatedImageId: 'img-p4-ic-hand-hygiene-6-steps',
    referenceIds: ['ref-cdc-dental-2016', 'ref-cdc-2003-guidelines'],
  },
  {
    id: 'q-ic-02',
    categoryId: 'cat-infection-control',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'بر اساس طبقه‌بندی اسپالدینگ و دستورالعمل کنترل عفونت CDC دندانپزشکی، ابزارهای «نیمه‌بحرانی» (Semi-Critical) مانند آینه دهانی، هندپیس توربین و هولدر XCP که مقاوم به حرارت هستند چگونه باید پردازش شوند؟',
    options: [
      'پاکسازی کامل، بسته‌بندی و استریلیزاسیون با حرارت (اتوکلاو بخار) بین هر بار استفاده',
      'فقط پاک‌کردن سریع با دستمال الکلی بدون حرارت',
      'شستشو با آب شیر تنها و قراردادن روی سینی',
      'پوشاندن با کاور پلاستیکی بدون شستشو برای همیشه',
    ],
    correctAnswer: 'پاکسازی کامل، بسته‌بندی و استریلیزاسیون با حرارت (اتوکلاو بخار) بین هر بار استفاده',
    correctOptionIndex: 0,
    explanationFa:
      'در دندانپزشکی طبق توصیه صریح CDC، تمامی ابزارهای بحرانی و نیمه‌بحرانی مقاوم به حرارت باید با روش حرارتی (Steam Autoclave) استریل شوند.',
    relatedTaskId: 'ic-spaudling-sterilization',
    relatedImageId: 'img-ic-spalding-svg',
    referenceIds: ['ref-cdc-dental-2016', 'ref-cdc-2003-guidelines'],
  },
  {
    id: 'q-ic-03',
    categoryId: 'cat-infection-control',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'در نمودار خطوط آب یونیت دندانپزشکی (DUWL)، حداکثر شمارش کلنی باکتریایی مجاز در آب خروجی یونیت طبق استاندارد CDC و زمان فلاشینگ خطوط آب در ابتدای روز کاری کدام است؟',
    options: [
      'استاندارد ≤500 CFU/mL و فلاش خطوط آب به مدت ۲۰ تا ۳۰ ثانیه در ابتدای روز و بین نوبت‌های کاری',
      'استاندارد ≤50,000 CFU/mL و بدون نیاز به تخلیه آب در طول هفته',
      'تخلیه فقط ۲ ثانیه در پایان ترم',
      'استفاده از آب گرم راکد شبانه بدون تخلیه',
    ],
    correctAnswer:
      'استاندارد ≤500 CFU/mL و فلاش خطوط آب به مدت ۲۰ تا ۳۰ ثانیه در ابتدای روز و بین نوبت‌های کاری',
    correctOptionIndex: 0,
    explanationFa:
      'بیوفیلم داخل لوله‌های باریک یونیت در ساعات سکون تکثیر می‌یابد؛ فلاشینگ منظم و نگهداری تصفیه خطوط آب، آب خروجی را در محدوده ایمن زیر ۵۰۰ واحد کلنی‌ساز در میلی‌لیتر حفظ می‌کند.',
    relatedTaskId: 'ic-duwl-waterline-flushing',
    relatedImageId: 'img-p4-ic-duwl-monitoring-loop',
    referenceIds: ['ref-cdc-duwl-quality', 'ref-cdc-dental-2016'],
  },
  {
    id: 'q-ic-04',
    categoryId: 'cat-infection-control',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'در نمودار پایش فرآیند استریلیزاسیون اتوکلاو بخار، تفاوت اندیکاتور شیمیایی (Chemical Indicator) با اندیکاتور بیولوژیکی (Spore Test) در چیست و تناوب استاندارد Spore Test چقدر است؟',
    options: [
      'اندیکاتور شیمیایی در هر بسته و چرخه قرار می‌گیرد و رسیدن به دما/بخار را نشان می‌دهد، اما تنها تست بیولوژیکی (دست‌کم هفتگی با اسپور مقاوم) مرگ قطعی میکروارگانیسم‌ها را اثبات می‌کند',
      'اندیکاتور شیمیایی نیازی به قراردادن داخل بسته ندارد و تست بیولوژیکی فقط سالی یک‌بار کافی است',
      'اندیکاتور بیرونی روی پوچ به‌تنهایی اثبات می‌کند ابزار صددرصد استریل است',
      'هر دو فقط دمای محیط آزمایشگاه را اندازه می‌گیرند',
    ],
    correctAnswer:
      'اندیکاتور شیمیایی در هر بسته و چرخه قرار می‌گیرد و رسیدن به دما/بخار را نشان می‌دهد، اما تنها تست بیولوژیکی (دست‌کم هفتگی با اسپور مقاوم) مرگ قطعی میکروارگانیسم‌ها را اثبات می‌کند',
    correctOptionIndex: 0,
    explanationFa:
      'سه‌گانه پایش استریل CDC: پایش فیزیکی (دما/فشار/زمان هر چرخه)، پایش شیمیایی (بیرونی و درونی هر بسته) و پایش بیولوژیکی هفتگی با باسیلوس‌های استاندارد.',
    relatedTaskId: 'ic-spaudling-sterilization',
    relatedImageId: 'img-p4-ic-chemical-biological-indicators',
    referenceIds: ['ref-cdc-dental-2016', 'ref-cdc-2003-guidelines'],
  },
  {
    id: 'q-ic-05',
    categoryId: 'cat-infection-control',
    questionType: 'error-recognition',
    difficulty: 'introductory',
    promptFa: 'دانشجو در پایان تمرین فانتوم، بسته‌های پوچ حاوی ابزارهای خیس را به صورت فشرده و سه لایه روی هم داخل سینی اتوکلاو می‌چیند و پس از خروج نیز بسته‌های نم‌دار را فوراً در کشو قرار می‌دهد. کدام مجموعه خطاها در این کار وجود دارد؟',
    options: [
      'خشک‌نکردن ابزار پیش از بسته‌بندی، روی‌هم‌چیدن پوچ‌ها که مانع نفوذ بخار و خشک‌شدن می‌شود، و پذیرش بسته خیس (Wet Pack) که سد میکروبی کاغذ را مختل می‌کند',
      'قراردادن سمت کاغذ رو به بالا و سمت پلاستیک رو به پایین',
      'گذاشتن فورسپس مفصل‌دار در حالت قفل باز داخل پوچ',
      'استفاده از دستکش ضخیم نظافتی برای جابه‌جایی ابزار کثیف',
    ],
    correctAnswer:
      'خشک‌نکردن ابزار پیش از بسته‌بندی، روی‌هم‌چیدن پوچ‌ها که مانع نفوذ بخار و خشک‌شدن می‌شود، و پذیرش بسته خیس (Wet Pack) که سد میکروبی کاغذ را مختل می‌کند',
    correctOptionIndex: 0,
    explanationFa:
      'رطوبت داخل کاغذ پوچ امکان عبور میکروب‌ها از منافذ مرطوب را فراهم می‌کند (Wicking Effect) و ابزار بسته خیس غیرقابل نگهداری و نیازمند بسته‌بندی و اتوکلاو مجدد است.',
    relatedTaskId: 'ic-spaudling-sterilization',
    relatedImageId: 'img-ic-sterilization-load',
    referenceIds: ['ref-cdc-dental-2016'],
  },
  {
    id: 'q-ic-06',
    categoryId: 'cat-infection-control',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'ایمن‌ترین روش تمیزکردن ابزارهای دستی نوک‌تیز و فرزهای کارکرده قبل از بسته‌بندی و اتوکلاو چیست؟',
    options: [
      'حمل در جعبه دربسته مقاوم به سوراخ‌شدن به بخش استریل و شستشو با حمام اولتراسونیک (با درپوش بسته) یا شوینده خودکار در حالی که اپراتور دستکش ضخیم نظافتی (Utility Gloves)، گان، ماسک و عینک بر تن دارد',
      'برس‌کشیدن سریع با دست برهنه زیر شیر آب پرفشار',
      'فقط دستمال‌کشیدن با دستکش نازک لاتکس معاینه',
      'قراردادن مستقیم ابزار کثیف با دبری خشک داخل اتوکلاو بدون پیش‌شستشو',
    ],
    correctAnswer:
      'حمل در جعبه دربسته مقاوم به سوراخ‌شدن به بخش استریل و شستشو با حمام اولتراسونیک (با درپوش بسته) یا شوینده خودکار در حالی که اپراتور دستکش ضخیم نظافتی (Utility Gloves)، گان، ماسک و عینک بر تن دارد',
    correctOptionIndex: 0,
    explanationFa:
      'پاکسازی مکانیکی (اولتراسونیک در کاست) خطر بریدگی دست و پاشش آئروسل را در مقایسه با شستشوی دستی برس‌دار به حداقل می‌رساند و دستکش نظافتی ضخیم محافظ ایمنی پرسنل است.',
    relatedTaskId: 'ic-instrument-transport-cleaning',
    relatedImageId: 'img-p4-ic-central-sterilization-room',
    referenceIds: ['ref-cdc-dental-2016', 'ref-cdc-2003-guidelines'],
  },
  {
    id: 'q-ic-07',
    categoryId: 'cat-infection-control',
    questionType: 'scenario',
    difficulty: 'intermediate',
    promptFa: 'در انتهای جلسه آزمایشگاهی، متوجه می‌شوید روی پایه یونیت مقداری گرد گچ و ذرات خمیر کامپوزیت ریخته است و قصد دارید با دستمال ضدعفونی سطحی (Surface Disinfectant Wipe) آن را پاک کنید. ترتیب استاندارد دو مرحله‌ای CDC چیست؟',
    options: [
      'ابتدا با یک دستمال آغشته به شوینده/ضدعفونی سطوح، تمام ذرات مرئی را به‌طور فیزیکی پاک کنید (Clean) و سپس با یک دستمال تازه سطح را مرطوب کرده و به اندازه زمان تماس روی برچسب (Contact Time) صبر کنید تا اثر میکروب‌کشی کامل شود (Disinfect)',
      'اسپری مختصر و خشک‌کردن فوری با حوله کاغذی در کمتر از ۵ ثانیه',
      'تنها اسپری‌کردن روی ذرات گچ بدون پاک‌کردن آن‌ها',
      'استفاده از کاور محافظ روی آلودگی قدیمی به جای تمیزکردن',
    ],
    correctAnswer:
      'ابتدا با یک دستمال آغشته به شوینده/ضدعفونی سطوح، تمام ذرات مرئی را به‌طور فیزیکی پاک کنید (Clean) و سپس با یک دستمال تازه سطح را مرطوب کرده و به اندازه زمان تماس روی برچسب (Contact Time) صبر کنید تا اثر میکروب‌کشی کامل شود (Disinfect)',
    correctOptionIndex: 0,
    explanationFa:
      'مواد آلی و دبری‌های فیزیکی ماده فعال ضدعفونی را غیرفعال می‌کنند؛ بنابراین گام اول پاکسازی (Clean) و گام دوم خیس‌ماندن با دستمال جدید برای مدت Contact Time سازنده (Wipe-Discard-Wipe) است.',
    relatedTaskId: 'ic-disinfectant-contact-time',
    referenceIds: ['ref-cdc-dental-2016'],
  },
  {
    id: 'q-ic-08',
    categoryId: 'cat-infection-control',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'کدام اقدام هنگام پرشدن سطل اجسام تیز و برنده (Safety Box / Sharps Container) الزامی است؟',
    options: [
      'در حد حداکثر سه‌چهارم (خط Fill Line) قفل‌شدن کامل درب و انتقال طبق پروتکل بدون فشاردادن یا تخلیه محتویات به ظرف دیگر',
      'فشردن اقلام داخل جعبه با دست برای جاشده بیشتر',
      'جداکردن فرزهای شکسته از Safety Box و استفاده مجدد از جعبه',
      'انداختن تیغ بیستوری و فایل اندو داخل کیسه زباله عادی کنار دستمال کاغذی',
    ],
    correctAnswer:
      'در حد حداکثر سه‌چهارم (خط Fill Line) قفل‌شدن کامل درب و انتقال طبق پروتکل بدون فشاردادن یا تخلیه محتویات به ظرف دیگر',
    correctOptionIndex: 0,
    explanationFa:
      'پرکردن بیش از سه‌چهارم جعبه تیز و برنده، ریسک بیرون‌زدن سرسوزن یا تیغ و آسیب به نفر بعدی هنگام بستن درب را به‌شدت افزایش می‌دهد.',
    relatedTaskId: 'ic-sharps-waste-management',
    referenceIds: ['ref-cdc-dental-2016'],
  },
  {
    id: 'q-ic-09',
    categoryId: 'cat-infection-control',
    questionType: 'short-answer',
    difficulty: 'introductory',
    promptFa: 'چرا در پایان کار در آزمایشگاه فانتوم حتی هنگام تراش دندان‌های رزینی و ملامین نیز پوشیدن عینک حفاظتی با محافظ جانبی (Side Shields) و ماسک الزامی است؟',
    correctAnswer:
      'زیرا تراش دندان‌های رزینی با سرعت بالای توربین ذرات ریز میکروسکوپی رزین و پاشش آب حاوی آئروسل تولید می‌کند که بدون محافظ چشمی جانبی و ماسک، وارد ملتحمه چشم و مجاری تنفسی می‌شوند.',
    explanationFa:
      'علاوه بر پیشگیری از آسیب فیزیکی چشم بر اثر پرتاب تکه‌های رزین یا شکستن فرز، این عادت ایمنی در فانتوم پایه رعایت استانداردهای کلینیکی در آینده است.',
    relatedTaskId: 'ic-aerosol-splatter-containment',
    referenceIds: ['ref-cdc-dental-2016'],
  },
  {
    id: 'q-ic-10',
    categoryId: 'cat-infection-control',
    questionType: 'comparison',
    difficulty: 'intermediate',
    promptFa: 'تفاوت جریان انتقال «یک‌طرفه» در مرکز استریلیزاسیون (CSR) با چیدمان پراکنده چیست و مناطق اصلی آن به ترتیب کدامند؟',
    options: [
      'دریافت و پیش‌شستشوی آلوده -> بسته‌بندی و پلمپ تمیز -> چرخه اتوکلاو استریل -> انبار خشک و تمیز؛ ابزار تمیز هرگز از مسیر ابزار آلوده عبور نمی‌کند',
      'انبار تمیز کنار سینک شستشوی آلوده بدون جداکننده فضایی',
      'بسته‌بندی قبل از شستشو و سپس انبار در کنار سطل پسماند',
      'بازگرداندن بسته‌های کارشده به همان سینی استریل اولیه',
    ],
    correctAnswer:
      'دریافت و پیش‌شستشوی آلوده -> بسته‌بندی و پلمپ تمیز -> چرخه اتوکلاو استریل -> انبار خشک و تمیز؛ ابزار تمیز هرگز از مسیر ابزار آلوده عبور نمی‌کند',
    correctOptionIndex: 0,
    explanationFa:
      'طراحی خط یک‌طرفه (آلوده به تمیز) مانع آلودگی متقاطع پاشش سینک پیش‌شستشو با بسته‌های آماده یا استریل‌شده می‌شود.',
    relatedTaskId: 'ic-instrument-transport-cleaning',
    relatedImageId: 'img-p4-ic-central-sterilization-room',
    referenceIds: ['ref-cdc-dental-2016', 'ref-cdc-2003-guidelines'],
  },
  {
    id: 'q-ic-11',
    categoryId: 'cat-infection-control',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'در کنترل پاشش و آئروسل هنگام تمرین تراش با توربین روی فانتوم، استفاده هم‌زمان از کدام دو ابزار می‌تواند حجم پاشش و ذرات معلق خروجی از حفره دهان مدل را به بیشترین میزان کاهش دهد؟',
    options: [
      'ساکشن قوی پرحجم (HVE) در نزدیک‌ترین فاصله به پاشش توربین همراه با رابردم یا ایزولاسیون مناسب',
      'فقط مکنده بزاق باریک (Saliva Ejector) در سمت مخالف دهان بدون نزدیک‌کردن به دندان هدف',
      'قطع کامل جریان آب خنک‌کننده توربین روی دندان رزینی',
      'کارکردن با دهان باز فانتوم بدون هیچ مکش',
    ],
    correctAnswer: 'ساکشن قوی پرحجم (HVE) در نزدیک‌ترین فاصله به پاشش توربین همراه با رابردم یا ایزولاسیون مناسب',
    correctOptionIndex: 0,
    explanationFa:
      'لوله پهن HVE (با قطر حدود ۸ م‌م) حجم هوای بسیار بیشتری نسبت به Saliva Ejector می‌مکد و برای مهار اسپری توربین و گرد تراش الزامی است.',
    relatedTaskId: 'ic-aerosol-splatter-containment',
    relatedImageId: 'img-p4-erg-hve-suction-ergonomics',
    referenceIds: ['ref-cdc-dental-2016', 'ref-modern-dental-14e'],
  },

  // =========================================================================
  // 14. ERGONOMICS & SETUP (11 questions)
  // =========================================================================
  {
    id: 'q-erg-01',
    categoryId: 'cat-ergonomics-setup',
    questionType: 'image-identification',
    difficulty: 'introductory',
    promptFa: 'در نمودار ساعت‌های کاری دندانپزشکی برای اپراتور راست‌دست، محدوده موقعیت استاندارد «منطقه اپراتور» (Operator Zone) و «منطقه انتقال ابزار» (Transfer Zone) به‌ترتیب کدام ساعات هستند؟',
    options: [
      'منطقه اپراتور: ساعت ۷ تا ۱۲؛ منطقه انتقال ابزار: ساعت ۴ تا ۷ (بالای قفسه سینه مدل، دور از صورت)',
      'منطقه اپراتور: ساعت ۲ تا ۵؛ منطقه انتقال: بالای پیشانی بیمار',
      'منطقه اپراتور فقط ساعت ۶ و انتقال فقط ساعت ۱۲ بالای سر',
      'منطقه اپراتور ساعت ۱ تا ۴ و دستیار ساعت ۷ تا ۹',
    ],
    correctAnswer: 'منطقه اپراتور: ساعت ۷ تا ۱۲؛ منطقه انتقال ابزار: ساعت ۴ تا ۷ (بالای قفسه سینه مدل، دور از صورت)',
    correctOptionIndex: 0,
    explanationFa:
      'برای اپراتور راست‌دست، ساعت‌های ۷ تا ۱۲ منطقه اپراتور، ۱۲ تا ۲ منطقه استاتیک، ۲ تا ۴ منطقه دستیار و ۴ تا ۷ منطقه ایمن انتقال ابزار در بالای سینه است.',
    relatedTaskId: 'erg-posture-clock-zones',
    relatedImageId: 'img-erg-clock-zones-svg',
    referenceIds: ['ref-modern-dental-14e', 'ref-pmc-talpos-2022'],
  },
  {
    id: 'q-erg-02',
    categoryId: 'cat-ergonomics-setup',
    questionType: 'image-identification',
    difficulty: 'introductory',
    promptFa: 'بر اساس نمودار زوایای کمی وضعیت نشستن خنثی (Neutral Ergonomic Posture)، حداکثر خمیدگی مجاز گردن، زاویه ران به تنه و فاصله کار چشم تا دهان فانتوم چه اعدادی هستند؟',
    options: [
      'خمیدگی گردن کمتر از ۲۰ درجه، زاویه بین تنه و ران ۱۰۵ تا ۱۱۰ درجه (صندلی زین‌اسبی یا نشیمن کمی شیب‌دار رو به جلو)، بازو نزدیک تنه و فاصله کار حدود ۳۵ تا ۴۰ سانتی‌متر',
      'خمیدگی گردن ۶۰ درجه و فاصله چشم ۱۰ سانتی‌متری از دندان مدل',
      'زاویه ران ۸۰ درجه و بالا نگه‌داشتن آرنج‌ها تا سطح شانه',
      'چرخاندن دائمی کمر به یک طرف روی صندلی بدون پشتی',
    ],
    correctAnswer:
      'خمیدگی گردن کمتر از ۲۰ درجه، زاویه بین تنه و ران ۱۰۵ تا ۱۱۰ درجه (صندلی زین‌اسبی یا نشیمن کمی شیب‌دار رو به جلو)، بازو نزدیک تنه و فاصله کار حدود ۳۵ تا ۴۰ سانتی‌متر',
    correctOptionIndex: 0,
    explanationFa:
      'شیب ملایم رو به پایین صندلی (زاویه باز ۱۰۵–۱۱۰ درجه بین لگن و ران) قوس طبیعی کمر را حفظ می‌کند و سر فانتوم باید در ارتفاع آرنج اپراتور تنظیم شود تا گردن خم نشود.',
    relatedTaskId: 'erg-magnification-lighting-setup',
    relatedImageId: 'img-p4-erg-posture-neutral-angles',
    referenceIds: ['ref-modern-dental-14e', 'ref-pmc-khan-2013'],
  },
  {
    id: 'q-erg-03',
    categoryId: 'cat-ergonomics-setup',
    questionType: 'image-identification',
    difficulty: 'introductory',
    promptFa: 'در نمودار گرفتن ابزار به روش «قلم‌مانند اصلاح‌شده» (Modified Pen Grasp)، موقعیت دقیق انگشت میانی و انگشت حلقه کدام است؟',
    options: [
      'پد انگشت میانی روی گردن ابزار (Shank) برای احساس لمسی و هدایت، و نوک انگشت حلقه (انگشت چهارم) به‌عنوان تکیه‌گاه محکم (Fulcrum) روی سطح خشک دندان‌های مجاور',
      'هر پنج انگشت مشت‌شده دور انتهای دسته مثل گرفتن چکش',
      'انگشت حلقه معلق در هوا بدون تکیه و انگشت کوچک روی دسته توربین',
      'گرفتن سر ابزار با نوک ناخن شست و اشاره فقط',
    ],
    correctAnswer:
      'پد انگشت میانی روی گردن ابزار (Shank) برای احساس لمسی و هدایت، و نوک انگشت حلقه (انگشت چهارم) به‌عنوان تکیه‌گاه محکم (Fulcrum) روی سطح خشک دندان‌های مجاور',
    correctOptionIndex: 0,
    explanationFa:
      'در Modified Pen Grasp مثلث پایداری بین شست و اشاره در مقابل پد میانی شکل می‌گیرد و تکیه‌گاه داخل‌دهانی انگشت حلقه در نزدیکی دندان هدف حداکثر کنترل و ایمنی را فراهم می‌کند.',
    relatedTaskId: 'erg-finger-rest-grasps',
    relatedImageId: 'img-p4-erg-finger-rests-grasps',
    referenceIds: ['ref-modern-dental-14e', 'ref-carranza-13e'],
  },
  {
    id: 'q-erg-04',
    categoryId: 'cat-ergonomics-setup',
    questionType: 'multiple-choice',
    difficulty: 'introductory',
    promptFa: 'هنگام تراش یا جرم‌گیری فک بالای سر فانتوم با دید غیرمستقیم، فک بالای مدل نسبت به سطح افق زمین باید چه زاویه‌ای داشته باشد و دلیل آن چیست؟',
    options: [
      'صفحه اکلوزال ماگزیلا تقریباً عمود بر زمین (یا با شیب ۱۰–۱۵ درجه رو به عقب) و سر فانتوم کمی رو به بالا؛ تا دسترسی مستقیم نور و دید غیرمستقیم آینه بدون خم‌شدن گردن اپراتور فراهم شود',
      'صفحه اکلوزال ماگزیلا کاملاً موازی زمین و سر فانتوم چسبیده به سینه',
      'چرخاندن سر فانتوم ۹۰ درجه رو به زمین',
      'پایین‌انداختن کامل سر فانتوم تا ارتفاع زانوی اپراتور',
    ],
    correctAnswer:
      'صفحه اکلوزال ماگزیلا تقریباً عمود بر زمین (یا با شیب ۱۰–۱۵ درجه رو به عقب) و سر فانتوم کمی رو به بالا؛ تا دسترسی مستقیم نور و دید غیرمستقیم آینه بدون خم‌شدن گردن اپراتور فراهم شود',
    correctOptionIndex: 0,
    explanationFa:
      'قانون تنظیم فانتوم: «فانتوم را به سمت خود تنظیم کنید، نه خودتان را روی فانتوم خم کنید» — برای ماگزیلا پوزیشن خوابیده با صفحه اکلوزال عمود و برای مندیبل زاویه حدود ۲۰ درجه بالاتر از افق مناسب است.',
    relatedTaskId: 'erg-phantom-head-adjustment',
    relatedImageId: 'img-p4-erg-phantom-head-side-profile',
    referenceIds: ['ref-modern-dental-14e'],
  },
  {
    id: 'q-erg-05',
    categoryId: 'cat-ergonomics-setup',
    questionType: 'image-identification',
    difficulty: 'intermediate',
    promptFa: 'در نمودار کار تیمی چهار‌دستی و استقرار HVE، لبه اریب تیپ ساکشن قوی چگونه باید در کنار دندان هدف قرار گیرد و در انتقال تک‌دستی ابزار چه اصولی رعایت می‌شود؟',
    options: [
      'لبه اریب HVE موازی سطح باکال یا لینگوال دندان هدف در سمت مقابل اپراتور (بدون مسدودکردن دید یا پاشش توربین) و انتقال ابزار با دست چپ دستیار به صورت موازی در منطقه انتقال سینه',
      'عبوردادن ابزارهای تیز دقیقاً از بالای پیشانی و چشم‌های سر فانتوم',
      'گرفتن نوک تیغ ابزار هنگام تحویل به دست اپراتور',
      'قراردادن HVE زیر آینه دهانی به‌طوری که پاشش مستقیم روی آینه جمع شود',
    ],
    correctAnswer:
      'لبه اریب HVE موازی سطح باکال یا لینگوال دندان هدف در سمت مقابل اپراتور (بدون مسدودکردن دید یا پاشش توربین) و انتقال ابزار با دست چپ دستیار به صورت موازی در منطقه انتقال سینه',
    correctOptionIndex: 0,
    explanationFa:
      'هم‌زمان که اپراتور بدون بلندکردن چشم از میدان کار دست خود را آماده نگه می‌دارد، دستیار ابزار کارکرده را با انگشتان کوچک و حلقه گرفته و ابزار جدید را در همان وضعیت قلمی به کف/انگشتان اپراتور تحویل می‌دهد.',
    relatedTaskId: 'erg-four-handed-transfer',
    relatedImageId: 'img-p4-erg-hve-suction-ergonomics',
    referenceIds: ['ref-modern-dental-14e'],
  },
  {
    id: 'q-erg-06',
    categoryId: 'cat-ergonomics-setup',
    questionType: 'error-recognition',
    difficulty: 'introductory',
    promptFa: 'دانشجو هنگام کار با آینه دهانی روی سطح پالاتال مولر بالای تایپودونت، از پاشش شدید آب توربین بر روی سطح آینه و تارشدن فوری تصویر گلایه دارد و مدام برای دید مستقیم سرش را روی میز خم می‌کند. اصلاح تکنیک صحیح چیست؟',
    options: [
      'فاصله‌دادن آینه کمی دورتر از خط مستقیم پاشش فرز (روی سطح جونده دندان مقابل یا پهلوی گونه مدل)، پوشاندن سطح آینه با لایه نازک آب صابون/جریان هوای پوآر و استفاده از آینه سطح اول (Front-Surface)',
      'چسباندن کامل شیشه آینه به دیواره دندان در حال تراش',
      'بستن کامل آب خنک‌کننده توربین',
      'بلندشدن از صندلی و خم‌کردن گردن با زاویه ۷۰ درجه برای دید مستقیم',
    ],
    correctAnswer:
      'فاصله‌دادن آینه کمی دورتر از خط مستقیم پاشش فرز (روی سطح جونده دندان مقابل یا پهلوی گونه مدل)، پوشاندن سطح آینه با لایه نازک آب صابون/جریان هوای پوآر و استفاده از آینه سطح اول (Front-Surface)',
    correctOptionIndex: 0,
    explanationFa:
      'استقرار آینه با فاصله مناسب در آکوستیک یا سطح جونده فک مقابل همراه با هماهنگی جریان ساکشن، هم مانع خیس‌شدن آینه می‌شود و هم وضعیت خنثی ستون فقرات را حفظ می‌کند.',
    relatedTaskId: 'erg-indirect-vision-transfer',
    relatedImageId: 'img-inst-dental-mirror',
    referenceIds: ['ref-modern-dental-14e'],
  },
  {
    id: 'q-erg-07',
    categoryId: 'cat-ergonomics-setup',
    questionType: 'multiple-choice',
    difficulty: 'intermediate',
    promptFa: 'در تنظیم چراغ یونیت برای کار روی فک بالا (با دید غیرمستقیم آینه) در مقایسه با فک پایین (دید مستقیم)، چرا زاویه تابش نور باید موازی‌تر با خط دید اپراتور باشد؟',
    options: [
      'زیرا وقتی نور بیش از ۵ تا ۱۵ درجه با محور دید اختلاف داشته باشد، دست اپراتور یا دندان سایه می‌اندازد و در فک بالا نور باید با بازتاب از طریق آینه (یا چراغ هم‌محور لوپ) به عمق حفره برسد',
      'چراغ یونیت در فک بالا باید همیشه عمود بر سقف اتاق تنظیم شود',
      'برای تابش مستقیم نور به چشم اپراتور جهت بررسی آینه',
      'در فک پایین نور باید کاملاً از زیر چانه مدل بتابد',
    ],
    correctAnswer:
      'زیرا وقتی نور بیش از ۵ تا ۱۵ درجه با محور دید اختلاف داشته باشد، دست اپراتور یا دندان سایه می‌اندازد و در فک بالا نور باید با بازتاب از طریق آینه (یا چراغ هم‌محور لوپ) به عمق حفره برسد',
    correctOptionIndex: 0,
    explanationFa:
      'تنظیم چراغ در فواصل کوتاه عمود بر خط دید بدون ایجاد خیرگی روی عینک ایمنی و استفاده از بازتاب آینه، شفاف‌ترین میدان کار بدون سایه را ایجاد می‌کند.',
    relatedTaskId: 'erg-magnification-lighting-setup',
    referenceIds: ['ref-modern-dental-14e'],
  },
  {
    id: 'q-erg-08',
    categoryId: 'cat-ergonomics-setup',
    questionType: 'scenario',
    difficulty: 'introductory',
    promptFa: 'پیش از شروع یک جلسه ۳ ساعته تراش در آزمایشگاه، ارتفاع صندلی اپراتور را طوری تنظیم می‌کنید که کف هر دو پا روی زمین صاف باشد، اما می‌بینید برای نزدیک‌شدن دست‌ها به دهان فانتوم مجبورید شانه‌های خود را بالا بدهید (Shrug). اشکال از تنظیم کدام ارتفاع است؟',
    options: [
      'ارتفاع صندلی اپراتور خیلی پایین و/یا ارتفاع سر فانتوم خیلی بالا تنظیم شده است؛ سر فانتوم باید پایین آورده شود و صندلی تا هم‌سطحی دهان فانتوم با آرنج‌ها بالا برده شود',
      'نیاز به گذاشتن چهارپایه زیر پا و بلندکردن بیشتر فانتوم است',
      'باید به جلو لبه صندلی بنشینید و کمر را خم کنید',
      'تکیه‌گاه صندلی را باید قفل کنید و شانه‌ها را بالاتر ببرید',
    ],
    correctAnswer:
      'ارتفاع صندلی اپراتور خیلی پایین و/یا ارتفاع سر فانتوم خیلی بالا تنظیم شده است؛ سر فانتوم باید پایین آورده شود و صندلی تا هم‌سطحی دهان فانتوم با آرنج‌ها بالا برده شود',
    correctOptionIndex: 0,
    explanationFa:
      'قاعده طلایی ارتفاع ایستگاه کار: بازوها باید ریلکس و نزدیک به پهلو، ساعدها موازی زمین یا کمی رو به بالا، و میدان کار دقیقاً در ارتفاع سطح آرنج اپراتور قرار داشته باشد.',
    relatedTaskId: 'erg-operator-stool-calibration',
    relatedImageId: 'img-erg-phantom-head',
    referenceIds: ['ref-modern-dental-14e', 'ref-pmc-khan-2013'],
  },
  {
    id: 'q-erg-09',
    categoryId: 'cat-ergonomics-setup',
    questionType: 'comparison',
    difficulty: 'intermediate',
    promptFa: 'تفاوت «گرفتن ابزار به روش کف‌دستی-شستی» (Palm-Thumb Grasp) با «گرفتن قلمی اصلاح‌شده» (Modified Pen Grasp) در آزمایشگاه چیست؟',
    options: [
      'Modified Pen Grasp برای کارهای دقیق تراش، سوندگذاری و جرم‌گیری با حداکثر حس لمسی است؛ Palm-Thumb Grasp زمانی به کار می‌رود که ابزار در کف دست محکم مهار شود و شست تکیه‌گاه باشد (مانند گیره چاقوی لابراتواری در برش یا الواتور مستقیم با محافظت)',
      'Palm-Thumb Grasp برای کار با فرزهای ظریف داخل اتاقک پالپ استفاده می‌شود',
      'Modified Pen Grasp تنها مخصوص کشیدن دندان‌های مولر با فورسپس است',
      'هر دو روش دقیقاً شکل قرارگیری انگشت یکسانی دارند',
    ],
    correctAnswer:
      'Modified Pen Grasp برای کارهای دقیق تراش، سوندگذاری و جرم‌گیری با حداکثر حس لمسی است؛ Palm-Thumb Grasp زمانی به کار می‌رود که ابزار در کف دست محکم مهار شود و شست تکیه‌گاه باشد (مانند گیره چاقوی لابراتواری در برش یا الواتور مستقیم با محافظت)',
    correctOptionIndex: 0,
    explanationFa:
      'انتخاب گریپ مناسب متناسب با نیاز به ظرافت (قلمی اصلاح‌شده) در برابر ثبات و قدرت کوتاه‌برد (کف‌دستی-شستی با تکیه‌گاه شست) ایمنی دست و کیفیت برش را افزایش می‌دهد.',
    relatedTaskId: 'erg-finger-rest-grasps',
    relatedImageId: 'img-p4-erg-finger-rests-grasps',
    referenceIds: ['ref-modern-dental-14e', 'ref-sturdevant-7e'],
  },
  {
    id: 'q-erg-10',
    categoryId: 'cat-ergonomics-setup',
    questionType: 'short-answer',
    difficulty: 'introductory',
    promptFa: 'چرا انجام استراحت‌های کوتاه کششی (Chairside Microbreaks) هر ۳۰ تا ۴۵ دقیقه به مدت ۳۰ ثانیه در طول تمرین‌های طولانی فانتوم توصیه می‌شود؟',
    correctAnswer:
      'برای کاهش انقباض ایستا (Static Muscle Loading) در عضلات گردن، شانه (ذوزنقه‌ای) و کمر، بهبود گردش خون موضعی عضلات ساعد و مچ و پیشگیری از اختلالات اسکلتی-عضلانی (MSDs) شغلی.',
    explanationFa:
      'حرکات کششی مخالف پوزیشن کار (کشش ملایم قفسه سینه به عقب، چرخش آرام مچ و نگاه به دوردست برای استراحت چشم) مانع خستگی زودرس و افت دقت در تمرین‌های طولانی می‌شود.',
    relatedTaskId: 'erg-microbreaks-stretching-lab',
    relatedImageId: 'img-p4-erg-posture-neutral-angles',
    referenceIds: ['ref-pmc-khan-2013', 'ref-pmc-talpos-2022'],
  },
  {
    id: 'q-erg-11',
    categoryId: 'cat-ergonomics-setup',
    questionType: 'matching',
    difficulty: 'intermediate',
    promptFa: 'کدام تطابق بین عارضه اسکلتی-عضلانی رایج در دانشجویان دندانپزشکی و علت ارگونومیک آن در آزمایشگاه صحیح است؟\n۱) سندرم تونل کارپال (مچ)  ۲) درد گردن و شانه  ۳) کمردرد تحتانی',
    options: [
      '۱- خم‌کردن مکرر مچ و چنگ‌زدن محکم به دسته باریک ابزار، ۲- خم‌شدن سر >۲۰ درجه و بالابردن شانه‌ها به دلیل صندلی یا چراغ نامناسب، ۳- نشستن با زاویه بسته <۹۰ درجه ران و از دست‌رفتن قوس کمر',
      '۱- نشستن صاف با تکیه‌گاه کمری، ۲- تنظیم لوپ با زاویه مناسب، ۳- استراحت کششی ۳۰ ثانیه‌ای',
      '۱- تنظیم سر فانتوم در ارتفاع آرنج، ۲- استفاده از ساکشن چهار‌دستی، ۳- گرفتن قلمی سبک',
      '۱- فاصله کار ۳۸ سانتی‌متر، ۲- نور هم‌محور، ۳- چرخش زانو رو به پایین',
    ],
    correctAnswer:
      '۱- خم‌کردن مکرر مچ و چنگ‌زدن محکم به دسته باریک ابزار، ۲- خم‌شدن سر >۲۰ درجه و بالابردن شانه‌ها به دلیل صندلی یا چراغ نامناسب، ۳- نشستن با زاویه بسته <۹۰ درجه ران و از دست‌رفتن قوس کمر',
    correctOptionIndex: 0,
    explanationFa:
      'اصلاح عادت‌های غلط پیش از عادت‌شدن در سال‌های پره‌کلینیک، مؤثرترین راه پیشگیری از دردهای مزمن گردن، مچ و کمر در دوران حرفه‌ای است.',
    relatedTaskId: 'erg-microbreaks-stretching-lab',
    relatedImageId: 'img-erg-four-handed-posture',
    referenceIds: ['ref-pmc-khan-2013', 'ref-pmc-talpos-2022'],
  },
];
