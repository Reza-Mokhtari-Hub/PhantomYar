import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Clock,
  FlaskConical,
  History,
  Info,
  Play,
  ShieldAlert,
} from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';
import {
  defaultContentRepository,
  getAllCategories,
  getAllTasks,
  getTaskBySlug,
} from '@/src/data';
import {
  buildPhantomLabScenario,
  calculateRubricScorePercent,
  getRubricVerdictFa,
} from '@/src/services/phantomLabService';
import type { RubricCriterionLevel } from '@/src/types/content';
import { formatPersianDateTime, toPersianDigits } from '@/src/utils/persian';

export const PhantomLabPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { state, recordPhantomLabAttempt } = useAppState();

  const allCategories = getAllCategories();
  const allTasks = getAllTasks();

  const paramSlug = searchParams.get('task');
  const initialTask =
    (paramSlug ? getTaskBySlug(paramSlug) : undefined) ?? allTasks[0];

  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    initialTask?.categoryId ?? 'all'
  );
  const [selectedTaskId, setSelectedTaskId] = useState<string>(initialTask?.id ?? '');

  const [checkedStageIds, setCheckedStageIds] = useState<string[]>([]);
  const [recognizedErrorIds, setRecognizedErrorIds] = useState<string[]>([]);
  const [observationNotes, setObservationNotes] = useState<string>('');
  const [rubricRatings, setRubricRatings] = useState<Record<string, RubricCriterionLevel>>({});
  const [reflectionFa, setReflectionFa] = useState<string>('');
  const [startedAtIso, setStartedAtIso] = useState<string>(() => new Date().toISOString());

  useEffect(() => {
    if (paramSlug) {
      const found = getTaskBySlug(paramSlug);
      if (found) {
        setSelectedTaskId(found.id);
        setSelectedCategoryId(found.categoryId);
      }
    }
  }, [paramSlug]);

  const categoryTasks = useMemo(() => {
    if (selectedCategoryId === 'all') return allTasks;
    return allTasks.filter((t) => t.categoryId === selectedCategoryId);
  }, [allTasks, selectedCategoryId]);

  const activeTask = useMemo(
    () =>
      allTasks.find((t) => t.id === selectedTaskId) ??
      categoryTasks[0] ??
      allTasks[0],
    [allTasks, categoryTasks, selectedTaskId]
  );

  // Reset workspace cleanly when switching tasks
  useEffect(() => {
    setCheckedStageIds([]);
    setRecognizedErrorIds([]);
    setObservationNotes('');
    setRubricRatings({});
    setReflectionFa('');
    setStartedAtIso(new Date().toISOString());
  }, [activeTask?.id]);

  const scenario = useMemo(
    () => (activeTask ? buildPhantomLabScenario(activeTask) : null),
    [activeTask]
  );

  const liveScorePercent = useMemo(() => {
    if (!scenario) return 0;
    return calculateRubricScorePercent(scenario.rubricCriteria, rubricRatings);
  }, [scenario, rubricRatings]);

  const verdictFa = useMemo(() => getRubricVerdictFa(liveScorePercent), [liveScorePercent]);

  const taskAttempts = useMemo(() => {
    if (!activeTask) return [];
    return (state.phantomLabAttempts ?? []).filter((a) => a.taskId === activeTask.id);
  }, [state.phantomLabAttempts, activeTask]);

  if (!activeTask || !scenario) {
    return null;
  }

  const toggleStage = (stageId: string) => {
    setCheckedStageIds((prev) =>
      prev.includes(stageId) ? prev.filter((id) => id !== stageId) : [...prev, stageId]
    );
  };

  const toggleError = (errorId: string) => {
    setRecognizedErrorIds((prev) =>
      prev.includes(errorId) ? prev.filter((id) => id !== errorId) : [...prev, errorId]
    );
  };

  const setCriterionLevel = (criterionId: string, level: RubricCriterionLevel) => {
    setRubricRatings((prev) => ({ ...prev, [criterionId]: level }));
  };

  const handleSelectTask = (taskId: string) => {
    const t = allTasks.find((item) => item.id === taskId);
    if (!t) return;
    setSelectedTaskId(t.id);
    setSearchParams({ task: t.slug }, { replace: true });
  };

  const handleSaveAttempt = () => {
    const completedAt = new Date().toISOString();
    const durationSeconds = Math.max(
      15,
      Math.round((Date.now() - new Date(startedAtIso).getTime()) / 1000)
    );
    recordPhantomLabAttempt({
      taskId: activeTask.id,
      startedAt: startedAtIso,
      completedAt,
      checkedStageIds,
      recognizedErrorIds,
      observationNotes,
      rubricRatings,
      totalScorePercent: liveScorePercent,
      reflectionFa,
      durationSeconds,
    });
  };

  const sortedSteps = [...activeTask.steps].sort((a, b) => a.order - b.order);
  const ratedCount = Object.keys(rubricRatings).length;

  return (
    <div className="space-y-6">
      {/* Header & Task Selector */}
      <header className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-teal-700 dark:text-teal-400">
              <FlaskConical className="w-4 h-4" aria-hidden="true" />
              <span>محیط تمرین شبیه‌سازی‌شده و خودارزیابی ساختاریافته</span>
            </div>
            <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
              آزمایشگاه مجازی فانتوم
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
              مرور مرحله‌به‌مرحله پیش از کار روی مانکن، تشخیص فعال خطاهای رایج، ثبت مشاهدات عملی و امتیازدهی دقیق بر اساس روبریک ۴سطحی صلاحیت.
            </p>
          </div>

          <Link
            to={`/tasks/${activeTask.slug}`}
            className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#0F2544] dark:text-teal-300 hover:border-teal-500 inline-flex items-center gap-2 self-start shrink-0"
          >
            <span>مشاهده درسنامه کامل تمرین</span>
          </Link>
        </div>

        {/* Category & Task Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="space-y-1">
            <label
              htmlFor="lab-cat-select"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              بخش فانتوم:
            </label>
            <select
              id="lab-cat-select"
              value={selectedCategoryId}
              onChange={(e) => {
                const nextCat = e.target.value;
                setSelectedCategoryId(nextCat);
                const firstInCat =
                  nextCat === 'all'
                    ? allTasks[0]
                    : allTasks.find((t) => t.categoryId === nextCat);
                if (firstInCat) {
                  handleSelectTask(firstInCat.id);
                }
              }}
              className="w-full h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-sm text-slate-900 dark:text-slate-100"
            >
              <option value="all">همه ۱۴ بخش ({toPersianDigits(allTasks.length)} تمرین)</option>
              {allCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.titleFa}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="lab-task-select"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              تمرین انتخابی برای شبیه‌سازی:
            </label>
            <select
              id="lab-task-select"
              value={activeTask.id}
              onChange={(e) => handleSelectTask(e.target.value)}
              className="w-full h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-sm text-slate-900 dark:text-slate-100"
            >
              {categoryTasks.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.titleFa}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Epistemic / Safety Boundary Notice */}
        <div className="rounded-xl border border-teal-200/80 dark:border-teal-900/60 bg-teal-50/60 dark:bg-teal-950/25 px-4 py-3 flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
          <ShieldAlert className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <div className="font-bold text-slate-900 dark:text-slate-100">
              مرز علمی و آزمایشگاهی شبیه‌سازی:
            </div>
            <p>
              {activeTask.epistemicNoteFa ??
                'این شبیه‌سازی یک راهنمای تمرینی و خودارزیابی ساختاریافته است و تأیید نهایی کیفیت کار عملی بر عهده استاد راهنما در آزمایشگاه است.'}
            </p>
          </div>
        </div>
      </header>

      {/* Two-Zone Lab Simulation Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT / PRIMARY ZONE (7 cols): Sequential Stage Walkthrough & Error-Recognition Challenge */}
        <div className="lg:col-span-7 space-y-5">
          {/* Sequential Stages */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Play className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                <h2 className="text-base font-bold text-[#0F2544] dark:text-white">
                  ۱. گام‌به‌گام اجرای آزمایشگاهی
                </h2>
              </div>
              <span className="text-xs font-semibold text-teal-700 dark:text-teal-400 tabular-nums">
                {toPersianDigits(checkedStageIds.length)} از {toPersianDigits(sortedSteps.length)} مرحله آماده
              </span>
            </div>

            <div className="space-y-3">
              {sortedSteps.map((step) => {
                const checked = checkedStageIds.includes(step.id);
                const stepImg = step.imageIds[0]
                  ? defaultContentRepository.getImageById(step.imageIds[0])
                  : undefined;

                return (
                  <div
                    key={step.id}
                    className={`rounded-xl border p-4 space-y-2.5 transition-colors ${
                      checked
                        ? 'border-teal-300 dark:border-teal-800 bg-teal-50/40 dark:bg-teal-950/20'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleStage(step.id)}
                      aria-pressed={checked}
                      className="w-full flex items-start justify-between gap-3 text-start min-h-[44px]"
                    >
                      <div className="flex items-start gap-2.5">
                        {checked ? (
                          <CheckCircle2 className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                        ) : (
                          <Circle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                        )}
                        <div>
                          <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                            گام {toPersianDigits(step.order)}: {step.titleFa}
                          </div>
                          <div dir="ltr" className="text-[11px] text-slate-500 text-end">
                            {step.titleEn}
                          </div>
                        </div>
                      </div>
                    </button>

                    <div className="flex flex-col sm:flex-row gap-3 ps-7">
                      <div className="flex-1 space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        <p>{step.explanation}</p>
                        {step.qualityChecks.length > 0 && (
                          <div className="rounded-lg bg-slate-50 dark:bg-slate-900/50 p-2.5 space-y-1">
                            <div className="font-semibold text-slate-800 dark:text-slate-200">
                              کنترل کیفیت این مرحله:
                            </div>
                            <ul className="list-disc list-inside space-y-0.5">
                              {step.qualityChecks.map((qc, i) => (
                                <li key={i}>{qc}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      {stepImg && (
                        <div className="w-24 h-24 rounded-xl border border-slate-200 dark:border-slate-700 bg-white overflow-hidden shrink-0">
                          <img
                            src={stepImg.localPath}
                            alt={stepImg.altFa}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain p-1"
                            loading="lazy"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Error Recognition Drill */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <h2 className="text-base font-bold text-[#0F2544] dark:text-white">
                  ۲. تمرین تشخیص و پیشگیری خطاهای رایج
                </h2>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {toPersianDigits(recognizedErrorIds.length)} از{' '}
                {toPersianDigits(scenario.errorChallenges.length)} خطا مرور شده
              </span>
            </div>

            <div className="space-y-3">
              {scenario.errorChallenges.map((err) => {
                const recognized = recognizedErrorIds.includes(err.id);
                return (
                  <div
                    key={err.id}
                    className={`rounded-xl border p-4 space-y-2 transition-colors ${
                      recognized
                        ? 'border-amber-300 dark:border-amber-800 bg-amber-50/40 dark:bg-amber-950/20'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                          {err.mistakeTitle}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300">
                          {err.scenarioPromptFa}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleError(err.id)}
                        aria-pressed={recognized}
                        className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-colors ${
                          recognized
                            ? 'bg-teal-700 text-white'
                            : 'border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        {recognized ? 'ثبت کنترل شد' : 'بررسی علت و پیشگیری'}
                      </button>
                    </div>

                    {recognized && (
                      <div className="pt-2 border-t border-amber-200/70 dark:border-amber-900/50 text-xs space-y-1 text-slate-700 dark:text-slate-200">
                        <div>
                          <span className="font-semibold">چرا اهمیت دارد:</span> {err.causeHintFa}
                        </div>
                        <div className="text-teal-800 dark:text-teal-300">
                          <span className="font-semibold">راهکار پیشگیری:</span>{' '}
                          {err.preventionKeyFa}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Observation Notes */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-2.5">
            <label
              htmlFor="lab-observations"
              className="block text-sm font-bold text-slate-900 dark:text-slate-100"
            >
              ۳. ثبت مشاهدات حین تمرین روی مدل فانتوم
            </label>
            <textarea
              id="lab-observations"
              rows={3}
              value={observationNotes}
              onChange={(e) => setObservationNotes(e.target.value)}
              placeholder="مثال: در دیواره اکسیال نیاز به زاویه ۹۰ درجه با پروب بررسی شد؛ ضخامت آملوپلاستی در حدود ۲ میلی‌متر..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 p-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
            />
          </section>
        </div>

        {/* RIGHT / SECONDARY ZONE (5 cols): Live Weighted 4-Level Competency Rubric + Reflection + History */}
        <div className="lg:col-span-5 space-y-5">
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-teal-700 dark:text-teal-400" />
                <h2 className="text-base font-bold text-[#0F2544] dark:text-white">
                  ۴. روبریک ارزیابی صلاحیت (۴ سطحی)
                </h2>
              </div>
              <span className="text-lg font-bold tabular-nums text-teal-700 dark:text-teal-400">
                {toPersianDigits(liveScorePercent)}٪
              </span>
            </div>

            <div className="rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 p-3 text-xs space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-slate-500 dark:text-slate-400">جمع‌بندی لحظه‌ای:</span>
                <span className="tabular-nums text-slate-700 dark:text-slate-200">
                  {toPersianDigits(ratedCount)} از {toPersianDigits(scenario.rubricCriteria.length)} معیار امتیازدهی شده
                </span>
              </div>
              <div className="font-semibold text-[#0F2544] dark:text-teal-300">
                {verdictFa}
              </div>
            </div>

            <div className="space-y-4">
              {scenario.rubricCriteria.map((criterion) => {
                const chosen = rubricRatings[criterion.id];
                return (
                  <div
                    key={criterion.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 space-y-2.5"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                        {criterion.titleFa}
                      </div>
                      <span className="text-[11px] text-slate-500 tabular-nums shrink-0">
                        وزن: {toPersianDigits(Math.round(criterion.weight * 100))}٪
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-1.5">
                      {criterion.levels.map((lvl) => {
                        const active = chosen === lvl.level;
                        return (
                          <button
                            key={lvl.level}
                            type="button"
                            onClick={() => setCriterionLevel(criterion.id, lvl.level)}
                            aria-pressed={active}
                            className={`min-h-[42px] px-3 py-2 rounded-xl border text-start transition-colors space-y-0.5 ${
                              active
                                ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-teal-900 dark:text-teal-200'
                                : 'border-slate-200 dark:border-slate-700/80 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300'
                            }`}
                          >
                            <div className="flex items-center justify-between text-xs font-bold">
                              <span>{lvl.labelFa}</span>
                              <span className="tabular-nums">{toPersianDigits(lvl.points)} امتیاز</span>
                            </div>
                            <div className="text-[11px] opacity-85 leading-relaxed">
                              {lvl.descriptorFa}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              <label
                htmlFor="lab-reflection"
                className="block text-xs font-bold text-slate-800 dark:text-slate-200"
              >
                بازاندیشی دانشجو (چه نکته‌ای را در نوبت بعد بهبود می‌دهید؟):
              </label>
              <textarea
                id="lab-reflection"
                rows={2}
                value={reflectionFa}
                onChange={(e) => setReflectionFa(e.target.value)}
                placeholder="جمع‌بندی شخصی پس از ارزیابی..."
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 p-2.5 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600/30"
              />
            </div>

            <button
              type="button"
              onClick={handleSaveAttempt}
              className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#0F2544] dark:bg-teal-600 text-white text-sm font-semibold hover:bg-[#17345E] dark:hover:bg-teal-500 inline-flex items-center justify-center gap-2 transition-colors"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>ثبت نهایی گزارش شبیه‌سازی روی دستگاه</span>
            </button>

            <div className="flex items-start gap-2 text-[11px] text-slate-500 dark:text-slate-400">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>
                سوابق ثبت‌شده در محاسبه میزان پیشرفت ۱۰ صلاحیت پره‌کلینیک لحاظ می‌شوند.
              </span>
            </div>
          </section>

          {/* Past Simulation Attempts Comparison */}
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                <History className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                <span>سوابق ثبت‌شده این تمرین</span>
              </div>
              <span className="text-xs text-slate-500 tabular-nums">
                {toPersianDigits(taskAttempts.length)} نوبت
              </span>
            </div>

            {taskAttempts.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                هنوز هیچ نوبت شبیه‌سازی برای این تمرین ثبت نشده است. پس از تکمیل روبریک، اولین نوبت خود را ذخیره کنید.
              </p>
            ) : (
              <div className="space-y-2.5 max-h-64 overflow-y-auto">
                {taskAttempts.map((att) => (
                  <div
                    key={att.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-1 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2 tabular-nums">
                      <span className="font-bold text-teal-700 dark:text-teal-400">
                        نمره روبریک: {toPersianDigits(att.totalScorePercent)}٪
                      </span>
                      <span className="text-slate-500 inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatPersianDateTime(att.completedAt)}
                      </span>
                    </div>
                    <div className="text-slate-600 dark:text-slate-300 tabular-nums">
                      مراحل: {toPersianDigits(att.checkedStageIds.length)} · خطاهای بررسی‌شده:{' '}
                      {toPersianDigits(att.recognizedErrorIds.length)}
                    </div>
                    {att.reflectionFa && (
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 italic">
                        «{att.reflectionFa}»
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
