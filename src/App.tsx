import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { applyMeta, metaForPath } from './lib/seo';
import { CalendarPage } from './pages/CalendarPage';
import { HistoryPage } from './pages/HistoryPage';
import { HomePage } from './pages/HomePage';
import { JoinPage } from './pages/JoinPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PhotosPage } from './pages/PhotosPage';

/** Keep document metadata in sync on client-side navigation. */
function MetaManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    applyMeta(metaForPath(pathname));
  }, [pathname]);
  return null;
}

/**
 * Scroll to the top and move focus to <main> after a route change so keyboard
 * and screen-reader users start at the new page. Query-state changes on the
 * Photos page (filters, lightbox) do not change the pathname and are excluded.
 */
function RouteFocus({ mainRef }: { mainRef: RefObject<HTMLElement> }) {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [mainRef, pathname]);

  return null;
}

export function App() {
  const mainRef = useRef<HTMLElement>(null);

  return (
    <div id="site">
      <MetaManager />
      <RouteFocus mainRef={mainRef} />
      <a className="skip-link" href="#main" data-drawer-inert>
        Skip to main content
      </a>
      <Header />
      <main id="main" tabIndex={-1} ref={mainRef} data-drawer-inert>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="photos" element={<PhotosPage />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="history" element={<HistoryPage />} />
          <Route path="join" element={<JoinPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
