import { CATEGORIES } from '@/src/data/categories/categories';
import { EDUCATIONAL_IMAGES } from '@/src/data/images/images';
import { INSTRUMENTS } from '@/src/data/instruments/instruments';
import { MATERIALS } from '@/src/data/materials/materials';
import { REFERENCES } from '@/src/data/references/references';
import { PRACTICAL_TASKS } from '@/src/data/tasks/tasks';
import { GLOSSARY_TERMS } from '@/src/data/glossary/glossary';
import { KNOWLEDGE_QUESTIONS } from '@/src/data/questions/questions';
import { COMPETENCIES } from '@/src/data/competencies/competencies';
import { LEARNING_PATHS } from '@/src/data/learningPaths/learningPaths';
import { ATLAS_ITEMS } from '@/src/data/atlas/atlas';
import type {
  AtlasItem,
  Category,
  ChecklistCategoryType,
  ChecklistItemDefinition,
  Competency,
  Deliverable,
  EducationalImage,
  EducationalStep,
  GlossaryEntry,
  InstrumentItem,
  KnowledgeCheckQuestion,
  LearningPath,
  MaterialItem,
  PracticalTask,
  Reference,
} from '@/src/types/content';

export interface ContentDataset {
  categories: Category[];
  tasks: PracticalTask[];
  references: Reference[];
  images: EducationalImage[];
  instruments?: InstrumentItem[];
  materials?: MaterialItem[];
  glossaryTerms?: GlossaryEntry[];
  questions?: KnowledgeCheckQuestion[];
  competencies?: Competency[];
  learningPaths?: LearningPath[];
  atlasItems?: AtlasItem[];
}

export interface TaskChecklistGroup {
  type: ChecklistCategoryType;
  titleFa: string;
  titleEn: string;
  items: ChecklistItemDefinition[];
}

export const CHECKLIST_GROUP_METADATA: {
  type: ChecklistCategoryType;
  titleFa: string;
  titleEn: string;
}[] = [
  { type: 'preparation', titleFa: 'چک‌لیست آماده‌سازی اولیه', titleEn: 'Preparation Checklist' },
  { type: 'instruments', titleFa: 'چک‌لیست ابزارهای موردنیاز', titleEn: 'Required Instruments' },
  { type: 'materials', titleFa: 'چک‌لیست مواد مصرفی', titleEn: 'Required Materials' },
  { type: 'steps', titleFa: 'چک‌لیست مراحل انجام کار', titleEn: 'Step Completion' },
  { type: 'quality-control', titleFa: 'چک‌لیست کنترل کیفیت', titleEn: 'Quality Control' },
  { type: 'deliverables', titleFa: 'چک‌لیست موارد قابل تحویل', titleEn: 'Deliverables' },
  { type: 'final-review', titleFa: 'چک‌لیست مرور نهایی', titleEn: 'Final Review' },
];

/**
 * Dataset-size-independent ContentRepository.
 * Uses indexed Maps so lookups remain O(1) even with hundreds of tasks and thousands of images.
 */
export class ContentRepository {
  private categoriesSorted: Category[];
  private categoryById: Map<string, Category>;
  private categoryBySlug: Map<string, Category>;
  private tasks: PracticalTask[];
  private taskById: Map<string, PracticalTask>;
  private taskBySlug: Map<string, PracticalTask>;
  private tasksByCategoryId: Map<string, PracticalTask[]>;
  private references: Reference[];
  private referenceById: Map<string, Reference>;
  private images: EducationalImage[];
  private imageById: Map<string, EducationalImage>;
  private imagesByTaskId: Map<string, EducationalImage[]>;
  private imagesByCategoryId: Map<string, EducationalImage[]>;
  private instruments: InstrumentItem[];
  private instrumentById: Map<string, InstrumentItem>;
  private instrumentBySlug: Map<string, InstrumentItem>;
  private materials: MaterialItem[];
  private materialById: Map<string, MaterialItem>;
  private materialBySlug: Map<string, MaterialItem>;
  private glossaryTerms: GlossaryEntry[];
  private glossaryById: Map<string, GlossaryEntry>;
  private glossaryByCategoryId: Map<string, GlossaryEntry[]>;
  private glossaryByTaskId: Map<string, GlossaryEntry[]>;
  private questions: KnowledgeCheckQuestion[];
  private questionById: Map<string, KnowledgeCheckQuestion>;
  private questionsByCategoryId: Map<string, KnowledgeCheckQuestion[]>;
  private questionsByTaskId: Map<string, KnowledgeCheckQuestion[]>;
  private competencies: Competency[];
  private competencyById: Map<string, Competency>;
  private learningPaths: LearningPath[];
  private learningPathById: Map<string, LearningPath>;
  private learningPathBySlug: Map<string, LearningPath>;
  private atlasItems: AtlasItem[];
  private atlasById: Map<string, AtlasItem>;
  private atlasBySlug: Map<string, AtlasItem>;
  private atlasByDomainId: Map<string, AtlasItem[]>;
  private atlasByTaskId: Map<string, AtlasItem[]>;

  constructor(dataset: ContentDataset) {
    this.categoriesSorted = [...dataset.categories].sort((a, b) => a.order - b.order);
    this.categoryById = new Map();
    this.categoryBySlug = new Map();
    for (const cat of this.categoriesSorted) {
      this.categoryById.set(cat.id, cat);
      this.categoryBySlug.set(cat.slug, cat);
    }

    this.tasks = [...dataset.tasks];
    this.taskById = new Map();
    this.taskBySlug = new Map();
    this.tasksByCategoryId = new Map();
    for (const task of this.tasks) {
      this.taskById.set(task.id, task);
      this.taskBySlug.set(task.slug, task);
      const list = this.tasksByCategoryId.get(task.categoryId) ?? [];
      list.push(task);
      this.tasksByCategoryId.set(task.categoryId, list);
    }

    this.references = [...dataset.references];
    this.referenceById = new Map();
    for (const ref of this.references) {
      this.referenceById.set(ref.id, ref);
    }

    this.images = [...dataset.images].sort((a, b) => a.order - b.order);
    this.imageById = new Map();
    this.imagesByTaskId = new Map();
    this.imagesByCategoryId = new Map();
    for (const img of this.images) {
      this.imageById.set(img.id, img);
      if (img.associatedTaskId) {
        const list = this.imagesByTaskId.get(img.associatedTaskId) ?? [];
        list.push(img);
        this.imagesByTaskId.set(img.associatedTaskId, list);
      }
      if (img.associatedCategoryId) {
        const list = this.imagesByCategoryId.get(img.associatedCategoryId) ?? [];
        list.push(img);
        this.imagesByCategoryId.set(img.associatedCategoryId, list);
      }
    }

    this.instruments = [...(dataset.instruments ?? [])];
    this.instrumentById = new Map();
    this.instrumentBySlug = new Map();
    for (const inst of this.instruments) {
      this.instrumentById.set(inst.id, inst);
      this.instrumentBySlug.set(inst.slug, inst);
    }

    this.materials = [...(dataset.materials ?? [])];
    this.materialById = new Map();
    this.materialBySlug = new Map();
    for (const mat of this.materials) {
      this.materialById.set(mat.id, mat);
      this.materialBySlug.set(mat.slug, mat);
    }

    this.glossaryTerms = [...(dataset.glossaryTerms ?? [])];
    this.glossaryById = new Map();
    this.glossaryByCategoryId = new Map();
    this.glossaryByTaskId = new Map();
    for (const entry of this.glossaryTerms) {
      this.glossaryById.set(entry.id, entry);
      const catList = this.glossaryByCategoryId.get(entry.categoryId) ?? [];
      catList.push(entry);
      this.glossaryByCategoryId.set(entry.categoryId, catList);
      for (const tId of entry.relatedTaskIds) {
        const tList = this.glossaryByTaskId.get(tId) ?? [];
        tList.push(entry);
        this.glossaryByTaskId.set(tId, tList);
      }
    }

    this.questions = [...(dataset.questions ?? [])];
    this.questionById = new Map();
    this.questionsByCategoryId = new Map();
    this.questionsByTaskId = new Map();
    for (const q of this.questions) {
      this.questionById.set(q.id, q);
      const catList = this.questionsByCategoryId.get(q.categoryId) ?? [];
      catList.push(q);
      this.questionsByCategoryId.set(q.categoryId, catList);
      const tList = this.questionsByTaskId.get(q.relatedTaskId) ?? [];
      tList.push(q);
      this.questionsByTaskId.set(q.relatedTaskId, tList);
    }

    this.competencies = [...(dataset.competencies ?? [])];
    this.competencyById = new Map();
    for (const comp of this.competencies) {
      this.competencyById.set(comp.id, comp);
    }

    this.learningPaths = [...(dataset.learningPaths ?? [])];
    this.learningPathById = new Map();
    this.learningPathBySlug = new Map();
    for (const lp of this.learningPaths) {
      this.learningPathById.set(lp.id, lp);
      this.learningPathBySlug.set(lp.slug, lp);
    }

    this.atlasItems = [...(dataset.atlasItems ?? [])];
    this.atlasById = new Map();
    this.atlasBySlug = new Map();
    this.atlasByDomainId = new Map();
    this.atlasByTaskId = new Map();
    for (const atlas of this.atlasItems) {
      this.atlasById.set(atlas.id, atlas);
      this.atlasBySlug.set(atlas.slug, atlas);
      const domList = this.atlasByDomainId.get(atlas.domainId) ?? [];
      domList.push(atlas);
      this.atlasByDomainId.set(atlas.domainId, domList);
      for (const tId of atlas.relatedTaskIds) {
        const tList = this.atlasByTaskId.get(tId) ?? [];
        tList.push(atlas);
        this.atlasByTaskId.set(tId, tList);
      }
    }
  }

  getCategories(): Category[] {
    return this.categoriesSorted;
  }

  getCategoryById(id: string): Category | undefined {
    return this.categoryById.get(id);
  }

  getCategoryBySlug(slug: string): Category | undefined {
    return this.categoryBySlug.get(slug);
  }

  getTasks(): PracticalTask[] {
    return this.tasks;
  }

  getTaskById(id: string): PracticalTask | undefined {
    return this.taskById.get(id);
  }

  getTaskBySlug(slug: string): PracticalTask | undefined {
    return this.taskBySlug.get(slug);
  }

  getTasksByCategoryId(categoryId: string): PracticalTask[] {
    return this.tasksByCategoryId.get(categoryId) ?? [];
  }

  getRelatedTasks(task: PracticalTask): PracticalTask[] {
    return task.relatedTaskIds
      .map((id) => this.taskById.get(id))
      .filter((t): t is PracticalTask => Boolean(t));
  }

  getReferences(): Reference[] {
    return this.references;
  }

  getReferenceById(id: string): Reference | undefined {
    return this.referenceById.get(id);
  }

  getReferencesByIds(ids: string[]): Reference[] {
    const seen = new Set<string>();
    const results: Reference[] = [];
    for (const id of ids) {
      if (seen.has(id)) continue;
      seen.add(id);
      const ref = this.referenceById.get(id);
      if (ref) results.push(ref);
    }
    return results;
  }

  getAllImages(): EducationalImage[] {
    return this.images;
  }

  getImageById(id: string): EducationalImage | undefined {
    return this.imageById.get(id);
  }

  getImagesByIds(ids: string[]): EducationalImage[] {
    const seen = new Set<string>();
    const results: EducationalImage[] = [];
    for (const id of ids) {
      if (seen.has(id)) continue;
      seen.add(id);
      const img = this.imageById.get(id);
      if (img) results.push(img);
    }
    return results.sort((a, b) => a.order - b.order);
  }

  getImagesForTask(taskId: string): EducationalImage[] {
    const task = this.taskById.get(taskId);
    const byTaskProp = this.imagesByTaskId.get(taskId) ?? [];
    const byTaskIds = task ? this.getImagesByIds(task.images) : [];
    const merged = new Map<string, EducationalImage>();
    for (const img of [...byTaskIds, ...byTaskProp]) {
      merged.set(img.id, img);
    }
    return Array.from(merged.values()).sort((a, b) => a.order - b.order);
  }

  getImagesForStep(taskId: string, stepId: string): EducationalImage[] {
    const task = this.taskById.get(taskId);
    const step = task?.steps.find((s) => s.id === stepId);
    const byStepIds = step ? this.getImagesByIds(step.imageIds) : [];
    const byAssoc = this.getImagesForTask(taskId).filter(
      (img) => img.associatedStepId === stepId
    );
    const merged = new Map<string, EducationalImage>();
    for (const img of [...byStepIds, ...byAssoc]) {
      merged.set(img.id, img);
    }
    return Array.from(merged.values()).sort((a, b) => a.order - b.order);
  }

  getImagesForCategory(categoryId: string): EducationalImage[] {
    return this.imagesByCategoryId.get(categoryId) ?? [];
  }

  getInstruments(): InstrumentItem[] {
    return this.instruments;
  }

  getInstrumentById(id: string): InstrumentItem | undefined {
    return this.instrumentById.get(id);
  }

  getInstrumentBySlug(slug: string): InstrumentItem | undefined {
    return this.instrumentBySlug.get(slug);
  }

  getInstrumentsByIds(ids: string[]): InstrumentItem[] {
    const seen = new Set<string>();
    const results: InstrumentItem[] = [];
    for (const id of ids) {
      if (seen.has(id)) continue;
      seen.add(id);
      const inst = this.instrumentById.get(id);
      if (inst) results.push(inst);
    }
    return results;
  }

  getMaterials(): MaterialItem[] {
    return this.materials;
  }

  getMaterialById(id: string): MaterialItem | undefined {
    return this.materialById.get(id);
  }

  getMaterialBySlug(slug: string): MaterialItem | undefined {
    return this.materialBySlug.get(slug);
  }

  getMaterialsByIds(ids: string[]): MaterialItem[] {
    const seen = new Set<string>();
    const results: MaterialItem[] = [];
    for (const id of ids) {
      if (seen.has(id)) continue;
      seen.add(id);
      const mat = this.materialById.get(id);
      if (mat) results.push(mat);
    }
    return results;
  }

  getGlossaryTerms(): GlossaryEntry[] {
    return this.glossaryTerms;
  }

  getGlossaryById(id: string): GlossaryEntry | undefined {
    return this.glossaryById.get(id);
  }

  getGlossaryByCategoryId(categoryId: string): GlossaryEntry[] {
    return this.glossaryByCategoryId.get(categoryId) ?? [];
  }

  getGlossaryByTaskId(taskId: string): GlossaryEntry[] {
    return this.glossaryByTaskId.get(taskId) ?? [];
  }

  getQuestions(): KnowledgeCheckQuestion[] {
    return this.questions;
  }

  getQuestionById(id: string): KnowledgeCheckQuestion | undefined {
    return this.questionById.get(id);
  }

  getQuestionsByCategoryId(categoryId: string): KnowledgeCheckQuestion[] {
    return this.questionsByCategoryId.get(categoryId) ?? [];
  }

  getQuestionsForTask(taskId: string): KnowledgeCheckQuestion[] {
    const task = this.taskById.get(taskId);
    const byTaskProp = this.questionsByTaskId.get(taskId) ?? [];
    const byIds = (task?.questionIds ?? [])
      .map((id) => this.questionById.get(id))
      .filter((q): q is KnowledgeCheckQuestion => Boolean(q));
    const merged = new Map<string, KnowledgeCheckQuestion>();
    for (const q of [...byTaskProp, ...byIds]) {
      merged.set(q.id, q);
    }
    return Array.from(merged.values());
  }

  getDeliverablesForTask(taskId: string): Deliverable[] {
    return this.taskById.get(taskId)?.deliverables ?? [];
  }

  getCompetencies(): Competency[] {
    return this.competencies;
  }

  getCompetencyById(id: string): Competency | undefined {
    return this.competencyById.get(id);
  }

  getLearningPaths(): LearningPath[] {
    return this.learningPaths;
  }

  getLearningPathById(id: string): LearningPath | undefined {
    return this.learningPathById.get(id);
  }

  getLearningPathBySlug(slug: string): LearningPath | undefined {
    return this.learningPathBySlug.get(slug);
  }

  getAtlasItems(): AtlasItem[] {
    return this.atlasItems;
  }

  getAtlasItemById(id: string): AtlasItem | undefined {
    return this.atlasById.get(id);
  }

  getAtlasItemBySlug(slug: string): AtlasItem | undefined {
    return this.atlasBySlug.get(slug);
  }

  getAtlasItemsByDomainId(domainId: string): AtlasItem[] {
    return this.atlasByDomainId.get(domainId) ?? [];
  }

  getAtlasItemsForTask(taskId: string): AtlasItem[] {
    const task = this.taskById.get(taskId);
    const byProp = this.atlasByTaskId.get(taskId) ?? [];
    const byIds = (task?.atlasIds ?? [])
      .map((id) => this.atlasById.get(id))
      .filter((a): a is AtlasItem => Boolean(a));
    const merged = new Map<string, AtlasItem>();
    for (const a of [...byProp, ...byIds]) {
      merged.set(a.id, a);
    }
    return Array.from(merged.values());
  }

  getStepsForTask(taskId: string): EducationalStep[] {
    const steps = this.taskById.get(taskId)?.steps ?? [];
    return [...steps].sort((a, b) => a.order - b.order);
  }

  /**
   * Builds the 7 categorized checklists for a task cleanly from explicit
   * checklist entries or derived task structure. Never fabricates items
   * when a task section is empty.
   */
  getTaskChecklists(task: PracticalTask): TaskChecklistGroup[] {
    const explicit = task.checklists ?? [];
    const byType = new Map<ChecklistCategoryType, ChecklistItemDefinition[]>();
    for (const meta of CHECKLIST_GROUP_METADATA) {
      byType.set(meta.type, []);
    }

    if (explicit.length > 0) {
      for (const item of explicit) {
        const list = byType.get(item.checklistType) ?? [];
        list.push(item);
        byType.set(item.checklistType, list);
      }
    } else {
      // Derive structured checklists purely from real task arrays if present
      task.preparation.forEach((prep, idx) => {
        byType.get('preparation')?.push({
          id: `${task.id}-prep-${idx + 1}`,
          checklistType: 'preparation',
          title: prep,
          isRequired: true,
        });
      });

      task.requiredInstruments.forEach((inst, idx) => {
        byType.get('instruments')?.push({
          id: `${task.id}-inst-${idx + 1}`,
          checklistType: 'instruments',
          title: inst,
          isRequired: true,
        });
      });

      task.requiredMaterials.forEach((mat, idx) => {
        byType.get('materials')?.push({
          id: `${task.id}-mat-${idx + 1}`,
          checklistType: 'materials',
          title: mat,
          isRequired: true,
        });
      });

      [...task.steps]
        .sort((a, b) => a.order - b.order)
        .forEach((step) => {
          byType.get('steps')?.push({
            id: `${task.id}-step-${step.id}`,
            checklistType: 'steps',
            title: `${step.order}. ${step.titleFa}`,
            description: step.titleEn,
            isRequired: true,
            relatedStepId: step.id,
          });
        });

      task.checkpoints.forEach((cp) => {
        byType.get('quality-control')?.push({
          id: `${task.id}-qc-${cp.id}`,
          checklistType: 'quality-control',
          title: cp.title,
          description: cp.description,
          isRequired: true,
          relatedStepId: cp.relatedStepIds[0],
        });
      });

      task.deliverables.forEach((del) => {
        byType.get('deliverables')?.push({
          id: `${task.id}-del-${del.id}`,
          checklistType: 'deliverables',
          title: del.title,
          description: del.description,
          isRequired: del.isMandatory,
          relatedStepId: del.relatedStepIds[0],
        });
      });

      task.evaluationCriteria.forEach((ev) => {
        byType.get('final-review')?.push({
          id: `${task.id}-final-${ev.id}`,
          checklistType: 'final-review',
          title: ev.title,
          description: ev.acceptanceThreshold,
          isRequired: true,
        });
      });
    }

    return CHECKLIST_GROUP_METADATA.map((meta) => ({
      ...meta,
      items: byType.get(meta.type) ?? [],
    }));
  }
}

export function createContentRepository(dataset: ContentDataset): ContentRepository {
  return new ContentRepository(dataset);
}

export const defaultContentRepository = new ContentRepository({
  categories: CATEGORIES,
  tasks: PRACTICAL_TASKS,
  references: REFERENCES,
  images: EDUCATIONAL_IMAGES,
  instruments: INSTRUMENTS,
  materials: MATERIALS,
  glossaryTerms: GLOSSARY_TERMS,
  questions: KNOWLEDGE_QUESTIONS,
  competencies: COMPETENCIES,
  learningPaths: LEARNING_PATHS,
  atlasItems: ATLAS_ITEMS,
});
