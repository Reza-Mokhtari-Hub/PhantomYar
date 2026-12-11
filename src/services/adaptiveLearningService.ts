import {
  defaultContentRepository,
  type ContentRepository,
} from '@/src/services/contentRepository';
import { calculateCompetencyMastery } from '@/src/services/competencyService';
import { buildAllFlashcards, getDueCards } from '@/src/services/spacedRepetitionService';
import type { DifficultyMode, KnowledgeCheckQuestion, PracticalTask } from '@/src/types/content';
import type { ExamAttemptAnswer, UserLocalState } from '@/src/types/user';

export interface AdaptiveRecommendation {
  id: string;
  kind: 'task' | 'flashcards' | 'exam' | 'lab' | 'path';
  titleFa: string;
  subtitleFa: string;
  whyRecommendedFa: string;
  targetPath: string;
  estimatedMinutes: number;
  priority: number;
}

export interface DailyPlanItem {
  id: string;
  titleFa: string;
  kindLabelFa: string;
  estimatedMinutes: number;
  targetPath: string;
  reasonFa: string;
}

export interface DailyStudyPlan {
  dateKey: string;
  goalMinutes: number;
  plannedMinutes: number;
  completedIds: string[];
  items: DailyPlanItem[];
}

export function getTodayDateKey(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

function difficultyMatchesMode(task: PracticalTask, mode: DifficultyMode): boolean {
  if (mode === 'beginner') return task.difficulty === 'introductory';
  if (mode === 'intermediate') {
    return task.difficulty === 'introductory' || task.difficulty === 'intermediate';
  }
  return true;
}

/**
 * Deterministic, explainable local adaptive engine.
 * Ranks recommendations strictly from user completions, quiz accuracy, lab rubrics,
 * SM-2 due flashcards, prerequisite readiness, and selected difficulty mode.
 */
export function buildAdaptiveRecommendations(
  state: UserLocalState,
  repository: ContentRepository = defaultContentRepository,
  nowDate: Date = new Date()
): AdaptiveRecommendation[] {
  const recommendations: AdaptiveRecommendation[] = [];
  const completedSet = new Set(state.completedTaskIds);
  const tasks = repository.getTasks();
  const mode = state.adaptiveDifficulty ?? 'intermediate';

  // 1. Due SM-2 flashcards
  const allCards = buildAllFlashcards(state.customFlashcards ?? [], repository);
  const dueCards = getDueCards(allCards, state.flashcardProgress, nowDate);
  const previouslyReviewedDue = dueCards.filter((c) => Boolean(state.flashcardProgress?.[c.id]));

  if (previouslyReviewedDue.length > 0) {
    recommendations.push({
      id: 'rec-due-sm2',
      kind: 'flashcards',
      titleFa: `مرور ${previouslyReviewedDue.length} فلش‌کارت سررسیدشده`,
      subtitleFa: 'الگوریتم تکرار با فاصله SM-2',
      whyRecommendedFa: `${previouslyReviewedDue.length} کارت قبلاً مرور شده‌اند و امروز به زمان بازخوانی رسیده‌اند تا تثبیت حافظه بلندمدت حفظ شود.`,
      targetPath: '/flashcards',
      estimatedMinutes: Math.min(20, Math.max(5, Math.ceil(previouslyReviewedDue.length * 0.7))),
      priority: 100,
    });
  } else if (dueCards.length > 0 && Object.keys(state.flashcardProgress ?? {}).length === 0) {
    recommendations.push({
      id: 'rec-start-sm2',
      kind: 'flashcards',
      titleFa: 'شروع بسته فلش‌کارت واژه‌نامه و ابزارها',
      subtitleFa: 'مرور روزانه مفاهیم دوزبانه',
      whyRecommendedFa: 'هنوز هیچ فلش‌کارتی را ثبت نکرده‌اید؛ مرور ۱۰ کارت کوتاه پیش از شروع تمرین کارایی یادآوری را افزایش می‌دهد.',
      targetPath: '/flashcards',
      estimatedMinutes: 8,
      priority: 72,
    });
  }

  // 2. Weak competency detection
  const compStatuses = calculateCompetencyMastery(state, repository);
  const weakestComp = [...compStatuses].sort(
    (a, b) => a.overallMasteryPercent - b.overallMasteryPercent
  )[0];

  if (weakestComp) {
    const nextReqTask = weakestComp.competency.requiredTaskIds
      .map((id) => repository.getTaskById(id))
      .find((t): t is PracticalTask => Boolean(t && !completedSet.has(t.id)));

    if (nextReqTask) {
      recommendations.push({
        id: `rec-comp-${weakestComp.competency.id}`,
        kind: 'task',
        titleFa: nextReqTask.titleFa,
        subtitleFa: `${weakestComp.competency.code} · تسلط فعلی ${weakestComp.overallMasteryPercent}٪`,
        whyRecommendedFa: `صلاحیت «${weakestComp.competency.titleFa}» اکنون پایین‌ترین امتیاز (${weakestComp.overallMasteryPercent}٪) را در پروفایل شما دارد و تکمیل این تمرین مستقیماً آن را ارتقا می‌دهد.`,
        targetPath: `/tasks/${nextReqTask.slug}`,
        estimatedMinutes: 20,
        priority: 92,
      });
    }
  }

  // 3. Resume in-progress tasks
  for (const tId of state.inProgressTaskIds.slice(0, 2)) {
    if (completedSet.has(tId)) continue;
    const task = repository.getTaskById(tId);
    if (!task) continue;
    const doneSteps = state.completedStepIdsByTask[tId]?.length ?? 0;
    recommendations.push({
      id: `rec-resume-${task.id}`,
      kind: 'task',
      titleFa: `ادامه تمرین: ${task.titleFa}`,
      subtitleFa: `${doneSteps} از ${task.steps.length} گام ثبت شده`,
      whyRecommendedFa: `این تمرین در فهرست در حال انجام شماست؛ با پایان رساندن ${Math.max(1, task.steps.length - doneSteps)} گام باقی‌مانده، پیشرفت مبحث کامل می‌شود.`,
      targetPath: `/tasks/${task.slug}`,
      estimatedMinutes: 15,
      priority: 88,
    });
  }

  // 4. Low confidence / low lab score tasks -> suggest Virtual Phantom Lab drill
  const lowConfTaskId = Object.entries(state.taskConfidenceByTask ?? {}).find(
    ([, rating]) => rating <= 2
  )?.[0];
  if (lowConfTaskId) {
    const t = repository.getTaskById(lowConfTaskId);
    if (t) {
      recommendations.push({
        id: `rec-lab-conf-${t.id}`,
        kind: 'lab',
        titleFa: `شبیه‌سازی آزمایشگاه فانتوم: ${t.titleFa}`,
        subtitleFa: 'بازبینی گام‌ها و روبریک صلاحیت',
        whyRecommendedFa: `در خودارزیابی قبلی اطمینان پایینی (≤ ۲ از ۵) برای این تمرین ثبت کرده‌اید؛ مرور چک‌لیست خطاها و روبریک عملی تسلط شما را تثبیت می‌کند.`,
        targetPath: `/phantom-lab?task=${encodeURIComponent(t.slug)}`,
        estimatedMinutes: 12,
        priority: 85,
      });
    }
  }

  // 5. Prerequisite-ready next task filtered by adaptiveDifficulty
  const readyTask = tasks.find((t) => {
    if (completedSet.has(t.id)) return false;
    if (!difficultyMatchesMode(t, mode)) return false;
    const prereqs = t.prerequisiteTaskIds ?? [];
    return prereqs.every((pid) => completedSet.has(pid));
  });
  if (readyTask && !recommendations.some((r) => r.targetPath === `/tasks/${readyTask.slug}`)) {
    recommendations.push({
      id: `rec-ready-${readyTask.id}`,
      kind: 'task',
      titleFa: readyTask.titleFa,
      subtitleFa: `متناسب با سطح «${mode === 'beginner' ? 'شروع پایه' : mode === 'intermediate' ? 'متوسط' : mode === 'advanced' ? 'پیشرفته' : 'تسلط جامع'}»`,
      whyRecommendedFa: 'تمام پیش‌نیازهای این تمرین تکمیل شده‌اند و سطح دشواری آن با تنظیمات فعلی یادگیری تطبیقی شما هم‌خوان است.',
      targetPath: `/tasks/${readyTask.slug}`,
      estimatedMinutes: 18,
      priority: 76,
    });
  }

  // 6. Targeted mini-exam for weak question accuracy
  const wrongQuizEntries = Object.entries(state.quizAnswers ?? {}).filter(
    ([, ans]) => !ans.isCorrect
  );
  if (wrongQuizEntries.length >= 2) {
    const firstWrongQ = repository.getQuestionById(wrongQuizEntries[0][0]);
    const cat = firstWrongQ ? repository.getCategoryById(firstWrongQ.categoryId) : undefined;
    recommendations.push({
      id: 'rec-exam-wrong',
      kind: 'exam',
      titleFa: cat ? `آزمون هدفمند بخش ${cat.titleFa}` : 'آزمون مروری سوالات چالشی',
      subtitleFa: `${wrongQuizEntries.length} پاسخ نیازمند تثبیت در تاریخچه`,
      whyRecommendedFa: 'در پرسش‌های قبلی تعدادی پاسخ نادرست ثبت شده است؛ یک آزمون کوتاه ۱۰‌سوالی برای رفع این نقاط توصیه می‌شود.',
      targetPath: cat ? `/exams?category=${encodeURIComponent(cat.id)}` : '/exams',
      estimatedMinutes: 10,
      priority: 82,
    });
  }

  // 7. Recommended foundational Learning Path if user hasn't started any path
  if (Object.keys(state.learningPathProgress ?? {}).length === 0) {
    const firstPath = repository.getLearningPaths()[0];
    if (firstPath) {
      recommendations.push({
        id: `rec-path-${firstPath.id}`,
        kind: 'path',
        titleFa: firstPath.titleFa,
        subtitleFa: `${firstPath.stages.length} مرحله ساختاریافته`,
        whyRecommendedFa: 'آغاز از مسیر پایه آزمایشگاه، ایمنی و ارگونومی را پیش از ورود به تمرین‌های تراش تثبیت می‌کند.',
        targetPath: `/learning-paths#${firstPath.slug}`,
        estimatedMinutes: 20,
        priority: 70,
      });
    }
  }

  return recommendations.sort((a, b) => b.priority - a.priority).slice(0, 6);
}

/**
 * Generates an interactive Daily Study Plan sized cleanly to `state.studyGoalDailyMinutes`.
 */
export function buildDailyStudyPlan(
  state: UserLocalState,
  repository: ContentRepository = defaultContentRepository,
  nowDate: Date = new Date()
): DailyStudyPlan {
  const dateKey = getTodayDateKey(nowDate);
  const goalMinutes = Math.max(15, state.studyGoalDailyMinutes || 45);
  const completedIds = state.studyPlanCompletedByDate?.[dateKey] ?? [];
  const recs = buildAdaptiveRecommendations(state, repository, nowDate);

  const items: DailyPlanItem[] = [];
  let accumulated = 0;

  for (const rec of recs) {
    if (accumulated >= goalMinutes && items.length >= 2) break;
    items.push({
      id: rec.id,
      titleFa: rec.titleFa,
      kindLabelFa:
        rec.kind === 'flashcards'
          ? 'مرور فلش‌کارت'
          : rec.kind === 'lab'
            ? 'آزمایشگاه مجازی'
            : rec.kind === 'exam'
              ? 'آزمون تمرینی'
              : rec.kind === 'path'
                ? 'مسیر یادگیری'
                : 'تمرین عملی',
      estimatedMinutes: rec.estimatedMinutes,
      targetPath: rec.targetPath,
      reasonFa: rec.whyRecommendedFa,
    });
    accumulated += rec.estimatedMinutes;
  }

  // Fill remaining minutes with a quick Atlas or Exam check if budget has room
  if (accumulated < goalMinutes - 8) {
    const atlas = repository.getAtlasItems()[0];
    if (atlas) {
      items.push({
        id: `plan-atlas-${atlas.id}`,
        titleFa: `مرور نمای اطلس: ${atlas.titleFa}`,
        kindLabelFa: 'اطلس تعاملی',
        estimatedMinutes: 10,
        targetPath: `/atlas?item=${encodeURIComponent(atlas.slug)}`,
        reasonFa: 'مرور بصری لندمارک‌ها به شکل‌گیری نقشه ذهنی پیش از تمرین کمک می‌کند.',
      });
      accumulated += 10;
    }
  }

  return {
    dateKey,
    goalMinutes,
    plannedMinutes: accumulated,
    completedIds,
    items,
  };
}

export function buildExamOptionShuffle(
  question: KnowledgeCheckQuestion
): {
  options: string[];
  correctOptionIndex: number;
  correctAnswer: string;
} {
  const baseOptions =
    question.options && question.options.length > 0
      ? [...question.options]
      : [question.correctAnswer];
  const canonicalCorrect =
    question.correctOptionIndex !== undefined &&
    baseOptions[question.correctOptionIndex] !== undefined
      ? baseOptions[question.correctOptionIndex]
      : question.correctAnswer;

  const indexed = baseOptions.map((text, idx) => ({
    text,
    isCorrect:
      question.correctOptionIndex !== undefined
        ? idx === question.correctOptionIndex
        : text === canonicalCorrect,
  }));

  for (let i = indexed.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }

  const newCorrectIdx = indexed.findIndex((item) => item.isCorrect);
  return {
    options: indexed.map((i) => i.text),
    correctOptionIndex: newCorrectIdx >= 0 ? newCorrectIdx : 0,
    correctAnswer: canonicalCorrect,
  };
}

export function scoreExamAnswers(
  questions: { id: string; correctAnswer: string }[],
  selectedByQuestionId: Record<string, string>
): {
  answers: ExamAttemptAnswer[];
  correctCount: number;
  scorePercent: number;
} {
  const answers: ExamAttemptAnswer[] = questions.map((q) => {
    const selected = selectedByQuestionId[q.id] ?? '';
    return {
      questionId: q.id,
      selectedAnswer: selected,
      isCorrect: selected.trim() !== '' && selected === q.correctAnswer,
    };
  });
  const correctCount = answers.filter((a) => a.isCorrect).length;
  const scorePercent =
    questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
  return { answers, correctCount, scorePercent };
}
