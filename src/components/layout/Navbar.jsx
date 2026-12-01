import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Bell, Menu, X } from 'lucide-react';
import logoSagi from '../../assets/bank-sagi-logo.png';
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
  const [accountModalOpen, setAccountModalOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    [
      'relative text-sm font-medium transition-colors duration-150 py-2 md:py-6 border-b-2',
      isActive
        ? 'text-sagi-gold-400 border-sagi-gold-400 font-semibold'
        : 'text-sagi-sand-dark/85 border-transparent hover:text-white',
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
      <header className="sticky top-0 z-40 bg-sagi-brown-950 text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4">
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
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((prev) => !prev)}
                aria-label="Notifikasi"
                className="relative p-2 rounded-lg text-sagi-sand-dark/85 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-sagi-gold-400" />
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-72 rounded-xl bg-white text-sagi-brown-900 shadow-sagi-elevated border border-sagi-border p-4 z-50">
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
              onClick={() => setAccountModalOpen(true)}
              className="hidden sm:inline-flex items-center justify-center bg-sagi-gold-500 hover:bg-sagi-gold-400 text-sagi-brown-950 font-semibold text-sm px-4 py-2 rounded-lg transition-colors cursor-pointer"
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
          <div className="md:hidden border-t border-white/10 bg-sagi-brown-950 px-4 py-4 space-y-2">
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
                  setAccountModalOpen(true);
                }}
                className="w-full bg-sagi-gold-500 hover:bg-sagi-gold-400 text-sagi-brown-950 font-semibold text-sm px-4 py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                Buka Rekening
              </button>
            </div>
          </div>
        )}
      </header>

      <SavingsApplicationModal
        isOpen={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
        initialSlug="sagi-simpan"
      />
    </>
  );
}
