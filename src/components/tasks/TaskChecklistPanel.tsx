import React, { useState } from 'react';
import {
  CheckSquare,
  ListChecks,
  MessageSquarePlus,
  RotateCcw,
  Square,
} from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';
import { defaultContentRepository } from '@/src/services/contentRepository';
import { calculateTaskChecklistProgress } from '@/src/services/progressService';
import type { PracticalTask } from '@/src/types/content';
import { toPersianDigits } from '@/src/utils/persian';
import { ConfirmDialog } from '@/src/components/common/ConfirmDialog';

interface TaskChecklistPanelProps {
  task?: PracticalTask;
  onJumpToStep?: (stepId: string) => void;
}

export const TaskChecklistPanel: React.FC<TaskChecklistPanelProps> = ({
  task,
  onJumpToStep,
}) => {
  const {
    state,
    toggleChecklistItem,
    setChecklistItemNote,
    resetTaskChecklist,
  } = useAppState();
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [openNotes, setOpenNotes] = useState<Record<string, boolean>>({});

  if (!task) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 dark:border-slate-700/80 p-5 text-center space-y-2">
        <ListChecks
          className="w-6 h-6 mx-auto text-slate-400 dark:text-slate-500"
          aria-hidden="true"
        />
        <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          چک‌لیست‌های ۷گانه این تمرین هنوز ثبت نشده است
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
          پس از درج مراحل، ابزارها و معیارهای مستند تمرین، چک‌لیست‌های آماده‌سازی، ابزار، مواد، مراحل، کنترل کیفیت، تحویلی‌ها و مرور نهایی به‌طور خودکار اینجا فعال می‌شوند.
        </p>
      </div>
    );
  }

  const groups = defaultContentRepository.getTaskChecklists(task);
  const nonEmptyGroups = groups.filter((g) => g.items.length > 0);
  const progress = calculateTaskChecklistProgress(task, state);
  const taskChecklistMap = state.checklistStateByTask[task.id] ?? {};
  const completedSteps = new Set(state.completedStepIdsByTask[task.id] ?? []);

  if (nonEmptyGroups.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 dark:border-slate-700/80 p-5 text-center space-y-2">
        <ListChecks
          className="w-6 h-6 mx-auto text-slate-400 dark:text-slate-500"
          aria-hidden="true"
        />
        <p className="text-sm text-slate-500 dark:text-slate-400">
          محتوای مستند چک‌لیست برای این تمرین هنوز ثبت نشده است.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Progress Header */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-4 space-y-2.5">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
            پیشرفت چک‌لیست تمرین: {toPersianDigits(progress.percent)}٪ (
            {toPersianDigits(progress.completedItems)} از{' '}
            {toPersianDigits(progress.totalItems)} مورد)
          </div>

          {progress.completedItems > 0 && (
            <button
              type="button"
              onClick={() => setConfirmResetOpen(true)}
              className="no-print min-h-[38px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>بازنشانی چک‌لیست</span>
            </button>
          )}
        </div>

        <div
          role="progressbar"
          aria-valuenow={progress.percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="درصد تکمیل چک‌لیست تمرین"
          className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden"
        >
          <div
            className="h-full bg-teal-600 dark:bg-teal-400 transition-all duration-200"
            style={{ width: `${progress.percent}%` }}
          />
        </div>
      </div>

      {/* 7 Categorized Checklist Groups */}
      <div className="space-y-4">
        {nonEmptyGroups.map((group) => {
          const groupCompleted = group.items.filter((item) => {
            const isStepChecked =
              group.type === 'steps' && item.relatedStepId
                ? completedSteps.has(item.relatedStepId)
                : false;
            return Boolean(taskChecklistMap[item.id]?.completed || isStepChecked);
          }).length;

          return (
            <div
              key={group.type}
              className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
            >
              <div className="px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {group.titleFa}
                  </h3>
                  <p dir="ltr" className="text-[11px] text-slate-500 text-end">
                    {group.titleEn}
                  </p>
                </div>
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300 tabular-nums">
                  {toPersianDigits(groupCompleted)} / {toPersianDigits(group.items.length)}
                </span>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {group.items.map((item) => {
                  const savedEntry = taskChecklistMap[item.id];
                  const isStepChecked =
                    group.type === 'steps' && item.relatedStepId
                      ? completedSteps.has(item.relatedStepId)
                      : false;
                  const checked = Boolean(savedEntry?.completed || isStepChecked);
                  const noteVisible = Boolean(openNotes[item.id] || savedEntry?.note);

                  return (
                    <div key={item.id} className="p-3.5 space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            toggleChecklistItem(task.id, item.id, item.relatedStepId)
                          }
                          aria-pressed={checked}
                          className="flex items-start gap-3 text-start flex-1 min-h-[40px]"
                        >
                          {checked ? (
                            <CheckSquare
                              className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          ) : (
                            <Square
                              className="w-5 h-5 text-slate-400 dark:text-slate-500 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                          <div className="space-y-0.5">
                            <div
                              className={`text-sm font-medium ${
                                checked
                                  ? 'line-through text-slate-400 dark:text-slate-500'
                                  : 'text-slate-900 dark:text-slate-100'
                              }`}
                            >
                              {item.title}
                            </div>
                            {item.description && (
                              <div className="text-xs text-slate-500 dark:text-slate-400">
                                {item.description}
                              </div>
                            )}
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-2 flex-wrap">
                              <span>{item.isRequired ? 'مورد الزامی' : 'مورد اختیاری'}</span>
                              {item.relatedStepId && onJumpToStep && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span
                                    role="button"
                                    tabIndex={0}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      onJumpToStep(item.relatedStepId!);
                                    }}
                                    onKeyDown={(e) => {
                                      if (e.key === 'Enter') {
                                        e.stopPropagation();
                                        onJumpToStep(item.relatedStepId!);
                                      }
                                    }}
                                    className="text-teal-700 dark:text-teal-400 hover:underline"
                                  >
                                    مشاهده گام مرتبط
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setOpenNotes((prev) => ({
                              ...prev,
                              [item.id]: !prev[item.id],
                            }))
                          }
                          aria-label={`افزودن یادداشت برای ${item.title}`}
                          className="no-print min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-slate-400 hover:text-teal-700 dark:hover:text-teal-300 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
                        >
                          <MessageSquarePlus className="w-4 h-4" />
                        </button>
                      </div>

                      {noteVisible && (
                        <div className="ps-8">
                          <input
                            type="text"
                            value={savedEntry?.note ?? ''}
                            onChange={(e) =>
                              setChecklistItemNote(task.id, item.id, e.target.value)
                            }
                            placeholder="یادداشت کوتاه برای این مورد (بدون اطلاعات بیمار)..."
                            aria-label={`یادداشت مورد ${item.title}`}
                            className="w-full h-9 px-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 text-xs text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30"
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <ConfirmDialog
        open={confirmResetOpen}
        title="بازنشانی چک‌لیست تمرین"
        description="آیا مطمئن هستید که می‌خواهید وضعیت تیک‌خورده و یادداشت‌های چک‌لیست این تمرین را پاک کنید؟"
        confirmLabel="بله، بازنشانی شود"
        onConfirm={() => {
          resetTaskChecklist(task.id);
          setConfirmResetOpen(false);
        }}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
};
