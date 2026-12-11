import React from 'react';
import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionTo?: string;
  onAction?: () => void;
  compact?: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  actionLabel,
  actionTo,
  onAction,
  compact = false,
}) => {
  return (
    <div
      className={`rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] text-center flex flex-col items-center justify-center ${
        compact ? 'p-6' : 'p-8 sm:p-10'
      }`}
    >
      <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-teal-700 dark:text-teal-400 flex items-center justify-center mb-4">
        <Icon className="w-6 h-6" aria-hidden="true" />
      </div>
      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-2">
        {title}
      </h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
        {description}
      </p>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="mt-5 inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-xl bg-[#0F2544] dark:bg-teal-600 text-white text-sm font-medium hover:bg-[#17345E] dark:hover:bg-teal-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
        >
          {actionLabel}
        </Link>
      )}
      {actionLabel && !actionTo && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-xl bg-[#0F2544] dark:bg-teal-600 text-white text-sm font-medium hover:bg-[#17345E] dark:hover:bg-teal-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};
