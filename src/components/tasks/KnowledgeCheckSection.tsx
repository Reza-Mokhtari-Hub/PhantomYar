import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  CheckCircle2,
  Eye,
  HelpCircle,
  Image as ImageIcon,
  XCircle,
} from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';
import {
  defaultContentRepository,
  getCategoryById,
  getReferencesByIds,
  getTaskById,
} from '@/src/data';
import type {
  KnowledgeCheckQuestion,
  KnowledgeQuestionType,
} from '@/src/types/content';
import { getDifficultyLabel, toPersianDigits } from '@/src/utils/persian';

interface KnowledgeCheckSectionProps {
  questions: KnowledgeCheckQuestion[];
  highlightedQuestionId?: string;
  showTaskLink?: boolean;
}

const QUESTION_TYPE_LABELS: Record<KnowledgeQuestionType, string> = {
  'multiple-choice': 'چندگزینه‌ای مفهومی',
  'true-false': 'صحیح یا غلط',
  'fill-blank': 'جای‌خالی تکمیلی',
  'image-identification': 'شناسایی تصویر و نما',
  'label-identification': 'تشخیص برچسب و نشانه',
  'instrument-identification': 'ابزارشناسی آزمایشگاهی',
  'material-classification': 'طبقه‌بندی و کاربرد مواد',
  'anatomy-identification': 'شناسایی آناتومی دندان',
  'sequence-understanding': 'توالی و اولویت گام‌ها',
  matching: 'تطبیق و هم‌ترازی',
  'error-recognition': 'تشخیص خطای آزمایشگاهی',
  'short-answer': 'پاسخ کوتاه و استدلال',
  comparison: 'مقایسه ساختاری',
  scenario: 'سناریوی پره‌کلینیک',
};

export const KnowledgeCheckSection: React.FC<KnowledgeCheckSectionProps> = ({
  questions,
  highlightedQuestionId,
  showTaskLink = true,
}) => {
  const { state, recordQuizAnswer } = useAppState();
  const [revealedShortAnswers, setRevealedShortAnswers] = useState<
    Record<string, boolean>
  >({});

  if (questions.length === 0) {
    return null;
  }

  const handleOptionSelect = (q: KnowledgeCheckQuestion, option: string, idx: number) => {
    const isCorrect =
      typeof q.correctOptionIndex === 'number'
        ? idx === q.correctOptionIndex
        : option.trim() === q.correctAnswer.trim();
    recordQuizAnswer(q.id, option, isCorrect);
  };

  return (
    <div className="space-y-4">
      {questions.map((q, index) => {
        const savedAnswer = state.quizAnswers?.[q.id];
        const linkedImage = q.relatedImageId
          ? defaultContentRepository.getImageById(q.relatedImageId)
          : undefined;
        const linkedTask = getTaskById(q.relatedTaskId);
        const linkedCategory = getCategoryById(q.categoryId);
        const refs = getReferencesByIds(q.referenceIds);
        const hasOptions = Boolean(q.options && q.options.length > 0);
        const isHighlighted = highlightedQuestionId === q.id;
        const isShortRevealed =
          Boolean(revealedShortAnswers[q.id]) || Boolean(savedAnswer);

        return (
          <article
            key={q.id}
            id={`quiz-${q.id}`}
            className={`rounded-2xl border bg-white dark:bg-[#101E33] p-5 space-y-4 transition-colors ${
              isHighlighted
                ? 'border-teal-600 ring-2 ring-teal-500/20'
                : 'border-slate-200 dark:border-slate-800'
            }`}
          >
            {/* Meta row */}
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
                <span className="inline-flex items-center gap-1 font-semibold text-[#0F2544] dark:text-teal-300 tabular-nums">
                  <HelpCircle className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
                  <span>پرسش {toPersianDigits(index + 1)}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>{QUESTION_TYPE_LABELS[q.questionType]}</span>
                <span aria-hidden="true">·</span>
                <span>{getDifficultyLabel(q.difficulty)}</span>
                {linkedCategory && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{linkedCategory.titleFa}</span>
                  </>
                )}
              </div>

              {savedAnswer && (
                <span
                  className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg ${
                    savedAnswer.isCorrect
                      ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300'
                      : 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300'
                  }`}
                >
                  {savedAnswer.isCorrect ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>پاسخ صحیح ثبت شد</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>نیاز به مرور مجدد</span>
                    </>
                  )}
                </span>
              )}
            </div>

            {/* Prompt + Optional Image */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
              <div className={linkedImage ? 'md:col-span-8 space-y-2' : 'md:col-span-12 space-y-2'}>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                  {q.promptFa}
                </h3>
                {q.promptEn && (
                  <p dir="ltr" className="text-xs text-slate-500 dark:text-slate-400 text-end">
                    {q.promptEn}
                  </p>
                )}
              </div>

              {linkedImage && (
                <figure className="md:col-span-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 overflow-hidden">
                  <div className="aspect-video w-full overflow-hidden">
                    <img
                      src={linkedImage.localPath}
                      alt={linkedImage.altFa}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={`w-full h-full ${
                        linkedImage.imageType === 'diagram' ||
                        linkedImage.localPath.endsWith('.svg')
                          ? 'object-contain bg-white p-1.5'
                          : 'object-cover'
                      }`}
                    />
                  </div>
                  <figcaption className="px-2.5 py-1.5 text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5 border-t border-slate-100 dark:border-slate-800">
                    <ImageIcon className="w-3 h-3 shrink-0" aria-hidden="true" />
                    <span className="truncate">{linkedImage.altFa}</span>
                  </figcaption>
                </figure>
              )}
            </div>

            {/* Interactive Options or Self-Check Short Answer */}
            {hasOptions ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options!.map((opt, optIdx) => {
                  const isSelected = savedAnswer?.selectedAnswer === opt;
                  const isCorrectOpt =
                    typeof q.correctOptionIndex === 'number'
                      ? optIdx === q.correctOptionIndex
                      : opt.trim() === q.correctAnswer.trim();

                  let btnClass =
                    'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-900/40 text-slate-800 dark:text-slate-200 hover:border-teal-500';
                  if (savedAnswer) {
                    if (isCorrectOpt) {
                      btnClass =
                        'border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-teal-900 dark:text-teal-200 font-semibold';
                    } else if (isSelected && !savedAnswer.isCorrect) {
                      btnClass =
                        'border-red-400 dark:border-red-700 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200';
                    } else {
                      btnClass =
                        'border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/20 text-slate-500 dark:text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleOptionSelect(q, opt, optIdx)}
                      className={`min-h-[44px] px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm text-start flex items-start gap-2.5 transition-colors ${btnClass}`}
                    >
                      <span className="w-5 h-5 rounded-md border border-current/30 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                        {toPersianDigits(optIdx + 1)}
                      </span>
                      <span className="leading-relaxed">{opt}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-3">
                {!isShortRevealed ? (
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedShortAnswers((prev) => ({ ...prev, [q.id]: true }))
                    }
                    className="min-h-[44px] px-4 py-2 rounded-xl border border-teal-600 text-xs sm:text-sm font-semibold text-teal-800 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/40 inline-flex items-center gap-2 transition-colors"
                  >
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    <span>نمایش پاسخ نمونه و خودارزیابی</span>
                  </button>
                ) : (
                  <div className="rounded-xl border border-teal-200 dark:border-teal-900/60 bg-teal-50/60 dark:bg-teal-950/30 p-3.5 space-y-2.5">
                    <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                      <span className="font-bold text-teal-900 dark:text-teal-300">
                        پاسخ مرجع:
                      </span>{' '}
                      {q.correctAnswer}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => recordQuizAnswer(q.id, q.correctAnswer, true)}
                        className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                          savedAnswer?.isCorrect
                            ? 'bg-teal-700 text-white'
                            : 'bg-white dark:bg-[#101E33] border border-teal-600 text-teal-800 dark:text-teal-300 hover:bg-teal-100/70'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>تسلط کامل · پاسخ من درست بود</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => recordQuizAnswer(q.id, 'needs-review', false)}
                        className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                          savedAnswer && !savedAnswer.isCorrect
                            ? 'bg-amber-600 text-white'
                            : 'bg-white dark:bg-[#101E33] border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>ثبت برای مرور مجدد</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Explanation & Citation (shown once answered or short-answer revealed) */}
            {(savedAnswer || isShortRevealed) && (
              <div className="rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 p-3.5 space-y-2">
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <span className="font-semibold text-[#0F2544] dark:text-teal-300">
                    تحلیل علمی:
                  </span>{' '}
                  {q.explanationFa}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {refs.length > 0 && (
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        منبع: {refs.map((r) => `${r.title} (${r.edition})`).join(' · ')}
                      </span>
                    </span>
                  )}
                  {showTaskLink && linkedTask && (
                    <Link
                      to={`/tasks/${linkedTask.slug}`}
                      className="font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                    >
                      مرور تمرین مرتبط: {linkedTask.titleFa}
                    </Link>
                  )}
                </div>
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
};
