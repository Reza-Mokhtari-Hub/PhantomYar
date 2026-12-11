import {
  defaultContentRepository,
  type ContentRepository,
} from '@/src/services/contentRepository';
import type { Category, PracticalTask } from '@/src/types/content';
import type { UserLocalState } from '@/src/types/user';

export type TaskProgressStatus = 'not-started' | 'in-progress' | 'completed';

export interface CategoryProgressItem {
  category: Category;
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  notStartedTasks: number;
  progressPercent: number;
  visitCount: number;
}

export interface CompletedTaskRecord {
  task: PracticalTask;
  completedAt?: string;
}

export interface ProgressSummary {
  totalTasks: number;
  completedTasksCount: number;
  inProgressTasksCount: number;
  notStartedTasksCount: number;
  completedChecklistItemsCount: number;
  overallCompletionPercent: number;
  categoryProgress: CategoryProgressItem[];
  recentlyCompletedTasks: CompletedTaskRecord[];
  mostVisitedCategories: CategoryProgressItem[];
}

export function getTaskStatus(
  taskId: string,
  state: UserLocalState
): TaskProgressStatus {
  if (state.completedTaskIds.includes(taskId)) {
    return 'completed';
  }
  const hasSteps = (state.completedStepIdsByTask[taskId]?.length ?? 0) > 0;
  const hasChecklist = Object.values(state.checklistStateByTask[taskId] ?? {}).some(
    (entry) => entry.completed
  );
  if (state.inProgressTaskIds.includes(taskId) || hasSteps || hasChecklist) {
    return 'in-progress';
  }
  return 'not-started';
}

export function calculateTaskChecklistProgress(
  task: PracticalTask,
  state: UserLocalState,
  repository: ContentRepository = defaultContentRepository
): {
  totalItems: number;
  completedItems: number;
  percent: number;
} {
  const groups = repository.getTaskChecklists(task);
  const taskChecklistMap = state.checklistStateByTask[task.id] ?? {};
  const completedSteps = new Set(state.completedStepIdsByTask[task.id] ?? []);

  let totalItems = 0;
  let completedItems = 0;

  for (const group of groups) {
    for (const item of group.items) {
      totalItems += 1;
      const isStepChecked =
        group.type === 'steps' && item.relatedStepId
          ? completedSteps.has(item.relatedStepId)
          : false;
      if (taskChecklistMap[item.id]?.completed || isStepChecked) {
        completedItems += 1;
      }
    }
  }

  const percent =
    totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

  return { totalItems, completedItems, percent };
}

export function calculateProgressSummary(
  state: UserLocalState,
  repository: ContentRepository = defaultContentRepository
): ProgressSummary {
  const categories = repository.getCategories();
  const tasks = repository.getTasks();

  let completedTasksCount = 0;
  let inProgressTasksCount = 0;
  let notStartedTasksCount = 0;

  for (const task of tasks) {
    const status = getTaskStatus(task.id, state);
    if (status === 'completed') completedTasksCount += 1;
    else if (status === 'in-progress') inProgressTasksCount += 1;
    else notStartedTasksCount += 1;
  }

  // Count completed checklist items across all tasks (without double counting steps)
  let completedChecklistItemsCount = 0;
  for (const [taskId, taskMap] of Object.entries(state.checklistStateByTask)) {
    const task = repository.getTaskById(taskId);
    if (task) {
      completedChecklistItemsCount += calculateTaskChecklistProgress(
        task,
        state,
        repository
      ).completedItems;
    } else {
      completedChecklistItemsCount += Object.values(taskMap).filter(
        (entry) => entry.completed
      ).length;
    }
  }

  // Also include any step completions for tasks without checklist entries yet
  for (const [taskId, stepIds] of Object.entries(state.completedStepIdsByTask)) {
    if (!state.checklistStateByTask[taskId] && !repository.getTaskById(taskId)) {
      completedChecklistItemsCount += stepIds.length;
    }
  }

  const overallCompletionPercent =
    tasks.length > 0 ? Math.round((completedTasksCount / tasks.length) * 100) : 0;

  const categoryProgress: CategoryProgressItem[] = categories.map((category) => {
    const catTasks = repository.getTasksByCategoryId(category.id);
    let completed = 0;
    let inProgress = 0;
    let notStarted = 0;

    for (const t of catTasks) {
      const s = getTaskStatus(t.id, state);
      if (s === 'completed') completed += 1;
      else if (s === 'in-progress') inProgress += 1;
      else notStarted += 1;
    }

    const progressPercent =
      catTasks.length > 0 ? Math.round((completed / catTasks.length) * 100) : 0;

    return {
      category,
      totalTasks: catTasks.length,
      completedTasks: completed,
      inProgressTasks: inProgress,
      notStartedTasks: notStarted,
      progressPercent,
      visitCount: state.categoryVisitCounts[category.id] ?? 0,
    };
  });

  const recentlyCompletedTasks: CompletedTaskRecord[] = state.completedTaskIds
    .map((taskId): CompletedTaskRecord | null => {
      const task = repository.getTaskById(taskId);
      if (!task) return null;
      return {
        task,
        completedAt: state.completedTaskDates[taskId],
      };
    })
    .filter((item): item is CompletedTaskRecord => item !== null)
    .sort((a, b) => (b.completedAt ?? '').localeCompare(a.completedAt ?? ''));

  const mostVisitedCategories = [...categoryProgress]
    .filter((item) => item.visitCount > 0)
    .sort((a, b) => b.visitCount - a.visitCount)
    .slice(0, 5);

  return {
    totalTasks: tasks.length,
    completedTasksCount,
    inProgressTasksCount,
    notStartedTasksCount,
    completedChecklistItemsCount,
    overallCompletionPercent,
    categoryProgress,
    recentlyCompletedTasks,
    mostVisitedCategories,
  };
}
