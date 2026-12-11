import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  ClipboardCheck,
  FileText,
  FlaskConical,
  Image as ImageIcon,
  Layers,
  Wrench,
} from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';
import {
  getAllCategories,
  getCategoryBySlug,
  getImagesByCategoryId,
  getInstrumentsForTask,
  getMaterialsForTask,
  getReferencesByIds,
  getTasksByCategoryId,
} from '@/src/data';
import {
  getContentStatusLabel,
  getDifficultyLabel,
  toPersianDigits,
} from '@/src/utils/persian';
import { CategoryIcon } from '@/src/components/common/CategoryIcon';
import { EmptyState } from '@/src/components/common/EmptyState';
import { ImageGallery } from '@/src/components/educational/ImageGallery';
import { ReferenceList } from '@/src/components/educational/ReferenceList';

export const CategoryDetailPage: React.FC = () => {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const {
    isCategorySaved,
    toggleSavedCategory,
    isPageSaved,
    toggleSavedPage,
    recordVisit,
    state,
  } = useAppState();

  const category = categorySlug ? getCategoryBySlug(categorySlug) : undefined;
  const allCategories = getAllCategories();

  useEffect(() => {
    if (category) {
      recordVisit({
        id: category.id,
        type: 'category',
        slugOrPath: `/modules/${category.slug}`,
        titleFa: category.titleFa,
        titleEn: category.titleEn,
      });
    }
  }, [category, recordVisit]);

  if (!category) {
    return (
      <div className="py-8">
        <EmptyState
          icon={Layers}
          title="بخش موردنظر یافت نشد"
          description="نشانی بخش فانتوم واردشده در فهرست فعلی وجود ندارد. می‌توانید از فهرست کامل بخش‌ها گزینه درست را انتخاب کنید."
          actionLabel="بازگشت به فهرست فانتوم‌ها"
          actionTo="/modules"
        />
      </div>
    );
  }

  const tasks = getTasksByCategoryId(category.id);
  const categoryImages = getImagesByCategoryId(category.id);
  const referenceIds = Array.from(new Set(tasks.flatMap((t) => t.referenceIds)));
  const references = getReferencesByIds(referenceIds);

  const uniqueInstruments = Array.from(
    new Set(tasks.flatMap((t) => t.requiredInstruments))
  );
  const uniqueMaterials = Array.from(
    new Set(tasks.flatMap((t) => t.requiredMaterials))
  );
  const linkedInstrumentItems = Array.from(
    new Map(
      tasks.flatMap((t) => getInstrumentsForTask(t)).map((i) => [i.id, i])
    ).values()
  );
  const linkedMaterialItems = Array.from(
    new Map(
      tasks.flatMap((t) => getMaterialsForTask(t)).map((m) => [m.id, m])
    ).values()
  );
  const uniqueDeliverables = tasks.flatMap((t) => t.deliverables);

  const completedTasksCount = tasks.filter((t) =>
    state.completedTaskIds.includes(t.id)
  ).length;
  const progressPercent =
    tasks.length > 0 ? Math.round((completedTasksCount / tasks.length) * 100) : 0;

  const currentIdx = allCategories.findIndex((c) => c.id === category.id);
  const prevCategory = currentIdx > 0 ? allCategories[currentIdx - 1] : undefined;
  const nextCategory =
    currentIdx >= 0 && currentIdx < allCategories.length - 1
      ? allCategories[currentIdx + 1]
      : undefined;

  const savedCategory = isCategorySaved(category.id);
  const pagePath = `/modules/${category.slug}`;
  const savedPage = isPageSaved(pagePath);

  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <nav aria-label="مسیر صفحه" className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
        <Link to="/" className="hover:text-slate-900 dark:hover:text-white">
          صفحه اصلی
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/modules" className="hover:text-slate-900 dark:hover:text-white">
          فهرست فانتوم‌ها
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-slate-900 dark:text-slate-100 font-medium">
          {category.titleFa}
        </span>
      </nav>

      {/* Category Header / Intro */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#0F2544] dark:bg-teal-950/80 text-white dark:text-teal-300 flex items-center justify-center shrink-0">
              <CategoryIcon icon={category.icon} className="w-7 h-7" />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums flex-wrap">
                <span>بخش {toPersianDigits(category.order)}</span>
                <span aria-hidden="true">·</span>
                <span>{getContentStatusLabel(category.contentStatus)}</span>
                <span aria-hidden="true">·</span>
                <span>{toPersianDigits(tasks.length)} تمرین ثبت‌شده</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2544] dark:text-white">
                {category.titleFa}
              </h1>
              <p dir="ltr" className="text-sm font-medium text-teal-700 dark:text-teal-400 text-end">
                {category.titleEn}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
            <button
              type="button"
              onClick={() => toggleSavedCategory(category.id, category.titleFa)}
              aria-pressed={savedCategory}
              className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
                savedCategory
                  ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${savedCategory ? 'fill-current' : ''}`} />
              <span>{savedCategory ? 'بخش ذخیره شد' : 'ذخیره بخش'}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                toggleSavedPage({
                  path: pagePath,
                  titleFa: `صفحه فانتوم ${category.titleFa}`,
                  titleEn: category.titleEn,
                })
              }
              aria-pressed={savedPage}
              className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap ${
                savedPage
                  ? 'border-[#0F2544] bg-[#0F2544] text-white dark:border-teal-500 dark:bg-teal-600'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span>{savedPage ? 'صفحه نشان‌شده' : 'نشان‌کردن صفحه'}</span>
            </button>
          </div>
        </div>

        <p className="mt-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          {category.descriptionFa}
        </p>

        {/* Student Progress Strip */}
        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400">پیشرفت دانشجو در این بخش</span>
            <div className="mt-1 font-bold tabular-nums text-slate-900 dark:text-white">
              {tasks.length > 0
                ? `${toPersianDigits(progressPercent)}٪ (${toPersianDigits(completedTasksCount)} از ${toPersianDigits(tasks.length)})`
                : '۰٪'}
            </div>
          </div>
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400">تعداد مباحث و سرفصل‌ها</span>
            <div className="mt-1 font-bold tabular-nums text-slate-900 dark:text-white">
              {toPersianDigits(tasks.length)} عنوان
            </div>
          </div>
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400">منابع علمی متصل</span>
            <div className="mt-1 font-bold tabular-nums text-slate-900 dark:text-white">
              {toPersianDigits(references.length)} منبع معتبر
            </div>
          </div>
        </div>
      </section>

      {/* Topics & Practical Exercises */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            مباحث آموزشی و تمرین‌های عملی
          </h2>
          <Link
            to="/tasks/structure-template"
            className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline whitespace-nowrap"
          >
            مشاهده قالب ۲۰بخشی تمرین
          </Link>
        </div>

        {tasks.length === 0 ? (
          <EmptyState
            icon={FileText}
            title="هنوز تمرینی برای این بخش ثبت نشده است"
            description="می‌توانید سایر بخش‌های فانتوم یا ساختار استاندارد ۲۰بخشی تمرین‌های فانتوم‌یار را مرور کنید."
            actionLabel="مشاهده الگوی صفحه تمرین عملی"
            actionTo="/tasks/structure-template"
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tasks.map((task) => {
              const done = state.completedTaskIds.includes(task.id);
              return (
                <Link
                  key={task.id}
                  to={`/tasks/${task.slug}`}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 hover:border-teal-500/50 transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400 mb-1.5 tabular-nums">
                      <span>
                        {getDifficultyLabel(task.difficulty)} · {task.estimatedDuration}
                      </span>
                      {done && (
                        <span className="font-semibold text-teal-700 dark:text-teal-400">
                          تکمیل‌شده
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {task.titleFa}
                    </h3>
                    <p dir="ltr" className="text-xs text-slate-500 dark:text-slate-400 text-end">
                      {task.titleEn}
                    </p>
                    <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                      {task.shortDescription}
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold text-teal-700 dark:text-teal-400">
                    <span>مشاهده راهنمای ۲۰بخشی تمرین</span>
                    <ArrowLeft className="w-4 h-4" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* Reusable Structured Category Panels */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Wrench className="w-5 h-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                ابزارهای موردنیاز بخش
              </h3>
            </div>
            <Link to="/library?tab=instruments" className="text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline">
              کتابخانه ابزارها
            </Link>
          </div>
          {uniqueInstruments.length === 0 && linkedInstrumentItems.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              ابزاری برای این بخش ثبت نشده است.
            </p>
          ) : (
            <div className="space-y-3">
              {linkedInstrumentItems.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {linkedInstrumentItems.map((item) => (
                    <Link
                      key={item.id}
                      to={`/library?tab=instruments&item=${encodeURIComponent(item.slug)}`}
                      className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0F2544] dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/60 transition-colors"
                    >
                      {item.nameFa}
                    </Link>
                  ))}
                </div>
              )}
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
                {uniqueInstruments.map((inst) => (
                  <li key={inst}>{inst}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <FlaskConical className="w-5 h-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                مواد مصرفی آزمایشگاهی
              </h3>
            </div>
            <Link to="/library?tab=materials" className="text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline">
              کتابخانه مواد
            </Link>
          </div>
          {uniqueMaterials.length === 0 && linkedMaterialItems.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              ماده مصرفی خاصی برای این بخش ثبت نشده است.
            </p>
          ) : (
            <div className="space-y-3">
              {linkedMaterialItems.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {linkedMaterialItems.map((item) => (
                    <Link
                      key={item.id}
                      to={`/library?tab=materials&item=${encodeURIComponent(item.slug)}`}
                      className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0F2544] dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-950/60 transition-colors"
                    >
                      {item.nameFa}
                    </Link>
                  ))}
                </div>
              )}
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc list-inside">
                {uniqueMaterials.map((mat) => (
                  <li key={mat}>{mat}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-3">
          <div className="flex items-center gap-2.5">
            <ClipboardCheck className="w-5 h-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              موارد قابل تحویل به استاد
            </h3>
          </div>
          {uniqueDeliverables.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              محتوای مستند این بخش در مرحله بعد اضافه خواهد شد.
            </p>
          ) : (
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {uniqueDeliverables.map((del) => (
                <li key={del.id}>{del.title}</li>
              ))}
            </ul>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-3">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              فهرست منابع علمی
            </h3>
          </div>
          <ReferenceList
            references={references}
            emptyMessage="منبع علمی این بخش هنوز ثبت نشده است."
          />
        </div>
      </section>

      {/* Image Gallery */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-5 space-y-3">
        <div className="flex items-center gap-2.5">
          <ImageIcon className="w-5 h-5 text-teal-700 dark:text-teal-400" aria-hidden="true" />
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            گالری تصاویر آموزشی بخش
          </h3>
        </div>
        <ImageGallery
          images={categoryImages}
          emptyMessage="تصویر مستندی برای این بخش هنوز ثبت نشده است."
        />
      </section>

      {/* Next / Previous Category Navigation */}
      <nav
        aria-label="جابه‌جایی بین بخش‌های فانتوم"
        className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3"
      >
        {prevCategory ? (
          <Link
            to={`/modules/${prevCategory.slug}`}
            className="min-h-[48px] px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] hover:border-teal-500/50 flex items-center gap-3 transition-colors"
          >
            <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
            <div className="text-start">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">بخش قبلی</div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {prevCategory.titleFa}
              </div>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextCategory && (
          <Link
            to={`/modules/${nextCategory.slug}`}
            className="min-h-[48px] px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] hover:border-teal-500/50 flex items-center justify-between sm:justify-end gap-3 transition-colors"
          >
            <div className="text-start sm:text-end">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">بخش بعدی</div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {nextCategory.titleFa}
              </div>
            </div>
            <ArrowLeft className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </div>
  );
};
