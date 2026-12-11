import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Eye,
  FileText,
  FlaskConical,
  HelpCircle,
  Info,
  ListChecks,
  NotebookPen,
  Printer,
  Route,
  ShieldAlert,
  Sparkles,
  Trash2,
  Wrench,
} from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';
import {
  getCategoryById,
  getGlossaryByTaskId,
  getImagesByTaskId,
  getInstrumentsForTask,
  getMaterialsForTask,
  getQuestionsForTask,
  getReferencesByIds,
  getRelatedTasks,
  getTaskBySlug,
  PRACTICAL_TASK_TEMPLATE_SECTIONS,
} from '@/src/data';
import { buildTaskKnowledgeGraph } from '@/src/services/knowledgeGraphService';
import type { BloomLevel, EvidenceClassification } from '@/src/types/content';
import {
  formatPersianDateTime,
  getContentStatusLabel,
  getDifficultyLabel,
  getVerificationStatusLabel,
  toPersianDigits,
} from '@/src/utils/persian';
import { CollapsibleSection } from '@/src/components/common/CollapsibleSection';
import { ConfirmDialog } from '@/src/components/common/ConfirmDialog';
import { EmptyState } from '@/src/components/common/EmptyState';
import { ImageGallery } from '@/src/components/educational/ImageGallery';
import { ReferenceList } from '@/src/components/educational/ReferenceList';
import { KnowledgeCheckSection } from '@/src/components/tasks/KnowledgeCheckSection';
import { StepReader } from '@/src/components/tasks/StepReader';
import { TaskChecklistPanel } from '@/src/components/tasks/TaskChecklistPanel';

const BLOOM_LABELS: Record<BloomLevel, string> = {
  remember: 'یادآوری',
  understand: 'درک مفهومی',
  'apply-simulation': 'کاربست در شبیه‌سازی',
  analyze: 'تحلیل خطا و ساختار',
  evaluate: 'ارزیابی و ممیزی',
  reflect: 'بازاندیشی حرفه‌ای',
};

const EVIDENCE_LABELS: Record<EvidenceClassification, string> = {
  'established-science': 'مبنای علمی تثبیت‌شده',
  'educational-simplification': 'ساده‌سازی آموزشی پره‌کلینیک',
  'model-specific': 'وابسته به مدل دندان آزمایشگاهی',
  'instructor-verification-required': 'نیازمند تطبیق با دستورالعمل استاد بخش',
};

type PrintScope = 'full' | 'checklist' | 'instruments' | 'deliverables' | 'references';

export const PracticalTaskPage: React.FC = () => {
  const { taskSlug } = useParams<{ taskSlug: string }>();
  const {
    state,
    isStudyMode,
    setStudyMode,
    isTaskSaved,
    toggleSavedTask,
    isPageSaved,
    toggleSavedPage,
    toggleStepCompletion,
    toggleTaskCompletion,
    setTaskConfidence,
    setTaskNote,
    deleteTaskNote,
    recordVisit,
  } = useAppState();

  const isTemplatePreview = taskSlug === 'structure-template';
  const task = taskSlug && !isTemplatePreview ? getTaskBySlug(taskSlug) : undefined;
  const category = task ? getCategoryById(task.categoryId) : undefined;
  const relatedTasks = task ? getRelatedTasks(task) : [];

  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [noteDraft, setNoteDraft] = useState('');
  const [confirmDeleteNote, setConfirmDeleteNote] = useState(false);
  const [printMenuOpen, setPrintMenuOpen] = useState(false);

  const noteStorageId = task ? task.id : isTemplatePreview ? 'structure-template' : '';
  const savedNote = noteStorageId ? state.studentNotesByTask[noteStorageId] : undefined;

  useEffect(() => {
    setNoteDraft(savedNote?.content ?? '');
  }, [savedNote?.content, noteStorageId]);

  useEffect(() => {
    setActiveStepIndex(0);
  }, [taskSlug]);

  useEffect(() => {
    if (task) {
      recordVisit({
        id: task.id,
        type: 'task',
        slugOrPath: `/tasks/${task.slug}`,
        titleFa: task.titleFa,
        titleEn: task.titleEn,
      });
    } else if (isTemplatePreview) {
      recordVisit({
        id: 'structure-template',
        type: 'page',
        slugOrPath: '/tasks/structure-template',
        titleFa: 'الگوی استاندارد ۲۰بخشی تمرین عملی',
        titleEn: 'Practical Task Template',
      });
    }
  }, [task, isTemplatePreview, recordVisit]);

  if (!task && !isTemplatePreview) {
    return (
      <div className="py-8">
        <EmptyState
          icon={FileText}
          title="تمرین موردنظر یافت نشد"
          description="این تمرین هنوز در سامانه ثبت نشده یا نشانی آن نادرست است. می‌توانید فهرست بخش‌های فانتوم را ببینید یا الگوی کامل ۲۰بخشی صفحات تمرین را بررسی کنید."
          actionLabel="مشاهده الگوی ۲۰بخشی تمرین"
          actionTo="/tasks/structure-template"
        />
      </div>
    );
  }

  const references = task ? getReferencesByIds(task.referenceIds) : [];
  const taskImages = task ? getImagesByTaskId(task.id) : [];
  const linkedInstruments = task ? getInstrumentsForTask(task) : [];
  const linkedMaterials = task ? getMaterialsForTask(task) : [];
  const taskQuestions = task ? getQuestionsForTask(task.id) : [];
  const mergedGlossary = React.useMemo(() => {
    if (!task) return [];
    const seen = new Set<string>();
    const combined: { termFa: string; termEn: string; definitionFa?: string }[] = [];
    for (const g of task.glossary ?? []) {
      const key = g.termEn.trim().toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        combined.push(g);
      }
    }
    for (const g of getGlossaryByTaskId(task.id)) {
      const key = g.termEn.trim().toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        combined.push({
          termFa: g.termFa,
          termEn: g.abbreviation ? `${g.termEn} (${g.abbreviation})` : g.termEn,
          definitionFa: g.definitionFa,
        });
      }
    }
    return combined;
  }, [task]);
  const taskCorrectQuizCount = taskQuestions.filter(
    (q) => state.quizAnswers?.[q.id]?.isCorrect
  ).length;
  const knowledgeGraph = React.useMemo(
    () => (task ? buildTaskKnowledgeGraph(task) : null),
    [task]
  );
  const currentConfidence = task ? state.taskConfidenceByTask?.[task.id] : undefined;
  const completedSteps = task ? state.completedStepIdsByTask[task.id] ?? [] : [];
  const isCompleted = task ? state.completedTaskIds.includes(task.id) : false;
  const savedTask = task ? isTaskSaved(task.id) : false;
  const templatePagePath = '/tasks/structure-template';
  const savedTemplatePage = isPageSaved(templatePagePath);

  const handleSaveNote = () => {
    if (!noteStorageId) return;
    setTaskNote(
      noteStorageId,
      noteDraft,
      task ? task.titleFa : 'الگوی استاندارد صفحه تمرین عملی'
    );
  };

  const handlePrint = (scope: PrintScope) => {
    setPrintMenuOpen(false);
    document.body.setAttribute('data-print-scope', scope);
    window.setTimeout(() => {
      window.print();
      document.body.removeAttribute('data-print-scope');
    }, 60);
  };

  const handleJumpToStep = (stepId: string) => {
    if (!task) return;
    const sorted = [...task.steps].sort((a, b) => a.order - b.order);
    const idx = sorted.findIndex((s) => s.id === stepId);
    if (idx >= 0) {
      setActiveStepIndex(idx);
      document
        .getElementById('sec-step-explanations')
        ?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const renderSectionEmpty = (message: string) => (
    <div className="py-3 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
      {message}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav
        aria-label="مسیر صفحه"
        className="no-print flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 flex-wrap"
      >
        <Link to="/" className="hover:text-slate-900 dark:hover:text-white">
          صفحه اصلی
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/modules" className="hover:text-slate-900 dark:hover:text-white">
          فهرست فانتوم‌ها
        </Link>
        {category && (
          <>
            <span aria-hidden="true">/</span>
            <Link
              to={`/modules/${category.slug}`}
              className="hover:text-slate-900 dark:hover:text-white"
            >
              {category.titleFa}
            </Link>
          </>
        )}
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 dark:text-slate-100 font-medium">
          {task ? task.titleFa : 'الگوی استاندارد صفحه تمرین'}
        </span>
      </nav>

      {/* Simulation vs Clinical Patient Boundary Banner */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-teal-50/50 dark:bg-teal-950/25 p-4 flex items-start gap-3">
        <ShieldAlert
          className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0 mt-0.5"
          aria-hidden="true"
        />
        <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <span className="font-semibold text-slate-900 dark:text-slate-100">
            مرز آموزش آزمایشگاهی و درمان واقعی:
          </span>{' '}
          این راهنما ویژه تمرین شبیه‌سازی‌شده روی مدل فانتوم است و هرگز جایگزین دستورالعمل بالینی روی بیمار واقعی، پروتکل مصوب دانشکده یا نظارت استاد راهنما نیست.
        </div>
      </div>

      {isTemplatePreview && (
        <div className="no-print rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-4 flex items-start gap-3">
          <Info
            className="w-5 h-5 text-[#0F2544] dark:text-teal-400 shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            شما در حال مشاهده{' '}
            <span className="font-semibold text-slate-900 dark:text-white">
              قالب کامل ۲۰بخشی صفحه تمرین عملی
            </span>{' '}
            هستید. ابزارهای مطالعه، چاپ انتخابی، یادداشت شخصی، گالری تصاویر محلی و چک‌لیست‌ها به‌طور کامل روی این ساختار آماده شده‌اند و بدون درج رویه‌های ساختگی یا ارجاعات تأییدنشده در اختیار شما هستند.
          </p>
        </div>
      )}

      {/* Study Mode & Print Toolbar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setStudyMode(!isStudyMode)}
            aria-pressed={isStudyMode}
            className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 transition-colors ${
              isStudyMode
                ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#101E33] text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>{isStudyMode ? 'خروج از حالت مطالعه' : 'حالت مطالعه متمرکز'}</span>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setPrintMenuOpen((prev) => !prev)}
              aria-expanded={printMenuOpen}
              className="min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#101E33] text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-2 transition-colors"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>چاپ / خروجی PDF</span>
            </button>

            {printMenuOpen && (
              <div className="absolute start-0 mt-2 w-56 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#101E33] shadow-xl z-30 py-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => handlePrint('full')}
                  className="w-full min-h-[40px] px-4 py-2 text-start text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  چاپ کل صفحه تمرین
                </button>
                <button
                  type="button"
                  onClick={() => handlePrint('checklist')}
                  className="w-full min-h-[40px] px-4 py-2 text-start text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  چاپ فقط چک‌لیست‌های تمرین
                </button>
                <button
                  type="button"
                  onClick={() => handlePrint('instruments')}
                  className="w-full min-h-[40px] px-4 py-2 text-start text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  چاپ فهرست ابزارهای موردنیاز
                </button>
                <button
                  type="button"
                  onClick={() => handlePrint('deliverables')}
                  className="w-full min-h-[40px] px-4 py-2 text-start text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  چاپ موارد قابل تحویل به استاد
                </button>
                <button
                  type="button"
                  onClick={() => handlePrint('references')}
                  className="w-full min-h-[40px] px-4 py-2 text-start text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  چاپ منابع علمی
                </button>
              </div>
            )}
          </div>

          {task && (
            <div className="flex items-center gap-2 flex-wrap">
              <Link
                to={`/phantom-lab?task=${encodeURIComponent(task.slug)}`}
                className="min-h-[42px] px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                <FlaskConical className="w-4 h-4" aria-hidden="true" />
                <span>شبیه‌سازی در آزمایشگاه فانتوم</span>
              </Link>
              <Link
                to={`/flashcards?category=${encodeURIComponent(task.categoryId)}`}
                className="min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#101E33] text-xs font-semibold text-[#0F2544] dark:text-teal-300 hover:border-teal-500 inline-flex items-center gap-1.5 transition-colors"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>فلش‌کارت‌های بخش</span>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Compact Jump Navigation */}
      <div className="no-print lg:hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-3">
        <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2 px-1">
          دسترسی سریع به ۲۰ بخش صفحه
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {PRACTICAL_TASK_TEMPLATE_SECTIONS.map((sec) => (
            <a
              key={sec.anchorId}
              href={`#${sec.anchorId}`}
              className="min-h-[36px] px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-teal-50 dark:hover:bg-teal-950/60 hover:text-teal-800 dark:hover:text-teal-300 whitespace-nowrap shrink-0 tabular-nums"
            >
              {toPersianDigits(sec.number)}. {sec.titleFa}
            </a>
          ))}
        </div>
      </div>

      {/* Main Content + Desktop Sticky Table of Contents */}
      <div className="flex flex-col lg:flex-row items-start gap-7">
        {/* Main 20-Section Educational Column */}
        <div className="flex-1 min-w-0 w-full space-y-4">
          {/* 1. عنوان تمرین & 2. نام فانتوم یا درس مربوطه */}
          <section
            id="sec-title"
            data-print-section="header"
            className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 flex-wrap tabular-nums">
                  <span>{toPersianDigits(1)}. عنوان تمرین</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {task
                      ? getContentStatusLabel(task.contentStatus)
                      : 'الگوی ساختاریافته استاندارد'}
                  </span>
                  {task && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{getVerificationStatusLabel(task.verificationStatus)}</span>
                    </>
                  )}
                  {task?.academicReviewStatus && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>
                        {task.academicReviewStatus === 'academically-reviewed'
                          ? 'تأیید‌شده توسط اساتید'
                          : 'بازبینی اساتید در انتظار'}
                      </span>
                    </>
                  )}
                </div>

                <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
                  {task ? task.titleFa : 'الگوی استاندارد صفحه تمرین عملی فانتوم'}
                </h1>
                <p
                  dir="ltr"
                  className="text-sm font-medium text-teal-700 dark:text-teal-400 text-end"
                >
                  {task
                    ? task.titleEn
                    : 'Practical Phantom Exercise Template (20-Section Standard)'}
                </p>
              </div>

              <div className="no-print flex items-center gap-2 shrink-0 flex-wrap">
                {task ? (
                  <>
                    <button
                      type="button"
                      onClick={() => toggleSavedTask(task.id, task.titleFa)}
                      className={`min-h-[44px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                        savedTask
                          ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      <Bookmark
                        className={`w-4 h-4 ${savedTask ? 'fill-current' : ''}`}
                      />
                      <span>{savedTask ? 'ذخیره شد' : 'ذخیره تمرین'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleTaskCompletion(task.id)}
                      className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                        isCompleted
                          ? 'bg-teal-700 text-white'
                          : 'bg-[#0F2544] dark:bg-teal-600 text-white hover:bg-[#17345E]'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{isCompleted ? 'تکمیل‌شده' : 'ثبت تکمیل تمرین'}</span>
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      toggleSavedPage({
                        path: templatePagePath,
                        titleFa: 'الگوی استاندارد ۲۰بخشی تمرین عملی',
                        titleEn: 'Practical Task Template',
                      })
                    }
                    className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
                      savedTemplatePage
                        ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Bookmark
                      className={`w-4 h-4 ${savedTemplatePage ? 'fill-current' : ''}`}
                    />
                    <span>{savedTemplatePage ? 'الگو ذخیره شد' : 'ذخیره این صفحه'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Section 2: نام فانتوم یا درس مربوطه */}
            <div
              id="sec-category"
              className="scroll-mt-24 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm"
            >
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {toPersianDigits(2)}. نام فانتوم یا درس مربوطه
                </div>
                <div className="mt-1 font-semibold text-slate-900 dark:text-slate-100">
                  {category
                    ? `${category.titleFa} (${category.titleEn})`
                    : 'قابل اتصال به هر یک از ۱۴ بخش فانتوم'}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">سطح دشواری</div>
                <div className="mt-1 font-semibold text-slate-900 dark:text-slate-100">
                  {task
                    ? getDifficultyLabel(task.difficulty)
                    : 'تعیین‌شده در محتوای تمرین'}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  زمان تخمینی تمرین
                </div>
                <div className="mt-1 font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  {task ? task.estimatedDuration : 'مطابق برنامه آزمایشگاه'}
                </div>
              </div>

              {task?.toothSpecification && (
                <div className="sm:col-span-1">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    دندان یا ناحیه هدف
                  </div>
                  <div className="mt-1 font-medium text-slate-800 dark:text-slate-200 text-xs sm:text-sm">
                    {task.toothSpecification}
                  </div>
                </div>
              )}

              {task?.modelRequirement && (
                <div className="sm:col-span-2">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    مدل و تجهیزات آزمایشگاهی موردنیاز
                  </div>
                  <div className="mt-1 font-medium text-slate-800 dark:text-slate-200 text-xs sm:text-sm leading-relaxed">
                    {task.modelRequirement}
                  </div>
                </div>
              )}
            </div>

            {task && (
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
                  {task.bloomLevel && (
                    <span>
                      <span className="font-semibold text-slate-800 dark:text-slate-100">سطح شناختی بلوم:</span>{' '}
                      {BLOOM_LABELS[task.bloomLevel]}
                    </span>
                  )}
                  {task.evidenceClassification && (
                    <span>
                      <span className="font-semibold text-slate-800 dark:text-slate-100">طبقه‌بندی شواهد:</span>{' '}
                      {EVIDENCE_LABELS[task.evidenceClassification]}
                    </span>
                  )}
                  {knowledgeGraph && knowledgeGraph.competencies.length > 0 && (
                    <span>
                      <span className="font-semibold text-slate-800 dark:text-slate-100">صلاحیت‌ها:</span>{' '}
                      {knowledgeGraph.competencies.map((c) => c.code).join(' · ')}
                    </span>
                  )}
                </div>

                {task.epistemicNoteFa && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900/40 rounded-xl px-3.5 py-2 leading-relaxed">
                    <span className="font-semibold text-teal-700 dark:text-teal-400">یادداشت شفافیت علمی:</span>{' '}
                    {task.epistemicNoteFa}
                  </p>
                )}

                <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                    خودارزیابی میزان تسلط و اطمینان فعلی شما در این تمرین:
                  </span>
                  <div className="flex items-center gap-1.5">
                    {([1, 2, 3, 4, 5] as const).map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setTaskConfidence(task.id, level)}
                        aria-pressed={currentConfidence === level}
                        className={`min-h-[36px] min-w-[36px] px-2.5 rounded-lg border text-xs font-bold tabular-nums transition-colors ${
                          currentConfidence === level
                            ? 'border-teal-600 bg-teal-600 text-white'
                            : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-teal-500'
                        }`}
                      >
                        {toPersianDigits(level)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* 3. معرفی و اهمیت تمرین */}
          <section
            id="sec-introduction"
            data-print-section="overview"
            className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-3"
          >
            <div className="flex items-baseline gap-2">
              <span className="text-xs font-semibold tabular-nums text-teal-700 dark:text-teal-400">
                {toPersianDigits(3)}.
              </span>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                معرفی و اهمیت تمرین
              </h2>
              <span dir="ltr" className="text-xs text-slate-500 dark:text-slate-400">
                Introduction &amp; Relevance
              </span>
            </div>
            {task?.shortDescription ? (
              <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <p className="font-medium text-slate-900 dark:text-slate-100">
                  {task.shortDescription}
                </p>
                {task.fullIntroduction && <p>{task.fullIntroduction}</p>}
                {task.educationalRelevance && (
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 p-3.5">
                    <span className="font-semibold text-[#0F2544] dark:text-teal-300">
                      اهمیت بالینی-آموزشی:
                    </span>{' '}
                    {task.educationalRelevance}
                  </div>
                )}
                {task.conceptualOverview && (
                  <div className="rounded-xl bg-teal-50/50 dark:bg-teal-950/30 border border-teal-100 dark:border-teal-900/50 p-3.5">
                    <span className="font-semibold text-teal-800 dark:text-teal-300">
                      تصویر ذهنی کلیدی:
                    </span>{' '}
                    {task.conceptualOverview}
                  </div>
                )}
                {task.sections.length > 0 && (
                  <div className="space-y-2.5 pt-1">
                    {task.sections.map((sec) => (
                      <div
                        key={sec.id}
                        className="rounded-xl border border-slate-100 dark:border-slate-800 p-3.5 space-y-1"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                            {sec.titleFa}
                          </h3>
                          {sec.titleEn && (
                            <span dir="ltr" className="text-[11px] text-slate-500">
                              {sec.titleEn}
                            </span>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {sec.content}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
                {task.safetyNotice && (
                  <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/25 p-3.5 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
                    <span className="font-semibold">تذکر ایمنی و حفاظتی:</span>{' '}
                    {task.safetyNotice}
                  </div>
                )}
              </div>
            ) : (
              renderSectionEmpty(PRACTICAL_TASK_TEMPLATE_SECTIONS[2].emptyMessageFa)
            )}
          </section>

          {/* 4. اهداف آموزشی */}
          <CollapsibleSection
            id="sec-objectives"
            indexNumber={4}
            titleFa="اهداف آموزشی"
            titleEn="Learning Objectives"
          >
            {task && task.learningObjectives.length > 0 ? (
              <ul className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
                {task.learningObjectives.map((obj, idx) => (
                  <li key={idx}>{obj}</li>
                ))}
              </ul>
            ) : (
              renderSectionEmpty(PRACTICAL_TASK_TEMPLATE_SECTIONS[3].emptyMessageFa)
            )}
          </CollapsibleSection>

          {/* 5. پیش‌نیازها */}
          <CollapsibleSection
            id="sec-prerequisites"
            indexNumber={5}
            titleFa="پیش‌نیازها"
            titleEn="Prerequisites"
            defaultOpen={false}
          >
            {task && task.prerequisites.length > 0 ? (
              <ul className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
                {task.prerequisites.map((pre, idx) => (
                  <li key={idx}>{pre}</li>
                ))}
              </ul>
            ) : (
              renderSectionEmpty(PRACTICAL_TASK_TEMPLATE_SECTIONS[4].emptyMessageFa)
            )}
          </CollapsibleSection>

          {/* 6. ابزارهای موردنیاز */}
          <div data-print-section="instruments">
            <CollapsibleSection
              id="sec-instruments"
              indexNumber={6}
              titleFa="ابزارهای موردنیاز"
              titleEn="Required Instruments"
            >
              {task && (task.requiredInstruments.length > 0 || linkedInstruments.length > 0) ? (
                <div className="mt-2 space-y-3">
                  {task.requiredInstruments.length > 0 && (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700 dark:text-slate-300">
                      {task.requiredInstruments.map((inst, idx) => (
                        <li
                          key={idx}
                          className="rounded-xl border border-slate-100 dark:border-slate-800 px-3.5 py-2.5"
                        >
                          {inst}
                        </li>
                      ))}
                    </ul>
                  )}
                  {linkedInstruments.length > 0 && (
                    <div className="pt-1 space-y-1.5">
                      <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        شناسنامه ابزارهای این تمرین در کتابخانه فانتوم‌یار:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {linkedInstruments.map((inst) => (
                          <Link
                            key={inst.id}
                            to={`/library?tab=instruments&item=${encodeURIComponent(inst.slug)}`}
                            className="min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/50 text-xs font-medium text-[#0F2544] dark:text-teal-300 hover:border-teal-500 inline-flex items-center gap-1.5 transition-colors"
                          >
                            <Wrench className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{inst.nameFa}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                renderSectionEmpty(PRACTICAL_TASK_TEMPLATE_SECTIONS[5].emptyMessageFa)
              )}
            </CollapsibleSection>
          </div>

          {/* 7. مواد مصرفی */}
          <CollapsibleSection
            id="sec-materials"
            indexNumber={7}
            titleFa="مواد مصرفی"
            titleEn="Required Materials"
          >
            {task && (task.requiredMaterials.length > 0 || linkedMaterials.length > 0) ? (
              <div className="mt-2 space-y-3">
                {task.requiredMaterials.length > 0 && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700 dark:text-slate-300">
                    {task.requiredMaterials.map((mat, idx) => (
                      <li
                        key={idx}
                        className="rounded-xl border border-slate-100 dark:border-slate-800 px-3.5 py-2.5"
                      >
                        {mat}
                      </li>
                    ))}
                  </ul>
                )}
                {linkedMaterials.length > 0 && (
                  <div className="pt-1 space-y-1.5">
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      مشخصات فنی مواد مصرفی در کتابخانه فانتوم‌یار:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {linkedMaterials.map((mat) => (
                        <Link
                          key={mat.id}
                          to={`/library?tab=materials&item=${encodeURIComponent(mat.slug)}`}
                          className="min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/50 text-xs font-medium text-[#0F2544] dark:text-teal-300 hover:border-teal-500 inline-flex items-center gap-1.5 transition-colors"
                        >
                          <FlaskConical className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{mat.nameFa}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              renderSectionEmpty(PRACTICAL_TASK_TEMPLATE_SECTIONS[6].emptyMessageFa)
            )}
          </CollapsibleSection>

          {/* 8. آماده‌سازی اولیه */}
          <CollapsibleSection
            id="sec-preparation"
            indexNumber={8}
            titleFa="آماده‌سازی اولیه"
            titleEn="Initial Setup"
            defaultOpen={false}
          >
            {task && task.preparation.length > 0 ? (
              <ol className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside">
                {task.preparation.map((prep, idx) => (
                  <li key={idx}>{prep}</li>
                ))}
              </ol>
            ) : (
              renderSectionEmpty(PRACTICAL_TASK_TEMPLATE_SECTIONS[7].emptyMessageFa)
            )}
          </CollapsibleSection>

          {/* 9. مراحل انجام کار */}
          <section
            id="sec-steps-overview"
            data-print-section="steps"
            className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-3"
          >
            <div className="flex items-baseline gap-2">
              <span className="text-xs font-semibold tabular-nums text-teal-700 dark:text-teal-400">
                {toPersianDigits(9)}.
              </span>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                مراحل انجام کار
              </h2>
              <span dir="ltr" className="text-xs text-slate-500 dark:text-slate-400">
                Procedure Steps
              </span>
            </div>

            {task && task.steps.length > 0 ? (
              <div className="space-y-2">
                {task.steps
                  .slice()
                  .sort((a, b) => a.order - b.order)
                  .map((step, idx) => {
                    const checked = completedSteps.includes(step.id);
                    return (
                      <div
                        key={step.id}
                        className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 flex items-center justify-between gap-3"
                      >
                        <button
                          type="button"
                          onClick={() => toggleStepCompletion(task.id, step.id)}
                          className="flex items-center gap-3 text-start flex-1 min-h-[44px]"
                        >
                          <CheckCircle2
                            className={`w-5 h-5 shrink-0 ${
                              checked
                                ? 'text-teal-600 dark:text-teal-400'
                                : 'text-slate-300 dark:text-slate-600'
                            }`}
                          />
                          <div>
                            <div
                              className={`text-sm font-semibold ${
                                checked
                                  ? 'line-through text-slate-400 dark:text-slate-500'
                                  : 'text-slate-900 dark:text-slate-100'
                              }`}
                            >
                              {toPersianDigits(step.order)}. {step.titleFa}
                            </div>
                            <div dir="ltr" className="text-xs text-slate-500 text-end">
                              {step.titleEn}
                            </div>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleJumpToStep(step.id)}
                          className="no-print min-h-[38px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-teal-700 dark:text-teal-300 hover:bg-slate-50 dark:hover:bg-slate-800 shrink-0"
                        >
                          مطالعه گام {toPersianDigits(idx + 1)}
                        </button>
                      </div>
                    );
                  })}
              </div>
            ) : (
              renderSectionEmpty(PRACTICAL_TASK_TEMPLATE_SECTIONS[8].emptyMessageFa)
            )}
          </section>

          {/* 10. توضیحات هر مرحله (Interactive StepReader) */}
          <CollapsibleSection
            id="sec-step-explanations"
            indexNumber={10}
            titleFa="توضیحات هر مرحله"
            titleEn="Detailed Step-by-Step Reader"
          >
            <div className="mt-3">
              <StepReader
                taskId={task ? task.id : 'structure-template'}
                steps={task ? task.steps : []}
                activeStepIndex={activeStepIndex}
                onSelectStep={setActiveStepIndex}
              />
            </div>
          </CollapsibleSection>

          {/* 11. تصاویر آموزشی مرتبط */}
          <CollapsibleSection
            id="sec-images"
            indexNumber={11}
            titleFa="تصاویر آموزشی مرتبط"
            titleEn="Educational Images"
          >
            <div className="mt-3">
              <ImageGallery
                images={taskImages}
                emptyMessage={PRACTICAL_TASK_TEMPLATE_SECTIONS[10].emptyMessageFa}
              />
            </div>
          </CollapsibleSection>

          {/* 12. نکات مهم هر مرحله */}
          <CollapsibleSection
            id="sec-important-notes"
            indexNumber={12}
            titleFa="نکات مهم هر مرحله و مقایسه کلیدی"
            titleEn="Important Clinical & Lab Notes"
            defaultOpen={true}
          >
            {task &&
            (task.steps.some((s) => s.importantNotes.length > 0) ||
              (task.clinicalLabNotes && task.clinicalLabNotes.length > 0) ||
              task.comparisonTable) ? (
              <div className="mt-2 space-y-4">
                {task.clinicalLabNotes && task.clinicalLabNotes.length > 0 && (
                  <div className="rounded-xl bg-teal-50/50 dark:bg-teal-950/25 border border-teal-100 dark:border-teal-900/50 p-3.5 space-y-1.5">
                    <div className="text-xs font-bold text-teal-800 dark:text-teal-300">
                      نکات کلیدی آزمایشگاهی:
                    </div>
                    <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
                      {task.clinicalLabNotes.map((note, idx) => (
                        <li key={idx}>{note}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {task.steps.some((s) => s.importantNotes.length > 0) && (
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
                    {task.steps.flatMap((s) =>
                      s.importantNotes.map((note, idx) => (
                        <li key={`${s.id}-note-${idx}`}>
                          <span className="font-semibold">گام {toPersianDigits(s.order)}:</span>{' '}
                          {note}
                        </li>
                      ))
                    )}
                  </ul>
                )}

                {task.comparisonTable && (
                  <div className="space-y-2 pt-1">
                    <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {task.comparisonTable.titleFa}
                    </div>
                    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                      <table className="w-full text-xs sm:text-sm text-start border-collapse">
                        <thead className="bg-slate-100 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100">
                          <tr>
                            {task.comparisonTable.headers.map((header, idx) => (
                              <th
                                key={idx}
                                className="px-3.5 py-2.5 font-semibold border-b border-slate-200 dark:border-slate-700 whitespace-nowrap"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                          {task.comparisonTable.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="bg-white dark:bg-[#101E33] even:bg-slate-50/50 dark:even:bg-slate-900/30"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className="px-3.5 py-2.5 text-slate-700 dark:text-slate-300"
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              renderSectionEmpty(PRACTICAL_TASK_TEMPLATE_SECTIONS[11].emptyMessageFa)
            )}
          </CollapsibleSection>

          {/* 13. نقاط کنترل کیفیت */}
          <CollapsibleSection
            id="sec-quality-checkpoints"
            indexNumber={13}
            titleFa="نقاط کنترل کیفیت"
            titleEn="Quality Checkpoints"
            defaultOpen={false}
          >
            {task && task.checkpoints.length > 0 ? (
              <div className="mt-2 space-y-3">
                {task.checkpoints.map((cp) => (
                  <div
                    key={cp.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5"
                  >
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {cp.title}
                    </div>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {cp.description}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              renderSectionEmpty(PRACTICAL_TASK_TEMPLATE_SECTIONS[12].emptyMessageFa)
            )}
          </CollapsibleSection>

          {/* 14. اشتباهات رایج */}
          <CollapsibleSection
            id="sec-common-mistakes"
            indexNumber={14}
            titleFa="اشتباهات رایج"
            titleEn="Common Mistakes"
            defaultOpen={false}
          >
            {task && task.commonMistakes.length > 0 ? (
              <div className="mt-2 space-y-3">
                {task.commonMistakes.map((mistake) => (
                  <div
                    key={mistake.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                      <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>{mistake.title}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      علت: {mistake.cause}
                    </p>
                    {mistake.whyItMatters && (
                      <p className="text-xs sm:text-sm text-amber-800 dark:text-amber-300">
                        پیامد: {mistake.whyItMatters}
                      </p>
                    )}
                    <p className="text-xs sm:text-sm text-teal-800 dark:text-teal-300">
                      پیشگیری: {mistake.prevention}
                    </p>
                    {mistake.correction && (
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        اصلاح: {mistake.correction}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              renderSectionEmpty(PRACTICAL_TASK_TEMPLATE_SECTIONS[13].emptyMessageFa)
            )}
          </CollapsibleSection>

          {/* 15. نحوه ارزیابی نتیجه */}
          <CollapsibleSection
            id="sec-evaluation-method"
            indexNumber={15}
            titleFa="نحوه ارزیابی نتیجه"
            titleEn="Evaluation Method"
            defaultOpen={false}
          >
            {task && task.evaluationCriteria.length > 0 ? (
              <ul className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
                {task.evaluationCriteria.map((ev) => (
                  <li key={ev.id}>{ev.title}</li>
                ))}
              </ul>
            ) : (
              renderSectionEmpty(PRACTICAL_TASK_TEMPLATE_SECTIONS[14].emptyMessageFa)
            )}
          </CollapsibleSection>

          {/* 16. معیارهای پذیرش کار */}
          <CollapsibleSection
            id="sec-acceptance-criteria"
            indexNumber={16}
            titleFa="معیارهای پذیرش کار"
            titleEn="Acceptance Criteria"
            defaultOpen={false}
          >
            {task && (task.evaluationCriteria.length > 0 || (task.completionIndicators && task.completionIndicators.length > 0)) ? (
              <div className="mt-2 space-y-3">
                {task.evaluationCriteria.map((ev) => (
                  <div
                    key={ev.id}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 text-sm space-y-1"
                  >
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      {ev.title}
                    </div>
                    <div className="text-teal-800 dark:text-teal-300">
                      حد پذیرش: {ev.acceptanceThreshold}
                    </div>
                    {ev.rejectionCriteria && (
                      <div className="text-xs text-red-700 dark:text-red-400">
                        معیار رد یا نیاز به اصلاح: {ev.rejectionCriteria}
                      </div>
                    )}
                  </div>
                ))}
                {task.completionIndicators && task.completionIndicators.length > 0 && (
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 p-3.5 space-y-1.5">
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      شاخص‌های پایان موفق تمرین:
                    </div>
                    <ul className="space-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
                      {task.completionIndicators.map((ind, idx) => (
                        <li key={idx}>{ind}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              renderSectionEmpty(PRACTICAL_TASK_TEMPLATE_SECTIONS[15].emptyMessageFa)
            )}
          </CollapsibleSection>

          {/* 17. کارهای قابل تحویل به استاد */}
          <div data-print-section="deliverables">
            <CollapsibleSection
              id="sec-deliverables"
              indexNumber={17}
              titleFa="کارهای قابل تحویل به استاد"
              titleEn="Deliverables"
              defaultOpen={false}
            >
              {task && task.deliverables.length > 0 ? (
                <div className="mt-2 space-y-3">
                  {task.deliverables.map((del) => (
                    <div
                      key={del.id}
                      className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                        <span>{del.title}</span>
                        <span className="text-xs text-slate-500 tabular-nums">
                          تعداد: {toPersianDigits(del.requiredCount)} ·{' '}
                          {del.isMandatory ? 'الزامی' : 'اختیاری'}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-300">
                        {del.description}
                      </p>
                      {del.criteria.length > 0 && (
                        <ul className="text-xs text-slate-500 dark:text-slate-400 list-disc list-inside">
                          {del.criteria.map((c, idx) => (
                            <li key={idx}>{c}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                  {task.sampleCountPolicy && (
                    <div className="text-xs text-slate-600 dark:text-slate-300 rounded-xl bg-slate-50 dark:bg-slate-900/40 p-3">
                      <span className="font-semibold">تعداد نمونه‌ها:</span>{' '}
                      {task.sampleCountPolicy}
                    </div>
                  )}
                  {task.institutionalVariationNote && (
                    <div className="text-xs text-slate-500 dark:text-slate-400 rounded-xl border border-slate-100 dark:border-slate-800 p-3">
                      <span className="font-semibold">تفاوت‌های بین دانشکده‌ها:</span>{' '}
                      {task.institutionalVariationNote}
                    </div>
                  )}
                </div>
              ) : (
                renderSectionEmpty(PRACTICAL_TASK_TEMPLATE_SECTIONS[16].emptyMessageFa)
              )}
            </CollapsibleSection>
          </div>

          {/* 18. چک‌لیست نهایی (Full 7-Domain Checklist System) */}
          <div data-print-section="checklist">
            <CollapsibleSection
              id="sec-final-checklist"
              indexNumber={18}
              titleFa="چک‌لیست نهایی و نظام ۷بخشی پیگیری تمرین"
              titleEn="Comprehensive 7-Category Checklist"
              defaultOpen={true}
            >
              <div className="mt-3">
                <TaskChecklistPanel
                  task={task}
                  onJumpToStep={handleJumpToStep}
                />
              </div>
            </CollapsibleSection>
          </div>

          {/* 19. منابع علمی */}
          <div data-print-section="references">
            <CollapsibleSection
              id="sec-references"
              indexNumber={19}
              titleFa="منابع علمی"
              titleEn="Scientific References"
            >
              <div className="mt-3">
                <ReferenceList
                  references={references}
                  emptyMessage="منبع علمی این بخش هنوز ثبت نشده است."
                />
              </div>
            </CollapsibleSection>
          </div>

          {/* 20. تمرین‌های مرتبط و گراف دانش */}
          <section
            id="sec-related-tasks"
            className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-4"
          >
            <div className="flex items-baseline gap-2">
              <span className="text-xs font-semibold tabular-nums text-teal-700 dark:text-teal-400">
                {toPersianDigits(20)}.
              </span>
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                تمرین‌های مرتبط و شبکه ارتباطات یادگیری
              </h2>
              <span dir="ltr" className="text-xs text-slate-500 dark:text-slate-400">
                Knowledge Graph & Related Exercises
              </span>
            </div>

            {knowledgeGraph && (knowledgeGraph.prerequisiteTasks.length > 0 || knowledgeGraph.dependentTasks.length > 0 || knowledgeGraph.atlasItems.length > 0 || knowledgeGraph.learningPaths.length > 0 || knowledgeGraph.competencies.length > 0) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                {knowledgeGraph.prerequisiteTasks.length > 0 && (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      تمرین‌های پیش‌نیاز توصیه‌شده:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {knowledgeGraph.prerequisiteTasks.map((pt) => (
                        <Link
                          key={pt.id}
                          to={`/tasks/${pt.slug}`}
                          className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0F2544] dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/60"
                        >
                          {pt.titleFa}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {knowledgeGraph.dependentTasks.length > 0 && (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
                    <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      تمرین‌های بعدی متکی بر این مهارت:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {knowledgeGraph.dependentTasks.map((dt) => (
                        <Link
                          key={dt.id}
                          to={`/tasks/${dt.slug}`}
                          className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0F2544] dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/60"
                        >
                          {dt.titleFa}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {knowledgeGraph.atlasItems.length > 0 && (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                      <Eye className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                      <span>نماهای اطلس مرتبط:</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {knowledgeGraph.atlasItems.map((atl) => (
                        <Link
                          key={atl.id}
                          to={`/atlas?item=${encodeURIComponent(atl.slug)}`}
                          className="text-xs px-2.5 py-1 rounded-lg bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300 hover:underline"
                        >
                          {atl.titleFa}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {(knowledgeGraph.learningPaths.length > 0 || knowledgeGraph.competencies.length > 0) && (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                      <Route className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                      <span>مسیرهای یادگیری و صلاحیت‌ها:</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {knowledgeGraph.learningPaths.map((lp) => (
                        <Link
                          key={lp.id}
                          to={`/learning-paths#${lp.slug}`}
                          className="text-xs px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0F2544] dark:text-teal-300"
                        >
                          {lp.titleFa}
                        </Link>
                      ))}
                      {knowledgeGraph.competencies.map((comp) => (
                        <Link
                          key={comp.id}
                          to="/learning-paths?tab=competencies"
                          className="text-xs px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 inline-flex items-center gap-1"
                        >
                          <Award className="w-3 h-3 text-teal-600" />
                          <span>{comp.code}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {relatedTasks.length > 0 ? (
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {relatedTasks.map((rel) => (
                  <Link
                    key={rel.id}
                    to={`/tasks/${rel.slug}`}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 flex items-center justify-between gap-2 hover:border-teal-500/50 transition-colors"
                  >
                    <div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {rel.titleFa}
                      </div>
                      <div dir="ltr" className="text-xs text-slate-500 text-end">
                        {rel.titleEn}
                      </div>
                    </div>
                    <ArrowLeft className="w-4 h-4 text-slate-400 shrink-0" />
                  </Link>
                ))}
              </div>
            ) : (
              renderSectionEmpty(PRACTICAL_TASK_TEMPLATE_SECTIONS[19].emptyMessageFa)
            )}
          </section>

          {/* Glossary & Further Study Topics */}
          {task && (mergedGlossary.length > 0 || (task.furtherStudyTopics && task.furtherStudyTopics.length > 0)) && (
            <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-4">
              {mergedGlossary.length > 0 && (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                      واژه‌نامه تخصصی دوزبانه ({toPersianDigits(mergedGlossary.length)} اصطلاح)
                    </h2>
                    <Link
                      to={`/library?tab=glossary&cat=${encodeURIComponent(task.categoryId)}`}
                      className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                    >
                      مرور کل واژه‌نامه بخش
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {mergedGlossary.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 p-3 space-y-1"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {item.termFa}
                          </span>
                          <span dir="ltr" className="text-[11px] font-medium text-teal-700 dark:text-teal-400">
                            {item.termEn}
                          </span>
                        </div>
                        {item.definitionFa && (
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                            {item.definitionFa}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {task.furtherStudyTopics && task.furtherStudyTopics.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    پیشنهاد برای مطالعه بیشتر
                  </h3>
                  <ul className="space-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
                    {task.furtherStudyTopics.map((topic, idx) => (
                      <li key={idx}>{topic}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          )}

          {/* Interactive Knowledge Check Section */}
          {task && taskQuestions.length > 0 && (
            <section
              id="sec-knowledge-check"
              className="no-print scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0D192B] p-5 space-y-4"
            >
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                  <div>
                    <h2 className="text-base font-bold text-[#0F2544] dark:text-white">
                      خودارزیابی و آزمون دانش تمرین ({toPersianDigits(taskQuestions.length)} پرسش)
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      پاسخ‌های شما به‌صورت محلی روی همین دستگاه ذخیره می‌شود.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="font-semibold text-teal-700 dark:text-teal-400 tabular-nums">
                    پاسخ صحیح: {toPersianDigits(taskCorrectQuizCount)} از {toPersianDigits(taskQuestions.length)}
                  </span>
                  <Link
                    to={`/library?tab=questions&cat=${encodeURIComponent(task.categoryId)}`}
                    className="font-semibold text-[#0F2544] dark:text-teal-300 hover:underline"
                  >
                    بانک کامل پرسش‌ها
                  </Link>
                </div>
              </div>

              <KnowledgeCheckSection
                questions={taskQuestions}
                showTaskLink={false}
              />
            </section>
          )}

          {/* Student Personal Lab Note */}
          <section className="no-print rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-3">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2">
                <NotebookPen
                  className="w-5 h-5 text-teal-700 dark:text-teal-400"
                  aria-hidden="true"
                />
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  یادداشت شخصی دانشجو (ذخیره محلی)
                </h2>
              </div>
              {savedNote && (
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  آخرین ویرایش: {formatPersianDateTime(savedNote.updatedAt)}
                </span>
              )}
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              نکات استاد سر کلاس، شماره فرزهای پیشنهادی بخش یا یادآوری‌های شخصی خود را اینجا بنویسید. از ثبت هرگونه اطلاعات هویتی بیمار خودداری کنید.
            </p>
            <textarea
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              rows={3}
              placeholder="یادداشت خود را اینجا بنویسید..."
              aria-label="متن یادداشت شخصی"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 p-3 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
            />
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <Link
                to="/saved?tab=notes"
                className="text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline"
              >
                مشاهده همه یادداشت‌های من
              </Link>
              <div className="flex items-center gap-2">
                {savedNote && (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteNote(true)}
                    className="min-h-[44px] px-4 py-2 rounded-xl border border-red-200 dark:border-red-900/70 text-red-700 dark:text-red-400 text-xs font-semibold hover:bg-red-50 dark:hover:bg-red-950/30 inline-flex items-center gap-1.5"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                    <span>حذف یادداشت</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleSaveNote}
                  className="min-h-[44px] px-5 py-2 rounded-xl bg-[#0F2544] dark:bg-teal-600 text-white text-xs font-semibold hover:bg-[#17345E] dark:hover:bg-teal-500 transition-colors"
                >
                  {savedNote ? 'به‌روزرسانی یادداشت' : 'ذخیره یادداشت در دستگاه'}
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Desktop Sticky Table of Contents (hidden in Study Mode & Print) */}
        {!isStudyMode && (
          <aside
            aria-label="فهرست بخش‌های صفحه تمرین"
            className="no-print hidden lg:block w-72 shrink-0 sticky top-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-4 max-h-[calc(100vh-7.5rem)] overflow-y-auto"
          >
            <div className="flex items-center gap-2 pb-3 mb-3 border-b border-slate-100 dark:border-slate-800">
              <ListChecks
                className="w-4 h-4 text-teal-700 dark:text-teal-400"
                aria-hidden="true"
              />
              <h2 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                فهرست ۲۰ بخش تمرین
              </h2>
            </div>
            <ol className="space-y-1 text-xs">
              {PRACTICAL_TASK_TEMPLATE_SECTIONS.map((sec) => (
                <li key={sec.anchorId}>
                  <a
                    href={`#${sec.anchorId}`}
                    className="flex items-baseline gap-2 px-2.5 py-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-[#0F2544] dark:hover:text-teal-300 transition-colors"
                  >
                    <span className="tabular-nums text-slate-400 dark:text-slate-500 w-5 shrink-0">
                      {toPersianDigits(sec.number)}.
                    </span>
                    <span className="truncate">{sec.titleFa}</span>
                  </a>
                </li>
              ))}
            </ol>
          </aside>
        )}
      </div>

      <ConfirmDialog
        open={confirmDeleteNote}
        title="حذف یادداشت شخصی"
        description="آیا مطمئن هستید که می‌خواهید یادداشت ثبت‌شده برای این صفحه را حذف کنید؟"
        confirmLabel="بله، حذف شود"
        onConfirm={() => {
          if (noteStorageId) {
            deleteTaskNote(noteStorageId);
            setNoteDraft('');
          }
          setConfirmDeleteNote(false);
        }}
        onCancel={() => setConfirmDeleteNote(false)}
      />
    </div>
  );
};
