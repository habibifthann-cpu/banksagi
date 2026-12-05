import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Briefcase,
  ExternalLink,
  Menu,
  Wallet,
  X,
} from 'lucide-react';
import logoSagi from '../../assets/bank-sagi-logo.png';
import { CREDIT_PRODUCTS } from '../../data/creditProducts';
import { EXTERNAL_APPLICATION_FORMS } from '../../data/externalLinks';
import { SAVINGS_PRODUCTS } from '../../data/savingsProducts';
import CreditApplicationModal from '../banking/CreditApplicationModal';
import SavingsApplicationModal from '../banking/SavingsApplicationModal';

const NAV_ITEMS = [
  { label: 'Home', to: '/', end: true },
  { label: 'Layanan Digital', to: '/layanan-digital', end: false },
  { label: 'Simpanan', to: '/simpanan', end: false },
  { label: 'Kredit', to: '/kredit', end: false },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null); // null | 'simpanan' | 'kredit'
  const [savingsModalSlug, setSavingsModalSlug] = useState(null);
  const [creditModalSlug, setCreditModalSlug] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [compactNav, setCompactNav] = useState(false);
  const lastScrollY = useRef(0);
  const notifContainerRef = useRef(null);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY || 0;
      setScrolled(y > 12);
      if (Math.abs(y - lastScrollY.current) > 6) {
        const goingDown = y > lastScrollY.current;
        setCompactNav(goingDown && y > 140);
        lastScrollY.current = y;
      } else if (y <= 140) {
        setCompactNav(false);
      }
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setNotifOpen(false);
        setMobileMenuOpen(false);
        if (selectorOpen) {
          closeSelector();
        }
      }
    }

    function handleClickOutside(e) {
      if (notifOpen && notifContainerRef.current && !notifContainerRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [notifOpen, selectorOpen]);

  function openSelector() {
    setSelectedCategory(null);
    setSelectorOpen(true);
  }

  function closeSelector() {
    setSelectorOpen(false);
    setSelectedCategory(null);
  }

  const navLinkClass = ({ isActive }) =>
    [
      'relative text-sm font-medium transition-all duration-200 py-2 border-b-2',
      compactNav ? 'md:py-4' : 'md:py-6',
      isActive
        ? 'text-sagi-gold-400 border-sagi-gold-400 font-semibold'
        : 'text-sagi-sand-dark/85 border-transparent hover:text-white hover:border-sagi-gold-400/35',
    ].join(' ');

  const mobileNavLinkClass = ({ isActive }) =>
    [
      'block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors',
      isActive
        ? 'bg-sagi-brown-800 text-sagi-gold-400 font-semibold'
        : 'text-sagi-sand-dark/90 hover:bg-sagi-brown-900 hover:text-white',
    ].join(' ');

  return (
    <>
      <header
        className={[
          'sticky top-0 z-40 text-white border-b transition-all duration-300',
          scrolled
            ? 'bg-sagi-brown-950/92 backdrop-blur-md border-white/15 shadow-lg'
            : 'bg-sagi-brown-950 border-white/10',
        ].join(' ')}
      >
        <div
          className={[
            'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 transition-[height] duration-300 ease-out',
            compactNav ? 'h-14 md:h-[60px]' : 'h-16 md:h-[72px]',
          ].join(' ')}
        >
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-sagi-gold-400 rounded-md"
          >
            <img
              src={logoSagi}
              alt="Logo BANK SAGI"
              className="h-8 w-8 object-contain"
            />
            <span className="text-base sm:text-lg font-bold tracking-wide text-white">
              BANK SAGI
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Navigasi Utama" className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Notification Bell */}
            <div ref={notifContainerRef} className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((prev) => !prev)}
                aria-label="Notifikasi"
                aria-expanded={notifOpen}
                className="relative p-2 rounded-lg text-sagi-sand-dark/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer sagi-btn-press"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-sagi-gold-400 animate-sagi-pulse-soft" />
              </button>

              {notifOpen && (
                <div className="animate-sagi-scale-in absolute right-0 mt-2 w-72 rounded-xl bg-white text-sagi-brown-900 shadow-sagi-elevated border border-sagi-border p-4 z-50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-sagi-brown-600">
                      Notifikasi Rekening
                    </span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      className="text-xs text-sagi-brown-500 hover:text-sagi-brown-900 cursor-pointer"
                    >
                      Tutup
                    </button>
                  </div>
                  <p className="text-xs text-sagi-brown-700 leading-relaxed">
                    Pantau mutasi masuk, kuota gratis BI-FAST, dan aktivitas rekening Anda langsung di halaman Layanan Digital.
                  </p>
                  <Link
                    to="/layanan-digital"
                    onClick={() => setNotifOpen(false)}
                    className="mt-3 inline-block text-xs font-semibold text-sagi-gold-600 hover:underline"
                  >
                    Buka Layanan Digital &rarr;
                  </Link>
                </div>
              )}
            </div>

            {/* Primary CTA */}
            <button
              type="button"
              onClick={openSelector}
              className="hidden sm:inline-flex items-center justify-center bg-sagi-gold-500 hover:bg-sagi-gold-400 text-sagi-brown-950 font-semibold text-sm px-4 py-2 rounded-lg transition-colors cursor-pointer sagi-btn-press"
            >
              Buka Rekening
            </button>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-lg text-sagi-sand-dark hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="animate-sagi-fade-up md:hidden border-t border-white/10 bg-sagi-brown-950 px-4 py-4 space-y-2">
            <nav aria-label="Navigasi Mobile" className="space-y-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileMenuOpen(false)}
                  className={mobileNavLinkClass}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="pt-2 border-t border-white/10">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openSelector();
                }}
                className="w-full bg-sagi-gold-500 hover:bg-sagi-gold-400 text-sagi-brown-950 font-semibold text-sm px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                Buka Rekening
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 2-Step Category & Product Selector Modal */}
      {selectorOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) closeSelector();
          }}
          className="animate-sagi-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="navbar-selector-title"
        >
          <div className="animate-sagi-scale-in my-8 w-full max-w-lg rounded-3xl bg-white border border-sagi-border shadow-sagi-elevated overflow-hidden">
            <div className="bg-sagi-brown-950 text-white px-6 py-5 flex items-start justify-between gap-4">
              <div>
                <span className="inline-block rounded-full bg-sagi-gold-500/20 border border-sagi-gold-400/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sagi-gold-400">
                  {selectedCategory === null
                    ? 'Langkah 1 dari 2'
                    : 'Langkah 2 dari 2'}
                </span>
                <h2 id="navbar-selector-title" className="mt-1.5 text-lg sm:text-xl font-extrabold">
                  {selectedCategory === null
                    ? 'Pilih Kategori Produk'
                    : selectedCategory === 'simpanan'
                    ? 'Pilih Produk Simpanan'
                    : 'Pilih Produk Kredit'}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeSelector}
                aria-label="Tutup dialog"
                className="p-1.5 rounded-lg text-sagi-brown-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {selectedCategory === null ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory('simpanan')}
                    className="flex flex-col items-start text-left rounded-2xl bg-sagi-cream-soft hover:bg-sagi-sand/70 border border-sagi-border hover:border-sagi-brown-900/40 p-5 transition-colors cursor-pointer"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sagi-brown-900 text-sagi-gold-400 mb-3">
                      <Wallet className="h-5 w-5" />
                    </div>
                    <span className="text-base font-extrabold text-sagi-brown-900">
                      Produk Simpanan
                    </span>
                    <span className="mt-1 text-xs text-sagi-brown-600">
                      SAGI Simpan, SAGI Simpan Usaha, SAGI Giro, &amp; SAGI Depo
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedCategory('kredit')}
                    className="flex flex-col items-start text-left rounded-2xl bg-sagi-cream-soft hover:bg-sagi-sand/70 border border-sagi-border hover:border-sagi-brown-900/40 p-5 transition-colors cursor-pointer"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sagi-brown-900 text-sagi-gold-400 mb-3">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <span className="text-base font-extrabold text-sagi-brown-900">
                      Produk Kredit
                    </span>
                    <span className="mt-1 text-xs text-sagi-brown-600">
                      SAGI Personal, SAGI Modal, SAGI Multiguna, &amp; SAGI Grow
                    </span>
                  </button>
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-sagi-brown-700 hover:text-sagi-brown-900 cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Kembali ke Kategori
                  </button>

                  <div className="space-y-2.5">
                    {selectedCategory === 'simpanan' &&
                      SAVINGS_PRODUCTS.map((product) => {
                        const externalUrl = EXTERNAL_APPLICATION_FORMS[product.slug];
                        if (externalUrl) {
                          return (
                            <a
                              key={product.slug}
                              href={externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={closeSelector}
                              className="flex items-center justify-between gap-3 rounded-2xl bg-sagi-cream-soft hover:bg-sagi-sand/70 border border-sagi-border px-4 py-3.5 transition-colors"
                            >
                              <div>
                                <p className="text-sm font-extrabold text-sagi-brown-900">
                                  {product.name}
                                </p>
                                <p className="text-xs text-sagi-brown-600">
                                  Pengajuan melalui Google Form resmi
                                </p>
                              </div>
                              <ExternalLink className="h-4 w-4 shrink-0 text-sagi-gold-600" />
                            </a>
                          );
                        }

                        return (
                          <button
                            key={product.slug}
                            type="button"
                            onClick={() => {
                              closeSelector();
                              setSavingsModalSlug(product.slug);
                            }}
                            className="w-full flex items-center justify-between gap-3 rounded-2xl bg-sagi-cream-soft hover:bg-sagi-sand/70 border border-sagi-border px-4 py-3.5 text-left transition-colors cursor-pointer"
                          >
                            <div>
                              <p className="text-sm font-extrabold text-sagi-brown-900">
                                {product.name}
                              </p>
                              <p className="text-xs text-sagi-brown-600">
                                Formulir pembukaan rekening online
                              </p>
                            </div>
                            <ArrowRight className="h-4 w-4 shrink-0 text-sagi-brown-700" />
                          </button>
                        );
                      })}

                    {selectedCategory === 'kredit' &&
                      CREDIT_PRODUCTS.map((product) => (
                        <button
                          key={product.slug}
                          type="button"
                          onClick={() => {
                            closeSelector();
                            setCreditModalSlug(product.slug);
                          }}
                          className="w-full flex items-center justify-between gap-3 rounded-2xl bg-sagi-cream-soft hover:bg-sagi-sand/70 border border-sagi-border px-4 py-3.5 text-left transition-colors cursor-pointer"
                        >
                          <div>
                            <p className="text-sm font-extrabold text-sagi-brown-900">
                              {product.name}
                            </p>
                            <p className="text-xs text-sagi-brown-600">
                              {product.heroMetrics[0].value} • {product.rateLabel}
                            </p>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-sagi-brown-700" />
                        </button>
                      ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Shared Internal Modals */}
      <SavingsApplicationModal
        isOpen={Boolean(savingsModalSlug)}
        onClose={() => setSavingsModalSlug(null)}
        initialSlug={savingsModalSlug || 'sagi-simpan'}
      />

      <CreditApplicationModal
        isOpen={Boolean(creditModalSlug)}
        onClose={() => setCreditModalSlug(null)}
        productSlug={creditModalSlug || 'sagi-personal'}
      />
    </>
  );
}
