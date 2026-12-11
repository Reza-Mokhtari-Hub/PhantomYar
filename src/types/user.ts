import type { DifficultyMode, RubricCriterionLevel } from '@/src/types/content';

export type ThemePreference = 'light' | 'dark' | 'system';

export type FontSizePreference = 'sm' | 'md' | 'lg';

export type HistoryItemType = 'category' | 'task' | 'page' | 'atlas' | 'path';

export interface RecentHistoryItem {
  id: string;
  type: HistoryItemType;
  slugOrPath: string;
  titleFa: string;
  titleEn?: string;
  visitedAt: string;
}

export interface SavedPageItem {
  path: string;
  titleFa: string;
  titleEn?: string;
  savedAt: string;
}

export interface ChecklistItemProgress {
  completed: boolean;
  note?: string;
  updatedAt: string;
}

export interface StudentNoteRecord {
  taskId: string;
  taskTitleFa?: string;
  content: string;
  updatedAt: string;
}

export interface QuizAnswerProgress {
  selectedAnswer: string;
  isCorrect: boolean;
  answeredAt: string;
}

export type FlashcardRating = 'again' | 'hard' | 'good' | 'easy';

export interface FlashcardProgressRecord {
  cardId: string;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  lapses: number;
  dueAt: string;
  lastReviewedAt: string;
  lastRating?: FlashcardRating;
  suspended?: boolean;
}

export interface CustomFlashcardRecord {
  id: string;
  categoryId: string;
  frontFa: string;
  frontEn?: string;
  backFa: string;
  backDetailFa?: string;
  createdAt: string;
  updatedAt: string;
}

export interface LearningPathProgressRecord {
  pathId: string;
  startedAt: string;
  completedStageIds: string[];
  finalScorePercent?: number;
  completedAt?: string;
}

export interface PhantomLabAttempt {
  id: string;
  taskId: string;
  startedAt: string;
  completedAt: string;
  checkedStageIds: string[];
  recognizedErrorIds: string[];
  observationNotes: string;
  rubricRatings: Record<string, RubricCriterionLevel>;
  totalScorePercent: number;
  reflectionFa: string;
  durationSeconds: number;
}

export interface ExamAttemptAnswer {
  questionId: string;
  selectedAnswer: string;
  isCorrect: boolean;
}

export interface ExamAttemptRecord {
  id: string;
  titleFa: string;
  mode: 'category' | 'mixed' | 'competency' | 'difficulty' | 'path-final';
  categoryId?: string;
  competencyId?: string;
  timed: boolean;
  totalQuestions: number;
  correctCount: number;
  scorePercent: number;
  durationSeconds: number;
  answers: ExamAttemptAnswer[];
  completedAt: string;
}

export interface UserLocalState {
  schemaVersion: number;
  theme: ThemePreference;
  fontSize: FontSizePreference;
  adaptiveDifficulty: DifficultyMode;
  studyGoalDailyMinutes: number;
  savedCategoryIds: string[];
  savedTaskIds: string[];
  savedReferenceIds: string[];
  savedAtlasIds: string[];
  savedPages: SavedPageItem[];
  completedTaskIds: string[];
  completedTaskDates: Record<string, string>;
  inProgressTaskIds: string[];
  completedStepIdsByTask: Record<string, string[]>;
  checklistStateByTask: Record<string, Record<string, ChecklistItemProgress>>;
  studentNotesByTask: Record<string, StudentNoteRecord>;
  /** @deprecated Kept for backward migration from schema v1 initial builds */
  personalNotesByTask?: Record<string, string>;
  quizAnswers?: Record<string, QuizAnswerProgress>;
  flashcardProgress: Record<string, FlashcardProgressRecord>;
  customFlashcards: CustomFlashcardRecord[];
  learningPathProgress: Record<string, LearningPathProgressRecord>;
  studyPlanCompletedByDate: Record<string, string[]>;
  phantomLabAttempts: PhantomLabAttempt[];
  examHistory: ExamAttemptRecord[];
  taskConfidenceByTask: Record<string, 1 | 2 | 3 | 4 | 5>;
  studyTimeSecondsByCategory: Record<string, number>;
  categoryVisitCounts: Record<string, number>;
  recentHistory: RecentHistoryItem[];
  recentSearches: string[];
  updatedAt: string;
}

export interface PhantomYarBackupPayload {
  app: 'PhantomYar';
  exportedAt: string;
  schemaVersion: number;
  data: UserLocalState;
}
