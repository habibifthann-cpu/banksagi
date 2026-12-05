import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';

export default function MainLayout() {
  const location = useLocation();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollProgress(progress);
      setShowBackToTop(scrollTop > 360);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-sagi-cream text-sagi-brown-900">
      {/* Live Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[3px] bg-transparent"
      >
        <div
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-gradient-to-r from-sagi-gold-600 via-sagi-gold-400 to-sagi-gold-500 transition-[width] duration-75 ease-out"
        />
      </div>

      <ScrollToTop />
      <Navbar />
      <main key={location.pathname} className="flex-1 animate-sagi-fade-in">
        <Outlet />
      </main>
      <Footer />

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Kembali ke atas"
          className="animate-sagi-scale-in sagi-btn-press fixed bottom-6 left-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full bg-sagi-brown-950/90 hover:bg-sagi-brown-900 text-sagi-gold-400 border border-sagi-gold-400/35 shadow-sagi-elevated backdrop-blur-md cursor-pointer"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
