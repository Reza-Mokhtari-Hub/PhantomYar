import { CATEGORIES } from './categories/categories';
import { PRACTICAL_TASKS, PRACTICAL_TASK_TEMPLATE_SECTIONS } from './tasks/tasks';
import { REFERENCES } from './references/references';
import { EDUCATIONAL_IMAGES } from './images/images';
import { INSTRUMENTS } from './instruments/instruments';
import { MATERIALS } from './materials/materials';
import { GLOSSARY_TERMS } from './glossary/glossary';
import { KNOWLEDGE_QUESTIONS } from './questions/questions';
import { COMPETENCIES } from './competencies/competencies';
import { LEARNING_PATHS } from './learningPaths/learningPaths';
import { ATLAS_ITEMS } from './atlas/atlas';
import { defaultContentRepository } from '@/src/services/contentRepository';
import type {
  AtlasItem,
  Category,
  Competency,
  EducationalImage,
  GlossaryEntry,
  InstrumentItem,
  KnowledgeCheckQuestion,
  LearningPath,
  MaterialItem,
  PracticalTask,
  Reference,
} from '@/src/types/content';

export {
  CATEGORIES,
  PRACTICAL_TASKS,
  PRACTICAL_TASK_TEMPLATE_SECTIONS,
  REFERENCES,
  EDUCATIONAL_IMAGES,
  INSTRUMENTS,
  MATERIALS,
  GLOSSARY_TERMS,
  KNOWLEDGE_QUESTIONS,
  COMPETENCIES,
  LEARNING_PATHS,
  ATLAS_ITEMS,
  defaultContentRepository,
};

export function getAllCategories(): Category[] {
  return defaultContentRepository.getCategories();
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return defaultContentRepository.getCategoryBySlug(slug);
}

export function getCategoryById(id: string): Category | undefined {
  return defaultContentRepository.getCategoryById(id);
}

export function getAllTasks(): PracticalTask[] {
  return defaultContentRepository.getTasks();
}

export function getTaskBySlug(slug: string): PracticalTask | undefined {
  return defaultContentRepository.getTaskBySlug(slug);
}

export function getTaskById(id: string): PracticalTask | undefined {
  return defaultContentRepository.getTaskById(id);
}

export function getTasksByCategoryId(categoryId: string): PracticalTask[] {
  return defaultContentRepository.getTasksByCategoryId(categoryId);
}

export function getRelatedTasks(task: PracticalTask): PracticalTask[] {
  return defaultContentRepository.getRelatedTasks(task);
}

export function getReferencesByIds(ids: string[]): Reference[] {
  return defaultContentRepository.getReferencesByIds(ids);
}

export function getReferenceById(id: string): Reference | undefined {
  return defaultContentRepository.getReferenceById(id);
}

export function getImagesByTaskId(taskId: string): EducationalImage[] {
  return defaultContentRepository.getImagesForTask(taskId);
}

export function getImagesByCategoryId(categoryId: string): EducationalImage[] {
  return defaultContentRepository.getImagesForCategory(categoryId);
}

export function getAllInstruments(): InstrumentItem[] {
  return defaultContentRepository.getInstruments();
}

export function getInstrumentBySlug(slug: string): InstrumentItem | undefined {
  return defaultContentRepository.getInstrumentBySlug(slug);
}

export function getInstrumentById(id: string): InstrumentItem | undefined {
  return defaultContentRepository.getInstrumentById(id);
}

export function getInstrumentsForTask(task: PracticalTask): InstrumentItem[] {
  return defaultContentRepository.getInstrumentsByIds(task.instrumentIds ?? []);
}

export function getAllMaterials(): MaterialItem[] {
  return defaultContentRepository.getMaterials();
}

export function getMaterialBySlug(slug: string): MaterialItem | undefined {
  return defaultContentRepository.getMaterialBySlug(slug);
}

export function getMaterialById(id: string): MaterialItem | undefined {
  return defaultContentRepository.getMaterialById(id);
}

export function getMaterialsForTask(task: PracticalTask): MaterialItem[] {
  return defaultContentRepository.getMaterialsByIds(task.materialIds ?? []);
}

export function getAllGlossaryTerms(): GlossaryEntry[] {
  return defaultContentRepository.getGlossaryTerms();
}

export function getGlossaryByCategoryId(categoryId: string): GlossaryEntry[] {
  return defaultContentRepository.getGlossaryByCategoryId(categoryId);
}

export function getGlossaryByTaskId(taskId: string): GlossaryEntry[] {
  return defaultContentRepository.getGlossaryByTaskId(taskId);
}

export function getAllQuestions(): KnowledgeCheckQuestion[] {
  return defaultContentRepository.getQuestions();
}

export function getQuestionsByCategoryId(categoryId: string): KnowledgeCheckQuestion[] {
  return defaultContentRepository.getQuestionsByCategoryId(categoryId);
}

export function getQuestionsForTask(taskId: string): KnowledgeCheckQuestion[] {
  return defaultContentRepository.getQuestionsForTask(taskId);
}

export function getAllCompetencies(): Competency[] {
  return defaultContentRepository.getCompetencies();
}

export function getCompetencyById(id: string): Competency | undefined {
  return defaultContentRepository.getCompetencyById(id);
}

export function getAllLearningPaths(): LearningPath[] {
  return defaultContentRepository.getLearningPaths();
}

export function getLearningPathBySlug(slug: string): LearningPath | undefined {
  return defaultContentRepository.getLearningPathBySlug(slug);
}

export function getLearningPathById(id: string): LearningPath | undefined {
  return defaultContentRepository.getLearningPathById(id);
}

export function getAllAtlasItems(): AtlasItem[] {
  return defaultContentRepository.getAtlasItems();
}

export function getAtlasItemBySlug(slug: string): AtlasItem | undefined {
  return defaultContentRepository.getAtlasItemBySlug(slug);
}

export function getAtlasItemById(id: string): AtlasItem | undefined {
  return defaultContentRepository.getAtlasItemById(id);
}

export function getAtlasItemsForTask(taskId: string): AtlasItem[] {
  return defaultContentRepository.getAtlasItemsForTask(taskId);
}
