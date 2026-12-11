import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Compass,
  FileCheck2,
  Image as ImageIcon,
  Lock,
  Play,
  Route,
  Sparkles,
} from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';
import {
  defaultContentRepository,
  getAllLearningPaths,
  getAtlasItemById,
  getCategoryById,
  getReferencesByIds,
  getTaskById,
} from '@/src/data';
import {
  calculateCompetencyMastery,
  getOverallCompetencyProgress,
} from '@/src/services/competencyService';
import type { BloomLevel, DifficultyMode } from '@/src/types/content';
import { toPersianDigits } from '@/src/utils/persian';
import { ReferenceList } from '@/src/components/educational/ReferenceList';

type PathsTab = 'paths' | 'competencies';

const DIFFICULTY_MODE_LABELS: Record<DifficultyMode | 'all', string> = {
  all: 'همه سطوح',
  beginner: 'مقدماتی (شروع پایه)',
  intermediate: 'متوسط پره‌کلینیک',
  advanced: 'پیشرفته',
  mastery: 'تسلط جامع',
};

const BLOOM_LABELS: Record<BloomLevel, string> = {
  remember: 'یادآوری',
  understand: 'درک مفهومی',
  'apply-simulation': 'کاربست در شبیه‌سازی',
  analyze: 'تحلیل خطا و ساختار',
  evaluate: 'ارزیابی و ممیزی',
  reflect: 'بازاندیشی حرفه‌ای',
};

export const LearningPathsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { state, toggleLearningPathStage } = useAppState();

  const initialTab: PathsTab =
    searchParams.get('tab') === 'competencies' ? 'competencies' : 'paths';
  const [activeTab, setActiveTab] = useState<PathsTab>(initialTab);
  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyMode | 'all'>('all');
  const [expandedCompetencyIds, setExpandedCompetencyIds] = useState<Record<string, boolean>>({});
  const [expandedPathRefs, setExpandedPathRefs] = useState<Record<string, boolean>>({});

  const switchTab = (tab: PathsTab) => {
    setActiveTab(tab);
    const next = new URLSearchParams(searchParams);
    next.set('tab', tab);
    setSearchParams(next, { replace: true });
  };

  const allPaths = getAllLearningPaths();
  const completedTaskSet = useMemo(() => new Set(state.completedTaskIds), [state.completedTaskIds]);

  const pathCompletionMap = useMemo(() => {
    const map = new Map<string, boolean>();
    for (const lp of allPaths) {
      const progress = state.learningPathProgress?.[lp.id];
      const allStagesDone =
        lp.stages.length > 0 &&
        lp.stages.every((st) => {
          const manuallyDone = progress?.completedStageIds.includes(st.id) ?? false;
          const allTasksDone =
            st.taskIds.length > 0 && st.taskIds.every((tid) => completedTaskSet.has(tid));
          return manuallyDone || allTasksDone;
        });
      map.set(lp.id, Boolean(progress?.completedAt) || allStagesDone);
    }
    return map;
  }, [allPaths, state.learningPathProgress, completedTaskSet]);

  const filteredPaths = useMemo(() => {
    if (difficultyFilter === 'all') return allPaths;
    return allPaths.filter((lp) => lp.difficultyMode === difficultyFilter);
  }, [allPaths, difficultyFilter]);

  const competencyStatuses = useMemo(() => calculateCompetencyMastery(state), [state]);
  const overallCompetencyPercent = useMemo(
    () => getOverallCompetencyProgress(competencyStatuses),
    [competencyStatuses]
  );

  const toggleCompExpand = (id: string) => {
    setExpandedCompetencyIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const togglePathRefs = (id: string) => {
    setExpandedPathRefs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums flex-wrap">
          <span>آموزش مبتنی بر صلاحیت و مسیر ساختاریافته</span>
          <span aria-hidden="true">·</span>
          <span>{toPersianDigits(allPaths.length)} مسیر یادگیری</span>
          <span aria-hidden="true">·</span>
          <span>{toPersianDigits(competencyStatuses.length)} صلاحیت کلیدی پره‌کلینیک</span>
          <span aria-hidden="true">·</span>
          <span className="text-teal-700 dark:text-teal-400 font-semibold">
            میانگین تسلط فعلی: {toPersianDigits(overallCompetencyPercent)}٪
          </span>
        </div>
        <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
          مسیرهای یادگیری ساختاریافته و ماتریس صلاحیت‌ها
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          پیشروی گام‌به‌گام در مهارت‌های آزمایشگاه فانتوم از اصول پایه ارگونومی و کنترل عفونت تا جراحی و پروتز؛ همراه با ردیابی شفاف ۱۰ صلاحیت محوری پره‌کلینیک و ارزیابی پایانی هر مسیر.
        </p>
      </header>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="نمای مسیرها و صلاحیت‌ها"
        className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-slate-200/70 dark:bg-slate-800/80 w-fit"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'paths'}
          onClick={() => switchTab('paths')}
          className={`min-h-[42px] px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors ${
            activeTab === 'paths'
              ? 'bg-white dark:bg-[#101E33] text-[#0F2544] dark:text-teal-300 shadow-xs'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Route className="w-4 h-4" aria-hidden="true" />
          <span>مسیرهای ساختاریافته ({toPersianDigits(allPaths.length)})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'competencies'}
          onClick={() => switchTab('competencies')}
          className={`min-h-[42px] px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors ${
            activeTab === 'competencies'
              ? 'bg-white dark:bg-[#101E33] text-[#0F2544] dark:text-teal-300 shadow-xs'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Award className="w-4 h-4" aria-hidden="true" />
          <span>صلاحیت‌های ده‌گانه ({toPersianDigits(competencyStatuses.length)})</span>
        </button>
      </div>

      {/* TAB 1: LEARNING PATHS */}
      {activeTab === 'paths' && (
        <section className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {(Object.keys(DIFFICULTY_MODE_LABELS) as (DifficultyMode | 'all')[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setDifficultyFilter(mode)}
                className={`min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                  difficultyFilter === mode
                    ? 'bg-[#0F2544] dark:bg-teal-600 text-white'
                    : 'bg-white dark:bg-[#101E33] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {DIFFICULTY_MODE_LABELS[mode]}
              </button>
            ))}
          </div>

          <div className="space-y-5">
            {filteredPaths.map((lp) => {
              const pathProg = state.learningPathProgress?.[lp.id];
              const unmetPrereqs = lp.prerequisitePathIds
                .map((pid) => defaultContentRepository.getLearningPathById(pid))
                .filter((p): p is NonNullable<typeof p> => Boolean(p && !pathCompletionMap.get(p.id)));

              const doneStagesCount = lp.stages.filter((st) => {
                const manual = pathProg?.completedStageIds.includes(st.id) ?? false;
                const taskAuto =
                  st.taskIds.length > 0 && st.taskIds.every((tid) => completedTaskSet.has(tid));
                return manual || taskAuto;
              }).length;
              const progressPct =
                lp.stages.length > 0 ? Math.round((doneStagesCount / lp.stages.length) * 100) : 0;

              const pathComps = lp.competencyIds
                .map((cid) => defaultContentRepository.getCompetencyById(cid))
                .filter((c): c is NonNullable<typeof c> => Boolean(c));
              const pathRefs = getReferencesByIds(lp.referenceIds);

              return (
                <article
                  key={lp.id}
                  id={lp.slug}
                  className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 sm:p-6 space-y-5"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                    <div className="space-y-2 max-w-3xl">
                      <div className="flex items-center gap-2 text-xs text-teal-700 dark:text-teal-400 flex-wrap tabular-nums">
                        <span>{DIFFICULTY_MODE_LABELS[lp.difficultyMode]}</span>
                        <span aria-hidden="true">·</span>
                        <span>حدود {toPersianDigits(lp.estimatedHours)} ساعت مطالعه</span>
                        <span aria-hidden="true">·</span>
                        <span>{toPersianDigits(lp.stages.length)} مرحله</span>
                        {pathComps.length > 0 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>صلاحیت‌ها: {pathComps.map((c) => c.code).join('، ')}</span>
                          </>
                        )}
                      </div>
                      <h2 className="text-lg sm:text-xl font-bold text-[#0F2544] dark:text-white">
                        {lp.titleFa}
                      </h2>
                      <p dir="ltr" className="text-xs text-slate-500 dark:text-slate-400 text-end">
                        {lp.titleEn}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {lp.descriptionFa}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          مخاطب هدف:
                        </span>{' '}
                        {lp.targetAudienceFa}
                      </p>
                    </div>

                    <div className="shrink-0 flex flex-col items-start lg:items-end gap-2.5 min-w-[200px]">
                      <div className="w-full lg:w-52 space-y-1">
                        <div className="flex items-center justify-between text-xs tabular-nums">
                          <span className="text-slate-500 dark:text-slate-400">پیشرفت مسیر</span>
                          <span className="font-bold text-teal-700 dark:text-teal-400">
                            {toPersianDigits(doneStagesCount)} از {toPersianDigits(lp.stages.length)} ({toPersianDigits(progressPct)}٪)
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <div
                            className="h-full bg-teal-600 dark:bg-teal-400 transition-all"
                            style={{ width: `${progressPct}%` }}
                          />
                        </div>
                      </div>

                      {pathProg?.finalScorePercent !== undefined && (
                        <div className="text-xs font-semibold text-[#0F2544] dark:text-teal-300 tabular-nums">
                          نمره ارزیابی پایانی: {toPersianDigits(pathProg.finalScorePercent)}٪
                        </div>
                      )}

                      <Link
                        to={`/exams?mode=path-final&path=${encodeURIComponent(lp.id)}`}
                        className="min-h-[42px] px-4 py-2 rounded-xl bg-[#0F2544] dark:bg-teal-600 text-white text-xs font-semibold hover:bg-[#17345E] dark:hover:bg-teal-500 inline-flex items-center gap-2 transition-colors"
                      >
                        <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                        <span>آزمون پایانی مسیر</span>
                      </Link>
                    </div>
                  </div>

                  {/* Informational Prerequisite Notice */}
                  {unmetPrereqs.length > 0 && (
                    <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/25 px-4 py-3 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
                      <Lock className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="space-y-1">
                        <div className="font-semibold">
                          توصیه پیش‌نیاز آموزشی (دسترسی برای مطالعه آزاد است):
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span>پیش از اجرای عملی این مسیر، تکمیل مسیرهای زیر توصیه می‌شود:</span>
                          {unmetPrereqs.map((pre) => (
                            <a
                              key={pre.id}
                              href={`#${pre.slug}`}
                              className="font-semibold underline hover:text-amber-700 dark:hover:text-amber-100"
                            >
                              {pre.titleFa}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Stages */}
                  <div className="space-y-3">
                    {lp.stages
                      .slice()
                      .sort((a, b) => a.order - b.order)
                      .map((stage) => {
                        const manualChecked = pathProg?.completedStageIds.includes(stage.id) ?? false;
                        const autoChecked =
                          stage.taskIds.length > 0 &&
                          stage.taskIds.every((tid) => completedTaskSet.has(tid));
                        const isDone = manualChecked || autoChecked;
                        const stageTasks = stage.taskIds
                          .map((tid) => getTaskById(tid))
                          .filter((t): t is NonNullable<typeof t> => Boolean(t));
                        const stageAtlas = (stage.atlasItemIds ?? [])
                          .map((aid) => getAtlasItemById(aid))
                          .filter((a): a is NonNullable<typeof a> => Boolean(a));

                        return (
                          <div
                            key={stage.id}
                            className={`rounded-xl border p-4 space-y-3 transition-colors ${
                              isDone
                                ? 'border-teal-300 dark:border-teal-800 bg-teal-50/40 dark:bg-teal-950/20'
                                : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <button
                                type="button"
                                onClick={() => toggleLearningPathStage(lp.id, stage.id)}
                                className="flex items-start gap-3 text-start flex-1 min-h-[44px]"
                                aria-pressed={isDone}
                              >
                                {isDone ? (
                                  <CheckCircle2
                                    className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <Circle
                                    className="w-5 h-5 text-slate-400 shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                )}
                                <div className="space-y-1">
                                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                                    گام {toPersianDigits(stage.order)}: {stage.titleFa}
                                  </div>
                                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                                    {stage.descriptionFa}
                                  </p>
                                </div>
                              </button>
                            </div>

                            {(stageTasks.length > 0 || stageAtlas.length > 0) && (
                              <div className="flex flex-wrap items-center gap-2 pt-1">
                                {stageTasks.map((t) => {
                                  const taskDone = completedTaskSet.has(t.id);
                                  return (
                                    <Link
                                      key={t.id}
                                      to={`/tasks/${t.slug}`}
                                      className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                                        taskDone
                                          ? 'border-teal-500/50 bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-300'
                                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#101E33] text-[#0F2544] dark:text-slate-200 hover:border-teal-500'
                                      }`}
                                    >
                                      <Play className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                      <span>{t.titleFa}</span>
                                    </Link>
                                  );
                                })}

                                {stageAtlas.map((atl) => (
                                  <Link
                                    key={atl.id}
                                    to={`/atlas?item=${encodeURIComponent(atl.slug)}`}
                                    className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#101E33] text-xs font-medium text-teal-800 dark:text-teal-300 hover:border-teal-500 inline-flex items-center gap-1.5"
                                  >
                                    <ImageIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                    <span>اطلس: {atl.titleFa}</span>
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                  </div>

                  {/* Path References Toggle */}
                  {pathRefs.length > 0 && (
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => togglePathRefs(lp.id)}
                        className="text-xs font-semibold text-teal-700 dark:text-teal-400 inline-flex items-center gap-1.5 hover:underline"
                      >
                        <span>
                          منابع علمی پشتیبان مسیر ({toPersianDigits(pathRefs.length)} منبع)
                        </span>
                        {expandedPathRefs[lp.id] ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                      {expandedPathRefs[lp.id] && (
                        <div className="mt-3">
                          <ReferenceList references={pathRefs} />
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* TAB 2: COMPETENCIES MATRIX */}
      {activeTab === 'competencies' && (
        <section className="space-y-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
              <div>
                <h2 className="text-base font-bold text-[#0F2544] dark:text-white">
                  شاخص کل تسلط بر ۱۰ صلاحیت محوری فانتوم‌یار
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  محاسبه‌شده به‌صورت شفاف از تمرین‌های تکمیل‌شده (۵۵٪)، دقت آزمون دانش (۲۵٪) و شبیه‌سازی روبریک آزمایشگاه فانتوم (۲۰٪)
                </p>
              </div>
            </div>
            <div className="text-2xl font-bold tabular-nums text-teal-700 dark:text-teal-400">
              {toPersianDigits(overallCompetencyPercent)}٪
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {competencyStatuses.map((status) => {
              const { competency } = status;
              const isExpanded = Boolean(expandedCompetencyIds[competency.id]);
              const relatedCats = competency.relatedCategoryIds
                .map((cid) => getCategoryById(cid))
                .filter((c): c is NonNullable<typeof c> => Boolean(c));
              const reqTasks = competency.requiredTaskIds
                .map((tid) => getTaskById(tid))
                .filter((t): t is NonNullable<typeof t> => Boolean(t));

              return (
                <article
                  key={competency.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-4"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2 text-xs text-teal-700 dark:text-teal-400 flex-wrap">
                        <span className="font-bold">{competency.code}</span>
                        <span aria-hidden="true">·</span>
                        <span>{competency.domainFa}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold">{status.statusLabelFa}</span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-[#0F2544] dark:text-white">
                        {competency.titleFa}
                      </h3>
                      <p dir="ltr" className="text-xs text-slate-500 dark:text-slate-400 text-end">
                        {competency.titleEn}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {competency.descriptionFa}
                      </p>
                    </div>

                    <div className="shrink-0 w-full md:w-64 space-y-2">
                      <div className="flex items-center justify-between text-xs tabular-nums">
                        <span className="text-slate-500 dark:text-slate-400">درجه تسلط صلاحیت</span>
                        <span className="text-base font-bold text-teal-700 dark:text-teal-400">
                          {toPersianDigits(status.overallMasteryPercent)}٪
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-teal-600 dark:bg-teal-400 transition-all"
                          style={{ width: `${status.overallMasteryPercent}%` }}
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums pt-1">
                        <div>
                          تمرین: {toPersianDigits(status.completedTasksCount)}/
                          {toPersianDigits(status.requiredTasksCount)}
                        </div>
                        <div>
                          آزمون: {toPersianDigits(status.correctQuestionsCount)}/
                          {toPersianDigits(status.requiredQuestionsCount)}
                        </div>
                        <div>
                          لابراتوار:{' '}
                          {status.averageLabScorePercent !== null
                            ? `${toPersianDigits(status.averageLabScorePercent)}٪`
                            : 'ثبت‌نشده'}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        to={`/exams?mode=competency&competency=${encodeURIComponent(competency.id)}`}
                        className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#0F2544] dark:bg-teal-600 text-white text-xs font-semibold hover:bg-[#17345E] dark:hover:bg-teal-500 inline-flex items-center gap-1.5"
                      >
                        <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>آزمون اختصاصی این صلاحیت</span>
                      </Link>
                      {relatedCats.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/modules/${cat.slug}`}
                          className="min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 hover:border-teal-500 inline-flex items-center gap-1"
                        >
                          <span>{cat.titleFa}</span>
                          <ArrowLeft className="w-3 h-3" />
                        </Link>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleCompExpand(competency.id)}
                      className="min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold text-teal-700 dark:text-teal-400 hover:bg-teal-50 dark:hover:bg-teal-950/40 inline-flex items-center gap-1.5"
                    >
                      <span>
                        {isExpanded ? 'بستن پیامدها و جزئیات' : 'مشاهده پیامدهای یادگیری و تمرین‌ها'}
                      </span>
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="space-y-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                      <div className="rounded-xl bg-slate-50 dark:bg-slate-900/40 p-3.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          هم‌ترازی با چارچوب بین‌المللی:
                        </span>{' '}
                        {competency.frameworkAlignmentNoteFa}
                      </div>

                      <div className="space-y-2.5">
                        <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                          پیامدهای قابل سنجش یادگیری ({toPersianDigits(competency.outcomes.length)} مورد):
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {competency.outcomes.map((out) => (
                            <div
                              key={out.id}
                              className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 space-y-1.5"
                            >
                              <div className="flex items-center justify-between gap-2 text-xs">
                                <span className="font-bold text-[#0F2544] dark:text-white">
                                  {out.titleFa}
                                </span>
                                <span className="text-teal-700 dark:text-teal-400 font-medium">
                                  سطح بلوم: {BLOOM_LABELS[out.bloomLevel]}
                                </span>
                              </div>
                              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                                {out.descriptionFa}
                              </p>
                              {out.evidenceIndicatorsFa.length > 0 && (
                                <ul className="text-[11px] text-slate-500 dark:text-slate-400 list-disc list-inside space-y-0.5">
                                  {out.evidenceIndicatorsFa.map((ind, i) => (
                                    <li key={i}>{ind}</li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>

                      {reqTasks.length > 0 && (
                        <div className="space-y-2">
                          <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                            تمرین‌های عملی سازنده این صلاحیت:
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {reqTasks.map((t) => (
                              <Link
                                key={t.id}
                                to={`/tasks/${t.slug}`}
                                className={`min-h-[38px] px-3 py-1.5 rounded-lg border text-xs font-medium inline-flex items-center gap-1.5 ${
                                  completedTaskSet.has(t.id)
                                    ? 'border-teal-500/50 bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300'
                                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-teal-500'
                                }`}
                              >
                                {completedTaskSet.has(t.id) && (
                                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                )}
                                <span>{t.titleFa}</span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
