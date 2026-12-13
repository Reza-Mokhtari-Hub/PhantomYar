import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Edit3,
  Layers,
  PauseCircle,
  PlayCircle,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';
import {
  defaultContentRepository,
  getAllCategories,
  getTaskById,
} from '@/src/data';
import {
  buildAllFlashcards,
  getDueCards,
  summarizeDecks,
} from '@/src/services/spacedRepetitionService';
import type { FlashcardRating } from '@/src/types/user';
import { toPersianDigits } from '@/src/utils/persian';
import { ConfirmDialog } from '@/src/components/common/ConfirmDialog';
import { EmptyState } from '@/src/components/common/EmptyState';

export const FlashcardsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const {
    state,
    reviewFlashcard,
    toggleSuspendFlashcard,
    resetFlashcardProgress,
    addCustomFlashcard,
    updateCustomFlashcard,
    deleteCustomFlashcard,
    showToast,
  } = useAppState();

  const allCategories = getAllCategories();
  const initialCat = searchParams.get('category') ?? 'all';

  const [selectedDeckId, setSelectedDeckId] = useState<string>('all');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(initialCat);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showCustomManager, setShowCustomManager] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  // Custom flashcard form state
  const [editingCustomId, setEditingCustomId] = useState<string | null>(null);
  const [frontFa, setFrontFa] = useState('');
  const [frontEn, setFrontEn] = useState('');
  const [backFa, setBackFa] = useState('');
  const [backDetailFa, setBackDetailFa] = useState('');
  const [customCatId, setCustomCatId] = useState(allCategories[0]?.id ?? 'cat-operative');

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat) setSelectedCategoryId(paramCat);
  }, [searchParams]);

  const allCards = useMemo(
    () => buildAllFlashcards(state.customFlashcards ?? []),
    [state.customFlashcards]
  );

  const deckSummaries = useMemo(
    () => summarizeDecks(allCards, state),
    [allCards, state]
  );

  const filteredCards = useMemo(() => {
    return allCards.filter((card) => {
      if (selectedDeckId !== 'all' && card.deckId !== selectedDeckId) return false;
      if (selectedCategoryId !== 'all' && card.categoryId !== selectedCategoryId) return false;
      return true;
    });
  }, [allCards, selectedDeckId, selectedCategoryId]);

  const dueQueue = useMemo(
    () => getDueCards(filteredCards, state.flashcardProgress),
    [filteredCards, state.flashcardProgress]
  );

  const activeCard = dueQueue[0];
  const activeProgress = activeCard ? state.flashcardProgress?.[activeCard.id] : undefined;
  const activeImage = activeCard?.imageId
    ? defaultContentRepository.getImageById(activeCard.imageId)
    : undefined;
  const activeTask = activeCard?.relatedTaskId
    ? getTaskById(activeCard.relatedTaskId)
    : undefined;

  const handleRate = useCallback(
    (rating: FlashcardRating) => {
      if (!activeCard) return;
      reviewFlashcard(activeCard.id, rating);
      setIsFlipped(false);
    },
    [activeCard, reviewFlashcard]
  );

  // Keyboard shortcuts: Space/Enter to flip, 1-4 to rate when flipped
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }
      if (!activeCard) return;

      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
        return;
      }
      if (!isFlipped) return;
      if (e.key === '1') handleRate('again');
      if (e.key === '2') handleRate('hard');
      if (e.key === '3') handleRate('good');
      if (e.key === '4') handleRate('easy');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCard, isFlipped, handleRate]);

  const handleSubmitCustomCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!frontFa.trim() || !backFa.trim()) {
      showToast('متن روی کارت و پاسخ پشت کارت الزامی است.', 'warning');
      return;
    }
    if (editingCustomId) {
      updateCustomFlashcard(editingCustomId, {
        frontFa: frontFa.trim(),
        frontEn: frontEn.trim() || undefined,
        backFa: backFa.trim(),
        backDetailFa: backDetailFa.trim() || undefined,
        categoryId: customCatId,
      });
      setEditingCustomId(null);
    } else {
      addCustomFlashcard({
        frontFa: frontFa.trim(),
        frontEn: frontEn.trim() || undefined,
        backFa: backFa.trim(),
        backDetailFa: backDetailFa.trim() || undefined,
        categoryId: customCatId,
      });
    }
    setFrontFa('');
    setFrontEn('');
    setBackFa('');
    setBackDetailFa('');
  };

  const startEditCustom = (id: string) => {
    const found = (state.customFlashcards ?? []).find((c) => c.id === id);
    if (!found) return;
    setEditingCustomId(found.id);
    setFrontFa(found.frontFa);
    setFrontEn(found.frontEn ?? '');
    setBackFa(found.backFa);
    setBackDetailFa(found.backDetailFa ?? '');
    setCustomCatId(found.categoryId);
    setShowCustomManager(true);
  };

  const suspendedInScope = filteredCards.filter(
    (c) => state.flashcardProgress?.[c.id]?.suspended
  );

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-teal-700 dark:text-teal-400 tabular-nums">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>الگوریتم تکرار با فاصله SM-2 · {toPersianDigits(allCards.length)} کارت آموزشی</span>
          </div>
          <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
            فلش‌کارت‌های هوشمند و مرور با فاصله
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
            تثبیت واژگان تخصصی دوزبانه، ابزارها، مواد دندانی، نماهای اطلس و نکات کلیدی تمرین‌ها با زمان‌بندی تطبیقی؛ امکان افزودن کارت‌های شخصی و استفاده با صفحه‌کلید (Space برای برگرداندن، کلیدهای ۱ تا ۴ برای ثبت امتیاز).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowCustomManager((p) => !p)}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#0F2544] dark:bg-teal-600 text-white text-xs font-semibold hover:bg-[#17345E] dark:hover:bg-teal-500 inline-flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>مدیریت کارت‌های شخصی ({toPersianDigits((state.customFlashcards ?? []).length)})</span>
          </button>

          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>بازنشانی پیشرفت</span>
          </button>
        </div>
      </header>

      {/* Deck Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
        {deckSummaries.map((deck) => {
          const active = selectedDeckId === deck.deckId;
          return (
            <button
              key={deck.deckId}
              type="button"
              onClick={() => {
                setSelectedDeckId(deck.deckId);
                setIsFlipped(false);
              }}
              className={`rounded-xl border p-3 text-start transition-colors space-y-1 ${
                active
                  ? 'border-teal-600 bg-teal-50/70 dark:bg-teal-950/40'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] hover:border-teal-500/50'
              }`}
            >
              <div className="text-xs font-bold text-slate-900 dark:text-slate-100 line-clamp-1">
                {deck.titleFa}
              </div>
              <div className="text-[11px] text-teal-700 dark:text-teal-400 font-semibold tabular-nums">
                {toPersianDigits(deck.dueCount)} سررسید
              </div>
              <div className="text-[10px] text-slate-500 tabular-nums">
                از {toPersianDigits(deck.totalCount)} · مرور: {toPersianDigits(deck.learnedCount)}
              </div>
            </button>
          );
        })}
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-teal-700 dark:text-teal-400" />
          <select
            value={selectedCategoryId}
            onChange={(e) => {
              setSelectedCategoryId(e.target.value);
              setIsFlipped(false);
            }}
            aria-label="فیلتر بر اساس بخش فانتوم"
            className="h-10 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#101E33] text-xs sm:text-sm text-slate-900 dark:text-slate-100"
          >
            <option value="all">همه ۱۴ بخش فانتوم</option>
            {allCategories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.titleFa}
              </option>
            ))}
          </select>
        </div>

        <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          در صف مرور فعلی: {toPersianDigits(dueQueue.length)} کارت · معلق: {toPersianDigits(suspendedInScope.length)}
        </div>
      </div>

      {/* Custom Card CRUD Panel */}
      {showCustomManager && (
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#0F2544] dark:text-white">
              {editingCustomId ? 'ویرایش فلش‌کارت شخصی' : 'ایجاد فلش‌کارت شخصی جدید'}
            </h2>
            <button
              type="button"
              onClick={() => setShowCustomManager(false)}
              className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
            >
              بستن
            </button>
          </div>

          <form onSubmit={handleSubmitCustomCard} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={frontFa}
              onChange={(e) => setFrontFa(e.target.value)}
              placeholder="عنوان یا پرسش روی کارت (فارسی) *"
              className="h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-sm"
            />
            <input
              type="text"
              dir="ltr"
              value={frontEn}
              onChange={(e) => setFrontEn(e.target.value)}
              placeholder="English term (optional)"
              className="h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-sm text-end"
            />
            <textarea
              rows={2}
              value={backFa}
              onChange={(e) => setBackFa(e.target.value)}
              placeholder="پاسخ یا تعریف پشت کارت *"
              className="sm:col-span-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 p-3 text-sm"
            />
            <input
              type="text"
              value={backDetailFa}
              onChange={(e) => setBackDetailFa(e.target.value)}
              placeholder="نکته تکمیلی آزمایشگاهی (اختیاری)"
              className="h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-sm"
            />
            <select
              value={customCatId}
              onChange={(e) => setCustomCatId(e.target.value)}
              className="h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-sm"
            >
              {allCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.titleFa}
                </option>
              ))}
            </select>
            <div className="sm:col-span-2 flex items-center gap-2">
              <button
                type="submit"
                className="min-h-[42px] px-5 py-2 rounded-xl bg-teal-700 text-white text-xs font-semibold hover:bg-teal-800"
              >
                {editingCustomId ? 'ذخیره تغییرات کارت' : 'افزودن به بسته شخصی'}
              </button>
              {editingCustomId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingCustomId(null);
                    setFrontFa('');
                    setFrontEn('');
                    setBackFa('');
                    setBackDetailFa('');
                  }}
                  className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs"
                >
                  انصراف
                </button>
              )}
            </div>
          </form>

          {(state.customFlashcards ?? []).length > 0 && (
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
              <div className="text-xs font-bold text-slate-700 dark:text-slate-300">
                فهرست کارت‌های شخصی شما:
              </div>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800">
                {(state.customFlashcards ?? []).map((c) => (
                  <div key={c.id} className="p-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                        {c.frontFa}
                      </div>
                      <div className="text-[11px] text-slate-500 truncate">{c.backFa}</div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEditCustom(c.id)}
                        aria-label="ویرایش کارت"
                        className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteCustomFlashcard(c.id)}
                        aria-label="حذف کارت"
                        className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Active SM-2 Runner Stage */}
      {!activeCard ? (
        <EmptyState
          icon={CheckCircle2}
          title="همه کارت‌های سررسیدشده این بخش مرور شدند"
          description="تبریک! برای این دسته کارت آماده جدیدی در صف امروز باقی نمانده است. می‌توانید دسته دیگری انتخاب کنید، کارت شخصی بسازید یا کارت‌های معلق را فعال کنید."
          actionLabel="نمایش همه کارت‌های فعال"
          onAction={() => {
            setSelectedDeckId('all');
            setSelectedCategoryId('all');
          }}
        />
      ) : (
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
              <span className="tabular-nums">
                مرور قبلی: {toPersianDigits(activeProgress?.repetitions ?? 0)} نوبت · ضریب آسانی:{' '}
                {toPersianDigits((activeProgress?.easeFactor ?? 2.5).toFixed(2))}
              </span>
              <button
                type="button"
                onClick={() => {
                  toggleSuspendFlashcard(activeCard.id);
                  setIsFlipped(false);
                }}
                className="min-h-[36px] px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1"
              >
                <PauseCircle className="w-3.5 h-3.5" />
                <span>تعلیق این کارت</span>
              </button>
            </div>

            {/* Interactive Flip Card */}
            <button
              type="button"
              onClick={() => setIsFlipped((prev) => !prev)}
              aria-label={isFlipped ? 'نمایش روی کارت' : 'برگرداندن کارت و مشاهده پاسخ'}
              className="w-full min-h-[240px] rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-6 flex flex-col items-center justify-center text-center gap-4 hover:border-teal-500/60 transition-colors"
            >
              {activeImage && !isFlipped && (
                <img
                  src={activeImage.localPath}
                  alt={activeImage.altFa}
                  referrerPolicy="no-referrer"
                  className="max-h-36 w-auto object-contain rounded-lg bg-white p-1.5"
                />
              )}

              <div className="space-y-1.5">
                <h2 className="text-lg sm:text-2xl font-bold text-[#0F2544] dark:text-white leading-snug">
                  {activeCard.frontFa}
                </h2>
                {activeCard.frontEn && (
                  <p dir="ltr" className="text-sm font-medium text-teal-700 dark:text-teal-400">
                    {activeCard.frontEn}
                  </p>
                )}
              </div>

              {isFlipped ? (
                <div className="w-full pt-4 border-t border-slate-200 dark:border-slate-700 space-y-2 text-start">
                  <p className="text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed">
                    {activeCard.backFa}
                  </p>
                  {activeCard.backDetailFa && (
                    <p className="text-xs sm:text-sm text-teal-800 dark:text-teal-300 bg-teal-50/70 dark:bg-teal-950/40 rounded-xl px-3.5 py-2 leading-relaxed">
                      {activeCard.backDetailFa}
                    </p>
                  )}
                </div>
              ) : (
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  برای مشاهده پاسخ کلیک کنید یا کلید Space را بزنید
                </span>
              )}
            </button>

            {/* SM-2 Rating Controls */}
            {isFlipped ? (
              <div className="space-y-2">
                <div className="text-xs text-center text-slate-500 dark:text-slate-400">
                  میزان یادآوری خود را مشخص کنید تا زمان مرور بعدی دقیقاً تنظیم شود:
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleRate('again')}
                    className="min-h-[52px] rounded-xl border border-red-200 dark:border-red-900/70 bg-red-50/70 dark:bg-red-950/30 text-red-800 dark:text-red-300 px-3 py-2 text-xs font-bold flex flex-col items-center justify-center gap-0.5 hover:bg-red-100 dark:hover:bg-red-950/50"
                  >
                    <span>۱. تکرار (دوباره)</span>
                    <span className="text-[11px] font-normal opacity-80">۱۰ دقیقه بعد</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRate('hard')}
                    className="min-h-[52px] rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/70 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 px-3 py-2 text-xs font-bold flex flex-col items-center justify-center gap-0.5 hover:bg-amber-100 dark:hover:bg-amber-950/50"
                  >
                    <span>۲. سخت</span>
                    <span className="text-[11px] font-normal opacity-80">۱ تا ۱.۲ روز</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRate('good')}
                    className="min-h-[52px] rounded-xl border border-teal-300 dark:border-teal-800 bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300 px-3 py-2 text-xs font-bold flex flex-col items-center justify-center gap-0.5 hover:bg-teal-100 dark:hover:bg-teal-950/70"
                  >
                    <span>۳. خوب</span>
                    <span className="text-[11px] font-normal opacity-80">فاصله استاندارد</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRate('easy')}
                    className="min-h-[52px] rounded-xl border border-[#0F2544]/30 dark:border-teal-600 bg-[#0F2544] dark:bg-teal-600 text-white px-3 py-2 text-xs font-bold flex flex-col items-center justify-center gap-0.5 hover:bg-[#17345E] dark:hover:bg-teal-500"
                  >
                    <span>۴. آسان</span>
                    <span className="text-[11px] font-normal opacity-85">فاصله بلندمدت</span>
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsFlipped(true)}
                className="w-full min-h-[48px] rounded-xl bg-[#0F2544] dark:bg-teal-600 text-white text-sm font-semibold hover:bg-[#17345E] dark:hover:bg-teal-500 transition-colors"
              >
                نمایش پاسخ و گزینه‌های ارزیابی
              </button>
            )}

            {activeTask && (
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-500">تمرین مرتبط:</span>
                <Link
                  to={`/tasks/${activeTask.slug}`}
                  className="font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                >
                  {activeTask.titleFa}
                </Link>
              </div>
            )}
          </div>

          {/* Suspended Cards Quick Restore */}
          {suspendedInScope.length > 0 && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-4 space-y-2">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                کارت‌های معلق این بسته ({toPersianDigits(suspendedInScope.length)})
              </div>
              <div className="flex flex-wrap gap-2">
                {suspendedInScope.slice(0, 8).map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => toggleSuspendFlashcard(c.id)}
                    className="min-h-[36px] px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 hover:border-teal-500 inline-flex items-center gap-1.5"
                  >
                    <PlayCircle className="w-3.5 h-3.5 text-teal-600" />
                    <span>{c.frontFa}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <ConfirmDialog
        open={confirmReset}
        title="بازنشانی پیشرفت فلش‌کارت‌ها"
        description="آیا از بازنشانی زمان‌بندی و آمار مرور SM-2 تمام فلش‌کارت‌ها مطمئن هستید؟ کارت‌های شخصی شما حفظ خواهند شد."
        confirmLabel="بله، بازنشانی شود"
        onConfirm={() => {
          resetFlashcardProgress();
          setIsFlipped(false);
          setConfirmReset(false);
        }}
        onCancel={() => setConfirmReset(false)}
      />
    </div>
  );
};
