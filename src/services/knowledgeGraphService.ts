import {
  defaultContentRepository,
  type ContentRepository,
} from '@/src/services/contentRepository';
import type {
  AtlasItem,
  Competency,
  GlossaryEntry,
  InstrumentItem,
  LearningPath,
  MaterialItem,
  PracticalTask,
} from '@/src/types/content';

export interface TaskKnowledgeGraph {
  task: PracticalTask;
  prerequisiteTasks: PracticalTask[];
  dependentTasks: PracticalTask[];
  relatedTasks: PracticalTask[];
  competencies: Competency[];
  learningPaths: LearningPath[];
  atlasItems: AtlasItem[];
  instruments: InstrumentItem[];
  materials: MaterialItem[];
  glossaryEntries: GlossaryEntry[];
}

/**
 * Resolves bidirectional preclinical learning connections for a PracticalTask:
 * prerequisites, downstream unlocked tasks, competencies, paths, atlas plates,
 * instruments, materials, and glossary terminology.
 */
export function buildTaskKnowledgeGraph(
  task: PracticalTask,
  repository: ContentRepository = defaultContentRepository
): TaskKnowledgeGraph {
  const allTasks = repository.getTasks();
  const prerequisiteTasks = (task.prerequisiteTaskIds ?? [])
    .map((id) => repository.getTaskById(id))
    .filter((t): t is PracticalTask => Boolean(t));

  const dependentTasks = allTasks.filter(
    (other) =>
      other.id !== task.id && (other.prerequisiteTaskIds ?? []).includes(task.id)
  );

  const relatedTasks = repository.getRelatedTasks(task);

  const competencies = (task.competencyIds ?? [])
    .map((id) => repository.getCompetencyById(id))
    .filter((c): c is Competency => Boolean(c));

  const learningPaths = repository
    .getLearningPaths()
    .filter((lp) => lp.stages.some((st) => st.taskIds.includes(task.id)));

  const atlasItems = repository.getAtlasItemsForTask(task.id);
  const instruments = repository.getInstrumentsByIds(task.instrumentIds ?? []);
  const materials = repository.getMaterialsByIds(task.materialIds ?? []);
  const glossaryEntries = repository.getGlossaryByTaskId(task.id);

  return {
    task,
    prerequisiteTasks,
    dependentTasks,
    relatedTasks,
    competencies,
    learningPaths,
    atlasItems,
    instruments,
    materials,
    glossaryEntries,
  };
}
