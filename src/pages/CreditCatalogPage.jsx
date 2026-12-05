import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Eye, Info, ShieldCheck, Users } from 'lucide-react';
import Reveal from '../components/ui/Reveal';
import { CREDIT_CATEGORIES, CREDIT_PRODUCTS } from '../data/creditProducts';

export default function CreditCatalogPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [hoveredRow, setHoveredRow] = useState(null);

  const filteredProducts =
    activeCategory === 'all'
      ? CREDIT_PRODUCTS
      : CREDIT_PRODUCTS.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-sagi-cream">
      {/* 1. Hero Header */}
      <section className="border-b border-sagi-border bg-gradient-to-b from-sagi-cream-soft to-sagi-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-10 text-center animate-sagi-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full bg-sagi-gold-100/90 border border-sagi-gold-500/25 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-sagi-brown-800">
            <span className="h-2 w-2 rounded-full bg-sagi-gold-500" />
            Katalog Produk Kredit
          </div>

          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-sagi-brown-900 tracking-tight max-w-3xl mx-auto leading-[1.12]">
            Pembiayaan Terukur untuk Kebutuhan &amp; Ekspansi Usaha
          </h1>

          <p className="mt-3.5 text-sm sm:text-base text-sagi-brown-600 max-w-2xl mx-auto leading-relaxed">
            Empat pilihan produk kredit dengan bunga flat transparan, kalkulator angsuran instan,
            dan proses pengajuan mudah bagi individu maupun pelaku UMKM.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-sagi-brown-700">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-sagi-gold-600" />
              Tata Kelola Pembiayaan Transparan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-sagi-gold-600" />
              Kalkulator Bunga Flat Transparan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Eye className="h-4 w-4 text-sagi-gold-600" />
              Transparansi Biaya &amp; Rincian Angsuran
            </span>
          </div>

          {/* Filter Tabs */}
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full bg-white border border-sagi-border p-1.5 shadow-sagi-card">
            {CREDIT_CATEGORIES.map((cat) => {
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

      {/* 2. Credit Product Cards (2x2 Grid matching Produk Kredit.png) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div key={activeCategory} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProducts.map((product, index) => (
            <article
              key={product.slug}
              style={{ animationDelay: `${index * 65}ms` }}
              className={[
                'animate-sagi-fade-up sagi-card-interactive flex flex-col justify-between rounded-3xl bg-white p-6 sm:p-8 shadow-sagi-card',
                product.isFeatured
                  ? 'border-2 border-sagi-gold-500'
                  : 'border border-sagi-border hover:border-sagi-brown-900/35',
              ].join(' ')}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={[
                      'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider',
                      product.isFeatured
                        ? 'bg-sagi-gold-100 text-sagi-gold-600 border border-sagi-gold-500/30'
                        : 'bg-sagi-sand text-sagi-brown-800',
                    ].join(' ')}
                  >
                    {product.categoryTag}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-sagi-brown-500">
                    KODE : {product.code}
                  </span>
                </div>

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
                      <p
                        className={[
                          'mt-1 text-base sm:text-lg font-extrabold tabular-nums',
                          metric.highlight ? 'text-sagi-gold-600' : 'text-sagi-brown-900',
                        ].join(' ')}
                      >
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Sasaran & Tujuan */}
                <div className="mt-5 space-y-2 text-xs text-sagi-brown-700 border-t border-sagi-border pt-4">
                  <p className="flex items-start gap-2">
                    <Users className="h-4 w-4 shrink-0 text-sagi-gold-600 mt-0.5" />
                    <span>
                      <strong className="text-sagi-brown-900">Sasaran:</strong>{' '}
                      {product.targetAudience}
                    </span>
                  </p>
                  <p className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-sagi-gold-600 mt-0.5" />
                    <span>
                      <strong className="text-sagi-brown-900">Tujuan Penggunaan:</strong>{' '}
                      {product.purposeSummary}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <Link
                  to={`/kredit/${product.slug}`}
                  className={[
                    'w-full inline-flex items-center justify-center gap-2 rounded-xl text-xs sm:text-sm font-bold py-3.5 px-5 transition-colors',
                    product.isFeatured
                      ? 'bg-sagi-gold-500 hover:bg-sagi-gold-400 text-sagi-brown-950'
                      : 'bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white',
                  ].join(' ')}
                >
                  Detail Kredit &amp; Kalkulator
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Tabel Perbandingan Fokus Utama Produk Kredit */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-16">
        <Reveal>
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-block rounded-full bg-sagi-gold-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-sagi-gold-600 mb-2">
            Transparansi Ketentuan Kredit
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-sagi-brown-900 tracking-tight">
            Perbandingan Fokus Utama Produk Kredit BANK SAGI
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-sagi-brown-600">
            Bandingkan parameter kunci dan kriteria tujuan kredit untuk memilih skema pembiayaan
            yang paling tepat bagi kebutuhan Anda.
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-sagi-border shadow-sagi-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left border-collapse">
              <thead>
                <tr className="bg-sagi-brown-900 text-white text-xs sm:text-sm">
                  <th className="py-4 px-5 font-bold">Produk</th>
                  <th className="py-4 px-5 font-bold">Kategori</th>
                  <th className="py-4 px-5 font-bold">Fokus Utama &amp; Tujuan</th>
                  <th className="py-4 px-5 font-bold">Plafon Pinjaman</th>
                  <th className="py-4 px-5 font-bold">Tenor Angsuran</th>
                  <th className="py-4 px-5 font-bold">Bunga Flat / Bulan</th>
                  <th className="py-4 px-5 font-bold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-sagi-border text-xs sm:text-sm">
                {CREDIT_PRODUCTS.map((p) => (
                  <tr
                    key={p.slug}
                    onMouseEnter={() => setHoveredRow(p.slug)}
                    onMouseLeave={() => setHoveredRow(null)}
                    className={[
                      'transition-colors',
                      hoveredRow === p.slug
                        ? 'bg-sagi-gold-100/55'
                        : p.isFeatured
                        ? 'bg-sagi-gold-100/35'
                        : 'hover:bg-sagi-cream-soft/70',
                    ].join(' ')}
                  >
                    <td className="py-4 px-5 font-extrabold text-sagi-brown-900 whitespace-nowrap">
                      {p.name}
                    </td>
                    <td className="py-4 px-5">
                      <span
                        className={[
                          'inline-block rounded-lg px-2.5 py-1 text-[11px] font-bold whitespace-nowrap',
                          p.isFeatured
                            ? 'bg-sagi-gold-500 text-sagi-brown-950'
                            : 'bg-sagi-sand text-sagi-brown-800',
                        ].join(' ')}
                      >
                        {p.category === 'produktif' ? 'Produktif / UMKM' : 'Konsumtif'}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-sagi-brown-700">{p.purposeSummary}</td>
                    <td className="py-4 px-5 font-bold text-sagi-brown-900 tabular-nums whitespace-nowrap">
                      {p.heroMetrics[0].value}
                    </td>
                    <td className="py-4 px-5 text-sagi-brown-800 tabular-nums whitespace-nowrap">
                      {p.tenors.join(', ')} Bulan
                    </td>
                    <td className="py-4 px-5 font-extrabold text-sagi-gold-600 tabular-nums whitespace-nowrap">
                      {p.rateLabel}
                    </td>
                    <td className="py-4 px-5">
                      <Link
                        to={`/kredit/${p.slug}`}
                        className={[
                          'inline-flex items-center justify-center rounded-xl px-3.5 py-2 text-xs font-bold transition-colors whitespace-nowrap',
                          p.isFeatured
                            ? 'bg-sagi-gold-500 hover:bg-sagi-gold-400 text-sagi-brown-950'
                            : 'bg-sagi-cream-soft hover:bg-sagi-brown-900 text-sagi-brown-900 hover:text-white border border-sagi-border',
                        ].join(' ')}
                      >
                        Pilih Produk
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-white border border-sagi-border p-4 text-xs text-sagi-brown-600 leading-relaxed">
          <Info className="h-4 w-4 shrink-0 text-sagi-gold-600 mt-0.5" />
          <p>
            <strong>Catatan Ketentuan:</strong> Angka plafon, suku bunga flat, dan tenor di atas
            disajikan secara transparan sebagai panduan pengajuan fasilitas kredit BANK SAGI.
          </p>
        </div>
        </Reveal>
      </section>
    </div>
  );
}
