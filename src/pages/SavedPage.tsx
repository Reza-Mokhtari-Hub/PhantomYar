import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  BookmarkX,
  BookOpen,
  FileText,
  Layers,
  NotebookPen,
  Pencil,
  Trash2,
} from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';
import { getCategoryById, getReferenceById, getTaskById } from '@/src/data';
import { formatPersianDateTime, toPersianDigits } from '@/src/utils/persian';
import { ConfirmDialog } from '@/src/components/common/ConfirmDialog';
import { EmptyState } from '@/src/components/common/EmptyState';

type SavedTab = 'all' | 'categories' | 'tasks' | 'references' | 'pages' | 'notes';

export const SavedPage: React.FC = () => {
  const {
    state,
    toggleSavedCategory,
    toggleSavedTask,
    toggleSavedReference,
    toggleSavedPage,
    setTaskNote,
    deleteTaskNote,
  } = useAppState();
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab');
  const [activeTab, setActiveTab] = useState<SavedTab>(
    tabParam === 'notes' ||
      tabParam === 'categories' ||
      tabParam === 'tasks' ||
      tabParam === 'references' ||
      tabParam === 'pages'
      ? tabParam
      : 'all'
  );
  const [editingNoteTaskId, setEditingNoteTaskId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState('');
  const [deleteNoteTargetId, setDeleteNoteTargetId] = useState<string | null>(null);

  useEffect(() => {
    if (
      tabParam === 'notes' ||
      tabParam === 'categories' ||
      tabParam === 'tasks' ||
      tabParam === 'references' ||
      tabParam === 'pages'
    ) {
      setActiveTab(tabParam);
    }
  }, [tabParam]);

  const handleSelectTab = (tab: SavedTab) => {
    setActiveTab(tab);
    if (tab === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ tab });
    }
  };

  const savedCategories = state.savedCategoryIds
    .map((id) => getCategoryById(id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const savedTasks = state.savedTaskIds
    .map((id) => getTaskById(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const savedReferences = state.savedReferenceIds
    .map((id) => getReferenceById(id))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));
  const savedPages = state.savedPages;
  const notesList = Object.values(state.studentNotesByTask).sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt)
  );

  const totalSaved =
    savedCategories.length +
    savedTasks.length +
    savedReferences.length +
    savedPages.length;

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          ذخیره‌سازی محلی · {toPersianDigits(totalSaved)} مورد ذخیره‌شده ·{' '}
          {toPersianDigits(notesList.length)} یادداشت
        </div>
        <h1 className="text-2xl font-bold text-[#0F2544] dark:text-white">
          علاقه‌مندی‌ها و یادداشت‌های من
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
          بخش‌های فانتوم، تمرین‌ها، منابع علمی و یادداشت‌های شخصی که برای دسترسی سریع‌تر ذخیره کرده‌اید در حافظه دستگاه شما نگهداری می‌شوند.
        </p>
      </header>

      {/* Filter Tabs */}
      <div
        className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 overflow-x-auto max-w-full"
        role="tablist"
        aria-label="دسته‌بندی علاقه‌مندی‌ها"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'all'}
          onClick={() => handleSelectTab('all')}
          className={`min-h-[38px] px-3.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
            activeTab === 'all'
              ? 'bg-white dark:bg-[#101E33] text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          همه ({toPersianDigits(totalSaved + notesList.length)})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'categories'}
          onClick={() => handleSelectTab('categories')}
          className={`min-h-[38px] px-3.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
            activeTab === 'categories'
              ? 'bg-white dark:bg-[#101E33] text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          فانتوم‌ها ({toPersianDigits(savedCategories.length)})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'tasks'}
          onClick={() => handleSelectTab('tasks')}
          className={`min-h-[38px] px-3.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
            activeTab === 'tasks'
              ? 'bg-white dark:bg-[#101E33] text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          تمرین‌ها ({toPersianDigits(savedTasks.length)})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'references'}
          onClick={() => handleSelectTab('references')}
          className={`min-h-[38px] px-3.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
            activeTab === 'references'
              ? 'bg-white dark:bg-[#101E33] text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          منابع ({toPersianDigits(savedReferences.length)})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'pages'}
          onClick={() => handleSelectTab('pages')}
          className={`min-h-[38px] px-3.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
            activeTab === 'pages'
              ? 'bg-white dark:bg-[#101E33] text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          صفحات ({toPersianDigits(savedPages.length)})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'notes'}
          onClick={() => handleSelectTab('notes')}
          className={`min-h-[38px] px-3.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
            activeTab === 'notes'
              ? 'bg-white dark:bg-[#101E33] text-slate-900 dark:text-white shadow-xs'
              : 'text-slate-600 dark:text-slate-300'
          }`}
        >
          یادداشت‌ها ({toPersianDigits(notesList.length)})
        </button>
      </div>

      {totalSaved === 0 && notesList.length === 0 ? (
        <EmptyState
          icon={BookmarkX}
          title="هنوز موردی ذخیره نشده است"
          description="در صفحه فهرست فانتوم‌ها یا صفحات تمرین، روی آیکون نشان‌کردن بزنید یا یادداشت آزمایشگاهی خود را ثبت کنید تا اینجا نمایش داده شوند."
          actionLabel="مشاهده فهرست فانتوم‌ها"
          actionTo="/modules"
        />
      ) : (
        <div className="space-y-6">
          {/* Saved Categories */}
          {(activeTab === 'all' || activeTab === 'categories') && (
            <section className="space-y-3">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                بخش‌های فانتوم ذخیره‌شده
              </h2>
              {savedCategories.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  بخشی ذخیره نشده است.
                </p>
              ) : (
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] divide-y divide-slate-100 dark:divide-slate-800">
                  {savedCategories.map((cat) => (
                    <div
                      key={cat.id}
                      className="p-4 flex items-center justify-between gap-3"
                    >
                      <Link
                        to={`/modules/${cat.slug}`}
                        className="flex items-center gap-3 min-w-0 flex-1 group"
                      >
                        <Layers className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 group-hover:text-teal-700 dark:group-hover:text-teal-300 truncate">
                            {cat.titleFa}
                          </div>
                          <div dir="ltr" className="text-xs text-slate-500 text-end truncate">
                            {cat.titleEn}
                          </div>
                        </div>
                      </Link>
                      <div className="flex items-center gap-1 shrink-0">
                        <Link
                          to={`/modules/${cat.slug}`}
                          aria-label={`باز کردن ${cat.titleFa}`}
                          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          <ArrowLeft className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleSavedCategory(cat.id, cat.titleFa)}
                          aria-label={`حذف ${cat.titleFa} از علاقه‌مندی‌ها`}
                          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Saved Exercises */}
          {(activeTab === 'all' || activeTab === 'tasks') && (
            <section className="space-y-3">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                تمرین‌های عملی ذخیره‌شده
              </h2>
              {savedTasks.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  تمرین ذخیره‌شده‌ای وجود ندارد.
                </p>
              ) : (
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] divide-y divide-slate-100 dark:divide-slate-800">
                  {savedTasks.map((task) => (
                    <div
                      key={task.id}
                      className="p-4 flex items-center justify-between gap-3"
                    >
                      <Link
                        to={`/tasks/${task.slug}`}
                        className="flex items-center gap-3 min-w-0 flex-1"
                      >
                        <FileText className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                            {task.titleFa}
                          </div>
                          <div dir="ltr" className="text-xs text-slate-500 text-end truncate">
                            {task.titleEn}
                          </div>
                        </div>
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleSavedTask(task.id, task.titleFa)}
                        aria-label={`حذف ${task.titleFa}`}
                        className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Saved References */}
          {(activeTab === 'all' || activeTab === 'references') && (
            <section className="space-y-3">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                منابع علمی ذخیره‌شده
              </h2>
              {savedReferences.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  منبع علمی ذخیره‌شده‌ای وجود ندارد.
                </p>
              ) : (
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] divide-y divide-slate-100 dark:divide-slate-800">
                  {savedReferences.map((ref) => (
                    <div
                      key={ref.id}
                      className="p-4 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <BookOpen className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {ref.title}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {ref.authors.join('، ')} · {ref.publisher} (
                            {toPersianDigits(ref.publicationYear)})
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleSavedReference(ref.id, ref.title)}
                        aria-label={`حذف منبع ${ref.title}`}
                        className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-red-600 shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Saved Educational Pages */}
          {(activeTab === 'all' || activeTab === 'pages') && (
            <section className="space-y-3">
              <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                صفحات آموزشی ذخیره‌شده
              </h2>
              {savedPages.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  صفحه‌ای نشان‌گذاری نشده است.
                </p>
              ) : (
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] divide-y divide-slate-100 dark:divide-slate-800">
                  {savedPages.map((page) => (
                    <div
                      key={page.path}
                      className="p-4 flex items-center justify-between gap-3"
                    >
                      <Link
                        to={page.path}
                        className="flex items-center gap-3 min-w-0 flex-1"
                      >
                        <Bookmark className="w-5 h-5 text-teal-700 dark:text-teal-400 shrink-0" />
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                            {page.titleFa}
                          </div>
                          {page.titleEn && (
                            <div dir="ltr" className="text-xs text-slate-500 text-end truncate">
                              {page.titleEn}
                            </div>
                          )}
                        </div>
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleSavedPage(page)}
                        aria-label={`حذف ${page.titleFa}`}
                        className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Dedicated Student Notes Area */}
          {(activeTab === 'all' || activeTab === 'notes') && (
            <section className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  یادداشت‌های شخصی دانشجو
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  فقط روی این دستگاه ذخیره می‌شوند
                </span>
              </div>
              {notesList.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  هنوز یادداشتی ثبت نشده است. می‌توانید در پایین هر صفحه تمرین یا الگوی تمرین یادداشت بنویسید.
                </p>
              ) : (
                <div className="space-y-3">
                  {notesList.map((note) => {
                    const task = getTaskById(note.taskId);
                    const targetPath = task
                      ? `/tasks/${task.slug}`
                      : note.taskId === 'structure-template'
                        ? '/tasks/structure-template'
                        : null;
                    const displayTitle =
                      task?.titleFa ??
                      note.taskTitleFa ??
                      (note.taskId === 'structure-template'
                        ? 'الگوی استاندارد صفحه تمرین عملی'
                        : note.taskId);
                    const isEditing = editingNoteTaskId === note.taskId;

                    return (
                      <article
                        key={note.taskId}
                        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101E33] p-4 sm:p-5 space-y-3"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-2.5 min-w-0">
                            <NotebookPen className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0 mt-1" />
                            <div className="min-w-0">
                              {targetPath ? (
                                <Link
                                  to={targetPath}
                                  className="text-sm font-bold text-[#0F2544] dark:text-teal-300 hover:underline"
                                >
                                  {displayTitle}
                                </Link>
                              ) : (
                                <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                                  {displayTitle}
                                </div>
                              )}
                              <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                                آخرین ویرایش: {formatPersianDateTime(note.updatedAt)}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                setEditingNoteTaskId(isEditing ? null : note.taskId);
                                setEditDraft(note.content);
                              }}
                              aria-label="ویرایش یادداشت"
                              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-500 hover:text-teal-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeleteNoteTargetId(note.taskId)}
                              aria-label="حذف یادداشت"
                              className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {isEditing ? (
                          <div className="space-y-2">
                            <textarea
                              value={editDraft}
                              onChange={(e) => setEditDraft(e.target.value)}
                              rows={3}
                              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 p-3 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600/30"
                            />
                            <div className="flex justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingNoteTaskId(null)}
                                className="min-h-[38px] px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium"
                              >
                                انصراف
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setTaskNote(note.taskId, editDraft, displayTitle);
                                  setEditingNoteTaskId(null);
                                }}
                                className="min-h-[38px] px-4 rounded-lg bg-[#0F2544] dark:bg-teal-600 text-white text-xs font-semibold"
                              >
                                ذخیره تغییرات
                              </button>
                            </div>
                          </div>
                        ) : (
                          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                            {note.content}
                          </p>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}
        </div>
      )}

      <ConfirmDialog
        open={deleteNoteTargetId !== null}
        title="حذف یادداشت شخصی"
        description="آیا از حذف این یادداشت مطمئن هستید؟ این عمل قابل بازگشت نیست."
        confirmLabel="بله، حذف شود"
        onConfirm={() => {
          if (deleteNoteTargetId) {
            deleteTaskNote(deleteNoteTargetId);
          }
          setDeleteNoteTargetId(null);
        }}
        onCancel={() => setDeleteNoteTargetId(null)}
      />
    </div>
  );
};
