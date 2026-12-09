import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Handshake,
  QrCode,
  ShieldCheck,
  Smartphone,
  Split,
  Wallet,
  Zap,
} from 'lucide-react';
import logoSagi from '../assets/bank-sagi-logo.png';
import heroUmkmBg from '../assets/hero-umkm-bg.jpg';
import DebitCardShowcase from '../components/banking/DebitCardShowcase';
import Reveal from '../components/ui/Reveal';
import {
  ECOSYSTEM_SERVICES,
  HERO_HIGHLIGHTS,
  HOME_CREDIT_PREVIEW,
  HOME_PHILOSOPHY_CARDS,
  HOME_SAVINGS_PREVIEW,
} from '../data/bankProfile';

const PHILOSOPHY_ICONS = {
  handshake: Handshake,
  split: Split,
  smartphone: Smartphone,
};

const ECOSYSTEM_ICONS = {
  wallet: Wallet,
  briefcase: Briefcase,
  zap: Zap,
  qr: QrCode,
};

export default function HomePage() {
  const [heroScrollOffset, setHeroScrollOffset] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = null;
    function handleScroll() {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        const y = Math.min(420, Math.max(0, window.scrollY || 0));
        setHeroScrollOffset(y);
        rafId = null;
      });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="bg-sagi-cream">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-sagi-border bg-sagi-cream-soft">
        {/* Background Visual UMKM & Brand Gradient Overlay */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src={heroUmkmBg}
            alt=""
            className="h-full w-full object-cover object-center sm:object-right opacity-75 sm:opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-sagi-cream-soft/92 via-sagi-cream-soft/75 to-sagi-cream-soft/35 sm:bg-gradient-to-r sm:from-sagi-cream-soft/95 sm:via-sagi-cream-soft/72 sm:to-sagi-cream-soft/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-sagi-cream via-transparent to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & CTAs */}
            <div
              style={{ transform: `translate3d(0, ${(heroScrollOffset * 0.03).toFixed(1)}px, 0)` }}
              className="lg:col-span-6 space-y-6 will-change-transform"
            >
              <h1
                style={{ animationDelay: '70ms' }}
                className="animate-sagi-fade-up text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-sagi-brown-900 leading-[1.08]"
              >
                Sahabat untuk
                <br />
                Setiap Langkah.
              </h1>

              <p
                style={{ animationDelay: '130ms' }}
                className="animate-sagi-fade-up text-base sm:text-lg text-sagi-brown-600 leading-relaxed max-w-xl"
              >
                Sahabat Sinergi yang menemani langkah finansial Anda dari skala kecil hingga
                berkembang serta membantu mengatur keuangan harian dan memisahkan dana pribadi serta
                usaha secara transparan.
              </p>

              <div
                style={{ animationDelay: '180ms' }}
                className="animate-sagi-fade-up flex flex-wrap items-center gap-3.5 pt-1"
              >
                <Link
                  to="/simpanan"
                  className="sagi-btn-press inline-flex items-center justify-center gap-2 rounded-xl bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white font-semibold text-sm sm:text-base px-6 py-3.5 shadow-sagi-card hover:shadow-sagi-elevated"
                >
                  Jelajahi Produk Simpanan
                </Link>
                <Link
                  to="/profil-bank"
                  className="sagi-btn-press inline-flex items-center justify-center gap-2 rounded-xl bg-white/80 hover:bg-white text-sagi-brown-900 border border-sagi-brown-900/25 font-semibold text-sm sm:text-base px-6 py-3.5"
                >
                  Filosofi SAGI
                </Link>
              </div>

              <ul className="pt-2 space-y-2">
                {HERO_HIGHLIGHTS.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-sagi-brown-700 font-medium">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-sagi-gold-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Visual Showcase */}
            <div
              style={{
                animationDelay: '120ms',
                transform: `translate3d(0, ${(-heroScrollOffset * 0.045).toFixed(1)}px, 0)`,
              }}
              className="lg:col-span-6 animate-sagi-fade-up will-change-transform"
            >
              <DebitCardShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Filosofi & Motivasi Kami */}
      <section id="profil-bank" className="py-16 sm:py-20 bg-white border-b border-sagi-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-sagi-gold-600 mb-2">
                Filosofi &amp; Motivasi Kami
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-sagi-brown-900 tracking-tight">
                Bertumbuh Bertahap dari Langkah Kecil yang Terarah
              </h2>
              <p className="mt-3 text-sm sm:text-base text-sagi-brown-600 leading-relaxed">
                Landasan perbankan BANK SAGI yang menempatkan kebutuhan nasabah individu dan pelaku
                UMKM sebagai mitra tumbuh sepadan. Bukan sekadar penyedia rekening, tapi sahabat
                seperjalanan.
              </p>
            </div>

            <Link
              to="/profil-bank"
              className="inline-flex items-center gap-2 shrink-0 text-sm font-bold text-sagi-brown-900 hover:text-sagi-gold-600 transition-colors"
            >
              Pelajari Profil &amp; Visi Misi BANK SAGI
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOME_PHILOSOPHY_CARDS.map((card, index) => {
              const Icon = PHILOSOPHY_ICONS[card.icon];
              return (
                <Reveal key={card.id} delay={index * 90}>
                  <article className="group sagi-card-interactive h-full flex flex-col justify-between rounded-2xl bg-sagi-cream-soft border border-sagi-border hover:border-sagi-gold-500/45 p-6 sm:p-7 shadow-sagi-card">
                    <div>
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sagi-gold-100 text-sagi-gold-600 mb-5 transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-bold text-sagi-brown-900 leading-snug">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-sagi-brown-600 leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-sagi-border">
                      <span className="text-xs font-bold text-sagi-gold-600">{card.tag}</span>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Editorial Brand Storytelling CTA: Filosofi SAGI */}
          <Reveal delay={180} className="mt-8 sm:mt-10">
            <Link
              to="/profil-bank"
              className="group relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 rounded-3xl border border-sagi-border bg-gradient-to-br from-sagi-cream-soft via-white to-sagi-sand/70 hover:border-sagi-gold-500/60 p-6 sm:p-8 shadow-sagi-card hover:shadow-sagi-elevated transition-all duration-300"
            >
              {/* Subtle Geometric Accents inspired by SAGI Logo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full border border-sagi-gold-500/15 transition-transform duration-700 group-hover:scale-110"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full border border-sagi-gold-500/20 transition-transform duration-700 group-hover:scale-125"
              />

              <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-5 sm:gap-6">
                {/* Prominent SAGI Emblem */}
                <div className="relative shrink-0">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-2xl bg-sagi-gold-400/25 blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <div className="relative flex h-16 w-16 sm:h-18 sm:w-18 items-center justify-center rounded-2xl bg-sagi-brown-950 border border-sagi-gold-400/35 p-3 shadow-lg transition-transform duration-500 group-hover:scale-105 group-hover:rotate-3">
                    <img
                      src={logoSagi}
                      alt="Logo BANK SAGI"
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 max-w-xl">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-sagi-gold-600">
                    Cerita &amp; Identitas SAGI
                  </p>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-sagi-brown-900 tracking-tight">
                    Kenali Cerita di Balik SAGI
                  </h3>
                  <p className="text-xs sm:text-sm text-sagi-brown-600 leading-relaxed">
                    Setiap langkah memiliki cerita. Temukan filosofi, nilai, dan semangat yang
                    menjadi dasar BANK SAGI dalam mendampingi individu serta UMKM.
                  </p>
                </div>
              </div>

              <span className="relative z-10 sagi-btn-press shrink-0 inline-flex items-center gap-2 rounded-xl bg-sagi-brown-900 group-hover:bg-sagi-brown-800 text-white font-bold text-xs sm:text-sm px-5 py-3.5 shadow-sagi-card transition-colors">
                Jelajahi Filosofi SAGI
                <ArrowRight className="h-4 w-4 text-sagi-gold-400 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 3. Ekosistem Layanan Perbankan BANK SAGI */}
      <section className="py-16 sm:py-20 bg-sagi-sand/45 border-b border-sagi-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-wider text-sagi-gold-600 mb-2">
              Kemudahan Layanan
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-sagi-brown-900 tracking-tight">
              Ekosistem Layanan Perbankan BANK SAGI
            </h2>
            <p className="mt-3 text-sm sm:text-base text-sagi-brown-600 leading-relaxed">
              Solusi finansial komprehensif yang dirancang fleksibel untuk kebutuhan hidup dan bisnis
              Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ECOSYSTEM_SERVICES.map((service, index) => {
              const Icon = ECOSYSTEM_ICONS[service.icon];
              return (
                <Reveal key={service.id} delay={index * 75}>
                  <Link
                    to={service.to}
                    className={[
                      'group sagi-card-interactive h-full flex flex-col justify-between rounded-2xl p-6 shadow-sagi-card',
                      service.featured
                        ? 'bg-white border-2 border-sagi-brown-900'
                        : 'bg-sagi-cream-soft border border-sagi-border hover:border-sagi-brown-900/40',
                    ].join(' ')}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <span
                          className={[
                            'inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold',
                            service.featured
                              ? 'bg-sagi-brown-900 text-white'
                              : 'bg-sagi-gold-100 text-sagi-brown-800 border border-sagi-gold-500/20',
                          ].join(' ')}
                        >
                          {service.statusLabel}
                        </span>
                        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sagi-brown-900 text-sagi-gold-400 transition-transform duration-300 group-hover:scale-110">
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>

                      <h3 className="text-lg font-bold text-sagi-brown-900">{service.title}</h3>
                      <p className="mt-2 text-xs sm:text-sm text-sagi-brown-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-3 border-t border-sagi-border flex items-center justify-between text-xs font-bold text-sagi-brown-900 group-hover:text-sagi-gold-600 transition-colors">
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Pilihan Produk Simpanan */}
      <section className="py-16 sm:py-20 bg-sagi-cream border-b border-sagi-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-sagi-gold-600 mb-2">
                Produk Simpanan Pilihan
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-sagi-brown-900 tracking-tight">
                Pilihan Produk Simpanan
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-sagi-brown-600">
                Pilih instrumen simpanan yang sesuai dengan fase pertumbuhan finansial personal maupun
                rencana ekspansi usaha Anda.
              </p>
            </div>

            <Link
              to="/simpanan"
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-full bg-white border border-sagi-border px-4 py-2 text-xs font-bold text-sagi-brown-900 hover:border-sagi-brown-900 transition-colors shadow-sagi-card"
            >
              <span className="h-2 w-2 rounded-full bg-sagi-gold-500" />
              Transparansi Biaya &amp; Bandingkan Produk
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOME_SAVINGS_PREVIEW.map((product, index) => (
              <Reveal key={product.slug} delay={index * 75}>
                <article
                  className={[
                    'sagi-card-interactive h-full relative flex flex-col justify-between rounded-2xl bg-white p-6 shadow-sagi-card',
                    product.highlighted
                      ? 'border-2 border-sagi-brown-900'
                      : 'border border-sagi-border hover:border-sagi-brown-900/35',
                  ].join(' ')}
                >
                  {product.badgeTop && (
                    <span className="absolute -top-3 left-5 rounded-full bg-sagi-gold-500 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-sagi-brown-950 shadow-sm">
                      {product.badgeTop}
                    </span>
                  )}

                  <div>
                    <span className="inline-block rounded-full bg-sagi-sand px-2.5 py-1 text-[11px] font-semibold text-sagi-brown-700">
                      {product.categoryLabel}
                    </span>

                    <h3 className="mt-3 text-xl font-extrabold text-sagi-brown-900 leading-snug">
                      {product.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-sagi-brown-600 leading-relaxed min-h-[38px]">
                      {product.description}
                    </p>

                    <dl className="mt-5 space-y-2.5 border-t border-sagi-border pt-4 text-xs">
                      {product.metrics.map((m) => (
                        <div key={m.label} className="flex items-center justify-between gap-2">
                          <dt className="text-sagi-brown-600">{m.label}</dt>
                          <dd className="font-bold text-sagi-brown-900 tabular-nums text-right">
                            {m.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-4 pt-3 border-t border-sagi-border text-xs">
                      <p className="text-sagi-brown-600">{product.facilityLabel}</p>
                      <p className="mt-1 font-bold text-sagi-brown-900 leading-snug">
                        {product.facilityText}
                      </p>
                    </div>
                  </div>

                  <Link
                    to={`/simpanan/${product.slug}`}
                    className="sagi-btn-press mt-6 inline-flex w-full items-center justify-center rounded-xl bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white text-xs sm:text-sm font-semibold py-2.5 px-4"
                  >
                    Lihat Detail Produk
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Pilihan Produk Kredit (Highlight Kredit) */}
      <section className="py-16 sm:py-20 bg-white border-b border-sagi-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-sagi-gold-600 mb-2">
                Pembiayaan Terukur
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-sagi-brown-900 tracking-tight">
                Pilihan Produk Kredit &amp; Modal Usaha
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-sagi-brown-600">
                Skema pembiayaan dengan bunga flat transparan dan kalkulator angsuran bulanan untuk
                kebutuhan pribadi maupun ekspansi UMKM.
              </p>
            </div>

            <Link
              to="/kredit"
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-full bg-sagi-cream-soft border border-sagi-border px-4 py-2 text-xs font-bold text-sagi-brown-900 hover:border-sagi-brown-900 transition-colors"
            >
              Lihat Katalog &amp; Perbandingan Kredit
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOME_CREDIT_PREVIEW.map((credit, index) => (
              <Reveal key={credit.slug} delay={index * 75}>
                <article
                  className={[
                    'sagi-card-interactive h-full relative flex flex-col justify-between rounded-2xl bg-sagi-cream-soft p-6 shadow-sagi-card',
                    credit.highlighted
                      ? 'border-2 border-sagi-gold-500'
                      : 'border border-sagi-border hover:border-sagi-brown-900/35',
                  ].join(' ')}
                >
                  {credit.badgeTop && (
                    <span className="absolute -top-3 left-5 rounded-full bg-sagi-brown-900 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-sagi-gold-400 shadow-sm">
                      {credit.badgeTop}
                    </span>
                  )}

                  <div>
                    <span className="inline-block rounded-full bg-white border border-sagi-border px-2.5 py-1 text-[11px] font-semibold text-sagi-brown-700">
                      {credit.categoryLabel}
                    </span>

                    <h3 className="mt-3 text-xl font-extrabold text-sagi-brown-900 leading-snug">
                      {credit.name}
                    </h3>
                    <p className="mt-1.5 text-xs text-sagi-brown-600 leading-relaxed min-h-[38px]">
                      {credit.description}
                    </p>

                    <dl className="mt-5 space-y-2.5 border-t border-sagi-border pt-4 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-sagi-brown-600">Plafon:</dt>
                        <dd className="font-bold text-sagi-brown-900 tabular-nums">{credit.plafon}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-sagi-brown-600">Tenor:</dt>
                        <dd className="font-bold text-sagi-brown-900 tabular-nums">{credit.tenor}</dd>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <dt className="text-sagi-brown-600">Suku Bunga:</dt>
                        <dd className="font-bold text-sagi-gold-600 tabular-nums">{credit.rate}</dd>
                      </div>
                    </dl>

                    <div className="mt-4 pt-3 border-t border-sagi-border text-xs">
                      <p className="text-sagi-brown-600">Sasaran Nasabah:</p>
                      <p className="mt-1 font-semibold text-sagi-brown-900">{credit.target}</p>
                    </div>
                  </div>

                  <Link
                    to={`/kredit/${credit.slug}`}
                    className={[
                      'group sagi-btn-press mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-xl text-xs sm:text-sm font-semibold py-2.5 px-4',
                      credit.highlighted
                        ? 'bg-sagi-gold-500 hover:bg-sagi-gold-400 text-sagi-brown-950'
                        : 'bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white',
                    ].join(' ')}
                  >
                    Lihat Detail Kredit
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Komitmen Layanan Terpercaya (Banner Promosi & Profil Bank CTA) */}
      <section className="py-16 sm:py-20 bg-sagi-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sagi-brown-900 via-[#2E190C] to-sagi-brown-950 text-white p-7 sm:p-10 lg:p-12 shadow-sagi-elevated">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <span className="inline-block rounded-full bg-sagi-gold-500/20 border border-sagi-gold-400/30 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-sagi-gold-400">
                  Komitmen Layanan Terpercaya
                </span>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight">
                  Sahabat Sinergi untuk Individu &amp; UMKM Indonesia
                </h2>

                <p className="text-sm sm:text-base text-sagi-brown-300 leading-relaxed max-w-xl">
                  Kami memadukan efisiensi teknologi digital dengan sentuhan personal perbankan
                  konvensional yang peduli pada kemajuan nyata individu dan pelaku usaha Anda.
                </p>

                <ul className="space-y-2.5 pt-1 text-sm text-sagi-sand">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-sagi-gold-400" />
                    <span>Transparansi Biaya Mutlak (tanpa ada potongan terselubung)</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-sagi-gold-400" />
                    <span>Konsep Kantor Operasional Wilayah Palembang, Sumatera Selatan</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-sagi-gold-400" />
                    <span>Layanan Digital Interaktif &amp; Mudah Dipahami</span>
                  </li>
                </ul>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-sagi-brown-950/75 border border-white/10 p-6 sm:p-7 text-center">
                  <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sagi-gold-500/15 text-sagi-gold-400 mb-4">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    Kenali BANK SAGI Lebih Dekat
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-sagi-brown-300 leading-relaxed">
                    Pelajari kisah, filosofi, visi, misi, dan nilai budaya kerja kami, atau langsung
                    akses Layanan Digital BANK SAGI.
                  </p>

                  <div className="mt-6 space-y-3">
                    <Link
                      to="/profil-bank"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sagi-gold-100 hover:bg-white text-sagi-brown-950 font-bold text-sm py-3 px-5 transition-colors"
                    >
                      Baca Profil Bank SAGI
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <div className="flex flex-wrap items-center justify-center gap-4 pt-1 text-xs font-semibold text-sagi-gold-400">
                      <Link to="/simpanan" className="hover:underline">
                        Katalog Simpanan &rarr;
                      </Link>
                      <Link to="/layanan-digital" className="hover:underline">
                        Layanan Digital &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
