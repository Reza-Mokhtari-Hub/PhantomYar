import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, CheckCircle2, Eye, RotateCcw } from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';
import { calculateProgressSummary } from '@/src/services/progressService';
import { formatPersianDateTime, toPersianDigits } from '@/src/utils/persian';
import { CategoryIcon } from '@/src/components/common/CategoryIcon';
import { ConfirmDialog } from '@/src/components/common/ConfirmDialog';
import { EmptyState } from '@/src/components/common/EmptyState';

export const ProgressPage: React.FC = () => {
  const { state, resetProgressOnly } = useAppState();
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const summary = calculateProgressSummary(state);

  const hasAnyProgress =
    summary.completedTasksCount > 0 ||
    summary.inProgressTasksCount > 0 ||
    summary.completedChecklistItemsCount > 0;

  return (
    <div className="space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
            پیشرفت آموزشی
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            تمامی شاخص‌ها به‌طور زنده و پویا از سوابق محلی ثبت‌شده روی دستگاه شما محاسبه می‌شوند.
          </p>
        </div>

        {hasAnyProgress && (
          <button
            type="button"
            onClick={() => setConfirmResetOpen(true)}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-2 self-start sm:self-auto"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>بازنشانی پیشرفت</span>
          </button>
        )}
      </header>

      {/* Metrics Grid */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">پیشرفت کل</div>
          <div className="mt-1.5 text-2xl font-bold tabular-nums text-[#0F2544] dark:text-white">
            {toPersianDigits(summary.overallCompletionPercent)}٪
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">کل تمرین‌ها</div>
          <div className="mt-1.5 text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
            {toPersianDigits(summary.totalTasks)}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">تکمیل‌شده</div>
          <div className="mt-1.5 text-2xl font-bold tabular-nums text-teal-700 dark:text-teal-400">
            {toPersianDigits(summary.completedTasksCount)}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">در حال انجام</div>
          <div className="mt-1.5 text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
            {toPersianDigits(summary.inProgressTasksCount)}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">شروع‌نشده</div>
          <div className="mt-1.5 text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
            {toPersianDigits(summary.notStartedTasksCount)}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-4">
          <div className="text-xs text-slate-500 dark:text-slate-400">موارد چک‌لیست تیک‌خورده</div>
          <div className="mt-1.5 text-2xl font-bold tabular-nums text-slate-900 dark:text-white">
            {toPersianDigits(summary.completedChecklistItemsCount)}
          </div>
        </div>
      </section>

      {summary.totalTasks === 0 && (
        <EmptyState
          icon={BarChart3}
          title="هنوز تمرینی در فهرست فعال نیست"
          description="از بخش فانتوم‌ها تمرین موردنظر خود را انتخاب و مطالعه کنید."
          actionLabel="مشاهده بخش‌های فانتوم"
          actionTo="/modules"
        />
      )}

      {/* Most Frequently Visited Categories */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            پربازدیدترین بخش‌های فانتوم شما
          </h2>
        </div>

        {summary.mostVisitedCategories.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 text-sm text-slate-500 dark:text-slate-400">
            با مرور صفحات هر بخش، پربازدیدترین بخش‌های مورد مطالعه شما در اینجا نمایش داده می‌شوند.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {summary.mostVisitedCategories.map((item) => (
              <Link
                key={item.category.id}
                to={`/modules/${item.category.slug}`}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-4 flex items-center justify-between gap-3 hover:border-teal-500/50 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <CategoryIcon
                    icon={item.category.icon}
                    className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {item.category.titleFa}
                    </div>
                    <div dir="ltr" className="text-xs text-slate-500 text-end truncate">
                      {item.category.titleEn}
                    </div>
                  </div>
                </div>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap">
                  {toPersianDigits(item.visitCount)} بازدید
                </span>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Progress by Category */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          پیشرفت به تفکیک بخش فانتوم
        </h2>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] divide-y divide-slate-100 dark:divide-slate-800">
          {summary.categoryProgress.map((item) => (
            <Link
              key={item.category.id}
              to={`/modules/${item.category.slug}`}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0F2544] dark:text-teal-300 flex items-center justify-center shrink-0">
                  <CategoryIcon icon={item.category.icon} className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {item.category.titleFa}
                  </div>
                  <div dir="ltr" className="text-xs text-slate-500 text-end">
                    {item.category.titleEn}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 sm:w-72">
                <div
                  role="progressbar"
                  aria-valuenow={item.progressPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`پیشرفت بخش ${item.category.titleFa}`}
                  className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden"
                >
                  <div
                    className="h-full bg-teal-600 dark:bg-teal-400"
                    style={{ width: `${item.progressPercent}%` }}
                  />
                </div>
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300 tabular-nums whitespace-nowrap">
                  {item.totalTasks > 0
                    ? `${toPersianDigits(item.completedTasks)} از ${toPersianDigits(item.totalTasks)} (${toPersianDigits(item.progressPercent)}٪)`
                    : '۰ تمرین'}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Recently Completed Tasks */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
          تمرین‌های تکمیل‌شده اخیر
        </h2>
        {summary.recentlyCompletedTasks.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 text-sm text-slate-500 dark:text-slate-400">
            هنوز تمرین تکمیل‌شده‌ای ثبت نشده است.
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] divide-y divide-slate-100 dark:divide-slate-800">
            {summary.recentlyCompletedTasks.map((rec) => (
              <Link
                key={rec.task.id}
                to={`/tasks/${rec.task.slug}`}
                className="p-4 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/40"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {rec.task.titleFa}
                  </span>
                </div>
                {rec.completedAt && (
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {formatPersianDateTime(rec.completedAt)}
                  </span>
                )}
              </Link>
            ))}
          </div>
        )}
      </section>

      <ConfirmDialog
        open={confirmResetOpen}
        title="بازنشانی پیشرفت آموزشی"
        description="با تأیید این گزینه، تمام تمرین‌های تکمیل‌شده، چک‌لیست‌های تیک‌خورده و یادداشت‌های شخصی شما پاک می‌شوند. علاقه‌مندی‌ها و تنظیمات ظاهر حفظ خواهند شد."
        confirmLabel="بله، بازنشانی شود"
        onConfirm={() => {
          resetProgressOnly();
          setConfirmResetOpen(false);
        }}
        onCancel={() => setConfirmResetOpen(false)}
      />
    </div>
  );
};
