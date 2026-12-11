import type { AtlasItem } from '@/src/types/content';

/**
 * Interactive Dental Atlas dataset (79 items across 15 clinical & preclinical domains).
 * Hotspot coordinates are verified exclusively against the 69 PhantomYar vector SVGs;
 * photographic & radiographic items set supportsHotspots: false and use structuredCallouts.
 */
export const ATLAS_ITEMS: AtlasItem[] = [
  {
    "id": "atlas-anat-cross",
    "slug": "anat-cross",
    "domainId": "dental-anatomy",
    "domainTitleFa": "آناتومی و مورفولوژی دندان",
    "domainTitleEn": "Dental Anatomy & Landmarks",
    "titleFa": "ساختار لایه‌ای دندان و پریودنشیوم در برش طولی",
    "titleEn": "Tooth Cross-Section & Supporting Structures",
    "descriptionFa": "برش طولی دندان شامل مینا، عاج، اتاقک پالپ، کانال ریشه، سمانتوم، رباط پریودنتال و استخوان آلوئول",
    "imageId": "img-p5-svg-anat-cross",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-anat-cross-hs-enamel",
        "labelFa": "مینای دندان",
        "labelEn": "Enamel",
        "xPercent": 48,
        "yPercent": 22,
        "descriptionFa": "سخت‌ترین بافت بدن با ~۹۶٪ مواد معدنی هیدروکسی‌آپاتیت که تاج آناتومیک را می‌پوشاند."
      },
      {
        "id": "img-p5-svg-anat-cross-hs-dentin",
        "labelFa": "عاج",
        "labelEn": "Dentin",
        "xPercent": 41,
        "yPercent": 34,
        "descriptionFa": "بافت توبولار زنده زیر مینا و سمانتوم با ~۷۰٪ مواد معدنی."
      },
      {
        "id": "img-p5-svg-anat-cross-hs-pulp",
        "labelFa": "اتاقک پالپ",
        "labelEn": "Pulp Chamber",
        "xPercent": 50,
        "yPercent": 37,
        "descriptionFa": "حفره مرکزی حاوی بافت همبند، عروق خونی و الیاف عصبی."
      },
      {
        "id": "img-p5-svg-anat-cross-hs-cej",
        "labelFa": "اتصال سمانتوم-مینا",
        "labelEn": "CEJ",
        "xPercent": 35,
        "yPercent": 48,
        "descriptionFa": "مرز سرویکال بین مینای تاج و سمانتوم ریشه؛ شاخص کلیدی اندازه‌گیری تحلیل لثه."
      },
      {
        "id": "img-p5-svg-anat-cross-hs-cementum",
        "labelFa": "سمانتوم",
        "labelEn": "Cementum",
        "xPercent": 38,
        "yPercent": 60,
        "descriptionFa": "بافت معدنی پوشاننده سطح ریشه و محل اتصال الیاف شارپی رباط پریودنتال."
      },
      {
        "id": "img-p5-svg-anat-cross-hs-pdl",
        "labelFa": "رباط پریودنتال",
        "labelEn": "PDL Space",
        "xPercent": 30,
        "yPercent": 63,
        "descriptionFa": "فضای لیگامان ضربه‌گیر بین سمانتوم و لامینادورای استخوان آلوئول."
      },
      {
        "id": "img-p5-svg-anat-cross-hs-bone",
        "labelFa": "استخوان آلوئول",
        "labelEn": "Alveolar Bone",
        "xPercent": 24,
        "yPercent": 68,
        "descriptionFa": "استخوان نگهدارنده حفره دندان (سوکت)."
      },
      {
        "id": "img-p5-svg-anat-cross-hs-apex",
        "labelFa": "فورامن آپیکال",
        "labelEn": "Apical Foramen",
        "xPercent": 50,
        "yPercent": 74,
        "descriptionFa": "منفذ انتهایی ریشه برای ورود و خروج عروق و اعصاب پالپ."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "مینای دندان",
        "labelEn": "Enamel",
        "noteFa": "سخت‌ترین بافت بدن با ~۹۶٪ مواد معدنی هیدروکسی‌آپاتیت که تاج آناتومیک را می‌پوشاند."
      },
      {
        "labelFa": "عاج",
        "labelEn": "Dentin",
        "noteFa": "بافت توبولار زنده زیر مینا و سمانتوم با ~۷۰٪ مواد معدنی."
      },
      {
        "labelFa": "اتاقک پالپ",
        "labelEn": "Pulp Chamber",
        "noteFa": "حفره مرکزی حاوی بافت همبند، عروق خونی و الیاف عصبی."
      },
      {
        "labelFa": "اتصال سمانتوم-مینا",
        "labelEn": "CEJ",
        "noteFa": "مرز سرویکال بین مینای تاج و سمانتوم ریشه؛ شاخص کلیدی اندازه‌گیری تحلیل لثه."
      },
      {
        "labelFa": "سمانتوم",
        "labelEn": "Cementum",
        "noteFa": "بافت معدنی پوشاننده سطح ریشه و محل اتصال الیاف شارپی رباط پریودنتال."
      },
      {
        "labelFa": "رباط پریودنتال",
        "labelEn": "PDL Space",
        "noteFa": "فضای لیگامان ضربه‌گیر بین سمانتوم و لامینادورای استخوان آلوئول."
      },
      {
        "labelFa": "استخوان آلوئول",
        "labelEn": "Alveolar Bone",
        "noteFa": "استخوان نگهدارنده حفره دندان (سوکت)."
      },
      {
        "labelFa": "فورامن آپیکال",
        "labelEn": "Apical Foramen",
        "noteFa": "منفذ انتهایی ریشه برای ورود و خروج عروق و اعصاب پالپ."
      }
    ],
    "relatedCategoryIds": [
      "cat-dental-anatomy"
    ],
    "relatedTaskIds": [
      "anat-pulp-chamber-root-anatomy"
    ],
    "relatedGlossaryIds": [
      "gls-anat-01",
      "gls-anat-02",
      "gls-anat-03"
    ],
    "relatedQuestionIds": [
      "q-anat-02",
      "q-anat-09"
    ],
    "referenceIds": [
      "ref-wheelers-11e",
      "ref-ada-tooth-numbering"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-anat-numbering",
    "slug": "anat-numbering",
    "domainId": "dental-anatomy",
    "domainTitleFa": "آناتومی و مورفولوژی دندان",
    "domainTitleEn": "Dental Anatomy & Landmarks",
    "titleFa": "نقشه تطبیقی کوادرانت‌های FDI، Universal و Palmer",
    "titleEn": "Cross-System Dental Quadrants (FDI / Universal / Palmer)",
    "descriptionFa": "تطبیق چهار کوادرانت دائمی (۱ تا ۴ در FDI و ۱ تا ۳۲ در Universal) از نمای روبه‌روی بیمار",
    "imageId": "img-p5-svg-anat-numbering",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-anat-numbering-hs-q1",
        "labelFa": "فک بالا راست (کوادرانت ۱)",
        "labelEn": "Maxillary Right Q1 (18–11 | #1–#8)",
        "xPercent": 28,
        "yPercent": 28,
        "descriptionFa": "شامل دندان‌های ۱۸ تا ۱۱ در سیستم FDI و ۱ تا ۸ در سیستم Universal (از ثنایای سانترال تا مولر سوم)."
      },
      {
        "id": "img-p5-svg-anat-numbering-hs-q2",
        "labelFa": "فک بالا چپ (کوادرانت ۲)",
        "labelEn": "Maxillary Left Q2 (21–28 | #9–#16)",
        "xPercent": 72,
        "yPercent": 28,
        "descriptionFa": "شامل دندان‌های ۲۱ تا ۲۸ در سیستم FDI و ۹ تا ۱۶ در Universal."
      },
      {
        "id": "img-p5-svg-anat-numbering-hs-q3",
        "labelFa": "فک پایین چپ (کوادرانت ۳)",
        "labelEn": "Mandibular Left Q3 (31–38 | #17–#24)",
        "xPercent": 72,
        "yPercent": 60,
        "descriptionFa": "شامل دندان‌های ۳۱ تا ۳۸ در FDI و ۱۷ تا ۲۴ در Universal."
      },
      {
        "id": "img-p5-svg-anat-numbering-hs-q4",
        "labelFa": "فک پایین راست (کوادرانت ۴)",
        "labelEn": "Mandibular Right Q4 (48–41 | #25–#32)",
        "xPercent": 28,
        "yPercent": 60,
        "descriptionFa": "شامل دندان‌های ۴۸ تا ۴۱ در FDI و ۲۵ تا ۳۲ در Universal."
      },
      {
        "id": "img-p5-svg-anat-numbering-hs-midline",
        "labelFa": "خط میانی صورت",
        "labelEn": "Dental Midline",
        "xPercent": 50,
        "yPercent": 44,
        "descriptionFa": "مرجع جداکننده کوادرانت راست و چپ که شماره‌گذاری FDI و پالمر از آن به سمت خلف شمارش می‌شوند."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "فک بالا راست (کوادرانت ۱)",
        "labelEn": "Maxillary Right Q1 (18–11 | #1–#8)",
        "noteFa": "شامل دندان‌های ۱۸ تا ۱۱ در سیستم FDI و ۱ تا ۸ در سیستم Universal (از ثنایای سانترال تا مولر سوم)."
      },
      {
        "labelFa": "فک بالا چپ (کوادرانت ۲)",
        "labelEn": "Maxillary Left Q2 (21–28 | #9–#16)",
        "noteFa": "شامل دندان‌های ۲۱ تا ۲۸ در سیستم FDI و ۹ تا ۱۶ در Universal."
      },
      {
        "labelFa": "فک پایین چپ (کوادرانت ۳)",
        "labelEn": "Mandibular Left Q3 (31–38 | #17–#24)",
        "noteFa": "شامل دندان‌های ۳۱ تا ۳۸ در FDI و ۱۷ تا ۲۴ در Universal."
      },
      {
        "labelFa": "فک پایین راست (کوادرانت ۴)",
        "labelEn": "Mandibular Right Q4 (48–41 | #25–#32)",
        "noteFa": "شامل دندان‌های ۴۸ تا ۴۱ در FDI و ۲۵ تا ۳۲ در Universal."
      },
      {
        "labelFa": "خط میانی صورت",
        "labelEn": "Dental Midline",
        "noteFa": "مرجع جداکننده کوادرانت راست و چپ که شماره‌گذاری FDI و پالمر از آن به سمت خلف شمارش می‌شوند."
      }
    ],
    "relatedCategoryIds": [
      "cat-dental-anatomy"
    ],
    "relatedTaskIds": [
      "anat-numbering-landmarks"
    ],
    "relatedGlossaryIds": [
      "gls-anat-01",
      "gls-anat-02",
      "gls-anat-03"
    ],
    "relatedQuestionIds": [
      "q-anat-01"
    ],
    "referenceIds": [
      "ref-wheelers-11e",
      "ref-ada-tooth-numbering"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-anat-max-molar",
    "slug": "anat-max-molar",
    "domainId": "dental-anatomy",
    "domainTitleFa": "آناتومی و مورفولوژی دندان",
    "domainTitleEn": "Dental Anatomy & Landmarks",
    "titleFa": "لندمارک‌های سطح اکلوزال مولر اول بالا (#16/#3)",
    "titleEn": "Maxillary First Molar Occlusal Landmarks",
    "descriptionFa": "نمای اکلوزال لوزی‌شکل مولر اول فک بالا شامل چهار کاسپ اصلی، برجستگی مایل و کاسپ کارابلی",
    "imageId": "img-p5-svg-anat-max-molar",
    "comparisonImageId": "img-p5-svg-anat-mand-molar",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-anat-max-molar-hs-mb",
        "labelFa": "کاسپ مزیوباکال",
        "labelEn": "Mesiobuccal Cusp",
        "xPercent": 36,
        "yPercent": 28,
        "descriptionFa": "کاسپ تیزتر و زاویه‌دارتر نسبت به دیستوباکال در سمت مزیوباکال."
      },
      {
        "id": "img-p5-svg-anat-max-molar-hs-db",
        "labelFa": "کاسپ دیستوباکال",
        "labelEn": "Distobuccal Cusp",
        "xPercent": 64,
        "yPercent": 30,
        "descriptionFa": "کاسپ باکال دیستالی که با برجستگی مایل به مزیوپالاتال متصل می‌شود."
      },
      {
        "id": "img-p5-svg-anat-max-molar-hs-mp",
        "labelFa": "کاسپ مزیوپالاتال",
        "labelEn": "Mesiopalatal Cusp",
        "xPercent": 38,
        "yPercent": 60,
        "descriptionFa": "بزرگ‌ترین کاسپ مولر اول بالا و کاسپ اصلی عملکردی (Supporting Cusp)."
      },
      {
        "id": "img-p5-svg-anat-max-molar-hs-oblique",
        "labelFa": "برجستگی مایل (Oblique Ridge)",
        "labelEn": "Oblique Ridge",
        "xPercent": 52,
        "yPercent": 46,
        "descriptionFa": "ساختار مشخصه مولرهای بالا که کاسپ مزیوپالاتال را به دیستوباکال پیوند می‌دهد."
      },
      {
        "id": "img-p5-svg-anat-max-molar-hs-dp",
        "labelFa": "کاسپ دیستوپالاتال",
        "labelEn": "Distopalatal Cusp",
        "xPercent": 65,
        "yPercent": 62,
        "descriptionFa": "کوچک‌ترین و گردترین کاسپ از چهار کاسپ اصلی."
      },
      {
        "id": "img-p5-svg-anat-max-molar-hs-carabelli",
        "labelFa": "تکمه کارابلی",
        "labelEn": "Cusp of Carabelli",
        "xPercent": 30,
        "yPercent": 68,
        "descriptionFa": "برجستگی یا شیار فرعی شایع در سطح پالاتال کاسپ مزیوپالاتال."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "کاسپ مزیوباکال",
        "labelEn": "Mesiobuccal Cusp",
        "noteFa": "کاسپ تیزتر و زاویه‌دارتر نسبت به دیستوباکال در سمت مزیوباکال."
      },
      {
        "labelFa": "کاسپ دیستوباکال",
        "labelEn": "Distobuccal Cusp",
        "noteFa": "کاسپ باکال دیستالی که با برجستگی مایل به مزیوپالاتال متصل می‌شود."
      },
      {
        "labelFa": "کاسپ مزیوپالاتال",
        "labelEn": "Mesiopalatal Cusp",
        "noteFa": "بزرگ‌ترین کاسپ مولر اول بالا و کاسپ اصلی عملکردی (Supporting Cusp)."
      },
      {
        "labelFa": "برجستگی مایل (Oblique Ridge)",
        "labelEn": "Oblique Ridge",
        "noteFa": "ساختار مشخصه مولرهای بالا که کاسپ مزیوپالاتال را به دیستوباکال پیوند می‌دهد."
      },
      {
        "labelFa": "کاسپ دیستوپالاتال",
        "labelEn": "Distopalatal Cusp",
        "noteFa": "کوچک‌ترین و گردترین کاسپ از چهار کاسپ اصلی."
      },
      {
        "labelFa": "تکمه کارابلی",
        "labelEn": "Cusp of Carabelli",
        "noteFa": "برجستگی یا شیار فرعی شایع در سطح پالاتال کاسپ مزیوپالاتال."
      }
    ],
    "relatedCategoryIds": [
      "cat-dental-anatomy"
    ],
    "relatedTaskIds": [
      "anat-molar-morphology-waxup"
    ],
    "relatedGlossaryIds": [
      "gls-anat-01",
      "gls-anat-02",
      "gls-anat-03"
    ],
    "relatedQuestionIds": [
      "q-anat-05"
    ],
    "referenceIds": [
      "ref-wheelers-11e",
      "ref-ada-tooth-numbering"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-anat-mand-molar",
    "slug": "anat-mand-molar",
    "domainId": "dental-anatomy",
    "domainTitleFa": "آناتومی و مورفولوژی دندان",
    "domainTitleEn": "Dental Anatomy & Landmarks",
    "titleFa": "الگوی پنج‌کاسپی و شیار Y شکل مولر اول پایین (#36/#19)",
    "titleEn": "Mandibular First Molar 5-Cusp Y-Groove Pattern",
    "descriptionFa": "نمای اکلوزال پنج‌ضلعی مولر اول مندیبل شامل سه کاسپ باکال، دو کاسپ لینگوال و شیار مرکزی زیگزاگی",
    "imageId": "img-p5-svg-anat-mand-molar",
    "comparisonImageId": "img-p5-svg-anat-max-molar",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-anat-mand-molar-hs-mb",
        "labelFa": "مزیوباکال",
        "labelEn": "MB Cusp",
        "xPercent": 32,
        "yPercent": 30,
        "descriptionFa": "عریض‌ترین کاسپ باکال و بزرگ‌ترین کاسپ مزیالی سمت گونه."
      },
      {
        "id": "img-p5-svg-anat-mand-molar-hs-db",
        "labelFa": "دیستوباکال",
        "labelEn": "DB Cusp",
        "xPercent": 52,
        "yPercent": 28,
        "descriptionFa": "کاسپ میانی سمت باکال که میان شیارهای مزیوباکال و دیستوباکال قرار دارد."
      },
      {
        "id": "img-p5-svg-anat-mand-molar-hs-d",
        "labelFa": "کاسپ دیستال",
        "labelEn": "Distal Cusp",
        "xPercent": 68,
        "yPercent": 35,
        "descriptionFa": "کوچک‌ترین کاسپ از پنج کاسپ؛ نشانه تفکیک‌کننده مولر اول از مولر دوم مندیبل."
      },
      {
        "id": "img-p5-svg-anat-mand-molar-hs-ml",
        "labelFa": "مزیولینگوال",
        "labelEn": "ML Cusp",
        "xPercent": 36,
        "yPercent": 60,
        "descriptionFa": "تیزترین کاسپ لینگوال در سمت زبان."
      },
      {
        "id": "img-p5-svg-anat-mand-molar-hs-dl",
        "labelFa": "دیستولینگوال",
        "labelEn": "DL Cusp",
        "xPercent": 60,
        "yPercent": 60,
        "descriptionFa": "کاسپ لینگوال دیستالی؛ تلاقی شیار آن با شیارهای باکال نمای Y می‌سازد."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "مزیوباکال",
        "labelEn": "MB Cusp",
        "noteFa": "عریض‌ترین کاسپ باکال و بزرگ‌ترین کاسپ مزیالی سمت گونه."
      },
      {
        "labelFa": "دیستوباکال",
        "labelEn": "DB Cusp",
        "noteFa": "کاسپ میانی سمت باکال که میان شیارهای مزیوباکال و دیستوباکال قرار دارد."
      },
      {
        "labelFa": "کاسپ دیستال",
        "labelEn": "Distal Cusp",
        "noteFa": "کوچک‌ترین کاسپ از پنج کاسپ؛ نشانه تفکیک‌کننده مولر اول از مولر دوم مندیبل."
      },
      {
        "labelFa": "مزیولینگوال",
        "labelEn": "ML Cusp",
        "noteFa": "تیزترین کاسپ لینگوال در سمت زبان."
      },
      {
        "labelFa": "دیستولینگوال",
        "labelEn": "DL Cusp",
        "noteFa": "کاسپ لینگوال دیستالی؛ تلاقی شیار آن با شیارهای باکال نمای Y می‌سازد."
      }
    ],
    "relatedCategoryIds": [
      "cat-dental-anatomy"
    ],
    "relatedTaskIds": [
      "anat-molar-groove-cusp-patterns"
    ],
    "relatedGlossaryIds": [
      "gls-anat-01",
      "gls-anat-02",
      "gls-anat-03"
    ],
    "relatedQuestionIds": [
      "q-anat-06",
      "q-anat-07"
    ],
    "referenceIds": [
      "ref-wheelers-11e",
      "ref-ada-tooth-numbering"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-op-cavity-walls",
    "slug": "op-cavity-walls",
    "domainId": "operative-dentistry",
    "domainTitleFa": "دندانپزشکی ترمیمی",
    "domainTitleEn": "Operative Cavity Design",
    "titleFa": "دیواره‌ها و زوایای داخلی حفره کلاس II ترمیمی",
    "titleEn": "Class II Cavity Walls, Floors & Line Angles",
    "descriptionFa": "برش طولی و پروگزیمال نشان‌دهنده کف پالپی، دیواره آگزیال، کف جینجیوال و گردشدگی زاویه اکزیوپالپال",
    "imageId": "img-p5-svg-op-cavity-walls",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-op-cavity-walls-hs-pulpal",
        "labelFa": "کف پالپی (Pulpal Floor)",
        "labelEn": "Pulpal Floor",
        "xPercent": 34,
        "yPercent": 39,
        "descriptionFa": "سطح افقی در بخش اکلوزال عمود بر محور طولی دندان با عمق ~۱.۵–۲ میلی‌متر در عاج."
      },
      {
        "id": "img-p5-svg-op-cavity-walls-hs-axial",
        "labelFa": "دیواره آگزیال (Axial Wall)",
        "labelEn": "Axial Wall",
        "xPercent": 48,
        "yPercent": 47,
        "descriptionFa": "دیواره عمودی باکس پروگزیمال موازی با محور طولی دندان."
      },
      {
        "id": "img-p5-svg-op-cavity-walls-hs-axiopulpal",
        "labelFa": "زاویه اکزیوپالپال گردشده",
        "labelEn": "Rounded Axiopulpal Angle",
        "xPercent": 47,
        "yPercent": 38,
        "descriptionFa": "گرد کردن یا شیب‌دار کردن این زاویه خطی تمرکز تنش در آمالگام را کاهش می‌دهد."
      },
      {
        "id": "img-p5-svg-op-cavity-walls-hs-gingival",
        "labelFa": "کف جینجیوال",
        "labelEn": "Gingival Floor",
        "xPercent": 56,
        "yPercent": 58,
        "descriptionFa": "کف افقی باکس پروگزیمال که باید از تماس با دندان مجاور آزاد (Clearance) باشد."
      },
      {
        "id": "img-p5-svg-op-cavity-walls-hs-cavosurface",
        "labelFa": "مارجین کووسرفیس ۹۰°",
        "labelEn": "90° Cavosurface Margin",
        "xPercent": 25,
        "yPercent": 27,
        "descriptionFa": "زاویه ۹۰ درجه محل تلاقی دیواره حفره با سطح خارجی مینا برای استحکام لبه آمالگام."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "کف پالپی (Pulpal Floor)",
        "labelEn": "Pulpal Floor",
        "noteFa": "سطح افقی در بخش اکلوزال عمود بر محور طولی دندان با عمق ~۱.۵–۲ میلی‌متر در عاج."
      },
      {
        "labelFa": "دیواره آگزیال (Axial Wall)",
        "labelEn": "Axial Wall",
        "noteFa": "دیواره عمودی باکس پروگزیمال موازی با محور طولی دندان."
      },
      {
        "labelFa": "زاویه اکزیوپالپال گردشده",
        "labelEn": "Rounded Axiopulpal Angle",
        "noteFa": "گرد کردن یا شیب‌دار کردن این زاویه خطی تمرکز تنش در آمالگام را کاهش می‌دهد."
      },
      {
        "labelFa": "کف جینجیوال",
        "labelEn": "Gingival Floor",
        "noteFa": "کف افقی باکس پروگزیمال که باید از تماس با دندان مجاور آزاد (Clearance) باشد."
      },
      {
        "labelFa": "مارجین کووسرفیس ۹۰°",
        "labelEn": "90° Cavosurface Margin",
        "noteFa": "زاویه ۹۰ درجه محل تلاقی دیواره حفره با سطح خارجی مینا برای استحکام لبه آمالگام."
      }
    ],
    "relatedCategoryIds": [
      "cat-operative"
    ],
    "relatedTaskIds": [
      "op-class-ii-proximal-box"
    ],
    "relatedGlossaryIds": [
      "gls-op-01",
      "gls-op-02",
      "gls-op-03"
    ],
    "relatedQuestionIds": [
      "q-op-02",
      "q-op-03",
      "q-op-07"
    ],
    "referenceIds": [
      "ref-sturdevant-7e",
      "ref-merck-dental"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-op-burs",
    "slug": "op-burs",
    "domainId": "instruments-burs",
    "domainTitleFa": "ابزارها و فرزهای پره‌کلینیک",
    "domainTitleEn": "Preclinical Instruments & Burs",
    "titleFa": "پروفیل و هندسه فرزهای رایج در آزمایشگاه فانتوم",
    "titleEn": "Preclinical Rotary Bur Silhouettes (#330, #245, #556, Round, Chamfer)",
    "descriptionFa": "مقایسه شکل سر فرزهای کارباید و الماسه: گلابی‌شکل ۳۳۰، ۲۴۵، فیشور صاف ۵۵۶، روند، چمفر و شولدر",
    "imageId": "img-p5-svg-op-burs",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-op-burs-hs-330",
        "labelFa": "فرز گلابی #330",
        "labelEn": "#330 Pear Bur (0.8×1.6mm)",
        "xPercent": 17,
        "yPercent": 45,
        "descriptionFa": "ایجاد دیواره‌های همگرا با زوایای داخلی گرد؛ پرکاربرد در آمالگام محافظه‌کارانه."
      },
      {
        "id": "img-p5-svg-op-burs-hs-245",
        "labelFa": "فرز #245",
        "labelEn": "#245 Pear Bur (0.8×3.0mm)",
        "xPercent": 32,
        "yPercent": 45,
        "descriptionFa": "نسخه بلندتر ۳۳۰ با طول سر ۳ میلی‌متر مناسب تنظیم عمق باکس پروگزیمال کلاس II."
      },
      {
        "id": "img-p5-svg-op-burs-hs-556",
        "labelFa": "فیشور استوانه‌ای #556",
        "labelEn": "#556 Straight Fissure",
        "xPercent": 47,
        "yPercent": 45,
        "descriptionFa": "تیغه‌های موازی و شیار متقاطع برای برش سریع مینا و ایجاد دیواره‌های صاف."
      },
      {
        "id": "img-p5-svg-op-burs-hs-round",
        "labelFa": "فرز روند (#2 / #4)",
        "labelEn": "Round Carbide Bur",
        "xPercent": 62,
        "yPercent": 45,
        "descriptionFa": "بازکردن سقف پالپ در اندو و حذف عاج پوسیده نرم با سرعت پایین (Low-speed)."
      },
      {
        "id": "img-p5-svg-op-burs-hs-chamfer",
        "labelFa": "الماسه تورپدو چمفر",
        "labelEn": "Round-End Taper Diamond",
        "xPercent": 77,
        "yPercent": 45,
        "descriptionFa": "ایجاد خط خاتمه چمفر یکنواخت در تراش تاج‌های PFM و زیرکونیا."
      },
      {
        "id": "img-p5-svg-op-burs-hs-shoulder",
        "labelFa": "الماسه فلت‌اند شولدر",
        "labelEn": "Flat-End Taper Diamond",
        "xPercent": 90,
        "yPercent": 45,
        "descriptionFa": "ایجاد خط خاتمه ۹۰ درجه شولدر برای تاج‌های تمام‌سرامیک."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "فرز گلابی #330",
        "labelEn": "#330 Pear Bur (0.8×1.6mm)",
        "noteFa": "ایجاد دیواره‌های همگرا با زوایای داخلی گرد؛ پرکاربرد در آمالگام محافظه‌کارانه."
      },
      {
        "labelFa": "فرز #245",
        "labelEn": "#245 Pear Bur (0.8×3.0mm)",
        "noteFa": "نسخه بلندتر ۳۳۰ با طول سر ۳ میلی‌متر مناسب تنظیم عمق باکس پروگزیمال کلاس II."
      },
      {
        "labelFa": "فیشور استوانه‌ای #556",
        "labelEn": "#556 Straight Fissure",
        "noteFa": "تیغه‌های موازی و شیار متقاطع برای برش سریع مینا و ایجاد دیواره‌های صاف."
      },
      {
        "labelFa": "فرز روند (#2 / #4)",
        "labelEn": "Round Carbide Bur",
        "noteFa": "بازکردن سقف پالپ در اندو و حذف عاج پوسیده نرم با سرعت پایین (Low-speed)."
      },
      {
        "labelFa": "الماسه تورپدو چمفر",
        "labelEn": "Round-End Taper Diamond",
        "noteFa": "ایجاد خط خاتمه چمفر یکنواخت در تراش تاج‌های PFM و زیرکونیا."
      },
      {
        "labelFa": "الماسه فلت‌اند شولدر",
        "labelEn": "Flat-End Taper Diamond",
        "noteFa": "ایجاد خط خاتمه ۹۰ درجه شولدر برای تاج‌های تمام‌سرامیک."
      }
    ],
    "relatedCategoryIds": [
      "cat-operative"
    ],
    "relatedTaskIds": [
      "op-bur-identification-control"
    ],
    "relatedGlossaryIds": [
      "gls-op-01",
      "gls-op-02",
      "gls-op-03"
    ],
    "relatedQuestionIds": [
      "q-op-01",
      "q-op-02",
      "q-op-03"
    ],
    "referenceIds": [
      "ref-sturdevant-7e",
      "ref-merck-dental"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-op-pulp-prot",
    "slug": "op-pulp-prot",
    "domainId": "operative-dentistry",
    "domainTitleFa": "دندانپزشکی ترمیمی",
    "domainTitleEn": "Operative Cavity Design",
    "titleFa": "لایه‌های محافظت از پالپ بر اساس ضخامت عاج باقی‌مانده (RDT)",
    "titleEn": "Pulp Protection Protocol by Remaining Dentin Thickness",
    "descriptionFa": "الگوی قراردادن لاینر هیدروکسید کلسیم/MTA در عمق نزدیک به پالپ، بیس RMGI و ترمیم نهایی",
    "imageId": "img-p5-svg-op-pulp-prot",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-op-pulp-prot-hs-pulp-roof",
        "labelFa": "پالپ و ضخامت عاج < ۰.۵ mm",
        "labelEn": "Deep Pulpal Floor (RDT < 0.5mm)",
        "xPercent": 50,
        "yPercent": 60,
        "descriptionFa": "نزدیک‌ترین ناحیه به پالپ؛ نیازمند پوشش نقطه‌ای Ca(OH)2 یا MTA/Biodentine."
      },
      {
        "id": "img-p5-svg-op-pulp-prot-hs-liner",
        "labelFa": "لاینر نقطه‌ای (Ca(OH)2 / MTA)",
        "labelEn": "Spot Liner",
        "xPercent": 50,
        "yPercent": 50,
        "descriptionFa": "تحریک تشکیل عاج ترمیمی و محافظت شیمیایی در عمیق‌ترین نقطه."
      },
      {
        "id": "img-p5-svg-op-pulp-prot-hs-base",
        "labelFa": "بیس گلاس‌آینومر (RMGI)",
        "labelEn": "RMGI Structural Base",
        "xPercent": 50,
        "yPercent": 40,
        "descriptionFa": "عایق حرارتی و پوشاننده لاینر برای تحمل نیروهای تراکم و حفاظت از حلالیت."
      },
      {
        "id": "img-p5-svg-op-pulp-prot-hs-rest",
        "labelFa": "ترمیم نهایی (کامپوزیت/آمالگام)",
        "labelEn": "Final Restoration",
        "xPercent": 50,
        "yPercent": 27,
        "descriptionFa": "بازسازی فرم آناتومیک تاج روی زیرساخت ایزوله."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "پالپ و ضخامت عاج < ۰.۵ mm",
        "labelEn": "Deep Pulpal Floor (RDT < 0.5mm)",
        "noteFa": "نزدیک‌ترین ناحیه به پالپ؛ نیازمند پوشش نقطه‌ای Ca(OH)2 یا MTA/Biodentine."
      },
      {
        "labelFa": "لاینر نقطه‌ای (Ca(OH)2 / MTA)",
        "labelEn": "Spot Liner",
        "noteFa": "تحریک تشکیل عاج ترمیمی و محافظت شیمیایی در عمیق‌ترین نقطه."
      },
      {
        "labelFa": "بیس گلاس‌آینومر (RMGI)",
        "labelEn": "RMGI Structural Base",
        "noteFa": "عایق حرارتی و پوشاننده لاینر برای تحمل نیروهای تراکم و حفاظت از حلالیت."
      },
      {
        "labelFa": "ترمیم نهایی (کامپوزیت/آمالگام)",
        "labelEn": "Final Restoration",
        "noteFa": "بازسازی فرم آناتومیک تاج روی زیرساخت ایزوله."
      }
    ],
    "relatedCategoryIds": [
      "cat-operative"
    ],
    "relatedTaskIds": [
      "op-pulp-protection-liners"
    ],
    "relatedGlossaryIds": [
      "gls-op-01",
      "gls-op-02",
      "gls-op-03"
    ],
    "relatedQuestionIds": [
      "q-op-08"
    ],
    "referenceIds": [
      "ref-sturdevant-7e",
      "ref-merck-dental"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-op-incremental",
    "slug": "op-incremental",
    "domainId": "operative-dentistry",
    "domainTitleFa": "دندانپزشکی ترمیمی",
    "domainTitleEn": "Operative Cavity Design",
    "titleFa": "لایه‌گذاری مایل کامپوزیت و کاهش تنش C-Factor",
    "titleEn": "Oblique Incremental Composite Layering & C-Factor",
    "descriptionFa": "جلوگیری از اتصال هم‌زمان دو دیواره مقابل از طریق لایه‌گذاری مایل زیر ۲ میلی‌متر",
    "imageId": "img-p5-svg-op-incremental",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-op-incremental-hs-cfactor",
        "labelFa": "ضریب پیکربندی (C-Factor)",
        "labelEn": "C-Factor = Bonded / Unbonded",
        "xPercent": 28,
        "yPercent": 32,
        "descriptionFa": "در حفره ۵دیواره، C-Factor برابر ۵ است؛ پرکردن یک‌باره موجب گپ مارجینال می‌شود."
      },
      {
        "id": "img-p5-svg-op-incremental-hs-oblique",
        "labelFa": "لایه مایل ≤ ۲ میلی‌متر",
        "labelEn": "Oblique Increment (≤2mm)",
        "xPercent": 55,
        "yPercent": 48,
        "descriptionFa": "چسباندن هم‌زمان حداکثر به یک دیواره و کف برای آزادسازی تنش انقباض پلیمریزاسیون."
      },
      {
        "id": "img-p5-svg-op-incremental-hs-light",
        "labelFa": "پروب لایت‌کیور عمود و نزدیک",
        "labelEn": "Light-Curing Guide Tip",
        "xPercent": 65,
        "yPercent": 22,
        "descriptionFa": "تابش مستقیم بدون زاویه با خروجی معتبر >۱۰۰۰ mW/cm²."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "ضریب پیکربندی (C-Factor)",
        "labelEn": "C-Factor = Bonded / Unbonded",
        "noteFa": "در حفره ۵دیواره، C-Factor برابر ۵ است؛ پرکردن یک‌باره موجب گپ مارجینال می‌شود."
      },
      {
        "labelFa": "لایه مایل ≤ ۲ میلی‌متر",
        "labelEn": "Oblique Increment (≤2mm)",
        "noteFa": "چسباندن هم‌زمان حداکثر به یک دیواره و کف برای آزادسازی تنش انقباض پلیمریزاسیون."
      },
      {
        "labelFa": "پروب لایت‌کیور عمود و نزدیک",
        "labelEn": "Light-Curing Guide Tip",
        "noteFa": "تابش مستقیم بدون زاویه با خروجی معتبر >۱۰۰۰ mW/cm²."
      }
    ],
    "relatedCategoryIds": [
      "cat-operative"
    ],
    "relatedTaskIds": [
      "op-posterior-composite-prep"
    ],
    "relatedGlossaryIds": [
      "gls-op-01",
      "gls-op-02",
      "gls-op-03"
    ],
    "relatedQuestionIds": [
      "q-op-04",
      "q-op-06"
    ],
    "referenceIds": [
      "ref-sturdevant-7e",
      "ref-merck-dental"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-op-amalgam-carve",
    "slug": "op-amalgam-carve",
    "domainId": "operative-dentistry",
    "domainTitleFa": "دندانپزشکی ترمیمی",
    "domainTitleEn": "Operative Cavity Design",
    "titleFa": "فرم‌دهی و کاروینگ آمالگام هم‌تراز با لبه مینایی",
    "titleEn": "Amalgam Carving Along Cavosurface Enamel Margin",
    "descriptionFa": "حرکت تیغه کارور روی شیب کاسپ باقیمانده تا لبه آمالگام هم‌سطح و بدون لب‌پریدگی شود",
    "imageId": "img-p5-svg-op-amalgam-carve",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-op-amalgam-carve-hs-margin",
        "labelFa": "تماس راهنما روی مینا",
        "labelEn": "Instrument Rest on Unprepared Enamel",
        "xPercent": 36,
        "yPercent": 34,
        "descriptionFa": "قسمتی از تیغه هالن‌بک یا کلیوئید روی مینای سالم حرکت می‌کند تا حفره بیش از حد گود نشود."
      },
      {
        "id": "img-p5-svg-op-amalgam-carve-hs-ridge",
        "labelFa": "بازسازی ارتفاع مارجینال ریج",
        "labelEn": "Marginal Ridge Level",
        "xPercent": 62,
        "yPercent": 40,
        "descriptionFa": "هم‌سطح کردن مارجینال ریج با دندان مجاور برای پیشگیری از گیر غذایی."
      },
      {
        "id": "img-p5-svg-op-amalgam-carve-hs-flash",
        "labelFa": "پرهیز از آمالگام اضافی (Flash)",
        "labelEn": "Flash Removal",
        "xPercent": 48,
        "yPercent": 48,
        "descriptionFa": "آمالگام نازک روی مینای بدون تراش زیر فشار جویدن می‌شکند و پله ایجاد می‌کند."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "تماس راهنما روی مینا",
        "labelEn": "Instrument Rest on Unprepared Enamel",
        "noteFa": "قسمتی از تیغه هالن‌بک یا کلیوئید روی مینای سالم حرکت می‌کند تا حفره بیش از حد گود نشود."
      },
      {
        "labelFa": "بازسازی ارتفاع مارجینال ریج",
        "labelEn": "Marginal Ridge Level",
        "noteFa": "هم‌سطح کردن مارجینال ریج با دندان مجاور برای پیشگیری از گیر غذایی."
      },
      {
        "labelFa": "پرهیز از آمالگام اضافی (Flash)",
        "labelEn": "Flash Removal",
        "noteFa": "آمالگام نازک روی مینای بدون تراش زیر فشار جویدن می‌شکند و پله ایجاد می‌کند."
      }
    ],
    "relatedCategoryIds": [
      "cat-operative"
    ],
    "relatedTaskIds": [
      "op-amalgam-polishing-carving"
    ],
    "relatedGlossaryIds": [
      "gls-op-01",
      "gls-op-02",
      "gls-op-03"
    ],
    "relatedQuestionIds": [
      "q-op-10"
    ],
    "referenceIds": [
      "ref-sturdevant-7e",
      "ref-merck-dental"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-endo-ant-access",
    "slug": "endo-ant-access",
    "domainId": "endodontics",
    "domainTitleFa": "اندودانتیکس",
    "domainTitleEn": "Endodontic Access & Shaping",
    "titleFa": "حفره دسترسی دندان قدامی و حذف شانه لینگوال",
    "titleEn": "Anterior Endodontic Access & Lingual Shoulder Removal",
    "descriptionFa": "اصلاح زاویه فرز از عمود بر سینگولوم به هم‌راستای محور طولی برای حذف شانه لینگوال و دستیابی مستقیم",
    "imageId": "img-p5-svg-endo-ant-access",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-endo-ant-access-hs-entry",
        "labelFa": "نقطه ورود بالای سینگولوم",
        "labelEn": "Initial Entry Above Cingulum",
        "xPercent": 48,
        "yPercent": 28,
        "descriptionFa": "ورود در مرکز سطح پالاتال بالای سینگولوم عمود بر سطح لینگوال."
      },
      {
        "id": "img-p5-svg-endo-ant-access-hs-shoulder",
        "labelFa": "شانه لینگوال (Lingual Shoulder)",
        "labelEn": "Lingual Shoulder",
        "xPercent": 52,
        "yPercent": 44,
        "descriptionFa": "بافت عاجی که در صورت عدم حذف با Gates-Glidden یا Endo-Z مسیر فایل را به لبیال منحرف می‌کند."
      },
      {
        "id": "img-p5-svg-endo-ant-access-hs-horn",
        "labelFa": "شاخک‌های پالپ (Pulp Horns)",
        "labelEn": "Pulp Horn Extension",
        "xPercent": 43,
        "yPercent": 20,
        "descriptionFa": "باید کاملاً باز و تمیز شوند تا بقایای بافتی موجب تغییر رنگ تاج نشوند."
      },
      {
        "id": "img-p5-svg-endo-ant-access-hs-straight",
        "labelFa": "مسیر دسترسی مستقیم",
        "labelEn": "Straight-Line Access",
        "xPercent": 50,
        "yPercent": 60,
        "descriptionFa": "عبور فایل بدون خم‌شدن بر دیواره لینگوال یا لبه‌ای حفره."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "نقطه ورود بالای سینگولوم",
        "labelEn": "Initial Entry Above Cingulum",
        "noteFa": "ورود در مرکز سطح پالاتال بالای سینگولوم عمود بر سطح لینگوال."
      },
      {
        "labelFa": "شانه لینگوال (Lingual Shoulder)",
        "labelEn": "Lingual Shoulder",
        "noteFa": "بافت عاجی که در صورت عدم حذف با Gates-Glidden یا Endo-Z مسیر فایل را به لبیال منحرف می‌کند."
      },
      {
        "labelFa": "شاخک‌های پالپ (Pulp Horns)",
        "labelEn": "Pulp Horn Extension",
        "noteFa": "باید کاملاً باز و تمیز شوند تا بقایای بافتی موجب تغییر رنگ تاج نشوند."
      },
      {
        "labelFa": "مسیر دسترسی مستقیم",
        "labelEn": "Straight-Line Access",
        "noteFa": "عبور فایل بدون خم‌شدن بر دیواره لینگوال یا لبه‌ای حفره."
      }
    ],
    "relatedCategoryIds": [
      "cat-endodontics"
    ],
    "relatedTaskIds": [
      "endo-access-anterior-premolar"
    ],
    "relatedGlossaryIds": [
      "gls-endo-01",
      "gls-endo-02",
      "gls-endo-03"
    ],
    "relatedQuestionIds": [
      "q-endo-02",
      "q-endo-04"
    ],
    "referenceIds": [
      "ref-cohen-12e",
      "ref-ingle-7e",
      "ref-aae-guide-clinical"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-endo-krasner",
    "slug": "endo-krasner",
    "domainId": "endodontics",
    "domainTitleFa": "اندودانتیکس",
    "domainTitleEn": "Endodontic Access & Shaping",
    "titleFa": "قوانین آناتومی کف اتاقک پالپ (Krasner-Rankow)",
    "titleEn": "Pulp Chamber Floor Laws & Canal Orifice Symmetry",
    "descriptionFa": "تفاوت رنگ کف تیره با دیواره‌های روشن و خطوط همجوشی ریشه به عنوان نقشه یافتن دهانه‌های MB1, MB2, DB, P",
    "imageId": "img-p5-svg-endo-krasner",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-endo-krasner-hs-floor",
        "labelFa": "کف تیره اتاقک پالپ",
        "labelEn": "Dark Chamber Floor vs Light Walls",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "قانون تغییر رنگ: کف پالپ همواره تیره‌تر از عاج دیواره‌های اطراف است."
      },
      {
        "id": "img-p5-svg-endo-krasner-hs-mb1",
        "labelFa": "کانال MB1",
        "labelEn": "Mesiobuccal-1 Orifice",
        "xPercent": 34,
        "yPercent": 29,
        "descriptionFa": "در راس زاویه خطی مزیوباکال؛ مرجع اصلی یافتن MB2."
      },
      {
        "id": "img-p5-svg-endo-krasner-hs-mb2",
        "labelFa": "کانال MB2",
        "labelEn": "MB2 Orifice (Mesial to MB1-P line)",
        "xPercent": 41,
        "yPercent": 39,
        "descriptionFa": "معمولاً ۱ تا ۲ میلی‌متر مزیالی‌تر نسبت به خط واصل MB1 به پالاتال."
      },
      {
        "id": "img-p5-svg-endo-krasner-hs-db",
        "labelFa": "کانال دیستوباکال",
        "labelEn": "Distobuccal Orifice",
        "xPercent": 64,
        "yPercent": 32,
        "descriptionFa": "در زاویه دیستوباکال متصل با خطوط همجوشی تیره."
      },
      {
        "id": "img-p5-svg-endo-krasner-hs-p",
        "labelFa": "کانال پالاتال",
        "labelEn": "Palatal Orifice",
        "xPercent": 52,
        "yPercent": 63,
        "descriptionFa": "بزرگ‌ترین دهانه کانال در جهت پالاتال."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "کف تیره اتاقک پالپ",
        "labelEn": "Dark Chamber Floor vs Light Walls",
        "noteFa": "قانون تغییر رنگ: کف پالپ همواره تیره‌تر از عاج دیواره‌های اطراف است."
      },
      {
        "labelFa": "کانال MB1",
        "labelEn": "Mesiobuccal-1 Orifice",
        "noteFa": "در راس زاویه خطی مزیوباکال؛ مرجع اصلی یافتن MB2."
      },
      {
        "labelFa": "کانال MB2",
        "labelEn": "MB2 Orifice (Mesial to MB1-P line)",
        "noteFa": "معمولاً ۱ تا ۲ میلی‌متر مزیالی‌تر نسبت به خط واصل MB1 به پالاتال."
      },
      {
        "labelFa": "کانال دیستوباکال",
        "labelEn": "Distobuccal Orifice",
        "noteFa": "در زاویه دیستوباکال متصل با خطوط همجوشی تیره."
      },
      {
        "labelFa": "کانال پالاتال",
        "labelEn": "Palatal Orifice",
        "noteFa": "بزرگ‌ترین دهانه کانال در جهت پالاتال."
      }
    ],
    "relatedCategoryIds": [
      "cat-endodontics"
    ],
    "relatedTaskIds": [
      "endo-access-molar"
    ],
    "relatedGlossaryIds": [
      "gls-endo-01",
      "gls-endo-02",
      "gls-endo-03"
    ],
    "relatedQuestionIds": [
      "q-endo-11"
    ],
    "referenceIds": [
      "ref-cohen-12e",
      "ref-ingle-7e",
      "ref-aae-guide-clinical"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-endo-wl",
    "slug": "endo-wl",
    "domainId": "endodontics",
    "domainTitleFa": "اندودانتیکس",
    "domainTitleEn": "Endodontic Access & Shaping",
    "titleFa": "طول کارکرد (Working Length) و اناتومی آپیکال",
    "titleEn": "Working Length Reference & Apical Constriction (CDJ)",
    "descriptionFa": "اندازه‌گیری از نقطه مرجع تاج تا تنگی آپیکال (۰.۵ تا ۱ میلی‌متر کوتاه‌تر از اپکس رادیوگرافیک)",
    "imageId": "img-p5-svg-endo-wl",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-endo-wl-hs-ref",
        "labelFa": "نقطه مرجع کرونال و استاپر",
        "labelEn": "Occlusal Reference & Silicone Stopper",
        "xPercent": 50,
        "yPercent": 20,
        "descriptionFa": "استاپر سیلیکونی باید بدون لغزش و عمود بر ساقه فایل روی لبه ثابت قرار گیرد."
      },
      {
        "id": "img-p5-svg-endo-wl-hs-cdj",
        "labelFa": "تنگی آپیکال (Minor Foramen)",
        "labelEn": "Apical Constriction (0.5–1mm short)",
        "xPercent": 50,
        "yPercent": 60,
        "descriptionFa": "محدوده ایده‌آل ختم آماده‌سازی و پرکردن کانال."
      },
      {
        "id": "img-p5-svg-endo-wl-hs-major",
        "labelFa": "فورامن ماژور و اپکس رادیوگرافیک",
        "labelEn": "Radiographic Apex",
        "xPercent": 50,
        "yPercent": 69,
        "descriptionFa": "مخرج خارجی کانال که نباید ابزار از آن عبور کند."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "نقطه مرجع کرونال و استاپر",
        "labelEn": "Occlusal Reference & Silicone Stopper",
        "noteFa": "استاپر سیلیکونی باید بدون لغزش و عمود بر ساقه فایل روی لبه ثابت قرار گیرد."
      },
      {
        "labelFa": "تنگی آپیکال (Minor Foramen)",
        "labelEn": "Apical Constriction (0.5–1mm short)",
        "noteFa": "محدوده ایده‌آل ختم آماده‌سازی و پرکردن کانال."
      },
      {
        "labelFa": "فورامن ماژور و اپکس رادیوگرافیک",
        "labelEn": "Radiographic Apex",
        "noteFa": "مخرج خارجی کانال که نباید ابزار از آن عبور کند."
      }
    ],
    "relatedCategoryIds": [
      "cat-endodontics"
    ],
    "relatedTaskIds": [
      "endo-wl-cleaning-obturation"
    ],
    "relatedGlossaryIds": [
      "gls-endo-01",
      "gls-endo-02",
      "gls-endo-03"
    ],
    "relatedQuestionIds": [
      "q-endo-09"
    ],
    "referenceIds": [
      "ref-cohen-12e",
      "ref-ingle-7e",
      "ref-aae-guide-clinical"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-endo-errors",
    "slug": "endo-errors",
    "domainId": "endodontics",
    "domainTitleFa": "اندودانتیکس",
    "domainTitleEn": "Endodontic Access & Shaping",
    "titleFa": "خطاهای تکنیکی درمان ریشه (Ledge, Zip, Perforation, Overfill)",
    "titleEn": "Preclinical Endodontic Procedural Errors Map",
    "descriptionFa": "نمایش شماتیک پله‌افتادگی (Ledge)، زیپ‌شدگی آپیکال، پرفوراسیون دیواره و برون‌ریزی مواد پرکردن",
    "imageId": "img-p5-svg-endo-errors",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-endo-errors-hs-ledge",
        "labelFa": "ایجاد پله (Ledge)",
        "labelEn": "Canal Ledge",
        "xPercent": 22,
        "yPercent": 45,
        "descriptionFa": "برخورد فایل ضخیم و مستقیم در کانال منحنی و عدم پیروی از مسیر اصلی."
      },
      {
        "id": "img-p5-svg-endo-errors-hs-zip",
        "labelFa": "زیپ‌شدگی آپیکال (Apical Zip)",
        "labelEn": "Apical Transportation / Zip",
        "xPercent": 41,
        "yPercent": 60,
        "descriptionFa": "گشادشدگی یک‌طرفه انتهای کانال به شکل ساعت‌شنی در دیواره بیرونی انحنا."
      },
      {
        "id": "img-p5-svg-endo-errors-hs-perf",
        "labelFa": "پرفوراسیون (Strip / Furcation)",
        "labelEn": "Strip Perforation",
        "xPercent": 60,
        "yPercent": 42,
        "descriptionFa": "از بین رفتن دیواره داخلی (Danger Zone) در اثر فایل‌زدن بیش از حد با ابزار سخت."
      },
      {
        "id": "img-p5-svg-endo-errors-hs-overfill",
        "labelFa": "اورفیل (Overextension)",
        "labelEn": "Overfill / Extrusion",
        "xPercent": 79,
        "yPercent": 68,
        "descriptionFa": "عبور مخروط گوتاپرکا از آپیکال به دلیل از بین رفتن تنگی آپیکال."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "ایجاد پله (Ledge)",
        "labelEn": "Canal Ledge",
        "noteFa": "برخورد فایل ضخیم و مستقیم در کانال منحنی و عدم پیروی از مسیر اصلی."
      },
      {
        "labelFa": "زیپ‌شدگی آپیکال (Apical Zip)",
        "labelEn": "Apical Transportation / Zip",
        "noteFa": "گشادشدگی یک‌طرفه انتهای کانال به شکل ساعت‌شنی در دیواره بیرونی انحنا."
      },
      {
        "labelFa": "پرفوراسیون (Strip / Furcation)",
        "labelEn": "Strip Perforation",
        "noteFa": "از بین رفتن دیواره داخلی (Danger Zone) در اثر فایل‌زدن بیش از حد با ابزار سخت."
      },
      {
        "labelFa": "اورفیل (Overextension)",
        "labelEn": "Overfill / Extrusion",
        "noteFa": "عبور مخروط گوتاپرکا از آپیکال به دلیل از بین رفتن تنگی آپیکال."
      }
    ],
    "relatedCategoryIds": [
      "cat-endodontics"
    ],
    "relatedTaskIds": [
      "endo-procedural-errors-management"
    ],
    "relatedGlossaryIds": [
      "gls-endo-01",
      "gls-endo-02",
      "gls-endo-03"
    ],
    "relatedQuestionIds": [
      "q-endo-06",
      "q-endo-10"
    ],
    "referenceIds": [
      "ref-cohen-12e",
      "ref-ingle-7e",
      "ref-aae-guide-clinical"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-endo-niti",
    "slug": "endo-niti",
    "domainId": "endodontics",
    "domainTitleFa": "اندودانتیکس",
    "domainTitleEn": "Endodontic Access & Shaping",
    "titleFa": "آماده‌سازی مسیر لغزش (Glide Path) و تکنیک کرون‌داون NiTi",
    "titleEn": "Manual Glide Path & Rotary NiTi Crown-Down Sequence",
    "descriptionFa": "بازگشایی کرونال، تثبیت مسیر دستی با فایل #10/#15 پیش از ورود فایل روتاری نیکل-تیتانیوم",
    "imageId": "img-p5-svg-endo-niti",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-endo-niti-hs-coronal",
        "labelFa": "فلر کرونال با Orifice Opener",
        "labelEn": "Coronal Flare",
        "xPercent": 30,
        "yPercent": 25,
        "descriptionFa": "حذف تداخل‌های عاجی یک‌سوم کرونال برای کاهش گشتاور پیچشی فایل."
      },
      {
        "id": "img-p5-svg-endo-niti-hs-glide",
        "labelFa": "مسیر لغزش (#10 / #15 K-File)",
        "labelEn": "Reproducible Glide Path",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "پیشگیری از گیرکردن نوک فایل روتاری و شکست پیچشی (Torsional Fracture)."
      },
      {
        "id": "img-p5-svg-endo-niti-hs-taper",
        "labelFa": "تراش مخروطی مداوم (.04/.06)",
        "labelEn": "Continuous Tapered Shaping",
        "xPercent": 70,
        "yPercent": 60,
        "descriptionFa": "شکل‌دهی مخروطی مناسب جهت شست‌وشوی هیدرودینامیک و آبچوریشن."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "فلر کرونال با Orifice Opener",
        "labelEn": "Coronal Flare",
        "noteFa": "حذف تداخل‌های عاجی یک‌سوم کرونال برای کاهش گشتاور پیچشی فایل."
      },
      {
        "labelFa": "مسیر لغزش (#10 / #15 K-File)",
        "labelEn": "Reproducible Glide Path",
        "noteFa": "پیشگیری از گیرکردن نوک فایل روتاری و شکست پیچشی (Torsional Fracture)."
      },
      {
        "labelFa": "تراش مخروطی مداوم (.04/.06)",
        "labelEn": "Continuous Tapered Shaping",
        "noteFa": "شکل‌دهی مخروطی مناسب جهت شست‌وشوی هیدرودینامیک و آبچوریشن."
      }
    ],
    "relatedCategoryIds": [
      "cat-endodontics"
    ],
    "relatedTaskIds": [
      "endo-rotary-niti-glidepath"
    ],
    "relatedGlossaryIds": [
      "gls-endo-01",
      "gls-endo-02",
      "gls-endo-03"
    ],
    "relatedQuestionIds": [
      "q-endo-07"
    ],
    "referenceIds": [
      "ref-cohen-12e",
      "ref-ingle-7e",
      "ref-aae-guide-clinical"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-fp-crown-margin",
    "slug": "fp-crown-margin",
    "domainId": "fixed-prosthodontics",
    "domainTitleFa": "پروتز ثابت",
    "domainTitleEn": "Fixed Prosthodontics Preparation",
    "titleFa": "تقارب محوری (TOC 6–10°) و انواع خط خاتمه تاج",
    "titleEn": "Crown Preparation TOC (6–10°) & Finish Line Profiles",
    "descriptionFa": "مقایسه خط خاتمه چمفر، شولدر ۹۰ درجه، شولدر شیب‌دار و کاهش دوپلان باکال در تراش تاج کامل",
    "imageId": "img-p5-svg-fp-crown-margin",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-fp-crown-margin-hs-toc",
        "labelFa": "همگرایی محوری (TOC 6–10°)",
        "labelEn": "Total Occlusal Convergence 6–10°",
        "xPercent": 28,
        "yPercent": 25,
        "descriptionFa": "تأمین گیر و مقاومت بدون ایجاد آندرکات یا کاهش بیش از حد گیر با تراش مخروطی تند."
      },
      {
        "id": "img-p5-svg-fp-crown-margin-hs-bevel",
        "labelFa": "بول کاسپ عملکردی",
        "labelEn": "Functional Cusp Bevel",
        "xPercent": 34,
        "yPercent": 18,
        "descriptionFa": "حفظ ضخامت کافی ترمیم در ناحیه تماس سنگین اکلوژن."
      },
      {
        "id": "img-p5-svg-fp-crown-margin-hs-chamfer",
        "labelFa": "چمفر (Chamfer)",
        "labelEn": "Chamfer Margin (0.5mm)",
        "xPercent": 56,
        "yPercent": 56,
        "descriptionFa": "خط خاتمه قوس‌دار ملایم برای روکش تمام‌فلزی یا بخش فلزی/زیرکونیا."
      },
      {
        "id": "img-p5-svg-fp-crown-margin-hs-shoulder",
        "labelFa": "شولدر ۹۰ درجه (Shoulder)",
        "labelEn": "90° Shoulder (1.0–1.2mm)",
        "xPercent": 78,
        "yPercent": 56,
        "descriptionFa": "خط خاتمه پله‌ای پهن جهت تحمل ضخامت پرسلن در تاج تمام‌سرامیک و لبه زیبایی PFM."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "همگرایی محوری (TOC 6–10°)",
        "labelEn": "Total Occlusal Convergence 6–10°",
        "noteFa": "تأمین گیر و مقاومت بدون ایجاد آندرکات یا کاهش بیش از حد گیر با تراش مخروطی تند."
      },
      {
        "labelFa": "بول کاسپ عملکردی",
        "labelEn": "Functional Cusp Bevel",
        "noteFa": "حفظ ضخامت کافی ترمیم در ناحیه تماس سنگین اکلوژن."
      },
      {
        "labelFa": "چمفر (Chamfer)",
        "labelEn": "Chamfer Margin (0.5mm)",
        "noteFa": "خط خاتمه قوس‌دار ملایم برای روکش تمام‌فلزی یا بخش فلزی/زیرکونیا."
      },
      {
        "labelFa": "شولدر ۹۰ درجه (Shoulder)",
        "labelEn": "90° Shoulder (1.0–1.2mm)",
        "noteFa": "خط خاتمه پله‌ای پهن جهت تحمل ضخامت پرسلن در تاج تمام‌سرامیک و لبه زیبایی PFM."
      }
    ],
    "relatedCategoryIds": [
      "cat-fixed-prosthodontics"
    ],
    "relatedTaskIds": [
      "fp-instruments-principles"
    ],
    "relatedGlossaryIds": [
      "gls-fp-01",
      "gls-fp-02",
      "gls-fp-03"
    ],
    "relatedQuestionIds": [
      "q-fp-01",
      "q-fp-02",
      "q-fp-10"
    ],
    "referenceIds": [
      "ref-shillingburg-4e",
      "ref-rosenstiel-6e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-fp-veneer",
    "slug": "fp-veneer",
    "domainId": "fixed-prosthodontics",
    "domainTitleFa": "پروتز ثابت",
    "domainTitleEn": "Fixed Prosthodontics Preparation",
    "titleFa": "تراش سه‌پلان لامینیت سرامیکی و حفظ مینای بستر",
    "titleEn": "Tri-Planar Facial Reduction for Ceramic Veneers",
    "descriptionFa": "استفاده از فرز شیار عمق‌دهنده در سه بخش سرویکال (۰.۳mm)، میانی (۰.۵mm) و انسیزال با ختم چمفر مینایی",
    "imageId": "img-p5-svg-fp-veneer",
    "comparisonImageId": "img-fp-veneer-vs-crown-svg",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-fp-veneer-hs-cerv",
        "labelFa": "بخش سرویکال (۰.۳ mm)",
        "labelEn": "Cervical 1/3 (0.3mm in Enamel)",
        "xPercent": 44,
        "yPercent": 56,
        "descriptionFa": "حداقل تراش در ناحیه نازک مینای سرویکال برای چسبندگی حداکثری باندینگ به مینا."
      },
      {
        "id": "img-p5-svg-fp-veneer-hs-mid",
        "labelFa": "بخش میانی (۰.۵ mm)",
        "labelEn": "Middle 1/3 (0.5mm)",
        "xPercent": 42,
        "yPercent": 40,
        "descriptionFa": "پیروی از تحدب طبیعی تاج با دو زاویه متفاوت فرز."
      },
      {
        "id": "img-p5-svg-fp-veneer-hs-incisal",
        "labelFa": "کاهش انسیزال (۱.۰–۱.۵ mm Butt-Joint)",
        "labelEn": "Incisal Overlap / Butt-Joint",
        "xPercent": 46,
        "yPercent": 20,
        "descriptionFa": "ایجاد فضای شفافیت انسیزال و انتقال نیروی اکلوژن."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "بخش سرویکال (۰.۳ mm)",
        "labelEn": "Cervical 1/3 (0.3mm in Enamel)",
        "noteFa": "حداقل تراش در ناحیه نازک مینای سرویکال برای چسبندگی حداکثری باندینگ به مینا."
      },
      {
        "labelFa": "بخش میانی (۰.۵ mm)",
        "labelEn": "Middle 1/3 (0.5mm)",
        "noteFa": "پیروی از تحدب طبیعی تاج با دو زاویه متفاوت فرز."
      },
      {
        "labelFa": "کاهش انسیزال (۱.۰–۱.۵ mm Butt-Joint)",
        "labelEn": "Incisal Overlap / Butt-Joint",
        "noteFa": "ایجاد فضای شفافیت انسیزال و انتقال نیروی اکلوژن."
      }
    ],
    "relatedCategoryIds": [
      "cat-fixed-prosthodontics"
    ],
    "relatedTaskIds": [
      "fp-ceramic-veneer-prep"
    ],
    "relatedGlossaryIds": [
      "gls-fp-01",
      "gls-fp-02",
      "gls-fp-03"
    ],
    "relatedQuestionIds": [
      "q-fp-04"
    ],
    "referenceIds": [
      "ref-shillingburg-4e",
      "ref-rosenstiel-6e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-fp-onlay",
    "slug": "fp-onlay",
    "domainId": "fixed-prosthodontics",
    "domainTitleFa": "پروتز ثابت",
    "domainTitleEn": "Fixed Prosthodontics Preparation",
    "titleFa": "اصول طراحی انله سرامیکی و پوشش کاسپ عملکردی",
    "titleEn": "Ceramic Onlay Functional Cusp Reduction & Rounded Angles",
    "descriptionFa": "کاهش ۱.۵ تا ۲ میلی‌متری کاسپ عملکردی با زوایای داخلی گرد و حاشیه ۹۰ درجه بدون بول",
    "imageId": "img-p5-svg-fp-onlay",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-fp-onlay-hs-cusp-cap",
        "labelFa": "کاهش کاسپ ۱.۵–۲.۰ mm",
        "labelEn": "Functional Cusp Reduction (1.5–2mm)",
        "xPercent": 35,
        "yPercent": 30,
        "descriptionFa": "جلوگیری از شکست سرامیک زیر بار اکلوزال مستقیم."
      },
      {
        "id": "img-p5-svg-fp-onlay-hs-isthmus",
        "labelFa": "پهنای ایستموس ≥ ۲.۰ mm",
        "labelEn": "Isthmus Width ≥ 2.0mm",
        "xPercent": 50,
        "yPercent": 40,
        "descriptionFa": "حفظ مقاومت حجمی سرامیک و عمق پالپی ۱.۵ میلی‌متر."
      },
      {
        "id": "img-p5-svg-fp-onlay-hs-round-angle",
        "labelFa": "زوایای داخلی کاملاً گرد",
        "labelEn": "Rounded Internal Line Angles",
        "xPercent": 60,
        "yPercent": 48,
        "descriptionFa": "برخلاف اینله فلزی، تمرکز تنش در سرامیک باید با زوایای گرد حذف شود."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "کاهش کاسپ ۱.۵–۲.۰ mm",
        "labelEn": "Functional Cusp Reduction (1.5–2mm)",
        "noteFa": "جلوگیری از شکست سرامیک زیر بار اکلوزال مستقیم."
      },
      {
        "labelFa": "پهنای ایستموس ≥ ۲.۰ mm",
        "labelEn": "Isthmus Width ≥ 2.0mm",
        "noteFa": "حفظ مقاومت حجمی سرامیک و عمق پالپی ۱.۵ میلی‌متر."
      },
      {
        "labelFa": "زوایای داخلی کاملاً گرد",
        "labelEn": "Rounded Internal Line Angles",
        "noteFa": "برخلاف اینله فلزی، تمرکز تنش در سرامیک باید با زوایای گرد حذف شود."
      }
    ],
    "relatedCategoryIds": [
      "cat-fixed-prosthodontics"
    ],
    "relatedTaskIds": [
      "fp-partial-coverage-onlay"
    ],
    "relatedGlossaryIds": [
      "gls-fp-01",
      "gls-fp-02",
      "gls-fp-03"
    ],
    "relatedQuestionIds": [
      "q-fp-07"
    ],
    "referenceIds": [
      "ref-shillingburg-4e",
      "ref-rosenstiel-6e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-fp-cord",
    "slug": "fp-cord",
    "domainId": "fixed-prosthodontics",
    "domainTitleFa": "پروتز ثابت",
    "domainTitleEn": "Fixed Prosthodontics Preparation",
    "titleFa": "کنارزدن لثه با نخ دوگانه (Double-Cord Technique)",
    "titleEn": "Double-Cord Gingival Retraction & Finish Line Capture",
    "descriptionFa": "جای‌گذاری نخ اول نازک (#000) در عمق سالکوس و نخ دوم (#0) پیش از تزریق ماده لایت‌بادی قالب‌گیری",
    "imageId": "img-p5-svg-fp-cord",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-fp-cord-hs-cord1",
        "labelFa": "نخ زیرین ثابت (#000)",
        "labelEn": "Primary Cord (#000 stays in sulcus)",
        "xPercent": 42,
        "yPercent": 58,
        "descriptionFa": "کنترل رطوبت شیار لثوی که حین قالب‌گیری در محل باقی می‌ماند."
      },
      {
        "id": "img-p5-svg-fp-cord-hs-cord2",
        "labelFa": "نخ رویی جانبی (#0/#1)",
        "labelEn": "Secondary Cord (removed prior to syringe)",
        "xPercent": 37,
        "yPercent": 48,
        "descriptionFa": "بازکردن افقی شیار؛ درست پیش از تزریق لایت‌بادی خارج می‌شود."
      },
      {
        "id": "img-p5-svg-fp-cord-hs-margin-exp",
        "labelFa": "خط خاتمه نمایان",
        "labelEn": "Exposed Finish Line + 0.5mm beyond",
        "xPercent": 46,
        "yPercent": 40,
        "descriptionFa": "ثبت دقیق ۰.۵ میلی‌متر اپیکال‌تر از لبه تراش در قالب."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "نخ زیرین ثابت (#000)",
        "labelEn": "Primary Cord (#000 stays in sulcus)",
        "noteFa": "کنترل رطوبت شیار لثوی که حین قالب‌گیری در محل باقی می‌ماند."
      },
      {
        "labelFa": "نخ رویی جانبی (#0/#1)",
        "labelEn": "Secondary Cord (removed prior to syringe)",
        "noteFa": "بازکردن افقی شیار؛ درست پیش از تزریق لایت‌بادی خارج می‌شود."
      },
      {
        "labelFa": "خط خاتمه نمایان",
        "labelEn": "Exposed Finish Line + 0.5mm beyond",
        "noteFa": "ثبت دقیق ۰.۵ میلی‌متر اپیکال‌تر از لبه تراش در قالب."
      }
    ],
    "relatedCategoryIds": [
      "cat-fixed-prosthodontics"
    ],
    "relatedTaskIds": [
      "fp-impressions-retraction-cord"
    ],
    "relatedGlossaryIds": [
      "gls-fp-01",
      "gls-fp-02",
      "gls-fp-03"
    ],
    "relatedQuestionIds": [
      "q-fp-06"
    ],
    "referenceIds": [
      "ref-shillingburg-4e",
      "ref-rosenstiel-6e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-fp-pfm",
    "slug": "fp-pfm",
    "domainId": "fixed-prosthodontics",
    "domainTitleFa": "پروتز ثابت",
    "domainTitleEn": "Fixed Prosthodontics Preparation",
    "titleFa": "ساختار لایه‌ای تاج فلز-سرامیک (PFM Coping & Porcelain)",
    "titleEn": "PFM Coping Cutback, Metal Collar & Porcelain Thickness",
    "descriptionFa": "کوپینگ فلزی ۰.۳–۰.۵ میلی‌متر، پرسلن اوپک و بادی ۱.۰–۱.۵ میلی‌متر و طوقه فلزی لینگوال",
    "imageId": "img-p5-svg-fp-pfm",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-fp-pfm-hs-coping",
        "labelFa": "کوپینگ آلیاژ فلزی (۰.۳–۰.۵mm)",
        "labelEn": "Metal Coping (0.3–0.5mm)",
        "xPercent": 46,
        "yPercent": 42,
        "descriptionFa": "تأمین استحکام خمشی و انطباق دقیق حاشیه‌ای."
      },
      {
        "id": "img-p5-svg-fp-pfm-hs-porcelain",
        "labelFa": "لایه پرسلن فلدسپاتیک (۱.۰–۱.۵mm)",
        "labelEn": "Feldspathic Porcelain Veneer",
        "xPercent": 32,
        "yPercent": 36,
        "descriptionFa": "نمای زیبایی در سطح باکال و اکلوزال با حمایت فلز زیرین."
      },
      {
        "id": "img-p5-svg-fp-pfm-hs-collar",
        "labelFa": "طوقه فلزی لینگوال",
        "labelEn": "Lingual Metal Collar / Island",
        "xPercent": 60,
        "yPercent": 54,
        "descriptionFa": "تراش محافظه‌کارتر چمفر در سمت پالاتال/لینگوال."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "کوپینگ آلیاژ فلزی (۰.۳–۰.۵mm)",
        "labelEn": "Metal Coping (0.3–0.5mm)",
        "noteFa": "تأمین استحکام خمشی و انطباق دقیق حاشیه‌ای."
      },
      {
        "labelFa": "لایه پرسلن فلدسپاتیک (۱.۰–۱.۵mm)",
        "labelEn": "Feldspathic Porcelain Veneer",
        "noteFa": "نمای زیبایی در سطح باکال و اکلوزال با حمایت فلز زیرین."
      },
      {
        "labelFa": "طوقه فلزی لینگوال",
        "labelEn": "Lingual Metal Collar / Island",
        "noteFa": "تراش محافظه‌کارتر چمفر در سمت پالاتال/لینگوال."
      }
    ],
    "relatedCategoryIds": [
      "cat-fixed-prosthodontics"
    ],
    "relatedTaskIds": [
      "fp-posterior-pfm-crown"
    ],
    "relatedGlossaryIds": [
      "gls-fp-01",
      "gls-fp-02",
      "gls-fp-03"
    ],
    "relatedQuestionIds": [
      "q-fp-05"
    ],
    "referenceIds": [
      "ref-shillingburg-4e",
      "ref-rosenstiel-6e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-cd-max",
    "slug": "cd-max",
    "domainId": "complete-denture",
    "domainTitleFa": "پروتز کامل",
    "domainTitleEn": "Complete Denture Prosthodontics",
    "titleFa": "لندمارک‌های آناتومیک فک بالای بی‌دندان و ناحیه پست‌دم",
    "titleEn": "Edentulous Maxillary Stress-Bearing & Seal Landmarks",
    "descriptionFa": "پاپی ثنایایی، روگای کامی، ریج باقیمانده، خط لرزان (Vibrating Line) و ناچ همولار",
    "imageId": "img-p5-svg-cd-max",
    "comparisonImageId": "img-p5-svg-cd-mand",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-cd-max-hs-papilla",
        "labelFa": "پاپی ثنایایی (Incisive Papilla)",
        "labelEn": "Incisive Papilla (Relief)",
        "xPercent": 50,
        "yPercent": 20,
        "descriptionFa": "محافظت از عصب و عروق نازوپالاتین با ریلیف و راهنمای چیدمان قدامی‌ها."
      },
      {
        "id": "img-p5-svg-cd-max-hs-ridge",
        "labelFa": "کرست ریج باقیمانده",
        "labelEn": "Residual Alveolar Ridge (Primary Stress)",
        "xPercent": 34,
        "yPercent": 34,
        "descriptionFa": "ناحیه اصلی تحمل‌کننده نیروی جونده در فک بالا."
      },
      {
        "id": "img-p5-svg-cd-max-hs-raphe",
        "labelFa": "رافه میانی کام (Midpalatine Raphe)",
        "labelEn": "Midpalatine Raphe (Relief)",
        "xPercent": 50,
        "yPercent": 40,
        "descriptionFa": "مخاط نازک روی درز استخوانی که نیازمند ریلیف است."
      },
      {
        "id": "img-p5-svg-cd-max-hs-hamular",
        "labelFa": "ناچ همولار",
        "labelEn": "Hamular Notch",
        "xPercent": 32,
        "yPercent": 60,
        "descriptionFa": "فرورفتگی خلفی توبروزیتی برای ختم ایمن و سیل خلفی دنچر."
      },
      {
        "id": "img-p5-svg-cd-max-hs-vibrating",
        "labelFa": "خط لرزان و پست‌دم (PPS)",
        "labelEn": "Vibrating Line / Posterior Palatal Seal",
        "xPercent": 50,
        "yPercent": 60,
        "descriptionFa": "مرز بین کام سخت و نرم برای ایجاد سیل محیطی انتهایی."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "پاپی ثنایایی (Incisive Papilla)",
        "labelEn": "Incisive Papilla (Relief)",
        "noteFa": "محافظت از عصب و عروق نازوپالاتین با ریلیف و راهنمای چیدمان قدامی‌ها."
      },
      {
        "labelFa": "کرست ریج باقیمانده",
        "labelEn": "Residual Alveolar Ridge (Primary Stress)",
        "noteFa": "ناحیه اصلی تحمل‌کننده نیروی جونده در فک بالا."
      },
      {
        "labelFa": "رافه میانی کام (Midpalatine Raphe)",
        "labelEn": "Midpalatine Raphe (Relief)",
        "noteFa": "مخاط نازک روی درز استخوانی که نیازمند ریلیف است."
      },
      {
        "labelFa": "ناچ همولار",
        "labelEn": "Hamular Notch",
        "noteFa": "فرورفتگی خلفی توبروزیتی برای ختم ایمن و سیل خلفی دنچر."
      },
      {
        "labelFa": "خط لرزان و پست‌دم (PPS)",
        "labelEn": "Vibrating Line / Posterior Palatal Seal",
        "noteFa": "مرز بین کام سخت و نرم برای ایجاد سیل محیطی انتهایی."
      }
    ],
    "relatedCategoryIds": [
      "cat-complete-denture"
    ],
    "relatedTaskIds": [
      "cd-anatomy-primary-cast"
    ],
    "relatedGlossaryIds": [
      "gls-cd-01",
      "gls-cd-02",
      "gls-cd-03"
    ],
    "relatedQuestionIds": [
      "q-cd-01"
    ],
    "referenceIds": [
      "ref-zarb-boucher-13e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-cd-mand",
    "slug": "cd-mand",
    "domainId": "complete-denture",
    "domainTitleFa": "پروتز کامل",
    "domainTitleEn": "Complete Denture Prosthodontics",
    "titleFa": "لندمارک‌های آناتومیک فک پایین بی‌دندان (Buccal Shelf & Retromolar Pad)",
    "titleEn": "Edentulous Mandibular Landmarks & Primary Stress Area",
    "descriptionFa": "بخش باکال شلف (ناحیه اصلی تحمل فشار فک پایین)، رترامولار پد و ریدج میلوهایوئید",
    "imageId": "img-p5-svg-cd-mand",
    "comparisonImageId": "img-p5-svg-cd-max",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-cd-mand-hs-bshelf",
        "labelFa": "باکال شلف (Buccal Shelf)",
        "labelEn": "Buccal Shelf (Primary Support)",
        "xPercent": 30,
        "yPercent": 48,
        "descriptionFa": "صفحه استخوان کورتیکال افقی عمود بر نیروهای جونده؛ تکیه‌گاه اصلی دنچر پایین."
      },
      {
        "id": "img-p5-svg-cd-mand-hs-retropad",
        "labelFa": "رترامولار پد (Retromolar Pad)",
        "labelEn": "Retromolar Pad",
        "xPercent": 27,
        "yPercent": 64,
        "descriptionFa": "بالشتک بافت نرم خلفی که بیس دنچر باید ۲/۳ آن را برای سیل بپوشاند."
      },
      {
        "id": "img-p5-svg-cd-mand-hs-mylohyoid",
        "labelFa": "خط میلوهایوئید (Mylohyoid Ridge)",
        "labelEn": "Mylohyoid Ridge",
        "xPercent": 64,
        "yPercent": 50,
        "descriptionFa": "تیغه تیز داخلی که در صورت برجستگی نیاز به ریلیف و تنظیم فلنج لینگوال دارد."
      },
      {
        "id": "img-p5-svg-cd-mand-hs-frenum",
        "labelFa": "فرنوم لینگوال و لبیال",
        "labelEn": "Lingual / Labial Frenum Clearance",
        "xPercent": 50,
        "yPercent": 28,
        "descriptionFa": "ثبت عمق عملکردی در بوردر مولدینگ برای جلوگیری از لقی دنچر."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "باکال شلف (Buccal Shelf)",
        "labelEn": "Buccal Shelf (Primary Support)",
        "noteFa": "صفحه استخوان کورتیکال افقی عمود بر نیروهای جونده؛ تکیه‌گاه اصلی دنچر پایین."
      },
      {
        "labelFa": "رترامولار پد (Retromolar Pad)",
        "labelEn": "Retromolar Pad",
        "noteFa": "بالشتک بافت نرم خلفی که بیس دنچر باید ۲/۳ آن را برای سیل بپوشاند."
      },
      {
        "labelFa": "خط میلوهایوئید (Mylohyoid Ridge)",
        "labelEn": "Mylohyoid Ridge",
        "noteFa": "تیغه تیز داخلی که در صورت برجستگی نیاز به ریلیف و تنظیم فلنج لینگوال دارد."
      },
      {
        "labelFa": "فرنوم لینگوال و لبیال",
        "labelEn": "Lingual / Labial Frenum Clearance",
        "noteFa": "ثبت عمق عملکردی در بوردر مولدینگ برای جلوگیری از لقی دنچر."
      }
    ],
    "relatedCategoryIds": [
      "cat-complete-denture"
    ],
    "relatedTaskIds": [
      "cd-posterior-palatal-seal"
    ],
    "relatedGlossaryIds": [
      "gls-cd-01",
      "gls-cd-02",
      "gls-cd-03"
    ],
    "relatedQuestionIds": [
      "q-cd-03"
    ],
    "referenceIds": [
      "ref-zarb-boucher-13e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-cd-facebow",
    "slug": "cd-facebow",
    "domainId": "complete-denture",
    "domainTitleFa": "پروتز کامل",
    "domainTitleEn": "Complete Denture Prosthodontics",
    "titleFa": "ثبت قوس چهره‌ای (Facebow) و مانتینگ روی آرتیکولاتور نیمه‌تنظیم‌شونده",
    "titleEn": "Facebow Transfer & Semi-Adjustable Articulator Mounting",
    "descriptionFa": "انتقال موقعیت سه‌بعدی فک بالا نسبت به محور لولایی کندیلی و صفحه افقی مرجع (Frankfort / Axis-Orbital)",
    "imageId": "img-p5-svg-cd-facebow",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-cd-facebow-hs-condyle",
        "labelFa": "پین‌های کندیلی و محور لولایی",
        "labelEn": "Condylar Rods & Hinge Axis",
        "xPercent": 68,
        "yPercent": 26,
        "descriptionFa": "ثبت مرکز چرخش اولیه فک پایین در مفصل TMJ."
      },
      {
        "id": "img-p5-svg-cd-facebow-hs-nasion",
        "labelFa": "رجیستر قدامی (Nasion / Orbital)",
        "labelEn": "Third Point Reference (Nasion)",
        "xPercent": 34,
        "yPercent": 22,
        "descriptionFa": "تعیین صفحه مرجع افقی جهت زاویه دقیق پلان اکلوزال."
      },
      {
        "id": "img-p5-svg-cd-facebow-hs-bitefork",
        "labelFa": "چنگک اکلوزال (Bitefork)",
        "labelEn": "Occlusal Bitefork",
        "xPercent": 36,
        "yPercent": 48,
        "descriptionFa": "اتصال با ریم موم یا سیلیکون ثبت بایت به قوس ماگزیلا."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "پین‌های کندیلی و محور لولایی",
        "labelEn": "Condylar Rods & Hinge Axis",
        "noteFa": "ثبت مرکز چرخش اولیه فک پایین در مفصل TMJ."
      },
      {
        "labelFa": "رجیستر قدامی (Nasion / Orbital)",
        "labelEn": "Third Point Reference (Nasion)",
        "noteFa": "تعیین صفحه مرجع افقی جهت زاویه دقیق پلان اکلوزال."
      },
      {
        "labelFa": "چنگک اکلوزال (Bitefork)",
        "labelEn": "Occlusal Bitefork",
        "noteFa": "اتصال با ریم موم یا سیلیکون ثبت بایت به قوس ماگزیلا."
      }
    ],
    "relatedCategoryIds": [
      "cat-complete-denture"
    ],
    "relatedTaskIds": [
      "cd-facebow-articulator-mounting"
    ],
    "relatedGlossaryIds": [
      "gls-cd-01",
      "gls-cd-02",
      "gls-cd-03"
    ],
    "relatedQuestionIds": [
      "q-cd-05"
    ],
    "referenceIds": [
      "ref-zarb-boucher-13e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-cd-balanced",
    "slug": "cd-balanced",
    "domainId": "complete-denture",
    "domainTitleFa": "پروتز کامل",
    "domainTitleEn": "Complete Denture Prosthodontics",
    "titleFa": "اکلوژن متعادل دوطرفه در چیدمان دندان‌های کامل",
    "titleEn": "Bilateral Balanced Occlusion (Working, Balancing & Protrusive)",
    "descriptionFa": "ایجاد تماس هم‌زمان در سمت کار و تعادل حین حرکات طرفی برای ثبات دنچر و پیشگیری از واژگونی",
    "imageId": "img-p5-svg-cd-balanced",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-cd-balanced-hs-working",
        "labelFa": "تماس سمت کار (Working Side)",
        "labelEn": "Working Side Contact",
        "xPercent": 32,
        "yPercent": 45,
        "descriptionFa": "تماس باکال-باکال و لینگوال-لینگوال هم‌زمان جهت پخش یکنواخت نیرو."
      },
      {
        "id": "img-p5-svg-cd-balanced-hs-balancing",
        "labelFa": "تماس سمت تعادل (Balancing Side)",
        "labelEn": "Balancing Side Contact",
        "xPercent": 68,
        "yPercent": 45,
        "descriptionFa": "تماس کاسپ پالاتال بالا با شیب داخلی کاسپ باکال پایین جهت تثبیت بیس."
      },
      {
        "id": "img-p5-svg-cd-balanced-hs-spee",
        "labelFa": "قوس جبرانی اسپه و ویلسون",
        "labelEn": "Compensating Curve (Spee/Wilson)",
        "xPercent": 50,
        "yPercent": 60,
        "descriptionFa": "خنثی‌سازی پدیده کریستنسن (جداشدن خلفی حین جلوآوردن فک)."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "تماس سمت کار (Working Side)",
        "labelEn": "Working Side Contact",
        "noteFa": "تماس باکال-باکال و لینگوال-لینگوال هم‌زمان جهت پخش یکنواخت نیرو."
      },
      {
        "labelFa": "تماس سمت تعادل (Balancing Side)",
        "labelEn": "Balancing Side Contact",
        "noteFa": "تماس کاسپ پالاتال بالا با شیب داخلی کاسپ باکال پایین جهت تثبیت بیس."
      },
      {
        "labelFa": "قوس جبرانی اسپه و ویلسون",
        "labelEn": "Compensating Curve (Spee/Wilson)",
        "noteFa": "خنثی‌سازی پدیده کریستنسن (جداشدن خلفی حین جلوآوردن فک)."
      }
    ],
    "relatedCategoryIds": [
      "cat-complete-denture"
    ],
    "relatedTaskIds": [
      "cd-balanced-occlusion-setup"
    ],
    "relatedGlossaryIds": [
      "gls-cd-01",
      "gls-cd-02",
      "gls-cd-03"
    ],
    "relatedQuestionIds": [
      "q-cd-06"
    ],
    "referenceIds": [
      "ref-zarb-boucher-13e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-rpd-kennedy",
    "slug": "rpd-kennedy",
    "domainId": "removable-partial-denture",
    "domainTitleFa": "پروتز پارسیل متحرک",
    "domainTitleEn": "RPD Design & Surveying",
    "titleFa": "طبقه‌بندی چهارگانه کندی (Kennedy Class I–IV) و قوانین اپل‌گیت",
    "titleEn": "Kennedy Classification I–IV Edentulous Arches",
    "descriptionFa": "کلاس I دوطرفه انتهای آزاد، کلاس II یک‌طرفه انتهای آزاد، کلاس III بین‌دندانی محدود و کلاس IV قدامی عبوری از خط وسط",
    "imageId": "img-p5-svg-rpd-kennedy",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-rpd-kennedy-hs-k1",
        "labelFa": "کلاس I (دوطرفه انتهای آزاد)",
        "labelEn": "Class I (Bilateral Distal Extension)",
        "xPercent": 28,
        "yPercent": 28,
        "descriptionFa": "ناحیه بی‌دندانی در خلف دندان‌های باقیمانده در هر دو سمت؛ حمایت مختلط دندان-مخاط."
      },
      {
        "id": "img-p5-svg-rpd-kennedy-hs-k2",
        "labelFa": "کلاس II (یک‌طرفه انتهای آزاد)",
        "labelEn": "Class II (Unilateral Distal Extension)",
        "xPercent": 72,
        "yPercent": 28,
        "descriptionFa": "بی‌دندانی خلفی بدون دندان پایه دیستال در یک سمت قوس."
      },
      {
        "id": "img-p5-svg-rpd-kennedy-hs-k3",
        "labelFa": "کلاس III (محدود بین‌دندانی)",
        "labelEn": "Class III (Tooth-Supported Bounded)",
        "xPercent": 28,
        "yPercent": 60,
        "descriptionFa": "حمایت کامل دندانی با اباتمنت در قدام و خلف فضای بی‌دندانی."
      },
      {
        "id": "img-p5-svg-rpd-kennedy-hs-k4",
        "labelFa": "کلاس IV (قدامی عبوری از میدلاین)",
        "labelEn": "Class IV (Anterior Crossing Midline)",
        "xPercent": 72,
        "yPercent": 60,
        "descriptionFa": "فضای واحد قدامی عبوری از خط وسط؛ بر اساس قوانین اپل‌گیت Modification ندارد."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "کلاس I (دوطرفه انتهای آزاد)",
        "labelEn": "Class I (Bilateral Distal Extension)",
        "noteFa": "ناحیه بی‌دندانی در خلف دندان‌های باقیمانده در هر دو سمت؛ حمایت مختلط دندان-مخاط."
      },
      {
        "labelFa": "کلاس II (یک‌طرفه انتهای آزاد)",
        "labelEn": "Class II (Unilateral Distal Extension)",
        "noteFa": "بی‌دندانی خلفی بدون دندان پایه دیستال در یک سمت قوس."
      },
      {
        "labelFa": "کلاس III (محدود بین‌دندانی)",
        "labelEn": "Class III (Tooth-Supported Bounded)",
        "noteFa": "حمایت کامل دندانی با اباتمنت در قدام و خلف فضای بی‌دندانی."
      },
      {
        "labelFa": "کلاس IV (قدامی عبوری از میدلاین)",
        "labelEn": "Class IV (Anterior Crossing Midline)",
        "noteFa": "فضای واحد قدامی عبوری از خط وسط؛ بر اساس قوانین اپل‌گیت Modification ندارد."
      }
    ],
    "relatedCategoryIds": [
      "cat-removable-partial-denture"
    ],
    "relatedTaskIds": [
      "rpd-kennedy-surveying"
    ],
    "relatedGlossaryIds": [
      "gls-rpd-01",
      "gls-rpd-02",
      "gls-rpd-03"
    ],
    "relatedQuestionIds": [
      "q-rpd-01",
      "q-rpd-05"
    ],
    "referenceIds": [
      "ref-mccracken-13e",
      "ref-stewart-4e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-rpd-surveyor",
    "slug": "rpd-surveyor",
    "domainId": "removable-partial-denture",
    "domainTitleFa": "پروتز پارسیل متحرک",
    "domainTitleEn": "RPD Design & Surveying",
    "titleFa": "تحلیل کست با سرویور نی و گیج آندرکات ۰.۰۱ اینچ",
    "titleEn": "Dental Surveyor Analysis, Survey Line & 0.01\" Undercut Gauge",
    "descriptionFa": "تعیین خط تحدب (Height of Contour) با مداد سروی و موقعیت‌یابی نوک انعطاف‌پذیر کلاسپ زیر خط سرو",
    "imageId": "img-p5-svg-rpd-surveyor",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-rpd-surveyor-hs-rod",
        "labelFa": "میله عمودی سرویور",
        "labelEn": "Vertical Analyzing / Carbon Rod",
        "xPercent": 40,
        "yPercent": 25,
        "descriptionFa": "موازی با مسیر انتخابی نشست و خروج پروتز حرکت می‌کند."
      },
      {
        "id": "img-p5-svg-rpd-surveyor-hs-sline",
        "labelFa": "خط سرو (Height of Contour)",
        "labelEn": "Survey Line",
        "xPercent": 52,
        "yPercent": 42,
        "descriptionFa": "بیشترین برجستگی تاج؛ بازوی متقابل (Reciprocal) بالا یا روی خط قرار می‌گیرد."
      },
      {
        "id": "img-p5-svg-rpd-surveyor-hs-undercut",
        "labelFa": "ناحیه آندرکات ۰.۰۱ اینچ",
        "labelEn": "Retentive Terminal Undercut (0.01\")",
        "xPercent": 46,
        "yPercent": 55,
        "descriptionFa": "محل نشست یک‌سوم انتهایی بازوی گیرنده کلاسپ کروم-کبالت."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "میله عمودی سرویور",
        "labelEn": "Vertical Analyzing / Carbon Rod",
        "noteFa": "موازی با مسیر انتخابی نشست و خروج پروتز حرکت می‌کند."
      },
      {
        "labelFa": "خط سرو (Height of Contour)",
        "labelEn": "Survey Line",
        "noteFa": "بیشترین برجستگی تاج؛ بازوی متقابل (Reciprocal) بالا یا روی خط قرار می‌گیرد."
      },
      {
        "labelFa": "ناحیه آندرکات ۰.۰۱ اینچ",
        "labelEn": "Retentive Terminal Undercut (0.01\")",
        "noteFa": "محل نشست یک‌سوم انتهایی بازوی گیرنده کلاسپ کروم-کبالت."
      }
    ],
    "relatedCategoryIds": [
      "cat-removable-partial-denture"
    ],
    "relatedTaskIds": [
      "rpd-clasp-assembly-selection"
    ],
    "relatedGlossaryIds": [
      "gls-rpd-01",
      "gls-rpd-02",
      "gls-rpd-03"
    ],
    "relatedQuestionIds": [
      "q-rpd-04",
      "q-rpd-06"
    ],
    "referenceIds": [
      "ref-mccracken-13e",
      "ref-stewart-4e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-rpd-connectors",
    "slug": "rpd-connectors",
    "domainId": "removable-partial-denture",
    "domainTitleFa": "پروتز پارسیل متحرک",
    "domainTitleEn": "RPD Design & Surveying",
    "titleFa": "طراحی متصل‌کننده‌های اصلی (لینگوال بار، لینگوال پلیت و پالاتال استرپ)",
    "titleEn": "Mandibular Lingual Bar Clearance & Maxillary Major Connectors",
    "descriptionFa": "رعایت حداقل ۳–۴ میلی‌متر فاصله لبه فوقانی لینگوال بار تا حاشیه لثه آزاد و ۵ میلی‌متر ارتفاع بار",
    "imageId": "img-p5-svg-rpd-connectors",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-rpd-connectors-hs-lbar",
        "labelFa": "لینگوال بار (حداقل ۸ mm عمق کف دهان)",
        "labelEn": "Lingual Bar (3–4mm Gingival Clearance)",
        "xPercent": 32,
        "yPercent": 52,
        "descriptionFa": "مناسب در صورت وجود ≥۸ میلی‌متر فاصله بین حاشیه لثه و کف دهان عملکردی."
      },
      {
        "id": "img-p5-svg-rpd-connectors-hs-lplate",
        "labelFa": "لینگوال پلیت (کمتر از ۸ mm فضا)",
        "labelEn": "Linguoplate (Closed Gingival Extension)",
        "xPercent": 68,
        "yPercent": 52,
        "descriptionFa": "استفاده در حضور توروس، یا عمق کم کف دهان و نیاز به اسپلینت قدامی."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "لینگوال بار (حداقل ۸ mm عمق کف دهان)",
        "labelEn": "Lingual Bar (3–4mm Gingival Clearance)",
        "noteFa": "مناسب در صورت وجود ≥۸ میلی‌متر فاصله بین حاشیه لثه و کف دهان عملکردی."
      },
      {
        "labelFa": "لینگوال پلیت (کمتر از ۸ mm فضا)",
        "labelEn": "Linguoplate (Closed Gingival Extension)",
        "noteFa": "استفاده در حضور توروس، یا عمق کم کف دهان و نیاز به اسپلینت قدامی."
      }
    ],
    "relatedCategoryIds": [
      "cat-removable-partial-denture"
    ],
    "relatedTaskIds": [
      "rpd-major-connectors-selection"
    ],
    "relatedGlossaryIds": [
      "gls-rpd-01",
      "gls-rpd-02",
      "gls-rpd-03"
    ],
    "relatedQuestionIds": [
      "q-rpd-02",
      "q-rpd-08"
    ],
    "referenceIds": [
      "ref-mccracken-13e",
      "ref-stewart-4e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-rpd-rest",
    "slug": "rpd-rest",
    "domainId": "removable-partial-denture",
    "domainTitleFa": "پروتز پارسیل متحرک",
    "domainTitleEn": "RPD Design & Surveying",
    "titleFa": "هندسه قاشقی‌شکل رست‌سیت اکلوزال و زاویه کمتر از ۹۰ درجه",
    "titleEn": "Spoon-Shaped Occlusal Rest Seat Geometry (<90° Floor Angle)",
    "descriptionFa": "پهنای ۱/۳ بعد باکولینگوال، عمق ۱.۵ میلی‌متر روی مارجینال ریج و شیب داخلی کمتر از ۹۰ درجه به سمت مرکز دندان",
    "imageId": "img-p5-svg-rpd-rest",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-rpd-rest-hs-angle",
        "labelFa": "زاویه < ۹۰ درجه با متصل‌کننده فرعی",
        "labelEn": "<90° Floor-to-Minor Connector Angle",
        "xPercent": 48,
        "yPercent": 46,
        "descriptionFa": "هدایت نیروهای اکلوزال هم‌راستا با محور طولی اباتمنت و جلوگیری از سر خوردن پروتز."
      },
      {
        "id": "img-p5-svg-rpd-rest-hs-depth",
        "labelFa": "عمق ۱.۰–۱.۵ mm مارجینال ریج",
        "labelEn": "1.5mm Marginal Ridge Reduction",
        "xPercent": 34,
        "yPercent": 36,
        "descriptionFa": "حفظ مقاومت فلز رست بدون تداخل با کاسپ مقابل."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "زاویه < ۹۰ درجه با متصل‌کننده فرعی",
        "labelEn": "<90° Floor-to-Minor Connector Angle",
        "noteFa": "هدایت نیروهای اکلوزال هم‌راستا با محور طولی اباتمنت و جلوگیری از سر خوردن پروتز."
      },
      {
        "labelFa": "عمق ۱.۰–۱.۵ mm مارجینال ریج",
        "labelEn": "1.5mm Marginal Ridge Reduction",
        "noteFa": "حفظ مقاومت فلز رست بدون تداخل با کاسپ مقابل."
      }
    ],
    "relatedCategoryIds": [
      "cat-removable-partial-denture"
    ],
    "relatedTaskIds": [
      "rpd-rest-seat-preparation"
    ],
    "relatedGlossaryIds": [
      "gls-rpd-01",
      "gls-rpd-02",
      "gls-rpd-03"
    ],
    "relatedQuestionIds": [
      "q-rpd-03"
    ],
    "referenceIds": [
      "ref-mccracken-13e",
      "ref-stewart-4e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-perio-gracey",
    "slug": "perio-gracey",
    "domainId": "periodontics",
    "domainTitleFa": "پریودنتیکس",
    "domainTitleEn": "Periodontal Instrumentation",
    "titleFa": "زوایای کاربردی کورت گریسی (۰° ورود، ۷۰–۸۰° اسکیلینگ، >۹۰° تروما)",
    "titleEn": "Gracey Curette Blade-to-Tooth Angulation (0° vs 70° vs >90°)",
    "descriptionFa": "زاویه ۰° هنگام ورود به پاکت، زاویه کاری ۷۰ تا ۸۰° با ساقه انتهایی موازی ریشه و خطر جراحت لثه در زاویه >۹۰°",
    "imageId": "img-p5-svg-perio-gracey",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-perio-gracey-hs-insert",
        "labelFa": "ورود به پاکت (۰ تا ۲۰ درجه)",
        "labelEn": "0° Pocket Insertion",
        "xPercent": 25,
        "yPercent": 45,
        "descriptionFa": "بسته‌نگه‌داشتن لبه تیغه برای پیشگیری از آسیب اپیتلیوم اتصالی هنگام 진입."
      },
      {
        "id": "img-p5-svg-perio-gracey-hs-work",
        "labelFa": "زاویه کاری ایده‌آل (۷۰–۸۰°)",
        "labelEn": "70–80° Scaling Angulation",
        "xPercent": 52,
        "yPercent": 45,
        "descriptionFa": "بهینه‌ترین زاویه برش جرم با حداقل آسیب به سمانتوم."
      },
      {
        "id": "img-p5-svg-perio-gracey-hs-trauma",
        "labelFa": "زاویه باز (>۹۰° خطر کورتاژ بافت نرم)",
        "labelEn": ">90° Soft-Tissue Trauma Risk",
        "xPercent": 78,
        "yPercent": 45,
        "descriptionFa": "لبه فعال مقابل به جای دندان با دیواره پاکت لثه‌ای درگیر می‌شود."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "ورود به پاکت (۰ تا ۲۰ درجه)",
        "labelEn": "0° Pocket Insertion",
        "noteFa": "بسته‌نگه‌داشتن لبه تیغه برای پیشگیری از آسیب اپیتلیوم اتصالی هنگام 진입."
      },
      {
        "labelFa": "زاویه کاری ایده‌آل (۷۰–۸۰°)",
        "labelEn": "70–80° Scaling Angulation",
        "noteFa": "بهینه‌ترین زاویه برش جرم با حداقل آسیب به سمانتوم."
      },
      {
        "labelFa": "زاویه باز (>۹۰° خطر کورتاژ بافت نرم)",
        "labelEn": ">90° Soft-Tissue Trauma Risk",
        "noteFa": "لبه فعال مقابل به جای دندان با دیواره پاکت لثه‌ای درگیر می‌شود."
      }
    ],
    "relatedCategoryIds": [
      "cat-periodontics"
    ],
    "relatedTaskIds": [
      "perio-hand-scaling-curettes"
    ],
    "relatedGlossaryIds": [
      "gls-perio-01",
      "gls-perio-02",
      "gls-perio-03"
    ],
    "relatedQuestionIds": [
      "q-perio-02",
      "q-perio-08"
    ],
    "referenceIds": [
      "ref-carranza-13e",
      "ref-lindhe-7e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-perio-probe",
    "slug": "perio-probe",
    "domainId": "periodontics",
    "domainTitleFa": "پریودنتیکس",
    "domainTitleEn": "Periodontal Instrumentation",
    "titleFa": "ثبت عمق پاکت (PD)، از دست‌رفتن چسبندگی (CAL) و درگیری فورکیشن",
    "titleEn": "6-Point Probing Depth (PD) vs Clinical Attachment Loss (CAL)",
    "descriptionFa": "اندازه‌گیری ۶ نقطه حول هر دندان و اندازه‌گیری از CEJ به کف پاکت با پروب مدرج و پروب فورکیشن نبرز",
    "imageId": "img-p5-svg-perio-probe",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-perio-probe-hs-pd",
        "labelFa": "عمق پاکت (حاشیه لثه تا کف شیار)",
        "labelEn": "Probing Depth (GM to Base)",
        "xPercent": 34,
        "yPercent": 42,
        "descriptionFa": "سنجش با فشار ملایم ۱۵–۲۰ گرم موازی با محور عمودی ریشه."
      },
      {
        "id": "img-p5-svg-perio-probe-hs-cal",
        "labelFa": "چسبندگی از دست‌رفته (CEJ تا کف)",
        "labelEn": "Clinical Attachment Loss (CEJ to Base)",
        "xPercent": 42,
        "yPercent": 52,
        "descriptionFa": "شاخص واقعی تخریب پریودنتال مستقل از تورم یا تحلیل لثه."
      },
      {
        "id": "img-p5-svg-perio-probe-hs-furc",
        "labelFa": "درجه فورکیشن (پروب نبرز)",
        "labelEn": "Nabers Furcation Class I–III",
        "xPercent": 68,
        "yPercent": 58,
        "descriptionFa": "نفوذ افقی پروب خمیده بین ریشه‌های مولر (کلاس I <3mm، II بن‌بست >3mm، III عبوری کامل)."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "عمق پاکت (حاشیه لثه تا کف شیار)",
        "labelEn": "Probing Depth (GM to Base)",
        "noteFa": "سنجش با فشار ملایم ۱۵–۲۰ گرم موازی با محور عمودی ریشه."
      },
      {
        "labelFa": "چسبندگی از دست‌رفته (CEJ تا کف)",
        "labelEn": "Clinical Attachment Loss (CEJ to Base)",
        "noteFa": "شاخص واقعی تخریب پریودنتال مستقل از تورم یا تحلیل لثه."
      },
      {
        "labelFa": "درجه فورکیشن (پروب نبرز)",
        "labelEn": "Nabers Furcation Class I–III",
        "noteFa": "نفوذ افقی پروب خمیده بین ریشه‌های مولر (کلاس I <3mm، II بن‌بست >3mm، III عبوری کامل)."
      }
    ],
    "relatedCategoryIds": [
      "cat-periodontics"
    ],
    "relatedTaskIds": [
      "perio-furcation-mobility-assessment"
    ],
    "relatedGlossaryIds": [
      "gls-perio-01",
      "gls-perio-02",
      "gls-perio-03"
    ],
    "relatedQuestionIds": [
      "q-perio-04"
    ],
    "referenceIds": [
      "ref-carranza-13e",
      "ref-lindhe-7e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-perio-sharp",
    "slug": "perio-sharp",
    "domainId": "instruments-burs",
    "domainTitleFa": "ابزارها و فرزهای پره‌کلینیک",
    "domainTitleEn": "Preclinical Instruments & Burs",
    "titleFa": "اصول تیزکردن کورت روی سنگ آرکانزاس (زاویه ۱۰۰ تا ۱۱۰ درجه)",
    "titleEn": "Instrument Sharpening Geometry (100–110° Stone-to-Face)",
    "descriptionFa": "نگه‌داشتن صفحه رویی تیغه موازی با افق و تماس سنگ با زاویه ۱۰۵ درجه برای حفظ زاویه داخلی ۷۰–۸۰ درجه تیغه",
    "imageId": "img-p5-svg-perio-sharp",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-perio-sharp-hs-face",
        "labelFa": "صفحه تیغه افقی (ساعت ۱۲)",
        "labelEn": "Horizontal Blade Face (12:00)",
        "xPercent": 45,
        "yPercent": 42,
        "descriptionFa": "ساقه انتهایی و صفحه برش طوری قرار می‌گیرند که صورت تیغه موازی میز باشد."
      },
      {
        "id": "img-p5-svg-perio-sharp-hs-stone",
        "labelFa": "زاویه سنگ ۱۰۰–۱۱۰° با صورت تیغه",
        "labelEn": "100–110° Stone-to-Face Angle",
        "xPercent": 60,
        "yPercent": 35,
        "descriptionFa": "متمم زاویه درونی ۷۰–۸۰ درجه لبه برنده کورت؛ حرکت یکنواخت به سمت پایین."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "صفحه تیغه افقی (ساعت ۱۲)",
        "labelEn": "Horizontal Blade Face (12:00)",
        "noteFa": "ساقه انتهایی و صفحه برش طوری قرار می‌گیرند که صورت تیغه موازی میز باشد."
      },
      {
        "labelFa": "زاویه سنگ ۱۰۰–۱۱۰° با صورت تیغه",
        "labelEn": "100–110° Stone-to-Face Angle",
        "noteFa": "متمم زاویه درونی ۷۰–۸۰ درجه لبه برنده کورت؛ حرکت یکنواخت به سمت پایین."
      }
    ],
    "relatedCategoryIds": [
      "cat-periodontics"
    ],
    "relatedTaskIds": [
      "perio-instrument-sharpening"
    ],
    "relatedGlossaryIds": [
      "gls-perio-01",
      "gls-perio-02",
      "gls-perio-03"
    ],
    "relatedQuestionIds": [
      "q-perio-05"
    ],
    "referenceIds": [
      "ref-carranza-13e",
      "ref-lindhe-7e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-os-flaps",
    "slug": "os-flaps",
    "domainId": "oral-surgery",
    "domainTitleFa": "جراحی دهان",
    "domainTitleEn": "Oral Surgery & Suturing",
    "titleFa": "انواع طراحی فلاپ موکوپریوستئال (Envelope, Triangular, Trapezoidal)",
    "titleEn": "Mucoperiosteal Flap Designs & Vascular Base Width",
    "descriptionFa": "حفظ قاعده پهن‌تر از راس در فلاپ جهت خون‌رسانی و قراردادن لبه بخیه روی استخوان سالم",
    "imageId": "img-p5-svg-os-flaps",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-os-flaps-hs-env",
        "labelFa": "فلاپ پاکتی (Envelope)",
        "labelEn": "Envelope Flap (Sulcular Only)",
        "xPercent": 22,
        "yPercent": 42,
        "descriptionFa": "فاقد برش آزادکننده عمودی؛ تغذیه عالی ولی دسترسی اپیکال محدود."
      },
      {
        "id": "img-p5-svg-os-flaps-hs-tri",
        "labelFa": "فلاپ مثلثی (یک رلیز عمودی)",
        "labelEn": "Triangular Flap (1 Vertical Release)",
        "xPercent": 50,
        "yPercent": 42,
        "descriptionFa": "برش عمودی مزیال با زاویه منفرجه برای قاعده پهن و پرهیز از بریدن پاپی بین‌دندانی."
      },
      {
        "id": "img-p5-svg-os-flaps-hs-trap",
        "labelFa": "فلاپ ذوزنقه‌ای (دو رلیز واگرا)",
        "labelEn": "Trapezoidal Flap (Broad Base)",
        "xPercent": 78,
        "yPercent": 42,
        "descriptionFa": "قاعده همیشه پهن‌تر از راس برای جلوگیری از نکروز نوک فلاپ."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "فلاپ پاکتی (Envelope)",
        "labelEn": "Envelope Flap (Sulcular Only)",
        "noteFa": "فاقد برش آزادکننده عمودی؛ تغذیه عالی ولی دسترسی اپیکال محدود."
      },
      {
        "labelFa": "فلاپ مثلثی (یک رلیز عمودی)",
        "labelEn": "Triangular Flap (1 Vertical Release)",
        "noteFa": "برش عمودی مزیال با زاویه منفرجه برای قاعده پهن و پرهیز از بریدن پاپی بین‌دندانی."
      },
      {
        "labelFa": "فلاپ ذوزنقه‌ای (دو رلیز واگرا)",
        "labelEn": "Trapezoidal Flap (Broad Base)",
        "noteFa": "قاعده همیشه پهن‌تر از راس برای جلوگیری از نکروز نوک فلاپ."
      }
    ],
    "relatedCategoryIds": [
      "cat-oral-surgery"
    ],
    "relatedTaskIds": [
      "os-flap-design-elevation"
    ],
    "relatedGlossaryIds": [
      "gls-os-01",
      "gls-os-02",
      "gls-os-03"
    ],
    "relatedQuestionIds": [
      "q-os-03"
    ],
    "referenceIds": [
      "ref-hupp-7e",
      "ref-malamed-7e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-os-elevator",
    "slug": "os-elevator",
    "domainId": "oral-surgery",
    "domainTitleFa": "جراحی دهان",
    "domainTitleEn": "Oral Surgery & Suturing",
    "titleFa": "بیومکانیک الواتور (گوه، اهرم و چرخ‌ومحور) و تکیه‌گاه استخوانی",
    "titleEn": "Dental Elevator Mechanics (Wedge, Lever & Alveolar Fulcrum)",
    "descriptionFa": "تکیه‌گاه همواره روی کرست استخوان آلوئولار است؛ تکیه دادن به دندان مجاور خطای بحرانی است",
    "imageId": "img-p5-svg-os-elevator",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-os-elevator-hs-fulcrum",
        "labelFa": "تکیه‌گاه روی استخوان آلوئولار",
        "labelEn": "Alveolar Crest Fulcrum (Safe)",
        "xPercent": 45,
        "yPercent": 52,
        "descriptionFa": "جلوگیری از لقی یا خارج‌شدن ناخواسته دندان سالم مجاور."
      },
      {
        "id": "img-p5-svg-os-elevator-hs-wedge",
        "labelFa": "حرکت گوه‌ای (Wedge) بین ریشه و استخوان",
        "labelEn": "Apical Wedge Action",
        "xPercent": 54,
        "yPercent": 42,
        "descriptionFa": "گشاد کردن حفره و رانش ریشه به سمت کرونال."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "تکیه‌گاه روی استخوان آلوئولار",
        "labelEn": "Alveolar Crest Fulcrum (Safe)",
        "noteFa": "جلوگیری از لقی یا خارج‌شدن ناخواسته دندان سالم مجاور."
      },
      {
        "labelFa": "حرکت گوه‌ای (Wedge) بین ریشه و استخوان",
        "labelEn": "Apical Wedge Action",
        "noteFa": "گشاد کردن حفره و رانش ریشه به سمت کرونال."
      }
    ],
    "relatedCategoryIds": [
      "cat-oral-surgery"
    ],
    "relatedTaskIds": [
      "os-elevator-luxation-biomechanics"
    ],
    "relatedGlossaryIds": [
      "gls-os-01",
      "gls-os-02",
      "gls-os-03"
    ],
    "relatedQuestionIds": [
      "q-os-02",
      "q-os-10"
    ],
    "referenceIds": [
      "ref-hupp-7e",
      "ref-malamed-7e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-os-suture",
    "slug": "os-suture",
    "domainId": "oral-surgery",
    "domainTitleFa": "جراحی دهان",
    "domainTitleEn": "Oral Surgery & Suturing",
    "titleFa": "هندسه بخیه منقطع ساده و جای‌گذاری گره در کنار خط برش",
    "titleEn": "Simple Interrupted Suture Bite Depth & Knot Placement",
    "descriptionFa": "ورود عمودی سوزن در فاصله ۳–۴ میلی‌متری از لبه فلاپ، خروج هم‌سطح و استقرار گره دور از خط برش",
    "imageId": "img-p5-svg-os-suture",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-os-suture-hs-bite",
        "labelFa": "فاصله ۳–۴ mm و عبور عمود",
        "labelEn": "3–4mm Margin Bite & Perpendicular Entry",
        "xPercent": 38,
        "yPercent": 40,
        "descriptionFa": "جلوگیری از پارگی لبه بافت نرم (Tearing) و ایجاد اورژن خفیف لبه زخم."
      },
      {
        "id": "img-p5-svg-os-suture-hs-knot",
        "labelFa": "استقرار گره در سمت جانبی برش",
        "labelEn": "Knot Positioned Lateral to Incision",
        "xPercent": 62,
        "yPercent": 38,
        "descriptionFa": "جلوگیری از تحریک مستقیم خط برش و گیر غذایی روی زخم."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "فاصله ۳–۴ mm و عبور عمود",
        "labelEn": "3–4mm Margin Bite & Perpendicular Entry",
        "noteFa": "جلوگیری از پارگی لبه بافت نرم (Tearing) و ایجاد اورژن خفیف لبه زخم."
      },
      {
        "labelFa": "استقرار گره در سمت جانبی برش",
        "labelEn": "Knot Positioned Lateral to Incision",
        "noteFa": "جلوگیری از تحریک مستقیم خط برش و گیر غذایی روی زخم."
      }
    ],
    "relatedCategoryIds": [
      "cat-oral-surgery"
    ],
    "relatedTaskIds": [
      "os-suturing-knot-tying"
    ],
    "relatedGlossaryIds": [
      "gls-os-01",
      "gls-os-02",
      "gls-os-03"
    ],
    "relatedQuestionIds": [
      "q-os-04"
    ],
    "referenceIds": [
      "ref-hupp-7e",
      "ref-malamed-7e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-ped-primary",
    "slug": "ped-primary",
    "domainId": "pediatric-dentistry",
    "domainTitleFa": "دندانپزشکی کودکان",
    "domainTitleEn": "Pediatric Dentistry Simulation",
    "titleFa": "تفاوت‌های ساختاری مولر شیری با مولر دائمی",
    "titleEn": "Primary vs Permanent Molar Pulp & Cervical Morphology",
    "descriptionFa": "ضخامت کمتر مینا و عاج، شاخک‌های پالپ برجسته‌تر (به‌ویژه مزیوباکال)، تنگی طوق و ریشه‌های واگرا",
    "imageId": "img-p5-svg-ped-primary",
    "comparisonImageId": "img-p5-svg-ped-hall",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-ped-primary-hs-thin",
        "labelFa": "مینا و عاج نازک (~۱mm)",
        "labelEn": "Thin Enamel/Dentin Over Pulp Horn",
        "xPercent": 34,
        "yPercent": 28,
        "descriptionFa": "خطر بالای اکسپوژر مکانیکی پالپ حین تراش حفره کلاس II در دندان شیری."
      },
      {
        "id": "img-p5-svg-ped-primary-hs-waist",
        "labelFa": "تنگی برجسته سرویکال (Cervical Constriction)",
        "labelEn": "Marked Cervical Constriction",
        "xPercent": 28,
        "yPercent": 45,
        "descriptionFa": "علت نیاز به حفظ پله کم عمق و تکیه روکش SSC بر آندرکات سرویکال."
      },
      {
        "id": "img-p5-svg-ped-primary-hs-flare",
        "labelFa": "ریشه‌های واگرا و باریک",
        "labelEn": "Flared Roots Enclosing Permanent Bud",
        "xPercent": 36,
        "yPercent": 62,
        "descriptionFa": "محافظت از جوانه پرمولر دائمی زیرین."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "مینا و عاج نازک (~۱mm)",
        "labelEn": "Thin Enamel/Dentin Over Pulp Horn",
        "noteFa": "خطر بالای اکسپوژر مکانیکی پالپ حین تراش حفره کلاس II در دندان شیری."
      },
      {
        "labelFa": "تنگی برجسته سرویکال (Cervical Constriction)",
        "labelEn": "Marked Cervical Constriction",
        "noteFa": "علت نیاز به حفظ پله کم عمق و تکیه روکش SSC بر آندرکات سرویکال."
      },
      {
        "labelFa": "ریشه‌های واگرا و باریک",
        "labelEn": "Flared Roots Enclosing Permanent Bud",
        "noteFa": "محافظت از جوانه پرمولر دائمی زیرین."
      }
    ],
    "relatedCategoryIds": [
      "cat-pediatric-dentistry"
    ],
    "relatedTaskIds": [
      "ped-morphology-cavity"
    ],
    "relatedGlossaryIds": [
      "gls-ped-01",
      "gls-ped-02",
      "gls-ped-03"
    ],
    "relatedQuestionIds": [
      "q-ped-01",
      "q-ped-07"
    ],
    "referenceIds": [
      "ref-mcdonald-11e",
      "ref-aapd-pediatric-manual"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-ped-hall",
    "slug": "ped-hall",
    "domainId": "pediatric-dentistry",
    "domainTitleFa": "دندانپزشکی کودکان",
    "domainTitleEn": "Pediatric Dentistry Simulation",
    "titleFa": "روکش SSC مرسوم در برابر تکنیک بیولوژیک هال (Hall Technique)",
    "titleEn": "Conventional SSC Preparation vs Hall Technique Seal",
    "descriptionFa": "مقایسه تراش استاندارد اکلوزال/پروگزیمال روکش SSC با سمانتاسیون بدون تراش و بی‌حسی در تکنیک هال",
    "imageId": "img-p5-svg-ped-hall",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-ped-hall-hs-conv",
        "labelFa": "تراش استاندارد SSC (۱.۰–۱.۵mm اکلوزال)",
        "labelEn": "Conventional SSC Prep",
        "xPercent": 32,
        "yPercent": 40,
        "descriptionFa": "حذف پوسیدگی، کاهش اکلوزال، باز کردن کانتاکت بدون ایجاد لبه و کانتور/کریمپ لبه روکش."
      },
      {
        "id": "img-p5-svg-ped-hall-hs-hall",
        "labelFa": "تکنیک هال (بدون تراش + سمان GIC)",
        "labelEn": "Hall Technique Biological Seal",
        "xPercent": 68,
        "yPercent": 40,
        "descriptionFa": "جداسازی با الاستومر سپراتور و ایزوله کردن بیوفیلم با سمان گلاس‌آینومر زیر روکش."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "تراش استاندارد SSC (۱.۰–۱.۵mm اکلوزال)",
        "labelEn": "Conventional SSC Prep",
        "noteFa": "حذف پوسیدگی، کاهش اکلوزال، باز کردن کانتاکت بدون ایجاد لبه و کانتور/کریمپ لبه روکش."
      },
      {
        "labelFa": "تکنیک هال (بدون تراش + سمان GIC)",
        "labelEn": "Hall Technique Biological Seal",
        "noteFa": "جداسازی با الاستومر سپراتور و ایزوله کردن بیوفیلم با سمان گلاس‌آینومر زیر روکش."
      }
    ],
    "relatedCategoryIds": [
      "cat-pediatric-dentistry"
    ],
    "relatedTaskIds": [
      "ped-hall-technique-intro"
    ],
    "relatedGlossaryIds": [
      "gls-ped-01",
      "gls-ped-02",
      "gls-ped-03"
    ],
    "relatedQuestionIds": [
      "q-ped-05"
    ],
    "referenceIds": [
      "ref-mcdonald-11e",
      "ref-aapd-pediatric-manual"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-ped-space",
    "slug": "ped-space",
    "domainId": "pediatric-dentistry",
    "domainTitleFa": "دندانپزشکی کودکان",
    "domainTitleEn": "Pediatric Dentistry Simulation",
    "titleFa": "فضانگهدار بند و لوپ (Band-and-Loop) و نقاط کنترل تماس",
    "titleEn": "Band-and-Loop Space Maintainer Design Mechanics",
    "descriptionFa": "تطبیق بند روی دندان پایه خلفی، عرض کافی لوپ برای رویش پرمولر و تماس با سطح دیستال دندان قدامی",
    "imageId": "img-p5-svg-ped-space",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-ped-space-hs-band",
        "labelFa": "بند ارتودنسی منطبق روی اباتمنت",
        "labelEn": "Adapted Molar Band",
        "xPercent": 60,
        "yPercent": 45,
        "descriptionFa": "فیت دقیق در زیر خط اکلوزال بدون فشار به لثه آزاد."
      },
      {
        "id": "img-p5-svg-ped-space-hs-loop",
        "labelFa": "تماس لوپ در نقطه کانتاکت قدامی",
        "labelEn": "Anterior Contact Point Loop",
        "xPercent": 34,
        "yPercent": 45,
        "descriptionFa": "تکیه غیرفعال بر دیستال کانین یا مولر اول شیری با فاصله ۱ میلی‌متری از مخاط."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "بند ارتودنسی منطبق روی اباتمنت",
        "labelEn": "Adapted Molar Band",
        "noteFa": "فیت دقیق در زیر خط اکلوزال بدون فشار به لثه آزاد."
      },
      {
        "labelFa": "تماس لوپ در نقطه کانتاکت قدامی",
        "labelEn": "Anterior Contact Point Loop",
        "noteFa": "تکیه غیرفعال بر دیستال کانین یا مولر اول شیری با فاصله ۱ میلی‌متری از مخاط."
      }
    ],
    "relatedCategoryIds": [
      "cat-pediatric-dentistry"
    ],
    "relatedTaskIds": [
      "ped-space-maintainers-band-loop"
    ],
    "relatedGlossaryIds": [
      "gls-ped-01",
      "gls-ped-02",
      "gls-ped-03"
    ],
    "relatedQuestionIds": [
      "q-ped-03",
      "q-ped-10"
    ],
    "referenceIds": [
      "ref-mcdonald-11e",
      "ref-aapd-pediatric-manual"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-ortho-angle",
    "slug": "ortho-angle",
    "domainId": "orthodontics",
    "domainTitleFa": "ارتودنسی",
    "domainTitleEn": "Orthodontics Mechanics",
    "titleFa": "طبقه‌بندی اکلوژن انگل (کلاس I، کلاس II و کلاس III)",
    "titleEn": "Angle Molar Classification (Class I, II & III)",
    "descriptionFa": "نسبت کاسپ مزیوباکال مولر اول بالا با شیار باکال مولر اول پایین در کست ارتودنسی",
    "imageId": "img-p5-svg-ortho-angle",
    "comparisonImageId": "img-ortho-angle-ii",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-ortho-angle-hs-c1",
        "labelFa": "کلاس I (رابطه نرمال مولر)",
        "labelEn": "Class I (MB Cusp in Buccal Groove)",
        "xPercent": 22,
        "yPercent": 45,
        "descriptionFa": "کاسپ مزیوباکال مولر اول بالا دقیقاً در شیار مزیوباکال مولر اول پایین می‌نشیند."
      },
      {
        "id": "img-p5-svg-ortho-angle-hs-c2",
        "labelFa": "کلاس II (دیستوکلوژن)",
        "labelEn": "Class II (Mandibular Molar Distal)",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "شیار باکال مولر پایین در دیستال کاسپ مزیوباکال بالا قرار دارد."
      },
      {
        "id": "img-p5-svg-ortho-angle-hs-c3",
        "labelFa": "کلاس III (مزیوکلوژن)",
        "labelEn": "Class III (Mandibular Molar Mesial)",
        "xPercent": 78,
        "yPercent": 45,
        "descriptionFa": "شیار باکال مولر پایین مزیالی‌تر از کاسپ مزیوباکال بالا قرار دارد."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "کلاس I (رابطه نرمال مولر)",
        "labelEn": "Class I (MB Cusp in Buccal Groove)",
        "noteFa": "کاسپ مزیوباکال مولر اول بالا دقیقاً در شیار مزیوباکال مولر اول پایین می‌نشیند."
      },
      {
        "labelFa": "کلاس II (دیستوکلوژن)",
        "labelEn": "Class II (Mandibular Molar Distal)",
        "noteFa": "شیار باکال مولر پایین در دیستال کاسپ مزیوباکال بالا قرار دارد."
      },
      {
        "labelFa": "کلاس III (مزیوکلوژن)",
        "labelEn": "Class III (Mandibular Molar Mesial)",
        "noteFa": "شیار باکال مولر پایین مزیالی‌تر از کاسپ مزیوباکال بالا قرار دارد."
      }
    ],
    "relatedCategoryIds": [
      "cat-orthodontics"
    ],
    "relatedTaskIds": [
      "ortho-cast-occlusion-analysis"
    ],
    "relatedGlossaryIds": [
      "gls-ortho-01",
      "gls-ortho-02",
      "gls-ortho-03"
    ],
    "relatedQuestionIds": [
      "q-ortho-01",
      "q-ortho-11"
    ],
    "referenceIds": [
      "ref-proffit-6e",
      "ref-graber-7e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-ortho-wire",
    "slug": "ortho-wire",
    "domainId": "orthodontics",
    "domainTitleFa": "ارتودنسی",
    "domainTitleEn": "Orthodontics Mechanics",
    "titleFa": "اصول خم‌کاری سیم ارتودنسی با پلایر بردز-بیک (زاویه تیز در برابر قوس)",
    "titleEn": "Bird-Beak Plier Wire Bending (Square vs Round Beaks)",
    "descriptionFa": "خم زاویه‌دار ۹۰ درجه روی منقار هرمی و ایجاد هلیکس یا قوس یکنواخت روی منقار مخروطی گرد",
    "imageId": "img-p5-svg-ortho-wire",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-ortho-wire-hs-square",
        "labelFa": "منقار هرمی برای خم زاویه‌دار",
        "labelEn": "Pyramidal Beak (Sharp Bend)",
        "xPercent": 36,
        "yPercent": 45,
        "descriptionFa": "ثابت نگه‌داشتن پلایر و فشار با انگشت شست نزدیک منقار برای جلوگیری از گسستگی فلز."
      },
      {
        "id": "img-p5-svg-ortho-wire-hs-round",
        "labelFa": "منقار مخروطی برای قوس و لوپ",
        "labelEn": "Conical Round Beak (Loop/Helix)",
        "xPercent": 64,
        "yPercent": 45,
        "descriptionFa": "چرخاندن تدریجی سیم دور بخش گرد برای ایجاد کلاپس آدامز و کمان لبیال."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "منقار هرمی برای خم زاویه‌دار",
        "labelEn": "Pyramidal Beak (Sharp Bend)",
        "noteFa": "ثابت نگه‌داشتن پلایر و فشار با انگشت شست نزدیک منقار برای جلوگیری از گسستگی فلز."
      },
      {
        "labelFa": "منقار مخروطی برای قوس و لوپ",
        "labelEn": "Conical Round Beak (Loop/Helix)",
        "noteFa": "چرخاندن تدریجی سیم دور بخش گرد برای ایجاد کلاپس آدامز و کمان لبیال."
      }
    ],
    "relatedCategoryIds": [
      "cat-orthodontics"
    ],
    "relatedTaskIds": [
      "ortho-wire-bending-appliances"
    ],
    "relatedGlossaryIds": [
      "gls-ortho-01",
      "gls-ortho-02",
      "gls-ortho-03"
    ],
    "relatedQuestionIds": [
      "q-ortho-04",
      "q-ortho-08"
    ],
    "referenceIds": [
      "ref-proffit-6e",
      "ref-graber-7e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-rad-xcp",
    "slug": "rad-xcp",
    "domainId": "oral-radiology",
    "domainTitleFa": "رادیولوژی دهان",
    "domainTitleEn": "Oral Radiology & Errors",
    "titleFa": "هندسه تکنیک موازی (Paralleling XCP) و کاهش اعوجاج ابعادی",
    "titleEn": "Paralleling Technique Geometry (Film || Tooth, Beam ⊥ 90°)",
    "descriptionFa": "موازی‌بودن کامل گیرنده تصویر با محور طولی دندان و عمودبودن تابش مرکزی روی هر دو با فاصله مناسب تیوب",
    "imageId": "img-p5-svg-rad-xcp",
    "comparisonImageId": "img-p5-svg-rad-errors",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-rad-xcp-hs-tooth-axis",
        "labelFa": "محور طولی دندان",
        "labelEn": "Long Axis of Tooth",
        "xPercent": 46,
        "yPercent": 45,
        "descriptionFa": "مرجع اصلی جهت تنظیم موازی‌سازی حلقه و گیرنده XCP."
      },
      {
        "id": "img-p5-svg-rad-xcp-hs-receptor",
        "labelFa": "سنسور/فیلم موازی با دندان",
        "labelEn": "Parallel Image Receptor",
        "xPercent": 58,
        "yPercent": 45,
        "descriptionFa": "موازی محور دندان قرار می‌گیرد تا تصویر طول واقعی ریشه ثبت شود."
      },
      {
        "id": "img-p5-svg-rad-xcp-hs-beam",
        "labelFa": "پرتو مرکزی عمود (۹۰°)",
        "labelEn": "90° Central X-Ray Beam via PID",
        "xPercent": 25,
        "yPercent": 45,
        "descriptionFa": "هم‌ترازی دقیق کن استوانه‌ای با حلقه هدف‌گیری (Aiming Ring) برای حذف Cone-cut."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "محور طولی دندان",
        "labelEn": "Long Axis of Tooth",
        "noteFa": "مرجع اصلی جهت تنظیم موازی‌سازی حلقه و گیرنده XCP."
      },
      {
        "labelFa": "سنسور/فیلم موازی با دندان",
        "labelEn": "Parallel Image Receptor",
        "noteFa": "موازی محور دندان قرار می‌گیرد تا تصویر طول واقعی ریشه ثبت شود."
      },
      {
        "labelFa": "پرتو مرکزی عمود (۹۰°)",
        "labelEn": "90° Central X-Ray Beam via PID",
        "noteFa": "هم‌ترازی دقیق کن استوانه‌ای با حلقه هدف‌گیری (Aiming Ring) برای حذف Cone-cut."
      }
    ],
    "relatedCategoryIds": [
      "cat-oral-radiology"
    ],
    "relatedTaskIds": [
      "rad-periapical-bitewing"
    ],
    "relatedGlossaryIds": [
      "gls-rad-01",
      "gls-rad-02",
      "gls-rad-03"
    ],
    "relatedQuestionIds": [
      "q-rad-06",
      "q-rad-07"
    ],
    "referenceIds": [
      "ref-white-pharoah-8e",
      "ref-ada-fda-radiography"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-rad-slob",
    "slug": "rad-slob",
    "domainId": "oral-radiology",
    "domainTitleFa": "رادیولوژی دهان",
    "domainTitleEn": "Oral Radiology & Errors",
    "titleFa": "قانون SLOB (Same Lingual, Opposite Buccal) در مکان‌یابی باکولینگوال",
    "titleEn": "Clark’s Rule / SLOB Localization Diagram",
    "descriptionFa": "با جابه‌جایی افقی تیوب به سمت مزیال: ساختار لینگوال هم‌جهت (مزیال) و ساختار باکال خلاف‌جهت (دیستال) حرکت می‌کند",
    "imageId": "img-p5-svg-rad-slob",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-rad-slob-hs-tube",
        "labelFa": "جابه‌جایی تیوب به سمت مزیال",
        "labelEn": "Tube Shifted Mesially",
        "xPercent": 26,
        "yPercent": 32,
        "descriptionFa": "تغییر زاویه افقی حدود ۱۵ تا ۲۰ درجه در نمای دوم."
      },
      {
        "id": "img-p5-svg-rad-slob-hs-buccal",
        "labelFa": "شیء باکال (Opposite / دیستال)",
        "labelEn": "Buccal Object -> Moves Opposite",
        "xPercent": 52,
        "yPercent": 35,
        "descriptionFa": "تصویر آن در رادیوگرافی خلاف جهت حرکت تیوب (دیستال) می‌افتد."
      },
      {
        "id": "img-p5-svg-rad-slob-hs-lingual",
        "labelFa": "شیء لینگوال (Same / مزیال)",
        "labelEn": "Lingual Object -> Moves Same",
        "xPercent": 52,
        "yPercent": 55,
        "descriptionFa": "تصویر آن در رادیوگرافی هم‌جهت حرکت تیوب (مزیال) جابه‌جا می‌شود."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "جابه‌جایی تیوب به سمت مزیال",
        "labelEn": "Tube Shifted Mesially",
        "noteFa": "تغییر زاویه افقی حدود ۱۵ تا ۲۰ درجه در نمای دوم."
      },
      {
        "labelFa": "شیء باکال (Opposite / دیستال)",
        "labelEn": "Buccal Object -> Moves Opposite",
        "noteFa": "تصویر آن در رادیوگرافی خلاف جهت حرکت تیوب (دیستال) می‌افتد."
      },
      {
        "labelFa": "شیء لینگوال (Same / مزیال)",
        "labelEn": "Lingual Object -> Moves Same",
        "noteFa": "تصویر آن در رادیوگرافی هم‌جهت حرکت تیوب (مزیال) جابه‌جا می‌شود."
      }
    ],
    "relatedCategoryIds": [
      "cat-oral-radiology"
    ],
    "relatedTaskIds": [
      "rad-slob-localization"
    ],
    "relatedGlossaryIds": [
      "gls-rad-01",
      "gls-rad-02",
      "gls-rad-03"
    ],
    "relatedQuestionIds": [
      "q-rad-03"
    ],
    "referenceIds": [
      "ref-white-pharoah-8e",
      "ref-ada-fda-radiography"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-rad-pano",
    "slug": "rad-pano",
    "domainId": "oral-radiology",
    "domainTitleFa": "رادیولوژی دهان",
    "domainTitleEn": "Oral Radiology & Errors",
    "titleFa": "خطاهای پوزیشن بیمار در پانورامیک (چانه بالا/پایین، جلو/عقب)",
    "titleEn": "Panoramic Positioning Error Patterns",
    "descriptionFa": "چانه پایین (لبخند اغراق‌آمیز)، چانه بالا (لبخند معکوس)، جلوتر از فوکال تراف (باریک‌شدن قدامی) و عدم چسباندن زبان به کام",
    "imageId": "img-p5-svg-rad-pano",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-rad-pano-hs-chin-low",
        "labelFa": "چانه بیش از حد پایین (لبخند تند)",
        "labelEn": "Chin Too Low -> Exaggerated Smile",
        "xPercent": 28,
        "yPercent": 32,
        "descriptionFa": "برش آپیکال قدامی‌های پایین و محوشدن پلان اکلوزال U-شکل."
      },
      {
        "id": "img-p5-svg-rad-pano-hs-chin-high",
        "labelFa": "چانه بیش از حد بالا (لبخند معکوس)",
        "labelEn": "Chin Too High -> Reverse Smile",
        "xPercent": 72,
        "yPercent": 32,
        "descriptionFa": "سایه کام سخت روی اپکس دندان‌های بالا می‌افتد."
      },
      {
        "id": "img-p5-svg-rad-pano-hs-tongue",
        "labelFa": "زبان نچسبیده به کام",
        "labelEn": "Tongue Not on Palate -> Dark Air Band",
        "xPercent": 50,
        "yPercent": 56,
        "descriptionFa": "نوار رادیولوسنت تیره روی ریشه‌های ماگزیلا مانع تفسیر دقیق می‌شود."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "چانه بیش از حد پایین (لبخند تند)",
        "labelEn": "Chin Too Low -> Exaggerated Smile",
        "noteFa": "برش آپیکال قدامی‌های پایین و محوشدن پلان اکلوزال U-شکل."
      },
      {
        "labelFa": "چانه بیش از حد بالا (لبخند معکوس)",
        "labelEn": "Chin Too High -> Reverse Smile",
        "noteFa": "سایه کام سخت روی اپکس دندان‌های بالا می‌افتد."
      },
      {
        "labelFa": "زبان نچسبیده به کام",
        "labelEn": "Tongue Not on Palate -> Dark Air Band",
        "noteFa": "نوار رادیولوسنت تیره روی ریشه‌های ماگزیلا مانع تفسیر دقیق می‌شود."
      }
    ],
    "relatedCategoryIds": [
      "cat-oral-radiology"
    ],
    "relatedTaskIds": [
      "rad-panoramic-orientation-errors"
    ],
    "relatedGlossaryIds": [
      "gls-rad-01",
      "gls-rad-02",
      "gls-rad-03"
    ],
    "relatedQuestionIds": [
      "q-rad-05"
    ],
    "referenceIds": [
      "ref-white-pharoah-8e",
      "ref-ada-fda-radiography"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-rad-errors",
    "slug": "rad-errors",
    "domainId": "oral-radiology",
    "domainTitleFa": "رادیولوژی دهان",
    "domainTitleEn": "Oral Radiology & Errors",
    "titleFa": "تشخیص خطاهای رادیوگرافی داخل‌دهانی (Cone-cut, Elongation, Foreshortening)",
    "titleEn": "Intraoral Error Recognition Matrix",
    "descriptionFa": "مقایسه Cone-cut، کشیدگی ریشه (کم‌بودن زاویه عمودی)، کوتاه‌شدگی (زاویه عمودی زیاد) و هم‌پوشانی افقی",
    "imageId": "img-p5-svg-rad-errors",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-rad-errors-hs-cone",
        "labelFa": "Cone-Cut (ناهم‌ترازی PID با حلقه)",
        "labelEn": "Cone-Cut Artifact",
        "xPercent": 20,
        "yPercent": 45,
        "descriptionFa": "ناحیه شفاف/سفید بدون تابش در لبه فیلم به دلیل عدم مرکزیت کن."
      },
      {
        "id": "img-p5-svg-rad-errors-hs-elong",
        "labelFa": "کشیدگی (Elongation: زاویه عمودی کم)",
        "labelEn": "Elongation (Insufficient Vertical Angle)",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "تصویر درازتر از واقعیت؛ نیازمند افزایش زاویه عمودی پرتو."
      },
      {
        "id": "img-p5-svg-rad-errors-hs-overlap",
        "labelFa": "هم‌پوشانی پروگزیمال (زاویه افقی غلط)",
        "labelEn": "Horizontal Overlapping",
        "xPercent": 80,
        "yPercent": 45,
        "descriptionFa": "عدم عبور پرتو موازی با سطح تماس بین‌دندانی؛ مختل‌کننده تشخیص پوسیدگی بایت‌وینگ."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "Cone-Cut (ناهم‌ترازی PID با حلقه)",
        "labelEn": "Cone-Cut Artifact",
        "noteFa": "ناحیه شفاف/سفید بدون تابش در لبه فیلم به دلیل عدم مرکزیت کن."
      },
      {
        "labelFa": "کشیدگی (Elongation: زاویه عمودی کم)",
        "labelEn": "Elongation (Insufficient Vertical Angle)",
        "noteFa": "تصویر درازتر از واقعیت؛ نیازمند افزایش زاویه عمودی پرتو."
      },
      {
        "labelFa": "هم‌پوشانی پروگزیمال (زاویه افقی غلط)",
        "labelEn": "Horizontal Overlapping",
        "noteFa": "عدم عبور پرتو موازی با سطح تماس بین‌دندانی؛ مختل‌کننده تشخیص پوسیدگی بایت‌وینگ."
      }
    ],
    "relatedCategoryIds": [
      "cat-oral-radiology"
    ],
    "relatedTaskIds": [
      "rad-landmarks-errors-interpretation"
    ],
    "relatedGlossaryIds": [
      "gls-rad-01",
      "gls-rad-02",
      "gls-rad-03"
    ],
    "relatedQuestionIds": [
      "q-rad-10",
      "q-rad-11"
    ],
    "referenceIds": [
      "ref-white-pharoah-8e",
      "ref-ada-fda-radiography"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-mat-alginate",
    "slug": "mat-alginate",
    "domainId": "dental-materials",
    "domainTitleFa": "مواد دندانی",
    "domainTitleEn": "Dental Materials Science",
    "titleFa": "تغییرات ابعادی آلژینات (سینرزیس/ایمبیبیشن) و نسبت W/P گچ",
    "titleEn": "Alginate Dimensional Stability & Gypsum W/P Ratio",
    "descriptionFa": "لزوم ریختن فوری قالب آلژینات ظرف ۱۰–۱۲ دقیقه پس از ضدعفونی و کنترل دقیق آب به پودر گچ نوع III/IV",
    "imageId": "img-p5-svg-mat-alginate",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-mat-alginate-hs-syn",
        "labelFa": "سینرزیس (از دست دادن آب و انقباض)",
        "labelEn": "Syneresis (Dry Shrinkage)",
        "xPercent": 28,
        "yPercent": 42,
        "descriptionFa": "قرار گرفتن در هوای خشک موجب جمع‌شدگی و تغییر فرم قالب می‌شود."
      },
      {
        "id": "img-p5-svg-mat-alginate-hs-imb",
        "labelFa": "ایمبیبیشن (جذب آب و تورم)",
        "labelEn": "Imbibition (Wet Swelling)",
        "xPercent": 52,
        "yPercent": 42,
        "descriptionFa": "غوطه‌وری طولانی در آب یا محلول ضدعفونی موجب بادکردن و خطای کست می‌شود."
      },
      {
        "id": "img-p5-svg-mat-alginate-hs-wp",
        "labelFa": "کنترل نسبت آب به پودر گچ (W/P)",
        "labelEn": "Dental Stone W/P (~22–30mL/100g)",
        "xPercent": 75,
        "yPercent": 42,
        "descriptionFa": "آب اضافی موجب تخلخل و افت شدید استحکام فشاری دای و کست می‌شود."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "سینرزیس (از دست دادن آب و انقباض)",
        "labelEn": "Syneresis (Dry Shrinkage)",
        "noteFa": "قرار گرفتن در هوای خشک موجب جمع‌شدگی و تغییر فرم قالب می‌شود."
      },
      {
        "labelFa": "ایمبیبیشن (جذب آب و تورم)",
        "labelEn": "Imbibition (Wet Swelling)",
        "noteFa": "غوطه‌وری طولانی در آب یا محلول ضدعفونی موجب بادکردن و خطای کست می‌شود."
      },
      {
        "labelFa": "کنترل نسبت آب به پودر گچ (W/P)",
        "labelEn": "Dental Stone W/P (~22–30mL/100g)",
        "noteFa": "آب اضافی موجب تخلخل و افت شدید استحکام فشاری دای و کست می‌شود."
      }
    ],
    "relatedCategoryIds": [
      "cat-dental-materials"
    ],
    "relatedTaskIds": [
      "mat-alginate-disinfection-pouring"
    ],
    "relatedGlossaryIds": [
      "gls-mat-01",
      "gls-mat-02",
      "gls-mat-03"
    ],
    "relatedQuestionIds": [
      "q-mat-02"
    ],
    "referenceIds": [
      "ref-phillips-13e",
      "ref-craig-14e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-mat-cements",
    "slug": "mat-cements",
    "domainId": "dental-materials",
    "domainTitleFa": "مواد دندانی",
    "domainTitleEn": "Dental Materials Science",
    "titleFa": "تکنیک اختلاط سمان‌های اسید-باز (روی فسفات روی شیشه خنک vs GIC)",
    "titleEn": "Cement Mixing Technique (Zinc Phosphate Incremental vs GIC Fold)",
    "descriptionFa": "افزودن تدریجی پودر سمان روی فسفات در اسلب شیشه‌ای خنک برای کنترل گرمای واکنش در برابر تا کردن پودر GIC ظرف ۳۰ ثانیه",
    "imageId": "img-p5-svg-mat-cements",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-mat-cements-hs-zp",
        "labelFa": "اسلب شیشه‌ای خنک (روی فسفات)",
        "labelEn": "Cool Slab Incremental Mixing",
        "xPercent": 32,
        "yPercent": 44,
        "descriptionFa": "پخش گسترده در سطح سرد برای دفع حرارت اگزوترمیک و افزایش زمان کار."
      },
      {
        "id": "img-p5-svg-mat-cements-hs-gic",
        "labelFa": "اختلاط سریع GIC روی کاغذ غیرجاذب",
        "labelEn": "GIC Rapid Fold (<30s Glossy)",
        "xPercent": 68,
        "yPercent": 44,
        "descriptionFa": "نمای براق سطحی نشان‌دهنده گروه‌های کربوکسیل آزاد برای چسبندگی شیمیایی است."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "اسلب شیشه‌ای خنک (روی فسفات)",
        "labelEn": "Cool Slab Incremental Mixing",
        "noteFa": "پخش گسترده در سطح سرد برای دفع حرارت اگزوترمیک و افزایش زمان کار."
      },
      {
        "labelFa": "اختلاط سریع GIC روی کاغذ غیرجاذب",
        "labelEn": "GIC Rapid Fold (<30s Glossy)",
        "noteFa": "نمای براق سطحی نشان‌دهنده گروه‌های کربوکسیل آزاد برای چسبندگی شیمیایی است."
      }
    ],
    "relatedCategoryIds": [
      "cat-dental-materials"
    ],
    "relatedTaskIds": [
      "mat-cement-mixing-slab"
    ],
    "relatedGlossaryIds": [
      "gls-mat-01",
      "gls-mat-02",
      "gls-mat-03"
    ],
    "relatedQuestionIds": [
      "q-mat-05"
    ],
    "referenceIds": [
      "ref-phillips-13e",
      "ref-craig-14e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-ic-spaulding",
    "slug": "ic-spaulding",
    "domainId": "infection-control",
    "domainTitleFa": "کنترل عفونت و استریلیزاسیون",
    "domainTitleEn": "Infection Control & Sterilization",
    "titleFa": "چرخه استاندارد پردازش ابزار و پایش اتوکلاو (CDC)",
    "titleEn": "Instrument Reprocessing Workflow & Sterilization Monitoring",
    "descriptionFa": "مسیر یک‌طرفه از دریافت و شست‌وشوی التراسونیک تا بسته‌بندی، اتوکلاو و پایش مکانیکی/شیمیایی/بیولوژیکی هفتگی",
    "imageId": "img-p5-svg-ic-spaulding",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-ic-spaulding-hs-clean",
        "labelFa": "تمیزسازی مکانیکی/التراسونیک",
        "labelEn": "Ultrasonic Pre-Cleaning",
        "xPercent": 20,
        "yPercent": 45,
        "descriptionFa": "حذف دبری خون و سیمان با دستکش سنگین پیش از بسته‌بندی."
      },
      {
        "id": "img-p5-svg-ic-spaulding-hs-pouch",
        "labelFa": "پکیج و نشانگر شیمیایی داخلی",
        "labelEn": "Pouching & Chemical Indicator",
        "xPercent": 45,
        "yPercent": 45,
        "descriptionFa": "عدم پرکردن بیش از حد پک و قرار دادن اندیکاتور تغییر رنگ."
      },
      {
        "id": "img-p5-svg-ic-spaulding-hs-auto",
        "labelFa": "اتوکلاو و تست اسپور هفتگی",
        "labelEn": "Steam Autoclave + Weekly Spore Test",
        "xPercent": 72,
        "yPercent": 45,
        "descriptionFa": "پایش بیولوژیکی (Geobacillus stearothermophilus) استاندارد طلایی تأیید استریل."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "تمیزسازی مکانیکی/التراسونیک",
        "labelEn": "Ultrasonic Pre-Cleaning",
        "noteFa": "حذف دبری خون و سیمان با دستکش سنگین پیش از بسته‌بندی."
      },
      {
        "labelFa": "پکیج و نشانگر شیمیایی داخلی",
        "labelEn": "Pouching & Chemical Indicator",
        "noteFa": "عدم پرکردن بیش از حد پک و قرار دادن اندیکاتور تغییر رنگ."
      },
      {
        "labelFa": "اتوکلاو و تست اسپور هفتگی",
        "labelEn": "Steam Autoclave + Weekly Spore Test",
        "noteFa": "پایش بیولوژیکی (Geobacillus stearothermophilus) استاندارد طلایی تأیید استریل."
      }
    ],
    "relatedCategoryIds": [
      "cat-infection-control"
    ],
    "relatedTaskIds": [
      "ic-spaudling-sterilization"
    ],
    "relatedGlossaryIds": [
      "gls-ic-01",
      "gls-ic-02",
      "gls-ic-03"
    ],
    "relatedQuestionIds": [
      "q-ic-02",
      "q-ic-04",
      "q-ic-05"
    ],
    "referenceIds": [
      "ref-cdc-dental-2016",
      "ref-cdc-duwl-quality"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-ic-duwl",
    "slug": "ic-duwl",
    "domainId": "infection-control",
    "domainTitleFa": "کنترل عفونت و استریلیزاسیون",
    "domainTitleEn": "Infection Control & Sterilization",
    "titleFa": "کیفیت خطوط آب یونیت (DUWL ≤500 CFU/mL) و موانع سطوح",
    "titleEn": "Dental Unit Waterline Standards & Touch Barriers",
    "descriptionFa": "فلاشینگ ۲۰–۳۰ ثانیه‌ای، کنترل بیوفیلم خطوط آب و نصب پوشش محافظ روی دستگیره چراغ و پوآر",
    "imageId": "img-p5-svg-ic-duwl",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-ic-duwl-hs-flush",
        "labelFa": "فلاشینگ ۲۰–۳۰ ثانیه پیش از کار",
        "labelEn": "20–30s Line Flushing",
        "xPercent": 32,
        "yPercent": 45,
        "descriptionFa": "کاهش بار میکروبی موقت در لوله‌های باریک هندپیس و پوآر آب و هوا."
      },
      {
        "id": "img-p5-svg-ic-duwl-hs-barrier",
        "labelFa": "پوشش سطحی سطوح غیرقابل اتوکلاو",
        "labelEn": "Disposable Surface Barriers",
        "xPercent": 68,
        "yPercent": 45,
        "descriptionFa": "محافظت از کلیدهای لمسی، دسته چراغ و دستگیره رادیوگرافی."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "فلاشینگ ۲۰–۳۰ ثانیه پیش از کار",
        "labelEn": "20–30s Line Flushing",
        "noteFa": "کاهش بار میکروبی موقت در لوله‌های باریک هندپیس و پوآر آب و هوا."
      },
      {
        "labelFa": "پوشش سطحی سطوح غیرقابل اتوکلاو",
        "labelEn": "Disposable Surface Barriers",
        "noteFa": "محافظت از کلیدهای لمسی، دسته چراغ و دستگیره رادیوگرافی."
      }
    ],
    "relatedCategoryIds": [
      "cat-infection-control"
    ],
    "relatedTaskIds": [
      "ic-duwl-waterline-flushing"
    ],
    "relatedGlossaryIds": [
      "gls-ic-01",
      "gls-ic-02",
      "gls-ic-03"
    ],
    "relatedQuestionIds": [
      "q-ic-03"
    ],
    "referenceIds": [
      "ref-cdc-dental-2016",
      "ref-cdc-duwl-quality"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-erg-clock",
    "slug": "erg-clock",
    "domainId": "ergonomics-setup",
    "domainTitleFa": "ارگونومی و آماده‌سازی ایستگاه",
    "domainTitleEn": "Ergonomics & Setup",
    "titleFa": "ناحیه‌بندی ساعتی کار اپراتور و دستیار (اپراتور راست‌دست)",
    "titleEn": "Ergonomic Operating Clock Zones (Right-Handed Setup)",
    "descriptionFa": "منطقه اپراتور (۷ تا ۱۲)، منطقه استاتیک (۱۲ تا ۲)، منطقه دستیار (۲ تا ۴) و منطقه انتقال (۴ تا ۷)",
    "imageId": "img-p5-svg-erg-clock",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-erg-clock-hs-op",
        "labelFa": "ناحیه اپراتور (ساعت ۷ تا ۱۲)",
        "labelEn": "Operator Zone (7:00–12:00)",
        "xPercent": 32,
        "yPercent": 46,
        "descriptionFa": "جابه‌جایی صندلی در این قوس برای دسترسی مستقیم و غیرمستقیم بدون چرخاندن کمر."
      },
      {
        "id": "img-p5-svg-erg-clock-hs-stat",
        "labelFa": "ناحیه استاتیک (۱۲ تا ۲)",
        "labelEn": "Static Zone (12:00–2:00)",
        "xPercent": 54,
        "yPercent": 24,
        "descriptionFa": "محل قرارگیری کابینت موبایل یا سینی‌های ثابت کم‌استفاده."
      },
      {
        "id": "img-p5-svg-erg-clock-hs-asst",
        "labelFa": "ناحیه دستیار (۲ تا ۴)",
        "labelEn": "Assistant Zone (2:00–4:00)",
        "xPercent": 68,
        "yPercent": 42,
        "descriptionFa": "تنظیم دید مستقیم دستیار و دسترسی به ساکشن."
      },
      {
        "id": "img-p5-svg-erg-clock-hs-trans",
        "labelFa": "ناحیه تبادل ابزار (۴ تا ۷)",
        "labelEn": "Transfer Zone (4:00–7:00)",
        "xPercent": 52,
        "yPercent": 66,
        "descriptionFa": "پاس‌کاری ایمن ابزار زیر چانه مانکن و هرگز از روی صورت/چشم‌ها."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "ناحیه اپراتور (ساعت ۷ تا ۱۲)",
        "labelEn": "Operator Zone (7:00–12:00)",
        "noteFa": "جابه‌جایی صندلی در این قوس برای دسترسی مستقیم و غیرمستقیم بدون چرخاندن کمر."
      },
      {
        "labelFa": "ناحیه استاتیک (۱۲ تا ۲)",
        "labelEn": "Static Zone (12:00–2:00)",
        "noteFa": "محل قرارگیری کابینت موبایل یا سینی‌های ثابت کم‌استفاده."
      },
      {
        "labelFa": "ناحیه دستیار (۲ تا ۴)",
        "labelEn": "Assistant Zone (2:00–4:00)",
        "noteFa": "تنظیم دید مستقیم دستیار و دسترسی به ساکشن."
      },
      {
        "labelFa": "ناحیه تبادل ابزار (۴ تا ۷)",
        "labelEn": "Transfer Zone (4:00–7:00)",
        "noteFa": "پاس‌کاری ایمن ابزار زیر چانه مانکن و هرگز از روی صورت/چشم‌ها."
      }
    ],
    "relatedCategoryIds": [
      "cat-ergonomics-setup"
    ],
    "relatedTaskIds": [
      "erg-posture-clock-zones"
    ],
    "relatedGlossaryIds": [
      "gls-erg-01",
      "gls-erg-02",
      "gls-erg-03"
    ],
    "relatedQuestionIds": [
      "q-erg-01"
    ],
    "referenceIds": [
      "ref-modern-dental-14e",
      "ref-pmc-talpos-2022"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-erg-posture",
    "slug": "erg-posture",
    "domainId": "ergonomics-setup",
    "domainTitleFa": "ارگونومی و آماده‌سازی ایستگاه",
    "domainTitleEn": "Ergonomics & Setup",
    "titleFa": "پوسچر خنثی ستون فقرات، زاویه ران (۱۰۵–۱۱۰°) و فاصله دید (۳۵–۴۰ cm)",
    "titleEn": "Neutral Seated Operator Posture & Vision Distance",
    "descriptionFa": "خم‌شدن گردن کمتر از ۲۰ درجه، ران شیب‌دار رو به پایین، ساعد افقی و تکیه کف پا روی زمین",
    "imageId": "img-p5-svg-erg-posture",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-erg-posture-hs-neck",
        "labelFa": "خم‌شدن گردن < ۲۰ درجه",
        "labelEn": "Neck Flexion < 20°",
        "xPercent": 42,
        "yPercent": 22,
        "descriptionFa": "جلوگیری از درد مزمن گردن با استفاده از آینه و لوپ بزرگنمایی."
      },
      {
        "id": "img-p5-svg-erg-posture-hs-arm",
        "labelFa": "ساعد افقی و آرنج نزدیک تنه",
        "labelEn": "Neutral Shoulders & Elbows Close",
        "xPercent": 48,
        "yPercent": 42,
        "descriptionFa": "زاویه باز شدن شانه < ۲۰° برای کاهش خستگی عضلات دلتوئید."
      },
      {
        "id": "img-p5-svg-erg-posture-hs-thigh",
        "labelFa": "زاویه تنه-ران ۱۰۵ تا ۱۱۰ درجه",
        "labelEn": "105–110° Hip Angle",
        "xPercent": 44,
        "yPercent": 60,
        "descriptionFa": "نشیمن مرتفع‌تر از زانو برای حفظ قوس طبیعی کمر."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "خم‌شدن گردن < ۲۰ درجه",
        "labelEn": "Neck Flexion < 20°",
        "noteFa": "جلوگیری از درد مزمن گردن با استفاده از آینه و لوپ بزرگنمایی."
      },
      {
        "labelFa": "ساعد افقی و آرنج نزدیک تنه",
        "labelEn": "Neutral Shoulders & Elbows Close",
        "noteFa": "زاویه باز شدن شانه < ۲۰° برای کاهش خستگی عضلات دلتوئید."
      },
      {
        "labelFa": "زاویه تنه-ران ۱۰۵ تا ۱۱۰ درجه",
        "labelEn": "105–110° Hip Angle",
        "noteFa": "نشیمن مرتفع‌تر از زانو برای حفظ قوس طبیعی کمر."
      }
    ],
    "relatedCategoryIds": [
      "cat-ergonomics-setup"
    ],
    "relatedTaskIds": [
      "erg-operator-stool-calibration"
    ],
    "relatedGlossaryIds": [
      "gls-erg-01",
      "gls-erg-02",
      "gls-erg-03"
    ],
    "relatedQuestionIds": [
      "q-erg-08"
    ],
    "referenceIds": [
      "ref-modern-dental-14e",
      "ref-pmc-talpos-2022"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-erg-grasp",
    "slug": "erg-grasp",
    "domainId": "ergonomics-setup",
    "domainTitleFa": "ارگونومی و آماده‌سازی ایستگاه",
    "domainTitleEn": "Ergonomics & Setup",
    "titleFa": "گرفتن مدادی اصلاح‌شده (Modified Pen Grasp) و تکیه‌گاه انگشت حلقه",
    "titleEn": "Modified Pen Grasp & Intraoral Ring-Finger Fulcrum",
    "descriptionFa": "تماس پد انگشت میانی روی ساقه ابزار، تقابل شست و اشاره در مثلث سه‌نقطه‌ای و تکیه مستحکم انگشت چهارم روی دندان مجاور",
    "imageId": "img-p5-svg-erg-grasp",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-erg-grasp-hs-tri",
        "labelFa": "تماس سه‌نقطه‌ای شست، اشاره و میانی",
        "labelEn": "Tripod Contact (Thumb, Index, Middle Pad)",
        "xPercent": 42,
        "yPercent": 34,
        "descriptionFa": "حفظ حساسیت لمسی بالا و پیشگیری از چرخش ناخواسته ابزار."
      },
      {
        "id": "img-p5-svg-erg-grasp-hs-fulc",
        "labelFa": "تکیه‌گاه انگشت حلقه (Fulcrum)",
        "labelEn": "Ring Finger Fulcrum on Adjacent Tooth",
        "xPercent": 56,
        "yPercent": 54,
        "descriptionFa": "نقطه ثقل محکم در نزدیک‌ترین دندان پایدار هم‌قوس."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "تماس سه‌نقطه‌ای شست، اشاره و میانی",
        "labelEn": "Tripod Contact (Thumb, Index, Middle Pad)",
        "noteFa": "حفظ حساسیت لمسی بالا و پیشگیری از چرخش ناخواسته ابزار."
      },
      {
        "labelFa": "تکیه‌گاه انگشت حلقه (Fulcrum)",
        "labelEn": "Ring Finger Fulcrum on Adjacent Tooth",
        "noteFa": "نقطه ثقل محکم در نزدیک‌ترین دندان پایدار هم‌قوس."
      }
    ],
    "relatedCategoryIds": [
      "cat-ergonomics-setup"
    ],
    "relatedTaskIds": [
      "erg-finger-rest-grasps"
    ],
    "relatedGlossaryIds": [
      "gls-erg-01",
      "gls-erg-02",
      "gls-erg-03"
    ],
    "relatedQuestionIds": [
      "q-erg-03",
      "q-erg-09"
    ],
    "referenceIds": [
      "ref-modern-dental-14e",
      "ref-pmc-talpos-2022"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-anat-occlusion",
    "slug": "anat-occlusion",
    "domainId": "dental-anatomy",
    "domainTitleFa": "آناتومی و اکلوژن",
    "domainTitleEn": "Dental Anatomy & Landmarks",
    "titleFa": "کاسپ‌های عملکردی (Stamp Cusps) و نقاط تماس A-B-C در اکلوژن",
    "titleEn": "Supporting Stamp Cusps & Centric A-B-C Occlusal Contacts",
    "descriptionFa": "تماس‌های سه‌گانه ثبات افقی در فک بالا (پالاتال) و پایین (باکال) برای انتقال محوری نیرو",
    "imageId": "img-p5-svg-anat-occlusion",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-anat-occlusion-hs-stamp-max",
        "labelFa": "کاسپ حمایتی بالا (پالاتال)",
        "labelEn": "Maxillary Supporting Cusp (Palatal)",
        "xPercent": 54,
        "yPercent": 34,
        "descriptionFa": "داخل فوسا یا مارجینال ریج دندان مقابل در فک پایین قرار می‌گیرد."
      },
      {
        "id": "img-p5-svg-anat-occlusion-hs-stamp-mand",
        "labelFa": "کاسپ حمایتی پایین (باکال)",
        "labelEn": "Mandibular Supporting Cusp (Buccal)",
        "xPercent": 42,
        "yPercent": 55,
        "descriptionFa": "داخل فوسای مرکزی یا مارجینال ریج دندان مقابل در فک بالا قرار می‌گیرد."
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "کاسپ حمایتی بالا (پالاتال)",
        "labelEn": "Maxillary Supporting Cusp (Palatal)",
        "noteFa": "داخل فوسا یا مارجینال ریج دندان مقابل در فک پایین قرار می‌گیرد."
      },
      {
        "labelFa": "کاسپ حمایتی پایین (باکال)",
        "labelEn": "Mandibular Supporting Cusp (Buccal)",
        "noteFa": "داخل فوسای مرکزی یا مارجینال ریج دندان مقابل در فک بالا قرار می‌گیرد."
      }
    ],
    "relatedCategoryIds": [
      "cat-dental-anatomy"
    ],
    "relatedTaskIds": [
      "anat-occlusion-functional-contacts"
    ],
    "relatedGlossaryIds": [
      "gls-anat-01",
      "gls-anat-02",
      "gls-anat-03"
    ],
    "relatedQuestionIds": [
      "q-anat-10"
    ],
    "referenceIds": [
      "ref-wheelers-11e",
      "ref-ada-tooth-numbering"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-op-caries-zones",
    "slug": "op-caries-zones",
    "domainId": "operative-dentistry",
    "domainTitleFa": "دندانپزشکی ترمیمی",
    "domainTitleEn": "Operative Cavity Design",
    "titleFa": "تفکیک عاج آلوده (Infected) از عاج متاثر (Affected) در حذف پوسیدگی",
    "titleEn": "Infected vs Affected Dentin Zones in Selective Caries Removal",
    "descriptionFa": "حذف کامل عاج نرم غیرقابل بازسازی در حاشیه DEJ و حفاظت از عاج چرمی قابل ریمینرالیزاسیون روی پالپ",
    "imageId": "img-p5-svg-op-caries-zones",
    "comparisonImageId": "img-p5-svg-op-pulp-prot",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-op-caries-zones-hs-1",
        "labelFa": "DEJ Clean Zone",
        "labelEn": "DEJ Clean Zone",
        "xPercent": 23,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی اول در تفکیک عاج آلوده (Infected) از عاج متاثر (Affected) در حذف پوسیدگی: DEJ Clean Zone"
      },
      {
        "id": "img-p5-svg-op-caries-zones-hs-2",
        "labelFa": "Infected Outer Dentin",
        "labelEn": "Infected Outer Dentin",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی دوم در تفکیک عاج آلوده (Infected) از عاج متاثر (Affected) در حذف پوسیدگی: Infected Outer Dentin"
      },
      {
        "id": "img-p5-svg-op-caries-zones-hs-3",
        "labelFa": "Affected Inner Dentin",
        "labelEn": "Affected Inner Dentin",
        "xPercent": 77,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی سوم در تفکیک عاج آلوده (Infected) از عاج متاثر (Affected) در حذف پوسیدگی: Affected Inner Dentin"
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "DEJ Clean Zone",
        "labelEn": "DEJ Clean Zone",
        "noteFa": "نقطه کلیدی اول در تفکیک عاج آلوده (Infected) از عاج متاثر (Affected) در حذف پوسیدگی: DEJ Clean Zone"
      },
      {
        "labelFa": "Infected Outer Dentin",
        "labelEn": "Infected Outer Dentin",
        "noteFa": "نقطه کلیدی دوم در تفکیک عاج آلوده (Infected) از عاج متاثر (Affected) در حذف پوسیدگی: Infected Outer Dentin"
      },
      {
        "labelFa": "Affected Inner Dentin",
        "labelEn": "Affected Inner Dentin",
        "noteFa": "نقطه کلیدی سوم در تفکیک عاج آلوده (Infected) از عاج متاثر (Affected) در حذف پوسیدگی: Affected Inner Dentin"
      }
    ],
    "relatedCategoryIds": [
      "cat-operative"
    ],
    "relatedTaskIds": [
      "op-caries-diagnostic-removal"
    ],
    "relatedGlossaryIds": [
      "gls-op-01",
      "gls-op-02",
      "gls-op-03"
    ],
    "relatedQuestionIds": [
      "q-op-01",
      "q-op-02",
      "q-op-03"
    ],
    "referenceIds": [
      "ref-sturdevant-7e",
      "ref-merck-dental"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-endo-canal-vertucci",
    "slug": "endo-canal-vertucci",
    "domainId": "endodontics",
    "domainTitleFa": "اندودانتیکس",
    "domainTitleEn": "Endodontic Access & Shaping",
    "titleFa": "الگوهای پیکربندی کانال ریشه ورتوچی (Vertucci Types I–IV)",
    "titleEn": "Vertucci Root Canal Configuration Types I–IV",
    "descriptionFa": "تنوع کانال‌ها از تک‌کانال (Type I) تا دوشاخه‌ای (II, III, IV) در پرمولرها و ریشه‌های مزیال",
    "imageId": "img-p5-svg-endo-canal-vertucci",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-endo-canal-vertucci-hs-1",
        "labelFa": "Type I (1-1)",
        "labelEn": "Type I (1-1)",
        "xPercent": 23,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی اول در الگوهای پیکربندی کانال ریشه ورتوچی (Vertucci Types I–IV): Type I (1-1)"
      },
      {
        "id": "img-p5-svg-endo-canal-vertucci-hs-2",
        "labelFa": "Type II (2-1)",
        "labelEn": "Type II (2-1)",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی دوم در الگوهای پیکربندی کانال ریشه ورتوچی (Vertucci Types I–IV): Type II (2-1)"
      },
      {
        "id": "img-p5-svg-endo-canal-vertucci-hs-3",
        "labelFa": "Type IV (2-2)",
        "labelEn": "Type IV (2-2)",
        "xPercent": 77,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی سوم در الگوهای پیکربندی کانال ریشه ورتوچی (Vertucci Types I–IV): Type IV (2-2)"
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "Type I (1-1)",
        "labelEn": "Type I (1-1)",
        "noteFa": "نقطه کلیدی اول در الگوهای پیکربندی کانال ریشه ورتوچی (Vertucci Types I–IV): Type I (1-1)"
      },
      {
        "labelFa": "Type II (2-1)",
        "labelEn": "Type II (2-1)",
        "noteFa": "نقطه کلیدی دوم در الگوهای پیکربندی کانال ریشه ورتوچی (Vertucci Types I–IV): Type II (2-1)"
      },
      {
        "labelFa": "Type IV (2-2)",
        "labelEn": "Type IV (2-2)",
        "noteFa": "نقطه کلیدی سوم در الگوهای پیکربندی کانال ریشه ورتوچی (Vertucci Types I–IV): Type IV (2-2)"
      }
    ],
    "relatedCategoryIds": [
      "cat-endodontics"
    ],
    "relatedTaskIds": [
      "endo-canal-morphology-classification"
    ],
    "relatedGlossaryIds": [
      "gls-endo-01",
      "gls-endo-02",
      "gls-endo-03"
    ],
    "relatedQuestionIds": [
      "q-endo-03"
    ],
    "referenceIds": [
      "ref-cohen-12e",
      "ref-ingle-7e",
      "ref-aae-guide-clinical"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-fp-zirconia-margin",
    "slug": "fp-zirconia-margin",
    "domainId": "fixed-prosthodontics",
    "domainTitleFa": "پروتز ثابت",
    "domainTitleEn": "Fixed Prosthodontics Preparation",
    "titleFa": "الزامات ضخامت و خط خاتمه چمفر تاج زیرکونیای یکپارچه (Monolithic)",
    "titleEn": "Monolithic Zirconia Minimum Reduction & Chamfer Design",
    "descriptionFa": "کاهش حداقل ۱.۰ میلی‌متری اکلوزال، چمفر ۰.۵–۰.۸ میلی‌متری و حذف لبه‌های تیز آکلوزالی",
    "imageId": "img-p5-svg-fp-zirconia-margin",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-fp-zirconia-margin-hs-1",
        "labelFa": "1.0mm Occlusal Reduction",
        "labelEn": "1.0mm Occlusal Reduction",
        "xPercent": 23,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی اول در الزامات ضخامت و خط خاتمه چمفر تاج زیرکونیای یکپارچه (Monolithic): 1.0mm Occlusal Reduction"
      },
      {
        "id": "img-p5-svg-fp-zirconia-margin-hs-2",
        "labelFa": "0.5–0.8mm Chamfer",
        "labelEn": "0.5–0.8mm Chamfer",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی دوم در الزامات ضخامت و خط خاتمه چمفر تاج زیرکونیای یکپارچه (Monolithic): 0.5–0.8mm Chamfer"
      },
      {
        "id": "img-p5-svg-fp-zirconia-margin-hs-3",
        "labelFa": "Rounded Line Angles",
        "labelEn": "Rounded Line Angles",
        "xPercent": 77,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی سوم در الزامات ضخامت و خط خاتمه چمفر تاج زیرکونیای یکپارچه (Monolithic): Rounded Line Angles"
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "1.0mm Occlusal Reduction",
        "labelEn": "1.0mm Occlusal Reduction",
        "noteFa": "نقطه کلیدی اول در الزامات ضخامت و خط خاتمه چمفر تاج زیرکونیای یکپارچه (Monolithic): 1.0mm Occlusal Reduction"
      },
      {
        "labelFa": "0.5–0.8mm Chamfer",
        "labelEn": "0.5–0.8mm Chamfer",
        "noteFa": "نقطه کلیدی دوم در الزامات ضخامت و خط خاتمه چمفر تاج زیرکونیای یکپارچه (Monolithic): 0.5–0.8mm Chamfer"
      },
      {
        "labelFa": "Rounded Line Angles",
        "labelEn": "Rounded Line Angles",
        "noteFa": "نقطه کلیدی سوم در الزامات ضخامت و خط خاتمه چمفر تاج زیرکونیای یکپارچه (Monolithic): Rounded Line Angles"
      }
    ],
    "relatedCategoryIds": [
      "cat-fixed-prosthodontics"
    ],
    "relatedTaskIds": [
      "fp-zirconia-crown-margin"
    ],
    "relatedGlossaryIds": [
      "gls-fp-01",
      "gls-fp-02",
      "gls-fp-03"
    ],
    "relatedQuestionIds": [
      "q-fp-08"
    ],
    "referenceIds": [
      "ref-shillingburg-4e",
      "ref-rosenstiel-6e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-fp-provisional",
    "slug": "fp-provisional",
    "domainId": "fixed-prosthodontics",
    "domainTitleFa": "پروتز ثابت",
    "domainTitleEn": "Fixed Prosthodontics Preparation",
    "titleFa": "پروفیل خروجی (Emergence Profile) و خط خاتمه روکش موقت اکریلیک",
    "titleEn": "Provisional Crown Margin Fit & Gingival Emergence Profile",
    "descriptionFa": "جلوگیری از التهاب لثه و جابه‌جایی دندان تراش‌خورده با انطباق دقیق مارجین روکش موقت",
    "imageId": "img-p5-svg-fp-provisional",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-fp-provisional-hs-1",
        "labelFa": "Flush Margin Seal",
        "labelEn": "Flush Margin Seal",
        "xPercent": 23,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی اول در پروفیل خروجی (Emergence Profile) و خط خاتمه روکش موقت اکریلیک: Flush Margin Seal"
      },
      {
        "id": "img-p5-svg-fp-provisional-hs-2",
        "labelFa": "Physiologic Emergence",
        "labelEn": "Physiologic Emergence",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی دوم در پروفیل خروجی (Emergence Profile) و خط خاتمه روکش موقت اکریلیک: Physiologic Emergence"
      },
      {
        "id": "img-p5-svg-fp-provisional-hs-3",
        "labelFa": "Occlusal Contact Check",
        "labelEn": "Occlusal Contact Check",
        "xPercent": 77,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی سوم در پروفیل خروجی (Emergence Profile) و خط خاتمه روکش موقت اکریلیک: Occlusal Contact Check"
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "Flush Margin Seal",
        "labelEn": "Flush Margin Seal",
        "noteFa": "نقطه کلیدی اول در پروفیل خروجی (Emergence Profile) و خط خاتمه روکش موقت اکریلیک: Flush Margin Seal"
      },
      {
        "labelFa": "Physiologic Emergence",
        "labelEn": "Physiologic Emergence",
        "noteFa": "نقطه کلیدی دوم در پروفیل خروجی (Emergence Profile) و خط خاتمه روکش موقت اکریلیک: Physiologic Emergence"
      },
      {
        "labelFa": "Occlusal Contact Check",
        "labelEn": "Occlusal Contact Check",
        "noteFa": "نقطه کلیدی سوم در پروفیل خروجی (Emergence Profile) و خط خاتمه روکش موقت اکریلیک: Occlusal Contact Check"
      }
    ],
    "relatedCategoryIds": [
      "cat-fixed-prosthodontics"
    ],
    "relatedTaskIds": [
      "fp-provisional-direct-technique"
    ],
    "relatedGlossaryIds": [
      "gls-fp-01",
      "gls-fp-02",
      "gls-fp-03"
    ],
    "relatedQuestionIds": [
      "q-fp-09"
    ],
    "referenceIds": [
      "ref-shillingburg-4e",
      "ref-rosenstiel-6e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-cd-flasking",
    "slug": "cd-flasking",
    "domainId": "complete-denture",
    "domainTitleFa": "پروتز کامل",
    "domainTitleEn": "Complete Denture Prosthodontics",
    "titleFa": "مراحل مفل‌گذاری سه‌تکه (Flasking) و پخت آکریلیک گرماپخت",
    "titleEn": "Three-Piece Denture Flasking & Heat-Cure Packing Layers",
    "descriptionFa": "قرارگیری کست، دندان‌ها و لایه محافظ گچ برای پرس آکریلیک مرحله خمیری بدون افزایش ارتفاع",
    "imageId": "img-p5-svg-cd-flasking",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-cd-flasking-hs-1",
        "labelFa": "Base Flask Investment",
        "labelEn": "Base Flask Investment",
        "xPercent": 23,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی اول در مراحل مفل‌گذاری سه‌تکه (Flasking) و پخت آکریلیک گرماپخت: Base Flask Investment"
      },
      {
        "id": "img-p5-svg-cd-flasking-hs-2",
        "labelFa": "Dough-Stage Acrylic",
        "labelEn": "Dough-Stage Acrylic",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی دوم در مراحل مفل‌گذاری سه‌تکه (Flasking) و پخت آکریلیک گرماپخت: Dough-Stage Acrylic"
      },
      {
        "id": "img-p5-svg-cd-flasking-hs-3",
        "labelFa": "Deflasking Preservation",
        "labelEn": "Deflasking Preservation",
        "xPercent": 77,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی سوم در مراحل مفل‌گذاری سه‌تکه (Flasking) و پخت آکریلیک گرماپخت: Deflasking Preservation"
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "Base Flask Investment",
        "labelEn": "Base Flask Investment",
        "noteFa": "نقطه کلیدی اول در مراحل مفل‌گذاری سه‌تکه (Flasking) و پخت آکریلیک گرماپخت: Base Flask Investment"
      },
      {
        "labelFa": "Dough-Stage Acrylic",
        "labelEn": "Dough-Stage Acrylic",
        "noteFa": "نقطه کلیدی دوم در مراحل مفل‌گذاری سه‌تکه (Flasking) و پخت آکریلیک گرماپخت: Dough-Stage Acrylic"
      },
      {
        "labelFa": "Deflasking Preservation",
        "labelEn": "Deflasking Preservation",
        "noteFa": "نقطه کلیدی سوم در مراحل مفل‌گذاری سه‌تکه (Flasking) و پخت آکریلیک گرماپخت: Deflasking Preservation"
      }
    ],
    "relatedCategoryIds": [
      "cat-complete-denture"
    ],
    "relatedTaskIds": [
      "cd-flasking-acryl-processing"
    ],
    "relatedGlossaryIds": [
      "gls-cd-01",
      "gls-cd-02",
      "gls-cd-03"
    ],
    "relatedQuestionIds": [
      "q-cd-07",
      "q-cd-11"
    ],
    "referenceIds": [
      "ref-zarb-boucher-13e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-cd-remount",
    "slug": "cd-remount",
    "domainId": "complete-denture",
    "domainTitleFa": "پروتز کامل",
    "domainTitleEn": "Complete Denture Prosthodontics",
    "titleFa": "تصحیح اکلوژن پس از پخت (Laboratory Remount) با پین انسیزال",
    "titleEn": "Laboratory Remount & Selective Grinding Post-Processing",
    "descriptionFa": "جبران تغییرات ابعادی آکریلیک تا نشست کامل پین انسیزال روی میز هدایت با حفظ کاسپ‌های حمایتی",
    "imageId": "img-p5-svg-cd-remount",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-cd-remount-hs-1",
        "labelFa": "Incisal Pin Gap Check",
        "labelEn": "Incisal Pin Gap Check",
        "xPercent": 23,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی اول در تصحیح اکلوژن پس از پخت (Laboratory Remount) با پین انسیزال: Incisal Pin Gap Check"
      },
      {
        "id": "img-p5-svg-cd-remount-hs-2",
        "labelFa": "BULL Grinding Rule",
        "labelEn": "BULL Grinding Rule",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی دوم در تصحیح اکلوژن پس از پخت (Laboratory Remount) با پین انسیزال: BULL Grinding Rule"
      },
      {
        "id": "img-p5-svg-cd-remount-hs-3",
        "labelFa": "Final Polish Smoothness",
        "labelEn": "Final Polish Smoothness",
        "xPercent": 77,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی سوم در تصحیح اکلوژن پس از پخت (Laboratory Remount) با پین انسیزال: Final Polish Smoothness"
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "Incisal Pin Gap Check",
        "labelEn": "Incisal Pin Gap Check",
        "noteFa": "نقطه کلیدی اول در تصحیح اکلوژن پس از پخت (Laboratory Remount) با پین انسیزال: Incisal Pin Gap Check"
      },
      {
        "labelFa": "BULL Grinding Rule",
        "labelEn": "BULL Grinding Rule",
        "noteFa": "نقطه کلیدی دوم در تصحیح اکلوژن پس از پخت (Laboratory Remount) با پین انسیزال: BULL Grinding Rule"
      },
      {
        "labelFa": "Final Polish Smoothness",
        "labelEn": "Final Polish Smoothness",
        "noteFa": "نقطه کلیدی سوم در تصحیح اکلوژن پس از پخت (Laboratory Remount) با پین انسیزال: Final Polish Smoothness"
      }
    ],
    "relatedCategoryIds": [
      "cat-complete-denture"
    ],
    "relatedTaskIds": [
      "cd-lab-remount-finishing"
    ],
    "relatedGlossaryIds": [
      "gls-cd-01",
      "gls-cd-02",
      "gls-cd-03"
    ],
    "relatedQuestionIds": [
      "q-cd-08",
      "q-cd-09"
    ],
    "referenceIds": [
      "ref-zarb-boucher-13e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-rpd-altered-cast",
    "slug": "rpd-altered-cast",
    "domainId": "removable-partial-denture",
    "domainTitleFa": "پروتز پارسیل متحرک",
    "domainTitleEn": "RPD Design & Surveying",
    "titleFa": "مفهوم قالب اصلاح‌شده (Altered Cast) در کلاس I و II کندی",
    "titleEn": "Altered Cast Dual-Impression Concept for Distal Extension",
    "descriptionFa": "هماهنگ‌کردن ثبت مخاط تحت فشار عملکردی با چارچوب فلزی منطبق بر دندان‌ها",
    "imageId": "img-p5-svg-rpd-altered-cast",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-rpd-altered-cast-hs-1",
        "labelFa": "Framework Tooth Fit",
        "labelEn": "Framework Tooth Fit",
        "xPercent": 23,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی اول در مفهوم قالب اصلاح‌شده (Altered Cast) در کلاس I و II کندی: Framework Tooth Fit"
      },
      {
        "id": "img-p5-svg-rpd-altered-cast-hs-2",
        "labelFa": "Functional Mucosa Load",
        "labelEn": "Functional Mucosa Load",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی دوم در مفهوم قالب اصلاح‌شده (Altered Cast) در کلاس I و II کندی: Functional Mucosa Load"
      },
      {
        "id": "img-p5-svg-rpd-altered-cast-hs-3",
        "labelFa": "Cast Beading & Pour",
        "labelEn": "Cast Beading & Pour",
        "xPercent": 77,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی سوم در مفهوم قالب اصلاح‌شده (Altered Cast) در کلاس I و II کندی: Cast Beading & Pour"
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "Framework Tooth Fit",
        "labelEn": "Framework Tooth Fit",
        "noteFa": "نقطه کلیدی اول در مفهوم قالب اصلاح‌شده (Altered Cast) در کلاس I و II کندی: Framework Tooth Fit"
      },
      {
        "labelFa": "Functional Mucosa Load",
        "labelEn": "Functional Mucosa Load",
        "noteFa": "نقطه کلیدی دوم در مفهوم قالب اصلاح‌شده (Altered Cast) در کلاس I و II کندی: Functional Mucosa Load"
      },
      {
        "labelFa": "Cast Beading & Pour",
        "labelEn": "Cast Beading & Pour",
        "noteFa": "نقطه کلیدی سوم در مفهوم قالب اصلاح‌شده (Altered Cast) در کلاس I و II کندی: Cast Beading & Pour"
      }
    ],
    "relatedCategoryIds": [
      "cat-removable-partial-denture"
    ],
    "relatedTaskIds": [
      "rpd-altered-cast-lab-concept"
    ],
    "relatedGlossaryIds": [
      "gls-rpd-01",
      "gls-rpd-02",
      "gls-rpd-03"
    ],
    "relatedQuestionIds": [
      "q-rpd-09"
    ],
    "referenceIds": [
      "ref-mccracken-13e",
      "ref-stewart-4e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-perio-plaque",
    "slug": "perio-plaque",
    "domainId": "periodontics",
    "domainTitleFa": "پریودنتیکس",
    "domainTitleEn": "Periodontal Instrumentation",
    "titleFa": "شاخص پلاک O’Leary و ثبت سطوح ۴گانه رنگ‌آمیزی‌شده",
    "titleEn": "O’Leary Plaque Control Record (4-Surface Charting)",
    "descriptionFa": "محاسبه درصد سطوح دارای پلاک در سطح سرویکال مزیال، دیستال، باکال و لینگوال",
    "imageId": "img-p5-svg-perio-plaque",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-perio-plaque-hs-1",
        "labelFa": "Disclosing Agent Stain",
        "labelEn": "Disclosing Agent Stain",
        "xPercent": 23,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی اول در شاخص پلاک O’Leary و ثبت سطوح ۴گانه رنگ‌آمیزی‌شده: Disclosing Agent Stain"
      },
      {
        "id": "img-p5-svg-perio-plaque-hs-2",
        "labelFa": "4-Surface Scoring",
        "labelEn": "4-Surface Scoring",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی دوم در شاخص پلاک O’Leary و ثبت سطوح ۴گانه رنگ‌آمیزی‌شده: 4-Surface Scoring"
      },
      {
        "id": "img-p5-svg-perio-plaque-hs-3",
        "labelFa": "Modified Bass Angle 45°",
        "labelEn": "Modified Bass Angle 45°",
        "xPercent": 77,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی سوم در شاخص پلاک O’Leary و ثبت سطوح ۴گانه رنگ‌آمیزی‌شده: Modified Bass Angle 45°"
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "Disclosing Agent Stain",
        "labelEn": "Disclosing Agent Stain",
        "noteFa": "نقطه کلیدی اول در شاخص پلاک O’Leary و ثبت سطوح ۴گانه رنگ‌آمیزی‌شده: Disclosing Agent Stain"
      },
      {
        "labelFa": "4-Surface Scoring",
        "labelEn": "4-Surface Scoring",
        "noteFa": "نقطه کلیدی دوم در شاخص پلاک O’Leary و ثبت سطوح ۴گانه رنگ‌آمیزی‌شده: 4-Surface Scoring"
      },
      {
        "labelFa": "Modified Bass Angle 45°",
        "labelEn": "Modified Bass Angle 45°",
        "noteFa": "نقطه کلیدی سوم در شاخص پلاک O’Leary و ثبت سطوح ۴گانه رنگ‌آمیزی‌شده: Modified Bass Angle 45°"
      }
    ],
    "relatedCategoryIds": [
      "cat-periodontics"
    ],
    "relatedTaskIds": [
      "perio-plaque-index-oral-hygiene"
    ],
    "relatedGlossaryIds": [
      "gls-perio-01",
      "gls-perio-02",
      "gls-perio-03"
    ],
    "relatedQuestionIds": [
      "q-perio-11"
    ],
    "referenceIds": [
      "ref-carranza-13e",
      "ref-lindhe-7e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-perio-subgingival",
    "slug": "perio-subgingival",
    "domainId": "periodontics",
    "domainTitleFa": "پریودنتیکس",
    "domainTitleEn": "Periodontal Instrumentation",
    "titleFa": "جهت حرکات کششی اسکیلینگ زیرلثه‌ای (عمودی، مایل و افقی)",
    "titleEn": "Subgingival Scaling & Root Planing Stroke Directions",
    "descriptionFa": "استفاده از حرکات کنترل‌شده کوتاه، هم‌پوشان و هم‌راستای محور ریشه برای حذف جرم بدون خشن‌سازی سمانتوم",
    "imageId": "img-p5-svg-perio-subgingival",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-perio-subgingival-hs-1",
        "labelFa": "Exploratory Stroke",
        "labelEn": "Exploratory Stroke",
        "xPercent": 23,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی اول در جهت حرکات کششی اسکیلینگ زیرلثه‌ای (عمودی، مایل و افقی): Exploratory Stroke"
      },
      {
        "id": "img-p5-svg-perio-subgingival-hs-2",
        "labelFa": "Working Calculus Stroke",
        "labelEn": "Working Calculus Stroke",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی دوم در جهت حرکات کششی اسکیلینگ زیرلثه‌ای (عمودی، مایل و افقی): Working Calculus Stroke"
      },
      {
        "id": "img-p5-svg-perio-subgingival-hs-3",
        "labelFa": "Root Planing Overlap",
        "labelEn": "Root Planing Overlap",
        "xPercent": 77,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی سوم در جهت حرکات کششی اسکیلینگ زیرلثه‌ای (عمودی، مایل و افقی): Root Planing Overlap"
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "Exploratory Stroke",
        "labelEn": "Exploratory Stroke",
        "noteFa": "نقطه کلیدی اول در جهت حرکات کششی اسکیلینگ زیرلثه‌ای (عمودی، مایل و افقی): Exploratory Stroke"
      },
      {
        "labelFa": "Working Calculus Stroke",
        "labelEn": "Working Calculus Stroke",
        "noteFa": "نقطه کلیدی دوم در جهت حرکات کششی اسکیلینگ زیرلثه‌ای (عمودی، مایل و افقی): Working Calculus Stroke"
      },
      {
        "labelFa": "Root Planing Overlap",
        "labelEn": "Root Planing Overlap",
        "noteFa": "نقطه کلیدی سوم در جهت حرکات کششی اسکیلینگ زیرلثه‌ای (عمودی، مایل و افقی): Root Planing Overlap"
      }
    ],
    "relatedCategoryIds": [
      "cat-periodontics"
    ],
    "relatedTaskIds": [
      "perio-subgingival-root-planing"
    ],
    "relatedGlossaryIds": [
      "gls-perio-01",
      "gls-perio-02",
      "gls-perio-03"
    ],
    "relatedQuestionIds": [
      "q-perio-03",
      "q-perio-10"
    ],
    "referenceIds": [
      "ref-carranza-13e",
      "ref-lindhe-7e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-os-root-section",
    "slug": "os-root-section",
    "domainId": "oral-surgery",
    "domainTitleFa": "جراحی دهان",
    "domainTitleEn": "Oral Surgery & Suturing",
    "titleFa": "جداسازی ریشه‌های مولر واگرا (Root Sectioning) و حذف لبه تیز استخوان",
    "titleEn": "Multi-Rooted Tooth Sectioning & Alveoloplasty Principles",
    "descriptionFa": "برش عمودی تا فورکیشن با فرز جراحی بدون آسیب به دیواره استخوانی باکال یا لینگوال",
    "imageId": "img-p5-svg-os-root-section",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-os-root-section-hs-1",
        "labelFa": "Furcation Cut Line",
        "labelEn": "Furcation Cut Line",
        "xPercent": 23,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی اول در جداسازی ریشه‌های مولر واگرا (Root Sectioning) و حذف لبه تیز استخوان: Furcation Cut Line"
      },
      {
        "id": "img-p5-svg-os-root-section-hs-2",
        "labelFa": "Individual Root Elevation",
        "labelEn": "Individual Root Elevation",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی دوم در جداسازی ریشه‌های مولر واگرا (Root Sectioning) و حذف لبه تیز استخوان: Individual Root Elevation"
      },
      {
        "id": "img-p5-svg-os-root-section-hs-3",
        "labelFa": "Bone File Smoothing",
        "labelEn": "Bone File Smoothing",
        "xPercent": 77,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی سوم در جداسازی ریشه‌های مولر واگرا (Root Sectioning) و حذف لبه تیز استخوان: Bone File Smoothing"
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "Furcation Cut Line",
        "labelEn": "Furcation Cut Line",
        "noteFa": "نقطه کلیدی اول در جداسازی ریشه‌های مولر واگرا (Root Sectioning) و حذف لبه تیز استخوان: Furcation Cut Line"
      },
      {
        "labelFa": "Individual Root Elevation",
        "labelEn": "Individual Root Elevation",
        "noteFa": "نقطه کلیدی دوم در جداسازی ریشه‌های مولر واگرا (Root Sectioning) و حذف لبه تیز استخوان: Individual Root Elevation"
      },
      {
        "labelFa": "Bone File Smoothing",
        "labelEn": "Bone File Smoothing",
        "noteFa": "نقطه کلیدی سوم در جداسازی ریشه‌های مولر واگرا (Root Sectioning) و حذف لبه تیز استخوان: Bone File Smoothing"
      }
    ],
    "relatedCategoryIds": [
      "cat-oral-surgery"
    ],
    "relatedTaskIds": [
      "os-root-sectioning-alveoloplasty"
    ],
    "relatedGlossaryIds": [
      "gls-os-01",
      "gls-os-02",
      "gls-os-03"
    ],
    "relatedQuestionIds": [
      "q-os-06"
    ],
    "referenceIds": [
      "ref-hupp-7e",
      "ref-malamed-7e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-os-hemostasis",
    "slug": "os-hemostasis",
    "domainId": "oral-surgery",
    "domainTitleFa": "جراحی دهان",
    "domainTitleEn": "Oral Surgery & Suturing",
    "titleFa": "پکینگ هموستاتیک حفره کشیده‌شده و بخیه Figure-of-Eight",
    "titleEn": "Socket Hemostasis Packing & Figure-of-Eight Retention",
    "descriptionFa": "محافظت از لخته اولیه و جلوگیری از خروج اسفنج ژلاتینی یا کلاژن با بخیه متقاطع",
    "imageId": "img-p5-svg-os-hemostasis",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-os-hemostasis-hs-1",
        "labelFa": "Socket Irrigation",
        "labelEn": "Socket Irrigation",
        "xPercent": 23,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی اول در پکینگ هموستاتیک حفره کشیده‌شده و بخیه Figure-of-Eight: Socket Irrigation"
      },
      {
        "id": "img-p5-svg-os-hemostasis-hs-2",
        "labelFa": "Resorbable Sponge",
        "labelEn": "Resorbable Sponge",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی دوم در پکینگ هموستاتیک حفره کشیده‌شده و بخیه Figure-of-Eight: Resorbable Sponge"
      },
      {
        "id": "img-p5-svg-os-hemostasis-hs-3",
        "labelFa": "Figure-8 Retaining Suture",
        "labelEn": "Figure-8 Retaining Suture",
        "xPercent": 77,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی سوم در پکینگ هموستاتیک حفره کشیده‌شده و بخیه Figure-of-Eight: Figure-8 Retaining Suture"
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "Socket Irrigation",
        "labelEn": "Socket Irrigation",
        "noteFa": "نقطه کلیدی اول در پکینگ هموستاتیک حفره کشیده‌شده و بخیه Figure-of-Eight: Socket Irrigation"
      },
      {
        "labelFa": "Resorbable Sponge",
        "labelEn": "Resorbable Sponge",
        "noteFa": "نقطه کلیدی دوم در پکینگ هموستاتیک حفره کشیده‌شده و بخیه Figure-of-Eight: Resorbable Sponge"
      },
      {
        "labelFa": "Figure-8 Retaining Suture",
        "labelEn": "Figure-8 Retaining Suture",
        "noteFa": "نقطه کلیدی سوم در پکینگ هموستاتیک حفره کشیده‌شده و بخیه Figure-of-Eight: Figure-8 Retaining Suture"
      }
    ],
    "relatedCategoryIds": [
      "cat-oral-surgery"
    ],
    "relatedTaskIds": [
      "os-hemostasis-socket-packing"
    ],
    "relatedGlossaryIds": [
      "gls-os-01",
      "gls-os-02",
      "gls-os-03"
    ],
    "relatedQuestionIds": [
      "q-os-11"
    ],
    "referenceIds": [
      "ref-hupp-7e",
      "ref-malamed-7e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-ped-pulpotomy",
    "slug": "ped-pulpotomy",
    "domainId": "pediatric-dentistry",
    "domainTitleFa": "دندانپزشکی کودکان",
    "domainTitleEn": "Pediatric Dentistry Simulation",
    "titleFa": "لایه‌گذاری پالپوتومی دندان شیری (قطع پالپ کرونال + بیوسرامیک + IRM)",
    "titleEn": "Primary Molar Pulpotomy Medicament & Base Layering",
    "descriptionFa": "حذف کامل پالپ کرونال با فرز روند، کنترل خونریزی و قرارگیری پانسمان بیوسرامیک/MTA روی مدخل ریشه‌ها",
    "imageId": "img-p5-svg-ped-pulpotomy",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-ped-pulpotomy-hs-1",
        "labelFa": "Roof & Coronal Pulp Removal",
        "labelEn": "Roof & Coronal Pulp Removal",
        "xPercent": 23,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی اول در لایه‌گذاری پالپوتومی دندان شیری (قطع پالپ کرونال + بیوسرامیک + IRM): Roof & Coronal Pulp Removal"
      },
      {
        "id": "img-p5-svg-ped-pulpotomy-hs-2",
        "labelFa": "Hemostasis Check",
        "labelEn": "Hemostasis Check",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی دوم در لایه‌گذاری پالپوتومی دندان شیری (قطع پالپ کرونال + بیوسرامیک + IRM): Hemostasis Check"
      },
      {
        "id": "img-p5-svg-ped-pulpotomy-hs-3",
        "labelFa": "Bioceramic/MTA + IRM Seal",
        "labelEn": "Bioceramic/MTA + IRM Seal",
        "xPercent": 77,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی سوم در لایه‌گذاری پالپوتومی دندان شیری (قطع پالپ کرونال + بیوسرامیک + IRM): Bioceramic/MTA + IRM Seal"
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "Roof & Coronal Pulp Removal",
        "labelEn": "Roof & Coronal Pulp Removal",
        "noteFa": "نقطه کلیدی اول در لایه‌گذاری پالپوتومی دندان شیری (قطع پالپ کرونال + بیوسرامیک + IRM): Roof & Coronal Pulp Removal"
      },
      {
        "labelFa": "Hemostasis Check",
        "labelEn": "Hemostasis Check",
        "noteFa": "نقطه کلیدی دوم در لایه‌گذاری پالپوتومی دندان شیری (قطع پالپ کرونال + بیوسرامیک + IRM): Hemostasis Check"
      },
      {
        "labelFa": "Bioceramic/MTA + IRM Seal",
        "labelEn": "Bioceramic/MTA + IRM Seal",
        "noteFa": "نقطه کلیدی سوم در لایه‌گذاری پالپوتومی دندان شیری (قطع پالپ کرونال + بیوسرامیک + IRM): Bioceramic/MTA + IRM Seal"
      }
    ],
    "relatedCategoryIds": [
      "cat-pediatric-dentistry"
    ],
    "relatedTaskIds": [
      "ped-pulpotomy-bioceramic-sim"
    ],
    "relatedGlossaryIds": [
      "gls-ped-01",
      "gls-ped-02",
      "gls-ped-03"
    ],
    "relatedQuestionIds": [
      "q-ped-04",
      "q-ped-11"
    ],
    "referenceIds": [
      "ref-mcdonald-11e",
      "ref-aapd-pediatric-manual"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-ped-sealant",
    "slug": "ped-sealant",
    "domainId": "pediatric-dentistry",
    "domainTitleFa": "دندانپزشکی کودکان",
    "domainTitleEn": "Pediatric Dentistry Simulation",
    "titleFa": "مراحل فیشورسیلانت (تمیزسازی، اچینگ گچی‌سفید، ایزولاسیون و جریان رزین)",
    "titleEn": "Pit-and-Fissure Sealant Isolation & Frosted Enamel Check",
    "descriptionFa": "دستیابی به نمای سفید گچی مینا پس از شست‌وشو و خشک‌کردن بدون آلودگی بزاق",
    "imageId": "img-p5-svg-ped-sealant",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-ped-sealant-hs-1",
        "labelFa": "Non-Fluoride Pumice Clean",
        "labelEn": "Non-Fluoride Pumice Clean",
        "xPercent": 23,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی اول در مراحل فیشورسیلانت (تمیزسازی، اچینگ گچی‌سفید، ایزولاسیون و جریان رزین): Non-Fluoride Pumice Clean"
      },
      {
        "id": "img-p5-svg-ped-sealant-hs-2",
        "labelFa": "37% Phosphoric Frost",
        "labelEn": "37% Phosphoric Frost",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی دوم در مراحل فیشورسیلانت (تمیزسازی، اچینگ گچی‌سفید، ایزولاسیون و جریان رزین): 37% Phosphoric Frost"
      },
      {
        "id": "img-p5-svg-ped-sealant-hs-3",
        "labelFa": "Bubble-Free Resin Flow",
        "labelEn": "Bubble-Free Resin Flow",
        "xPercent": 77,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی سوم در مراحل فیشورسیلانت (تمیزسازی، اچینگ گچی‌سفید، ایزولاسیون و جریان رزین): Bubble-Free Resin Flow"
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "Non-Fluoride Pumice Clean",
        "labelEn": "Non-Fluoride Pumice Clean",
        "noteFa": "نقطه کلیدی اول در مراحل فیشورسیلانت (تمیزسازی، اچینگ گچی‌سفید، ایزولاسیون و جریان رزین): Non-Fluoride Pumice Clean"
      },
      {
        "labelFa": "37% Phosphoric Frost",
        "labelEn": "37% Phosphoric Frost",
        "noteFa": "نقطه کلیدی دوم در مراحل فیشورسیلانت (تمیزسازی، اچینگ گچی‌سفید، ایزولاسیون و جریان رزین): 37% Phosphoric Frost"
      },
      {
        "labelFa": "Bubble-Free Resin Flow",
        "labelEn": "Bubble-Free Resin Flow",
        "noteFa": "نقطه کلیدی سوم در مراحل فیشورسیلانت (تمیزسازی، اچینگ گچی‌سفید، ایزولاسیون و جریان رزین): Bubble-Free Resin Flow"
      }
    ],
    "relatedCategoryIds": [
      "cat-pediatric-dentistry"
    ],
    "relatedTaskIds": [
      "ped-pit-fissure-sealant"
    ],
    "relatedGlossaryIds": [
      "gls-ped-01",
      "gls-ped-02",
      "gls-ped-03"
    ],
    "relatedQuestionIds": [
      "q-ped-09"
    ],
    "referenceIds": [
      "ref-mcdonald-11e",
      "ref-aapd-pediatric-manual"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-ped-strip-crown",
    "slug": "ped-strip-crown",
    "domainId": "pediatric-dentistry",
    "domainTitleFa": "دندانپزشکی کودکان",
    "domainTitleEn": "Pediatric Dentistry Simulation",
    "titleFa": "آماده‌سازی و برش فرمت سلولوئیدی (Strip Crown) ثنایای شیری",
    "titleEn": "Anterior Celluloid Strip Crown Venting & Trim",
    "descriptionFa": "ایجاد سوراخ خروج حباب در گوشه انسیزال، پرکردن با کامپوزیت و حذف کامل اضافه رزین پیش از کیور",
    "imageId": "img-p5-svg-ped-strip-crown",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-ped-strip-crown-hs-1",
        "labelFa": "Vent Hole for Excess",
        "labelEn": "Vent Hole for Excess",
        "xPercent": 23,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی اول در آماده‌سازی و برش فرمت سلولوئیدی (Strip Crown) ثنایای شیری: Vent Hole for Excess"
      },
      {
        "id": "img-p5-svg-ped-strip-crown-hs-2",
        "labelFa": "Cervical Trim 1mm Sub-GM",
        "labelEn": "Cervical Trim 1mm Sub-GM",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی دوم در آماده‌سازی و برش فرمت سلولوئیدی (Strip Crown) ثنایای شیری: Cervical Trim 1mm Sub-GM"
      },
      {
        "id": "img-p5-svg-ped-strip-crown-hs-3",
        "labelFa": "Explorer Flash Removal",
        "labelEn": "Explorer Flash Removal",
        "xPercent": 77,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی سوم در آماده‌سازی و برش فرمت سلولوئیدی (Strip Crown) ثنایای شیری: Explorer Flash Removal"
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "Vent Hole for Excess",
        "labelEn": "Vent Hole for Excess",
        "noteFa": "نقطه کلیدی اول در آماده‌سازی و برش فرمت سلولوئیدی (Strip Crown) ثنایای شیری: Vent Hole for Excess"
      },
      {
        "labelFa": "Cervical Trim 1mm Sub-GM",
        "labelEn": "Cervical Trim 1mm Sub-GM",
        "noteFa": "نقطه کلیدی دوم در آماده‌سازی و برش فرمت سلولوئیدی (Strip Crown) ثنایای شیری: Cervical Trim 1mm Sub-GM"
      },
      {
        "labelFa": "Explorer Flash Removal",
        "labelEn": "Explorer Flash Removal",
        "noteFa": "نقطه کلیدی سوم در آماده‌سازی و برش فرمت سلولوئیدی (Strip Crown) ثنایای شیری: Explorer Flash Removal"
      }
    ],
    "relatedCategoryIds": [
      "cat-pediatric-dentistry"
    ],
    "relatedTaskIds": [
      "ped-strip-crown-anterior"
    ],
    "relatedGlossaryIds": [
      "gls-ped-01",
      "gls-ped-02",
      "gls-ped-03"
    ],
    "relatedQuestionIds": [
      "q-ped-08"
    ],
    "referenceIds": [
      "ref-mcdonald-11e",
      "ref-aapd-pediatric-manual"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-ortho-bases",
    "slug": "ortho-bases",
    "domainId": "orthodontics",
    "domainTitleFa": "ارتودنسی",
    "domainTitleEn": "Orthodontics Mechanics",
    "titleFa": "استاندارد تراش زوایای بیس کست مطالعاتی ارتودنسی (ABO Trim)",
    "titleEn": "Orthodontic Study Cast Base Angles (ABO Standard)",
    "descriptionFa": "تقارن زوایای خلفی، پهنه‌های جانبی و قدامی‌های ۲۵–۳۰ درجه فک بالا در برابر قوس گرد فک پایین",
    "imageId": "img-p5-svg-ortho-bases",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-ortho-bases-hs-1",
        "labelFa": "Maxillary Pointed Anterior",
        "labelEn": "Maxillary Pointed Anterior",
        "xPercent": 23,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی اول در استاندارد تراش زوایای بیس کست مطالعاتی ارتودنسی (ABO Trim): Maxillary Pointed Anterior"
      },
      {
        "id": "img-p5-svg-ortho-bases-hs-2",
        "labelFa": "Mandibular Rounded Anterior",
        "labelEn": "Mandibular Rounded Anterior",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی دوم در استاندارد تراش زوایای بیس کست مطالعاتی ارتودنسی (ABO Trim): Mandibular Rounded Anterior"
      },
      {
        "id": "img-p5-svg-ortho-bases-hs-3",
        "labelFa": "Symmetric Heel Cuts",
        "labelEn": "Symmetric Heel Cuts",
        "xPercent": 77,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی سوم در استاندارد تراش زوایای بیس کست مطالعاتی ارتودنسی (ABO Trim): Symmetric Heel Cuts"
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "Maxillary Pointed Anterior",
        "labelEn": "Maxillary Pointed Anterior",
        "noteFa": "نقطه کلیدی اول در استاندارد تراش زوایای بیس کست مطالعاتی ارتودنسی (ABO Trim): Maxillary Pointed Anterior"
      },
      {
        "labelFa": "Mandibular Rounded Anterior",
        "labelEn": "Mandibular Rounded Anterior",
        "noteFa": "نقطه کلیدی دوم در استاندارد تراش زوایای بیس کست مطالعاتی ارتودنسی (ABO Trim): Mandibular Rounded Anterior"
      },
      {
        "labelFa": "Symmetric Heel Cuts",
        "labelEn": "Symmetric Heel Cuts",
        "noteFa": "نقطه کلیدی سوم در استاندارد تراش زوایای بیس کست مطالعاتی ارتودنسی (ABO Trim): Symmetric Heel Cuts"
      }
    ],
    "relatedCategoryIds": [
      "cat-orthodontics"
    ],
    "relatedTaskIds": [
      "ortho-cast-trimming-bases"
    ],
    "relatedGlossaryIds": [
      "gls-ortho-01",
      "gls-ortho-02",
      "gls-ortho-03"
    ],
    "relatedQuestionIds": [
      "q-ortho-02"
    ],
    "referenceIds": [
      "ref-proffit-6e",
      "ref-graber-7e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-ortho-ceph",
    "slug": "ortho-ceph",
    "domainId": "orthodontics",
    "domainTitleFa": "ارتودنسی",
    "domainTitleEn": "Orthodontics Mechanics",
    "titleFa": "نقاط و زوایای اصلی لترال سفالومتری (S, N, A, B, SNA, SNB, ANB)",
    "titleEn": "Lateral Cephalometric Landmarks (Sella, Nasion, A/B Points)",
    "descriptionFa": "تحلیل رابطه اسکلتی فک بالا و پایین با پایه جمجمه (زاویه SNA≈۸۲°، SNB≈۸۰° و ANB≈۲°)",
    "imageId": "img-p5-svg-ortho-ceph",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-ortho-ceph-hs-1",
        "labelFa": "Sella-Nasion Plane",
        "labelEn": "Sella-Nasion Plane",
        "xPercent": 23,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی اول در نقاط و زوایای اصلی لترال سفالومتری (S, N, A, B, SNA, SNB, ANB): Sella-Nasion Plane"
      },
      {
        "id": "img-p5-svg-ortho-ceph-hs-2",
        "labelFa": "Point A & Point B",
        "labelEn": "Point A & Point B",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی دوم در نقاط و زوایای اصلی لترال سفالومتری (S, N, A, B, SNA, SNB, ANB): Point A & Point B"
      },
      {
        "id": "img-p5-svg-ortho-ceph-hs-3",
        "labelFa": "ANB Skeletal Angle",
        "labelEn": "ANB Skeletal Angle",
        "xPercent": 77,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی سوم در نقاط و زوایای اصلی لترال سفالومتری (S, N, A, B, SNA, SNB, ANB): ANB Skeletal Angle"
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "Sella-Nasion Plane",
        "labelEn": "Sella-Nasion Plane",
        "noteFa": "نقطه کلیدی اول در نقاط و زوایای اصلی لترال سفالومتری (S, N, A, B, SNA, SNB, ANB): Sella-Nasion Plane"
      },
      {
        "labelFa": "Point A & Point B",
        "labelEn": "Point A & Point B",
        "noteFa": "نقطه کلیدی دوم در نقاط و زوایای اصلی لترال سفالومتری (S, N, A, B, SNA, SNB, ANB): Point A & Point B"
      },
      {
        "labelFa": "ANB Skeletal Angle",
        "labelEn": "ANB Skeletal Angle",
        "noteFa": "نقطه کلیدی سوم در نقاط و زوایای اصلی لترال سفالومتری (S, N, A, B, SNA, SNB, ANB): ANB Skeletal Angle"
      }
    ],
    "relatedCategoryIds": [
      "cat-orthodontics"
    ],
    "relatedTaskIds": [
      "ortho-cephalometric-tracing"
    ],
    "relatedGlossaryIds": [
      "gls-ortho-01",
      "gls-ortho-02",
      "gls-ortho-03"
    ],
    "relatedQuestionIds": [
      "q-ortho-03"
    ],
    "referenceIds": [
      "ref-proffit-6e",
      "ref-graber-7e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-anat-premolar",
    "slug": "anat-premolar",
    "domainId": "dental-anatomy",
    "domainTitleFa": "آناتومی و مورفولوژی دندان",
    "domainTitleEn": "Dental Anatomy & Landmarks",
    "titleFa": "مقایسه پرمولر اول بالا (شیار طولی و ۲ ریشه) با پرمولر دوم پایین (Y-Pattern)",
    "titleEn": "Maxillary 1st Premolar vs Mandibular 2nd Premolar Occlusal Comparison",
    "descriptionFa": "وجود شیار رشدی مزیومارجینال در پرمولر اول بالا و الگوی سه‌کاسپی Y شکل در پرمولر دوم پایین",
    "imageId": "img-p5-svg-anat-premolar",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-anat-premolar-hs-1",
        "labelFa": "Mesial Marginal Groove",
        "labelEn": "Mesial Marginal Groove",
        "xPercent": 23,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی اول در مقایسه پرمولر اول بالا (شیار طولی و ۲ ریشه) با پرمولر دوم پایین (Y-Pattern): Mesial Marginal Groove"
      },
      {
        "id": "img-p5-svg-anat-premolar-hs-2",
        "labelFa": "3-Cusp Mandibular Y-Groove",
        "labelEn": "3-Cusp Mandibular Y-Groove",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی دوم در مقایسه پرمولر اول بالا (شیار طولی و ۲ ریشه) با پرمولر دوم پایین (Y-Pattern): 3-Cusp Mandibular Y-Groove"
      },
      {
        "id": "img-p5-svg-anat-premolar-hs-3",
        "labelFa": "Central Pit & Triangular Ridges",
        "labelEn": "Central Pit & Triangular Ridges",
        "xPercent": 77,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی سوم در مقایسه پرمولر اول بالا (شیار طولی و ۲ ریشه) با پرمولر دوم پایین (Y-Pattern): Central Pit & Triangular Ridges"
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "Mesial Marginal Groove",
        "labelEn": "Mesial Marginal Groove",
        "noteFa": "نقطه کلیدی اول در مقایسه پرمولر اول بالا (شیار طولی و ۲ ریشه) با پرمولر دوم پایین (Y-Pattern): Mesial Marginal Groove"
      },
      {
        "labelFa": "3-Cusp Mandibular Y-Groove",
        "labelEn": "3-Cusp Mandibular Y-Groove",
        "noteFa": "نقطه کلیدی دوم در مقایسه پرمولر اول بالا (شیار طولی و ۲ ریشه) با پرمولر دوم پایین (Y-Pattern): 3-Cusp Mandibular Y-Groove"
      },
      {
        "labelFa": "Central Pit & Triangular Ridges",
        "labelEn": "Central Pit & Triangular Ridges",
        "noteFa": "نقطه کلیدی سوم در مقایسه پرمولر اول بالا (شیار طولی و ۲ ریشه) با پرمولر دوم پایین (Y-Pattern): Central Pit & Triangular Ridges"
      }
    ],
    "relatedCategoryIds": [
      "cat-dental-anatomy"
    ],
    "relatedTaskIds": [
      "anat-premolar-occlusal-anatomy"
    ],
    "relatedGlossaryIds": [
      "gls-anat-01",
      "gls-anat-02",
      "gls-anat-03"
    ],
    "relatedQuestionIds": [
      "q-anat-03"
    ],
    "referenceIds": [
      "ref-wheelers-11e",
      "ref-ada-tooth-numbering"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-mat-acrylic",
    "slug": "mat-acrylic",
    "domainId": "dental-materials",
    "domainTitleFa": "مواد دندانی",
    "domainTitleEn": "Dental Materials Science",
    "titleFa": "چهار مرحله فیزیکی اختلاط رزین آکریلیک (شنی، نخی، خمیری، لاستیکی)",
    "titleEn": "Acrylic Resin Polymerization Stages (Sandy -> Stringy -> Dough -> Rubbery)",
    "descriptionFa": "انتخاب دقیق مرحله خمیری (Dough Stage) بدون چسبندگی برای فرم‌دهی تری اختصاصی و بیس رکورد",
    "imageId": "img-p5-svg-mat-acrylic",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-mat-acrylic-hs-1",
        "labelFa": "Sandy & Stringy Stages",
        "labelEn": "Sandy & Stringy Stages",
        "xPercent": 23,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی اول در چهار مرحله فیزیکی اختلاط رزین آکریلیک (شنی، نخی، خمیری، لاستیکی): Sandy & Stringy Stages"
      },
      {
        "id": "img-p5-svg-mat-acrylic-hs-2",
        "labelFa": "Optimal Dough Stage",
        "labelEn": "Optimal Dough Stage",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی دوم در چهار مرحله فیزیکی اختلاط رزین آکریلیک (شنی، نخی، خمیری، لاستیکی): Optimal Dough Stage"
      },
      {
        "id": "img-p5-svg-mat-acrylic-hs-3",
        "labelFa": "Rubbery / Stiff Rejection",
        "labelEn": "Rubbery / Stiff Rejection",
        "xPercent": 77,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی سوم در چهار مرحله فیزیکی اختلاط رزین آکریلیک (شنی، نخی، خمیری، لاستیکی): Rubbery / Stiff Rejection"
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "Sandy & Stringy Stages",
        "labelEn": "Sandy & Stringy Stages",
        "noteFa": "نقطه کلیدی اول در چهار مرحله فیزیکی اختلاط رزین آکریلیک (شنی، نخی، خمیری، لاستیکی): Sandy & Stringy Stages"
      },
      {
        "labelFa": "Optimal Dough Stage",
        "labelEn": "Optimal Dough Stage",
        "noteFa": "نقطه کلیدی دوم در چهار مرحله فیزیکی اختلاط رزین آکریلیک (شنی، نخی، خمیری، لاستیکی): Optimal Dough Stage"
      },
      {
        "labelFa": "Rubbery / Stiff Rejection",
        "labelEn": "Rubbery / Stiff Rejection",
        "noteFa": "نقطه کلیدی سوم در چهار مرحله فیزیکی اختلاط رزین آکریلیک (شنی، نخی، خمیری، لاستیکی): Rubbery / Stiff Rejection"
      }
    ],
    "relatedCategoryIds": [
      "cat-dental-materials"
    ],
    "relatedTaskIds": [
      "mat-acrylic-resin-manipulation"
    ],
    "relatedGlossaryIds": [
      "gls-mat-01",
      "gls-mat-02",
      "gls-mat-03"
    ],
    "relatedQuestionIds": [
      "q-mat-04"
    ],
    "referenceIds": [
      "ref-phillips-13e",
      "ref-craig-14e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-ic-sharps",
    "slug": "ic-sharps",
    "domainId": "infection-control",
    "domainTitleFa": "کنترل عفونت و استریلیزاسیون",
    "domainTitleEn": "Infection Control & Sterilization",
    "titleFa": "تکنیک یک‌دستی درپوش‌گذاری سرنگ (One-Handed Scoop) و باکس تیز",
    "titleEn": "One-Handed Needle Recapping Scoop & Sharps Disposal",
    "descriptionFa": "پرهیز کامل از نزدیک کردن دو دست به نوک سوزن؛ استفاده از اسکوپ تک‌دستی و تخلیه در ظرف مقاوم به سوراخ‌شدگی",
    "imageId": "img-p5-svg-ic-sharps",
    "supportsHotspots": true,
    "hotspots": [
      {
        "id": "img-p5-svg-ic-sharps-hs-1",
        "labelFa": "Never Two-Handed Recap",
        "labelEn": "Never Two-Handed Recap",
        "xPercent": 23,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی اول در تکنیک یک‌دستی درپوش‌گذاری سرنگ (One-Handed Scoop) و باکس تیز: Never Two-Handed Recap"
      },
      {
        "id": "img-p5-svg-ic-sharps-hs-2",
        "labelFa": "One-Handed Tray Scoop",
        "labelEn": "One-Handed Tray Scoop",
        "xPercent": 50,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی دوم در تکنیک یک‌دستی درپوش‌گذاری سرنگ (One-Handed Scoop) و باکس تیز: One-Handed Tray Scoop"
      },
      {
        "id": "img-p5-svg-ic-sharps-hs-3",
        "labelFa": "3/4 Full Sharps Box Limit",
        "labelEn": "3/4 Full Sharps Box Limit",
        "xPercent": 77,
        "yPercent": 45,
        "descriptionFa": "نقطه کلیدی سوم در تکنیک یک‌دستی درپوش‌گذاری سرنگ (One-Handed Scoop) و باکس تیز: 3/4 Full Sharps Box Limit"
      }
    ],
    "structuredCallouts": [
      {
        "labelFa": "Never Two-Handed Recap",
        "labelEn": "Never Two-Handed Recap",
        "noteFa": "نقطه کلیدی اول در تکنیک یک‌دستی درپوش‌گذاری سرنگ (One-Handed Scoop) و باکس تیز: Never Two-Handed Recap"
      },
      {
        "labelFa": "One-Handed Tray Scoop",
        "labelEn": "One-Handed Tray Scoop",
        "noteFa": "نقطه کلیدی دوم در تکنیک یک‌دستی درپوش‌گذاری سرنگ (One-Handed Scoop) و باکس تیز: One-Handed Tray Scoop"
      },
      {
        "labelFa": "3/4 Full Sharps Box Limit",
        "labelEn": "3/4 Full Sharps Box Limit",
        "noteFa": "نقطه کلیدی سوم در تکنیک یک‌دستی درپوش‌گذاری سرنگ (One-Handed Scoop) و باکس تیز: 3/4 Full Sharps Box Limit"
      }
    ],
    "relatedCategoryIds": [
      "cat-infection-control"
    ],
    "relatedTaskIds": [
      "ic-sharps-waste-management"
    ],
    "relatedGlossaryIds": [
      "gls-ic-01",
      "gls-ic-02",
      "gls-ic-03"
    ],
    "relatedQuestionIds": [
      "q-ic-08"
    ],
    "referenceIds": [
      "ref-cdc-dental-2016",
      "ref-cdc-duwl-quality"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-wm-rubber-dam",
    "slug": "wm-rubber-dam-isolation",
    "domainId": "operative-dentistry",
    "domainTitleFa": "دندانپزشکی ترمیمی",
    "domainTitleEn": "Operative Dentistry",
    "titleFa": "ایزولاسیون بالینی با رابردم و کلمپ",
    "titleEn": "Clinical Rubber Dam & Clamp Isolation",
    "descriptionFa": "تصویر واقعی استقرار کلمپ بال‌دار/بی‌بال و ورق رابردم با فریم خارج‌دهانی برای جداسازی میدان عمل.",
    "imageId": "img-op-rubber-dam",
    "supportsHotspots": false,
    "structuredCallouts": [
      {
        "labelFa": "فک کلمپ (Clamp Jaws)",
        "labelEn": "Clamp Jaws",
        "noteFa": "نشست چهارنقطه‌ای زیر کانتور طوق بدون فشار به لثه یا پاپیل."
      },
      {
        "labelFa": "ورق رابردم و معکوس‌سازی لبه",
        "labelEn": "Dam Inversion",
        "noteFa": "معکوس‌کردن لبه لاستیک داخل سالکوس برای ممانعت از نشت بزاق و آب."
      },
      {
        "labelFa": "فریم نگهداشته کشیده",
        "labelEn": "Rubber Dam Frame",
        "noteFa": "کشش یکنواخت ورق به خارج از میدان دید و حفاظت از راه هوایی."
      }
    ],
    "relatedCategoryIds": [
      "cat-operative"
    ],
    "relatedTaskIds": [
      "op-instruments-isolation"
    ],
    "relatedGlossaryIds": [
      "gls-op-01",
      "gls-op-02",
      "gls-op-03"
    ],
    "relatedQuestionIds": [
      "q-op-05",
      "q-op-11"
    ],
    "referenceIds": [
      "ref-sturdevant-7e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-wm-turbine-clinical",
    "slug": "wm-turbine-clinical",
    "domainId": "instruments-burs",
    "domainTitleFa": "ابزارها و فرزهای پره‌کلینیک",
    "domainTitleEn": "Preclinical Instruments & Burs",
    "titleFa": "توربین پرسرعت دندانپزشکی با اسپری خنک‌کننده",
    "titleEn": "High-Speed Dental Handpiece Turbine",
    "descriptionFa": "اجزای کلیدی سر توربین، کولت نگه‌دارنده فرز اصطکاکی (FG) و پورت‌های پاشش آب برای جلوگیری از آسیب حرارتی پالپ.",
    "imageId": "img-p5-wm-inst-turbine-clinical",
    "supportsHotspots": false,
    "structuredCallouts": [
      {
        "labelFa": "چاک اصطکاکی (Friction Grip)",
        "labelEn": "FG Chuck",
        "noteFa": "پذیرش فرزهای استاندارد ۱.۶ م‌م بدون لغزش در دورهای ۳۰۰ تا ۴۰۰ هزار RPM."
      },
      {
        "labelFa": "پورت اسپری آب-هوا",
        "labelEn": "Coolant Spray Ports",
        "noteFa": "تغذیه مداوم آب خنک به نوک فرز جهت پیشگیری از افزایش دما بیش از ۵.۵ درجه سانتی‌گراد."
      }
    ],
    "relatedCategoryIds": [
      "cat-operative",
      "cat-fixed-prosthodontics"
    ],
    "relatedTaskIds": [
      "op-instruments-isolation",
      "op-bur-identification-control"
    ],
    "relatedGlossaryIds": [
      "gls-op-01",
      "gls-op-02",
      "gls-op-03"
    ],
    "relatedQuestionIds": [],
    "referenceIds": [
      "ref-sturdevant-7e",
      "ref-phillips-13e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-wm-mirror-explorer",
    "slug": "wm-mirror-explorer",
    "domainId": "instruments-burs",
    "domainTitleFa": "ابزارها و فرزهای پره‌کلینیک",
    "domainTitleEn": "Preclinical Instruments & Burs",
    "titleFa": "آینه دهانی دید غیرمستقیم و کنارزدن بافت",
    "titleEn": "Front-Surface Dental Mouth Mirror",
    "descriptionFa": "کاربرد آینه دهانی در ارگونومی دندانپزشکی برای دید غیرمستقیم، بازتاب نور، کنارزدن زبان/گونه و ترانزایلومینیشن.",
    "imageId": "img-p5-wm-inst-mirror-explorer",
    "supportsHotspots": false,
    "structuredCallouts": [
      {
        "labelFa": "آینه سطح‌جلویی (Front-Surface)",
        "labelEn": "Front-Surface Mirror",
        "noteFa": "از بین بردن تصویر دوگانه (شبح) در مشاهده دندان‌های خلفی فک بالا."
      },
      {
        "labelFa": "زاویه ۴۵ درجه دسته",
        "labelEn": "Ergonomic Alignment",
        "noteFa": "نگه‌داشتن آینه با گرفتن مدادی اصلاح‌شده و تکیه‌گاه ثابت روی قوس فکی."
      }
    ],
    "relatedCategoryIds": [
      "cat-ergonomics-setup"
    ],
    "relatedTaskIds": [
      "erg-indirect-vision-transfer"
    ],
    "relatedGlossaryIds": [
      "gls-erg-01",
      "gls-erg-02",
      "gls-erg-03"
    ],
    "relatedQuestionIds": [
      "q-erg-06"
    ],
    "referenceIds": [
      "ref-modern-dental-14e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-wm-forceps-clinical",
    "slug": "wm-forceps-clinical",
    "domainId": "instruments-burs",
    "domainTitleFa": "ابزارها و فرزهای پره‌کلینیک",
    "domainTitleEn": "Preclinical Instruments & Burs",
    "titleFa": "ساختار فورسپس کشیدن دندان",
    "titleEn": "Dental Extraction Forceps Anatomy",
    "descriptionFa": "اجزای منقار آناتومیک، لولا و دسته شیاردار در فورسپس‌های جراحی و اصول انطباق تا حد امکان آپیکالی روی ریشه.",
    "imageId": "img-p5-wm-inst-forceps-clinical",
    "supportsHotspots": false,
    "structuredCallouts": [
      {
        "labelFa": "منقار (Beaks)",
        "labelEn": "Anatomical Beaks",
        "noteFa": "تطابق کامل با انحنای سرویکال تاج و ریشه تا بیشترین عمق زیرلثه‌ای ممکن."
      },
      {
        "labelFa": "مفصل و دسته (Hinge & Handle)",
        "labelEn": "Hinge & Serrated Handle",
        "noteFa": "انتقال کنترل‌شده نیروی بوکولینگوال و چرخشی بدون فشار ناگهانی روی تاج."
      }
    ],
    "relatedCategoryIds": [
      "cat-oral-surgery"
    ],
    "relatedTaskIds": [
      "os-extraction-flap-simulation"
    ],
    "relatedGlossaryIds": [
      "gls-os-01",
      "gls-os-02",
      "gls-os-03"
    ],
    "relatedQuestionIds": [
      "q-os-01",
      "q-os-09"
    ],
    "referenceIds": [
      "ref-hupp-7e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-wm-rad-endo-wl",
    "slug": "wm-rad-endo-wl",
    "domainId": "oral-radiology",
    "domainTitleFa": "رادیولوژی دهان",
    "domainTitleEn": "Oral Radiology",
    "titleFa": "گرافی پری‌اپیکال پایش طول کارکرد و پرکردگی ریشه",
    "titleEn": "Endodontic Working Length & Obturation Radiograph",
    "descriptionFa": "نمونه رادیوگرافی درمان ریشه برای تحلیل تطابق آپیکال، لامینا دورا و تراکم گوتاپرکا.",
    "imageId": "img-p5-wm-rad-endo-wl",
    "supportsHotspots": false,
    "structuredCallouts": [
      {
        "labelFa": "حد آپیکال پرکردگی",
        "labelEn": "Apical Limit",
        "noteFa": "پایان‌یافتن ماده پرکردنی در فاصله ۰.۵ تا ۲ م‌م از اپکس رادیوگرافیک."
      },
      {
        "labelFa": "پیوستگی لامینا دورا",
        "labelEn": "Lamina Dura Continuity",
        "noteFa": "بررسی تداوم کورتکس آلوئول و وضعیت فضای لیگامان پریودنتال اطراف ریشه."
      }
    ],
    "relatedCategoryIds": [
      "cat-oral-radiology",
      "cat-endodontics"
    ],
    "relatedTaskIds": [
      "endo-working-length-radiograph",
      "rad-landmarks-errors-interpretation"
    ],
    "relatedGlossaryIds": [
      "gls-rad-01",
      "gls-rad-02",
      "gls-rad-03"
    ],
    "relatedQuestionIds": [
      "q-endo-05"
    ],
    "referenceIds": [
      "ref-white-pharoah-8e",
      "ref-cohen-12e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-wm-ortho-angle-i",
    "slug": "wm-ortho-angle-i",
    "domainId": "orthodontics",
    "domainTitleFa": "ارتودنسی",
    "domainTitleEn": "Orthodontics",
    "titleFa": "رابطه مولری کلاس I انگل روی کست واقعی",
    "titleEn": "Angle Class I Molar Relationship Model",
    "descriptionFa": "نمای واقعی مدل مطالعه ارتودنسی کلاس I با قابلیت مقایسه مستقیم کنار مال‌اکلوژن کلاس II.",
    "imageId": "img-ortho-angle-i",
    "comparisonImageId": "img-ortho-angle-ii",
    "supportsHotspots": false,
    "structuredCallouts": [
      {
        "labelFa": "کاسپ مزیوباکال بالا",
        "labelEn": "MB Cusp of Maxillary 1st Molar",
        "noteFa": "در شیار باکال مولر اول پایین جای می‌گیرد (رابطه نرمال کلاس I)."
      },
      {
        "labelFa": "انترکاسپیشن قدامی و کانین",
        "labelEn": "Canine Relationship",
        "noteFa": "کانین بالا در امبرژور بین کانین و پرمولر اول پایین قرار دارد."
      }
    ],
    "relatedCategoryIds": [
      "cat-orthodontics"
    ],
    "relatedTaskIds": [
      "ortho-cast-occlusion-analysis"
    ],
    "relatedGlossaryIds": [
      "gls-ortho-01",
      "gls-ortho-02",
      "gls-ortho-03"
    ],
    "relatedQuestionIds": [
      "q-ortho-01",
      "q-ortho-11"
    ],
    "referenceIds": [
      "ref-proffit-6e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-wm-rpd-metal-framework",
    "slug": "wm-rpd-metal-framework",
    "domainId": "removable-partial-denture",
    "domainTitleFa": "پروتز پارسیل متحرک",
    "domainTitleEn": "Removable Partial Denture",
    "titleFa": "ارزیابی فریم‌ورک فلزی کروم‌کبالت روی کست گچی",
    "titleEn": "Cast Metal RPD Framework Verification",
    "descriptionFa": "نمای واقعی کنترل نشست رست‌ها، متصل‌کننده اصلی و بازوهای کلاسپ روی مستر کست.",
    "imageId": "img-rpd-metal-framework",
    "comparisonImageId": "img-rpd-wax-pattern",
    "supportsHotspots": false,
    "structuredCallouts": [
      {
        "labelFa": "نشست کامل رست اکلوزال",
        "labelEn": "Occlusal Rest Seating",
        "noteFa": "نبود فاصله بین کف رست و حفره آماده‌شده روی دندان پایه."
      },
      {
        "labelFa": "انطباق غیرفشاری بازوها",
        "labelEn": "Passive Clasp Adaptation",
        "noteFa": "بازوی نگهدارنده در آندرکات پیش‌بینی‌شده بدون حرکت دادن دندان پایه."
      }
    ],
    "relatedCategoryIds": [
      "cat-removable-partial-denture"
    ],
    "relatedTaskIds": [
      "rpd-wax-pattern-evaluation"
    ],
    "relatedGlossaryIds": [
      "gls-rpd-01",
      "gls-rpd-02",
      "gls-rpd-03"
    ],
    "relatedQuestionIds": [
      "q-rpd-11"
    ],
    "referenceIds": [
      "ref-mccracken-13e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-wm-fp-ceramic-crown-prep",
    "slug": "wm-fp-ceramic-crown-prep",
    "domainId": "fixed-prosthodontics",
    "domainTitleFa": "پروتز ثابت",
    "domainTitleEn": "Fixed Prosthodontics",
    "titleFa": "تراش واقعی روکش تمام‌سرامیک با خط خاتمه شولدر مدور",
    "titleEn": "All-Ceramic Crown Preparation Specimen",
    "descriptionFa": "نمونه واقعی تراش سرامیکی با زوایای داخلی گرد و خط خاتمه پیوسته برای توزیع تنش.",
    "imageId": "img-fp-ceramic-crown-prep",
    "comparisonImageId": "img-p5-svg-fp-crown-margin",
    "supportsHotspots": false,
    "structuredCallouts": [
      {
        "labelFa": "گردشدن زوایای خطی",
        "labelEn": "Rounded Line Angles",
        "noteFa": "جلوگیری از تمرکز تنش و شکست سرامیک زیر نیروهای اکلوزال."
      },
      {
        "labelFa": "تداوم مارجین محیطی",
        "labelEn": "Continuous Finish Line",
        "noteFa": "خط پایان واضح و هموار بدون لبه‌های J-شکل یا آندرکات."
      }
    ],
    "relatedCategoryIds": [
      "cat-fixed-prosthodontics"
    ],
    "relatedTaskIds": [
      "fp-anterior-all-ceramic",
      "fp-posterior-pfm-crown"
    ],
    "relatedGlossaryIds": [
      "gls-fp-01",
      "gls-fp-02",
      "gls-fp-03"
    ],
    "relatedQuestionIds": [
      "q-fp-03"
    ],
    "referenceIds": [
      "ref-shillingburg-4e",
      "ref-rosenstiel-6e"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-wm-ic-autoclave",
    "slug": "wm-ic-autoclave",
    "domainId": "infection-control",
    "domainTitleFa": "کنترل عفونت",
    "domainTitleEn": "Infection Control",
    "titleFa": "واحد استریلیزاسیون مرکزی و اتوکلاو بخار",
    "titleEn": "Central Dental Sterilization & Autoclave Unit",
    "descriptionFa": "سازمان‌دهی فضای تمیز و پک‌شده ابزارهای دندانی در واحد استریلیزاسیون آزمایشگاهی.",
    "imageId": "img-p5-wm-ic-autoclave-unit",
    "supportsHotspots": false,
    "structuredCallouts": [
      {
        "labelFa": "جداسازی جریان کثیف از تمیز",
        "labelEn": "Unidirectional Sterile Workflow",
        "noteFa": "پیشگیری از آلودگی متقاطع با رعایت مسیر یک‌طرفه دریافت، شستشو، پکینگ و اتوکلاو."
      },
      {
        "labelFa": "چیدمان آزاد بسته‌ها روی سینی",
        "labelEn": "Proper Pouch Loading",
        "noteFa": "قرارگیری بسته‌های کاغذ-پلاستیک بدون فشردگی برای نفوذ یکنواخت بخار."
      }
    ],
    "relatedCategoryIds": [
      "cat-infection-control"
    ],
    "relatedTaskIds": [
      "ic-spaudling-sterilization"
    ],
    "relatedGlossaryIds": [
      "gls-ic-01",
      "gls-ic-02",
      "gls-ic-03"
    ],
    "relatedQuestionIds": [
      "q-ic-02",
      "q-ic-04",
      "q-ic-05"
    ],
    "referenceIds": [
      "ref-cdc-dental-2016",
      "ref-cdc-2003-guidelines"
    ],
    "evidenceClassification": "established-science"
  },
  {
    "id": "atlas-wm-inst-probe",
    "slug": "wm-inst-probe",
    "domainId": "instruments-burs",
    "domainTitleFa": "ابزارها و فرزهای پره‌کلینیک",
    "domainTitleEn": "Preclinical Instruments & Burs",
    "titleFa": "پروب اکسپلورر تشخیصی (شماره ۶)",
    "titleEn": "Diagnostic Dental Explorer #6",
    "descriptionFa": "نمای نزدیک نوک سوند اکسپلورر برای ارزیابی لمسی پیوستگی مارجین و تشخیص پوسیدگی/جرم.",
    "imageId": "img-p5-wm-inst-probe-clinical",
    "supportsHotspots": false,
    "structuredCallouts": [
      {
        "labelFa": "حس لامسه‌ای پله مارجینال",
        "labelEn": "Tactile Margin Assessment",
        "noteFa": "عبور آرام نوک از خط خاتمه روکش یا ترمیم برای کشف اورهنگ یا گپ."
      },
      {
        "labelFa": "حفاظت از ریشه و عاج نرم",
        "labelEn": "Gentle Probing Force",
        "noteFa": "عدم اعمال نیروی سنگین درون حفره‌های نزدیک پالپ در تمرین ترمیمی."
      }
    ],
    "relatedCategoryIds": [
      "cat-periodontics",
      "cat-operative"
    ],
    "relatedTaskIds": [
      "perio-calculus-detection-explorer"
    ],
    "relatedGlossaryIds": [
      "gls-perio-01",
      "gls-perio-02",
      "gls-perio-03"
    ],
    "relatedQuestionIds": [
      "q-perio-07"
    ],
    "referenceIds": [
      "ref-carranza-13e"
    ],
    "evidenceClassification": "established-science"
  }
];
