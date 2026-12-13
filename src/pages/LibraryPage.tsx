import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FlaskConical,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  RotateCcw,
  Search,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';
import {
  ATLAS_ITEMS,
  CATEGORIES,
  COMPETENCIES,
  EDUCATIONAL_IMAGES,
  GLOSSARY_TERMS,
  INSTRUMENTS,
  KNOWLEDGE_QUESTIONS,
  LEARNING_PATHS,
  MATERIALS,
  PRACTICAL_TASKS,
  REFERENCES,
  defaultContentRepository,
  getAllGlossaryTerms,
  getAllInstruments,
  getAllMaterials,
  getAllQuestions,
  getCategoryById,
  getReferencesByIds,
  getTaskById,
} from '@/src/data';
import type { KnowledgeQuestionType } from '@/src/types/content';
import {
  exportAuditReportJson,
  exportAuditTasksCsv,
  validateContentDataset,
} from '@/src/utils/contentValidator';
import {
  getContentStatusLabel,
  getVerificationStatusLabel,
  matchesPersianQuery,
  toPersianDigits,
} from '@/src/utils/persian';
import { ConfirmDialog } from '@/src/components/common/ConfirmDialog';
import { EmptyState } from '@/src/components/common/EmptyState';
import { ReferenceList } from '@/src/components/educational/ReferenceList';
import { KnowledgeCheckSection } from '@/src/components/tasks/KnowledgeCheckSection';

type LibraryTab =
  | 'instruments'
  | 'materials'
  | 'glossary'
  | 'questions'
  | 'references'
  | 'audit';

const QUESTION_TYPE_FILTERS: { value: 'all' | KnowledgeQuestionType; label: string }[] = [
  { value: 'all', label: 'همه انواع پرسش (۱۴ نوع)' },
  { value: 'multiple-choice', label: 'چندگزینه‌ای مفهومی' },
  { value: 'true-false', label: 'درست / نادرست' },
  { value: 'fill-blank', label: 'تکمیل جای خالی' },
  { value: 'image-identification', label: 'شناسایی تصویر' },
  { value: 'label-identification', label: 'شناسایی برچسب و نشانه' },
  { value: 'instrument-identification', label: 'شناسایی ابزار' },
  { value: 'material-classification', label: 'طبقه‌بندی مواد دندانی' },
  { value: 'anatomy-identification', label: 'شناسایی آناتومی دندان' },
  { value: 'sequence-understanding', label: 'توالی و ترتیب مراحل' },
  { value: 'matching', label: 'تطبیق مفهومی' },
  { value: 'error-recognition', label: 'تشخیص خطا' },
  { value: 'comparison', label: 'مقایسه ساختاری' },
  { value: 'scenario', label: 'سناریوی پره‌کلینیک' },
  { value: 'short-answer', label: 'پاسخ کوتاه' },
];

const PAGE_BATCH_SIZE = 24;

export const LibraryPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { state, resetQuizProgress } = useAppState();

  const rawTab = searchParams.get('tab');
  const isValidTab = (t: string | null): t is LibraryTab =>
    t === 'instruments' ||
    t === 'materials' ||
    t === 'glossary' ||
    t === 'questions' ||
    t === 'references' ||
    t === 'audit';

  const initialTab: LibraryTab = isValidTab(rawTab) ? rawTab : 'instruments';
  const selectedSlug = searchParams.get('item') ?? '';
  const initialQuery = searchParams.get('q') ?? '';
  const initialCat = searchParams.get('cat') ?? 'all';

  const [activeTab, setActiveTab] = useState<LibraryTab>(initialTab);
  const [query, setQuery] = useState(initialQuery);
  const [categoryFilter, setCategoryFilter] = useState<string>(initialCat);
  const [questionTypeFilter, setQuestionTypeFilter] = useState<
    'all' | KnowledgeQuestionType
  >('all');
  const [visibleQuestionCount, setVisibleQuestionCount] = useState(PAGE_BATCH_SIZE);
  const [confirmResetQuiz, setConfirmResetQuiz] = useState(false);

  useEffect(() => {
    const t = searchParams.get('tab');
    if (isValidTab(t)) {
      setActiveTab(t);
    }
    const qParam = searchParams.get('q');
    if (qParam !== null) {
      setQuery(qParam);
    }
    const catParam = searchParams.get('cat');
    if (catParam !== null) {
      setCategoryFilter(catParam);
    }
  }, [searchParams]);

  useEffect(() => {
    setVisibleQuestionCount(PAGE_BATCH_SIZE);
  }, [categoryFilter, questionTypeFilter, query]);

  const switchTab = (tab: LibraryTab) => {
    setActiveTab(tab);
    const next = new URLSearchParams(searchParams);
    next.set('tab', tab);
    next.delete('item');
    setSearchParams(next, { replace: true });
  };

  const allInstruments = getAllInstruments();
  const allMaterials = getAllMaterials();
  const allGlossary = getAllGlossaryTerms();
  const allQuestions = getAllQuestions();

  const filteredInstruments = useMemo(() => {
    return allInstruments.filter((inst) => {
      if (
        categoryFilter !== 'all' &&
        !inst.relatedCategoryIds.includes(categoryFilter)
      ) {
        return false;
      }
      if (!query.trim()) return true;
      return (
        matchesPersianQuery(inst.nameFa, query) ||
        matchesPersianQuery(inst.nameEn, query) ||
        matchesPersianQuery(inst.categoryFa, query) ||
        matchesPersianQuery(inst.identificationDescriptionFa, query) ||
        matchesPersianQuery(inst.educationalPurposeFa, query) ||
        (inst.keywords ?? []).some((kw) => matchesPersianQuery(kw, query))
      );
    });
  }, [allInstruments, categoryFilter, query]);

  const filteredMaterials = useMemo(() => {
    return allMaterials.filter((mat) => {
      if (
        categoryFilter !== 'all' &&
        !mat.relatedCategoryIds.includes(categoryFilter)
      ) {
        return false;
      }
      if (!query.trim()) return true;
      return (
        matchesPersianQuery(mat.nameFa, query) ||
        matchesPersianQuery(mat.nameEn, query) ||
        matchesPersianQuery(mat.classificationFa, query) ||
        (mat.compositionFa ? matchesPersianQuery(mat.compositionFa, query) : false) ||
        mat.physicalPropertiesFa.some((p) => matchesPersianQuery(p, query)) ||
        mat.educationalApplicationsFa.some((a) => matchesPersianQuery(a, query)) ||
        (mat.keywords ?? []).some((kw) => matchesPersianQuery(kw, query))
      );
    });
  }, [allMaterials, categoryFilter, query]);

  const filteredGlossary = useMemo(() => {
    return allGlossary.filter((entry) => {
      if (categoryFilter !== 'all' && entry.categoryId !== categoryFilter) {
        return false;
      }
      if (!query.trim()) return true;
      return (
        matchesPersianQuery(entry.termFa, query) ||
        matchesPersianQuery(entry.termEn, query) ||
        (entry.abbreviation ? matchesPersianQuery(entry.abbreviation, query) : false) ||
        matchesPersianQuery(entry.definitionFa, query) ||
        (entry.synonymsFa ?? []).some((s) => matchesPersianQuery(s, query)) ||
        (entry.synonymsEn ?? []).some((s) => matchesPersianQuery(s, query))
      );
    });
  }, [allGlossary, categoryFilter, query]);

  const filteredQuestions = useMemo(() => {
    return allQuestions.filter((q) => {
      if (selectedSlug && q.id === selectedSlug && !query.trim() && categoryFilter === 'all') {
        return true;
      }
      if (categoryFilter !== 'all' && q.categoryId !== categoryFilter) {
        return false;
      }
      if (questionTypeFilter !== 'all' && q.questionType !== questionTypeFilter) {
        return false;
      }
      if (!query.trim()) return true;
      return (
        matchesPersianQuery(q.id, query) ||
        matchesPersianQuery(q.promptFa, query) ||
        (q.promptEn ? matchesPersianQuery(q.promptEn, query) : false) ||
        matchesPersianQuery(q.correctAnswer, query) ||
        matchesPersianQuery(q.explanationFa, query) ||
        (q.options ?? []).some((opt) => matchesPersianQuery(opt, query))
      );
    });
  }, [allQuestions, categoryFilter, questionTypeFilter, query, selectedSlug]);

  const displayedQuestions = useMemo(() => {
    if (selectedSlug && filteredQuestions.some((q) => q.id === selectedSlug)) {
      const target = filteredQuestions.find((q) => q.id === selectedSlug)!;
      const others = filteredQuestions
        .filter((q) => q.id !== selectedSlug)
        .slice(0, Math.max(0, visibleQuestionCount - 1));
      return [target, ...others];
    }
    return filteredQuestions.slice(0, visibleQuestionCount);
  }, [filteredQuestions, selectedSlug, visibleQuestionCount]);

  const filteredReferences = useMemo(() => {
    if (!query.trim()) return REFERENCES;
    return REFERENCES.filter(
      (ref) =>
        matchesPersianQuery(ref.title, query) ||
        ref.authors.some((a) => matchesPersianQuery(a, query)) ||
        matchesPersianQuery(ref.publisher, query) ||
        (ref.chapter ? matchesPersianQuery(ref.chapter, query) : false)
    );
  }, [query]);

  const auditReport = useMemo(
    () =>
      validateContentDataset({
        categories: CATEGORIES,
        tasks: PRACTICAL_TASKS,
        references: REFERENCES,
        images: EDUCATIONAL_IMAGES,
        instruments: INSTRUMENTS,
        materials: MATERIALS,
        glossaryTerms: GLOSSARY_TERMS,
        questions: KNOWLEDGE_QUESTIONS,
        competencies: COMPETENCIES,
        learningPaths: LEARNING_PATHS,
        atlasItems: ATLAS_ITEMS,
      }),
    []
  );

  const downloadAuditFile = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const imageAuditStats = useMemo(() => {
    const pathCounts = new Map<string, number>();
    const licenseCounts = new Map<string, number>();
    let originalDiagrams = 0;
    let wikimediaOrExternalAdapted = 0;

    for (const img of EDUCATIONAL_IMAGES) {
      pathCounts.set(img.localPath, (pathCounts.get(img.localPath) ?? 0) + 1);
      licenseCounts.set(img.license, (licenseCounts.get(img.license) ?? 0) + 1);
      if (img.modificationStatus === 'original-diagram') {
        originalDiagrams += 1;
      } else {
        wikimediaOrExternalAdapted += 1;
      }
    }

    const duplicatePaths = Array.from(pathCounts.values()).filter((c) => c > 1).length;
    return {
      total: EDUCATIONAL_IMAGES.length,
      originalDiagrams,
      wikimediaOrExternalAdapted,
      duplicatePaths,
      licenseBreakdown: Array.from(licenseCounts.entries()).sort((a, b) => b[1] - a[1]),
    };
  }, []);

  const quizStats = useMemo(() => {
    const entries = Object.entries(state.quizAnswers ?? {});
    const answered = entries.length;
    const correct = entries.filter(([, val]) => val.isCorrect).length;
    const percent = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    return { answered, correct, percent };
  }, [state.quizAnswers]);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums flex-wrap">
          <span>مرجع جامع آزمایشگاهی</span>
          <span aria-hidden="true">·</span>
          <span>{toPersianDigits(allInstruments.length)} ابزار</span>
          <span aria-hidden="true">·</span>
          <span>{toPersianDigits(allMaterials.length)} ماده دندانی</span>
          <span aria-hidden="true">·</span>
          <span>{toPersianDigits(allGlossary.length)} اصطلاح</span>
          <span aria-hidden="true">·</span>
          <span>{toPersianDigits(allQuestions.length)} پرسش</span>
          <span aria-hidden="true">·</span>
          <span>{toPersianDigits(REFERENCES.length)} منبع معتبر</span>
        </div>
        <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
          کتابخانه ابزارها، مواد، واژه‌نامه، آزمون و ممیزی محتوا
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          شناخت ابزارهای دستی و چرخشی، مواد مصرفی پره‌کلینیک، واژه‌نامه تخصصی دوزبانه، بانک پرسش خودارزیابی، منابع علمی مستند و گزارش زنده سلامت کل مجموعه.
        </p>
      </header>

      {/* 6 Navigation Tabs */}
      <div
        className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-slate-200/70 dark:bg-slate-800/80 w-fit max-w-full"
        role="tablist"
        aria-label="بخش‌های کتابخانه آزمایشگاهی"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'instruments'}
          onClick={() => switchTab('instruments')}
          className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
            activeTab === 'instruments'
              ? 'bg-white dark:bg-[#101E33] text-[#0F2544] dark:text-teal-300 shadow-xs'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Wrench className="w-4 h-4" aria-hidden="true" />
          <span>ابزارها ({toPersianDigits(allInstruments.length)})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'materials'}
          onClick={() => switchTab('materials')}
          className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
            activeTab === 'materials'
              ? 'bg-white dark:bg-[#101E33] text-[#0F2544] dark:text-teal-300 shadow-xs'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <FlaskConical className="w-4 h-4" aria-hidden="true" />
          <span>مواد مصرفی ({toPersianDigits(allMaterials.length)})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'glossary'}
          onClick={() => switchTab('glossary')}
          className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
            activeTab === 'glossary'
              ? 'bg-white dark:bg-[#101E33] text-[#0F2544] dark:text-teal-300 shadow-xs'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <BookMarked className="w-4 h-4" aria-hidden="true" />
          <span>واژه‌نامه ({toPersianDigits(allGlossary.length)})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'questions'}
          onClick={() => switchTab('questions')}
          className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
            activeTab === 'questions'
              ? 'bg-white dark:bg-[#101E33] text-[#0F2544] dark:text-teal-300 shadow-xs'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <HelpCircle className="w-4 h-4" aria-hidden="true" />
          <span>بانک پرسش ({toPersianDigits(allQuestions.length)})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'references'}
          onClick={() => switchTab('references')}
          className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
            activeTab === 'references'
              ? 'bg-white dark:bg-[#101E33] text-[#0F2544] dark:text-teal-300 shadow-xs'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <BookOpen className="w-4 h-4" aria-hidden="true" />
          <span>منابع علمی ({toPersianDigits(REFERENCES.length)})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'audit'}
          onClick={() => switchTab('audit')}
          className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
            activeTab === 'audit'
              ? 'bg-white dark:bg-[#101E33] text-[#0F2544] dark:text-teal-300 shadow-xs'
              : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          <span>ممیزی جامع و تصاویر</span>
        </button>
      </div>

      {/* Filter bar (shown for all tabs except audit) */}
      {activeTab !== 'audit' && (
        <div className="flex flex-col sm:flex-row gap-3 flex-wrap">
          <div className="relative flex-1 min-w-[240px] max-w-md">
            <Search
              className="w-4 h-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                activeTab === 'instruments'
                  ? 'جستجوی نام فارسی یا انگلیسی ابزار (مثلاً رابردم، کورت، بردز-بیک)...'
                  : activeTab === 'materials'
                    ? 'جستجوی نام یا کاربرد ماده (مثلاً آلژینات، کامپوزیت، گوتاپرکا)...'
                    : activeTab === 'glossary'
                      ? 'جستجوی اصطلاح فارسی، انگلیسی یا مخفف (مثلاً C-Factor، CEJ، فینیش لاین)...'
                      : activeTab === 'questions'
                        ? 'جستجو در صورت سوال، گزینه‌ها یا تحلیل علمی...'
                        : 'جستجو در عنوان کتاب، نویسنده یا ناشر...'
              }
              aria-label="فیلتر کتابخانه"
              className="w-full h-11 ps-9 pe-3 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#101E33] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
            />
          </div>

          {activeTab !== 'references' && (
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="فیلتر بر اساس بخش فانتوم"
              className="h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#101E33] text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
            >
              <option value="all">همه ۱۴ بخش فانتوم</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.titleFa}
                </option>
              ))}
            </select>
          )}

          {activeTab === 'questions' && (
            <select
              value={questionTypeFilter}
              onChange={(e) =>
                setQuestionTypeFilter(e.target.value as 'all' | KnowledgeQuestionType)
              }
              aria-label="فیلتر بر اساس نوع پرسش"
              className="h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-[#101E33] text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600"
            >
              {QUESTION_TYPE_FILTERS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          )}
        </div>
      )}

      {/* TAB 1: INSTRUMENTS */}
      {activeTab === 'instruments' && (
        <section className="space-y-4">
          {filteredInstruments.length === 0 ? (
            <EmptyState
              icon={Wrench}
              title="ابزاری با این فیلتر یافت نشد"
              description="عبارت جستجو را ساده‌تر کنید یا فیلتر بخش فانتوم را روی «همه ۱۴ بخش فانتوم» قرار دهید."
              actionLabel="پاک کردن فیلترها"
              onAction={() => {
                setQuery('');
                setCategoryFilter('all');
              }}
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredInstruments.map((inst) => {
                const isHighlighted = selectedSlug === inst.slug;
                const primaryImage = inst.imageIds[0]
                  ? defaultContentRepository.getImageById(inst.imageIds[0])
                  : undefined;
                const linkedTasks = inst.relatedTaskIds
                  .map((id) => getTaskById(id))
                  .filter((t): t is NonNullable<typeof t> => Boolean(t));
                const refs = getReferencesByIds(inst.referenceIds);

                return (
                  <article
                    key={inst.id}
                    id={`inst-${inst.slug}`}
                    className={`rounded-2xl border bg-white dark:bg-[#101E33] p-5 flex flex-col justify-between gap-4 transition-colors ${
                      isHighlighted
                        ? 'border-teal-600 ring-2 ring-teal-500/20'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="text-xs font-medium text-teal-700 dark:text-teal-400">
                            {inst.categoryFa}
                          </div>
                          <h2 className="text-base font-bold text-[#0F2544] dark:text-white">
                            {inst.nameFa}
                          </h2>
                          <p
                            dir="ltr"
                            className="text-xs text-slate-500 dark:text-slate-400 text-end"
                          >
                            {inst.nameEn}
                          </p>
                        </div>

                        {primaryImage && (
                          <div className="w-20 h-20 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 overflow-hidden shrink-0">
                            <img
                              src={primaryImage.localPath}
                              alt={primaryImage.altFa}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className={`w-full h-full ${
                                primaryImage.imageType === 'diagram' ||
                                primaryImage.localPath.endsWith('.svg')
                                  ? 'object-contain bg-white p-1'
                                  : 'object-cover'
                              }`}
                            />
                          </div>
                        )}
                      </div>

                      <div className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        <p>
                          <span className="font-semibold text-slate-900 dark:text-slate-100">
                            مشخصات ظاهری:
                          </span>{' '}
                          {inst.identificationDescriptionFa}
                        </p>
                        <p>
                          <span className="font-semibold text-slate-900 dark:text-slate-100">
                            کاربرد آموزشی در فانتوم:
                          </span>{' '}
                          {inst.educationalPurposeFa}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 space-y-2.5">
                      {linkedTasks.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            تمرین‌های مرتبط:
                          </span>
                          {linkedTasks.map((t) => (
                            <Link
                              key={t.id}
                              to={`/tasks/${t.slug}`}
                              className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0F2544] dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/60 transition-colors"
                            >
                              {t.titleFa}
                            </Link>
                          ))}
                        </div>
                      )}

                      {refs.length > 0 && (
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          مرجع: {refs.map((r) => `${r.title} (${r.edition})`).join(' · ')}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 2: MATERIALS */}
      {activeTab === 'materials' && (
        <section className="space-y-4">
          {filteredMaterials.length === 0 ? (
            <EmptyState
              icon={FlaskConical}
              title="ماده مصرفی با این فیلتر یافت نشد"
              description="عبارت جستجو را تغییر دهید یا فیلتر بخش را بازنشانی کنید."
              actionLabel="پاک کردن فیلترها"
              onAction={() => {
                setQuery('');
                setCategoryFilter('all');
              }}
            />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredMaterials.map((mat) => {
                const isHighlighted = selectedSlug === mat.slug;
                const primaryImage = mat.imageIds[0]
                  ? defaultContentRepository.getImageById(mat.imageIds[0])
                  : undefined;
                const linkedTasks = mat.relatedTaskIds
                  .map((id) => getTaskById(id))
                  .filter((t): t is NonNullable<typeof t> => Boolean(t));
                const refs = getReferencesByIds(mat.referenceIds);

                return (
                  <article
                    key={mat.id}
                    id={`mat-${mat.slug}`}
                    className={`rounded-2xl border bg-white dark:bg-[#101E33] p-5 flex flex-col justify-between gap-4 transition-colors ${
                      isHighlighted
                        ? 'border-teal-600 ring-2 ring-teal-500/20'
                        : 'border-slate-200 dark:border-slate-800'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="text-xs font-medium text-teal-700 dark:text-teal-400">
                            {mat.classificationFa}
                          </div>
                          <h2 className="text-base font-bold text-[#0F2544] dark:text-white">
                            {mat.nameFa}
                          </h2>
                          <p
                            dir="ltr"
                            className="text-xs text-slate-500 dark:text-slate-400 text-end"
                          >
                            {mat.nameEn}
                          </p>
                        </div>

                        {primaryImage && (
                          <div className="w-20 h-20 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 overflow-hidden shrink-0">
                            <img
                              src={primaryImage.localPath}
                              alt={primaryImage.altFa}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className={`w-full h-full ${
                                primaryImage.imageType === 'diagram' ||
                                primaryImage.localPath.endsWith('.svg')
                                  ? 'object-contain bg-white p-1'
                                  : 'object-cover'
                              }`}
                            />
                          </div>
                        )}
                      </div>

                      {mat.compositionFa && (
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          <span className="font-semibold text-slate-900 dark:text-slate-100">
                            ترکیب و ساختار:
                          </span>{' '}
                          {mat.compositionFa}
                        </p>
                      )}

                      {mat.physicalPropertiesFa.length > 0 && (
                        <div className="space-y-1">
                          <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                            ویژگی‌های فیزیکی و کارکردی:
                          </div>
                          <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc list-inside">
                            {mat.physicalPropertiesFa.map((prop, idx) => (
                              <li key={idx}>{prop}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {mat.educationalApplicationsFa.length > 0 && (
                        <div className="space-y-1">
                          <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                            کاربردهای آزمایشگاهی:
                          </div>
                          <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc list-inside">
                            {mat.educationalApplicationsFa.map((app, idx) => (
                              <li key={idx}>{app}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {mat.handlingAndStorageFa && (
                        <p className="text-xs text-teal-800 dark:text-teal-300 bg-teal-50/70 dark:bg-teal-950/30 rounded-xl px-3 py-2 leading-relaxed">
                          <span className="font-semibold">نکته نگهداری و کاربری:</span>{' '}
                          {mat.handlingAndStorageFa}
                        </p>
                      )}
                    </div>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 space-y-2">
                      {linkedTasks.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                            تمرین‌های مرتبط:
                          </span>
                          {linkedTasks.map((t) => (
                            <Link
                              key={t.id}
                              to={`/tasks/${t.slug}`}
                              className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0F2544] dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/60 transition-colors"
                            >
                              {t.titleFa}
                            </Link>
                          ))}
                        </div>
                      )}

                      {refs.length > 0 && (
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          مرجع: {refs.map((r) => `${r.title} (${r.edition})`).join(' · ')}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 3: BILINGUAL GLOSSARY */}
      {activeTab === 'glossary' && (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span>
              نمایش {toPersianDigits(filteredGlossary.length)} اصطلاح از مجموع{' '}
              {toPersianDigits(allGlossary.length)} مدخل واژه‌نامه دوزبانه
            </span>
          </div>

          {filteredGlossary.length === 0 ? (
            <EmptyState
              icon={BookMarked}
              title="اصطلاحی با این جستجو یافت نشد"
              description="واژه فارسی، انگلیسی یا مخفف دیگری وارد کنید یا فیلتر بخش فانتوم را بازنشانی نمایید."
              actionLabel="نمایش همه اصطلاحات"
              onAction={() => {
                setQuery('');
                setCategoryFilter('all');
              }}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {filteredGlossary.map((entry) => {
                const cat = getCategoryById(entry.categoryId);
                const linkedTasks = entry.relatedTaskIds
                  .map((id) => getTaskById(id))
                  .filter((t): t is NonNullable<typeof t> => Boolean(t));

                return (
                  <article
                    key={entry.id}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-[11px] font-medium text-teal-700 dark:text-teal-400">
                            {cat?.titleFa ?? entry.categoryId}
                          </div>
                          <h2 className="text-sm sm:text-base font-bold text-[#0F2544] dark:text-white">
                            {entry.termFa}
                            {entry.abbreviation && (
                              <span
                                dir="ltr"
                                className="ms-2 text-xs font-semibold text-slate-500 dark:text-slate-400"
                              >
                                ({entry.abbreviation})
                              </span>
                            )}
                          </h2>
                        </div>
                        <span
                          dir="ltr"
                          className="text-xs font-semibold text-teal-700 dark:text-teal-300 text-end shrink-0"
                        >
                          {entry.termEn}
                        </span>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {entry.definitionFa}
                      </p>
                    </div>

                    {linkedTasks.length > 0 && (
                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center gap-1.5">
                        {linkedTasks.map((t) => (
                          <Link
                            key={t.id}
                            to={`/tasks/${t.slug}`}
                            className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0F2544] dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/60 transition-colors"
                          >
                            {t.titleFa}
                          </Link>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* TAB 4: KNOWLEDGE-CHECK QUESTION BANK */}
      {activeTab === 'questions' && (
        <section className="space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-sm font-bold text-[#0F2544] dark:text-white">
                کارنامه خودارزیابی محلی دانشجو
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                پاسخ داده‌شده: {toPersianDigits(quizStats.answered)} از{' '}
                {toPersianDigits(allQuestions.length)} پرسش · صحیح:{' '}
                <span className="font-semibold text-teal-700 dark:text-teal-400">
                  {toPersianDigits(quizStats.correct)} ({toPersianDigits(quizStats.percent)}٪)
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                to="/exams"
                className="min-h-[40px] px-4 py-2 rounded-xl bg-[#0F2544] dark:bg-teal-600 text-white text-xs font-semibold hover:bg-[#17345E] dark:hover:bg-teal-500 inline-flex items-center gap-1.5"
              >
                <ClipboardCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>شروع آزمون زمان‌دار در شبیه‌ساز</span>
              </Link>
              {quizStats.answered > 0 && (
                <button
                  type="button"
                  onClick={() => setConfirmResetQuiz(true)}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>بازنشانی پاسخ‌های آزمون</span>
                </button>
              )}
            </div>
          </div>

          {filteredQuestions.length === 0 ? (
            <EmptyState
              icon={HelpCircle}
              title="پرسشی با این فیلتر یافت نشد"
              description="بخش فانتوم، نوع پرسش یا عبارت جستجو را تغییر دهید."
              actionLabel="پاک کردن فیلترها"
              onAction={() => {
                setQuery('');
                setCategoryFilter('all');
                setQuestionTypeFilter('all');
              }}
            />
          ) : (
            <div className="space-y-4">
              <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                نمایش {toPersianDigits(displayedQuestions.length)} از{' '}
                {toPersianDigits(filteredQuestions.length)} پرسش منطبق
              </div>

              <KnowledgeCheckSection
                questions={displayedQuestions}
                highlightedQuestionId={selectedSlug || undefined}
              />

              {displayedQuestions.length < filteredQuestions.length && (
                <div className="flex justify-center pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleQuestionCount((prev) => prev + PAGE_BATCH_SIZE)
                    }
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0F2544] dark:bg-teal-600 text-white text-xs sm:text-sm font-semibold hover:bg-[#17345E] dark:hover:bg-teal-500 transition-colors"
                  >
                    نمایش پرسش‌های بیشتر ({toPersianDigits(filteredQuestions.length - displayedQuestions.length)} مورد باقی‌مانده)
                  </button>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* TAB 5: SCIENTIFIC REFERENCES */}
      {activeTab === 'references' && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                فهرست کامل منابع علمی و کتب مرجع بررسی‌شده
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                تمامی تمرین‌های عملی فانتوم‌یار مستقیماً به این کتب مرجع بین‌المللی، راهنماهای رسمی CDC/ADA/AAPD و مقالات Open Access متصل هستند.
              </p>
            </div>
            <span className="text-xs font-semibold tabular-nums text-teal-700 dark:text-teal-400">
              {toPersianDigits(filteredReferences.length)} منبع
            </span>
          </div>

          <ReferenceList
            references={filteredReferences}
            emptyMessage="منبعی مطابق جستجوی شما یافت نشد."
          />
        </section>
      )}

      {/* TAB 6: CONTENT & VISUAL ASSET AUDIT */}
      {activeTab === 'audit' && (
        <section className="space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 sm:p-6 space-y-5">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="space-y-1">
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  گزارش زنده سلامت ساختار داده، منابع و دارایی‌های تصویری
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  این گزارش در لحظه تمام بخش‌ها، تمرین‌ها، تصاویر محلی، ابزارها، مواد، واژه‌نامه، بانک پرسش و ارجاعات کتابخانه‌ای را اعتبارسنجی می‌کند.
                </p>
              </div>
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold ${
                  auditReport.isValid && auditReport.warnings.length === 0
                    ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300'
                    : 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>
                  {auditReport.isValid && auditReport.warnings.length === 0
                    ? 'یکپارچگی ارجاعات ۱۰۰٪ سالم (۰ خطا · ۰ هشدار)'
                    : `${toPersianDigits(auditReport.errors.length)} خطا · ${toPersianDigits(auditReport.warnings.length)} هشدار`}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">بخش‌های فانتوم</div>
                <div className="mt-1 text-lg font-bold tabular-nums text-[#0F2544] dark:text-white">
                  {toPersianDigits(auditReport.stats.categories)}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">تمرین‌های عملی</div>
                <div className="mt-1 text-lg font-bold tabular-nums text-teal-700 dark:text-teal-400">
                  {toPersianDigits(auditReport.stats.tasks)}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">مراحل گام‌به‌گام</div>
                <div className="mt-1 text-lg font-bold tabular-nums text-slate-900 dark:text-white">
                  {toPersianDigits(auditReport.stats.steps)}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">تصاویر محلی</div>
                <div className="mt-1 text-lg font-bold tabular-nums text-slate-900 dark:text-white">
                  {toPersianDigits(auditReport.stats.images)}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">ابزارها</div>
                <div className="mt-1 text-lg font-bold tabular-nums text-slate-900 dark:text-white">
                  {toPersianDigits(auditReport.stats.instruments)}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">مواد مصرفی</div>
                <div className="mt-1 text-lg font-bold tabular-nums text-slate-900 dark:text-white">
                  {toPersianDigits(auditReport.stats.materials)}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">واژه‌نامه دوزبانه</div>
                <div className="mt-1 text-lg font-bold tabular-nums text-slate-900 dark:text-white">
                  {toPersianDigits(auditReport.stats.glossaryTerms)}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">پرسش‌ها · منابع</div>
                <div className="mt-1 text-lg font-bold tabular-nums text-slate-900 dark:text-white">
                  {toPersianDigits(auditReport.stats.questions)} ·{' '}
                  {toPersianDigits(auditReport.stats.references)}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">نماهای اطلس</div>
                <div className="mt-1 text-lg font-bold tabular-nums text-teal-700 dark:text-teal-400">
                  {toPersianDigits(auditReport.stats.atlasItems)}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">مسیرها · صلاحیت‌ها</div>
                <div className="mt-1 text-lg font-bold tabular-nums text-slate-900 dark:text-white">
                  {toPersianDigits(auditReport.stats.learningPaths)} ·{' '}
                  {toPersianDigits(auditReport.stats.competencies)}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3">
                <div className="text-[11px] text-slate-500 dark:text-slate-400">تکمیل استاندارد تمرین</div>
                <div className="mt-1 text-lg font-bold tabular-nums text-teal-700 dark:text-teal-400">
                  {toPersianDigits(auditReport.averageTaskCompletenessPercent)}٪
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 sm:col-span-2 lg:col-span-5 flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">وضعیت بازبینی تمرین‌ها:</span>{' '}
                  آماده بازبینی آموزشی: {toPersianDigits(auditReport.workflowStatusCounts['ready-for-educational-review'])} · در انتظار بازبینی علمی: {toPersianDigits(auditReport.workflowStatusCounts['needs-scientific-review'])} · تأییدشده: {toPersianDigits(auditReport.workflowStatusCounts['reviewed-for-educational-use'])}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      downloadAuditFile(
                        exportAuditReportJson(auditReport),
                        'phantomyar-audit-report.json',
                        'application/json;charset=utf-8'
                      )
                    }
                    className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#0F2544] dark:text-teal-300 hover:border-teal-500 inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>گزارش ممیزی (JSON)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      downloadAuditFile(
                        exportAuditTasksCsv(PRACTICAL_TASKS),
                        'phantomyar-tasks-audit.csv',
                        'text/csv;charset=utf-8'
                      )
                    }
                    className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#0F2544] dark:text-teal-300 hover:border-teal-500 inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>جدول کامل تمرین‌ها (CSV)</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Image License & Attribution Breakdown */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    ممیزی مجوزها و اصالت تصاویر محلی ({toPersianDigits(imageAuditStats.total)} فایل یکتا)
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                    تصاویر منابع باز و ویکی‌مدیا: {toPersianDigits(imageAuditStats.wikimediaOrExternalAdapted)} مورد · دیاگرام‌های برداری اختصاصی فانتوم‌یار: {toPersianDigits(imageAuditStats.originalDiagrams)} مورد · مسیر تکراری: {toPersianDigits(imageAuditStats.duplicatePaths)}
                  </div>
                </div>

                <a
                  href="/images/attribution-manifest.json"
                  download="phantomyar-attribution-manifest.json"
                  className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#101E33] text-xs font-semibold text-[#0F2544] dark:text-teal-300 hover:border-teal-500 inline-flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>دریافت مانیفست کامل مجوزها (JSON)</span>
                </a>
              </div>

              <div className="flex flex-wrap gap-2">
                {imageAuditStats.licenseBreakdown.map(([license, count]) => (
                  <div
                    key={license}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#101E33] text-xs text-slate-700 dark:text-slate-200 tabular-nums"
                  >
                    <span dir="ltr" className="font-semibold">
                      {license}
                    </span>
                    <span className="mx-1.5 text-slate-400">·</span>
                    <span>{toPersianDigits(count)} تصویر</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 14-Module Matrix */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  ماتریس پوشش ۱۴ بخش فانتوم
                </h3>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                همه تمرین‌ها: {getVerificationStatusLabel('source-verified')}
              </span>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {CATEGORIES.map((cat) => {
                const catTasks = defaultContentRepository.getTasksByCategoryId(cat.id);
                const catImages = defaultContentRepository.getImagesForCategory(cat.id);
                const catGlossary = defaultContentRepository.getGlossaryByCategoryId(cat.id);
                const catQuestions = defaultContentRepository.getQuestionsByCategoryId(cat.id);
                const catRefIds = new Set(catTasks.flatMap((t) => t.referenceIds));
                return (
                  <Link
                    key={cat.id}
                    to={`/modules/${cat.slug}`}
                    className="px-5 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-2 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {toPersianDigits(cat.order)}. {cat.titleFa}{' '}
                        <span dir="ltr" className="text-xs font-normal text-slate-500">
                          ({cat.titleEn})
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        وضعیت علمی: {getContentStatusLabel(cat.contentStatus)}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-300 tabular-nums shrink-0">
                      <span className="inline-flex items-center gap-1">
                        <ClipboardCheck className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
                        {toPersianDigits(catTasks.length)} تمرین
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <ImageIcon className="w-3.5 h-3.5 text-slate-400" />
                        {toPersianDigits(catImages.length)} تصویر
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <BookMarked className="w-3.5 h-3.5 text-slate-400" />
                        {toPersianDigits(catGlossary.length)} واژه
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
                        {toPersianDigits(catQuestions.length)} پرسش
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                        {toPersianDigits(catRefIds.size)} منبع
                      </span>
                      <ArrowLeft className="w-4 h-4 text-slate-400" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-teal-50/50 dark:bg-teal-950/25 p-5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              شفافیت وضعیت بررسی اساتید:
            </span>{' '}
            تمام {toPersianDigits(PRACTICAL_TASKS.length)} تمرین عملی بر پایه ویرایش‌های تاییدشده {toPersianDigits(REFERENCES.length)} منبع علمی معتبر تدوین و با {toPersianDigits(EDUCATIONAL_IMAGES.length)} تصویر محلی دارای مجوز یکپارچه شده‌اند و وضعیت «در انتظار بازبینی علمی» دارند تا اساتید هر دانشکده بتوانند مطابق سرفصل بومی خود آن‌ها را تطبیق و تایید نهایی کنند.
          </div>
        </section>
      )}

      <ConfirmDialog
        open={confirmResetQuiz}
        title="بازنشانی پاسخ‌های آزمون"
        description="آیا مطمئن هستید که می‌خواهید تمامی پاسخ‌های ثبت‌شده در بانک پرسش و خودارزیابی‌های تمرین‌ها پاک شوند؟"
        confirmLabel="بله، بازنشانی شود"
        onConfirm={() => {
          resetQuizProgress();
          setConfirmResetQuiz(false);
        }}
        onCancel={() => setConfirmResetQuiz(false)}
      />
    </div>
  );
};
