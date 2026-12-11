import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  Bookmark,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Clock,
  Compass,
  Eye,
  FlaskConical,
  Layers,
  PlayCircle,
  Route,
  ShieldAlert,
  Sparkles,
  Trash2,
  Wrench,
} from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';
import {
  getAllAtlasItems,
  getAllCategories,
  getAllGlossaryTerms,
  getAllInstruments,
  getAllLearningPaths,
  getAllMaterials,
  getAllQuestions,
  getAllTasks,
  getCategoryById,
  getTaskById,
} from '@/src/data';
import {
  buildAdaptiveRecommendations,
  buildDailyStudyPlan,
} from '@/src/services/adaptiveLearningService';
import {
  calculateCompetencyMastery,
  getOverallCompetencyProgress,
} from '@/src/services/competencyService';
import { calculateProgressSummary } from '@/src/services/progressService';
import { buildAllFlashcards, getDueCards } from '@/src/services/spacedRepetitionService';
import { formatPersianDateTime, toPersianDigits } from '@/src/utils/persian';
import { CategoryCard } from '@/src/components/categories/CategoryCard';
import { ConfirmDialog } from '@/src/components/common/ConfirmDialog';
import { EmptyState } from '@/src/components/common/EmptyState';
import { SearchBar } from '@/src/components/search/SearchBar';

export const DashboardPage: React.FC = () => {
  const { state, clearRecentHistory, toggleStudyPlanItem } = useAppState();
  const [confirmClearHistory, setConfirmClearHistory] = useState(false);

  const allCategories = getAllCategories();
  const allTasks = getAllTasks();
  const instrumentsCount = getAllInstruments().length;
  const materialsCount = getAllMaterials().length;
  const glossaryCount = getAllGlossaryTerms().length;
  const questionsCount = getAllQuestions().length;
  const atlasCount = getAllAtlasItems().length;
  const pathsCount = getAllLearningPaths().length;

  const answeredQuizEntries = Object.values(state.quizAnswers ?? {});
  const correctQuizCount = answeredQuizEntries.filter((q) => q.isCorrect).length;
  const quickCategories = allCategories.slice(0, 6);
  const summary = calculateProgressSummary(state);

  const recommendations = useMemo(() => buildAdaptiveRecommendations(state), [state]);
  const dailyPlan = useMemo(() => buildDailyStudyPlan(state), [state]);
  const competencyStatuses = useMemo(() => calculateCompetencyMastery(state), [state]);
  const overallCompetencyPercent = useMemo(
    () => getOverallCompetencyProgress(competencyStatuses),
    [competencyStatuses]
  );
  const dueFlashcardsCount = useMemo(() => {
    const allCards = buildAllFlashcards(state.customFlashcards ?? []);
    return getDueCards(allCards, state.flashcardProgress).length;
  }, [state.customFlashcards, state.flashcardProgress]);

  const completedTasks = state.completedTaskIds
    .map((id) => getTaskById(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const inProgressTasks = state.inProgressTaskIds
    .map((id) => getTaskById(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const savedCategories = state.savedCategoryIds
    .map((id) => getCategoryById(id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const savedTasks = state.savedTaskIds
    .map((id) => getTaskById(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const totalSavedCount =
    savedCategories.length +
    savedTasks.length +
    state.savedReferenceIds.length +
    (state.savedAtlasIds?.length ?? 0) +
    state.savedPages.length;

  const donePlanItemsCount = dailyPlan.items.filter((item) =>
    dailyPlan.completedIds.includes(item.id)
  ).length;

  return (
    <div className="space-y-8">
      {/* 1 & 2: Welcome Header + Main Search */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-6 sm:p-8">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
            راهنمای جامع آزمایشگاه پره‌کلینیک دندانپزشکی
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2544] dark:text-white leading-tight">
            به فانتوم‌یار خوش آمدی
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            همراه هوشمند تو در تمام مراحل آموزش فانتوم دندانپزشکی — دسترسی ساختاریافته به بخش‌های آموزشی، اطلس تعاملی، آزمایشگاه مجازی فانتوم، فلش‌کارت‌های تکرار با فاصله و آزمون‌های جامع.
          </p>
        </div>

        <div className="mt-6 max-w-2xl">
          <SearchBar size="lg" />
        </div>

        {/* Prominent Platform Entry Cards */}
        <div className="mt-6 pt-6 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <Link
            to="/modules"
            className="min-h-[56px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 px-4 py-3 flex items-center justify-between gap-3 hover:border-teal-500/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Compass className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  فهرست بخش‌های فانتوم
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {toPersianDigits(allCategories.length)} بخش · {toPersianDigits(allTasks.length)} تمرین عملی
                </div>
              </div>
            </div>
            <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
          </Link>

          <Link
            to="/learning-paths"
            className="min-h-[56px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 px-4 py-3 flex items-center justify-between gap-3 hover:border-teal-500/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Route className="w-5 h-5 text-[#0F2544] dark:text-teal-400 shrink-0" aria-hidden="true" />
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  مسیرها و صلاحیت‌های ده‌گانه
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {toPersianDigits(pathsCount)} مسیر ساختاریافته · تسلط {toPersianDigits(overallCompetencyPercent)}٪
                </div>
              </div>
            </div>
            <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
          </Link>

          <Link
            to="/atlas"
            className="min-h-[56px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 px-4 py-3 flex items-center justify-between gap-3 hover:border-teal-500/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Eye className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  اطلس تعاملی دندانپزشکی
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {toPersianDigits(atlasCount)} پلاک و نمای تخصصی
                </div>
              </div>
            </div>
            <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
          </Link>

          <Link
            to="/phantom-lab"
            className="min-h-[56px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 px-4 py-3 flex items-center justify-between gap-3 hover:border-teal-500/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <FlaskConical className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  آزمایشگاه مجازی فانتوم
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  روبریک ۴سطحی و خطایابی ({toPersianDigits((state.phantomLabAttempts ?? []).length)} نوبت)
                </div>
              </div>
            </div>
            <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
          </Link>

          <Link
            to="/flashcards"
            className="min-h-[56px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 px-4 py-3 flex items-center justify-between gap-3 hover:border-teal-500/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-[#0F2544] dark:text-teal-400 shrink-0" aria-hidden="true" />
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  فلش‌کارت‌های هوشمند SM-2
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {toPersianDigits(dueFlashcardsCount)} کارت آماده مرور امروز
                </div>
              </div>
            </div>
            <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
          </Link>

          <Link
            to="/exams"
            className="min-h-[56px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 px-4 py-3 flex items-center justify-between gap-3 hover:border-teal-500/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <ClipboardCheck className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" aria-hidden="true" />
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  شبیه‌ساز آزمون و کتابخانه
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  {toPersianDigits(questionsCount)} پرسش · {toPersianDigits(instrumentsCount)} ابزار · {toPersianDigits(materialsCount)} ماده
                </div>
              </div>
            </div>
            <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Adaptive Recommendations & Interactive Daily Study Planner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Adaptive Next Steps */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <div>
                <h2 className="text-base font-bold text-[#0F2544] dark:text-white">
                  پیشنهادهای هوشمند گام بعدی برای شما
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  چیده‌شده بر اساس پیشرفت تمرین‌ها، نقاط ضعف آزمون و فلش‌کارت‌های سررسیدشده
                </p>
              </div>
            </div>
            <Link
              to="/settings"
              className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap"
            >
              تنظیم سطح دشواری
            </Link>
          </div>

          <div className="space-y-2.5">
            {recommendations.slice(0, 4).map((rec) => (
              <Link
                key={rec.id}
                to={rec.targetPath}
                className="block rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 hover:border-teal-500/60 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#0F2544] dark:text-white">
                    {rec.titleFa}
                  </span>
                  <span className="text-[11px] font-semibold text-teal-700 dark:text-teal-400 tabular-nums shrink-0">
                    ~{toPersianDigits(rec.estimatedMinutes)} دقیقه
                  </span>
                </div>
                <div className="text-xs font-medium text-teal-800 dark:text-teal-300">
                  {rec.subtitleFa}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {rec.whyRecommendedFa}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Daily Study Plan */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <CalendarCheck className="w-5 h-5 text-teal-700 dark:text-teal-400" />
              <div>
                <h2 className="text-base font-bold text-[#0F2544] dark:text-white">
                  برنامه مطالعه امروز
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  هدف روزانه: {toPersianDigits(dailyPlan.goalMinutes)} دقیقه · انجام‌شده:{' '}
                  {toPersianDigits(donePlanItemsCount)} از {toPersianDigits(dailyPlan.items.length)}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            {dailyPlan.items.map((item) => {
              const checked = dailyPlan.completedIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  className={`rounded-xl border p-3 flex items-start justify-between gap-2.5 transition-colors ${
                    checked
                      ? 'border-teal-300 dark:border-teal-800 bg-teal-50/40 dark:bg-teal-950/20'
                      : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleStudyPlanItem(dailyPlan.dateKey, item.id)}
                    aria-pressed={checked}
                    aria-label={`تغییر وضعیت انجام ${item.titleFa}`}
                    className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-400"
                  >
                    {checked ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-400" />
                    )}
                  </button>
                  <Link to={item.targetPath} className="flex-1 min-w-0 space-y-0.5">
                    <div
                      className={`text-xs sm:text-sm font-semibold ${
                        checked
                          ? 'line-through text-slate-500 dark:text-slate-400'
                          : 'text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {item.titleFa}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      {item.kindLabelFa} · {toPersianDigits(item.estimatedMinutes)} دقیقه
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Competency Progress Strip */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-teal-700 dark:text-teal-400" />
            <h2 className="text-base font-bold text-[#0F2544] dark:text-white">
              نمای کلی ۱۰ صلاحیت محوری پره‌کلینیک ({toPersianDigits(overallCompetencyPercent)}٪)
            </h2>
          </div>
          <Link
            to="/learning-paths?tab=competencies"
            className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
          >
            مشاهده ماتریس کامل صلاحیت‌ها
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {competencyStatuses.slice(0, 5).map((st) => (
            <Link
              key={st.competency.id}
              to="/learning-paths?tab=competencies"
              className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-1.5 hover:border-teal-500/60 transition-colors"
            >
              <div className="flex items-center justify-between text-[11px] font-bold text-teal-700 dark:text-teal-400 tabular-nums">
                <span>{st.competency.code}</span>
                <span>{toPersianDigits(st.overallMasteryPercent)}٪</span>
              </div>
              <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 line-clamp-1">
                {st.competency.titleFa}
              </div>
              <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-teal-600 dark:bg-teal-400"
                  style={{ width: `${st.overallMasteryPercent}%` }}
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7: Learning Progress Summary */}
      <section aria-labelledby="progress-summary-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2
            id="progress-summary-heading"
            className="text-lg font-bold text-slate-900 dark:text-slate-100"
          >
            خلاصه پیشرفت آموزشی
          </h2>
          <Link
            to="/progress"
            className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap"
          >
            مشاهده جزئیات کامل
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-4 sm:p-5">
            <div className="text-xs text-slate-500 dark:text-slate-400">درصد پیشرفت کل</div>
            <div className="mt-1.5 text-2xl font-bold tabular-nums text-[#0F2544] dark:text-white">
              {toPersianDigits(summary.overallCompletionPercent)}٪
            </div>
            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {`از مجموع ${toPersianDigits(summary.totalTasks)} تمرین`}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-4 sm:p-5">
            <div className="text-xs text-slate-500 dark:text-slate-400">تمرین‌های تکمیل‌شده</div>
            <div className="mt-1.5 text-2xl font-bold tabular-nums text-teal-700 dark:text-teal-400">
              {toPersianDigits(summary.completedTasksCount)}
            </div>
            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {toPersianDigits(summary.completedChecklistItemsCount)} مورد چک‌لیست تیک‌خورده
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-4 sm:p-5">
            <div className="text-xs text-slate-500 dark:text-slate-400">خودارزیابی و آزمون</div>
            <div className="mt-1.5 text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
              {toPersianDigits(correctQuizCount)}
            </div>
            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              پاسخ صحیح از {toPersianDigits(questionsCount)} پرسش · {toPersianDigits(glossaryCount)} اصطلاح
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-4 sm:p-5">
            <div className="text-xs text-slate-500 dark:text-slate-400">ذخیره‌شده و یادداشت‌ها</div>
            <div className="mt-1.5 text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100">
              {toPersianDigits(totalSavedCount)}
            </div>
            <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {toPersianDigits(Object.keys(state.studentNotesByTask).length)} یادداشت شخصی
            </div>
          </div>
        </div>
      </section>

      {/* 3: Quick-Access Educational Categories */}
      <section aria-labelledby="quick-categories-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2
              id="quick-categories-heading"
              className="text-lg font-bold text-slate-900 dark:text-slate-100"
            >
              دسترسی سریع به بخش‌های فانتوم
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              نمایش ۶ بخش نخست از {toPersianDigits(allCategories.length)} بخش ساختاریافته آزمایشگاهی
            </p>
          </div>
          <Link
            to="/modules"
            className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#0F2544] dark:text-teal-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap transition-colors"
          >
            <span>مشاهده همه ({toPersianDigits(allCategories.length)})</span>
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {quickCategories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* 4, 8, 9: Continue Learning + In-Progress + Completed Exercises */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              ادامه یادگیری و تمرین‌های در حال انجام
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {toPersianDigits(inProgressTasks.length)} مورد
            </span>
          </div>

          {inProgressTasks.length === 0 ? (
            <EmptyState
              compact
              icon={PlayCircle}
              title="هنوز تمرینی در حال انجام نیست"
              description="با انتخاب هر تمرین عملی از ۱۴ بخش فانتوم و تیک‌زدن گام‌ها یا چک‌لیست‌ها، وضعیت مطالعه شما به‌صورت خودکار اینجا ثبت می‌شود."
              actionLabel="انتخاب تمرین از فهرست فانتوم‌ها"
              actionTo="/modules"
            />
          ) : (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] divide-y divide-slate-100 dark:divide-slate-800">
              {inProgressTasks.map((task) => (
                <Link
                  key={task.id}
                  to={`/tasks/${task.slug}`}
                  className="p-4 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {task.titleFa}
                    </div>
                    <div dir="ltr" className="text-xs text-slate-500 dark:text-slate-400 text-end">
                      {task.titleEn}
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-teal-700 dark:text-teal-400 inline-flex items-center gap-1 shrink-0">
                    <span>ادامه</span>
                    <ArrowLeft className="w-4 h-4" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              تمرین‌های عملی تکمیل‌شده
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {toPersianDigits(completedTasks.length)} مورد
            </span>
          </div>

          {completedTasks.length === 0 ? (
            <EmptyState
              compact
              icon={CheckCircle2}
              title="تمرین تکمیل‌شده‌ای ثبت نشده است"
              description="پس از گذراندن مراحل هر تمرین و ثبت تکمیل، کارهای انجام‌شده با تاریخچه پیشرفت در این بخش نمایش داده می‌شوند."
              actionLabel="مرور بخش‌های فانتوم"
              actionTo="/modules"
            />
          ) : (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] divide-y divide-slate-100 dark:divide-slate-800">
              {completedTasks.map((task) => (
                <Link
                  key={task.id}
                  to={`/tasks/${task.slug}`}
                  className="p-4 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                    <div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {task.titleFa}
                      </div>
                      <div dir="ltr" className="text-xs text-slate-500 dark:text-slate-400 text-end">
                        {task.titleEn}
                      </div>
                    </div>
                  </div>
                  <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5 & 6: Recently Viewed & Saved Favorites */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              موضوعات مشاهده‌شده اخیر
            </h2>
            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {toPersianDigits(state.recentHistory.length)} مورد
              </span>
              {state.recentHistory.length > 0 && (
                <button
                  type="button"
                  onClick={() => setConfirmClearHistory(true)}
                  className="text-xs font-medium text-slate-500 hover:text-red-600 dark:hover:text-red-400 inline-flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>پاک کردن تاریخچه</span>
                </button>
              )}
            </div>
          </div>

          {state.recentHistory.length === 0 ? (
            <EmptyState
              compact
              icon={Clock}
              title="تاریخچه بازدید خالی است"
              description="با باز کردن هر یک از بخش‌های ۱۴گانه فانتوم، اطلس یا صفحات تمرین، فهرست بازدیدهای اخیر برای دسترسی سریع‌تر اینجا قرار می‌گیرد."
            />
          ) : (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] divide-y divide-slate-100 dark:divide-slate-800">
              {state.recentHistory.slice(0, 5).map((item) => (
                <Link
                  key={`${item.type}-${item.id}`}
                  to={item.slugOrPath}
                  className="p-4 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {item.titleFa}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mt-0.5 flex-wrap">
                      <span>
                        {item.type === 'category'
                          ? 'بخش فانتوم'
                          : item.type === 'task'
                            ? 'تمرین عملی'
                            : item.type === 'atlas'
                              ? 'اطلس تعاملی'
                              : item.type === 'path'
                                ? 'مسیر یادگیری'
                                : 'صفحه آموزشی'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{formatPersianDateTime(item.visitedAt)}</span>
                    </div>
                  </div>
                  <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
              علاقه‌مندی‌ها و یادداشت‌های ذخیره‌شده
            </h2>
            <Link
              to="/saved"
              className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
            >
              مدیریت همه
            </Link>
          </div>

          {totalSavedCount === 0 ? (
            <EmptyState
              compact
              icon={Bookmark}
              title="موردی ذخیره نشده است"
              description="برای دسترسی سریع پیش از حضور در آزمایشگاه، بخش‌های موردنظر خود را با دکمه نشان‌کردن ذخیره کنید."
              actionLabel="انتخاب از فهرست فانتوم‌ها"
              actionTo="/modules"
            />
          ) : (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] divide-y divide-slate-100 dark:divide-slate-800">
              {savedCategories.slice(0, 4).map((cat) => (
                <Link
                  key={cat.id}
                  to={`/modules/${cat.slug}`}
                  className="p-4 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Layers className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {cat.titleFa}
                      </div>
                      <div dir="ltr" className="text-xs text-slate-500 dark:text-slate-400 text-end truncate">
                        {cat.titleEn}
                      </div>
                    </div>
                  </div>
                  <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" />
                </Link>
              ))}
              {savedTasks.slice(0, 2).map((task) => (
                <Link
                  key={task.id}
                  to={`/tasks/${task.slug}`}
                  className="p-4 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                      {task.titleFa}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      تمرین ذخیره‌شده
                    </div>
                  </div>
                  <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 11: Short Educational Safety Reminder */}
      <section
        aria-label="یادآوری ایمنی آموزشی"
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-teal-50/50 dark:bg-teal-950/25 p-5 flex items-start gap-3.5"
      >
        <ShieldAlert
          className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="space-y-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <div className="font-semibold text-slate-900 dark:text-slate-100">
            یادآوری ایمنی و چارچوب آموزشی
          </div>
          <p>
            فانتوم‌یار یک ابزار کمکی برای تمرین‌های شبیه‌سازی‌شده آزمایشگاه پره‌کلینیک است و جایگزین نظارت مستقیم استاد، پروتکل‌های دانشکده یا قضاوت بالینی روی بیمار واقعی نیست. پیش از کار با ابزارهای چرخشی، رعایت کامل تجهیزات حفاظت فردی (عینک، ماسک، دستکش) الزامی است.
          </p>
        </div>
      </section>

      <ConfirmDialog
        open={confirmClearHistory}
        title="پاک کردن تاریخچه بازدیدها"
        description="آیا از پاک کردن فهرست بازدیدهای اخیر و تاریخچه جستجوها مطمئن هستید؟"
        confirmLabel="بله، پاک شود"
        onConfirm={() => {
          clearRecentHistory();
          setConfirmClearHistory(false);
        }}
        onCancel={() => setConfirmClearHistory(false)}
      />
    </div>
  );
};
