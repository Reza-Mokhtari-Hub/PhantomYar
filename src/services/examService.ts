import {
  defaultContentRepository,
  type ContentRepository,
} from '@/src/services/contentRepository';
import type { DifficultyLevel, KnowledgeCheckQuestion } from '@/src/types/content';
import type { ExamAttemptAnswer, ExamAttemptRecord } from '@/src/types/user';

export type ExamMode = ExamAttemptRecord['mode'];

export interface ExamConfig {
  mode: ExamMode;
  categoryId?: string;
  competencyId?: string;
  difficulty?: DifficultyLevel;
  learningPathId?: string;
  questionCount: number;
  timed: boolean;
  timeLimitMinutes?: number;
  immediateFeedback: boolean;
}

export interface PreparedExamQuestion {
  source: KnowledgeCheckQuestion;
  shuffledOptions: string[];
  correctOptionIndex: number;
  correctAnswer: string;
}

/**
 * Pure non-mutating Fisher-Yates shuffle returning a new array.
 */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Shuffles question answer options without mutating the repository question
 * and always preserves exact text + updated correctOptionIndex.
 */
export function prepareExamQuestion(question: KnowledgeCheckQuestion): PreparedExamQuestion {
  const rawOptions =
    question.options && question.options.length > 0
      ? question.options
      : [question.correctAnswer];

  const correctText =
    question.correctOptionIndex !== undefined &&
    rawOptions[question.correctOptionIndex] !== undefined
      ? rawOptions[question.correctOptionIndex]
      : question.correctAnswer;

  const tagged = rawOptions.map((text, idx) => ({
    text,
    isCorrect:
      question.correctOptionIndex !== undefined
        ? idx === question.correctOptionIndex
        : text === correctText,
  }));

  const shuffled = shuffleArray(tagged);
  const newCorrectIdx = shuffled.findIndex((o) => o.isCorrect);

  return {
    source: question,
    shuffledOptions: shuffled.map((o) => o.text),
    correctOptionIndex: newCorrectIdx >= 0 ? newCorrectIdx : 0,
    correctAnswer: correctText,
  };
}

export function buildExamSession(
  config: ExamConfig,
  repository: ContentRepository = defaultContentRepository
): {
  titleFa: string;
  questions: PreparedExamQuestion[];
} {
  let pool: KnowledgeCheckQuestion[] = repository.getQuestions();
  let titleFa = 'آزمون جامع ترکیبی پره‌کلینیک';

  if (config.mode === 'category' && config.categoryId) {
    const cat = repository.getCategoryById(config.categoryId);
    pool = repository.getQuestionsByCategoryId(config.categoryId);
    titleFa = cat ? `آزمون بخش ${cat.titleFa}` : 'آزمون موضوعی';
  } else if (config.mode === 'competency' && config.competencyId) {
    const comp = repository.getCompetencyById(config.competencyId);
    pool = pool.filter(
      (q) =>
        q.competencyId === config.competencyId ||
        (comp?.requiredQuestionIds.includes(q.id) ?? false)
    );
    titleFa = comp ? `آزمون صلاحیت ${comp.code}: ${comp.titleFa}` : 'آزمون صلاحیت';
  } else if (config.mode === 'difficulty' && config.difficulty) {
    pool = pool.filter((q) => q.difficulty === config.difficulty);
    const label =
      config.difficulty === 'introductory'
        ? 'مقدماتی'
        : config.difficulty === 'intermediate'
          ? 'متوسط'
          : 'پیشرفته';
    titleFa = `آزمون سطح دشواری ${label}`;
  } else if (config.mode === 'path-final' && config.learningPathId) {
    const lp = repository.getLearningPathById(config.learningPathId);
    if (lp) {
      const targetIds = new Set([
        ...lp.finalAssessmentQuestionIds,
        ...lp.stages.flatMap((st) => st.recommendedQuestionIds),
      ]);
      pool = pool.filter((q) => targetIds.has(q.id));
      titleFa = `ارزیابی جامع: ${lp.titleFa}`;
    }
  }

  // Filter out pure open-ended questions lacking selectable options so all exam items are cleanly scorable
  const selectable = pool.filter((q) => Array.isArray(q.options) && q.options.length >= 2);
  const chosen = shuffleArray(selectable.length > 0 ? selectable : pool).slice(
    0,
    Math.max(1, config.questionCount)
  );

  return {
    titleFa,
    questions: chosen.map(prepareExamQuestion),
  };
}

export function evaluateExamSession(
  prepared: PreparedExamQuestion[],
  selectedByQuestionId: Record<string, string>,
  repository: ContentRepository = defaultContentRepository
): {
  answers: ExamAttemptAnswer[];
  correctCount: number;
  scorePercent: number;
  categoryBreakdown: { categoryId: string; titleFa: string; correct: number; total: number; percent: number }[];
} {
  const answers: ExamAttemptAnswer[] = prepared.map((pq) => {
    const chosen = selectedByQuestionId[pq.source.id] ?? '';
    return {
      questionId: pq.source.id,
      selectedAnswer: chosen,
      isCorrect: chosen.trim() !== '' && chosen === pq.correctAnswer,
    };
  });

  const correctCount = answers.filter((a) => a.isCorrect).length;
  const scorePercent =
    prepared.length > 0 ? Math.round((correctCount / prepared.length) * 100) : 0;

  const byCat = new Map<string, { correct: number; total: number }>();
  prepared.forEach((pq, idx) => {
    const cId = pq.source.categoryId;
    const prev = byCat.get(cId) ?? { correct: 0, total: 0 };
    byCat.set(cId, {
      correct: prev.correct + (answers[idx].isCorrect ? 1 : 0),
      total: prev.total + 1,
    });
  });

  const categoryBreakdown = Array.from(byCat.entries()).map(([categoryId, stats]) => ({
    categoryId,
    titleFa: repository.getCategoryById(categoryId)?.titleFa ?? categoryId,
    correct: stats.correct,
    total: stats.total,
    percent: stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0,
  }));

  return {
    answers,
    correctCount,
    scorePercent,
    categoryBreakdown,
  };
}
