import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Download,
  Info,
  Monitor,
  Moon,
  ShieldAlert,
  Sparkles,
  Sun,
  Trash2,
  Type,
  Upload,
  X,
} from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';
import type { BackupPreviewInfo } from '@/src/services/storageService';
import type { DifficultyMode } from '@/src/types/content';
import type { FontSizePreference, ThemePreference, UserLocalState } from '@/src/types/user';
import { formatPersianDateTime, toPersianDigits } from '@/src/utils/persian';
import { ConfirmDialog } from '@/src/components/common/ConfirmDialog';
import { PWAInstallButton } from '@/src/components/common/PWAInstallButton';

interface PendingImportState {
  state: UserLocalState;
  preview: BackupPreviewInfo;
}

const ADAPTIVE_DIFFICULTY_OPTIONS: {
  value: DifficultyMode;
  label: string;
  desc: string;
}[] = [
  {
    value: 'beginner',
    label: 'شروع پایه',
    desc: 'تمرکز بر تمرین‌های مقدماتی، اصول ایمنی، ارگونومی و پیش‌نیازها',
  },
  {
    value: 'intermediate',
    label: 'متوسط پره‌کلینیک (پیشنهادی)',
    desc: 'پوشش متوازن تمرین‌های مقدماتی تا سطح استاندارد بخش‌های فانتوم',
  },
  {
    value: 'advanced',
    label: 'پیشرفته',
    desc: 'پیشنهاد تمرین‌های پیچیده‌تر پروتز، اندودانتیکس، جراحی و ارتودنسی',
  },
  {
    value: 'mastery',
    label: 'تسلط جامع',
    desc: 'پیشنهادهای ترکیبی از همه سطوح، آزمون‌های جامع و شبیه‌سازی روبریک',
  },
];

export const SettingsPage: React.FC = () => {
  const {
    state,
    setTheme,
    setFontSize,
    setAdaptiveDifficulty,
    setStudyGoalDailyMinutes,
    clearRecentHistory,
    resetProgressOnly,
    resetAllLocalData,
    exportBackupJson,
    analyzeBackupJson,
    applyBackupState,
    showToast,
  } = useAppState();

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [confirmMode, setConfirmMode] = useState<'history' | 'progress' | 'all' | null>(null);
  const [pendingImport, setPendingImport] = useState<PendingImportState | null>(null);
  const [importMode, setImportMode] = useState<'merge' | 'replace'>('merge');

  const handleDownloadBackup = () => {
    const json = exportBackupJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `phantomyar-backup-${dateStamp}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('فایل پشتیبان با موفقیت آماده و دانلود شد.', 'success');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const analysis = analyzeBackupJson(text);
      if (!analysis.ok) {
        showToast(analysis.error, 'error');
      } else {
        setPendingImport({
          state: analysis.state,
          preview: analysis.preview,
        });
      }
    } catch {
      showToast('خطا در خواندن فایل انتخاب‌شده.', 'error');
    } finally {
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleConfirmRestore = () => {
    if (!pendingImport) return;
    applyBackupState(pendingImport.state, importMode);
    setPendingImport(null);
  };

  const themeOptions: { value: ThemePreference; label: string; icon: React.ReactNode }[] = [
    { value: 'light', label: 'روشن', icon: <Sun className="w-4 h-4" /> },
    { value: 'dark', label: 'تاریک', icon: <Moon className="w-4 h-4" /> },
    { value: 'system', label: 'هماهنگ با سیستم', icon: <Monitor className="w-4 h-4" /> },
  ];

  const fontOptions: { value: FontSizePreference; label: string }[] = [
    { value: 'sm', label: 'کوچک' },
    { value: 'md', label: 'متوسط (پیشنهادی)' },
    { value: 'lg', label: 'بزرگ' },
  ];

  return (
    <div className="space-y-8 max-w-3xl">
      <header className="space-y-1.5">
        <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
          تنظیمات برنامه و یادگیری تطبیقی
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          شخصی‌سازی ظاهر، اندازه متن، هدف مطالعه روزانه، سطح پیشنهادهای هوشمند، پشتیبان‌گیری و مدیریت داده‌های ذخیره‌شده روی دستگاه.
        </p>
      </header>

      {/* Adaptive Difficulty & Daily Study Goal */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 sm:p-6 space-y-5">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            تنظیمات موتور یادگیری تطبیقی و برنامه روزانه
          </h2>
        </div>

        <div className="space-y-2.5">
          <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            سطح دشواری پیشنهادهای هوشمند در صفحه اصلی:
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {ADAPTIVE_DIFFICULTY_OPTIONS.map((opt) => {
              const active = state.adaptiveDifficulty === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setAdaptiveDifficulty(opt.value)}
                  aria-pressed={active}
                  className={`min-h-[56px] p-3.5 rounded-xl border text-start space-y-1 transition-colors ${
                    active
                      ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-teal-900 dark:text-teal-200'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="text-xs sm:text-sm font-bold">{opt.label}</div>
                  <div className="text-[11px] opacity-80 leading-relaxed">{opt.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between text-xs sm:text-sm">
            <label
              htmlFor="daily-goal-range"
              className="font-semibold text-slate-800 dark:text-slate-200 inline-flex items-center gap-1.5"
            >
              <Clock className="w-4 h-4 text-teal-700 dark:text-teal-400" />
              <span>هدف مطالعه روزانه:</span>
            </label>
            <span className="font-bold text-teal-700 dark:text-teal-400 tabular-nums">
              {toPersianDigits(state.studyGoalDailyMinutes || 30)} دقیقه در روز
            </span>
          </div>
          <input
            id="daily-goal-range"
            type="range"
            min={15}
            max={120}
            step={5}
            value={state.studyGoalDailyMinutes || 30}
            onChange={(e) => setStudyGoalDailyMinutes(Number(e.target.value))}
            className="w-full accent-teal-600 cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-slate-400 tabular-nums">
            <span>{toPersianDigits(15)} دقیقه</span>
            <span>{toPersianDigits(60)} دقیقه</span>
            <span>{toPersianDigits(120)} دقیقه</span>
          </div>
        </div>
      </section>

      {/* Theme Preference */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 sm:p-6 space-y-4">
        <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
          تم و ظاهر برنامه
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {themeOptions.map((opt) => {
            const active = state.theme === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setTheme(opt.value)}
                aria-pressed={active}
                className={`min-h-[48px] px-4 py-2.5 rounded-xl border flex items-center justify-center gap-2 text-sm font-medium transition-colors ${
                  active
                    ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                {opt.icon}
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Font Size Preference */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Type className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            اندازه متن‌های آموزشی
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {fontOptions.map((opt) => {
            const active = state.fontSize === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setFontSize(opt.value)}
                aria-pressed={active}
                className={`min-h-[48px] px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors ${
                  active
                    ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Backup and Restore */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 sm:p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            پشتیبان‌گیری و بازیابی داده‌های محلی
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            فایل پشتیبان شامل علاقه‌مندی‌ها، پیشرفت، چک‌لیست‌ها، یادداشت‌ها، تاریخچه، مرور فلش‌کارت‌های SM-2، سوابق آزمون‌ها و ارزیابی آزمایشگاه مجازی فانتوم است. هنگام بازیابی، پیش‌نمایش داده‌ها پیش از اعمال نمایش داده می‌شود.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleDownloadBackup}
            className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0F2544] dark:bg-teal-600 text-white text-sm font-medium hover:bg-[#17345E] dark:hover:bg-teal-500 inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>دریافت فایل پشتیبان (JSON)</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>انتخاب فایل پشتیبان و پیش‌نمایش</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="sr-only"
            aria-label="انتخاب فایل پشتیبان JSON"
          />
        </div>
      </section>

      {/* Local Data Management */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 sm:p-6 space-y-4">
        <div className="space-y-1">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            مدیریت داده‌های محلی دستگاه
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            نسخه ساختار ذخیره‌سازی: {toPersianDigits(state.schemaVersion)} ·{' '}
            {toPersianDigits(state.savedCategoryIds.length)} بخش ذخیره‌شده ·{' '}
            {toPersianDigits(Object.keys(state.studentNotesByTask).length)} یادداشت ·{' '}
            {toPersianDigits(Object.keys(state.flashcardProgress ?? {}).length)} فلش‌کارت مرور‌شده ·{' '}
            {toPersianDigits((state.examHistory ?? []).length)} آزمون
          </p>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setConfirmMode('history')}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center justify-center gap-2"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            <span>پاک کردن تاریخچه بازدیدها</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmMode('progress')}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center justify-center gap-2"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            <span>بازنشانی پیشرفت و یادداشت‌ها</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmMode('all')}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-red-200 dark:border-red-900/70 text-xs font-semibold text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 inline-flex items-center justify-center gap-2"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            <span>پاکسازی کامل داده‌های محلی</span>
          </button>
        </div>
      </section>

      {/* PWA + App Info & Disclaimers */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            اطلاعات برنامه، حریم خصوصی و سلب مسئولیت آموزشی
          </h2>
        </div>

        <PWAInstallButton variant="card" />

        <div className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>
            <span className="font-semibold text-slate-900 dark:text-slate-100">نام برنامه:</span>{' '}
            PhantomYar | فانتوم‌یار (نسخه ۵ — پلتفرم جامع یادگیری پره‌کلینیک، اطلس تعاملی، آزمایشگاه فانتوم، فلش‌کارت SM-2 و آزمون‌ساز)
          </p>
          <p>
            <span className="font-semibold text-slate-900 dark:text-slate-100">حریم خصوصی:</span>{' '}
            تمامی ترجیحات و سوابق مطالعه منحصراً در حافظه مرورگر همین دستگاه ذخیره می‌شوند و هیچ داده‌ای به سرور خارجی ارسال نمی‌گردد.
          </p>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 p-3.5 flex items-start gap-2.5 text-xs sm:text-sm">
            <ShieldAlert className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0 mt-0.5" />
            <span>
              فانتوم‌یار جایگزین آموزش حضوری، نظارت استاد راهنما یا قضاوت حرفه‌ای نیست و به‌طور مستقل صحت کار عملی را تأیید نمی‌کند.
            </span>
          </div>
        </div>

        <Link
          to="/about"
          className="inline-flex text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
        >
          مطالعه کامل صفحه درباره و حریم خصوصی
        </Link>
      </section>

      {/* Import Preview & Merge/Replace Confirmation Dialog */}
      {pendingImport && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="backup-preview-title"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-6 shadow-xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-teal-600 shrink-0" />
                <h2
                  id="backup-preview-title"
                  className="text-base font-bold text-slate-900 dark:text-white"
                >
                  پیش‌نمایش فایل پشتیبان و تأیید بازیابی
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPendingImport(null)}
                aria-label="بستن"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-4 text-xs sm:text-sm space-y-2 tabular-nums">
              <div className="text-slate-600 dark:text-slate-300">
                تاریخ تهیه نسخه پشتیبان:{' '}
                <span className="font-semibold text-slate-900 dark:text-white">
                  {formatPersianDateTime(pendingImport.preview.exportedAt)}
                </span>
                {' · '}نسخه طرحواره: {toPersianDigits(pendingImport.preview.schemaVersion)}
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                <div>بخش‌های ذخیره‌شده: {toPersianDigits(pendingImport.preview.savedCategoriesCount)}</div>
                <div>تمرین‌های ذخیره‌شده: {toPersianDigits(pendingImport.preview.savedTasksCount)}</div>
                <div>تمرین‌های تکمیل‌شده: {toPersianDigits(pendingImport.preview.completedTasksCount)}</div>
                <div>موارد چک‌لیست: {toPersianDigits(pendingImport.preview.checklistItemsCount)}</div>
                <div>یادداشت‌های شخصی: {toPersianDigits(pendingImport.preview.notesCount)}</div>
                <div>تاریخچه بازدید: {toPersianDigits(pendingImport.preview.recentHistoryCount)}</div>
                <div>مرور فلش‌کارت‌ها: {toPersianDigits(pendingImport.preview.flashcardReviewsCount)}</div>
                <div>سوابق آزمون: {toPersianDigits(pendingImport.preview.examHistoryCount)}</div>
                <div>نوبت‌های آزمایشگاه مجازی: {toPersianDigits(pendingImport.preview.phantomLabAttemptsCount)}</div>
              </div>
            </div>

            {(pendingImport.preview.unknownCategoryIds.length > 0 ||
              pendingImport.preview.unknownTaskIds.length > 0 ||
              pendingImport.preview.unknownReferenceIds.length > 0) && (
              <div className="rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/70 dark:bg-amber-950/30 p-3 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  برخی شناسه‌های موجود در فایل پشتیبان (
                  {toPersianDigits(
                    pendingImport.preview.unknownCategoryIds.length +
                      pendingImport.preview.unknownTaskIds.length +
                      pendingImport.preview.unknownReferenceIds.length
                  )}{' '}
                  مورد) هنوز در نسخه فعلی دیتاست یافت نشدند، اما بازیابی بدون خطا قابل انجام است.
                </span>
              </div>
            )}

            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                نحوه بازیابی داده‌ها:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setImportMode('merge')}
                  className={`min-h-[44px] p-3 rounded-xl border text-start text-xs space-y-0.5 transition-colors ${
                    importMode === 'merge'
                      ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-teal-200'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className="font-bold">ادغام با داده‌های فعلی (پیشنهادی)</div>
                  <div className="opacity-80">حفظ موارد فعلی و افزودن داده‌های پشتیبان</div>
                </button>
                <button
                  type="button"
                  onClick={() => setImportMode('replace')}
                  className={`min-h-[44px] p-3 rounded-xl border text-start text-xs space-y-0.5 transition-colors ${
                    importMode === 'replace'
                      ? 'border-[#0F2544] bg-slate-100 dark:border-teal-500 dark:bg-slate-800 text-slate-900 dark:text-white'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className="font-bold">جایگزینی کامل</div>
                  <div className="opacity-80">جایگزین‌کردن تمام داده‌های فعلی با فایل پشتیبان</div>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setPendingImport(null)}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200"
              >
                انصراف
              </button>
              <button
                type="button"
                onClick={handleConfirmRestore}
                className="min-h-[44px] px-5 py-2 rounded-xl bg-[#0F2544] dark:bg-teal-600 text-white text-xs font-semibold hover:bg-[#17345E] dark:hover:bg-teal-500"
              >
                تأیید و بازیابی داده‌ها
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={confirmMode !== null}
        title={
          confirmMode === 'history'
            ? 'پاک کردن تاریخچه بازدیدها'
            : confirmMode === 'progress'
              ? 'بازنشانی پیشرفت آموزشی'
              : 'پاکسازی کامل داده‌های محلی'
        }
        description={
          confirmMode === 'history'
            ? 'آیا از پاک شدن فهرست بازدیدها و جستجوهای اخیر مطمئن هستید؟'
            : confirmMode === 'progress'
              ? 'آیا از بازنشانی تمرین‌های تکمیل‌شده، چک‌لیست‌های تیک‌خورده و یادداشت‌های شخصی مطمئن هستید؟'
              : 'تمام داده‌های محلی شامل علاقه‌مندی‌ها، تاریخچه، پیشرفت، چک‌لیست‌ها، یادداشت‌ها و تنظیمات ظاهر به حالت اولیه بازگردانده می‌شوند.'
        }
        confirmLabel="تأیید و انجام"
        onConfirm={() => {
          if (confirmMode === 'history') clearRecentHistory();
          if (confirmMode === 'progress') resetProgressOnly();
          if (confirmMode === 'all') resetAllLocalData();
          setConfirmMode(null);
        }}
        onCancel={() => setConfirmMode(null)}
      />
    </div>
  );
};
