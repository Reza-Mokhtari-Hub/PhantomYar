import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  analyzeBackupImport,
  createBackupPayload,
  createInitialUserState,
  loadUserState,
  mergeUserStates,
  saveUserState,
  type BackupAnalysisResult,
} from '@/src/services/storageService';
import { computeNextSm2CardState } from '@/src/services/spacedRepetitionService';
import type { DifficultyMode } from '@/src/types/content';
import type {
  CustomFlashcardRecord,
  ExamAttemptRecord,
  FlashcardRating,
  FontSizePreference,
  HistoryItemType,
  PhantomLabAttempt,
  SavedPageItem,
  ThemePreference,
  UserLocalState,
} from '@/src/types/user';

export type ToastTone = 'info' | 'success' | 'warning' | 'error';

export interface ToastMessage {
  id: string;
  message: string;
  tone: ToastTone;
}

interface AppStateContextValue {
  state: UserLocalState;
  resolvedTheme: 'light' | 'dark';
  isStudyMode: boolean;
  setStudyMode: (enabled: boolean) => void;
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  showToast: (message: string, tone?: ToastTone) => void;
  setTheme: (theme: ThemePreference) => void;
  setFontSize: (size: FontSizePreference) => void;
  toggleSavedCategory: (categoryId: string, titleFa?: string) => void;
  toggleSavedTask: (taskId: string, titleFa?: string) => void;
  toggleSavedReference: (refId: string, title?: string) => void;
  toggleSavedPage: (page: Omit<SavedPageItem, 'savedAt'>) => void;
  isCategorySaved: (categoryId: string) => boolean;
  isTaskSaved: (taskId: string) => boolean;
  isReferenceSaved: (refId: string) => boolean;
  isPageSaved: (path: string) => boolean;
  toggleStepCompletion: (taskId: string, stepId: string) => void;
  toggleChecklistItem: (taskId: string, itemId: string, relatedStepId?: string) => void;
  setChecklistItemNote: (taskId: string, itemId: string, note: string) => void;
  resetTaskChecklist: (taskId: string) => void;
  toggleTaskCompletion: (taskId: string) => void;
  markTaskInProgress: (taskId: string) => void;
  setTaskNote: (taskId: string, note: string, taskTitleFa?: string) => void;
  deleteTaskNote: (taskId: string) => void;
  recordQuizAnswer: (questionId: string, selectedAnswer: string, isCorrect: boolean) => void;
  resetQuizProgress: () => void;
  setAdaptiveDifficulty: (mode: DifficultyMode) => void;
  setStudyGoalDailyMinutes: (minutes: number) => void;
  toggleSavedAtlas: (atlasId: string, titleFa?: string) => void;
  isAtlasSaved: (atlasId: string) => boolean;
  reviewFlashcard: (cardId: string, rating: FlashcardRating) => void;
  toggleSuspendFlashcard: (cardId: string) => void;
  resetFlashcardProgress: () => void;
  addCustomFlashcard: (card: Omit<CustomFlashcardRecord, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateCustomFlashcard: (id: string, patch: Partial<Pick<CustomFlashcardRecord, 'frontFa' | 'frontEn' | 'backFa' | 'backDetailFa' | 'categoryId'>>) => void;
  deleteCustomFlashcard: (id: string) => void;
  toggleLearningPathStage: (pathId: string, stageId: string) => void;
  recordLearningPathAssessment: (pathId: string, scorePercent: number, passed: boolean) => void;
  toggleStudyPlanItem: (dateKey: string, itemId: string) => void;
  recordPhantomLabAttempt: (attempt: Omit<PhantomLabAttempt, 'id'>) => void;
  recordExamAttempt: (attempt: Omit<ExamAttemptRecord, 'id'>) => void;
  setTaskConfidence: (taskId: string, rating: 1 | 2 | 3 | 4 | 5) => void;
  addStudyTimeSeconds: (categoryId: string, seconds: number) => void;
  recordVisit: (item: {
    id: string;
    type: HistoryItemType;
    slugOrPath: string;
    titleFa: string;
    titleEn?: string;
  }) => void;
  recordSearchQuery: (query: string) => void;
  clearRecentHistory: () => void;
  resetProgressOnly: () => void;
  resetAllLocalData: () => void;
  exportBackupJson: () => string;
  analyzeBackupJson: (jsonText: string) => BackupAnalysisResult;
  applyBackupState: (incomingState: UserLocalState, mode: 'replace' | 'merge') => void;
  importBackupJson: (jsonText: string) => { ok: boolean; error?: string };
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<UserLocalState>(() => loadUserState());
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isStudyMode, setIsStudyMode] = useState(false);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, tone: ToastTone = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3600);
    },
    [dismissToast]
  );

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (event: MediaQueryListEvent) => setSystemPrefersDark(event.matches);
    media.addEventListener('change', handler);
    return () => media.removeEventListener('change', handler);
  }, []);

  const resolvedTheme: 'light' | 'dark' =
    state.theme === 'system' ? (systemPrefersDark ? 'dark' : 'light') : state.theme;

  useEffect(() => {
    const root = document.documentElement;
    if (resolvedTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.setAttribute('data-font-size', state.fontSize);
  }, [resolvedTheme, state.fontSize]);

  useEffect(() => {
    saveUserState(state);
  }, [state]);

  const setTheme = useCallback(
    (theme: ThemePreference) => {
      setState((prev) => ({ ...prev, theme }));
      const label =
        theme === 'light' ? 'روشن' : theme === 'dark' ? 'تاریک' : 'هماهنگ با سیستم';
      showToast(`حالت نمایش به «${label}» تغییر کرد.`, 'info');
    },
    [showToast]
  );

  const setFontSize = useCallback(
    (fontSize: FontSizePreference) => {
      setState((prev) => ({ ...prev, fontSize }));
      const label =
        fontSize === 'sm' ? 'کوچک' : fontSize === 'lg' ? 'بزرگ' : 'متوسط';
      showToast(`اندازه متن روی حالت «${label}» تنظیم شد.`, 'info');
    },
    [showToast]
  );

  const toggleSavedCategory = useCallback(
    (categoryId: string, titleFa?: string) => {
      setState((prev) => {
        const exists = prev.savedCategoryIds.includes(categoryId);
        const savedCategoryIds = exists
          ? prev.savedCategoryIds.filter((id) => id !== categoryId)
          : [categoryId, ...prev.savedCategoryIds];
        showToast(
          exists
            ? `${titleFa ? `«${titleFa}»` : 'بخش'} از علاقه‌مندی‌ها حذف شد.`
            : `${titleFa ? `«${titleFa}»` : 'بخش'} به علاقه‌مندی‌ها اضافه شد.`,
          exists ? 'info' : 'success'
        );
        return { ...prev, savedCategoryIds };
      });
    },
    [showToast]
  );

  const toggleSavedTask = useCallback(
    (taskId: string, titleFa?: string) => {
      setState((prev) => {
        const exists = prev.savedTaskIds.includes(taskId);
        const savedTaskIds = exists
          ? prev.savedTaskIds.filter((id) => id !== taskId)
          : [taskId, ...prev.savedTaskIds];
        showToast(
          exists
            ? `${titleFa ? `«${titleFa}»` : 'تمرین'} از علاقه‌مندی‌ها حذف شد.`
            : `${titleFa ? `«${titleFa}»` : 'تمرین'} ذخیره شد.`,
          exists ? 'info' : 'success'
        );
        return { ...prev, savedTaskIds };
      });
    },
    [showToast]
  );

  const toggleSavedReference = useCallback(
    (refId: string, title?: string) => {
      setState((prev) => {
        const exists = prev.savedReferenceIds.includes(refId);
        const savedReferenceIds = exists
          ? prev.savedReferenceIds.filter((id) => id !== refId)
          : [refId, ...prev.savedReferenceIds];
        showToast(
          exists
            ? `منبع ${title ? `«${title}»` : ''} از علاقه‌مندی‌ها حذف شد.`
            : `منبع ${title ? `«${title}»` : ''} ذخیره شد.`,
          exists ? 'info' : 'success'
        );
        return { ...prev, savedReferenceIds };
      });
    },
    [showToast]
  );

  const toggleSavedPage = useCallback(
    (page: Omit<SavedPageItem, 'savedAt'>) => {
      setState((prev) => {
        const exists = prev.savedPages.some((p) => p.path === page.path);
        const savedPages = exists
          ? prev.savedPages.filter((p) => p.path !== page.path)
          : [{ ...page, savedAt: new Date().toISOString() }, ...prev.savedPages];
        showToast(
          exists
            ? `صفحه «${page.titleFa}» از فهرست ذخیره‌شده حذف شد.`
            : `صفحه «${page.titleFa}» به علاقه‌مندی‌ها اضافه شد.`,
          exists ? 'info' : 'success'
        );
        return { ...prev, savedPages };
      });
    },
    [showToast]
  );

  const isCategorySaved = useCallback(
    (categoryId: string) => state.savedCategoryIds.includes(categoryId),
    [state.savedCategoryIds]
  );

  const isTaskSaved = useCallback(
    (taskId: string) => state.savedTaskIds.includes(taskId),
    [state.savedTaskIds]
  );

  const isReferenceSaved = useCallback(
    (refId: string) => state.savedReferenceIds.includes(refId),
    [state.savedReferenceIds]
  );

  const isPageSaved = useCallback(
    (path: string) => state.savedPages.some((p) => p.path === path),
    [state.savedPages]
  );

  const toggleStepCompletion = useCallback((taskId: string, stepId: string) => {
    setState((prev) => {
      const currentSteps = prev.completedStepIdsByTask[taskId] ?? [];
      const exists = currentSteps.includes(stepId);
      const nextSteps = exists
        ? currentSteps.filter((id) => id !== stepId)
        : [...currentSteps, stepId];
      const inProgressTaskIds = prev.inProgressTaskIds.includes(taskId)
        ? prev.inProgressTaskIds
        : [taskId, ...prev.inProgressTaskIds];

      const stepItemId = `${taskId}-step-${stepId}`;
      const prevTaskChecklist = prev.checklistStateByTask[taskId] ?? {};
      const nextTaskChecklist = {
        ...prevTaskChecklist,
        [stepItemId]: {
          completed: !exists,
          note: prevTaskChecklist[stepItemId]?.note,
          updatedAt: new Date().toISOString(),
        },
      };

      return {
        ...prev,
        inProgressTaskIds: prev.completedTaskIds.includes(taskId)
          ? prev.inProgressTaskIds
          : inProgressTaskIds,
        completedStepIdsByTask: {
          ...prev.completedStepIdsByTask,
          [taskId]: nextSteps,
        },
        checklistStateByTask: {
          ...prev.checklistStateByTask,
          [taskId]: nextTaskChecklist,
        },
      };
    });
  }, []);

  const toggleChecklistItem = useCallback(
    (taskId: string, itemId: string, relatedStepId?: string) => {
      setState((prev) => {
        const taskChecklist = prev.checklistStateByTask[taskId] ?? {};
        const prevEntry = taskChecklist[itemId];
        const nextCompleted = !(prevEntry?.completed ?? false);
        const now = new Date().toISOString();

        const nextChecklist = {
          ...taskChecklist,
          [itemId]: {
            completed: nextCompleted,
            note: prevEntry?.note,
            updatedAt: now,
          },
        };

        let nextSteps = prev.completedStepIdsByTask[taskId] ?? [];
        if (relatedStepId && itemId === `${taskId}-step-${relatedStepId}`) {
          nextSteps = nextCompleted
            ? Array.from(new Set([...nextSteps, relatedStepId]))
            : nextSteps.filter((id) => id !== relatedStepId);
        }

        const inProgressTaskIds =
          !prev.completedTaskIds.includes(taskId) &&
          !prev.inProgressTaskIds.includes(taskId)
            ? [taskId, ...prev.inProgressTaskIds]
            : prev.inProgressTaskIds;

        return {
          ...prev,
          inProgressTaskIds,
          completedStepIdsByTask: {
            ...prev.completedStepIdsByTask,
            [taskId]: nextSteps,
          },
          checklistStateByTask: {
            ...prev.checklistStateByTask,
            [taskId]: nextChecklist,
          },
        };
      });
    },
    []
  );

  const setChecklistItemNote = useCallback(
    (taskId: string, itemId: string, note: string) => {
      setState((prev) => {
        const taskChecklist = prev.checklistStateByTask[taskId] ?? {};
        const prevEntry = taskChecklist[itemId];
        return {
          ...prev,
          checklistStateByTask: {
            ...prev.checklistStateByTask,
            [taskId]: {
              ...taskChecklist,
              [itemId]: {
                completed: prevEntry?.completed ?? false,
                note,
                updatedAt: new Date().toISOString(),
              },
            },
          },
        };
      });
    },
    []
  );

  const resetTaskChecklist = useCallback(
    (taskId: string) => {
      setState((prev) => {
        const nextChecklist = { ...prev.checklistStateByTask };
        delete nextChecklist[taskId];
        const nextSteps = { ...prev.completedStepIdsByTask };
        delete nextSteps[taskId];
        return {
          ...prev,
          checklistStateByTask: nextChecklist,
          completedStepIdsByTask: nextSteps,
        };
      });
      showToast('چک‌لیست این تمرین بازنشانی شد.', 'info');
    },
    [showToast]
  );

  const toggleTaskCompletion = useCallback(
    (taskId: string) => {
      setState((prev) => {
        const alreadyCompleted = prev.completedTaskIds.includes(taskId);
        const completedTaskIds = alreadyCompleted
          ? prev.completedTaskIds.filter((id) => id !== taskId)
          : [taskId, ...prev.completedTaskIds];
        const inProgressTaskIds = alreadyCompleted
          ? prev.inProgressTaskIds
          : prev.inProgressTaskIds.filter((id) => id !== taskId);
        const completedTaskDates = { ...prev.completedTaskDates };
        if (alreadyCompleted) {
          delete completedTaskDates[taskId];
        } else {
          completedTaskDates[taskId] = new Date().toISOString();
        }
        showToast(
          alreadyCompleted
            ? 'وضعیت تکمیل تمرین لغو شد.'
            : 'تمرین به‌عنوان تکمیل‌شده ثبت شد.',
          alreadyCompleted ? 'info' : 'success'
        );
        return {
          ...prev,
          completedTaskIds,
          completedTaskDates,
          inProgressTaskIds,
        };
      });
    },
    [showToast]
  );

  const markTaskInProgress = useCallback((taskId: string) => {
    setState((prev) => {
      if (
        prev.completedTaskIds.includes(taskId) ||
        prev.inProgressTaskIds.includes(taskId)
      ) {
        return prev;
      }
      return {
        ...prev,
        inProgressTaskIds: [taskId, ...prev.inProgressTaskIds],
      };
    });
  }, []);

  const setTaskNote = useCallback(
    (taskId: string, note: string, taskTitleFa?: string) => {
      const trimmed = note.trim();
      if (!trimmed) {
        showToast('متن یادداشت نمی‌تواند خالی باشد.', 'warning');
        return;
      }
      setState((prev) => ({
        ...prev,
        studentNotesByTask: {
          ...prev.studentNotesByTask,
          [taskId]: {
            taskId,
            taskTitleFa:
              taskTitleFa ?? prev.studentNotesByTask[taskId]?.taskTitleFa,
            content: note,
            updatedAt: new Date().toISOString(),
          },
        },
      }));
      showToast('یادداشت شخصی شما روی این دستگاه ذخیره شد.', 'success');
    },
    [showToast]
  );

  const deleteTaskNote = useCallback(
    (taskId: string) => {
      setState((prev) => {
        const nextNotes = { ...prev.studentNotesByTask };
        delete nextNotes[taskId];
        return {
          ...prev,
          studentNotesByTask: nextNotes,
        };
      });
      showToast('یادداشت حذف شد.', 'info');
    },
    [showToast]
  );

  const recordQuizAnswer = useCallback(
    (questionId: string, selectedAnswer: string, isCorrect: boolean) => {
      setState((prev) => ({
        ...prev,
        quizAnswers: {
          ...(prev.quizAnswers ?? {}),
          [questionId]: {
            selectedAnswer,
            isCorrect,
            answeredAt: new Date().toISOString(),
          },
        },
      }));
    },
    []
  );

  const resetQuizProgress = useCallback(() => {
    setState((prev) => ({
      ...prev,
      quizAnswers: {},
    }));
    showToast('پاسخ‌های آزمون دانش بازنشانی شدند.', 'info');
  }, [showToast]);

  const setAdaptiveDifficulty = useCallback(
    (adaptiveDifficulty: DifficultyMode) => {
      setState((prev) => ({ ...prev, adaptiveDifficulty }));
      showToast('سطح دشواری تطبیقی یادگیری به‌روزرسانی شد.', 'info');
    },
    [showToast]
  );

  const setStudyGoalDailyMinutes = useCallback((minutes: number) => {
    const clean = Math.max(10, Math.min(240, Math.round(minutes)));
    setState((prev) => ({ ...prev, studyGoalDailyMinutes: clean }));
  }, []);

  const toggleSavedAtlas = useCallback(
    (atlasId: string, titleFa?: string) => {
      setState((prev) => {
        const current = prev.savedAtlasIds ?? [];
        const exists = current.includes(atlasId);
        const savedAtlasIds = exists
          ? current.filter((id) => id !== atlasId)
          : [atlasId, ...current];
        showToast(
          exists
            ? `${titleFa ? `«${titleFa}»` : 'نمای اطلس'} از ذخیره‌شده‌ها حذف شد.`
            : `${titleFa ? `«${titleFa}»` : 'نمای اطلس'} ذخیره شد.`,
          exists ? 'info' : 'success'
        );
        return { ...prev, savedAtlasIds };
      });
    },
    [showToast]
  );

  const isAtlasSaved = useCallback(
    (atlasId: string) => (state.savedAtlasIds ?? []).includes(atlasId),
    [state.savedAtlasIds]
  );

  const reviewFlashcard = useCallback((cardId: string, rating: FlashcardRating) => {
    setState((prev) => {
      const prevRec = prev.flashcardProgress?.[cardId];
      const nextRec = computeNextSm2CardState(cardId, prevRec, rating);
      return {
        ...prev,
        flashcardProgress: {
          ...(prev.flashcardProgress ?? {}),
          [cardId]: nextRec,
        },
      };
    });
  }, []);

  const toggleSuspendFlashcard = useCallback(
    (cardId: string) => {
      setState((prev) => {
        const cur = prev.flashcardProgress?.[cardId];
        const nextSuspended = !(cur?.suspended ?? false);
        const now = new Date().toISOString();
        const nextRec = cur
          ? { ...cur, suspended: nextSuspended }
          : {
              cardId,
              easeFactor: 2.5,
              intervalDays: 0,
              repetitions: 0,
              lapses: 0,
              dueAt: now,
              lastReviewedAt: now,
              suspended: nextSuspended,
            };
        showToast(
          nextSuspended ? 'کارت به حالت تعلیق درآمد.' : 'تعلیق کارت لغو شد.',
          'info'
        );
        return {
          ...prev,
          flashcardProgress: {
            ...(prev.flashcardProgress ?? {}),
            [cardId]: nextRec,
          },
        };
      });
    },
    [showToast]
  );

  const resetFlashcardProgress = useCallback(() => {
    setState((prev) => ({
      ...prev,
      flashcardProgress: {},
    }));
    showToast('تاریخچه مرور فلش‌کارت‌ها بازنشانی شد.', 'info');
  }, [showToast]);

  const addCustomFlashcard = useCallback(
    (card: Omit<CustomFlashcardRecord, 'id' | 'createdAt' | 'updatedAt'>) => {
      const now = new Date().toISOString();
      const id = `custom-fc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setState((prev) => ({
        ...prev,
        customFlashcards: [
          {
            ...card,
            id,
            createdAt: now,
            updatedAt: now,
          },
          ...(prev.customFlashcards ?? []),
        ],
      }));
      showToast('فلش‌کارت شخصی جدید ایجاد شد.', 'success');
    },
    [showToast]
  );

  const updateCustomFlashcard = useCallback(
    (
      id: string,
      patch: Partial<
        Pick<
          CustomFlashcardRecord,
          'frontFa' | 'frontEn' | 'backFa' | 'backDetailFa' | 'categoryId'
        >
      >
    ) => {
      const now = new Date().toISOString();
      setState((prev) => ({
        ...prev,
        customFlashcards: (prev.customFlashcards ?? []).map((c) =>
          c.id === id ? { ...c, ...patch, updatedAt: now } : c
        ),
      }));
      showToast('فلش‌کارت ویرایش شد.', 'success');
    },
    [showToast]
  );

  const deleteCustomFlashcard = useCallback(
    (id: string) => {
      setState((prev) => {
        const nextProgress = { ...(prev.flashcardProgress ?? {}) };
        delete nextProgress[id];
        return {
          ...prev,
          customFlashcards: (prev.customFlashcards ?? []).filter((c) => c.id !== id),
          flashcardProgress: nextProgress,
        };
      });
      showToast('فلش‌کارت حذف شد.', 'info');
    },
    [showToast]
  );

  const toggleLearningPathStage = useCallback((pathId: string, stageId: string) => {
    setState((prev) => {
      const now = new Date().toISOString();
      const current = prev.learningPathProgress?.[pathId] ?? {
        pathId,
        startedAt: now,
        completedStageIds: [],
      };
      const exists = current.completedStageIds.includes(stageId);
      const completedStageIds = exists
        ? current.completedStageIds.filter((s) => s !== stageId)
        : [...current.completedStageIds, stageId];
      return {
        ...prev,
        learningPathProgress: {
          ...(prev.learningPathProgress ?? {}),
          [pathId]: {
            ...current,
            completedStageIds,
          },
        },
      };
    });
  }, []);

  const recordLearningPathAssessment = useCallback(
    (pathId: string, scorePercent: number, passed: boolean) => {
      setState((prev) => {
        const now = new Date().toISOString();
        const current = prev.learningPathProgress?.[pathId] ?? {
          pathId,
          startedAt: now,
          completedStageIds: [],
        };
        return {
          ...prev,
          learningPathProgress: {
            ...(prev.learningPathProgress ?? {}),
            [pathId]: {
              ...current,
              finalScorePercent: scorePercent,
              completedAt: passed ? now : current.completedAt,
            },
          },
        };
      });
      showToast(
        passed
          ? 'ارزیابی پایانی مسیر با موفقیت ثبت شد.'
          : 'نتیجه ارزیابی ثبت شد؛ می‌توانید بخش‌های ضعیف را مرور کنید.',
        passed ? 'success' : 'info'
      );
    },
    [showToast]
  );

  const toggleStudyPlanItem = useCallback((dateKey: string, itemId: string) => {
    setState((prev) => {
      const currentDay = prev.studyPlanCompletedByDate?.[dateKey] ?? [];
      const exists = currentDay.includes(itemId);
      const nextDay = exists
        ? currentDay.filter((id) => id !== itemId)
        : [...currentDay, itemId];
      return {
        ...prev,
        studyPlanCompletedByDate: {
          ...(prev.studyPlanCompletedByDate ?? {}),
          [dateKey]: nextDay,
        },
      };
    });
  }, []);

  const recordPhantomLabAttempt = useCallback(
    (attempt: Omit<PhantomLabAttempt, 'id'>) => {
      const id = `lab-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setState((prev) => ({
        ...prev,
        phantomLabAttempts: [{ ...attempt, id }, ...(prev.phantomLabAttempts ?? [])].slice(
          0,
          60
        ),
      }));
      showToast('ارزیابی و ثبت شبیه‌سازی آزمایشگاه فانتوم ذخیره شد.', 'success');
    },
    [showToast]
  );

  const recordExamAttempt = useCallback(
    (attempt: Omit<ExamAttemptRecord, 'id'>) => {
      const id = `exam-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setState((prev) => ({
        ...prev,
        examHistory: [{ ...attempt, id }, ...(prev.examHistory ?? [])].slice(0, 60),
      }));
    },
    []
  );

  const setTaskConfidence = useCallback((taskId: string, rating: 1 | 2 | 3 | 4 | 5) => {
    setState((prev) => ({
      ...prev,
      taskConfidenceByTask: {
        ...(prev.taskConfidenceByTask ?? {}),
        [taskId]: rating,
      },
    }));
  }, []);

  const addStudyTimeSeconds = useCallback((categoryId: string, seconds: number) => {
    if (!categoryId || seconds <= 0) return;
    setState((prev) => ({
      ...prev,
      studyTimeSecondsByCategory: {
        ...(prev.studyTimeSecondsByCategory ?? {}),
        [categoryId]: (prev.studyTimeSecondsByCategory?.[categoryId] ?? 0) + Math.round(seconds),
      },
    }));
  }, []);

  const recordVisit = useCallback(
    (item: {
      id: string;
      type: HistoryItemType;
      slugOrPath: string;
      titleFa: string;
      titleEn?: string;
    }) => {
      setState((prev) => {
        const filtered = prev.recentHistory.filter(
          (entry) => !(entry.id === item.id && entry.type === item.type)
        );
        const nextHistory = [
          {
            ...item,
            visitedAt: new Date().toISOString(),
          },
          ...filtered,
        ].slice(0, 15);

        const nextCategoryVisits =
          item.type === 'category'
            ? {
                ...prev.categoryVisitCounts,
                [item.id]: (prev.categoryVisitCounts[item.id] ?? 0) + 1,
              }
            : prev.categoryVisitCounts;

        return {
          ...prev,
          recentHistory: nextHistory,
          categoryVisitCounts: nextCategoryVisits,
        };
      });
    },
    []
  );

  const recordSearchQuery = useCallback((query: string) => {
    const clean = query.trim();
    if (!clean) return;
    setState((prev) => {
      const next = [clean, ...prev.recentSearches.filter((q) => q !== clean)].slice(0, 8);
      return { ...prev, recentSearches: next };
    });
  }, []);

  const clearRecentHistory = useCallback(() => {
    setState((prev) => ({
      ...prev,
      recentHistory: [],
      recentSearches: [],
      categoryVisitCounts: {},
    }));
    showToast('تاریخچه بازدیدها و جستجوها پاک شد.', 'info');
  }, [showToast]);

  const resetProgressOnly = useCallback(() => {
    setState((prev) => ({
      ...prev,
      completedTaskIds: [],
      completedTaskDates: {},
      inProgressTaskIds: [],
      completedStepIdsByTask: {},
      checklistStateByTask: {},
      studentNotesByTask: {},
    }));
    showToast('سوابق پیشرفت آموزشی، چک‌لیست‌ها و یادداشت‌ها بازنشانی شد.', 'warning');
  }, [showToast]);

  const resetAllLocalData = useCallback(() => {
    setState(createInitialUserState());
    showToast('تمامی داده‌های محلی به حالت اولیه بازگردانده شد.', 'warning');
  }, [showToast]);

  const exportBackupJson = useCallback(() => {
    return JSON.stringify(createBackupPayload(state), null, 2);
  }, [state]);

  const analyzeBackupJson = useCallback((jsonText: string) => {
    return analyzeBackupImport(jsonText);
  }, []);

  const applyBackupState = useCallback(
    (incomingState: UserLocalState, mode: 'replace' | 'merge') => {
      setState((prev) =>
        mode === 'merge' ? mergeUserStates(prev, incomingState) : incomingState
      );
      showToast(
        mode === 'merge'
          ? 'داده‌های پشتیبان با موفقیت با داده‌های فعلی ادغام شدند.'
          : 'پشتیبان داده‌های محلی با موفقیت جایگزین و بازیابی شد.',
        'success'
      );
    },
    [showToast]
  );

  const importBackupJson = useCallback(
    (jsonText: string) => {
      const result = analyzeBackupImport(jsonText);
      if (result.ok) {
        setState(result.state);
        showToast('پشتیبان داده‌های محلی با موفقیت بازیابی شد.', 'success');
        return { ok: true };
      }
      showToast(result.error, 'error');
      return { ok: false, error: result.error };
    },
    [showToast]
  );

  const value = useMemo<AppStateContextValue>(
    () => ({
      state,
      resolvedTheme,
      isStudyMode,
      setStudyMode: setIsStudyMode,
      toasts,
      dismissToast,
      showToast,
      setTheme,
      setFontSize,
      toggleSavedCategory,
      toggleSavedTask,
      toggleSavedReference,
      toggleSavedPage,
      isCategorySaved,
      isTaskSaved,
      isReferenceSaved,
      isPageSaved,
      toggleStepCompletion,
      toggleChecklistItem,
      setChecklistItemNote,
      resetTaskChecklist,
      toggleTaskCompletion,
      markTaskInProgress,
      setTaskNote,
      deleteTaskNote,
      recordQuizAnswer,
      resetQuizProgress,
      setAdaptiveDifficulty,
      setStudyGoalDailyMinutes,
      toggleSavedAtlas,
      isAtlasSaved,
      reviewFlashcard,
      toggleSuspendFlashcard,
      resetFlashcardProgress,
      addCustomFlashcard,
      updateCustomFlashcard,
      deleteCustomFlashcard,
      toggleLearningPathStage,
      recordLearningPathAssessment,
      toggleStudyPlanItem,
      recordPhantomLabAttempt,
      recordExamAttempt,
      setTaskConfidence,
      addStudyTimeSeconds,
      recordVisit,
      recordSearchQuery,
      clearRecentHistory,
      resetProgressOnly,
      resetAllLocalData,
      exportBackupJson,
      analyzeBackupJson,
      applyBackupState,
      importBackupJson,
    }),
    [
      state,
      resolvedTheme,
      isStudyMode,
      toasts,
      dismissToast,
      showToast,
      setTheme,
      setFontSize,
      toggleSavedCategory,
      toggleSavedTask,
      toggleSavedReference,
      toggleSavedPage,
      isCategorySaved,
      isTaskSaved,
      isReferenceSaved,
      isPageSaved,
      toggleStepCompletion,
      toggleChecklistItem,
      setChecklistItemNote,
      resetTaskChecklist,
      toggleTaskCompletion,
      markTaskInProgress,
      setTaskNote,
      deleteTaskNote,
      recordQuizAnswer,
      resetQuizProgress,
      setAdaptiveDifficulty,
      setStudyGoalDailyMinutes,
      toggleSavedAtlas,
      isAtlasSaved,
      reviewFlashcard,
      toggleSuspendFlashcard,
      resetFlashcardProgress,
      addCustomFlashcard,
      updateCustomFlashcard,
      deleteCustomFlashcard,
      toggleLearningPathStage,
      recordLearningPathAssessment,
      toggleStudyPlanItem,
      recordPhantomLabAttempt,
      recordExamAttempt,
      setTaskConfidence,
      addStudyTimeSeconds,
      recordVisit,
      recordSearchQuery,
      clearRecentHistory,
      resetProgressOnly,
      resetAllLocalData,
      exportBackupJson,
      analyzeBackupJson,
      applyBackupState,
      importBackupJson,
    ]
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used inside AppStateProvider');
  }
  return ctx;
}
