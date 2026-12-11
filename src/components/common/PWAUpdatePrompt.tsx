import React, { useEffect, useState } from 'react';
import { RefreshCw, X } from 'lucide-react';
import { registerSW } from 'virtual:pwa-register';

export const PWAUpdatePrompt: React.FC = () => {
  const [needRefresh, setNeedRefresh] = useState(false);
  const [updateFn, setUpdateFn] = useState<((reloadPage?: boolean) => Promise<void>) | null>(
    null
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;

    const updateSW = registerSW({
      onNeedRefresh() {
        setNeedRefresh(true);
      },
      onOfflineReady() {
        // Offline shell cached quietly; user state in localStorage remains untouched.
      },
    });

    setUpdateFn(() => updateSW);
  }, []);

  if (!needRefresh) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed top-16 lg:top-20 end-4 z-50 max-w-sm rounded-2xl border border-teal-200 dark:border-teal-800 bg-white dark:bg-[#101E33] p-4 shadow-xl"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1 text-xs sm:text-sm">
          <div className="font-bold text-slate-900 dark:text-slate-100">
            نسخه جدید فانتوم‌یار آماده است
          </div>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            به‌روزرسانی برنامه بدون حذف پیشرفت، یادداشت‌ها و موارد ذخیره‌شده شما انجام می‌شود.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setNeedRefresh(false)}
          aria-label="بستن"
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="mt-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => setNeedRefresh(false)}
          className="min-h-[38px] px-3 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          بعداً
        </button>
        <button
          type="button"
          onClick={() => updateFn?.(true)}
          className="min-h-[38px] px-3.5 rounded-lg bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold inline-flex items-center gap-1.5"
        >
          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>به‌روزرسانی و بارگذاری مجدد</span>
        </button>
      </div>
    </div>
  );
};
