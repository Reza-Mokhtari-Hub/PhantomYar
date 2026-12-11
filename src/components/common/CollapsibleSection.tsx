import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface CollapsibleSectionProps {
  id?: string;
  indexNumber?: number;
  titleFa: string;
  titleEn?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({
  id,
  indexNumber,
  titleFa,
  titleEn,
  defaultOpen = true,
  children,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] overflow-hidden"
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full min-h-[56px] px-5 py-4 flex items-center justify-between gap-4 text-start hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500"
      >
        <div className="flex items-baseline gap-2.5 flex-wrap">
          {typeof indexNumber === 'number' && (
            <span className="text-xs font-semibold tabular-nums text-teal-700 dark:text-teal-400">
              {indexNumber.toLocaleString('fa-IR')}.
            </span>
          )}
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            {titleFa}
          </h2>
          {titleEn && (
            <span dir="ltr" className="text-xs text-slate-500 dark:text-slate-400">
              {titleEn}
            </span>
          )}
        </div>
        <ChevronDown
          className={`w-5 h-5 text-slate-500 dark:text-slate-400 shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div className="px-5 pb-5 pt-1 border-t border-slate-100 dark:border-slate-800/80">
          {children}
        </div>
      )}
    </section>
  );
};
