import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '@/src/hooks/useOnlineStatus';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="border-b border-amber-200 dark:border-amber-900/70 bg-amber-50 dark:bg-amber-950/60 px-4 py-2 text-xs text-amber-900 dark:text-amber-200"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center">
        <WifiOff className="w-4 h-4 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
        <span>
          حالت آفلاین فعال است — در حال استفاده از فایل‌ها و محتوای ذخیره‌شده در حافظه دستگاه هستید. بخش‌هایی که پیش‌تر باز نشده‌اند برای بارگذاری اولیه به اینترنت نیاز دارند.
        </span>
      </div>
    </div>
  );
};
