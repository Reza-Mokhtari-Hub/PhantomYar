import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Lightbulb,
  ShieldCheck,
} from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';
import { defaultContentRepository } from '@/src/services/contentRepository';
import type { EducationalStep } from '@/src/types/content';
import { toPersianDigits } from '@/src/utils/persian';
import { ImageGallery } from '@/src/components/educational/ImageGallery';
import { ReferenceList } from '@/src/components/educational/ReferenceList';

interface StepReaderProps {
  taskId: string;
  steps: EducationalStep[];
  activeStepIndex: number;
  onSelectStep: (index: number) => void;
}

export const StepReader: React.FC<StepReaderProps> = ({
  taskId,
  steps,
  activeStepIndex,
  onSelectStep,
}) => {
  const { state, toggleStepCompletion } = useAppState();
  const sortedSteps = [...steps].sort((a, b) => a.order - b.order);

  if (sortedSteps.length === 0) {
    return (
      <div className="py-3 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
        شرح دقیق هر گام همراه با ریزمرحله‌ها، تصاویر محلی و ارجاع به کتاب مرجع در مرحله بعد در این بخش نمایش داده می‌شود.
      </div>
    );
  }

  const safeIndex = Math.min(Math.max(0, activeStepIndex), sortedSteps.length - 1);
  const currentStep = sortedSteps[safeIndex];
  const completedSteps = state.completedStepIdsByTask[taskId] ?? [];
  const isCompleted = completedSteps.includes(currentStep.id);

  const stepImages = defaultContentRepository.getImagesForStep(
    taskId,
    currentStep.id
  );
  const stepReferences = defaultContentRepository.getReferencesByIds(
    currentStep.referenceIds
  );

  return (
    <div className="space-y-5">
      {/* Step Switcher Strip */}
      <div className="no-print flex items-center gap-1.5 overflow-x-auto pb-1">
        {sortedSteps.map((step, idx) => {
          const done = completedSteps.includes(step.id);
          const active = idx === safeIndex;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => onSelectStep(idx)}
              className={`min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-[#0F2544] dark:bg-teal-600 text-white'
                  : 'border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {done ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" aria-hidden="true" />
              ) : (
                <Circle className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
              )}
              <span className="tabular-nums">گام {toPersianDigits(step.order)}</span>
            </button>
          );
        })}
      </div>

      {/* Active Step Card */}
      <article className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/30 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-teal-700 dark:text-teal-400 tabular-nums">
              گام {toPersianDigits(currentStep.order)} از {toPersianDigits(sortedSteps.length)}
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
              {currentStep.titleFa}
            </h3>
            <p dir="ltr" className="text-xs text-slate-500 dark:text-slate-400 text-end">
              {currentStep.titleEn}
            </p>
          </div>

          <button
            type="button"
            onClick={() => toggleStepCompletion(taskId, currentStep.id)}
            aria-pressed={isCompleted}
            className={`no-print min-h-[44px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
              isCompleted
                ? 'bg-teal-700 text-white'
                : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#101E33] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>{isCompleted ? 'این گام تکمیل شد' : 'علامت‌گذاری تکمیل گام'}</span>
          </button>
        </div>

        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
          {currentStep.explanation}
        </p>

        {currentStep.substeps.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300">
              ریزمرحله‌های اجرا
            </h4>
            <ol className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed">
              {currentStep.substeps.map((sub, idx) => (
                <li key={idx}>{sub}</li>
              ))}
            </ol>
          </div>
        )}

        {currentStep.importantNotes.length > 0 && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-3.5 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
              <Lightbulb className="w-4 h-4 text-amber-600" aria-hidden="true" />
              <span>نکات کلیدی این مرحله</span>
            </div>
            <ul className="space-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
              {currentStep.importantNotes.map((note, idx) => (
                <li key={idx}>{note}</li>
              ))}
            </ul>
          </div>
        )}

        {currentStep.qualityChecks.length > 0 && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-3.5 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-slate-100">
              <ShieldCheck className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <span>کنترل کیفیت این گام</span>
            </div>
            <ul className="space-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
              {currentStep.qualityChecks.map((qc, idx) => (
                <li key={idx}>{qc}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Step Illustrations */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300">
            تصاویر مرتبط با این مرحله
          </h4>
          <ImageGallery
            images={stepImages}
            emptyMessage="تصویر مستند اختصاصی برای این مرحله هنوز ثبت نشده است."
          />
        </div>

        {/* Step Citations */}
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300">
            منابع علمی این مرحله
          </h4>
          <ReferenceList references={stepReferences} compact />
        </div>
      </article>

      {/* Previous / Next Step Controls */}
      <div className="no-print flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={safeIndex === 0}
          onClick={() => onSelectStep(safeIndex - 1)}
          className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none inline-flex items-center gap-2"
        >
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
          <span>مرحله قبلی</span>
        </button>

        <button
          type="button"
          disabled={safeIndex >= sortedSteps.length - 1}
          onClick={() => onSelectStep(safeIndex + 1)}
          className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0F2544] dark:bg-teal-600 text-white text-xs font-semibold hover:bg-[#17345E] dark:hover:bg-teal-500 disabled:opacity-40 disabled:pointer-events-none inline-flex items-center gap-2"
        >
          <span>مرحله بعدی</span>
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
