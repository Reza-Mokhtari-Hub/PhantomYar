import React, { useMemo, useState } from 'react';
import { Info, Search } from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';
import { getAllCategories, getAllTasks } from '@/src/data';
import { matchesPersianQuery, toPersianDigits } from '@/src/utils/persian';
import { CategoryCard } from '@/src/components/categories/CategoryCard';
import { EmptyState } from '@/src/components/common/EmptyState';

type FilterTab = 'all' | 'saved' | 'ready';

export const ModulesPage: React.FC = () => {
  const { state } = useAppState();
  const [filterTab, setFilterTab] = useState<FilterTab>('all');
  const [localQuery, setLocalQuery] = useState('');

  const allCategories = getAllCategories();
  const allTasks = getAllTasks();

  const filteredCategories = useMemo(() => {
    return allCategories.filter((cat) => {
      if (filterTab === 'saved' && !state.savedCategoryIds.includes(cat.id)) {
        return false;
      }
      if (filterTab === 'ready' && cat.taskIds.length === 0) {
        return false;
      }
      if (localQuery.trim()) {
        return (
          matchesPersianQuery(cat.titleFa, localQuery) ||
          matchesPersianQuery(cat.titleEn, localQuery) ||
          matchesPersianQuery(cat.descriptionFa, localQuery) ||
          (cat.keywords ?? []).some((kw) => matchesPersianQuery(kw, localQuery))
        );
      }
      return true;
    });
  }, [allCategories, filterTab, localQuery, state.savedCategoryIds]);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          <span>ساختار آموزشی پره‌کلینیک</span>
          <span aria-hidden="true">·</span>
          <span>{toPersianDigits(allCategories.length)} بخش</span>
          <span aria-hidden="true">·</span>
          <span>{toPersianDigits(allTasks.length)} تمرین عملی</span>
        </div>
        <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
          فهرست فانتوم‌ها و بخش‌های آموزشی
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          دسته‌بندی جامع مهارت‌ها و بخش‌های آزمایشگاه فانتوم دندانپزشکی. هر بخش دارای صفحه اختصاصی شامل تمرین‌های گام‌به‌گام، ابزارها، مواد مصرفی، گالری تصاویر محلی، منابع علمی معتبر و چک‌لیست تعاملی است.
        </p>
      </header>

      {/* Academic Scope Clarification */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          تقسیم‌بندی دروس فانتوم در برخی دانشکده‌های دندانپزشکی ممکن است اندکی متفاوت باشد. سرفصل و معیار نمره‌دهی نهایی همواره تابع برنامه مصوب دانشکده و نظر اساتید مربوطه است.
        </p>
      </div>

      {/* Filter & Instant Local Search Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 self-start"
          role="tablist"
          aria-label="فیلتر بخش‌های فانتوم"
        >
          <button
            type="button"
            role="tab"
            aria-selected={filterTab === 'all'}
            onClick={() => setFilterTab('all')}
            className={`min-h-[38px] px-3.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              filterTab === 'all'
                ? 'bg-white dark:bg-[#101E33] text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            همه بخش‌ها ({toPersianDigits(allCategories.length)})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filterTab === 'ready'}
            onClick={() => setFilterTab('ready')}
            className={`min-h-[38px] px-3.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              filterTab === 'ready'
                ? 'bg-white dark:bg-[#101E33] text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            دارای تمرین فعال ({toPersianDigits(allCategories.filter((c) => c.taskIds.length > 0).length)})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filterTab === 'saved'}
            onClick={() => setFilterTab('saved')}
            className={`min-h-[38px] px-3.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
              filterTab === 'saved'
                ? 'bg-white dark:bg-[#101E33] text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            ذخیره‌شده ({toPersianDigits(state.savedCategoryIds.length)})
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder="فیلتر سریع نام فارسی یا انگلیسی..."
            aria-label="فیلتر سریع بخش‌های فانتوم"
            className="w-full h-11 ps-9 pe-3 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#101E33] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
          />
        </div>
      </div>

      {/* Category Grid */}
      {filteredCategories.length === 0 ? (
        <EmptyState
          icon={Search}
          title="بخشی با این فیلتر یافت نشد"
          description="عبارت جستجو را تغییر دهید یا فیلتر انتخاب‌شده را به «همه بخش‌ها» برگردانید."
          actionLabel="نمایش همه بخش‌ها"
          onAction={() => {
            setFilterTab('all');
            setLocalQuery('');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredCategories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      )}
    </div>
  );
};
