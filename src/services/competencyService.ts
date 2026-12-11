import {
  defaultContentRepository,
  type ContentRepository,
} from '@/src/services/contentRepository';
import type { Competency } from '@/src/types/content';
import type { UserLocalState } from '@/src/types/user';

export interface CompetencyMasteryStatus {
  competency: Competency;
  completedTasksCount: number;
  requiredTasksCount: number;
  taskCompletionPercent: number;
  correctQuestionsCount: number;
  requiredQuestionsCount: number;
  questionMasteryPercent: number;
  labAttemptCount: number;
  averageLabScorePercent: number | null;
  overallMasteryPercent: number;
  statusLabelFa: string;
}

/**
 * Computes transparent, evidence-backed mastery across the 10 PhantomYar competencies
 * from locally completed tasks, answered knowledge-check questions, and virtual lab rubrics.
 */
export function calculateCompetencyMastery(
  state: UserLocalState,
  repository: ContentRepository = defaultContentRepository
): CompetencyMasteryStatus[] {
  const completedTaskSet = new Set(state.completedTaskIds);
  const quizAnswers = state.quizAnswers ?? {};
  const labAttempts = state.phantomLabAttempts ?? [];

  return repository.getCompetencies().map((competency) => {
    const reqTasks = competency.requiredTaskIds;
    const completedTasksCount = reqTasks.filter((id) => completedTaskSet.has(id)).length;
    const taskCompletionPercent =
      reqTasks.length > 0 ? Math.round((completedTasksCount / reqTasks.length) * 100) : 0;

    const reqQs = competency.requiredQuestionIds;
    const correctQuestionsCount = reqQs.filter((qid) => quizAnswers[qid]?.isCorrect).length;
    const questionMasteryPercent =
      reqQs.length > 0 ? Math.round((correctQuestionsCount / reqQs.length) * 100) : 0;

    const reqTaskSet = new Set(reqTasks);
    const matchingAttempts = labAttempts.filter((att) => reqTaskSet.has(att.taskId));
    const labAttemptCount = matchingAttempts.length;
    const averageLabScorePercent =
      labAttemptCount > 0
        ? Math.round(
            matchingAttempts.reduce((sum, a) => sum + a.totalScorePercent, 0) / labAttemptCount
          )
        : null;

    // Weighted mastery: 55% completed practical exercises + 25% verified quiz accuracy + 20% lab rubric simulation (when attempted)
    const overallMasteryPercent =
      averageLabScorePercent !== null
        ? Math.round(
            taskCompletionPercent * 0.55 +
              questionMasteryPercent * 0.25 +
              averageLabScorePercent * 0.2
          )
        : Math.round(taskCompletionPercent * 0.65 + questionMasteryPercent * 0.35);

    let statusLabelFa = 'در حال آغاز';
    if (overallMasteryPercent >= 85) {
      statusLabelFa = 'تسلط بالا';
    } else if (overallMasteryPercent >= 55) {
      statusLabelFa = 'رو به تسلط';
    } else if (overallMasteryPercent >= 20 || completedTasksCount > 0) {
      statusLabelFa = 'در حال یادگیری';
    }

    return {
      competency,
      completedTasksCount,
      requiredTasksCount: reqTasks.length,
      taskCompletionPercent,
      correctQuestionsCount,
      requiredQuestionsCount: reqQs.length,
      questionMasteryPercent,
      labAttemptCount,
      averageLabScorePercent,
      overallMasteryPercent,
      statusLabelFa,
    };
  });
}

export function getOverallCompetencyProgress(statuses: CompetencyMasteryStatus[]): number {
  if (statuses.length === 0) return 0;
  const total = statuses.reduce((acc, s) => acc + s.overallMasteryPercent, 0);
  return Math.round(total / statuses.length);
}
