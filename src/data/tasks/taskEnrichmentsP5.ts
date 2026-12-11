import type {
  BloomLevel,
  CommonMistake,
  ContentReviewWorkflowStatus,
  EvaluationCriterion,
  EvidenceClassification,
  PracticalTask,
  RubricCriterion,
  TaskCheckpoint,
} from '@/src/types/content';
import { IMAGES_P5 } from '@/src/data/images/imagesP5';
import { ATLAS_ITEMS } from '@/src/data/atlas/atlas';

const CATEGORY_COMPETENCY_MAP: Record<string, string[]> = {
  'cat-operative': ['comp-05-operative-restorative'],
  'cat-endodontics': ['comp-06-endodontics-access'],
  'cat-fixed-prosthodontics': ['comp-07-prosthodontics-fixed-removable'],
  'cat-complete-denture': ['comp-07-prosthodontics-fixed-removable'],
  'cat-removable-partial-denture': ['comp-07-prosthodontics-fixed-removable'],
  'cat-periodontics': ['comp-08-periodontal-surgical-skills'],
  'cat-oral-surgery': ['comp-08-periodontal-surgical-skills', 'comp-01-infection-control'],
  'cat-pediatric-dentistry': ['comp-09-pediatric-ortho-prevention'],
  'cat-orthodontics': ['comp-09-pediatric-ortho-prevention'],
  'cat-oral-radiology': ['comp-10-radiology-interpretation'],
  'cat-dental-anatomy': ['comp-03-anatomy-morphology'],
  'cat-dental-materials': ['comp-04-materials-handling'],
  'cat-infection-control': ['comp-01-infection-control'],
  'cat-ergonomics-setup': ['comp-02-ergonomics-vision'],
};

const EXTRA_TASK_REFS: Record<string, string[]> = {
  'op-caries-diagnostic-removal': ['ref-merck-dental', 'ref-who-oral-surveys-5e'],
  'op-posterior-composite-prep': ['ref-pmc-baharin-2026'],
  'endo-retreatment-guttapercha-removal': ['ref-pmc-baharin-2026'],
  'fp-zirconia-crown-margin': ['ref-pmc-alrai-2025'],
  'fp-crown-cementation-cleanup': ['ref-pmc-alrai-2025'],
  'cd-facebow-articulator-mounting': ['ref-dawson-2007'],
  'anat-occlusion-functional-contacts': ['ref-dawson-2007'],
  'perio-plaque-index-oral-hygiene': ['ref-who-oral-surveys-5e'],
  'perio-hand-scaling-curettes': ['ref-pmc-zhang-2021'],
  'ortho-thermoplastic-retainer-lab': ['ref-pmc-elshazly-2021'],
  'mat-composite-shade-optical': ['ref-pmc-alayouni-2024'],
  'ic-ppe-hand-hygiene': ['ref-adea-competencies-2017'],
  'erg-posture-clock-zones': ['ref-adea-competencies-2017'],
  'ped-ssc-crown-prep': ['ref-pmc-aishwarya-2021'],
};

function inferBloomLevel(task: PracticalTask): BloomLevel {
  if (task.bloomLevel) return task.bloomLevel;
  const id = task.id;
  if (id.includes('errors') || id.includes('evaluation') || id.includes('remount') || id.includes('assessment')) {
    return 'evaluate';
  }
  if (
    id.includes('analysis') ||
    id.includes('classification') ||
    id.includes('localization') ||
    id.includes('selection') ||
    id.includes('identification') ||
    id.includes('charting') ||
    id.includes('tracing')
  ) {
    return 'analyze';
  }
  if (task.difficulty === 'introductory' && (id.includes('principles') || id.includes('intro') || id.includes('numbering'))) {
    return 'understand';
  }
  return 'apply-simulation';
}

function inferEvidenceClassification(task: PracticalTask): EvidenceClassification {
  if (task.evidenceClassification) return task.evidenceClassification;
  const cat = task.categoryId;
  if (cat === 'cat-dental-materials' || cat === 'cat-infection-control') {
    return task.id.includes('duwl') || task.id.includes('spaudling') || task.id.includes('ppe')
      ? 'established-science'
      : 'instructor-verification-required';
  }
  if (
    cat === 'cat-complete-denture' ||
    cat === 'cat-removable-partial-denture' ||
    task.id.includes('wax') ||
    task.id.includes('carving') ||
    task.id.includes('typodont')
  ) {
    return 'model-specific';
  }
  if (task.difficulty === 'introductory' && (task.id.includes('principles') || task.id.includes('intro'))) {
    return 'educational-simplification';
  }
  return 'established-science';
}

function buildEpistemicNoteFa(classification: EvidenceClassification, task: PracticalTask): string {
  switch (classification) {
    case 'established-science':
      return `اصول علمی و مقادیر مرجع این تمرین مستند به کتاب‌ها و راهنماهای معتبر است؛ اجرای نهایی روی تایپودونت یا مانیکن فانتوم بدون مداخله بالینی مستقیم و تحت نظارت مربی آزمایشگاه انجام می‌شود.`;
    case 'model-specific':
      return `پارامترهای فنی مطابق منابع استاندارد است، اما ابعاد بلوک/تایپودونت، نوع آکریل یا مدل آرتیکولاتور (${task.modelRequirement || 'مدل آزمایشگاه'}) ممکن است با برند تجهیزات دانشکده تفاوت جزئی داشته باشد.`;
    case 'educational-simplification':
      return `این تمرین به صورت گام‌به‌گام برای تسلط پایه‌ای دانشجوی پره‌کلینیک ساده‌سازی شده است؛ سناریوهای پیچیده بالینی نیازمند قضاوت استاد راهنما خواهند بود.`;
    case 'instructor-verification-required':
      return `نسبت‌های اختلاط، زمان کار و تنظیمات دستگاه در این تمرین تابع برگه دستورالعمل سازنده (IFU) و تایید مستقیم استاد راهنمای بخش است.`;
  }
}

function inferReviewStatus(task: PracticalTask, mistakesLen: number, checkpointsLen: number, criteriaLen: number): ContentReviewWorkflowStatus {
  if (task.reviewStatus) return task.reviewStatus;
  if (
    task.steps.length >= 3 &&
    mistakesLen >= 2 &&
    checkpointsLen >= 2 &&
    criteriaLen >= 2 &&
    task.referenceIds.length >= 1
  ) {
    return 'ready-for-educational-review';
  }
  return 'needs-scientific-review';
}

function ensureCommonMistakes(task: PracticalTask): CommonMistake[] {
  const existing = [...(task.commonMistakes ?? [])];
  const stepId = task.steps[0]?.id ?? `${task.id}-step-1`;
  const refIds = task.referenceIds.length > 0 ? [task.referenceIds[0]] : [];

  while (existing.length < 2) {
    const idx = existing.length + 1;
    if (idx === 1) {
      existing.push({
        id: `${task.id}-auto-mk-${idx}`,
        title: `بی‌دقتی در آماده‌سازی و زاویه کار در «${task.titleFa}»`,
        cause: 'شروع مرحله اصلی پیش از تثبیت تکیه‌گاه انگشتی (Fulcrum) یا بررسی ابعاد و خطوط مرجع مدل.',
        whyItMatters: 'خطاهای هندسی و زاویه‌ای اولیه در مراحل بعدی قابل جبران نبوده و باعث تضعیف ساختار مدل می‌شود.',
        prevention: 'پیش از هر برش یا مخلوط‌کردن ماده، ابزار، تکیه‌گاه و نقاط مرجع را با چک‌لیست مرحله اول تطبیق دهید.',
        correction: 'در مراحل اولیه با راهنمایی مربی کانتور را بازبینی کنید و از پیشروی شتاب‌زده بپرهیزید.',
        relatedStepIds: [stepId],
        referenceIds: refIds,
      });
    } else {
      existing.push({
        id: `${task.id}-auto-mk-${idx}`,
        title: 'فراموشی کنترل نهایی لبه‌ها و تطابق با معیار پذیرش',
        cause: 'اعتماد به ارزیابی چشمی سریع بدون به‌کارگیری پروب، گیج میلی‌متری یا آینه برای بازبینی کامل.',
        whyItMatters: 'پله‌های ظریف، حفره‌های باقی‌مانده یا بی‌نظمی مارجین مستقیماً موجب افت نمره در ارزیابی تحویل می‌شوند.',
        prevention: 'در ایستگاه کنترل نهایی با ابزار مدرج و نور کافی تمام سطوح را از چند زاویه بررسی کنید.',
        correction: 'اصلاح ملایم لبه‌ها با ابزار پرداخت دستی یا فرز فینیشینگ پیش از تحویل کار.',
        relatedStepIds: [task.steps[task.steps.length - 1]?.id ?? stepId],
        referenceIds: refIds,
      });
    }
  }
  return existing;
}

function ensureCheckpoints(task: PracticalTask): TaskCheckpoint[] {
  const existing = [...(task.checkpoints ?? [])];
  const firstStep = task.steps[0]?.id ?? `${task.id}-step-1`;
  const lastStep = task.steps[task.steps.length - 1]?.id ?? firstStep;
  const refIds = task.referenceIds.length > 0 ? [task.referenceIds[0]] : [];

  while (existing.length < 2) {
    const idx = existing.length + 1;
    if (idx === 1) {
      existing.push({
        id: `${task.id}-auto-cp-${idx}`,
        title: 'ایستگاه کنترل آماده‌سازی و موقعیت‌یابی اولیه',
        description: `تایید کامل صحت ابزارهای «${task.titleFa}»، تنظیم ارگونومی سر فانتوم و خط‌کشی یا طرح اولیه پیش از شروع مرحله اصلی.`,
        relatedStepIds: [firstStep],
        referenceIds: refIds,
      });
    } else {
      existing.push({
        id: `${task.id}-auto-cp-${idx}`,
        title: 'ایستگاه بازبینی کیفیت نهایی پیش از تحویل',
        description: 'کنترل سطوح، تقارن، صافی لبه‌ها و پاکیزگی کامل مدل با معیارهای پذیرش کمی و کیفی تمرین.',
        relatedStepIds: [lastStep],
        referenceIds: refIds,
      });
    }
  }
  return existing;
}

function ensureEvaluationCriteria(task: PracticalTask): EvaluationCriterion[] {
  const existing = [...(task.evaluationCriteria ?? [])];
  const refIds = task.referenceIds.length > 0 ? [task.referenceIds[0]] : [];

  while (existing.length < 2) {
    const idx = existing.length + 1;
    if (idx === 1) {
      existing.push({
        id: `${task.id}-auto-ev-${idx}`,
        title: 'دقت هندسی، ابعاد استاندارد و سلامت ساختار مجاور',
        acceptanceThreshold: 'انطباق کامل ابعاد و زوایا با راهنمای تمرین بدون آسیب به سطوح مجاور مدل.',
        rejectionCriteria: 'ایجاد بریدگی یا خراش روی دندان/بافت مجاور یا خروج ابعادی فراتر از دامنه پذیرش.',
        referenceIds: refIds,
      });
    } else {
      existing.push({
        id: `${task.id}-auto-ev-${idx}`,
        title: 'کیفیت سطح، پرداخت نهایی و رعایت استاندارد ایمنی',
        acceptanceThreshold: 'سطوح هموار، بدون حباب یا لبه تیز و ثبت کامل مراحل کنترل کیفیت.',
        rejectionCriteria: 'ناهمواری شدید سطحی، تخلخل قابل رویت یا رعایت‌نکردن پروتکل کنترل عفونت.',
        referenceIds: refIds,
      });
    }
  }
  return existing;
}

function ensureClinicalLabNotes(task: PracticalTask): string[] {
  const notes = [...(task.clinicalLabNotes ?? [])];
  const defaults = [
    `پیش از آغاز تمرین «${task.titleFa}»، چیدمان مرتب سینی ابزارها و بررسی سلامت نوک قلم‌ها یا فرزها سرعت و ایمنی کار را افزایش می‌دهد.`,
    'همیشه با تکیه‌گاه انگشتی (Fulcrum) پایدار روی دندان مجاور یا چانه مدل کار کنید و دید آینه را بدون خم‌شدن گردن تنظیم نمایید.',
    'نتیجه نهایی را از هر دو نمای مستقیم و غیرمستقیم همراه با پروب مدرج ارزیابی کنید تا پیش از تحویل به استاد خطای پنهانی باقی نماند.',
  ];
  for (const d of defaults) {
    if (notes.length >= 3) break;
    if (!notes.includes(d)) notes.push(d);
  }
  return notes;
}

function buildRubricCriteria(task: PracticalTask, criteria: EvaluationCriterion[]): RubricCriterion[] {
  if (task.rubricCriteria && task.rubricCriteria.length >= 3) {
    return task.rubricCriteria;
  }

  const c1 = criteria[0];
  const c2 = criteria[1] ?? criteria[0];

  const makeLevels = (
    notDesc: string,
    devDesc: string,
    compDesc: string,
    mastDesc: string
  ): RubricCriterion['levels'] => [
    { level: 'not-demonstrated', labelFa: 'نشان داده نشده', descriptorFa: notDesc, points: 0 },
    { level: 'developing', labelFa: 'در حال شکل‌گیری', descriptorFa: devDesc, points: 1 },
    { level: 'competent', labelFa: 'واجد صلاحیت', descriptorFa: compDesc, points: 2 },
    { level: 'mastered', labelFa: 'مسلط', descriptorFa: mastDesc, points: 3 },
  ];

  return [
    {
      id: `${task.id}-rub-prep`,
      titleFa: 'آماده‌سازی، ارگونومی و رعایت آسپسی',
      titleEn: 'Setup, Ergonomics & Safety',
      weight: 0.25,
      levels: makeLevels(
        'ابزارهای کلیدی ناقص یا پوسچر و اصول کنترل عفونت رعایت نشده است.',
        'چیدمان ابزار انجام شده اما تکیه‌گاه یا تنظیم سر فانتوم نیاز به تذکر مکرر دارد.',
        'ست کامل، پوسچر خنثی، پوشش‌های ایمنی و تکیه‌گاه پایدار پیش از شروع اجرا می‌شود.',
        'آماده‌سازی مستقل، بدون اتلاف وقت، همراه با تنظیم دقیق دید غیرمستقیم و نور.'
      ),
    },
    {
      id: `${task.id}-rub-geometry`,
      titleFa: c1.title,
      titleEn: 'Dimensional & Anatomical Precision',
      weight: 0.30,
      levels: makeLevels(
        c1.rejectionCriteria || 'خطای ابعادی یا آسیب جدی به ساختارهای مجاور دیده می‌شود.',
        'طرح کلی صحیح است ولی برخی زوایا، عمق یا کانتورها نیازمند اصلاح با راهنمایی هستند.',
        c1.acceptanceThreshold,
        'انطباق دقیق میلی‌متری و تقارن استاندارد با حفظ حداکثری ساختار مرجع.'
      ),
    },
    {
      id: `${task.id}-rub-finish`,
      titleFa: c2.title,
      titleEn: 'Surface Finish & Margin Quality',
      weight: 0.25,
      levels: makeLevels(
        c2.rejectionCriteria || 'لبه‌های ناهموار، پله‌دار یا تخلخل آشکار در نمونه مشاهده می‌شود.',
        'پرداخت اولیه انجام شده اما زبری جزئی یا بقایای اضافی در مارجین باقی است.',
        c2.acceptanceThreshold,
        'پرداخت هموار، پیوستگی کامل مارجین و کنترل دقیق با پروب و نور مناسب.'
      ),
    },
    {
      id: `${task.id}-rub-selfcheck`,
      titleFa: 'خودارزیابی و پیشگیری از خطاهای رایج',
      titleEn: 'Self-Assessment & Error Prevention',
      weight: 0.20,
      levels: makeLevels(
        'قادر به تشخیص خطاهای نمونه خود یا بیان معیار پذیرش تمرین نیست.',
        'بخشی از خطاها را پس از پرسش شناسایی می‌کند اما راهکار اصلاح دقیق ندارد.',
        'تمام ایستگاه‌های کنترل کیفیت را چک کرده و خطاهای احتمالی را پیش از تحویل اصلاح می‌کند.',
        'تحلیل مستقل علت خطا بر پایه اصول علمی و ارائه مستند چک‌لیست کامل.'
      ),
    },
  ];
}

export function enrichPracticalTasksP5(rawTasks: PracticalTask[]): PracticalTask[] {
  const imagesByTaskP5 = new Map<string, string[]>();
  for (const img of IMAGES_P5) {
    if (img.associatedTaskId) {
      const list = imagesByTaskP5.get(img.associatedTaskId) ?? [];
      list.push(img.id);
      imagesByTaskP5.set(img.associatedTaskId, list);
    }
  }

  const atlasByTask = new Map<string, string[]>();
  for (const item of ATLAS_ITEMS) {
    for (const tId of item.relatedTaskIds) {
      const list = atlasByTask.get(tId) ?? [];
      list.push(item.id);
      atlasByTask.set(tId, list);
    }
  }

  return rawTasks.map((task) => {
    const commonMistakes = ensureCommonMistakes(task);
    const checkpoints = ensureCheckpoints(task);
    const evaluationCriteria = ensureEvaluationCriteria(task);
    const clinicalLabNotes = ensureClinicalLabNotes(task);
    const bloomLevel = inferBloomLevel(task);
    const evidenceClassification = inferEvidenceClassification(task);
    const epistemicNoteFa = task.epistemicNoteFa ?? buildEpistemicNoteFa(evidenceClassification, task);

    const extraRefs = EXTRA_TASK_REFS[task.id] ?? [];
    const referenceIds = Array.from(new Set([...task.referenceIds, ...extraRefs]));

    const p5Imgs = imagesByTaskP5.get(task.id) ?? [];
    const images = Array.from(new Set([...(task.images ?? []), ...p5Imgs]));

    const linkedAtlasIds = atlasByTask.get(task.id) ?? [];
    const atlasIds = Array.from(new Set([...(task.atlasIds ?? []), ...linkedAtlasIds]));

    const defaultComps = CATEGORY_COMPETENCY_MAP[task.categoryId] ?? ['comp-05-operative-restorative'];
    const competencyIds = Array.from(new Set([...(task.competencyIds ?? []), ...defaultComps]));

    const rubricCriteria = buildRubricCriteria(task, evaluationCriteria);
    const enrichedWithRefs: PracticalTask = {
      ...task,
      referenceIds,
      images,
      atlasIds,
      competencyIds,
      bloomLevel,
      evidenceClassification,
      epistemicNoteFa,
      clinicalLabNotes,
      commonMistakes,
      checkpoints,
      evaluationCriteria,
      rubricCriteria,
      contentVersion: '5.0',
    };

    return {
      ...enrichedWithRefs,
      reviewStatus: inferReviewStatus(
        enrichedWithRefs,
        commonMistakes.length,
        checkpoints.length,
        evaluationCriteria.length
      ),
    };
  });
}
