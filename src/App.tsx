// App.tsx (or App.jsx -> convert to .tsx)
import { useState, useEffect, Suspense, lazy } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { Loading } from './components/Loading';
import { motion, AnimatePresence } from 'framer-motion';
import { BrowserRouter, Routes, Route, useLocation, useNavigate, Link } from 'react-router-dom';
import { ThemeToggle } from './components/ThemeToggle';
import { ArrowLeft } from 'lucide-react';

const Navigation = lazy(() => import('./components/Navigation'));
const Hero       = lazy(() => import('./components/Hero'));
const Background = lazy(() => import('./components/Background'));
const About      = lazy(() => import('./components/About'));
const Blogs      = lazy(() => import('./components/Blogs'));
const Value      = lazy(() => import('./components/Value'));
const Contact    = lazy(() => import('./components/Contact'));
const PhishingEmailAnatomy = lazy(() => import('./components/BlogPages/PhishingEmailAnatomy'));

function CaseStudyNavigation() {
  const navigate = useNavigate();

  return (
    <>
      <div className="fixed top-4 left-4 sm:top-8 sm:left-8 z-[101] flex items-center gap-3 bg-neutral-200/70 dark:bg-black/60 backdrop-blur-md rounded-full px-4 py-2 shadow-sm border border-neutral-300/70 dark:border-neutral-800/60">
        <button
          onClick={() => navigate('/')}
          aria-label="Back to home"
          className="p-1.5 rounded-full text-neutral-700 dark:text-neutral-200 hover:text-green-600 dark:hover:text-green-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <Link
          to="/"
          className="text-lg font-gambarino text-green-600 dark:text-green-600 hover:text-green-800 dark:hover:text-green-800 transition-colors tracking-tight leading-none"
        >
          <span className="text-xs align-middle">ⓒ</span>yber seta.
        </Link>
      </div>
      <div className="fixed bottom-4 left-4 sm:bottom-8 sm:left-8 z-[101] bg-neutral-200/70 dark:bg-black/60 backdrop-blur-md rounded-full border border-neutral-300/70 dark:border-neutral-800/60 shadow-sm flex items-center justify-center p-1">
        <ThemeToggle />
      </div>
    </>
  );
}

function AppContent() {
  const [isLoading, setIsLoading] = useState(true);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const location = useLocation();
  const isCaseStudyRoute = location.pathname === '/anatomy-of-a-phishing-email';

  useEffect(() => {
    if (!isLoading) setHasLoadedOnce(true);
  }, [isLoading]);

  useEffect(() => {
    if (isCaseStudyRoute && isLoading) {
      setIsLoading(false);
    }
  }, [isCaseStudyRoute, isLoading, setIsLoading]);

  return (
    <div className="min-h-screen bg-neutral-200 dark:bg-black transition-colors relative z-0">
      <AnimatePresence mode="wait">
        {isLoading && !hasLoadedOnce && !isCaseStudyRoute && (
          <Loading setIsLoading={setIsLoading} />
        )}
      </AnimatePresence>

      {(!isLoading || hasLoadedOnce) && (
        <Suspense fallback={<div aria-hidden>Loading…</div>}>
          <motion.div
            key="app-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="pb-safe-bottom"
          >
            {isCaseStudyRoute ? <CaseStudyNavigation /> : <Navigation />}
            <main>
              <Routes>
                <Route
                  path="/"
                  element={
                    <>
                      <Hero />
                      <Background />
                      <About />
                      <Blogs />
                      <Value />
                      <Contact />
                    </>
                  }
                />
                <Route path="/anatomy-of-a-phishing-email" element={<PhishingEmailAnatomy />} />
              </Routes>
            </main>
          </motion.div>
        </Suspense>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ThemeProvider>
  );
}
