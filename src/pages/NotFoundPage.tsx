import React from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="py-12 flex flex-col items-center justify-center text-center">
      <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 text-[#0F2544] dark:text-teal-400 flex items-center justify-center mb-5">
        <Compass className="w-7 h-7" aria-hidden="true" />
      </div>
      <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 tabular-nums mb-2">
        خطای ۴۰۴
      </p>
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
        صفحه موردنظر یافت نشد
      </h1>
      <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md leading-relaxed mb-6">
        نشانی واردشده وجود ندارد یا تغییر یافته است. می‌توانید به صفحه اصلی یا فهرست بخش‌های فانتوم بازگردید.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#0F2544] dark:bg-teal-600 text-white text-sm font-medium hover:bg-[#17345E] dark:hover:bg-teal-500 inline-flex items-center"
        >
          بازگشت به صفحه اصلی
        </Link>
        <Link
          to="/modules"
          className="min-h-[44px] px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center"
        >
          مشاهده فهرست فانتوم‌ها
        </Link>
      </div>
    </div>
  );
};
