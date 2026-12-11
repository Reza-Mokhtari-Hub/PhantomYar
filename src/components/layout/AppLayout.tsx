import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Bookmark,
  BookOpen,
  ClipboardCheck,
  Eye,
  FlaskConical,
  Grid2x2,
  Home,
  Info,
  Menu,
  Moon,
  Route as RouteIcon,
  Search,
  Settings,
  Sparkles,
  Sun,
  Wrench,
  X,
} from 'lucide-react';
import { useAppState } from '@/src/app/AppStateContext';
import { BrandLogo } from '@/src/components/common/BrandLogo';
import { OfflineIndicator } from '@/src/components/common/OfflineIndicator';
import { PWAInstallButton } from '@/src/components/common/PWAInstallButton';
import { PWAUpdatePrompt } from '@/src/components/common/PWAUpdatePrompt';
import { ToastContainer } from '@/src/components/common/ToastContainer';
import { SearchBar } from '@/src/components/search/SearchBar';

interface AppLayoutProps {
  children: React.ReactNode;
}

interface NavGroup {
  groupTitle: string;
  items: { to: string; label: string; icon: React.ComponentType<{ className?: string }>; end: boolean }[];
}

const SIDEBAR_GROUPS: NavGroup[] = [
  {
    groupTitle: 'یادگیری و تمرین',
    items: [
      { to: '/', label: 'صفحه اصلی', icon: Home, end: true },
      { to: '/learning-paths', label: 'مسیرها و صلاحیت‌ها', icon: RouteIcon, end: false },
      { to: '/modules', label: 'فهرست فانتوم‌ها', icon: Grid2x2, end: false },
      { to: '/phantom-lab', label: 'آزمایشگاه مجازی فانتوم', icon: FlaskConical, end: true },
    ],
  },
  {
    groupTitle: 'مرجع و ابزارها',
    items: [
      { to: '/atlas', label: 'اطلس تعاملی دندانپزشکی', icon: Eye, end: true },
      { to: '/flashcards', label: 'فلش‌کارت‌های هوشمند', icon: Sparkles, end: true },
      { to: '/exams', label: 'شبیه‌ساز آزمون', icon: ClipboardCheck, end: true },
      { to: '/library', label: 'کتابخانه ابزار و مواد', icon: Wrench, end: true },
    ],
  },
  {
    groupTitle: 'پیگیری و تنظیمات',
    items: [
      { to: '/search', label: 'جستجوی هوشمند', icon: Search, end: true },
      { to: '/saved', label: 'علاقه‌مندی‌ها و یادداشت‌ها', icon: Bookmark, end: true },
      { to: '/progress', label: 'پیشرفت آموزشی', icon: BarChart3, end: true },
      { to: '/settings', label: 'تنظیمات', icon: Settings, end: true },
      { to: '/about', label: 'درباره و حریم خصوصی', icon: Info, end: true },
    ],
  },
];

const MOBILE_BOTTOM_TABS = [
  { to: '/', label: 'خانه', icon: Home, end: true },
  { to: '/modules', label: 'فانتوم‌ها', icon: Grid2x2, end: false },
  { to: '/search', label: 'جستجو', icon: Search, end: true },
  { to: '/saved', label: 'ذخیره‌شده', icon: Bookmark, end: true },
  { to: '/progress', label: 'پیشرفت', icon: BarChart3, end: true },
];

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const { resolvedTheme, setTheme, isStudyMode, setStudyMode } = useAppState();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setMobileMenuOpen(false);
    if (!location.pathname.startsWith('/tasks/') && isStudyMode) {
      setStudyMode(false);
    }
  }, [location.pathname, isStudyMode, setStudyMode]);

  // Global Ctrl/Cmd+K search shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector<HTMLInputElement>(
          'input[type="search"]'
        );
        if (searchInput && searchInput.offsetParent !== null) {
          searchInput.focus();
          searchInput.select();
        } else {
          navigate('/search');
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate]);

  const toggleQuickTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#091322] text-slate-900 dark:text-slate-100">
      <OfflineIndicator />
      <PWAUpdatePrompt />

      {/* Study Mode Top Exit Bar */}
      {isStudyMode && (
        <div className="no-print sticky top-0 z-40 border-b border-teal-200 dark:border-teal-900 bg-white/95 dark:bg-[#0D192B]/95 backdrop-blur-md px-4 sm:px-6 h-13 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-teal-800 dark:text-teal-300">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>حالت مطالعه بدون حواس‌پرتی فعال است</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleQuickTheme}
              aria-label="تغییر تم"
              className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-[#0F2544]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setStudyMode(false)}
              className="min-h-[38px] px-3.5 rounded-lg bg-[#0F2544] dark:bg-teal-600 text-white text-xs font-medium hover:bg-[#17345E] transition-colors"
            >
              خروج از حالت مطالعه
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 flex w-full">
        {/* Desktop Right Sidebar (hidden in Study Mode) */}
        {!isStudyMode && (
          <aside className="no-print hidden lg:flex lg:flex-col lg:w-68 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen border-e border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D192B]">
            <div className="h-16 px-5 flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80">
              <Link to="/" className="focus:outline-none rounded-xl">
                <BrandLogo size="md" />
              </Link>
            </div>

            <nav aria-label="منوی اصلی" className="flex-1 px-3 py-4 space-y-4 overflow-y-auto">
              {SIDEBAR_GROUPS.map((group) => (
                <div key={group.groupTitle} className="space-y-1">
                  <div className="px-3 pb-1 text-[11px] font-bold text-slate-400 dark:text-slate-500">
                    {group.groupTitle}
                  </div>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.end}
                        className={({ isActive }) =>
                          `min-h-[40px] px-3.5 py-2 rounded-xl flex items-center gap-3 text-[13px] font-medium transition-colors whitespace-nowrap ${
                            isActive
                              ? 'bg-[#0F2544] text-white dark:bg-teal-600/20 dark:text-teal-300'
                              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
                          }`
                        }
                      >
                        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span className="truncate">{item.label}</span>
                      </NavLink>
                    );
                  })}
                </div>
              ))}
            </nav>

            <div className="p-4 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
              <PWAInstallButton variant="sidebar" />
              <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                همراه آموزشی آزمایشگاه پره‌کلینیک دندانپزشکی — ذخیره‌سازی کاملاً محلی روی دستگاه شما
              </p>
            </div>
          </aside>
        )}

        {/* Main Column */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Desktop Sticky Header */}
          {!isStudyMode && (
            <header className="no-print hidden lg:flex items-center justify-between gap-6 h-16 px-8 sticky top-0 z-30 bg-white/90 dark:bg-[#0D192B]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
              <div className="flex-1 max-w-xl">
                <SearchBar placeholder="جستجو در فانتوم‌یار (Ctrl+K)..." />
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={toggleQuickTheme}
                  aria-label={
                    resolvedTheme === 'dark' ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک'
                  }
                  className="min-h-[44px] min-w-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-2 text-xs font-medium transition-colors whitespace-nowrap"
                >
                  {resolvedTheme === 'dark' ? (
                    <>
                      <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
                      <span>حالت روشن</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-4 h-4 text-[#0F2544]" aria-hidden="true" />
                      <span>حالت تاریک</span>
                    </>
                  )}
                </button>
                <Link
                  to="/phantom-lab"
                  className="min-h-[44px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-[#0F2544] dark:text-teal-300 hover:border-teal-500 text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <FlaskConical className="w-4 h-4" aria-hidden="true" />
                  <span>آزمایشگاه مجازی</span>
                </Link>
                <Link
                  to="/modules"
                  className="min-h-[44px] px-4 rounded-xl bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 text-white text-xs font-medium inline-flex items-center transition-colors whitespace-nowrap"
                >
                  مرور فانتوم‌ها
                </Link>
              </div>
            </header>
          )}

          {/* Mobile Compact Header */}
          {!isStudyMode && (
            <header className="no-print lg:hidden sticky top-0 z-30 h-[52px] px-3 flex items-center justify-between gap-2 bg-white/95 dark:bg-[#0D192B]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="باز کردن فهرست بخش‌ها"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Menu className="w-5 h-5" />
                </button>
                <Link to="/" className="focus:outline-none">
                  <BrandLogo size="sm" />
                </Link>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <PWAInstallButton variant="compact" />
                <Link
                  to="/atlas"
                  aria-label="اطلس تعاملی"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Eye className="w-5 h-5" />
                </Link>
                <Link
                  to="/search"
                  aria-label="جستجو"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Search className="w-5 h-5" />
                </Link>
                <button
                  type="button"
                  onClick={toggleQuickTheme}
                  aria-label={
                    resolvedTheme === 'dark' ? 'تغییر به حالت روشن' : 'تغییر به حالت تاریک'
                  }
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  {resolvedTheme === 'dark' ? (
                    <Sun className="w-5 h-5 text-amber-400" />
                  ) : (
                    <Moon className="w-5 h-5 text-[#0F2544]" />
                  )}
                </button>
              </div>
            </header>
          )}

          {/* Page Content */}
          <main
            className={`flex-1 w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-12 ${
              isStudyMode ? 'max-w-3xl' : 'max-w-6xl'
            }`}
          >
            {children}
          </main>

          {/* Subtle Desktop Footer */}
          {!isStudyMode && (
            <footer className="no-print hidden lg:block border-t border-slate-200 dark:border-slate-800/80 px-8 py-5 text-xs text-slate-500 dark:text-slate-400">
              <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
                <span>
                  PhantomYar | فانتوم‌یار — همراه آموزشی آزمایشگاه پره‌کلینیک دندانپزشکی
                </span>
                <div className="flex items-center gap-5">
                  <Link to="/about" className="hover:text-slate-800 dark:hover:text-slate-200">
                    درباره و حریم خصوصی
                  </Link>
                  <Link to="/settings" className="hover:text-slate-800 dark:hover:text-slate-200">
                    مدیریت داده‌های محلی
                  </Link>
                </div>
              </div>
            </footer>
          )}
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && !isStudyMode && (
        <div
          className="no-print lg:hidden fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="فهرست کامل ناوبری"
        >
          <div
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] bg-white dark:bg-[#0D192B] h-full flex flex-col border-e border-slate-200 dark:border-slate-800 shadow-2xl z-10">
            <div className="h-14 px-4 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
              <BrandLogo size="sm" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="بستن فهرست"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3 space-y-4">
              {SIDEBAR_GROUPS.map((group) => (
                <div key={group.groupTitle} className="space-y-1">
                  <div className="px-3 text-[11px] font-bold text-slate-400">
                    {group.groupTitle}
                  </div>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.end}
                        onClick={() => setMobileMenuOpen(false)}
                        className={({ isActive }) =>
                          `min-h-[42px] px-3 py-2 rounded-xl flex items-center gap-3 text-sm font-medium ${
                            isActive
                              ? 'bg-[#0F2544] text-white dark:bg-teal-600/20 dark:text-teal-300'
                              : 'text-slate-600 dark:text-slate-300'
                          }`
                        }
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{item.label}</span>
                      </NavLink>
                    );
                  })}
                </div>
              ))}
            </nav>
          </aside>
        </div>
      )}

      {/* Mobile Fixed Bottom Navigation */}
      {!isStudyMode && (
        <nav
          aria-label="ناوبری پایین صفحه"
          className="no-print lg:hidden fixed bottom-0 start-0 end-0 z-40 bg-white/95 dark:bg-[#0D192B]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 pb-safe"
        >
          <div className="grid grid-cols-5 h-[60px] items-center">
            {MOBILE_BOTTOM_TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <NavLink
                  key={tab.to}
                  to={tab.to}
                  end={tab.end}
                  className={({ isActive }) =>
                    `min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                      isActive
                        ? 'text-teal-700 dark:text-teal-300'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={`w-5 h-5 ${isActive ? 'stroke-[2.3]' : 'stroke-[1.8]'}`}
                        aria-hidden="true"
                      />
                      <span className="truncate max-w-full px-1">{tab.label}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        </nav>
      )}

      <ToastContainer />
    </div>
  );
};
