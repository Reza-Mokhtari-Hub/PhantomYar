import type { PracticalTask, RubricCriterion, RubricCriterionLevel } from '@/src/types/content';

export interface LabErrorChallenge {
  id: string;
  mistakeTitle: string;
  scenarioPromptFa: string;
  causeHintFa: string;
  preventionKeyFa: string;
}

export interface LabSimulationScenario {
  task: PracticalTask;
  stageIds: string[];
  errorChallenges: LabErrorChallenge[];
  rubricCriteria: RubricCriterion[];
}

/**
 * Builds an interactive virtual phantom lab simulation scenario directly from a verified PracticalTask.
 */
export function buildPhantomLabScenario(task: PracticalTask): LabSimulationScenario {
  const sortedSteps = [...task.steps].sort((a, b) => a.order - b.order);
  const stageIds = sortedSteps.map((s) => s.id);

  const errorChallenges: LabErrorChallenge[] = task.commonMistakes.map((mistake) => ({
    id: mistake.id,
    mistakeTitle: mistake.title,
    scenarioPromptFa: `علت احتمالی بروز این خطا در حین کار: ${mistake.cause}`,
    causeHintFa: mistake.whyItMatters ?? mistake.cause,
    preventionKeyFa: mistake.prevention,
  }));

  const rubricCriteria = task.rubricCriteria ?? [];

  return {
    task,
    stageIds,
    errorChallenges,
    rubricCriteria,
  };
}

/**
 * Calculates total weighted score percentage (0..100) from rubric ratings.
 * Each criterion uses levels whose points are normalized against max level points.
 */
export function calculateRubricScorePercent(
  criteria: RubricCriterion[],
  ratings: Record<string, RubricCriterionLevel>
): number {
  if (criteria.length === 0) return 0;

  let weightedScore = 0;
  let totalWeight = 0;

  for (const criterion of criteria) {
    const selectedLevel = ratings[criterion.id];
    const maxPoints = Math.max(...criterion.levels.map((l) => l.points), 3);
    const chosenDescriptor = criterion.levels.find((l) => l.level === selectedLevel);
    const ratio = chosenDescriptor ? chosenDescriptor.points / maxPoints : 0;

    weightedScore += ratio * criterion.weight;
    totalWeight += criterion.weight;
  }

  if (totalWeight <= 0) return 0;
  return Math.round((weightedScore / totalWeight) * 100);
}

export function getRubricVerdictFa(scorePercent: number): string {
  if (scorePercent >= 85) return 'عملکرد ممتاز و آماده استاندارد بالینی';
  if (scorePercent >= 70) return 'در سطح صلاحیت قابل قبول (Competent)';
  if (scorePercent >= 50) return 'در حال پیشرفت؛ نیازمند تمرین هدفمند در موارد علامت‌دار';
  return 'نیازمند مرور گام‌ها و تکرار شبیه‌سازی پیش از ارزیابی';
}
