import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Clock, Search, SearchX, Sparkles, Trash2 } from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';
import { defaultContentRepository, getAllCategories } from '@/src/data';
import {
  executeInternalSearch,
  SEARCH_SUGGESTIONS,
  type SearchScope,
} from '@/src/services/searchService';
import type { DifficultyLevel } from '@/src/types/content';
import { toPersianDigits } from '@/src/utils/persian';
import { ConfirmDialog } from '@/src/components/common/ConfirmDialog';
import { EmptyState } from '@/src/components/common/EmptyState';
import { HighlightText } from '@/src/components/search/HighlightText';
import { SearchBar } from '@/src/components/search/SearchBar';

const SCOPE_OPTIONS: { value: SearchScope; label: string }[] = [
  { value: 'all', label: 'همه موارد' },
  { value: 'categories', label: 'فانتوم‌ها' },
  { value: 'tasks', label: 'تمرین‌ها' },
  { value: 'atlas', label: 'اطلس تعاملی' },
  { value: 'learning-paths', label: 'مسیرهای یادگیری' },
  { value: 'competencies', label: 'صلاحیت‌ها' },
  { value: 'instruments', label: 'ابزارها' },
  { value: 'materials', label: 'مواد مصرفی' },
  { value: 'glossary', label: 'واژه‌نامه' },
  { value: 'questions', label: 'بانک پرسش' },
  { value: 'steps', label: 'مراحل کار' },
  { value: 'mistakes', label: 'اشتباهات رایج' },
  { value: 'deliverables', label: 'تحویلی‌ها' },
  { value: 'references', label: 'منابع علمی' },
];

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(initialQuery);
  const [scope, setScope] = useState<SearchScope>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | DifficultyLevel>('all');
  const [confirmClearRecent, setConfirmClearRecent] = useState(false);
  const { state, recordSearchQuery, clearRecentHistory } = useAppState();

  const allCategories = getAllCategories();

  useEffect(() => {
    const paramQ = searchParams.get('q') ?? '';
    setQuery(paramQ);
  }, [searchParams]);

  const handleSearch = (nextQuery: string) => {
    setQuery(nextQuery);
    if (nextQuery.trim()) {
      setSearchParams({ q: nextQuery.trim() });
      recordSearchQuery(nextQuery.trim());
    } else {
      setSearchParams({});
    }
  };

  const results = useMemo(
    () =>
      executeInternalSearch(query, scope, defaultContentRepository, {
        categoryId: categoryFilter !== 'all' ? categoryFilter : undefined,
        difficulty: difficultyFilter !== 'all' ? difficultyFilter : undefined,
      }),
    [query, scope, categoryFilter, difficultyFilter]
  );

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
          جستجوی هوشمند دوزبانه
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          جستجو در میان بخش‌های فانتوم، تمرین‌ها، اطلس تعاملی، مسیرهای یادگیری، صلاحیت‌ها، ابزارها، مواد، واژه‌نامه، پرسش‌ها و منابع به زبان فارسی و انگلیسی (همراه با هم‌ارزهای بالینی و یکسان‌سازی خودکار ي/ی، ك/ک، اعراب و نیم‌فاصله).
        </p>
      </header>

      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center">
        <div className="flex-1 max-w-2xl">
          <SearchBar
            initialValue={query}
            onSearch={handleSearch}
            navigateOnSubmit={false}
            size="lg"
            autoFocus
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="فیلتر بر اساس بخش"
            className="h-12 px-3 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#101E33] text-xs sm:text-sm text-slate-900 dark:text-slate-100"
          >
            <option value="all">همه ۱۴ بخش</option>
            {allCategories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.titleFa}
              </option>
            ))}
          </select>

          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value as 'all' | DifficultyLevel)}
            aria-label="فیلتر بر اساس سطح دشواری"
            className="h-12 px-3 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#101E33] text-xs sm:text-sm text-slate-900 dark:text-slate-100"
          >
            <option value="all">همه سطوح دشواری</option>
            <option value="introductory">مقدماتی</option>
            <option value="intermediate">متوسط</option>
            <option value="advanced">پیشرفته</option>
          </select>
        </div>
      </div>

      {/* Scope Filter Controls */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {SCOPE_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => setScope(opt.value)}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              scope === opt.value
                ? 'bg-[#0F2544] dark:bg-teal-600 text-white'
                : 'bg-white dark:bg-[#101E33] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Initial State + Suggestions + Recent Searches */}
      {!query.trim() ? (
        <div className="space-y-6">
          <EmptyState
            icon={Search}
            title="عبارت موردنظر خود را وارد کنید"
            description="می‌توانید به فارسی، انگلیسی یا ترکیب هر دو جستجو کنید؛ برای مثال «تراش حفره»، «رابردم»، «SSC»، «Access Cavity» یا «Finish Line»."
          />

          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
              <Sparkles className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <span>پیشنهادهای جستجو</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {SEARCH_SUGGESTIONS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => handleSearch(term)}
                  className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-teal-500 hover:text-teal-800 dark:hover:text-teal-300 transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </section>

          {state.recentSearches.length > 0 && (
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                  <Clock className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                  <span>جستجوهای اخیر شما</span>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmClearRecent(true)}
                  className="text-xs text-slate-500 hover:text-red-600 inline-flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>پاک کردن</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {state.recentSearches.map((recent) => (
                  <button
                    key={recent}
                    type="button"
                    onClick={() => handleSearch(recent)}
                    className="min-h-[38px] px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-teal-500 transition-colors"
                  >
                    {recent}
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      ) : results.totalCount === 0 ? (
        <EmptyState
          icon={SearchX}
          title={`نتیجه‌ای برای «${query}» پیدا نشد`}
          description={`املای فارسی یا انگلیسی را بررسی کنید یا فیلتر بخش و سطح دشواری را بازنشانی نمایید تا در میان ${toPersianDigits(defaultContentRepository.getCategories().length)} بخش، ${toPersianDigits(defaultContentRepository.getTasks().length)} تمرین، ${toPersianDigits(defaultContentRepository.getAtlasItems().length)} نمای اطلس، ${toPersianDigits(defaultContentRepository.getInstruments().length)} ابزار و ${toPersianDigits(defaultContentRepository.getGlossaryTerms().length)} اصطلاح جستجو شود.`}
          actionLabel="پاک کردن جستجو"
          onAction={() => {
            handleSearch('');
            setCategoryFilter('all');
            setDifficultyFilter('all');
            setScope('all');
          }}
        />
      ) : (
        <section className="space-y-3" aria-live="polite">
          <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {toPersianDigits(results.totalCount)} نتیجه یافت شد برای «{results.query}»
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] divide-y divide-slate-100 dark:divide-slate-800">
            {results.items.map((item) => (
              <div
                key={item.id}
                className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
              >
                <Link to={item.path} className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs text-teal-700 dark:text-teal-400 flex-wrap">
                    <span className="font-semibold">{item.matchedFieldLabelFa}</span>
                    {item.categoryTitleFa && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>بخش: {item.categoryTitleFa}</span>
                      </>
                    )}
                    {item.subtitleEn && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span dir="ltr">
                          <HighlightText text={item.subtitleEn} query={results.query} />
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                    <HighlightText text={item.titleFa} query={results.query} />
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                    <HighlightText text={item.snippetFa} query={results.query} />
                  </p>
                  {item.matchReasonsFa.length > 0 && (
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 pt-0.5">
                      دلیل تطابق: {item.matchReasonsFa.join(' · ')}
                    </div>
                  )}
                </Link>
                <Link
                  to={item.path}
                  aria-label={`باز کردن ${item.titleFa}`}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-teal-700 shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      <ConfirmDialog
        open={confirmClearRecent}
        title="پاک کردن جستجوهای اخیر"
        description="آیا از پاک شدن فهرست جستجوها و بازدیدهای اخیر مطمئن هستید؟"
        confirmLabel="بله، پاک شود"
        onConfirm={() => {
          clearRecentHistory();
          setConfirmClearRecent(false);
        }}
        onCancel={() => setConfirmClearRecent(false)}
      />
    </div>
  );
};
