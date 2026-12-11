import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Bookmark } from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';
import { getTasksByCategoryId } from '@/src/data';
import type { Category } from '@/src/types/content';
import { getContentStatusLabel, toPersianDigits } from '@/src/utils/persian';
import { CategoryIcon } from '@/src/components/common/CategoryIcon';

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  const { isCategorySaved, toggleSavedCategory, state } = useAppState();
  const saved = isCategorySaved(category.id);

  const tasks = getTasksByCategoryId(category.id);
  const totalTasks = tasks.length;
  const completedCount = tasks.filter((t) =>
    state.completedTaskIds.includes(t.id)
  ).length;
  const progressPercent =
    totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

  return (
    <article className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 flex flex-col justify-between transition-colors hover:border-teal-500/50 dark:hover:border-teal-500/40">
      <div>
        <div className="flex items-start justify-between gap-3 mb-3.5">
          <Link
            to={`/modules/${category.slug}`}
            className="w-11 h-11 rounded-xl bg-[#0F2544]/5 dark:bg-teal-950/50 text-[#0F2544] dark:text-teal-300 flex items-center justify-center shrink-0 group-hover:bg-teal-50 dark:group-hover:bg-teal-900/50 group-hover:text-teal-700 dark:group-hover:text-teal-200 transition-colors"
            aria-label={category.titleFa}
          >
            <CategoryIcon icon={category.icon} className="w-5 h-5" />
          </Link>

          <button
            type="button"
            onClick={() => toggleSavedCategory(category.id, category.titleFa)}
            aria-label={saved ? `حذف ${category.titleFa} از علاقه‌مندی‌ها` : `ذخیره ${category.titleFa}`}
            aria-pressed={saved}
            className={`min-h-[44px] min-w-[44px] -mt-1.5 -me-1.5 rounded-xl flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
              saved
                ? 'text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60'
                : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          </button>
        </div>

        <Link to={`/modules/${category.slug}`} className="block focus:outline-none">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-teal-700 dark:group-hover:text-teal-300 transition-colors">
            {category.titleFa}
          </h3>
          <p
            dir="ltr"
            className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5 text-end"
          >
            {category.titleEn}
          </p>
          <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
            {category.descriptionFa}
          </p>
        </Link>
      </div>

      <div className="mt-4 pt-3.5 border-t border-slate-100 dark:border-slate-800/80">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span>{getContentStatusLabel(category.contentStatus)}</span>
            <span aria-hidden="true">·</span>
            <span>{toPersianDigits(totalTasks)} تمرین</span>
          </div>
          <span>
            {totalTasks > 0
              ? `${toPersianDigits(progressPercent)}٪ پیشرفت`
              : 'آماده ثبت تمرین'}
          </span>
        </div>

        {totalTasks > 0 && (
          <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-teal-600 dark:bg-teal-400 transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        )}

        <Link
          to={`/modules/${category.slug}`}
          className="mt-3 min-h-[40px] w-full flex items-center justify-between text-xs font-semibold text-[#0F2544] dark:text-teal-300 hover:text-teal-700 dark:hover:text-teal-200 transition-colors"
        >
          <span>ورود به صفحه بخش</span>
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
};
