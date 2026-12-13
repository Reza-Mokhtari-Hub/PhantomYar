import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  Clock,
  Flag,
  HelpCircle,
  History,
  Play,
  RotateCcw,
  X,
  XCircle,
  ZoomIn,
} from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';
import {
  defaultContentRepository,
  getAllCategories,
  getAllCompetencies,
  getAllLearningPaths,
  getReferencesByIds,
  getTaskById,
} from '@/src/data';
import {
  buildExamSession,
  evaluateExamSession,
  type ExamMode,
  type PreparedExamQuestion,
} from '@/src/services/examService';
import type { DifficultyLevel } from '@/src/types/content';
import { formatPersianDateTime, toPersianDigits } from '@/src/utils/persian';

type ExamPhase = 'setup' | 'active' | 'results';

export const ExamsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const {
    state,
    recordExamAttempt,
    recordQuizAnswer,
    recordLearningPathAssessment,
  } = useAppState();

  const allCategories = getAllCategories();
  const allCompetencies = getAllCompetencies();
  const allPaths = getAllLearningPaths();

  const paramCat = searchParams.get('category') ?? '';
  const paramComp = searchParams.get('competency') ?? '';
  const paramPath = searchParams.get('path') ?? '';
  const paramMode = searchParams.get('mode') as ExamMode | null;

  const initialMode: ExamMode = paramMode
    ? paramMode
    : paramPath
      ? 'path-final'
      : paramComp
        ? 'competency'
        : paramCat
          ? 'category'
          : 'mixed';

  const [mode, setMode] = useState<ExamMode>(initialMode);
  const [categoryId, setCategoryId] = useState<string>(
    paramCat || allCategories[0]?.id || ''
  );
  const [competencyId, setCompetencyId] = useState<string>(
    paramComp || allCompetencies[0]?.id || ''
  );
  const [learningPathId, setLearningPathId] = useState<string>(
    paramPath || allPaths[0]?.id || ''
  );
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('intermediate');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [timed, setTimed] = useState<boolean>(true);
  const [timeLimitMinutes, setTimeLimitMinutes] = useState<number>(10);
  const [immediateFeedback, setImmediateFeedback] = useState<boolean>(false);

  const [phase, setPhase] = useState<ExamPhase>('setup');
  const [examTitleFa, setExamTitleFa] = useState<string>('');
  const [preparedQuestions, setPreparedQuestions] = useState<PreparedExamQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedByQId, setSelectedByQId] = useState<Record<string, string>>({});
  const [flaggedIds, setFlaggedIds] = useState<Record<string, boolean>>({});
  const [startedAtMs, setStartedAtMs] = useState<number>(Date.now());
  const [remainingSeconds, setRemainingSeconds] = useState<number>(600);
  const [zoomImgSrc, setZoomImgSrc] = useState<{ src: string; alt: string } | null>(null);

  const [lastResult, setLastResult] = useState<ReturnType<typeof evaluateExamSession> | null>(null);

  const finalizeExam = (questionsList: PreparedExamQuestion[], answersMap: Record<string, string>) => {
    const evalRes = evaluateExamSession(questionsList, answersMap);
    const durationSeconds = Math.max(
      1,
      Math.round((Date.now() - startedAtMs) / 1000)
    );

    recordExamAttempt({
      titleFa: examTitleFa,
      mode,
      categoryId: mode === 'category' ? categoryId : undefined,
      competencyId: mode === 'competency' ? competencyId : undefined,
      timed,
      totalQuestions: questionsList.length,
      correctCount: evalRes.correctCount,
      scorePercent: evalRes.scorePercent,
      durationSeconds,
      answers: evalRes.answers,
      completedAt: new Date().toISOString(),
    });

    for (const ans of evalRes.answers) {
      if (ans.selectedAnswer.trim()) {
        recordQuizAnswer(ans.questionId, ans.selectedAnswer, ans.isCorrect);
      }
    }

    if (mode === 'path-final' && learningPathId) {
      recordLearningPathAssessment(
        learningPathId,
        evalRes.scorePercent,
        evalRes.scorePercent >= 70
      );
    }

    setLastResult(evalRes);
    setPhase('results');
  };

  // Countdown timer when timed
  useEffect(() => {
    if (phase !== 'active' || !timed) return;
    if (remainingSeconds <= 0) {
      finalizeExam(preparedQuestions, selectedByQId);
      return;
    }
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, timed, remainingSeconds]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleStartExam = () => {
    const session = buildExamSession({
      mode,
      categoryId,
      competencyId,
      difficulty,
      learningPathId,
      questionCount,
      timed,
      timeLimitMinutes,
      immediateFeedback,
    });
    setExamTitleFa(session.titleFa);
    setPreparedQuestions(session.questions);
    setCurrentIndex(0);
    setSelectedByQId({});
    setFlaggedIds({});
    setStartedAtMs(Date.now());
    setRemainingSeconds(Math.max(1, timeLimitMinutes) * 60);
    setLastResult(null);
    setPhase('active');
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${toPersianDigits(String(m).padStart(2, '0'))}:${toPersianDigits(String(s).padStart(2, '0'))}`;
  };

  const currentQuestion = preparedQuestions[currentIndex];
  const currentQImage = currentQuestion?.source.relatedImageId
    ? defaultContentRepository.getImageById(currentQuestion.source.relatedImageId)
    : undefined;

  return (
    <div className="space-y-6">
      <header className="space-y-1.5">
        <div className="flex items-center gap-2 text-xs text-teal-700 dark:text-teal-400">
          <HelpCircle className="w-4 h-4" />
          <span>آزمون‌ساز جامع و کارنامه تحلیلی محلی</span>
        </div>
        <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
          شبیه‌ساز آزمون پره‌کلینیک
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          طراحی آزمون اختصاصی بر اساس بخش، صلاحیت، سطح دشواری یا ارزیابی پایانی مسیرهای یادگیری با ترتیب تصادفی گزینه‌ها، زمان‌سنج اختیاری و تحلیل دقیق عملکرد.
        </p>
      </header>

      {/* PHASE 1: SETUP */}
      {phase === 'setup' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 sm:p-6 space-y-5">
            <h2 className="text-base font-bold text-[#0F2544] dark:text-white">
              تنظیمات آزمون جدید
            </h2>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                الگوی انتخاب سوالات:
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {(
                  [
                    { id: 'mixed', label: 'ترکیبی جامع' },
                    { id: 'category', label: 'بر اساس بخش فانتوم' },
                    { id: 'competency', label: 'بر اساس صلاحیت' },
                    { id: 'difficulty', label: 'بر اساس سطح دشواری' },
                    { id: 'path-final', label: 'آزمون پایانی مسیر' },
                  ] as { id: ExamMode; label: string }[]
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMode(item.id)}
                    className={`min-h-[42px] px-3 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                      mode === item.id
                        ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {mode === 'category' && (
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  انتخاب بخش فانتوم:
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-sm"
                >
                  {allCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.titleFa}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {mode === 'competency' && (
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  انتخاب صلاحیت پره‌کلینیک:
                </label>
                <select
                  value={competencyId}
                  onChange={(e) => setCompetencyId(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-sm"
                >
                  {allCompetencies.map((comp) => (
                    <option key={comp.id} value={comp.id}>
                      {comp.code} · {comp.titleFa}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {mode === 'difficulty' && (
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  سطح دشواری:
                </label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
                  className="w-full h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-sm"
                >
                  <option value="introductory">مقدماتی</option>
                  <option value="intermediate">متوسط</option>
                  <option value="advanced">پیشرفته</option>
                </select>
              </div>
            )}

            {mode === 'path-final' && (
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  مسیر یادگیری:
                </label>
                <select
                  value={learningPathId}
                  onChange={(e) => setLearningPathId(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-sm"
                >
                  {allPaths.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.titleFa}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  تعداد پرسش‌ها:
                </label>
                <select
                  value={questionCount}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                  className="w-full h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-sm tabular-nums"
                >
                  {[5, 10, 15, 20, 30].map((n) => (
                    <option key={n} value={n}>
                      {toPersianDigits(n)} پرسش
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  زمان آزمون:
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTimed((t) => !t)}
                    aria-pressed={timed}
                    className={`min-h-[44px] px-3 rounded-xl border text-xs font-semibold ${
                      timed
                        ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600'
                    }`}
                  >
                    {timed ? 'زمان‌دار' : 'بدون محدودیت زمان'}
                  </button>
                  {timed && (
                    <select
                      value={timeLimitMinutes}
                      onChange={(e) => setTimeLimitMinutes(Number(e.target.value))}
                      className="flex-1 h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-sm"
                    >
                      {[5, 10, 15, 20, 30].map((m) => (
                        <option key={m} value={m}>
                          {toPersianDigits(m)} دقیقه
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 p-3.5">
              <div className="text-xs">
                <div className="font-bold text-slate-900 dark:text-slate-100">
                  نحوه نمایش پاسخ تشریحی
                </div>
                <div className="text-slate-500 dark:text-slate-400">
                  پاسخ صحیح بلافاصله پس از انتخاب هر سوال یا پس از پایان کامل آزمون نمایش داده شود.
                </div>
              </div>
              <button
                type="button"
                onClick={() => setImmediateFeedback((p) => !p)}
                aria-pressed={immediateFeedback}
                className={`min-h-[40px] px-3.5 rounded-xl border text-xs font-semibold shrink-0 ${
                  immediateFeedback
                    ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                {immediateFeedback ? 'بازخورد فوری' : 'مرور در پایان آزمون'}
              </button>
            </div>

            <button
              type="button"
              onClick={handleStartExam}
              className="w-full min-h-[48px] px-5 py-3 rounded-xl bg-[#0F2544] dark:bg-teal-600 text-white text-sm font-semibold hover:bg-[#17345E] dark:hover:bg-teal-500 inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Play className="w-4 h-4" />
              <span>شروع آزمون</span>
            </button>
          </section>

          {/* Past Exam History */}
          <section className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                <History className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                <span>تاریخچه آزمون‌های ثبت‌شده</span>
              </div>
              <span className="text-xs text-slate-500 tabular-nums">
                {toPersianDigits((state.examHistory ?? []).length)} آزمون
              </span>
            </div>

            {(state.examHistory ?? []).length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                هنوز آزمونی ثبت نشده است. با تکمیل اولین آزمون، کارنامه و روند نمره‌ها در این بخش نمایش داده می‌شوند.
              </p>
            ) : (
              <div className="space-y-2.5 max-h-[420px] overflow-y-auto">
                {(state.examHistory ?? []).map((ex) => (
                  <div
                    key={ex.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 space-y-1 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-900 dark:text-slate-100 truncate">
                        {ex.titleFa}
                      </span>
                      <span
                        className={`font-bold tabular-nums shrink-0 ${
                          ex.scorePercent >= 70
                            ? 'text-teal-700 dark:text-teal-400'
                            : 'text-amber-600 dark:text-amber-400'
                        }`}
                      >
                        {toPersianDigits(ex.scorePercent)}٪
                      </span>
                    </div>
                    <div className="text-slate-500 dark:text-slate-400 tabular-nums flex items-center justify-between">
                      <span>
                        {toPersianDigits(ex.correctCount)} از {toPersianDigits(ex.totalQuestions)} صحیح
                      </span>
                      <span>{formatPersianDateTime(ex.completedAt)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* PHASE 2: ACTIVE EXAM */}
      {phase === 'active' && currentQuestion && (
        <div className="space-y-5">
          {/* Exam Status Header */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="text-sm font-bold text-[#0F2544] dark:text-white">{examTitleFa}</div>
              <div className="text-xs text-slate-500 tabular-nums">
                پرسش {toPersianDigits(currentIndex + 1)} از{' '}
                {toPersianDigits(preparedQuestions.length)} · پاسخ‌داده‌شده:{' '}
                {toPersianDigits(Object.keys(selectedByQId).length)}
              </div>
            </div>

            <div className="flex items-center gap-3">
              {timed && (
                <div
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold tabular-nums inline-flex items-center gap-1.5 ${
                    remainingSeconds <= 60
                      ? 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-400'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <Clock className="w-4 h-4" />
                  <span>{formatTimer(remainingSeconds)}</span>
                </div>
              )}
              <button
                type="button"
                onClick={() => finalizeExam(preparedQuestions, selectedByQId)}
                className="min-h-[40px] px-4 py-1.5 rounded-xl bg-teal-700 text-white text-xs font-semibold hover:bg-teal-800"
              >
                پایان و ثبت آزمون
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Active Question Card */}
            <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 sm:p-6 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-xs text-teal-700 dark:text-teal-400 font-semibold">
                    پرسش {toPersianDigits(currentIndex + 1)}
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                    {currentQuestion.source.promptFa}
                  </h2>
                  {currentQuestion.source.promptEn && (
                    <p dir="ltr" className="text-xs text-slate-500 text-end">
                      {currentQuestion.source.promptEn}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setFlaggedIds((prev) => ({
                      ...prev,
                      [currentQuestion.source.id]: !prev[currentQuestion.source.id],
                    }))
                  }
                  aria-pressed={Boolean(flaggedIds[currentQuestion.source.id])}
                  aria-label="نشانه‌گذاری برای بازبینی"
                  className={`min-h-[40px] px-3 rounded-xl border text-xs font-medium inline-flex items-center gap-1.5 shrink-0 ${
                    flaggedIds[currentQuestion.source.id]
                      ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span>نشان‌گذاری</span>
                </button>
              </div>

              {currentQImage && (
                <div className="relative rounded-xl border border-slate-200 dark:border-slate-700 bg-white p-2 inline-block">
                  <img
                    src={currentQImage.localPath}
                    alt={currentQImage.altFa}
                    referrerPolicy="no-referrer"
                    className="max-h-56 w-auto object-contain rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setZoomImgSrc({ src: currentQImage.localPath, alt: currentQImage.altFa })
                    }
                    className="mt-2 text-xs text-teal-700 hover:underline inline-flex items-center gap-1"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>بزرگ‌نمایی تصویر سوال</span>
                  </button>
                </div>
              )}

              {/* Shuffled Options */}
              <div className="space-y-2.5">
                {currentQuestion.shuffledOptions.map((opt, idx) => {
                  const chosen = selectedByQId[currentQuestion.source.id] === opt;
                  const answered = Boolean(selectedByQId[currentQuestion.source.id]);
                  const showOutcome = immediateFeedback && answered;
                  const isCorrectOpt = opt === currentQuestion.correctAnswer;

                  let styleClass =
                    'border-slate-200 dark:border-slate-700 hover:border-teal-500 text-slate-800 dark:text-slate-200';
                  if (showOutcome) {
                    if (isCorrectOpt) {
                      styleClass =
                        'border-teal-600 bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-teal-200';
                    } else if (chosen) {
                      styleClass =
                        'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-300';
                    }
                  } else if (chosen) {
                    styleClass =
                      'border-[#0F2544] dark:border-teal-500 bg-slate-100 dark:bg-teal-950/40 text-[#0F2544] dark:text-teal-200 font-semibold';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setSelectedByQId((prev) => ({
                          ...prev,
                          [currentQuestion.source.id]: opt,
                        }))
                      }
                      className={`w-full min-h-[48px] px-4 py-3 rounded-xl border text-start text-sm transition-colors flex items-center gap-3 ${styleClass}`}
                    >
                      <span className="w-6 h-6 rounded-lg border border-current/30 text-xs flex items-center justify-center shrink-0 tabular-nums">
                        {toPersianDigits(idx + 1)}
                      </span>
                      <span className="flex-1">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {immediateFeedback && selectedByQId[currentQuestion.source.id] && (
                <div className="rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 p-3.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  <span className="font-bold text-teal-700 dark:text-teal-400">تحلیل علمی: </span>
                  {currentQuestion.source.explanationFa}
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="min-h-[42px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40"
                >
                  سوال قبلی
                </button>
                {currentIndex < preparedQuestions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentIndex((i) => Math.min(preparedQuestions.length - 1, i + 1))
                    }
                    className="min-h-[42px] px-5 rounded-xl bg-[#0F2544] dark:bg-teal-600 text-white text-xs font-semibold"
                  >
                    سوال بعدی
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => finalizeExam(preparedQuestions, selectedByQId)}
                    className="min-h-[42px] px-5 rounded-xl bg-teal-700 text-white text-xs font-semibold"
                  >
                    اتمام و مشاهده کارنامه
                  </button>
                )}
              </div>
            </div>

            {/* Navigator Grid */}
            <aside className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-4 space-y-3">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                نقشه سریع سوالات
              </div>
              <div className="grid grid-cols-5 gap-2">
                {preparedQuestions.map((pq, idx) => {
                  const answered = Boolean(selectedByQId[pq.source.id]);
                  const flagged = Boolean(flaggedIds[pq.source.id]);
                  const current = idx === currentIndex;
                  return (
                    <button
                      key={pq.source.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-10 rounded-xl text-xs font-bold tabular-nums border relative transition-colors ${
                        current
                          ? 'border-teal-600 ring-2 ring-teal-500/30 bg-teal-600 text-white'
                          : answered
                            ? 'border-teal-500/40 bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300'
                            : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {toPersianDigits(idx + 1)}
                      {flagged && (
                        <span className="w-2 h-2 rounded-full bg-amber-500 absolute top-1 end-1" />
                      )}
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>
        </div>
      )}

      {/* PHASE 3: RESULTS */}
      {phase === 'results' && lastResult && (
        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-teal-700 dark:text-teal-400" />
                <div>
                  <h2 className="text-lg font-bold text-[#0F2544] dark:text-white">
                    کارنامه نهایی: {examTitleFa}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 tabular-nums">
                    {toPersianDigits(lastResult.correctCount)} پاسخ صحیح از{' '}
                    {toPersianDigits(preparedQuestions.length)} پرسش
                  </p>
                </div>
              </div>
              <div className="text-3xl font-bold tabular-nums text-teal-700 dark:text-teal-400">
                {toPersianDigits(lastResult.scorePercent)}٪
              </div>
            </div>

            {/* Category Accuracy Breakdown */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                عملکرد بر اساس بخش‌های فانتوم:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {lastResult.categoryBreakdown.map((cat) => (
                  <div
                    key={cat.categoryId}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-1 text-xs"
                  >
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      {cat.titleFa}
                    </div>
                    <div className="flex items-center justify-between tabular-nums text-slate-500">
                      <span>
                        {toPersianDigits(cat.correct)} از {toPersianDigits(cat.total)}
                      </span>
                      <span className="font-bold text-teal-700 dark:text-teal-400">
                        {toPersianDigits(cat.percent)}٪
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => setPhase('setup')}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#0F2544] dark:bg-teal-600 text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                <span>طراحی آزمون جدید</span>
              </button>
              <Link
                to="/progress"
                className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center"
              >
                مشاهده پیشرفت کل
              </Link>
            </div>
          </section>

          {/* Question-by-question review */}
          <section className="space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              مرور پاسخ‌نامه تشریحی
            </h3>
            {preparedQuestions.map((pq, idx) => {
              const ans = lastResult.answers[idx];
              const refs = getReferencesByIds(pq.source.referenceIds);
              const task = getTaskById(pq.source.relatedTaskId);

              return (
                <article
                  key={pq.source.id}
                  className={`rounded-2xl border p-4 sm:p-5 space-y-2.5 bg-white dark:bg-[#101E33] ${
                    ans.isCorrect
                      ? 'border-teal-200 dark:border-teal-800/80'
                      : 'border-red-200 dark:border-red-900/70'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {toPersianDigits(idx + 1)}. {pq.source.promptFa}
                    </div>
                    {ans.isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                    )}
                  </div>

                  <div className="text-xs space-y-1">
                    <div>
                      <span className="text-slate-500">پاسخ شما:</span>{' '}
                      <span
                        className={
                          ans.isCorrect
                            ? 'font-semibold text-teal-700 dark:text-teal-400'
                            : 'font-semibold text-red-700 dark:text-red-400'
                        }
                      >
                        {ans.selectedAnswer || 'بدون پاسخ'}
                      </span>
                    </div>
                    {!ans.isCorrect && (
                      <div>
                        <span className="text-slate-500">پاسخ صحیح:</span>{' '}
                        <span className="font-semibold text-teal-700 dark:text-teal-400">
                          {pq.correctAnswer}
                        </span>
                      </div>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-900/40 rounded-xl p-3">
                    {pq.source.explanationFa}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                    {task && (
                      <Link
                        to={`/tasks/${task.slug}`}
                        className="font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                      >
                        مرور تمرین: {task.titleFa}
                      </Link>
                    )}
                    {refs.length > 0 && (
                      <span>منبع: {refs.map((r) => r.title).join(' · ')}</span>
                    )}
                  </div>
                </article>
              );
            })}
          </section>
        </div>
      )}

      {/* Image Zoom Lightbox */}
      {zoomImgSrc && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative bg-white rounded-2xl p-3 max-w-2xl w-full">
            <button
              type="button"
              onClick={() => setZoomImgSrc(null)}
              aria-label="بستن"
              className="min-h-[40px] min-w-[40px] rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center mb-2"
            >
              <X className="w-5 h-5 text-slate-800" />
            </button>
            <img
              src={zoomImgSrc.src}
              alt={zoomImgSrc.alt}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-auto mx-auto object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};
