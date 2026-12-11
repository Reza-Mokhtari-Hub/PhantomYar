import type { ContentDataset } from '@/src/services/contentRepository';
import type { ContentReviewWorkflowStatus, PracticalTask } from '@/src/types/content';

export type ValidationSeverity = 'error' | 'warning';

export interface ContentValidationIssue {
  severity: ValidationSeverity;
  code:
    | 'DUPLICATE_CATEGORY_ID'
    | 'DUPLICATE_CATEGORY_SLUG'
    | 'DUPLICATE_TASK_ID'
    | 'DUPLICATE_TASK_SLUG'
    | 'DUPLICATE_REFERENCE_ID'
    | 'DUPLICATE_IMAGE_ID'
    | 'DUPLICATE_IMAGE_PATH'
    | 'DUPLICATE_INSTRUMENT_ID'
    | 'DUPLICATE_INSTRUMENT_SLUG'
    | 'DUPLICATE_MATERIAL_ID'
    | 'DUPLICATE_MATERIAL_SLUG'
    | 'DUPLICATE_GLOSSARY_ID'
    | 'DUPLICATE_QUESTION_ID'
    | 'DUPLICATE_COMPETENCY_ID'
    | 'DUPLICATE_LEARNING_PATH_ID'
    | 'DUPLICATE_ATLAS_ID'
    | 'MISSING_CATEGORY_REF'
    | 'MISSING_TASK_REF'
    | 'MISSING_REFERENCE_LINK'
    | 'MISSING_IMAGE_LINK'
    | 'MISSING_INSTRUMENT_LINK'
    | 'MISSING_MATERIAL_LINK'
    | 'MISSING_COMPETENCY_LINK'
    | 'MISSING_ATLAS_LINK'
    | 'MISSING_QUESTION_LINK'
    | 'INVALID_IMAGE_PATH'
    | 'INVALID_STEP_ORDER'
    | 'INVALID_DELIVERABLE_STEP_LINK'
    | 'INVALID_RELATED_TASK_LINK'
    | 'INVALID_QUESTION_OPTION_INDEX'
    | 'INVALID_ATLAS_HOTSPOT_BOUNDS'
    | 'INVALID_RUBRIC_WEIGHT_SUM'
    | 'CATEGORY_TASK_MISMATCH';
  entityId: string;
  message: string;
}

export interface ContentValidationReport {
  isValid: boolean;
  errors: ContentValidationIssue[];
  warnings: ContentValidationIssue[];
  workflowStatusCounts: Record<ContentReviewWorkflowStatus, number>;
  averageTaskCompletenessPercent: number;
  stats: {
    categories: number;
    tasks: number;
    steps: number;
    references: number;
    images: number;
    instruments: number;
    materials: number;
    glossaryTerms: number;
    questions: number;
    competencies: number;
    learningPaths: number;
    atlasItems: number;
  };
}

/**
 * Calculates an objective, deterministic completeness percentage (0..100) for a PracticalTask.
 */
export function computeTaskCompletenessPercent(task: PracticalTask): number {
  const checks = [
    task.learningObjectives.length >= 2,
    task.steps.length >= 3,
    task.checkpoints.length >= 2,
    task.commonMistakes.length >= 2,
    task.evaluationCriteria.length >= 2,
    (task.clinicalLabNotes?.length ?? 0) >= 3,
    (task.rubricCriteria?.length ?? 0) >= 3,
    (task.competencyIds?.length ?? 0) >= 1,
    Boolean(task.evidenceClassification && task.epistemicNoteFa),
    task.images.length >= 1,
    task.referenceIds.length >= 1,
    (task.atlasIds?.length ?? 0) >= 1 || (task.glossary?.length ?? 0) >= 2,
  ];
  const passed = checks.filter(Boolean).length;
  return Math.round((passed / checks.length) * 100);
}

/**
 * Validates dataset consistency and referential integrity across all Phase 5 entities.
 */
export function validateContentDataset(
  dataset: ContentDataset,
  availablePublicPaths?: Set<string>
): ContentValidationReport {
  const errors: ContentValidationIssue[] = [];
  const warnings: ContentValidationIssue[] = [];

  const categoryIds = new Set<string>();
  const categorySlugs = new Set<string>();

  for (const cat of dataset.categories) {
    if (categoryIds.has(cat.id)) {
      errors.push({
        severity: 'error',
        code: 'DUPLICATE_CATEGORY_ID',
        entityId: cat.id,
        message: `شناسه تکراری برای بخش فانتوم: ${cat.id}`,
      });
    }
    categoryIds.add(cat.id);

    if (categorySlugs.has(cat.slug)) {
      errors.push({
        severity: 'error',
        code: 'DUPLICATE_CATEGORY_SLUG',
        entityId: cat.id,
        message: `نامک (slug) تکراری برای بخش فانتوم: ${cat.slug}`,
      });
    }
    categorySlugs.add(cat.slug);
  }

  const referenceIds = new Set<string>();
  for (const ref of dataset.references) {
    if (referenceIds.has(ref.id)) {
      errors.push({
        severity: 'error',
        code: 'DUPLICATE_REFERENCE_ID',
        entityId: ref.id,
        message: `شناسه تکراری برای منبع علمی: ${ref.id}`,
      });
    }
    referenceIds.add(ref.id);
  }

  const taskIds = new Set<string>();
  const taskSlugs = new Set<string>();
  const taskById = new Map(dataset.tasks.map((t) => [t.id, t]));
  const allStepIds = new Set<string>();
  let totalSteps = 0;

  for (const task of dataset.tasks) {
    if (taskIds.has(task.id)) {
      errors.push({
        severity: 'error',
        code: 'DUPLICATE_TASK_ID',
        entityId: task.id,
        message: `شناسه تکراری برای تمرین: ${task.id}`,
      });
    }
    taskIds.add(task.id);

    if (taskSlugs.has(task.slug)) {
      errors.push({
        severity: 'error',
        code: 'DUPLICATE_TASK_SLUG',
        entityId: task.id,
        message: `نامک (slug) تکراری برای تمرین: ${task.slug}`,
      });
    }
    taskSlugs.add(task.slug);

    for (const step of task.steps) {
      allStepIds.add(step.id);
      totalSteps += 1;
    }
  }

  const imageIds = new Set<string>();
  const imagePaths = new Set<string>();
  for (const img of dataset.images) {
    if (imageIds.has(img.id)) {
      errors.push({
        severity: 'error',
        code: 'DUPLICATE_IMAGE_ID',
        entityId: img.id,
        message: `شناسه تکراری برای تصویر: ${img.id}`,
      });
    }
    imageIds.add(img.id);

    if (imagePaths.has(img.localPath)) {
      warnings.push({
        severity: 'warning',
        code: 'DUPLICATE_IMAGE_PATH',
        entityId: img.id,
        message: `مسیر فایل تصویر تکراری است: ${img.localPath}`,
      });
    }
    imagePaths.add(img.localPath);

    if (!img.localPath.startsWith('/images/')) {
      warnings.push({
        severity: 'warning',
        code: 'INVALID_IMAGE_PATH',
        entityId: img.id,
        message: `مسیر تصویر محلی باید با /images/ آغاز شود: ${img.localPath}`,
      });
    } else if (availablePublicPaths && !availablePublicPaths.has(img.localPath)) {
      warnings.push({
        severity: 'warning',
        code: 'INVALID_IMAGE_PATH',
        entityId: img.id,
        message: `فایل تصویر در پوشه public/ یافت نشد: ${img.localPath}`,
      });
    }

    if (img.associatedCategoryId && !categoryIds.has(img.associatedCategoryId)) {
      errors.push({
        severity: 'error',
        code: 'MISSING_CATEGORY_REF',
        entityId: img.id,
        message: `تصویر ${img.id} به بخش نامعتبر ارجاع دارد: ${img.associatedCategoryId}`,
      });
    }

    if (img.associatedTaskId && !taskIds.has(img.associatedTaskId)) {
      errors.push({
        severity: 'error',
        code: 'MISSING_TASK_REF',
        entityId: img.id,
        message: `تصویر ${img.id} به تمرین نامعتبر ارجاع دارد: ${img.associatedTaskId}`,
      });
    }

    if (img.associatedStepId && !allStepIds.has(img.associatedStepId)) {
      warnings.push({
        severity: 'warning',
        code: 'INVALID_DELIVERABLE_STEP_LINK',
        entityId: img.id,
        message: `تصویر ${img.id} به مرحله نامعتبر ارجاع دارد: ${img.associatedStepId}`,
      });
    }
  }

  const instruments = dataset.instruments ?? [];
  const instrumentIds = new Set<string>();
  const instrumentSlugs = new Set<string>();
  for (const inst of instruments) {
    if (instrumentIds.has(inst.id)) {
      errors.push({
        severity: 'error',
        code: 'DUPLICATE_INSTRUMENT_ID',
        entityId: inst.id,
        message: `شناسه تکراری برای ابزار: ${inst.id}`,
      });
    }
    instrumentIds.add(inst.id);

    if (instrumentSlugs.has(inst.slug)) {
      errors.push({
        severity: 'error',
        code: 'DUPLICATE_INSTRUMENT_SLUG',
        entityId: inst.id,
        message: `نامک (slug) تکراری برای ابزار: ${inst.slug}`,
      });
    }
    instrumentSlugs.add(inst.slug);

    for (const catId of inst.relatedCategoryIds) {
      if (!categoryIds.has(catId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_CATEGORY_REF',
          entityId: inst.id,
          message: `ابزار ${inst.id} به بخش نامعتبر ارجاع دارد: ${catId}`,
        });
      }
    }
    for (const tId of inst.relatedTaskIds) {
      if (!taskIds.has(tId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_TASK_REF',
          entityId: inst.id,
          message: `ابزار ${inst.id} به تمرین نامعتبر ارجاع دارد: ${tId}`,
        });
      }
    }
    for (const imgId of inst.imageIds) {
      if (!imageIds.has(imgId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_IMAGE_LINK',
          entityId: inst.id,
          message: `تصویر ابزار یافت نشد (${imgId}) در ${inst.id}`,
        });
      }
    }
    for (const refId of inst.referenceIds) {
      if (!referenceIds.has(refId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_REFERENCE_LINK',
          entityId: inst.id,
          message: `منبع ابزار یافت نشد (${refId}) در ${inst.id}`,
        });
      }
    }
  }

  const materials = dataset.materials ?? [];
  const materialIds = new Set<string>();
  const materialSlugs = new Set<string>();
  for (const mat of materials) {
    if (materialIds.has(mat.id)) {
      errors.push({
        severity: 'error',
        code: 'DUPLICATE_MATERIAL_ID',
        entityId: mat.id,
        message: `شناسه تکراری برای ماده دندانی: ${mat.id}`,
      });
    }
    materialIds.add(mat.id);

    if (materialSlugs.has(mat.slug)) {
      errors.push({
        severity: 'error',
        code: 'DUPLICATE_MATERIAL_SLUG',
        entityId: mat.id,
        message: `نامک (slug) تکراری برای ماده دندانی: ${mat.slug}`,
      });
    }
    materialSlugs.add(mat.slug);

    for (const catId of mat.relatedCategoryIds) {
      if (!categoryIds.has(catId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_CATEGORY_REF',
          entityId: mat.id,
          message: `ماده ${mat.id} به بخش نامعتبر ارجاع دارد: ${catId}`,
        });
      }
    }
    for (const tId of mat.relatedTaskIds) {
      if (!taskIds.has(tId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_TASK_REF',
          entityId: mat.id,
          message: `ماده ${mat.id} به تمرین نامعتبر ارجاع دارد: ${tId}`,
        });
      }
    }
    for (const imgId of mat.imageIds) {
      if (!imageIds.has(imgId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_IMAGE_LINK',
          entityId: mat.id,
          message: `تصویر ماده یافت نشد (${imgId}) در ${mat.id}`,
        });
      }
    }
    for (const refId of mat.referenceIds) {
      if (!referenceIds.has(refId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_REFERENCE_LINK',
          entityId: mat.id,
          message: `منبع ماده یافت نشد (${refId}) در ${mat.id}`,
        });
      }
    }
  }

  const competencies = dataset.competencies ?? [];
  const competencyIds = new Set<string>();
  for (const comp of competencies) {
    if (competencyIds.has(comp.id)) {
      errors.push({
        severity: 'error',
        code: 'DUPLICATE_COMPETENCY_ID',
        entityId: comp.id,
        message: `شناسه تکراری برای صلاحیت: ${comp.id}`,
      });
    }
    competencyIds.add(comp.id);
    for (const tId of comp.requiredTaskIds) {
      if (!taskIds.has(tId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_TASK_REF',
          entityId: comp.id,
          message: `صلاحیت ${comp.id} به تمرین نامعتبر ارجاع دارد: ${tId}`,
        });
      }
    }
    for (const refId of comp.referenceIds) {
      if (!referenceIds.has(refId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_REFERENCE_LINK',
          entityId: comp.id,
          message: `منبع صلاحیت یافت نشد (${refId}) در ${comp.id}`,
        });
      }
    }
  }

  const atlasItems = dataset.atlasItems ?? [];
  const atlasIds = new Set<string>();
  for (const atlas of atlasItems) {
    if (atlasIds.has(atlas.id)) {
      errors.push({
        severity: 'error',
        code: 'DUPLICATE_ATLAS_ID',
        entityId: atlas.id,
        message: `شناسه تکراری برای نمای اطلس: ${atlas.id}`,
      });
    }
    atlasIds.add(atlas.id);
    if (!imageIds.has(atlas.imageId)) {
      errors.push({
        severity: 'error',
        code: 'MISSING_IMAGE_LINK',
        entityId: atlas.id,
        message: `تصویر اصلی اطلس یافت نشد (${atlas.imageId}) در ${atlas.id}`,
      });
    }
    for (const h of atlas.hotspots ?? []) {
      if (h.xPercent < 0 || h.xPercent > 100 || h.yPercent < 0 || h.yPercent > 100) {
        errors.push({
          severity: 'error',
          code: 'INVALID_ATLAS_HOTSPOT_BOUNDS',
          entityId: atlas.id,
          message: `مختصات نقطه تعاملی خارج از بازه ۰ تا ۱۰۰ در ${atlas.id}/${h.id}`,
        });
      }
    }
    for (const refId of atlas.referenceIds) {
      if (!referenceIds.has(refId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_REFERENCE_LINK',
          entityId: atlas.id,
          message: `منبع اطلس یافت نشد (${refId}) در ${atlas.id}`,
        });
      }
    }
  }

  const categoryTaskIdSets = new Map<string, Set<string>>();
  for (const cat of dataset.categories) {
    const catTaskSet = new Set<string>();
    for (const tId of cat.taskIds) {
      catTaskSet.add(tId);
      const linkedTask = taskById.get(tId);
      if (!linkedTask) {
        errors.push({
          severity: 'error',
          code: 'MISSING_TASK_REF',
          entityId: cat.id,
          message: `در بخش ${cat.id} تمرین ثبت‌شده یافت نشد: ${tId}`,
        });
      } else if (linkedTask.categoryId !== cat.id) {
        errors.push({
          severity: 'error',
          code: 'CATEGORY_TASK_MISMATCH',
          entityId: cat.id,
          message: `ناهمخوانی دسته‌بندی بین بخش ${cat.id} و تمرین ${linkedTask.id}`,
        });
      }
    }
    categoryTaskIdSets.set(cat.id, catTaskSet);
  }

  const workflowStatusCounts: Record<ContentReviewWorkflowStatus, number> = {
    draft: 0,
    'needs-source-verification': 0,
    'needs-scientific-review': 0,
    'ready-for-educational-review': 0,
    'reviewed-for-educational-use': 0,
  };
  let completenessSum = 0;

  for (const task of dataset.tasks) {
    const catTaskSet = categoryTaskIdSets.get(task.categoryId);
    if (catTaskSet && !catTaskSet.has(task.id)) {
      errors.push({
        severity: 'error',
        code: 'CATEGORY_TASK_MISMATCH',
        entityId: task.id,
        message: `تمرین ${task.id} در فهرست taskIds بخش ${task.categoryId} ثبت نشده است.`,
      });
    }

    const wfStatus = task.reviewStatus ?? 'needs-scientific-review';
    workflowStatusCounts[wfStatus] = (workflowStatusCounts[wfStatus] ?? 0) + 1;
    completenessSum += computeTaskCompletenessPercent(task);

    if (task.rubricCriteria && task.rubricCriteria.length > 0) {
      const weightSum = task.rubricCriteria.reduce((acc, c) => acc + c.weight, 0);
      if (Math.abs(weightSum - 1) > 0.02) {
        errors.push({
          severity: 'error',
          code: 'INVALID_RUBRIC_WEIGHT_SUM',
          entityId: task.id,
          message: `مجموع وزن معیارهای روبریک در تمرین ${task.id} برابر ۱ نیست (${weightSum}).`,
        });
      }
    }

    if (!categoryIds.has(task.categoryId)) {
      errors.push({
        severity: 'error',
        code: 'MISSING_CATEGORY_REF',
        entityId: task.id,
        message: `تمرین ${task.id} به بخش فانتوم نامعتبر متصل است: ${task.categoryId}`,
      });
    }

    for (const compId of task.competencyIds ?? []) {
      if (competencyIds.size > 0 && !competencyIds.has(compId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_COMPETENCY_LINK',
          entityId: task.id,
          message: `صلاحیت یافت نشد (${compId}) در تمرین ${task.id}`,
        });
      }
    }

    for (const atlId of task.atlasIds ?? []) {
      if (atlasIds.size > 0 && !atlasIds.has(atlId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_ATLAS_LINK',
          entityId: task.id,
          message: `نمای اطلس یافت نشد (${atlId}) در تمرین ${task.id}`,
        });
      }
    }

    for (const refId of task.referenceIds) {
      if (!referenceIds.has(refId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_REFERENCE_LINK',
          entityId: task.id,
          message: `منبع علمی یافت نشد (${refId}) در تمرین ${task.id}`,
        });
      }
    }

    for (const imgId of task.images) {
      if (!imageIds.has(imgId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_IMAGE_LINK',
          entityId: task.id,
          message: `تصویر یافت نشد (${imgId}) در تمرین ${task.id}`,
        });
      }
    }

    for (const instId of task.instrumentIds ?? []) {
      if (!instrumentIds.has(instId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_INSTRUMENT_LINK',
          entityId: task.id,
          message: `ابزار یافت نشد (${instId}) در تمرین ${task.id}`,
        });
      }
    }

    for (const matId of task.materialIds ?? []) {
      if (!materialIds.has(matId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_MATERIAL_LINK',
          entityId: task.id,
          message: `ماده مصرفی یافت نشد (${matId}) در تمرین ${task.id}`,
        });
      }
    }

    for (const relatedId of task.relatedTaskIds) {
      if (!taskIds.has(relatedId)) {
        warnings.push({
          severity: 'warning',
          code: 'INVALID_RELATED_TASK_LINK',
          entityId: task.id,
          message: `تمرین مرتبط یافت نشد (${relatedId}) در تمرین ${task.id}`,
        });
      }
    }

    const stepIds = new Set<string>();
    const sortedSteps = [...task.steps].sort((a, b) => a.order - b.order);
    sortedSteps.forEach((step, idx) => {
      stepIds.add(step.id);
      if (step.order !== idx + 1) {
        warnings.push({
          severity: 'warning',
          code: 'INVALID_STEP_ORDER',
          entityId: step.id,
          message: `شماره ترتیب مرحله (${step.order}) در تمرین ${task.id} با ترتیب پیوسته (${idx + 1}) هماهنگ نیست.`,
        });
      }
      for (const refId of step.referenceIds) {
        if (!referenceIds.has(refId)) {
          errors.push({
            severity: 'error',
            code: 'MISSING_REFERENCE_LINK',
            entityId: step.id,
            message: `منبع علمی یافت نشد (${refId}) در گام ${step.id}`,
          });
        }
      }
      for (const imgId of step.imageIds) {
        if (!imageIds.has(imgId)) {
          errors.push({
            severity: 'error',
            code: 'MISSING_IMAGE_LINK',
            entityId: step.id,
            message: `تصویر یافت نشد (${imgId}) در گام ${step.id}`,
          });
        }
      }
    });

    for (const del of task.deliverables) {
      for (const sId of del.relatedStepIds) {
        if (!stepIds.has(sId)) {
          warnings.push({
            severity: 'warning',
            code: 'INVALID_DELIVERABLE_STEP_LINK',
            entityId: del.id,
            message: `مورد تحویلی ${del.id} به مرحله نامعتبر ارجاع دارد: ${sId}`,
          });
        }
      }
    }
  }

  const glossaryTerms = dataset.glossaryTerms ?? [];
  const glossaryIds = new Set<string>();
  for (const term of glossaryTerms) {
    if (glossaryIds.has(term.id)) {
      errors.push({
        severity: 'error',
        code: 'DUPLICATE_GLOSSARY_ID',
        entityId: term.id,
        message: `شناسه تکراری برای واژه: ${term.id}`,
      });
    }
    glossaryIds.add(term.id);

    if (!categoryIds.has(term.categoryId)) {
      errors.push({
        severity: 'error',
        code: 'MISSING_CATEGORY_REF',
        entityId: term.id,
        message: `واژه ${term.id} به بخش نامعتبر ارجاع دارد: ${term.categoryId}`,
      });
    }

    for (const tId of term.relatedTaskIds) {
      if (!taskIds.has(tId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_TASK_REF',
          entityId: term.id,
          message: `واژه ${term.id} به تمرین نامعتبر ارجاع دارد: ${tId}`,
        });
      }
    }

    for (const refId of term.referenceIds) {
      if (!referenceIds.has(refId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_REFERENCE_LINK',
          entityId: term.id,
          message: `منبع علمی واژه یافت نشد (${refId}) در ${term.id}`,
        });
      }
    }
  }

  const questions = dataset.questions ?? [];
  const questionIds = new Set<string>();
  for (const q of questions) {
    if (questionIds.has(q.id)) {
      errors.push({
        severity: 'error',
        code: 'DUPLICATE_QUESTION_ID',
        entityId: q.id,
        message: `شناسه تکراری برای پرسش: ${q.id}`,
      });
    }
    questionIds.add(q.id);

    if (!categoryIds.has(q.categoryId)) {
      errors.push({
        severity: 'error',
        code: 'MISSING_CATEGORY_REF',
        entityId: q.id,
        message: `پرسش ${q.id} به بخش نامعتبر ارجاع دارد: ${q.categoryId}`,
      });
    }

    if (!taskIds.has(q.relatedTaskId)) {
      errors.push({
        severity: 'error',
        code: 'MISSING_TASK_REF',
        entityId: q.id,
        message: `پرسش ${q.id} به تمرین نامعتبر ارجاع دارد: ${q.relatedTaskId}`,
      });
    }

    if (q.relatedImageId && !imageIds.has(q.relatedImageId)) {
      errors.push({
        severity: 'error',
        code: 'MISSING_IMAGE_LINK',
        entityId: q.id,
        message: `تصویر پرسش یافت نشد (${q.relatedImageId}) در ${q.id}`,
      });
    }

    if (
      q.correctOptionIndex !== undefined &&
      (!Array.isArray(q.options) ||
        q.correctOptionIndex < 0 ||
        q.correctOptionIndex >= q.options.length)
    ) {
      errors.push({
        severity: 'error',
        code: 'INVALID_QUESTION_OPTION_INDEX',
        entityId: q.id,
        message: `شاخص گزینه صحیح (${q.correctOptionIndex}) در پرسش ${q.id} معتبر نیست.`,
      });
    }

    for (const refId of q.referenceIds) {
      if (!referenceIds.has(refId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_REFERENCE_LINK',
          entityId: q.id,
          message: `منبع علمی پرسش یافت نشد (${refId}) در ${q.id}`,
        });
      }
    }
  }

  const learningPaths = dataset.learningPaths ?? [];
  const pathIds = new Set<string>();
  for (const lp of learningPaths) {
    if (pathIds.has(lp.id)) {
      errors.push({
        severity: 'error',
        code: 'DUPLICATE_LEARNING_PATH_ID',
        entityId: lp.id,
        message: `شناسه تکراری برای مسیر یادگیری: ${lp.id}`,
      });
    }
    pathIds.add(lp.id);

    for (const compId of lp.competencyIds) {
      if (competencyIds.size > 0 && !competencyIds.has(compId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_COMPETENCY_LINK',
          entityId: lp.id,
          message: `صلاحیت نامعتبر در مسیر ${lp.id}: ${compId}`,
        });
      }
    }

    for (const st of lp.stages) {
      for (const tId of st.taskIds) {
        if (!taskIds.has(tId)) {
          errors.push({
            severity: 'error',
            code: 'MISSING_TASK_REF',
            entityId: lp.id,
            message: `تمرین نامعتبر در مسیر ${lp.id}/${st.id}: ${tId}`,
          });
        }
      }
      for (const qId of st.recommendedQuestionIds) {
        if (!questionIds.has(qId)) {
          errors.push({
            severity: 'error',
            code: 'MISSING_QUESTION_LINK',
            entityId: lp.id,
            message: `سوال نامعتبر در مسیر ${lp.id}/${st.id}: ${qId}`,
          });
        }
      }
      for (const atlId of st.atlasItemIds ?? []) {
        if (atlasIds.size > 0 && !atlasIds.has(atlId)) {
          errors.push({
            severity: 'error',
            code: 'MISSING_ATLAS_LINK',
            entityId: lp.id,
            message: `نمای اطلس نامعتبر در مسیر ${lp.id}/${st.id}: ${atlId}`,
          });
        }
      }
    }

    for (const fq of lp.finalAssessmentQuestionIds) {
      if (!questionIds.has(fq)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_QUESTION_LINK',
          entityId: lp.id,
          message: `سوال ارزیابی پایانی نامعتبر در مسیر ${lp.id}: ${fq}`,
        });
      }
    }

    for (const refId of lp.referenceIds) {
      if (!referenceIds.has(refId)) {
        errors.push({
          severity: 'error',
          code: 'MISSING_REFERENCE_LINK',
          entityId: lp.id,
          message: `منبع نامعتبر در مسیر ${lp.id}: ${refId}`,
        });
      }
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
    workflowStatusCounts,
    averageTaskCompletenessPercent:
      dataset.tasks.length > 0 ? Math.round(completenessSum / dataset.tasks.length) : 0,
    stats: {
      categories: dataset.categories.length,
      tasks: dataset.tasks.length,
      steps: totalSteps,
      references: dataset.references.length,
      images: dataset.images.length,
      instruments: instruments.length,
      materials: materials.length,
      glossaryTerms: glossaryTerms.length,
      questions: questions.length,
      competencies: competencies.length,
      learningPaths: learningPaths.length,
      atlasItems: atlasItems.length,
    },
  };
}

export function exportAuditReportJson(report: ContentValidationReport): string {
  return JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      ...report,
    },
    null,
    2
  );
}

export function exportAuditTasksCsv(tasks: PracticalTask[]): string {
  const header = [
    'taskId',
    'categoryId',
    'titleFa',
    'titleEn',
    'difficulty',
    'reviewStatus',
    'evidenceClassification',
    'completenessPercent',
    'stepsCount',
    'mistakesCount',
    'checkpointsCount',
    'rubricCount',
    'imagesCount',
    'referencesCount',
  ].join(',');

  const escapeCsv = (val: string | number) => {
    const str = String(val);
    return str.includes(',') || str.includes('"') || str.includes('\n')
      ? `"${str.replace(/"/g, '""')}"`
      : str;
  };

  const rows = tasks.map((t) =>
    [
      t.id,
      t.categoryId,
      t.titleFa,
      t.titleEn,
      t.difficulty,
      t.reviewStatus ?? 'needs-scientific-review',
      t.evidenceClassification ?? 'educational-simplification',
      computeTaskCompletenessPercent(t),
      t.steps.length,
      t.commonMistakes.length,
      t.checkpoints.length,
      t.rubricCriteria?.length ?? 0,
      t.images.length,
      t.referenceIds.length,
    ]
      .map(escapeCsv)
      .join(',')
  );

  return [header, ...rows].join('\n');
}
