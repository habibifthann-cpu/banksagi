import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Download,
  FileSpreadsheet,
  Info,
  Sparkles,
  Wifi,
} from 'lucide-react';
import logoSagi from '../../assets/bank-sagi-logo.png';
import { EXTERNAL_APPLICATION_FORMS } from '../../data/externalLinks';
import Reveal from '../ui/Reveal';
import TiltCard from '../ui/TiltCard';
import { useToast } from '../ui/ToastProvider';
import SavingsProductSubNav from './SavingsProductSubNav';

function downloadProductSummary(product) {
  const lines = [
    `RINGKASAN KETENTUAN PRODUK — ${product.name.toUpperCase()} (${product.code})`,
    `PT Bank Sahabat Sinergi Digital (BANK SAGI)`,
    '====================================================================',
    '',
    `Deskripsi: ${product.shortDesc}`,
    '',
    'SPESIFIKASI & KETENTUAN:',
    ...product.tariffRows.map((row) => `- ${row.label}: ${row.value}`),
    '',
    'KEUNGGULAN UTAMA:',
    ...product.advantages.map((adv) => `- ${adv.title} (${adv.desc})`),
    '',
    'PERSYARATAN PEMBUKAAN REKENING:',
    ...product.requirements.map((req, idx) => `${idx + 1}. ${req.title}: ${req.desc}`),
  ];

  if (product.slug === 'sagi-giro') {
    lines.push(
      '',
      'CONTOH LAPORAN TRANSAKSI GIRO TERSTRUKTUR:',
      'Tanggal | Jenis | Keterangan | Nominal',
      '2025-03-24 | Masuk | Pembayaran Invoice Mitra #INV-204 | +Rp 12.500.000',
      '2025-03-22 | Keluar | Settlement Pemasok Bahan Baku | -Rp 4.800.000',
      '2025-03-20 | Jasa Giro | Kredit Jasa Giro Rekening Usaha (0,25% p.a.) | +Rp 25.000',
      '2025-03-20 | Biaya | Biaya Administrasi Bulanan Giro | Rp 0'
    );
  }

  lines.push(
    '',
    'Catatan: Informasi ini merupakan bagian dari proyek akademik BANK SAGI dan tidak merepresentasikan layanan perbankan yang beroperasi secara nyata.'
  );

  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${product.slug}-ringkasan-ketentuan.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function SavingsDetailTemplate({ product, onOpenApplication }) {
  const { cardVisual } = product;
  const externalFormUrl = EXTERNAL_APPLICATION_FORMS[product.slug];
  const { showToast } = useToast();

  return (
    <div className="bg-sagi-cream">
      <SavingsProductSubNav currentSlug={product.slug} currentName={product.name} />

      {/* 1. Hero Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10">
        <div className="rounded-3xl bg-white border border-sagi-border p-6 sm:p-10 shadow-sagi-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Product Info & Metrics */}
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

              {/* 4 Metric Boxes */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-1">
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
                    <p className="mt-0.5 text-[11px] text-sagi-brown-600 leading-tight">
                      {metric.note}
                    </p>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                {externalFormUrl ? (
                  <a
                    href={externalFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white font-bold text-sm px-5 py-3 shadow-sagi-card transition-colors cursor-pointer"
                  >
                    Ajukan Pembukaan {product.name}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenApplication(product.slug)}
                    className="inline-flex items-center gap-2 rounded-xl bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white font-bold text-sm px-5 py-3 shadow-sagi-card transition-colors cursor-pointer"
                  >
                    Ajukan Pembukaan {product.name}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    downloadProductSummary(product);
                    showToast(`Ringkasan ${product.name} (.txt) berhasil diunduh.`);
                  }}
                  className="sagi-btn-press inline-flex items-center gap-2 rounded-xl bg-sagi-cream-soft hover:bg-sagi-sand text-sagi-brown-900 border border-sagi-border font-semibold text-sm px-5 py-3 cursor-pointer"
                >
                  <Download className="h-4 w-4 text-sagi-gold-600" />
                  {product.slug === 'sagi-giro'
                    ? 'Unduh Contoh Laporan Giro (.txt)'
                    : 'Unduh Ringkasan Ketentuan (.txt)'}
                </button>
              </div>

              <p className="text-[11px] text-sagi-brown-500 flex items-center gap-1.5">
                <Info className="h-3.5 w-3.5 text-sagi-gold-600 shrink-0" />
                Proses pengajuan cepat, transparan, dan tanpa biaya tersembunyi.
              </p>
            </div>

            {/* Right Visual Card */}
            <div className="lg:col-span-5">
              {cardVisual.variant === 'giro' ? (
                <TiltCard maxTilt={6} className="rounded-3xl">
                <div className="rounded-3xl bg-gradient-to-br from-[#3B2111] via-[#261409] to-[#170B04] text-white p-6 sm:p-7 shadow-sagi-elevated border border-sagi-gold-400/20 space-y-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-sagi-gold-400">
                        {cardVisual.badge}
                      </p>
                      <h2 className="mt-1 text-lg sm:text-xl font-extrabold leading-snug">
                        {cardVisual.headline}
                      </h2>
                    </div>
                    <img src={logoSagi} alt="" className="h-7 w-7 object-contain shrink-0" />
                  </div>

                  <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-3">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-sagi-brown-300">
                      {cardVisual.accountLabel}
                    </p>
                    <p className="font-mono text-lg sm:text-xl font-bold tracking-widest text-white tabular-nums">
                      {cardVisual.accountNumber}
                    </p>
                    <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10 text-[11px]">
                      <div>
                        <p className="text-sagi-brown-300 uppercase">Atas Nama</p>
                        <p className="font-bold text-white">{cardVisual.holderName}</p>
                      </div>
                      <div>
                        <p className="text-sagi-brown-300 uppercase">Kantor Cabang</p>
                        <p className="font-bold text-sagi-gold-400">{cardVisual.office}</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5 flex items-center gap-3 text-xs text-sagi-sand">
                    <FileSpreadsheet className="h-5 w-5 text-sagi-gold-400 shrink-0" />
                    <span>
                      Laporan mutasi terstruktur tersedia untuk diunduh dan didampingi konsultasi
                      cabang Palembang.
                    </span>
                  </div>
                </div>
                </TiltCard>
              ) : (
                <div className="relative rounded-3xl bg-sagi-cream-soft border border-sagi-border p-6 sm:p-8 flex flex-col items-center justify-center">
                  <span className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white border border-sagi-border px-3.5 py-1 text-[11px] font-bold text-sagi-brown-800 shadow-sm">
                    <Sparkles className="h-3.5 w-3.5 text-sagi-gold-600" />
                    {cardVisual.badge}
                  </span>

                  <TiltCard maxTilt={8} className="w-full max-w-[350px] rounded-2xl">
                  <div className="w-full rounded-2xl bg-gradient-to-br from-[#3B2111] via-[#261409] to-[#170B04] text-white p-5 sm:p-6 shadow-2xl border border-sagi-gold-400/25">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2.5">
                        <img src={logoSagi} alt="" className="h-7 w-7 object-contain" />
                        <div>
                          <p className="text-xs font-extrabold tracking-wider">BANK SAGI</p>
                          <p className="text-[10px] text-sagi-gold-400 font-semibold">
                            {cardVisual.cardTitle}
                          </p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-sagi-brown-300">
                        {cardVisual.tierLabel}
                      </span>
                    </div>

                    <div className="mt-5 flex items-center justify-between">
                      <div className="h-7 w-10 rounded-md bg-gradient-to-br from-[#F2C97D] to-[#B67A22]" />
                      <Wifi className="h-5 w-5 rotate-90 text-sagi-gold-400/80" />
                    </div>

                    <p className="mt-5 font-mono text-sm sm:text-base tracking-[0.22em] text-sagi-sand tabular-nums">
                      •••• •••• •••• {cardVisual.lastDigits}
                    </p>

                    <div className="mt-4 flex items-end justify-between gap-2">
                      <div>
                        <p className="text-[9px] uppercase tracking-wider text-sagi-brown-300">
                          Pemegang Kartu
                        </p>
                        <p className="text-xs font-bold tracking-wide uppercase">
                          {cardVisual.holderName}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[9px] text-sagi-brown-300">EXP {cardVisual.exp}</p>
                        <span className="mt-0.5 inline-block rounded bg-white/10 px-2 py-0.5 text-[10px] font-bold text-sagi-gold-400">
                          {cardVisual.tag}
                        </span>
                      </div>
                    </div>
                  </div>
                  </TiltCard>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Informasi Lengkap & Ketentuan Layanan */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-wider text-sagi-gold-600 mb-2">
            Transparansi Finansial
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-sagi-brown-900 tracking-tight">
            Informasi Lengkap &amp; Ketentuan {product.name}
          </h2>
          <p className="mt-2 text-sm text-sagi-brown-600">
            Transparansi menyeluruh mengenai manfaat, persyaratan pembukaan rekening, dan
            spesifikasi produk.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left: Keunggulan & Persyaratan */}
          <Reveal className="lg:col-span-6 space-y-6">
            <article className="rounded-3xl bg-white border border-sagi-border p-6 sm:p-7 shadow-sagi-card">
              <h3 className="text-lg font-extrabold text-sagi-brown-900">
                {product.advantagesTitle}
              </h3>
              <p className="text-xs text-sagi-brown-600 mt-0.5">{product.advantagesSubtitle}</p>

              <ul className="mt-5 space-y-3.5">
                {product.advantages.map((adv) => (
                  <li key={adv.title} className="flex items-start gap-3 text-xs sm:text-sm">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-sagi-gold-600 mt-0.5" />
                    <p className="text-sagi-brown-700 leading-relaxed">
                      <strong className="text-sagi-brown-900">{adv.title}</strong> {adv.desc}
                    </p>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-3xl bg-white border border-sagi-border p-6 sm:p-7 shadow-sagi-card">
              <div className="flex items-center gap-2.5">
                <ClipboardList className="h-5 w-5 text-sagi-gold-600" />
                <div>
                  <h3 className="text-lg font-extrabold text-sagi-brown-900">
                    {product.requirementsTitle}
                  </h3>
                  <p className="text-xs text-sagi-brown-600">{product.requirementsSubtitle}</p>
                </div>
              </div>

              <ol className="mt-5 space-y-3.5">
                {product.requirements.map((req, idx) => (
                  <li key={req.title} className="flex items-start gap-3">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sagi-gold-100 text-xs font-extrabold text-sagi-brown-900 mt-0.5">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-sagi-brown-900">
                        {req.title}
                      </p>
                      <p className="text-xs text-sagi-brown-600 leading-relaxed">{req.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </article>
          </Reveal>

          {/* Right: Spesifikasi & Ketentuan Tarif */}
          <Reveal delay={100} className="lg:col-span-6 rounded-3xl bg-white border border-sagi-border overflow-hidden shadow-sagi-card">
            <div className="bg-sagi-brown-900 text-white px-6 py-5 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base sm:text-lg font-extrabold">{product.tariffTitle}</h3>
                <p className="text-xs text-sagi-brown-300 mt-0.5">{product.tariffSubtitle}</p>
              </div>
              <span className="rounded-lg bg-sagi-gold-500 px-2.5 py-1 text-[10px] font-extrabold text-sagi-brown-950">
                {product.code}
              </span>
            </div>

            <dl className="divide-y divide-sagi-border px-6">
              {product.tariffRows.map((row) => (
                <div
                  key={row.label}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 text-xs sm:text-sm"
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

            <div className="mx-6 my-5 rounded-2xl bg-sagi-cream-soft border border-sagi-border p-4 text-xs text-sagi-brown-600 leading-relaxed">
              <strong className="text-sagi-brown-900">Catatan Ketentuan:</strong> Seluruh nominal,
              suku bunga, dan ketentuan tarif di atas berlaku transparan sesuai ketentuan produk{' '}
              {product.name} BANK SAGI.
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Rekomendasi / CTA Footer Card */}
      {product.nextRecommendation && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-16">
          <div className="rounded-3xl bg-gradient-to-r from-sagi-sand to-sagi-cream-soft border border-sagi-border p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-sagi-gold-600">
                Rekomendasi Produk Selanjutnya
              </p>
              <h3 className="text-xl sm:text-2xl font-extrabold text-sagi-brown-900">
                {product.nextRecommendation.title}
              </h3>
              <p className="text-xs sm:text-sm text-sagi-brown-600 leading-relaxed">
                {product.nextRecommendation.desc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                to="/simpanan"
                className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-sagi-sand text-sagi-brown-900 border border-sagi-border font-semibold text-xs sm:text-sm px-4 py-2.5 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Kembali ke Katalog Simpanan
              </Link>
              <Link
                to={`/simpanan/${product.nextRecommendation.targetSlug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-sagi-gold-500 hover:bg-sagi-gold-400 text-sagi-brown-950 font-bold text-xs sm:text-sm px-5 py-2.5 transition-colors"
              >
                {product.nextRecommendation.targetLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
