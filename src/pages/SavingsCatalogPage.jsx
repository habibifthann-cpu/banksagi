import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Info, ShieldCheck, Sparkles } from 'lucide-react';
import SavingsApplicationModal from '../components/banking/SavingsApplicationModal';
import Reveal from '../components/ui/Reveal';
import { EXTERNAL_APPLICATION_FORMS } from '../data/externalLinks';
import {
  SAVINGS_CATEGORIES,
  SAVINGS_COMPARISON_ROWS,
  SAVINGS_PRODUCTS,
} from '../data/savingsProducts';

export default function SavingsCatalogPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [modalSlug, setModalSlug] = useState(null);
  const [hoveredCol, setHoveredCol] = useState(null);

  const filteredProducts =
    activeCategory === 'all'
      ? SAVINGS_PRODUCTS
      : SAVINGS_PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-sagi-cream">
      {/* 1. Hero Header */}
      <section className="border-b border-sagi-border bg-gradient-to-b from-sagi-cream-soft to-sagi-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 text-center animate-sagi-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full bg-sagi-gold-100/90 border border-sagi-gold-500/25 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-sagi-brown-800">
            <span className="h-2 w-2 rounded-full bg-sagi-gold-500" />
            Katalog Produk Simpanan
          </div>

          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-sagi-brown-900 tracking-tight max-w-3xl mx-auto leading-[1.12]">
            Solusi Simpanan untuk Setiap Fase Pertumbuhan
          </h1>

          <p className="mt-3.5 text-sm sm:text-base text-sagi-brown-600 max-w-2xl mx-auto leading-relaxed">
            Pilih instrumen penghimpunan dana yang transparan untuk kebutuhan transaksi harian,
            pemisahan kas usaha UMKM, hingga penempatan dana berjangka bersama BANK SAGI.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-sagi-brown-700">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-sagi-gold-600" />
              Tata Kelola Perbankan Transparan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-sagi-gold-600" />
              Kejelasan Biaya &amp; Suku Bunga Resmi
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-sagi-gold-600" />
              Akses Digital 24/7
            </span>
          </div>

          {/* Filter Tabs */}
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full bg-white border border-sagi-border p-1.5 shadow-sagi-card">
            {SAVINGS_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={[
                    'rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer',
                    active
                      ? 'bg-sagi-brown-900 text-white'
                      : 'text-sagi-brown-700 hover:text-sagi-brown-900 hover:bg-sagi-sand/60',
                  ].join(' ')}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Product Grid (2x2 on desktop matching Produk Simpanan.png) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div key={activeCategory} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProducts.map((product, index) => (
            <article
              key={product.slug}
              style={{ animationDelay: `${index * 65}ms` }}
              className={[
                'animate-sagi-fade-up sagi-card-interactive flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-8 shadow-sagi-card',
                product.isFeatured
                  ? 'border-2 border-sagi-brown-900'
                  : 'border border-sagi-border hover:border-sagi-brown-900/35',
              ].join(' ')}
            >
              <div>
                {/* Card Top Meta */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={[
                      'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider',
                      product.isFeatured
                        ? 'bg-sagi-brown-900 text-sagi-gold-400'
                        : 'bg-sagi-sand text-sagi-brown-800',
                    ].join(' ')}
                  >
                    {product.categoryBadge}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-sagi-brown-500">
                    KODE : {product.code}
                  </span>
                </div>

                {/* Title & Desc */}
                <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold text-sagi-brown-900">
                  {product.name}
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-sagi-brown-600 leading-relaxed">
                  {product.catalogDesc}
                </p>

                {/* 2x2 Metrics */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {product.catalogMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl bg-sagi-cream-soft border border-sagi-border px-4 py-3"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-wider text-sagi-brown-600">
                        {metric.label}
                      </p>
                      <p className="mt-1 text-base sm:text-lg font-extrabold text-sagi-brown-900 tabular-nums">
                        <span className={metric.highlight ? 'text-sagi-gold-600' : ''}>
                          {metric.value}
                        </span>{' '}
                        {metric.suffix && (
                          <span className="text-[11px] font-medium text-sagi-brown-600">
                            {metric.suffix}
                          </span>
                        )}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Bonus Highlight Bar */}
                <div className="mt-4 rounded-xl bg-sagi-cream-soft border border-sagi-border px-3.5 py-2.5 text-xs font-semibold text-sagi-brown-800">
                  {product.bonusBanner}
                </div>

                {/* Features List */}
                <div className="mt-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-sagi-brown-600 mb-2.5">
                    {product.catalogFeaturesTitle}
                  </p>
                  <ul className="space-y-2">
                    {product.catalogFeatures.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs sm:text-sm text-sagi-brown-700"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-sagi-gold-600 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card CTAs */}
              <div className="mt-7 pt-5 border-t border-sagi-border flex flex-col sm:flex-row gap-3">
                <Link
                  to={`/simpanan/${product.slug}`}
                  className={[
                    'flex-1 inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold py-3 px-4 transition-colors',
                    product.isFeatured
                      ? 'bg-sagi-gold-500 hover:bg-sagi-gold-400 text-sagi-brown-950'
                      : 'bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white',
                  ].join(' ')}
                >
                  {product.primaryCtaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>

                {EXTERNAL_APPLICATION_FORMS[product.slug] ? (
                  <a
                    href={EXTERNAL_APPLICATION_FORMS[product.slug]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-xl bg-sagi-cream-soft hover:bg-sagi-sand text-sagi-brown-900 border border-sagi-border text-xs sm:text-sm font-bold py-3 px-5 transition-colors"
                  >
                    {product.secondaryCtaLabel}
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setModalSlug(product.slug)}
                    className="inline-flex items-center justify-center rounded-xl bg-sagi-cream-soft hover:bg-sagi-sand text-sagi-brown-900 border border-sagi-border text-xs sm:text-sm font-bold py-3 px-5 transition-colors cursor-pointer"
                  >
                    {product.secondaryCtaLabel}
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Tabel Perbandingan Ringkas Produk Simpanan */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-16">
        <Reveal>
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-block rounded-full bg-sagi-gold-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-sagi-gold-600 mb-2">
            Transparansi Ketentuan Produk
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-sagi-brown-900 tracking-tight">
            Tabel Perbandingan Ringkas Produk Simpanan
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-sagi-brown-600">
            Bandingkan parameter utama setiap produk simpanan BANK SAGI untuk menentukan instrumen
            yang paling sesuai dengan kebutuhan Anda.
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-sagi-border shadow-sagi-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left border-collapse">
              <thead>
                <tr className="bg-sagi-brown-900 text-white text-xs sm:text-sm">
                  <th className="py-4 px-5 font-bold">Parameter / Fitur</th>
                  {SAVINGS_PRODUCTS.map((p) => (
                    <th
                      key={p.slug}
                      onMouseEnter={() => setHoveredCol(p.slug)}
                      onMouseLeave={() => setHoveredCol(null)}
                      className={[
                        'py-4 px-5 font-bold transition-colors',
                        hoveredCol === p.slug ? 'bg-sagi-brown-800' : '',
                      ].join(' ')}
                    >
                      {p.isFeatured && (
                        <span className="block w-fit mb-1 rounded bg-sagi-gold-500 px-2 py-0.5 text-[9px] font-extrabold uppercase text-sagi-brown-950">
                          Unggulan UMKM
                        </span>
                      )}
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-sagi-border text-xs sm:text-sm">
                {SAVINGS_COMPARISON_ROWS.map((row) => (
                  <tr key={row.parameter} className="hover:bg-sagi-cream-soft/70 transition-colors">
                    <td className="py-3.5 px-5 font-bold text-sagi-gold-600">{row.parameter}</td>
                    {SAVINGS_PRODUCTS.map((p) => (
                      <td
                        key={p.slug}
                        onMouseEnter={() => setHoveredCol(p.slug)}
                        onMouseLeave={() => setHoveredCol(null)}
                        className={[
                          'py-3.5 px-5 text-sagi-brown-800 font-medium transition-colors',
                          hoveredCol === p.slug ? 'bg-sagi-gold-100/45' : '',
                        ].join(' ')}
                      >
                        {row.values[p.slug]}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="bg-sagi-cream-soft">
                  <td className="py-4 px-5 font-bold text-sagi-brown-900">Aksi Produk</td>
                  {SAVINGS_PRODUCTS.map((p) => (
                    <td
                      key={p.slug}
                      onMouseEnter={() => setHoveredCol(p.slug)}
                      onMouseLeave={() => setHoveredCol(null)}
                      className={[
                        'py-4 px-5 transition-colors',
                        hoveredCol === p.slug ? 'bg-sagi-gold-100/45' : '',
                      ].join(' ')}
                    >
                      <Link
                        to={`/simpanan/${p.slug}`}
                        className={[
                          'inline-flex items-center justify-center rounded-xl px-4 py-2 text-xs font-bold transition-colors',
                          p.isFeatured
                            ? 'bg-sagi-gold-500 hover:bg-sagi-gold-400 text-sagi-brown-950'
                            : 'bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white',
                        ].join(' ')}
                      >
                        Lihat {p.name}
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-white border border-sagi-border p-4 text-xs text-sagi-brown-600 leading-relaxed">
          <Info className="h-4 w-4 shrink-0 text-sagi-gold-600 mt-0.5" />
          <p>
            <strong>Catatan Ketentuan:</strong> Seluruh nominal, suku bunga, dan ketentuan produk
            di atas disajikan secara transparan sebagai panduan bagi calon nasabah BANK SAGI.
          </p>
        </div>
        </Reveal>
      </section>

      <SavingsApplicationModal
        isOpen={Boolean(modalSlug)}
        onClose={() => setModalSlug(null)}
        initialSlug={modalSlug || 'sagi-simpan'}
      />
    </div>
  );
}
