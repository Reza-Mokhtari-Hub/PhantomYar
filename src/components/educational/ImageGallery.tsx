import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Maximize2,
  X,
} from 'lucide-react';
import type { EducationalImage, ImageType } from '@/src/types/content';
import { toPersianDigits } from '@/src/utils/persian';

interface ImageGalleryProps {
  images: EducationalImage[];
  emptyMessage?: string;
  aspectRatio?: '4/3' | '16/9' | '1/1';
}

function getImageTypeLabel(type: ImageType): string {
  switch (type) {
    case 'main-task':
      return 'تصویر اصلی تمرین';
    case 'step':
      return 'تصویر مرحله‌ای';
    case 'photograph':
      return 'عکس آزمایشگاهی';
    case 'diagram':
      return 'نمودار آموزشی';
    case 'instrument':
      return 'ابزار دندانپزشکی';
    case 'material':
      return 'ماده مصرفی';
    case 'radiograph':
      return 'تصویر رادیوگرافی';
    case 'anatomy-model':
      return 'مدل آناتومیک';
    case 'reference-illustration':
      return 'طراحی مرجع';
    case 'comparison-before':
      return 'نمای پیش از انجام';
    case 'comparison-after':
      return 'نمای پس از انجام';
  }
}

export const ImageGallery: React.FC<ImageGalleryProps> = ({
  images,
  emptyMessage = 'تصاویر مستند با ذکر منبع، پدیدآورنده و مجوز استفاده در مرحله بعد به پروژه افزوده می‌شوند.',
  aspectRatio = '4/3',
}) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const sortedImages = [...images].sort((a, b) => a.order - b.order);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % sortedImages.length
        );
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + sortedImages.length) % sortedImages.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, sortedImages.length]);

  if (sortedImages.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-slate-900/30 p-5 flex flex-col items-center justify-center text-center gap-2">
        <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500 flex items-center justify-center">
          <ImageIcon className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
          فضای گالری تصاویر آموزشی محلی
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md leading-relaxed">
          {emptyMessage}
        </p>
      </div>
    );
  }

  const ratioClass =
    aspectRatio === '16/9'
      ? 'aspect-video'
      : aspectRatio === '1/1'
        ? 'aspect-square'
        : 'aspect-4/3';

  const activeImage =
    activeIndex !== null ? sortedImages[activeIndex] : undefined;

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {sortedImages.map((img, idx) => {
          const isFailed = Boolean(failedImages[img.id]);
          return (
            <figure
              key={img.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 overflow-hidden flex flex-col justify-between"
            >
              <div className={`relative w-full ${ratioClass} bg-slate-100 dark:bg-slate-800/80 overflow-hidden`}>
                {isFailed ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center gap-2 text-slate-500 dark:text-slate-400">
                    <ImageIcon className="w-7 h-7" aria-hidden="true" />
                    <span className="text-xs font-medium">{img.altFa}</span>
                    <span className="text-[11px]">فایل تصویر محلی در دسترس نیست</span>
                  </div>
                ) : (
                  <>
                    <img
                      src={img.localPath}
                      alt={img.altFa}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [img.id]: true }))
                      }
                      className={`w-full h-full ${
                        img.imageType === 'diagram' || img.localPath.endsWith('.svg')
                          ? 'object-contain bg-white dark:bg-slate-900 p-2'
                          : 'object-cover'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`بزرگنمایی تصویر: ${img.captionFa}`}
                      className="no-print absolute bottom-2.5 end-2.5 min-h-[38px] min-w-[38px] px-2.5 rounded-lg bg-slate-950/70 text-white text-xs inline-flex items-center gap-1.5 hover:bg-slate-950 transition-colors"
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>بزرگنمایی</span>
                    </button>
                  </>
                )}
              </div>

              <figcaption className="p-3.5 text-xs space-y-1">
                <div className="text-[11px] font-medium text-teal-700 dark:text-teal-400">
                  {getImageTypeLabel(img.imageType)}
                </div>
                <div className="font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                  {img.captionFa}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">
                  منبع: {img.source} · پدیدآورنده: {img.creator} · مجوز: {img.license}
                </div>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* Accessible Full-Screen Lightbox Viewer */}
      {activeImage && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xs flex flex-col justify-between p-4 sm:p-6 no-print"
          role="dialog"
          aria-modal="true"
          aria-label={`نمایش تصویر: ${activeImage.captionFa}`}
        >
          <div className="flex items-center justify-between gap-4 text-white">
            <div className="text-xs sm:text-sm font-medium tabular-nums">
              تصویر {toPersianDigits(activeIndex + 1)} از {toPersianDigits(sortedImages.length)} ·{' '}
              {getImageTypeLabel(activeImage.imageType)}
            </div>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="بستن نمایش تمام‌صفحه"
              className="min-h-[44px] min-w-[44px] rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center gap-3 my-4 min-h-0">
            {sortedImages.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + sortedImages.length) % sortedImages.length
                  )
                }
                aria-label="تصویر قبلی"
                className="min-h-[48px] min-w-[48px] rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}

            <div className="max-h-full max-w-4xl flex items-center justify-center overflow-hidden rounded-xl bg-slate-900">
              {failedImages[activeImage.id] ? (
                <div className="p-12 text-center text-slate-300 space-y-2">
                  <ImageIcon className="w-10 h-10 mx-auto" />
                  <p className="text-sm">{activeImage.altFa}</p>
                </div>
              ) : (
                <img
                  src={activeImage.localPath}
                  alt={activeImage.altFa}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-auto object-contain"
                />
              )}
            </div>

            {sortedImages.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % sortedImages.length)
                }
                aria-label="تصویر بعدی"
                className="min-h-[48px] min-w-[48px] rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}
          </div>

          <div className="max-w-3xl mx-auto text-center text-white space-y-1">
            <div className="text-sm font-semibold">{activeImage.captionFa}</div>
            <div className="text-xs text-slate-300">
              منبع: {activeImage.source} · پدیدآورنده: {activeImage.creator} · حقوق استفاده:{' '}
              {activeImage.usageRights}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
