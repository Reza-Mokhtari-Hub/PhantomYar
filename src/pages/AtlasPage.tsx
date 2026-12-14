import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Bookmark,
  BookOpen,
  Columns2,
  Eye,
  Info,
  Maximize2,
  Move,
  RotateCcw,
  Tag,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';
import {
  defaultContentRepository,
  getAllAtlasItems,
  getAtlasItemBySlug,
  getReferencesByIds,
  getTaskById,
} from '@/src/data';
import type { EvidenceClassification, GlossaryEntry } from '@/src/types/content';
import { toPersianDigits } from '@/src/utils/persian';
import { ReferenceList } from '@/src/components/educational/ReferenceList';

const EVIDENCE_LABELS: Record<EvidenceClassification, string> = {
  'established-science': 'مستند به مبانی علمی استاندارد',
  'educational-simplification': 'ساده‌سازی آموزشی برای پره‌کلینیک',
  'model-specific': 'وابسته به مدل دندان آزمایشگاهی',
  'instructor-verification-required': 'نیازمند تطبیق و تأیید استاد بخش',
};

export const AtlasPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { isAtlasSaved, toggleSavedAtlas, recordVisit } = useAppState();

  const allAtlas = getAllAtlasItems();
  const domains = useMemo(() => {
    const seen = new Map<string, { domainId: string; titleFa: string; titleEn: string; count: number }>();
    for (const item of allAtlas) {
      const existing = seen.get(item.domainId);
      if (existing) {
        existing.count += 1;
      } else {
        seen.set(item.domainId, {
          domainId: item.domainId,
          titleFa: item.domainTitleFa,
          titleEn: item.domainTitleEn,
          count: 1,
        });
      }
    }
    return Array.from(seen.values());
  }, [allAtlas]);

  const paramSlug = searchParams.get('item');
  const paramMatchedItem = paramSlug ? getAtlasItemBySlug(paramSlug) : undefined;
  const initialItem = paramMatchedItem ?? allAtlas[0];

  const [selectedDomainId, setSelectedDomainId] = useState<string>('all');
  const [selectedItemId, setSelectedItemId] = useState<string>(initialItem?.id ?? '');
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOrigin, setDragOrigin] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [compareMode, setCompareMode] = useState(false);
  const [customCompareId, setCustomCompareId] = useState<string>('');
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [cmpImgError, setCmpImgError] = useState(false);
  const [missingParamSlug, setMissingParamSlug] = useState<string | null>(
    paramSlug && !paramMatchedItem ? paramSlug : null
  );

  useEffect(() => {
    if (paramSlug) {
      const found = getAtlasItemBySlug(paramSlug);
      if (found) {
        setSelectedItemId(found.id);
        setSelectedDomainId('all');
        setMissingParamSlug(null);
      } else {
        setMissingParamSlug(paramSlug);
      }
    } else {
      setMissingParamSlug(null);
    }
  }, [paramSlug]);

  const filteredPlates = useMemo(() => {
    if (selectedDomainId === 'all') return allAtlas;
    return allAtlas.filter((a) => a.domainId === selectedDomainId);
  }, [allAtlas, selectedDomainId]);

  const activePlate = useMemo(
    () =>
      filteredPlates.find((a) => a.id === selectedItemId) ??
      filteredPlates[0] ??
      allAtlas[0],
    [allAtlas, filteredPlates, selectedItemId]
  );

  useEffect(() => {
    if (!activePlate) return;
    setActiveHotspotId(activePlate.hotspots?.[0]?.id ?? null);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setCustomCompareId('');
    setImgError(false);
    setCmpImgError(false);
    recordVisit({
      id: activePlate.id,
      type: 'atlas',
      slugOrPath: `/atlas?item=${encodeURIComponent(activePlate.slug)}`,
      titleFa: activePlate.titleFa,
      titleEn: activePlate.titleEn,
    });
  }, [activePlate?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const primaryImage = activePlate
    ? defaultContentRepository.getImageById(activePlate.imageId)
    : undefined;

  const builtInComparisonImage =
    activePlate?.comparisonImageId
      ? defaultContentRepository.getImageById(activePlate.comparisonImageId)
      : undefined;

  const selectedComparisonPlate = useMemo(() => {
    if (customCompareId) {
      return allAtlas.find((a) => a.id === customCompareId);
    }
    return undefined;
  }, [allAtlas, customCompareId]);

  const comparisonImage =
    selectedComparisonPlate
      ? defaultContentRepository.getImageById(selectedComparisonPlate.imageId)
      : builtInComparisonImage;

  useEffect(() => {
    setCmpImgError(false);
  }, [comparisonImage?.id]);

  const activeHotspot = activePlate?.hotspots?.find((h) => h.id === activeHotspotId);

  const selectPlate = (slug: string, id: string) => {
    setSelectedItemId(id);
    setMissingParamSlug(null);
    const next = new URLSearchParams(searchParams);
    next.set('item', slug);
    setSearchParams(next, { replace: true });
  };

  const handleSelectDomain = (domainId: string) => {
    setSelectedDomainId(domainId);
    const domainList =
      domainId === 'all' ? allAtlas : allAtlas.filter((a) => a.domainId === domainId);
    const stillInList = domainList.find((a) => a.id === selectedItemId);
    const target = stillInList ?? domainList[0];
    if (target) {
      selectPlate(target.slug, target.id);
    }
  };

  const resetViewport = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    setIsDragging(true);
    setDragOrigin({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || zoom <= 1) return;
    setPan({
      x: Math.max(-220, Math.min(220, e.clientX - dragOrigin.x)),
      y: Math.max(-220, Math.min(220, e.clientY - dragOrigin.y)),
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  if (!activePlate) {
    return null;
  }

  const linkedTasks = activePlate.relatedTaskIds
    .map((tid) => getTaskById(tid))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const linkedGlossaryTerms = (activePlate.relatedGlossaryIds ?? [])
    .map((gid) => defaultContentRepository.getGlossaryById(gid))
    .filter((g): g is GlossaryEntry => Boolean(g));

  const refs = getReferencesByIds(activePlate.referenceIds);
  const saved = isAtlasSaved(activePlate.id);

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums flex-wrap">
          <span>اطلس تعاملی چندحوزه‌ای</span>
          <span aria-hidden="true">·</span>
          <span>{toPersianDigits(domains.length)} حوزه آموزشی</span>
          <span aria-hidden="true">·</span>
          <span>{toPersianDigits(allAtlas.length)} پلاک و نمای تخصصی</span>
        </div>
        <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
          اطلس تعاملی دندانپزشکی پره‌کلینیک
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          بررسی نمای‌های آناتومیک، طرح‌های تراش، اندودانتیکس، رادیولوژی و ابزارهای کلیدی با بزرگ‌نمایی دقیق، نقاط تعاملی (Hotspots)، مقایسه دوپلاک هم‌زمان و ارجاع به تمرین‌ها و واژه‌نامه.
        </p>
      </header>

      {missingParamSlug && (
        <div
          role="status"
          className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-4 py-2.5 flex items-center justify-between gap-3 text-xs text-amber-900 dark:text-amber-200"
        >
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>
              پلاک با شناسه <span dir="ltr" className="font-mono font-semibold">{missingParamSlug}</span> یافت نشد؛ اولین پلاک اطلس نمایش داده شد.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMissingParamSlug(null)}
            aria-label="بستن پیام"
            className="p-1 rounded-lg hover:bg-amber-200/50 dark:hover:bg-amber-900/50"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Domain Filter Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => handleSelectDomain('all')}
          className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
            selectedDomainId === 'all'
              ? 'bg-[#0F2544] dark:bg-teal-600 text-white'
              : 'bg-white dark:bg-[#101E33] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
          }`}
        >
          همه حوزه‌ها ({toPersianDigits(allAtlas.length)})
        </button>
        {domains.map((dom) => (
          <button
            key={dom.domainId}
            type="button"
            onClick={() => handleSelectDomain(dom.domainId)}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              selectedDomainId === dom.domainId
                ? 'bg-[#0F2544] dark:bg-teal-600 text-white'
                : 'bg-white dark:bg-[#101E33] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {dom.titleFa} ({toPersianDigits(dom.count)})
          </button>
        ))}
      </div>

      {/* Main 2-Column Interactive Atlas Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Plate List Sidebar */}
        <aside className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-100 tabular-nums">
            <span>فهرست نماهای اطلس</span>
            <span className="text-slate-500">{toPersianDigits(filteredPlates.length)} نما</span>
          </div>
          <div className="max-h-[420px] lg:max-h-[680px] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
            {filteredPlates.map((plate) => {
              const active = plate.id === activePlate.id;
              return (
                <button
                  key={plate.id}
                  type="button"
                  onClick={() => selectPlate(plate.slug, plate.id)}
                  className={`w-full px-4 py-3 text-start transition-colors space-y-1 ${
                    active
                      ? 'bg-teal-50/80 dark:bg-teal-950/40 border-s-4 border-teal-600'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] text-teal-700 dark:text-teal-400">
                    <span>{plate.domainTitleFa}</span>
                    {plate.supportsHotspots && (
                      <span className="font-semibold">نقاط تعاملی</span>
                    )}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                    {plate.titleFa}
                  </div>
                  <div dir="ltr" className="text-[11px] text-slate-500 text-end truncate">
                    {plate.titleEn}
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Viewer + Callouts Stage */}
        <section className="lg:col-span-8 space-y-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-teal-700 dark:text-teal-400 flex-wrap">
                  <span>{activePlate.domainTitleFa}</span>
                  <span aria-hidden="true">·</span>
                  <span>{EVIDENCE_LABELS[activePlate.evidenceClassification]}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[#0F2544] dark:text-white">
                  {activePlate.titleFa}
                </h2>
                <p dir="ltr" className="text-xs text-slate-500 dark:text-slate-400 text-end">
                  {activePlate.titleEn}
                </p>
              </div>

              <button
                type="button"
                onClick={() => toggleSavedAtlas(activePlate.id, activePlate.titleFa)}
                aria-pressed={saved}
                className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                  saved
                    ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                <span>{saved ? 'ذخیره شده' : 'ذخیره نما'}</span>
              </button>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {activePlate.descriptionFa}
            </p>

            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(3, Number((z + 0.5).toFixed(1))))}
                  aria-label="بزرگ‌نمایی تصویر"
                  className="min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <ZoomIn className="w-4 h-4" />
                  <span>بزرگ‌تر</span>
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, Number((z - 0.5).toFixed(1))))}
                  aria-label="کوچک‌نمایی تصویر"
                  className="min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <ZoomOut className="w-4 h-4" />
                  <span>کوچک‌تر</span>
                </button>
                <button
                  type="button"
                  onClick={resetViewport}
                  className="min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 tabular-nums"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>بازنشانی ({toPersianDigits(zoom)}×)</span>
                </button>
                {zoom > 1 && (
                  <span className="text-[11px] text-teal-700 dark:text-teal-400 inline-flex items-center gap-1 px-2">
                    <Move className="w-3.5 h-3.5" />
                    <span>برای جابه‌جایی روی تصویر بکشید</span>
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setCompareMode((prev) => !prev)}
                  aria-pressed={compareMode}
                  className={`min-h-[40px] px-3 rounded-xl border text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
                    compareMode
                      ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Columns2 className="w-4 h-4" />
                  <span>حالت مقایسه دوتایی</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFullscreenOpen(true)}
                  className="min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium inline-flex items-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span>تمام‌صفحه</span>
                </button>
              </div>
            </div>

            {/* Interactive Canvas + Optional Side-by-Side Comparison */}
            <div className={`grid gap-4 ${compareMode ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                className={`relative rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden min-h-[280px] sm:min-h-[360px] flex items-center justify-center select-none ${
                  zoom > 1 ? 'cursor-grab active:cursor-grabbing' : ''
                }`}
              >
                {primaryImage && !imgError ? (
                  <div
                    className="relative inline-block transition-transform duration-150"
                    style={{
                      transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                      transformOrigin: 'center center',
                    }}
                  >
                    <img
                      key={primaryImage.localPath}
                      src={primaryImage.localPath}
                      alt={primaryImage.altFa}
                      draggable={false}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="max-h-[420px] w-auto object-contain mx-auto"
                    />
                    {activePlate.supportsHotspots &&
                      (activePlate.hotspots ?? []).map((spot, idx) => {
                        const selected = spot.id === activeHotspotId;
                        return (
                          <button
                            key={spot.id}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveHotspotId(spot.id);
                            }}
                            style={{
                              left: `${spot.xPercent}%`,
                              top: `${spot.yPercent}%`,
                            }}
                            aria-label={`نقطه ${toPersianDigits(idx + 1)}: ${spot.labelFa}`}
                            className={`absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full border-2 text-[11px] font-bold flex items-center justify-center shadow-md transition-transform ${
                              selected
                                ? 'bg-teal-600 text-white border-white scale-125 z-10'
                                : 'bg-[#0F2544]/90 text-white border-white/90 hover:scale-110'
                            }`}
                          >
                            {toPersianDigits(idx + 1)}
                          </button>
                        );
                      })}
                  </div>
                ) : (
                  <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-col items-center gap-2 p-6 text-center">
                    <AlertCircle className="w-6 h-6 text-amber-500" />
                    <span>بارگذاری تصویر پلاک با مشکل مواجه شد یا تصویر موجود نیست.</span>
                  </div>
                )}
              </div>

              {compareMode && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-3 space-y-2.5 flex flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
                      نمای مقایسه:
                    </span>
                    <select
                      value={customCompareId}
                      onChange={(e) => setCustomCompareId(e.target.value)}
                      aria-label="انتخاب پلاک برای مقایسه"
                      className="h-9 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#101E33] text-xs text-slate-800 dark:text-slate-100 max-w-[230px]"
                    >
                      <option value="">
                        {builtInComparisonImage ? 'مقایسه استاندارد پلاک (تصویر بالینی)' : 'انتخاب نمای دیگر برای مقایسه...'}
                      </option>
                      {allAtlas
                        .filter((a) => a.id !== activePlate.id)
                        .map((a) => (
                          <option key={a.id} value={a.id}>
                            {a.titleFa}
                          </option>
                        ))}
                    </select>
                  </div>
                  <div className="flex-1 min-h-[240px] rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-center p-2 overflow-hidden">
                    {comparisonImage && !cmpImgError ? (
                      <img
                        key={comparisonImage.localPath}
                        src={comparisonImage.localPath}
                        alt={comparisonImage.altFa}
                        referrerPolicy="no-referrer"
                        onError={() => setCmpImgError(true)}
                        className="max-h-[340px] w-auto object-contain"
                      />
                    ) : comparisonImage && cmpImgError ? (
                      <span className="text-xs text-amber-600 dark:text-amber-400 text-center px-4">
                        تصویر مقایسه در حال حاضر قابل بارگذاری نیست.
                      </span>
                    ) : (
                      <span className="text-xs text-slate-500 text-center px-4">
                        برای این پلاک تصویر مقایسه پیش‌فرض ثبت نشده است؛ از منوی بالا هر یک از نماهای دیگر را برای مقایسه کنارهم انتخاب کنید.
                      </span>
                    )}
                  </div>
                  {comparisonImage && !cmpImgError && (
                    <div className="text-[11px] text-slate-600 dark:text-slate-300">
                      {comparisonImage.captionFa}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Active Hotspot Detail Card */}
            {activePlate.supportsHotspots && activeHotspot && (
              <div className="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/30 p-4 space-y-1.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="text-sm font-bold text-[#0F2544] dark:text-white flex items-center gap-2">
                    <Eye className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                    <span>{activeHotspot.labelFa}</span>
                  </div>
                  <span dir="ltr" className="text-xs font-semibold text-teal-700 dark:text-teal-300">
                    {activeHotspot.labelEn}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {activeHotspot.descriptionFa}
                </p>
                {activeHotspot.relatedGlossaryId && (
                  <Link
                    to={`/library?tab=glossary&q=${encodeURIComponent(activeHotspot.labelEn)}`}
                    className="inline-flex text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline pt-1"
                  >
                    مشاهده در واژه‌نامه تخصصی دوزبانه
                  </Link>
                )}
              </div>
            )}

            {/* Structured Callouts */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
                <Info className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                <span>
                  {activePlate.supportsHotspots
                    ? 'نکات ساختاری و راهنمای بخش‌های تصویر'
                    : 'راهنمای ساختاری پلاک (لندمارک‌های کلیدی)'}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activePlate.structuredCallouts.map((c, idx) => {
                  const matchingSpot = activePlate.supportsHotspots
                    ? activePlate.hotspots?.[idx]
                    : undefined;
                  const isSpotActive = matchingSpot && matchingSpot.id === activeHotspotId;
                  return (
                    <div
                      key={idx}
                      onClick={() => matchingSpot && setActiveHotspotId(matchingSpot.id)}
                      className={`rounded-xl border p-3 space-y-1 transition-colors ${
                        matchingSpot ? 'cursor-pointer' : ''
                      } ${
                        isSpotActive
                          ? 'border-teal-500 bg-teal-50/70 dark:bg-teal-950/30'
                          : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/30 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-xs font-bold text-[#0F2544] dark:text-white flex items-center gap-1.5">
                          {matchingSpot && (
                            <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#0F2544] text-white text-[10px] shrink-0">
                              {toPersianDigits(idx + 1)}
                            </span>
                          )}
                          <span>{c.labelFa}</span>
                        </span>
                        {c.labelEn && (
                          <span dir="ltr" className="text-[11px] text-teal-700 dark:text-teal-400">
                            {c.labelEn}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {c.noteFa}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* License Attribution */}
            {primaryImage && (
              <div className="rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 px-4 py-3 text-[11px] text-slate-500 dark:text-slate-400 space-y-1">
                <div>
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    منبع و مجوز تصویر:
                  </span>{' '}
                  {primaryImage.source} · <span dir="ltr">{primaryImage.license}</span> ·{' '}
                  {primaryImage.creator}
                </div>
                <div>{primaryImage.usageRights}</div>
              </div>
            )}

            {/* Cross-Links to Tasks, Glossary & References */}
            {linkedTasks.length > 0 && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  تمرین‌های مرتبط:
                </span>
                {linkedTasks.map((t) => (
                  <Link
                    key={t.id}
                    to={`/tasks/${t.slug}`}
                    className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-medium text-[#0F2544] dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/60 inline-flex items-center"
                  >
                    {t.titleFa}
                  </Link>
                ))}
              </div>
            )}

            {linkedGlossaryTerms.length > 0 && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                  <span>واژه‌نامه مرتبط:</span>
                </span>
                {linkedGlossaryTerms.map((term) => (
                  <Link
                    key={term.id}
                    to={`/library?tab=glossary&q=${encodeURIComponent(term.termEn)}`}
                    className="min-h-[34px] px-3 py-1 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/40 text-xs font-medium text-teal-800 dark:text-teal-300 hover:bg-teal-100 dark:hover:bg-teal-900/60 inline-flex items-center gap-1.5"
                  >
                    <span>{term.termFa}</span>
                    <span dir="ltr" className="text-[10px] opacity-75">
                      ({term.termEn})
                    </span>
                  </Link>
                ))}
              </div>
            )}

            {refs.length > 0 && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-slate-100">
                  <BookOpen className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                  <span>منابع علمی مرجع</span>
                </div>
                <ReferenceList references={refs} />
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Fullscreen Modal with Interactive Hotspots */}
      {fullscreenOpen && primaryImage && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xs flex flex-col p-4 sm:p-6 gap-3"
          role="dialog"
          aria-modal="true"
          aria-label={activePlate.titleFa}
        >
          <div className="flex items-center justify-between gap-4 text-white">
            <div>
              <h2 className="text-base font-bold">{activePlate.titleFa}</h2>
              <p dir="ltr" className="text-xs text-slate-300">
                {activePlate.titleEn}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setFullscreenOpen(false)}
              aria-label="بستن نمایش تمام‌صفحه"
              className="min-h-[44px] min-w-[44px] rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center overflow-auto bg-white rounded-2xl p-4">
            {!imgError ? (
              <div className="relative inline-block">
                <img
                  key={`fs-${primaryImage.localPath}`}
                  src={primaryImage.localPath}
                  alt={primaryImage.altFa}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="max-h-[75vh] max-w-full object-contain"
                />
                {activePlate.supportsHotspots &&
                  (activePlate.hotspots ?? []).map((spot, idx) => {
                    const selected = spot.id === activeHotspotId;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActiveHotspotId(spot.id)}
                        style={{
                          left: `${spot.xPercent}%`,
                          top: `${spot.yPercent}%`,
                        }}
                        aria-label={`نقطه ${toPersianDigits(idx + 1)}: ${spot.labelFa}`}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border-2 text-xs font-bold flex items-center justify-center shadow-lg transition-transform ${
                          selected
                            ? 'bg-teal-600 text-white border-white scale-125 z-10'
                            : 'bg-[#0F2544]/90 text-white border-white/90 hover:scale-110'
                        }`}
                      >
                        {toPersianDigits(idx + 1)}
                      </button>
                    );
                  })}
              </div>
            ) : (
              <div className="text-sm text-slate-500">تصویر در دسترس نیست</div>
            )}
          </div>

          {activePlate.supportsHotspots && activeHotspot && (
            <div className="rounded-xl bg-slate-900/90 border border-slate-700 px-4 py-3 text-white flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <div className="text-sm font-bold text-teal-300">{activeHotspot.labelFa}</div>
                <div className="text-xs text-slate-200">{activeHotspot.descriptionFa}</div>
              </div>
              <span dir="ltr" className="text-xs text-teal-400 font-semibold">
                {activeHotspot.labelEn}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

