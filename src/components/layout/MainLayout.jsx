import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ScrollToTop from './ScrollToTop';

const RING_RADIUS = 19;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export default function MainLayout() {
  const location = useLocation();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollDir, setScrollDir] = useState('down');
  const lastScrollY = useRef(0);

  useEffect(() => {
    let rafId = null;

    function updateScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

      if (Math.abs(scrollTop - lastScrollY.current) > 4) {
        setScrollDir(scrollTop > lastScrollY.current ? 'down' : 'up');
        lastScrollY.current = scrollTop;
      }

      setScrollProgress(progress);
      setShowBackToTop(scrollTop > 280);
      rafId = null;
    }

    function handleScroll() {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateScroll);
      }
    }

    updateScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [location.pathname]);

  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - scrollProgress / 100);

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
          className={[
            'animate-sagi-scale-in sagi-btn-press fixed bottom-6 left-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-sagi-brown-950/92 hover:bg-sagi-brown-900 text-sagi-gold-400 shadow-sagi-elevated backdrop-blur-md cursor-pointer transition-opacity duration-300',
            scrollDir === 'up' ? 'opacity-100 scale-100' : 'opacity-75 hover:opacity-100 scale-95 hover:scale-100',
          ].join(' ')}
        >
          <svg
            aria-hidden="true"
            className="absolute inset-0 h-full w-full -rotate-90"
            viewBox="0 0 44 44"
          >
            <circle
              cx="22"
              cy="22"
              r={RING_RADIUS}
              fill="none"
              stroke="rgba(223, 164, 67, 0.2)"
              strokeWidth="2.5"
            />
            <circle
              cx="22"
              cy="22"
              r={RING_RADIUS}
              fill="none"
              stroke="var(--color-sagi-gold-400)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              className="transition-[stroke-dashoffset] duration-100 ease-out"
            />
          </svg>
          <ArrowUp className="relative z-10 h-4 w-4" />
        </button>
      )}
    </div>
  );
}
