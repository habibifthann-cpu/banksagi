import { AlertCircle, Calculator, ShieldCheck } from 'lucide-react';
import {
  DEPOSIT_MATURITY_OPTIONS,
  DEPOSIT_MAX_AMOUNT,
  DEPOSIT_MIN_AMOUNT,
  DEPOSIT_STEP_AMOUNT,
  DEPOSIT_TENORS,
} from '../../utils/financeCalculators';
import { formatNumberID, formatRupiah } from '../../utils/formatters';
import AnimatedNumber from '../ui/AnimatedNumber';

const PRESET_AMOUNTS = [
  { label: 'Rp 5 Jt', value: 5_000_000 },
  { label: 'Rp 20 Jt', value: 20_000_000 },
  { label: 'Rp 100 Jt', value: 100_000_000 },
  { label: 'Rp 250 Jt', value: 250_000_000 },
  { label: 'Rp 500 Jt', value: 500_000_000 },
  { label: 'Rp 1 M', value: 1_000_000_000 },
];

export default function DepositCalculator({
  principalInput,
  onPrincipalChange,
  tenorMonths,
  onTenorChange,
  maturityOption,
  onMaturityOptionChange,
  result,
}) {
  const numericPrincipal = Number(principalInput) || 0;
  const sliderValue = Math.min(
    DEPOSIT_MAX_AMOUNT,
    Math.max(DEPOSIT_MIN_AMOUNT, numericPrincipal || DEPOSIT_MIN_AMOUNT)
  );
  const sliderProgress =
    ((sliderValue - DEPOSIT_MIN_AMOUNT) / (DEPOSIT_MAX_AMOUNT - DEPOSIT_MIN_AMOUNT)) * 100;
  const selectedMaturity =
    DEPOSIT_MATURITY_OPTIONS.find((opt) => opt.id === maturityOption) ?? DEPOSIT_MATURITY_OPTIONS[1];

  function handleNumericInputChange(e) {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 12);
    onPrincipalChange(digitsOnly === '' ? 0 : Number(digitsOnly));
  }

  return (
    <div id="kalkulator-depo" className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
      {/* Left Interactive Calculator Card */}
      <div className="lg:col-span-7 rounded-3xl bg-white border border-sagi-border p-6 sm:p-8 shadow-sagi-card space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sagi-gold-100 text-sagi-gold-600">
              <Calculator className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-sagi-brown-900">
                Kalkulator Imbal Hasil SAGI Depo
              </h2>
              <p className="text-xs sm:text-sm text-sagi-brown-600 mt-0.5">
                Hitung estimasi perolehan imbal hasil berdasarkan tenor &amp; opsi jatuh tempo
              </p>
            </div>
          </div>

          <span className="rounded-full bg-sagi-gold-100 px-3 py-1 text-[11px] font-bold text-sagi-gold-600">
            Tanpa Biaya Administrasi (Rp0)
          </span>
        </div>

        {/* Nominal Penempatan */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="depo-principal-input"
              className="text-xs font-bold text-sagi-brown-800"
            >
              Nominal Penempatan Dana
            </label>
            <span className="text-[11px] text-sagi-brown-500">
              Min. Rp 1 Jt • Kelipatan Rp 500rb • Maks. Rp 1 M
            </span>
          </div>

          <div
            className={[
              'flex items-center gap-2 rounded-2xl border px-4 py-3 transition-colors',
              result.isValid
                ? 'border-sagi-border bg-sagi-cream-soft focus-within:border-sagi-brown-900'
                : 'border-sagi-danger bg-sagi-danger-bg/40',
            ].join(' ')}
          >
            <span className="text-base sm:text-lg font-extrabold text-sagi-gold-600">Rp</span>
            <input
              id="depo-principal-input"
              type="text"
              inputMode="numeric"
              value={numericPrincipal === 0 ? '' : formatNumberID(numericPrincipal)}
              onChange={handleNumericInputChange}
              placeholder="20.000.000"
              className="w-full bg-transparent text-xl sm:text-2xl font-extrabold text-sagi-brown-900 tabular-nums focus:outline-none"
            />
          </div>

          {!result.isValid && (
            <div className="flex items-center gap-2 text-xs font-semibold text-sagi-danger">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{result.error}</span>
            </div>
          )}

          {/* Range Slider */}
          <div>
            <input
              type="range"
              aria-label="Slider nominal penempatan SAGI Depo"
              min={DEPOSIT_MIN_AMOUNT}
              max={DEPOSIT_MAX_AMOUNT}
              step={DEPOSIT_STEP_AMOUNT}
              value={sliderValue}
              onChange={(e) => onPrincipalChange(Number(e.target.value))}
              style={{ '--slider-progress': `${sliderProgress}%` }}
              className="sagi-slider w-full cursor-pointer"
            />
            <div className="mt-1 flex justify-between text-[11px] text-sagi-brown-500 tabular-nums">
              <span>Rp 1 Juta</span>
              <span>Rp 500 Juta</span>
              <span>Rp 1 Miliar</span>
            </div>
          </div>

          {/* Preset Buttons */}
          <div className="flex flex-wrap gap-2">
            {PRESET_AMOUNTS.map((preset) => {
              const active = numericPrincipal === preset.value;
              return (
                <button
                  key={preset.value}
                  type="button"
                  onClick={() => onPrincipalChange(preset.value)}
                  className={[
                    'sagi-btn-press rounded-xl px-3.5 py-1.5 text-xs font-bold cursor-pointer tabular-nums',
                    active
                      ? 'bg-sagi-brown-900 text-white shadow-sm'
                      : 'bg-sagi-sand/70 text-sagi-brown-800 border border-sagi-border hover:bg-sagi-sand',
                  ].join(' ')}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pilihan Tenor */}
        <div className="space-y-2.5">
          <p className="text-xs font-bold text-sagi-brown-800">
            Pilihan Tenor Penempatan (Suku Bunga Otomatis)
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {DEPOSIT_TENORS.map((tenor) => {
              const active = Number(tenorMonths) === tenor.months;
              return (
                <button
                  key={tenor.months}
                  type="button"
                  onClick={() => onTenorChange(tenor.months)}
                  className={[
                    'sagi-btn-press relative rounded-2xl p-3.5 text-left cursor-pointer border',
                    active
                      ? 'bg-sagi-brown-900 text-white border-sagi-brown-900 shadow-sagi-card'
                      : 'bg-sagi-cream-soft text-sagi-brown-900 border-sagi-border hover:border-sagi-brown-900/40',
                  ].join(' ')}
                >
                  {tenor.recommended && (
                    <span className="inline-block rounded-md bg-sagi-gold-500 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-sagi-brown-950 mb-1">
                      Top Rate
                    </span>
                  )}
                  <p className="text-xs font-semibold opacity-80">{tenor.label}</p>
                  <p className="mt-1 text-lg font-extrabold tabular-nums">{tenor.rateText}</p>
                  <p className="text-[10px] opacity-75">p.a.</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Pilihan Jenis Deposito (Jatuh Tempo) */}
        <div className="space-y-2.5">
          <p className="text-xs font-bold text-sagi-brown-800">Pilihan Instruksi Jatuh Tempo</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {DEPOSIT_MATURITY_OPTIONS.map((opt) => {
              const active = maturityOption === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onMaturityOptionChange(opt.id)}
                  className={[
                    'sagi-btn-press rounded-2xl p-3.5 text-left cursor-pointer border',
                    active
                      ? 'bg-sagi-brown-900 text-white border-sagi-brown-900 shadow-sagi-card'
                      : 'bg-sagi-cream-soft text-sagi-brown-900 border-sagi-border hover:border-sagi-brown-900/40',
                  ].join(' ')}
                >
                  <p className="text-xs sm:text-sm font-bold">{opt.label}</p>
                  <p
                    className={[
                      'mt-1 text-[11px] leading-snug',
                      active ? 'text-sagi-gold-400' : 'text-sagi-brown-600',
                    ].join(' ')}
                  >
                    {opt.shortDesc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dark Result Box */}
        <div className="rounded-2xl bg-sagi-brown-900 text-white p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="font-semibold text-sagi-gold-400">
              Bunga: {result.tenor.rateText} p.a. • Tenor: {result.tenor.label} • Skema:{' '}
              {selectedMaturity.label}
            </span>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold text-sagi-sand">
              {maturityOption === 'aro-plus' ? 'Bunga Majemuk Bulanan' : 'Bunga Sederhana'}
            </span>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-sagi-brown-300">
              {maturityOption === 'aro-pokok'
                ? 'Estimasi Pokok + Akumulasi Bunga Bersih (1 Periode)'
                : 'Estimasi Total Dana Saat Jatuh Tempo (Pokok + Bunga Bersih)'}
            </p>
            <p className="mt-1 text-3xl sm:text-4xl font-extrabold text-white tabular-nums tracking-tight">
              {result.isValid ? (
                <AnimatedNumber value={result.totalAtMaturity} formatter={formatRupiah} />
              ) : (
                '—'
              )}
            </p>
          </div>

          {/* Live Principal vs Net Interest Ratio Bar */}
          {result.isValid && result.totalAtMaturity > 0 && (
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10 flex">
              <div
                style={{ width: `${(result.principal / result.totalAtMaturity) * 100}%` }}
                className="h-full bg-sagi-sand transition-all duration-500 ease-out"
              />
              <div
                style={{ width: `${(result.netInterest / result.totalAtMaturity) * 100}%` }}
                className="h-full bg-sagi-gold-400 transition-all duration-500 ease-out"
              />
            </div>
          )}

          <dl className="space-y-2 border-t border-white/15 pt-4 text-xs sm:text-sm">
            <div className="flex items-center justify-between gap-3">
              <dt className="text-sagi-brown-300">Nominal Penempatan Awal:</dt>
              <dd className="font-bold text-white tabular-nums">
                <AnimatedNumber value={result.principal} formatter={formatRupiah} />
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-sagi-brown-300">Tenor &amp; Suku Bunga:</dt>
              <dd className="font-bold text-sagi-sand tabular-nums">
                {result.tenor.label} ({result.tenor.rateText} p.a.)
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-sagi-brown-300">Estimasi Bunga Kotor (Gross):</dt>
              <dd className="font-bold text-sagi-gold-400 tabular-nums">
                + <AnimatedNumber value={result.grossInterest} formatter={formatRupiah} />
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3">
              <dt className="text-sagi-brown-300">
                Estimasi Pajak Bunga 20% {result.isTaxable ? '(Pokok > Rp7,5 Jt)' : '(Bebas Pajak ≤ Rp7,5 Jt)'}:
              </dt>
              <dd className="font-bold text-[#F69C8E] tabular-nums">
                {result.taxAmount > 0 ? (
                  <>
                    - <AnimatedNumber value={result.taxAmount} formatter={formatRupiah} />
                  </>
                ) : (
                  'Rp 0'
                )}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/10">
              <dt className="font-bold text-white">Estimasi Bunga Bersih Diterima (Net):</dt>
              <dd className="font-extrabold text-sagi-gold-400 tabular-nums">
                + <AnimatedNumber value={result.netInterest} formatter={formatRupiah} />
              </dd>
            </div>
          </dl>

          <p className="text-[11px] text-sagi-brown-300 leading-relaxed border-t border-white/10 pt-3">
            * Catatan Perhitungan: Untuk skema <strong>Non-ARO</strong> dan <strong>ARO Pokok</strong>,
            perhitungan memakai bunga sederhana (<code>Pokok × Suku Bunga × Tenor/12</code>). Untuk{' '}
            <strong>ARO Plus</strong>, perhitungan menggunakan reinvestasi pokok dan bunga bersih
            secara bulanan selama tenor dipilih.
          </p>
        </div>
      </div>

      {/* Right Column: Tiered Rate Table & Maturity Guide */}
      <div className="lg:col-span-5 space-y-6">
        {/* Tabel Suku Bunga Bertingkat */}
        <div className="rounded-3xl bg-white border border-sagi-border p-6 shadow-sagi-card">
          <h3 className="text-lg font-extrabold text-sagi-brown-900">
            Tabel Suku Bunga Bertingkat (p.a.)
          </h3>
          <p className="text-xs text-sagi-brown-600 mt-0.5">
            Indikasi suku bunga penempatan deposito resmi BANK SAGI
          </p>

          <div className="mt-4 space-y-2.5">
            {DEPOSIT_TENORS.map((t) => {
              const selected = Number(tenorMonths) === t.months;
              return (
                <button
                  key={t.months}
                  type="button"
                  onClick={() => onTenorChange(t.months)}
                  className={[
                    'w-full flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left transition-colors cursor-pointer border',
                    selected
                      ? 'bg-sagi-gold-100/70 border-sagi-gold-500'
                      : 'bg-sagi-cream-soft border-sagi-border hover:border-sagi-brown-900/30',
                  ].join(' ')}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-sagi-brown-900">
                        Tenor {t.label}
                      </span>
                      {t.recommended && (
                        <span className="rounded-md bg-sagi-gold-500 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-sagi-brown-950">
                          Top Rate
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-sagi-brown-600">{t.note}</p>
                  </div>
                  <span className="text-lg font-extrabold text-sagi-gold-600 tabular-nums">
                    {t.rateText}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex items-start gap-2 rounded-xl bg-sagi-cream-soft border border-sagi-border p-3 text-[11px] text-sagi-brown-700">
            <ShieldCheck className="h-4 w-4 shrink-0 text-sagi-gold-600 mt-0.5" />
            <span>
              Tanpa biaya administrasi bulanan (Rp0) dengan pencairan bunga transparan sesuai opsi
              jatuh tempo yang Anda pilih.
            </span>
          </div>
        </div>

        {/* Panduan Opsi Jatuh Tempo */}
        <div className="rounded-3xl bg-white border border-sagi-border p-6 shadow-sagi-card">
          <h3 className="text-lg font-extrabold text-sagi-brown-900">Panduan Opsi Jatuh Tempo</h3>
          <p className="text-xs text-sagi-brown-600 mt-0.5">
            Tiga mekanisme penanganan penempatan dana Anda
          </p>

          <div className="mt-4 space-y-3">
            {DEPOSIT_MATURITY_OPTIONS.map((opt, idx) => {
              const active = maturityOption === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onMaturityOptionChange(opt.id)}
                  className={[
                    'sagi-btn-press w-full text-left rounded-2xl p-4 border transition-all cursor-pointer',
                    active
                      ? 'bg-sagi-gold-100/50 border-sagi-gold-500 shadow-sm'
                      : 'bg-sagi-cream-soft border-sagi-border hover:border-sagi-brown-900/35',
                  ].join(' ')}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sagi-gold-500 text-[11px] font-extrabold text-sagi-brown-950">
                      {idx + 1}
                    </span>
                    <h4 className="text-xs sm:text-sm font-bold text-sagi-brown-900">
                      {opt.fullTitle}
                    </h4>
                  </div>
                  <p className="mt-1.5 pl-8 text-xs text-sagi-brown-600 leading-relaxed">
                    {opt.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
