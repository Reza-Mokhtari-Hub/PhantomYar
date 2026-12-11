import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AppStateProvider } from '@/src/app/AppStateContext';
import { AppLayout } from '@/src/components/layout/AppLayout';
import { DashboardPage } from '@/src/pages/DashboardPage';

const ModulesPage = lazy(() =>
  import('@/src/pages/ModulesPage').then((m) => ({ default: m.ModulesPage }))
);
const CategoryDetailPage = lazy(() =>
  import('@/src/pages/CategoryDetailPage').then((m) => ({
    default: m.CategoryDetailPage,
  }))
);
const PracticalTaskPage = lazy(() =>
  import('@/src/pages/PracticalTaskPage').then((m) => ({
    default: m.PracticalTaskPage,
  }))
);
const SearchPage = lazy(() =>
  import('@/src/pages/SearchPage').then((m) => ({ default: m.SearchPage }))
);
const SavedPage = lazy(() =>
  import('@/src/pages/SavedPage').then((m) => ({ default: m.SavedPage }))
);
const ProgressPage = lazy(() =>
  import('@/src/pages/ProgressPage').then((m) => ({ default: m.ProgressPage }))
);
const SettingsPage = lazy(() =>
  import('@/src/pages/SettingsPage').then((m) => ({ default: m.SettingsPage }))
);
const AboutPage = lazy(() =>
  import('@/src/pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const LibraryPage = lazy(() =>
  import('@/src/pages/LibraryPage').then((m) => ({ default: m.LibraryPage }))
);
const LearningPathsPage = lazy(() =>
  import('@/src/pages/LearningPathsPage').then((m) => ({
    default: m.LearningPathsPage,
  }))
);
const AtlasPage = lazy(() =>
  import('@/src/pages/AtlasPage').then((m) => ({ default: m.AtlasPage }))
);
const PhantomLabPage = lazy(() =>
  import('@/src/pages/PhantomLabPage').then((m) => ({ default: m.PhantomLabPage }))
);
const FlashcardsPage = lazy(() =>
  import('@/src/pages/FlashcardsPage').then((m) => ({ default: m.FlashcardsPage }))
);
const ExamsPage = lazy(() =>
  import('@/src/pages/ExamsPage').then((m) => ({ default: m.ExamsPage }))
);
const NotFoundPage = lazy(() =>
  import('@/src/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

const PageLoadingFallback: React.FC = () => (
  <div className="py-16 flex flex-col items-center justify-center gap-3 text-sm text-slate-500 dark:text-slate-400">
    <div className="w-7 h-7 rounded-full border-2 border-slate-200 dark:border-slate-700 border-t-teal-600 animate-spin" />
    <span>در حال بارگذاری صفحه...</span>
  </div>
);

export default function App() {
  return (
    <AppStateProvider>
      <BrowserRouter>
        <AppLayout>
          <Suspense fallback={<PageLoadingFallback />}>
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/learning-paths" element={<LearningPathsPage />} />
              <Route path="/modules" element={<ModulesPage />} />
              <Route path="/modules/:categorySlug" element={<CategoryDetailPage />} />
              <Route path="/tasks/:taskSlug" element={<PracticalTaskPage />} />
              <Route path="/phantom-lab" element={<PhantomLabPage />} />
              <Route path="/atlas" element={<AtlasPage />} />
              <Route path="/flashcards" element={<FlashcardsPage />} />
              <Route path="/exams" element={<ExamsPage />} />
              <Route path="/library" element={<LibraryPage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/saved" element={<SavedPage />} />
              <Route path="/progress" element={<ProgressPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </AppLayout>
      </BrowserRouter>
    </AppStateProvider>
  );
}
