import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Info, ShieldCheck } from 'lucide-react';
import DepositCalculator from '../components/banking/DepositCalculator';
import SavingsApplicationModal from '../components/banking/SavingsApplicationModal';
import SavingsDetailTemplate from '../components/banking/SavingsDetailTemplate';
import SavingsProductSubNav from '../components/banking/SavingsProductSubNav';
import AnimatedNumber from '../components/ui/AnimatedNumber';
import PagePlaceholder from '../components/ui/PagePlaceholder';
import Reveal from '../components/ui/Reveal';
import TiltCard from '../components/ui/TiltCard';
import { EXTERNAL_APPLICATION_FORMS } from '../data/externalLinks';
import { getSavingsProductBySlug } from '../data/savingsProducts';
import {
  calculateDepositSimulation,
  DEPOSIT_MATURITY_OPTIONS,
  DEPOSIT_MAX_AMOUNT,
  DEPOSIT_MIN_AMOUNT,
  DEPOSIT_STEP_AMOUNT,
  DEPOSIT_TENORS,
} from '../utils/financeCalculators';
import { formatRupiah } from '../utils/formatters';

function SagiDepoDetailView({ product }) {
  const [principalInput, setPrincipalInput] = useState(20_000_000);
  const [tenorMonths, setTenorMonths] = useState(12);
  const [maturityOption, setMaturityOption] = useState('aro-plus');
  const externalFormUrl = EXTERNAL_APPLICATION_FORMS['sagi-depo'];

  const calculationResult = useMemo(
    () =>
      calculateDepositSimulation({
        principal: principalInput,
        tenorMonths,
        maturityOption,
      }),
    [principalInput, tenorMonths, maturityOption]
  );

  const selectedMaturity =
    DEPOSIT_MATURITY_OPTIONS.find((item) => item.id === maturityOption) ??
    DEPOSIT_MATURITY_OPTIONS[1];

  return (
    <div className="bg-sagi-cream">
      <SavingsProductSubNav currentSlug={product.slug} currentName={product.name} />

      {/* 1. Hero Section with Live e-Bilyet Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10">
        <div className="rounded-3xl bg-white border border-sagi-border p-6 sm:p-10 shadow-sagi-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5 animate-sagi-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full bg-sagi-gold-100/90 border border-sagi-gold-500/25 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-sagi-brown-800">
                <span className="h-2 w-2 rounded-full bg-sagi-gold-500" />
                {product.categoryBadge}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-sagi-brown-900 tracking-tight">
                {product.name}
              </h1>

              <p className="text-sm sm:text-base text-sagi-brown-600 leading-relaxed max-w-2xl">
                {product.shortDesc}
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {product.heroMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl bg-sagi-cream-soft border border-sagi-border p-3.5 min-w-0"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-wider text-sagi-brown-600">
                      {metric.label}
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-extrabold text-sagi-brown-900 tabular-nums break-words">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-sagi-brown-600">{metric.note}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={externalFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white font-bold text-sm px-5 py-3 shadow-sagi-card transition-colors cursor-pointer"
                >
                  Ajukan Penempatan {product.name}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#kalkulator-depo"
                  className="inline-flex items-center gap-2 rounded-xl bg-sagi-gold-500 hover:bg-sagi-gold-400 text-sagi-brown-950 font-bold text-sm px-5 py-3 transition-colors"
                >
                  Hitung di Kalkulator
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-sagi-brown-600">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-sagi-gold-600" />
                  Transparansi Suku Bunga &amp; Pajak
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-sagi-gold-600" />
                  Tanpa Biaya Administrasi (Rp0)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-sagi-gold-600" />
                  e-Bilyet Elektronik Resmi
                </span>
              </div>
            </div>

            {/* Right Live Bilyet Elektronik Preview */}
            <div className="lg:col-span-5">
              <TiltCard maxTilt={6} className="rounded-3xl">
              <div className="rounded-3xl bg-gradient-to-br from-[#3B2111] via-[#261409] to-[#170B04] text-white p-6 shadow-sagi-elevated border border-sagi-gold-400/25 space-y-5">
                <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-sagi-brown-300">
                      Bilyet Elektronik
                    </p>
                    <p className="text-sm font-extrabold text-white">BANK SAGI</p>
                  </div>
                  <span className="rounded-full bg-sagi-gold-500/20 border border-sagi-gold-400/30 px-2.5 py-0.5 text-[10px] font-bold text-sagi-gold-400">
                    RINGKASAN BILYET
                  </span>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-sagi-brown-300">No. Seri Bilyet</span>
                    <span className="font-mono font-bold text-white">DEP-SAGI-2025-0894</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-sagi-brown-300">Tipe Penempatan</span>
                    <span className="font-bold text-white">
                      {product.name} ({calculationResult.tenor.label})
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-sagi-gold-400">
                    Nominal Pokok Penempatan
                  </p>
                  <div className="mt-1 flex items-baseline justify-between gap-2">
                    <p className="text-2xl font-extrabold text-white tabular-nums">
                      <AnimatedNumber value={calculationResult.principal} formatter={formatRupiah} />
                    </p>
                    <span className="rounded-md bg-sagi-gold-500/20 px-2 py-0.5 text-[11px] font-bold text-sagi-gold-400 tabular-nums">
                      {calculationResult.tenor.rateText} p.a.
                    </span>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-sagi-brown-300">Estimasi Bunga Bersih</span>
                    <span className="font-bold text-sagi-gold-400 tabular-nums">
                      + <AnimatedNumber value={calculationResult.netInterest} formatter={formatRupiah} />
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-sagi-brown-300">Instruksi Jatuh Tempo</span>
                    <span className="font-bold text-white">{selectedMaturity.label}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-sagi-brown-300">
                  <span>Sentra Palembang • SAGI Depo</span>
                  <span className="font-bold text-sagi-gold-400">E-BILYET</span>
                </div>
              </div>
              </TiltCard>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Deposit Calculator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <Reveal>
        <DepositCalculator
          principalInput={principalInput}
          onPrincipalChange={setPrincipalInput}
          tenorMonths={tenorMonths}
          onTenorChange={setTenorMonths}
          maturityOption={maturityOption}
          onMaturityOptionChange={setMaturityOption}
          result={calculationResult}
        />
        </Reveal>
      </section>

      {/* 3. Ketentuan Resmi & Spesifikasi Tarif */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-sagi-gold-600 mb-2">
            Ketentuan Resmi Produk
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-sagi-brown-900 tracking-tight">
            Spesifikasi, Tarif &amp; Persyaratan {product.name}
          </h2>
          <p className="mt-2 text-sm text-sagi-brown-600">
            Ketahui seluruh keunggulan, persyaratan nasabah, serta rincian parameter penempatan yang
            berlaku.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Advantages & Requirements */}
          <div className="lg:col-span-6 rounded-3xl bg-white border border-sagi-border p-6 sm:p-8 shadow-sagi-card space-y-6">
            <div>
              <h3 className="text-lg font-extrabold text-sagi-brown-900">
                {product.advantagesTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {product.advantages.map((adv) => (
                  <li key={adv.title} className="flex items-start gap-2.5 text-xs sm:text-sm">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-sagi-gold-600 mt-0.5" />
                    <p className="text-sagi-brown-700 leading-relaxed">
                      <strong className="text-sagi-brown-900">{adv.title}</strong> {adv.desc}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-sagi-border">
              <h3 className="text-base font-extrabold text-sagi-brown-900">
                {product.requirementsTitle}
              </h3>
              <ol className="mt-3 space-y-3">
                {product.requirements.map((req, idx) => (
                  <li key={req.title} className="flex items-start gap-3">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sagi-gold-100 text-xs font-extrabold text-sagi-brown-900 mt-0.5">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-sagi-brown-900">
                        {req.title}
                      </p>
                      <p className="text-xs text-sagi-brown-600">{req.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right Tariff Table */}
          <div className="lg:col-span-6 rounded-3xl bg-white border border-sagi-border p-6 sm:p-8 shadow-sagi-card space-y-5">
            <div>
              <h3 className="text-lg font-extrabold text-sagi-brown-900">{product.tariffTitle}</h3>
              <p className="text-xs text-sagi-brown-600 mt-0.5">{product.tariffSubtitle}</p>
            </div>

            <dl className="divide-y divide-sagi-border">
              {product.tariffRows.map((row) => (
                <div
                  key={row.label}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs sm:text-sm"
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

            <div className="flex items-start gap-2.5 rounded-2xl bg-sagi-cream-soft border border-sagi-border p-4 text-xs text-sagi-brown-600 leading-relaxed">
              <Info className="h-4 w-4 shrink-0 text-sagi-gold-600 mt-0.5" />
              <p>
                <strong>Catatan Ketentuan:</strong> Tingkat suku bunga deposito (
                {DEPOSIT_TENORS[0].rateText}–{DEPOSIT_TENORS[DEPOSIT_TENORS.length - 1].rateText}{' '}
                p.a.), penempatan minimum {formatRupiah(DEPOSIT_MIN_AMOUNT)} (kelipatan{' '}
                {formatRupiah(DEPOSIT_STEP_AMOUNT)}, maks. kalkulator{' '}
                {formatRupiah(DEPOSIT_MAX_AMOUNT)}), penalti pencairan sebelum jatuh tempo 1% dari
                pokok + penyesuaian bunga berjalan, serta ketentuan PPh Final 20% berlaku sesuai
                parameter yang dipilih.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Dark CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="rounded-3xl bg-gradient-to-br from-sagi-brown-900 to-sagi-brown-950 text-white p-8 sm:p-10 text-center space-y-4 shadow-sagi-elevated">
          <p className="text-[11px] font-bold uppercase tracking-wider text-sagi-gold-400">
            Langkah Mudah &amp; Cepat
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Siap Melakukan Penempatan {product.name}?
          </h2>
          <p className="text-xs sm:text-sm text-sagi-brown-300 max-w-2xl mx-auto leading-relaxed">
            Kirim pilihan nominal ({formatRupiah(calculationResult.principal)}), tenor (
            {calculationResult.tenor.label}), dan opsi jatuh tempo ({selectedMaturity.label}) melalui
            formulir pengajuan online kami.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href={externalFormUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-sagi-gold-500 hover:bg-sagi-gold-400 text-sagi-brown-950 font-bold text-sm px-6 py-3 transition-colors cursor-pointer"
            >
              Isi Formulir Pengajuan Deposito
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/simpanan"
              className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 font-semibold text-sm px-5 py-3 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Katalog Simpanan
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function SavingsDetailPage() {
  const { slug } = useParams();
  const product = getSavingsProductBySlug(slug);
  const [modalSlug, setModalSlug] = useState(null);

  if (!product) {
    return (
      <PagePlaceholder
        badge="Produk Tidak Ditemukan"
        title="Produk Simpanan Tidak Tersedia"
        description={`Slug produk "${slug}" tidak dikenali dalam katalog simpanan BANK SAGI.`}
        routePath={`/simpanan/${slug ?? ''}`}
        links={[{ label: 'Kembali ke Katalog Simpanan', to: '/simpanan' }]}
      />
    );
  }

  if (product.slug === 'sagi-depo') {
    return <SagiDepoDetailView product={product} />;
  }

  return (
    <>
      <SavingsDetailTemplate
        product={product}
        onOpenApplication={(targetSlug) => setModalSlug(targetSlug)}
      />
      <SavingsApplicationModal
        isOpen={Boolean(modalSlug)}
        onClose={() => setModalSlug(null)}
        initialSlug={modalSlug || product.slug}
      />
    </>
  );
}
