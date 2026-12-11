import React from 'react';
import { Bookmark, BookOpen, ExternalLink } from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';
import type { Reference } from '@/src/types/content';
import { getVerificationStatusLabel, toPersianDigits } from '@/src/utils/persian';

interface ReferenceListProps {
  references: Reference[];
  emptyMessage?: string;
  compact?: boolean;
}

export const ReferenceList: React.FC<ReferenceListProps> = ({
  references,
  emptyMessage = 'منبع علمی این بخش هنوز ثبت نشده است.',
  compact = false,
}) => {
  const { isReferenceSaved, toggleSavedReference } = useAppState();

  if (references.length === 0) {
    return (
      <div className="py-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
        {emptyMessage}
      </div>
    );
  }

  return (
    <ul className={compact ? 'space-y-2' : 'space-y-3'}>
      {references.map((ref) => {
        const saved = isReferenceSaved(ref.id);
        const isVerified =
          ref.verificationStatus === 'source-verified' ||
          ref.verificationStatus === 'faculty-reviewed';

        return (
          <li
            key={ref.id}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 p-3.5 sm:p-4 space-y-1.5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5 min-w-0">
                <BookOpen
                  className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div className="min-w-0 space-y-1">
                  <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                    {ref.title}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {ref.authors.join('، ')}
                    <span aria-hidden="true"> · </span>
                    <span>{ref.publisher}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="tabular-nums">{toPersianDigits(ref.publicationYear)}</span>
                    {ref.edition && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span>ویرایش {ref.edition}</span>
                      </>
                    )}
                    {ref.chapter && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span>فصل {ref.chapter}</span>
                      </>
                    )}
                    {ref.pageRange && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span className="tabular-nums">صفحات {ref.pageRange}</span>
                      </>
                    )}
                  </div>
                  {(ref.isbn || ref.doi) && (
                    <div dir="ltr" className="text-[11px] text-slate-500 dark:text-slate-400 text-end">
                      {ref.isbn ? `ISBN: ${ref.isbn}` : ''}
                      {ref.isbn && ref.doi ? ' · ' : ''}
                      {ref.doi ? `DOI: ${ref.doi}` : ''}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0 no-print">
                {ref.officialUrl && (
                  <a
                    href={ref.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`باز کردن منبع ${ref.title} در پنجره جدید`}
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:text-teal-700 dark:hover:text-teal-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => toggleSavedReference(ref.id, ref.title)}
                  aria-label={saved ? `حذف منبع ${ref.title} از علاقه‌مندی‌ها` : `ذخیره منبع ${ref.title}`}
                  aria-pressed={saved}
                  className={`min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg transition-colors ${
                    saved
                      ? 'text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/60'
                      : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-800'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs pt-1">
              <span
                className={
                  isVerified
                    ? 'font-medium text-teal-700 dark:text-teal-400'
                    : 'font-medium text-amber-700 dark:text-amber-400'
                }
              >
                وضعیت منبع: {getVerificationStatusLabel(ref.verificationStatus)}
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
};
