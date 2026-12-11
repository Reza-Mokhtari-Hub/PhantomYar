import {
  defaultContentRepository,
  type ContentRepository,
} from '@/src/services/contentRepository';
import type { DifficultyMode, RubricCriterionLevel } from '@/src/types/content';
import type {
  ChecklistItemProgress,
  CustomFlashcardRecord,
  ExamAttemptRecord,
  FlashcardProgressRecord,
  FlashcardRating,
  FontSizePreference,
  LearningPathProgressRecord,
  PhantomLabAttempt,
  PhantomYarBackupPayload,
  QuizAnswerProgress,
  StudentNoteRecord,
  ThemePreference,
  UserLocalState,
} from '@/src/types/user';

export const STORAGE_KEY = 'phantomyar_user_state_v1';
export const CURRENT_SCHEMA_VERSION = 3;
export const MAX_BACKUP_FILE_BYTES = 5 * 1024 * 1024; // 5 MB safety limit

export interface StorageAdapter {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

const browserStorageAdapter: StorageAdapter = {
  getItem(key: string) {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    return window.localStorage.getItem(key);
  },
  setItem(key: string, value: string) {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(key, value);
  },
};

export function createInitialUserState(): UserLocalState {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    theme: 'system',
    fontSize: 'md',
    adaptiveDifficulty: 'beginner',
    studyGoalDailyMinutes: 30,
    savedCategoryIds: [],
    savedTaskIds: [],
    savedReferenceIds: [],
    savedAtlasIds: [],
    savedPages: [],
    completedTaskIds: [],
    completedTaskDates: {},
    inProgressTaskIds: [],
    completedStepIdsByTask: {},
    checklistStateByTask: {},
    studentNotesByTask: {},
    quizAnswers: {},
    flashcardProgress: {},
    customFlashcards: [],
    learningPathProgress: {},
    studyPlanCompletedByDate: {},
    phantomLabAttempts: [],
    examHistory: [],
    taskConfidenceByTask: {},
    studyTimeSecondsByCategory: {},
    categoryVisitCounts: {},
    recentHistory: [],
    recentSearches: [],
    updatedAt: new Date().toISOString(),
  };
}

function isValidTheme(val: unknown): val is ThemePreference {
  return val === 'light' || val === 'dark' || val === 'system';
}

function isValidFontSize(val: unknown): val is FontSizePreference {
  return val === 'sm' || val === 'md' || val === 'lg';
}

function isValidDifficultyMode(val: unknown): val is DifficultyMode {
  return (
    val === 'beginner' ||
    val === 'intermediate' ||
    val === 'advanced' ||
    val === 'mastery'
  );
}

function isValidFlashcardRating(val: unknown): val is FlashcardRating {
  return val === 'again' || val === 'hard' || val === 'good' || val === 'easy';
}

function isValidRubricLevel(val: unknown): val is RubricCriterionLevel {
  return (
    val === 'not-demonstrated' ||
    val === 'developing' ||
    val === 'competent' ||
    val === 'mastered'
  );
}

function sanitizeStringArray(val: unknown): string[] {
  if (!Array.isArray(val)) return [];
  return Array.from(
    new Set(val.filter((item): item is string => typeof item === 'string' && item.length > 0))
  );
}

export function migrateAndSanitizeState(raw: unknown): UserLocalState {
  const fallback = createInitialUserState();
  if (!raw || typeof raw !== 'object') {
    return fallback;
  }

  const obj = raw as Record<string, unknown>;

  const completedStepIdsByTask: Record<string, string[]> = {};
  if (obj.completedStepIdsByTask && typeof obj.completedStepIdsByTask === 'object') {
    for (const [taskId, steps] of Object.entries(
      obj.completedStepIdsByTask as Record<string, unknown>
    )) {
      completedStepIdsByTask[taskId] = sanitizeStringArray(steps);
    }
  }

  const checklistStateByTask: Record<string, Record<string, ChecklistItemProgress>> = {};
  if (obj.checklistStateByTask && typeof obj.checklistStateByTask === 'object') {
    for (const [taskId, items] of Object.entries(
      obj.checklistStateByTask as Record<string, unknown>
    )) {
      if (!items || typeof items !== 'object') continue;
      const sanitizedItems: Record<string, ChecklistItemProgress> = {};
      for (const [itemId, entry] of Object.entries(items as Record<string, unknown>)) {
        if (!entry || typeof entry !== 'object') continue;
        const rec = entry as Record<string, unknown>;
        sanitizedItems[itemId] = {
          completed: Boolean(rec.completed),
          note: typeof rec.note === 'string' ? rec.note : undefined,
          updatedAt:
            typeof rec.updatedAt === 'string' ? rec.updatedAt : fallback.updatedAt,
        };
      }
      checklistStateByTask[taskId] = sanitizedItems;
    }
  }

  const studentNotesByTask: Record<string, StudentNoteRecord> = {};
  if (obj.studentNotesByTask && typeof obj.studentNotesByTask === 'object') {
    for (const [taskId, noteRec] of Object.entries(
      obj.studentNotesByTask as Record<string, unknown>
    )) {
      if (!noteRec || typeof noteRec !== 'object') continue;
      const rec = noteRec as Record<string, unknown>;
      if (typeof rec.content === 'string' && rec.content.trim().length > 0) {
        studentNotesByTask[taskId] = {
          taskId,
          taskTitleFa:
            typeof rec.taskTitleFa === 'string' ? rec.taskTitleFa : undefined,
          content: rec.content,
          updatedAt:
            typeof rec.updatedAt === 'string' ? rec.updatedAt : fallback.updatedAt,
        };
      }
    }
  }

  // Migrate legacy schema v1 personalNotesByTask
  if (obj.personalNotesByTask && typeof obj.personalNotesByTask === 'object') {
    for (const [taskId, note] of Object.entries(
      obj.personalNotesByTask as Record<string, unknown>
    )) {
      if (typeof note === 'string' && note.trim().length > 0 && !studentNotesByTask[taskId]) {
        studentNotesByTask[taskId] = {
          taskId,
          content: note,
          updatedAt: typeof obj.updatedAt === 'string' ? obj.updatedAt : fallback.updatedAt,
        };
      }
    }
  }

  const completedTaskDates: Record<string, string> = {};
  if (obj.completedTaskDates && typeof obj.completedTaskDates === 'object') {
    for (const [taskId, dt] of Object.entries(
      obj.completedTaskDates as Record<string, unknown>
    )) {
      if (typeof dt === 'string') {
        completedTaskDates[taskId] = dt;
      }
    }
  }

  const categoryVisitCounts: Record<string, number> = {};
  if (obj.categoryVisitCounts && typeof obj.categoryVisitCounts === 'object') {
    for (const [catId, count] of Object.entries(
      obj.categoryVisitCounts as Record<string, unknown>
    )) {
      if (typeof count === 'number' && Number.isFinite(count) && count > 0) {
        categoryVisitCounts[catId] = Math.floor(count);
      }
    }
  }

  const recentHistory = Array.isArray(obj.recentHistory)
    ? obj.recentHistory
        .filter(
          (item): item is UserLocalState['recentHistory'][number] =>
            Boolean(item) &&
            typeof item === 'object' &&
            typeof (item as Record<string, unknown>).id === 'string' &&
            typeof (item as Record<string, unknown>).slugOrPath === 'string' &&
            typeof (item as Record<string, unknown>).titleFa === 'string'
        )
        .slice(0, 20)
    : [];

  const savedPages = Array.isArray(obj.savedPages)
    ? obj.savedPages.filter(
        (item): item is UserLocalState['savedPages'][number] =>
          Boolean(item) &&
          typeof item === 'object' &&
          typeof (item as Record<string, unknown>).path === 'string' &&
          typeof (item as Record<string, unknown>).titleFa === 'string'
      )
    : [];

  const quizAnswers: Record<string, QuizAnswerProgress> = {};
  if (obj.quizAnswers && typeof obj.quizAnswers === 'object') {
    for (const [qId, ans] of Object.entries(obj.quizAnswers as Record<string, unknown>)) {
      if (!ans || typeof ans !== 'object') continue;
      const rec = ans as Record<string, unknown>;
      if (typeof rec.selectedAnswer === 'string') {
        quizAnswers[qId] = {
          selectedAnswer: rec.selectedAnswer,
          isCorrect: Boolean(rec.isCorrect),
          answeredAt:
            typeof rec.answeredAt === 'string' ? rec.answeredAt : fallback.updatedAt,
        };
      }
    }
  }

  const flashcardProgress: Record<string, FlashcardProgressRecord> = {};
  if (obj.flashcardProgress && typeof obj.flashcardProgress === 'object') {
    for (const [cardId, entry] of Object.entries(
      obj.flashcardProgress as Record<string, unknown>
    )) {
      if (!entry || typeof entry !== 'object') continue;
      const rec = entry as Record<string, unknown>;
      const easeFactor =
        typeof rec.easeFactor === 'number' && Number.isFinite(rec.easeFactor)
          ? Math.max(1.3, rec.easeFactor)
          : 2.5;
      const intervalDays =
        typeof rec.intervalDays === 'number' && Number.isFinite(rec.intervalDays)
          ? Math.max(0, Math.round(rec.intervalDays))
          : 0;
      const repetitions =
        typeof rec.repetitions === 'number' && Number.isFinite(rec.repetitions)
          ? Math.max(0, Math.floor(rec.repetitions))
          : 0;
      const lapses =
        typeof rec.lapses === 'number' && Number.isFinite(rec.lapses)
          ? Math.max(0, Math.floor(rec.lapses))
          : 0;
      flashcardProgress[cardId] = {
        cardId,
        easeFactor,
        intervalDays,
        repetitions,
        lapses,
        dueAt: typeof rec.dueAt === 'string' ? rec.dueAt : fallback.updatedAt,
        lastReviewedAt:
          typeof rec.lastReviewedAt === 'string' ? rec.lastReviewedAt : fallback.updatedAt,
        lastRating: isValidFlashcardRating(rec.lastRating) ? rec.lastRating : undefined,
        suspended: Boolean(rec.suspended),
      };
    }
  }

  const customFlashcards: CustomFlashcardRecord[] = [];
  const seenCustomIds = new Set<string>();
  if (Array.isArray(obj.customFlashcards)) {
    for (const entry of obj.customFlashcards) {
      if (!entry || typeof entry !== 'object') continue;
      const rec = entry as Record<string, unknown>;
      if (
        typeof rec.id === 'string' &&
        !seenCustomIds.has(rec.id) &&
        typeof rec.frontFa === 'string' &&
        typeof rec.backFa === 'string'
      ) {
        seenCustomIds.add(rec.id);
        customFlashcards.push({
          id: rec.id,
          categoryId:
            typeof rec.categoryId === 'string' ? rec.categoryId : 'cat-operative',
          frontFa: rec.frontFa,
          frontEn: typeof rec.frontEn === 'string' ? rec.frontEn : undefined,
          backFa: rec.backFa,
          backDetailFa:
            typeof rec.backDetailFa === 'string' ? rec.backDetailFa : undefined,
          createdAt:
            typeof rec.createdAt === 'string' ? rec.createdAt : fallback.updatedAt,
          updatedAt:
            typeof rec.updatedAt === 'string' ? rec.updatedAt : fallback.updatedAt,
        });
      }
    }
  }

  const learningPathProgress: Record<string, LearningPathProgressRecord> = {};
  if (obj.learningPathProgress && typeof obj.learningPathProgress === 'object') {
    for (const [pathId, entry] of Object.entries(
      obj.learningPathProgress as Record<string, unknown>
    )) {
      if (!entry || typeof entry !== 'object') continue;
      const rec = entry as Record<string, unknown>;
      learningPathProgress[pathId] = {
        pathId,
        startedAt:
          typeof rec.startedAt === 'string' ? rec.startedAt : fallback.updatedAt,
        completedStageIds: sanitizeStringArray(rec.completedStageIds),
        finalScorePercent:
          typeof rec.finalScorePercent === 'number' &&
          Number.isFinite(rec.finalScorePercent)
            ? Math.max(0, Math.min(100, Math.round(rec.finalScorePercent)))
            : undefined,
        completedAt:
          typeof rec.completedAt === 'string' ? rec.completedAt : undefined,
      };
    }
  }

  const studyPlanCompletedByDate: Record<string, string[]> = {};
  if (obj.studyPlanCompletedByDate && typeof obj.studyPlanCompletedByDate === 'object') {
    for (const [dateKey, items] of Object.entries(
      obj.studyPlanCompletedByDate as Record<string, unknown>
    )) {
      studyPlanCompletedByDate[dateKey] = sanitizeStringArray(items);
    }
  }

  const phantomLabAttempts: PhantomLabAttempt[] = [];
  const seenLabIds = new Set<string>();
  if (Array.isArray(obj.phantomLabAttempts)) {
    for (const entry of obj.phantomLabAttempts) {
      if (!entry || typeof entry !== 'object') continue;
      const rec = entry as Record<string, unknown>;
      if (
        typeof rec.id === 'string' &&
        !seenLabIds.has(rec.id) &&
        typeof rec.taskId === 'string'
      ) {
        seenLabIds.add(rec.id);
        const rubricRatings: Record<string, RubricCriterionLevel> = {};
        if (rec.rubricRatings && typeof rec.rubricRatings === 'object') {
          for (const [k, v] of Object.entries(
            rec.rubricRatings as Record<string, unknown>
          )) {
            if (isValidRubricLevel(v)) {
              rubricRatings[k] = v;
            }
          }
        }
        phantomLabAttempts.push({
          id: rec.id,
          taskId: rec.taskId,
          startedAt:
            typeof rec.startedAt === 'string' ? rec.startedAt : fallback.updatedAt,
          completedAt:
            typeof rec.completedAt === 'string' ? rec.completedAt : fallback.updatedAt,
          checkedStageIds: sanitizeStringArray(rec.checkedStageIds),
          recognizedErrorIds: sanitizeStringArray(rec.recognizedErrorIds),
          observationNotes:
            typeof rec.observationNotes === 'string' ? rec.observationNotes : '',
          rubricRatings,
          totalScorePercent:
            typeof rec.totalScorePercent === 'number' &&
            Number.isFinite(rec.totalScorePercent)
              ? Math.max(0, Math.min(100, Math.round(rec.totalScorePercent)))
              : 0,
          reflectionFa:
            typeof rec.reflectionFa === 'string' ? rec.reflectionFa : '',
          durationSeconds:
            typeof rec.durationSeconds === 'number' &&
            Number.isFinite(rec.durationSeconds)
              ? Math.max(0, Math.round(rec.durationSeconds))
              : 0,
        });
      }
    }
  }

  const examHistory: ExamAttemptRecord[] = [];
  const seenExamIds = new Set<string>();
  if (Array.isArray(obj.examHistory)) {
    for (const entry of obj.examHistory) {
      if (!entry || typeof entry !== 'object') continue;
      const rec = entry as Record<string, unknown>;
      if (
        typeof rec.id === 'string' &&
        !seenExamIds.has(rec.id) &&
        typeof rec.titleFa === 'string'
      ) {
        seenExamIds.add(rec.id);
        const answers = Array.isArray(rec.answers)
          ? rec.answers.filter(
              (a): a is ExamAttemptRecord['answers'][number] =>
                Boolean(a) &&
                typeof a === 'object' &&
                typeof (a as Record<string, unknown>).questionId === 'string' &&
                typeof (a as Record<string, unknown>).selectedAnswer === 'string'
            )
          : [];
        examHistory.push({
          id: rec.id,
          titleFa: rec.titleFa,
          mode:
            rec.mode === 'category' ||
            rec.mode === 'mixed' ||
            rec.mode === 'competency' ||
            rec.mode === 'difficulty' ||
            rec.mode === 'path-final'
              ? rec.mode
              : 'mixed',
          categoryId:
            typeof rec.categoryId === 'string' ? rec.categoryId : undefined,
          competencyId:
            typeof rec.competencyId === 'string' ? rec.competencyId : undefined,
          timed: Boolean(rec.timed),
          totalQuestions:
            typeof rec.totalQuestions === 'number'
              ? Math.max(0, Math.floor(rec.totalQuestions))
              : answers.length,
          correctCount:
            typeof rec.correctCount === 'number'
              ? Math.max(0, Math.floor(rec.correctCount))
              : answers.filter((a) => a.isCorrect).length,
          scorePercent:
            typeof rec.scorePercent === 'number'
              ? Math.max(0, Math.min(100, Math.round(rec.scorePercent)))
              : 0,
          durationSeconds:
            typeof rec.durationSeconds === 'number'
              ? Math.max(0, Math.round(rec.durationSeconds))
              : 0,
          answers,
          completedAt:
            typeof rec.completedAt === 'string' ? rec.completedAt : fallback.updatedAt,
        });
      }
    }
  }

  const taskConfidenceByTask: Record<string, 1 | 2 | 3 | 4 | 5> = {};
  if (obj.taskConfidenceByTask && typeof obj.taskConfidenceByTask === 'object') {
    for (const [tId, val] of Object.entries(
      obj.taskConfidenceByTask as Record<string, unknown>
    )) {
      if (val === 1 || val === 2 || val === 3 || val === 4 || val === 5) {
        taskConfidenceByTask[tId] = val;
      }
    }
  }

  const studyTimeSecondsByCategory: Record<string, number> = {};
  if (
    obj.studyTimeSecondsByCategory &&
    typeof obj.studyTimeSecondsByCategory === 'object'
  ) {
    for (const [catId, sec] of Object.entries(
      obj.studyTimeSecondsByCategory as Record<string, unknown>
    )) {
      if (typeof sec === 'number' && Number.isFinite(sec) && sec > 0) {
        studyTimeSecondsByCategory[catId] = Math.floor(sec);
      }
    }
  }

  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    theme: isValidTheme(obj.theme) ? obj.theme : fallback.theme,
    fontSize: isValidFontSize(obj.fontSize) ? obj.fontSize : fallback.fontSize,
    adaptiveDifficulty: isValidDifficultyMode(obj.adaptiveDifficulty)
      ? obj.adaptiveDifficulty
      : fallback.adaptiveDifficulty,
    studyGoalDailyMinutes:
      typeof obj.studyGoalDailyMinutes === 'number' &&
      Number.isFinite(obj.studyGoalDailyMinutes)
        ? Math.max(10, Math.min(240, Math.round(obj.studyGoalDailyMinutes)))
        : fallback.studyGoalDailyMinutes,
    savedCategoryIds: sanitizeStringArray(obj.savedCategoryIds),
    savedTaskIds: sanitizeStringArray(obj.savedTaskIds),
    savedReferenceIds: sanitizeStringArray(obj.savedReferenceIds),
    savedAtlasIds: sanitizeStringArray(obj.savedAtlasIds),
    savedPages,
    completedTaskIds: sanitizeStringArray(obj.completedTaskIds),
    completedTaskDates,
    inProgressTaskIds: sanitizeStringArray(obj.inProgressTaskIds),
    completedStepIdsByTask,
    checklistStateByTask,
    studentNotesByTask,
    quizAnswers,
    flashcardProgress,
    customFlashcards,
    learningPathProgress,
    studyPlanCompletedByDate,
    phantomLabAttempts: phantomLabAttempts.slice(0, 60),
    examHistory: examHistory.slice(0, 60),
    taskConfidenceByTask,
    studyTimeSecondsByCategory,
    categoryVisitCounts,
    recentHistory,
    recentSearches: sanitizeStringArray(obj.recentSearches).slice(0, 12),
    updatedAt: typeof obj.updatedAt === 'string' ? obj.updatedAt : fallback.updatedAt,
  };
}

export function loadUserState(adapter: StorageAdapter = browserStorageAdapter): UserLocalState {
  try {
    const serialized = adapter.getItem(STORAGE_KEY);
    if (!serialized) {
      return createInitialUserState();
    }
    const parsed: unknown = JSON.parse(serialized);
    return migrateAndSanitizeState(parsed);
  } catch {
    return createInitialUserState();
  }
}

export function saveUserState(
  state: UserLocalState,
  adapter: StorageAdapter = browserStorageAdapter
): boolean {
  try {
    const nextState: UserLocalState = {
      ...state,
      schemaVersion: CURRENT_SCHEMA_VERSION,
      updatedAt: new Date().toISOString(),
    };
    adapter.setItem(STORAGE_KEY, JSON.stringify(nextState));
    return true;
  } catch {
    return false;
  }
}

export function createBackupPayload(state: UserLocalState): PhantomYarBackupPayload {
  return {
    app: 'PhantomYar',
    exportedAt: new Date().toISOString(),
    schemaVersion: CURRENT_SCHEMA_VERSION,
    data: {
      ...state,
      schemaVersion: CURRENT_SCHEMA_VERSION,
    },
  };
}

export interface BackupPreviewInfo {
  exportedAt: string;
  schemaVersion: number;
  savedCategoriesCount: number;
  savedTasksCount: number;
  savedReferencesCount: number;
  savedPagesCount: number;
  completedTasksCount: number;
  inProgressTasksCount: number;
  checklistItemsCount: number;
  notesCount: number;
  recentHistoryCount: number;
  flashcardReviewsCount: number;
  examHistoryCount: number;
  phantomLabAttemptsCount: number;
  unknownCategoryIds: string[];
  unknownTaskIds: string[];
  unknownReferenceIds: string[];
}

export type BackupAnalysisResult =
  | {
      ok: true;
      state: UserLocalState;
      preview: BackupPreviewInfo;
    }
  | {
      ok: false;
      error: string;
    };

export function analyzeBackupImport(
  jsonText: string,
  repository: ContentRepository = defaultContentRepository
): BackupAnalysisResult {
  try {
    if (typeof jsonText !== 'string' || jsonText.length > MAX_BACKUP_FILE_BYTES) {
      return {
        ok: false,
        error: 'حجم فایل پشتیبان بیش از حد مجاز (۵ مگابایت) یا نامعتبر است.',
      };
    }

    const parsed: unknown = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: 'ساختار فایل پشتیبان معتبر نیست.' };
    }
    const record = parsed as Record<string, unknown>;
    if (record.app !== 'PhantomYar') {
      return { ok: false, error: 'شناسه برنامه در فایل پشتیبان با PhantomYar مطابقت ندارد.' };
    }
    if (
      typeof record.schemaVersion !== 'number' ||
      record.schemaVersion < 1 ||
      record.schemaVersion > CURRENT_SCHEMA_VERSION
    ) {
      return {
        ok: false,
        error: 'نسخه ساختار فایل پشتیبان با این نسخه از برنامه سازگار نیست.',
      };
    }
    if (!record.data || typeof record.data !== 'object') {
      return { ok: false, error: 'بخش داده‌های کاربر (data) در فایل پشتیبان یافت نشد.' };
    }

    const sanitized = migrateAndSanitizeState(record.data);

    const unknownCategoryIds = sanitized.savedCategoryIds.filter(
      (id) => !repository.getCategoryById(id)
    );
    const taskIdsToCheck = Array.from(
      new Set([
        ...sanitized.savedTaskIds,
        ...sanitized.completedTaskIds,
        ...sanitized.inProgressTaskIds,
        ...Object.keys(sanitized.studentNotesByTask),
      ])
    ).filter((id) => id !== 'structure-template');

    const unknownTaskIds = taskIdsToCheck.filter((id) => !repository.getTaskById(id));
    const unknownReferenceIds = sanitized.savedReferenceIds.filter(
      (id) => !repository.getReferenceById(id)
    );

    const checklistItemsCount = Object.values(sanitized.checklistStateByTask).reduce(
      (sum, taskMap) =>
        sum + Object.values(taskMap).filter((entry) => entry.completed).length,
      0
    );

    return {
      ok: true,
      state: sanitized,
      preview: {
        exportedAt:
          typeof record.exportedAt === 'string'
            ? record.exportedAt
            : sanitized.updatedAt,
        schemaVersion: record.schemaVersion,
        savedCategoriesCount: sanitized.savedCategoryIds.length,
        savedTasksCount: sanitized.savedTaskIds.length,
        savedReferencesCount: sanitized.savedReferenceIds.length,
        savedPagesCount: sanitized.savedPages.length,
        completedTasksCount: sanitized.completedTaskIds.length,
        inProgressTasksCount: sanitized.inProgressTaskIds.length,
        checklistItemsCount,
        notesCount: Object.keys(sanitized.studentNotesByTask).length,
        recentHistoryCount: sanitized.recentHistory.length,
        flashcardReviewsCount: Object.keys(sanitized.flashcardProgress).length,
        examHistoryCount: sanitized.examHistory.length,
        phantomLabAttemptsCount: sanitized.phantomLabAttempts.length,
        unknownCategoryIds,
        unknownTaskIds,
        unknownReferenceIds,
      },
    };
  } catch {
    return {
      ok: false,
      error: 'امکان خواندن فایل JSON وجود ندارد. لطفاً سلامت و فرمت فایل را بررسی کنید.',
    };
  }
}

export function parseBackupPayload(jsonText: string): {
  ok: true;
  state: UserLocalState;
} | {
  ok: false;
  error: string;
} {
  const analysis = analyzeBackupImport(jsonText);
  if (!analysis.ok) {
    return analysis;
  }
  return { ok: true, state: analysis.state };
}

export function mergeUserStates(
  current: UserLocalState,
  incoming: UserLocalState
): UserLocalState {
  const mergeIds = (a: string[], b: string[]) => Array.from(new Set([...a, ...b]));

  const completedTaskIds = mergeIds(current.completedTaskIds, incoming.completedTaskIds);
  const completedSet = new Set(completedTaskIds);
  const inProgressTaskIds = mergeIds(
    current.inProgressTaskIds,
    incoming.inProgressTaskIds
  ).filter((id) => !completedSet.has(id));

  const completedTaskDates = {
    ...current.completedTaskDates,
    ...incoming.completedTaskDates,
  };

  const completedStepIdsByTask: Record<string, string[]> = {
    ...current.completedStepIdsByTask,
  };
  for (const [taskId, steps] of Object.entries(incoming.completedStepIdsByTask)) {
    completedStepIdsByTask[taskId] = mergeIds(
      completedStepIdsByTask[taskId] ?? [],
      steps
    );
  }

  const checklistStateByTask: Record<string, Record<string, ChecklistItemProgress>> = {
    ...current.checklistStateByTask,
  };
  for (const [taskId, incomingItems] of Object.entries(incoming.checklistStateByTask)) {
    const existingItems = { ...(checklistStateByTask[taskId] ?? {}) };
    for (const [itemId, inc] of Object.entries(incomingItems)) {
      const cur = existingItems[itemId];
      if (!cur) {
        existingItems[itemId] = inc;
      } else {
        existingItems[itemId] = {
          completed: cur.completed || inc.completed,
          note: inc.note ?? cur.note,
          updatedAt:
            inc.updatedAt > cur.updatedAt ? inc.updatedAt : cur.updatedAt,
        };
      }
    }
    checklistStateByTask[taskId] = existingItems;
  }

  const studentNotesByTask: Record<string, StudentNoteRecord> = {
    ...current.studentNotesByTask,
  };
  for (const [taskId, incNote] of Object.entries(incoming.studentNotesByTask)) {
    const curNote = studentNotesByTask[taskId];
    if (!curNote || incNote.updatedAt >= curNote.updatedAt) {
      studentNotesByTask[taskId] = incNote;
    }
  }

  const savedPagesMap = new Map<string, UserLocalState['savedPages'][number]>();
  for (const page of [...current.savedPages, ...incoming.savedPages]) {
    savedPagesMap.set(page.path, page);
  }

  const historyMap = new Map<string, UserLocalState['recentHistory'][number]>();
  for (const h of [...incoming.recentHistory, ...current.recentHistory]) {
    const key = `${h.type}:${h.id}`;
    const existing = historyMap.get(key);
    if (!existing || h.visitedAt > existing.visitedAt) {
      historyMap.set(key, h);
    }
  }
  const recentHistory = Array.from(historyMap.values())
    .sort((a, b) => b.visitedAt.localeCompare(a.visitedAt))
    .slice(0, 20);

  const categoryVisitCounts: Record<string, number> = {
    ...current.categoryVisitCounts,
  };
  for (const [catId, count] of Object.entries(incoming.categoryVisitCounts)) {
    categoryVisitCounts[catId] = (categoryVisitCounts[catId] ?? 0) + count;
  }

  const quizAnswers: Record<string, QuizAnswerProgress> = {
    ...(current.quizAnswers ?? {}),
  };
  for (const [qId, incAns] of Object.entries(incoming.quizAnswers ?? {})) {
    const curAns = quizAnswers[qId];
    if (!curAns || incAns.answeredAt >= curAns.answeredAt) {
      quizAnswers[qId] = incAns;
    }
  }

  const flashcardProgress: Record<string, FlashcardProgressRecord> = {
    ...(current.flashcardProgress ?? {}),
  };
  for (const [cardId, incCard] of Object.entries(incoming.flashcardProgress ?? {})) {
    const curCard = flashcardProgress[cardId];
    if (!curCard || incCard.lastReviewedAt >= curCard.lastReviewedAt) {
      flashcardProgress[cardId] = incCard;
    }
  }

  const customFlashcardMap = new Map<string, CustomFlashcardRecord>();
  for (const c of [...(current.customFlashcards ?? []), ...(incoming.customFlashcards ?? [])]) {
    const prev = customFlashcardMap.get(c.id);
    if (!prev || c.updatedAt >= prev.updatedAt) {
      customFlashcardMap.set(c.id, c);
    }
  }

  const learningPathProgress: Record<string, LearningPathProgressRecord> = {
    ...(current.learningPathProgress ?? {}),
  };
  for (const [pId, incPath] of Object.entries(incoming.learningPathProgress ?? {})) {
    const curPath = learningPathProgress[pId];
    if (!curPath) {
      learningPathProgress[pId] = incPath;
    } else {
      learningPathProgress[pId] = {
        pathId: pId,
        startedAt:
          curPath.startedAt < incPath.startedAt ? curPath.startedAt : incPath.startedAt,
        completedStageIds: mergeIds(curPath.completedStageIds, incPath.completedStageIds),
        finalScorePercent: Math.max(
          curPath.finalScorePercent ?? 0,
          incPath.finalScorePercent ?? 0
        ) || undefined,
        completedAt: curPath.completedAt ?? incPath.completedAt,
      };
    }
  }

  const studyPlanCompletedByDate: Record<string, string[]> = {
    ...(current.studyPlanCompletedByDate ?? {}),
  };
  for (const [dt, ids] of Object.entries(incoming.studyPlanCompletedByDate ?? {})) {
    studyPlanCompletedByDate[dt] = mergeIds(studyPlanCompletedByDate[dt] ?? [], ids);
  }

  const labAttemptMap = new Map<string, PhantomLabAttempt>();
  for (const att of [...(current.phantomLabAttempts ?? []), ...(incoming.phantomLabAttempts ?? [])]) {
    labAttemptMap.set(att.id, att);
  }
  const phantomLabAttempts = Array.from(labAttemptMap.values())
    .sort((a, b) => b.completedAt.localeCompare(a.completedAt))
    .slice(0, 60);

  const examMap = new Map<string, ExamAttemptRecord>();
  for (const ex of [...(current.examHistory ?? []), ...(incoming.examHistory ?? [])]) {
    examMap.set(ex.id, ex);
  }
  const examHistory = Array.from(examMap.values())
    .sort((a, b) => b.completedAt.localeCompare(a.completedAt))
    .slice(0, 60);

  const studyTimeSecondsByCategory: Record<string, number> = {
    ...(current.studyTimeSecondsByCategory ?? {}),
  };
  for (const [catId, sec] of Object.entries(incoming.studyTimeSecondsByCategory ?? {})) {
    studyTimeSecondsByCategory[catId] = (studyTimeSecondsByCategory[catId] ?? 0) + sec;
  }

  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    theme: current.theme,
    fontSize: current.fontSize,
    adaptiveDifficulty: current.adaptiveDifficulty ?? incoming.adaptiveDifficulty,
    studyGoalDailyMinutes: current.studyGoalDailyMinutes ?? incoming.studyGoalDailyMinutes,
    savedCategoryIds: mergeIds(current.savedCategoryIds, incoming.savedCategoryIds),
    savedTaskIds: mergeIds(current.savedTaskIds, incoming.savedTaskIds),
    savedReferenceIds: mergeIds(current.savedReferenceIds, incoming.savedReferenceIds),
    savedAtlasIds: mergeIds(current.savedAtlasIds ?? [], incoming.savedAtlasIds ?? []),
    savedPages: Array.from(savedPagesMap.values()),
    completedTaskIds,
    completedTaskDates,
    inProgressTaskIds,
    completedStepIdsByTask,
    checklistStateByTask,
    studentNotesByTask,
    quizAnswers,
    flashcardProgress,
    customFlashcards: Array.from(customFlashcardMap.values()),
    learningPathProgress,
    studyPlanCompletedByDate,
    phantomLabAttempts,
    examHistory,
    taskConfidenceByTask: {
      ...(current.taskConfidenceByTask ?? {}),
      ...(incoming.taskConfidenceByTask ?? {}),
    },
    studyTimeSecondsByCategory,
    categoryVisitCounts,
    recentHistory,
    recentSearches: mergeIds(incoming.recentSearches, current.recentSearches).slice(0, 12),
    updatedAt: new Date().toISOString(),
  };
}
