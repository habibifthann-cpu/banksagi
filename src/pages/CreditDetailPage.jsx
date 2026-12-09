import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Quote, ShieldCheck } from 'lucide-react';
import CreditApplicationModal from '../components/banking/CreditApplicationModal';
import CreditCalculator from '../components/banking/CreditCalculator';
import CreditProductSubNav from '../components/banking/CreditProductSubNav';
import AnimatedNumber from '../components/ui/AnimatedNumber';
import PagePlaceholder from '../components/ui/PagePlaceholder';
import Reveal from '../components/ui/Reveal';
import { getCreditProductBySlug } from '../data/creditProducts';
import { calculateCreditSimulation } from '../utils/financeCalculators';
import { formatRupiah } from '../utils/formatters';

export default function CreditDetailPage() {
  const { slug } = useParams();
  const product = getCreditProductBySlug(slug);

  const [principalInput, setPrincipalInput] = useState(product?.defaultPlafon ?? 15_000_000);
  const [tenorMonths, setTenorMonths] = useState(product?.defaultTenor ?? 12);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (!product) return;
    setPrincipalInput(product.defaultPlafon);
    setTenorMonths(product.defaultTenor);
    setModalOpen(false);
  }, [product]);

  const calculationResult = useMemo(() => {
    if (!product) return null;
    return calculateCreditSimulation({
      principal: principalInput,
      tenorMonths,
      monthlyFlatRate: product.monthlyFlatRate,
      minPlafon: product.minPlafon,
      maxPlafon: product.maxPlafon,
      allowedTenors: product.tenors,
    });
  }, [product, principalInput, tenorMonths]);

  if (!product) {
    return (
      <PagePlaceholder
        badge="Produk Tidak Ditemukan"
        title="Produk Kredit Tidak Tersedia"
        description={`Slug produk "${slug}" tidak dikenali dalam katalog kredit BANK SAGI.`}
        routePath={`/kredit/${slug ?? ''}`}
        links={[{ label: 'Kembali ke Katalog Kredit', to: '/kredit' }]}
      />
    );
  }

  return (
    <div className="bg-sagi-cream">
      <CreditProductSubNav currentSlug={product.slug} currentName={product.orderLabel} />

      {/* 1. Hero Summary Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-8">
        <div className="animate-sagi-fade-up rounded-3xl bg-white border border-sagi-border p-6 sm:p-10 shadow-sagi-card space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-sagi-gold-100/90 border border-sagi-gold-500/25 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-sagi-brown-800">
              {product.heroBadge}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sagi-cream-soft border border-sagi-border px-3 py-1 text-[11px] font-bold text-sagi-brown-800">
              <span className="h-2 w-2 rounded-full bg-sagi-gold-500" />
              Fasilitas Tersedia
            </span>
          </div>

          <div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-sagi-brown-900 tracking-tight">
              {product.name}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-sagi-brown-600 leading-relaxed max-w-3xl">
              {product.shortDesc}
            </p>
          </div>

          {/* 4 Metric Boxes */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {product.heroMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl bg-sagi-cream-soft border border-sagi-border p-4"
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-sagi-brown-600">
                  {metric.label}
                </p>
                <p
                  className={[
                    'mt-1 text-lg sm:text-xl font-extrabold tabular-nums',
                    metric.highlight ? 'text-sagi-gold-600' : 'text-sagi-brown-900',
                  ].join(' ')}
                >
                  {metric.value}
                </p>
                <p className="mt-0.5 text-[11px] text-sagi-brown-600">{metric.note}</p>
              </div>
            ))}
          </div>

          {/* Optional Story / Empowerment Quote for SAGI Modal & SAGI Grow */}
          {product.storyQuote && (
            <div className="rounded-2xl bg-sagi-brown-900 text-white p-5 sm:p-6 flex items-start gap-4">
              <Quote className="h-6 w-6 shrink-0 text-sagi-gold-400 mt-1" />
              <div className="space-y-1.5">
                <p className="text-[10px] font-bold uppercase tracking-wider text-sagi-gold-400">
                  {product.storyQuote.eyebrow}
                </p>
                <p className="text-sm sm:text-base font-bold italic text-white leading-snug">
                  {product.storyQuote.quote}
                </p>
                <p className="text-xs text-sagi-brown-300 leading-relaxed">
                  {product.storyQuote.detail}
                </p>
                <p className="text-[11px] font-semibold text-sagi-gold-400">
                  {product.storyQuote.author}
                </p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-sagi-border text-[11px] text-sagi-brown-600">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-sagi-gold-600" />
                Skema Pembiayaan Transparan
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-sagi-gold-600" />
                Transparansi Jadwal Rincian Angsuran
              </span>
            </div>

            <Link
              to="/kredit"
              className="inline-flex items-center gap-1.5 font-bold text-sagi-brown-900 hover:text-sagi-gold-600 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali ke Katalog Kredit
            </Link>
          </div>
        </div>
      </section>

      {/* 2. 2-Column Purposes & Requirements */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left: Tujuan Penggunaan & Manfaat Kredit */}
          <Reveal className="lg:col-span-6">
          <article className="rounded-3xl bg-white border border-sagi-border p-6 sm:p-8 shadow-sagi-card space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold text-sagi-brown-900">
                  Tujuan Penggunaan &amp; Manfaat Kredit
                </h2>
                <p className="mt-1 text-xs text-sagi-brown-600 leading-relaxed">
                  {product.purposesSubtitle}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-sagi-gold-100 px-3 py-1 text-[10px] font-bold uppercase text-sagi-gold-600">
                {product.purposesBadge}
              </span>
            </div>

            <div className="space-y-3">
              {product.purposes.map((item) => (
                <div
                  key={item.title}
                  className={[
                    'rounded-2xl p-4 border',
                    item.featured
                      ? 'bg-sagi-brown-900 text-white border-sagi-brown-900'
                      : 'bg-sagi-cream-soft border-sagi-border',
                  ].join(' ')}
                >
                  <h3
                    className={[
                      'text-xs sm:text-sm font-bold',
                      item.featured ? 'text-sagi-gold-400' : 'text-sagi-brown-900',
                    ].join(' ')}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={[
                      'mt-1 text-xs leading-relaxed',
                      item.featured ? 'text-sagi-sand' : 'text-sagi-brown-600',
                    ].join(' ')}
                  >
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </article>
          </Reveal>

          {/* Right: Persyaratan Pengajuan & Dokumen */}
          <Reveal delay={100} className="lg:col-span-6 space-y-6">
          <article className="rounded-3xl bg-white border border-sagi-border p-6 sm:p-8 shadow-sagi-card space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold text-sagi-brown-900">
                  Persyaratan Pengajuan Kredit
                </h2>
                <p className="mt-1 text-xs text-sagi-brown-600 leading-relaxed">
                  {product.requirementsSubtitle}
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-sagi-sand px-3 py-1 text-[10px] font-bold uppercase text-sagi-brown-800">
                {product.requirements.length} Kriteria
              </span>
            </div>

            <ol className="space-y-3">
              {product.requirements.map((req, idx) => (
                <li
                  key={req.title}
                  className="flex items-start gap-3.5 rounded-2xl bg-sagi-cream-soft border border-sagi-border p-4"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sagi-brown-900 text-xs font-extrabold text-white mt-0.5">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-sagi-brown-900">
                      {req.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-sagi-brown-600 leading-relaxed">{req.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            {product.documents && product.documents.length > 0 && (
              <div className="pt-4 border-t border-sagi-border space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-sagi-brown-700">
                  Dokumen yang Diperlukan
                </p>
                <ul className="space-y-2">
                  {product.documents.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-start gap-2 text-xs text-sagi-brown-700"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-sagi-gold-600 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>

          {product.feeRows && product.feeRows.length > 0 && (
            <article className="rounded-3xl bg-white border border-sagi-border p-6 sm:p-8 shadow-sagi-card space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg sm:text-xl font-extrabold text-sagi-brown-900">
                    Ketentuan Biaya, Denda &amp; Agunan
                  </h2>
                  <p className="mt-1 text-xs text-sagi-brown-600">
                    Rincian tarif transparan fasilitas {product.name}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-sagi-gold-100 px-3 py-1 text-[10px] font-bold uppercase text-sagi-gold-600">
                  Ketentuan Resmi
                </span>
              </div>

              <dl className="divide-y divide-sagi-border text-xs sm:text-sm">
                {product.feeRows.map((row) => (
                  <div
                    key={row.label}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                  >
                    <dt className="text-sagi-brown-600">{row.label}</dt>
                    <dd
                      className={[
                        'sm:text-right font-semibold tabular-nums',
                        row.highlight ? 'text-sagi-gold-600 font-bold' : 'text-sagi-brown-900',
                      ].join(' ')}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          )}
          </Reveal>
        </div>
      </section>

      {/* 3. Kalkulator & Formulir Pengajuan Simulasi */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <div className="mb-8">
          <p className="text-xs font-bold uppercase tracking-wider text-sagi-gold-600 mb-1.5">
            Kalkulator &amp; Permohonan Kredit
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-sagi-brown-900 tracking-tight">
            Kalkulator dan Formulir {product.name}
          </h2>
          <p className="mt-1.5 text-sm text-sagi-brown-600">
            Hitung estimasi pengembalian bulanan dengan bunga flat transparan, lalu ajukan
            permohonan kredit Anda secara online.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-7">
            <CreditCalculator
              product={product}
              principalInput={principalInput}
              onPrincipalChange={setPrincipalInput}
              tenorMonths={tenorMonths}
              onTenorChange={setTenorMonths}
              result={calculationResult}
            />
          </div>
          <div className="lg:col-span-5 rounded-3xl bg-white border border-sagi-border p-6 sm:p-8 shadow-sagi-card space-y-5">
            <div>
              <span className="inline-block rounded-full bg-sagi-gold-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-sagi-gold-600">
                Pengajuan Kredit
              </span>
              <h3 className="mt-2 text-xl font-extrabold text-sagi-brown-900">
                Ajukan {product.name}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-sagi-brown-600 leading-relaxed">
                Lanjutkan pengajuan kredit {product.name} dengan parameter plafon dan tenor yang
                telah Anda hitung pada kalkulator.
              </p>
            </div>

            <dl className="divide-y divide-sagi-border rounded-2xl bg-sagi-cream-soft border border-sagi-border px-4 text-xs sm:text-sm">
              <div className="py-3 flex items-center justify-between gap-3">
                <dt className="text-sagi-brown-600">Produk Dipilih</dt>
                <dd className="font-bold text-sagi-brown-900">{product.name}</dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-3">
                <dt className="text-sagi-brown-600">Plafon Pinjaman</dt>
                <dd className="font-bold text-sagi-brown-900 tabular-nums">
                  {calculationResult.isValid ? (
                    <AnimatedNumber value={calculationResult.principal} formatter={formatRupiah} />
                  ) : (
                    '—'
                  )}
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-3">
                <dt className="text-sagi-brown-600">Tenor &amp; Bunga Flat</dt>
                <dd className="font-bold text-sagi-brown-900 tabular-nums">
                  {calculationResult.tenorMonths} Bulan ({product.rateLabel})
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-3">
                <dt className="text-sagi-brown-600">Estimasi Cicilan / Bln</dt>
                <dd className="font-extrabold text-sagi-gold-600 tabular-nums">
                  {calculationResult.isValid ? (
                    <AnimatedNumber
                      value={calculationResult.monthlyInstallment}
                      formatter={formatRupiah}
                    />
                  ) : (
                    '—'
                  )}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="sagi-btn-press w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white font-bold text-sm py-3.5 px-5 cursor-pointer shadow-sagi-card"
            >
              Ajukan {product.name}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <CreditApplicationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        productSlug={product.slug}
        calculationResult={calculationResult}
      />
    </div>
  );
}
