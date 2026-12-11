import React from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useAppState();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-20 lg:bottom-6 start-4 end-4 sm:start-auto sm:end-6 z-50 flex flex-col gap-2 sm:w-88 pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.tone === 'success'
            ? CheckCircle2
            : toast.tone === 'error' || toast.tone === 'warning'
              ? AlertCircle
              : Info;
        const toneClasses =
          toast.tone === 'success'
            ? 'border-teal-200 dark:border-teal-800 bg-white dark:bg-[#101E33] text-slate-900 dark:text-slate-100'
            : toast.tone === 'error'
              ? 'border-red-200 dark:border-red-900 bg-white dark:bg-[#101E33] text-red-800 dark:text-red-200'
              : toast.tone === 'warning'
                ? 'border-amber-200 dark:border-amber-900 bg-white dark:bg-[#101E33] text-amber-900 dark:text-amber-200'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] text-slate-900 dark:text-slate-100';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center justify-between gap-3 rounded-xl border p-3.5 shadow-lg ${toneClasses}`}
          >
            <div className="flex items-center gap-2.5 text-sm">
              <Icon
                className={`w-4 h-4 shrink-0 ${
                  toast.tone === 'success'
                    ? 'text-teal-600 dark:text-teal-400'
                    : toast.tone === 'error'
                      ? 'text-red-600 dark:text-red-400'
                      : toast.tone === 'warning'
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-[#0F2544] dark:text-teal-400'
                }`}
                aria-hidden="true"
              />
              <span>{toast.message}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="بستن اعلان"
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
