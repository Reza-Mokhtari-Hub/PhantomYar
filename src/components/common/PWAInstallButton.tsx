import React, { useState } from 'react';
import { Download, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '@/src/hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'sidebar' | 'compact' | 'card';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'sidebar',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (!isInstallable && !isIOS) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  return (
    <>
      {variant === 'compact' ? (
        <button
          type="button"
          onClick={handleClick}
          aria-label="نصب نسخه وب‌اپلیکیشن"
          className="min-h-[44px] px-3 py-2 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-teal-100 dark:hover:bg-teal-900/50 transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>نصب برنامه</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
        >
          <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{isIOS ? 'راهنمای نصب در iOS' : 'نصب فانتوم‌یار (PWA)'}</span>
        </button>
      )}

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
        >
          <div className="w-full max-w-sm rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-6 shadow-xl">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Smartphone className="w-5 h-5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
                <h3
                  id="ios-install-title"
                  className="text-base font-bold text-slate-900 dark:text-slate-100"
                >
                  نصب در آیفون و آیپد
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="بستن"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ol className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-300 leading-relaxed list-decimal list-inside">
              <li>
                در نوار ابزار مرورگر Safari روی دکمه{' '}
                <span className="inline-flex items-center gap-1 font-semibold text-slate-900 dark:text-white">
                  <Share className="w-4 h-4 text-teal-600" aria-hidden="true" />
                  Share
                </span>{' '}
                بزنید.
              </li>
              <li>
                صفحه را به پایین اسکرول کرده و گزینه{' '}
                <span className="font-semibold text-slate-900 dark:text-white" dir="ltr">
                  Add to Home Screen
                </span>{' '}
                را انتخاب کنید.
              </li>
              <li>
                در پایان روی <span className="font-semibold">Add</span> بزنید تا فانتوم‌یار به عنوان اپلیکیشن مستقل نصب شود.
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-6 w-full min-h-[44px] rounded-xl bg-[#0F2544] dark:bg-teal-600 text-white text-sm font-medium hover:bg-[#17345E] dark:hover:bg-teal-500 transition-colors"
            >
              متوجه شدم
            </button>
          </div>
        </div>
      )}
    </>
  );
};
