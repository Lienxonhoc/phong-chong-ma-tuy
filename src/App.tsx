import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { DataProvider } from './context/DataContext';
import { AdminPage } from './pages/AdminPage';
import { ComicsPage } from './pages/ComicsPage';
import { HomePage } from './pages/HomePage';
import { LegalDocsPage } from './pages/LegalDocsPage';
import { QuizPage } from './pages/QuizPage';
import { VideosPage } from './pages/VideosPage';
import type { PageId } from './types';

const HASH_TO_PAGE: Record<string, PageId> = {
  '': 'home',
  '#trang-chu': 'home',
  '#van-ban-phap-luat': 'legal',
  '#truyen-tranh': 'comics',
  '#phim-hoat-hinh': 'videos',
  '#trac-nghiem': 'quiz',
  '#quan-tri': 'admin',
};

const PAGE_TO_HASH: Record<PageId, string> = {
  home: '#trang-chu',
  legal: '#van-ban-phap-luat',
  comics: '#truyen-tranh',
  videos: '#phim-hoat-hinh',
  quiz: '#trac-nghiem',
  admin: '#quan-tri',
};

function getPageFromHash(): PageId {
  return HASH_TO_PAGE[window.location.hash] || 'home';
}

function AppShell() {
  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromHash);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    const nextHash = PAGE_TO_HASH[page];
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'legal' && <LegalDocsPage />}
        {currentPage === 'comics' && <ComicsPage />}
        {currentPage === 'videos' && <VideosPage />}
        {currentPage === 'quiz' && <QuizPage />}
        {currentPage === 'admin' && <AdminPage />}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default function App() {
  return (
    <DataProvider>
      <AppShell />
    </DataProvider>
  );
}
