import { AlertCircle, Calculator } from 'lucide-react';
import { formatNumberID, formatRupiah } from '../../utils/formatters';
import AnimatedNumber from '../ui/AnimatedNumber';

export default function CreditCalculator({
  product,
  principalInput,
  onPrincipalChange,
  tenorMonths,
  onTenorChange,
  result,
}) {
  const numericPrincipal = Number(principalInput) || 0;
  const sliderValue = Math.min(
    product.maxPlafon,
    Math.max(product.minPlafon, numericPrincipal || product.minPlafon)
  );
  const sliderProgress =
    product.maxPlafon > product.minPlafon
      ? ((sliderValue - product.minPlafon) / (product.maxPlafon - product.minPlafon)) * 100
      : 0;

  function handleNumericInputChange(e) {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 12);
    onPrincipalChange(digitsOnly === '' ? 0 : Number(digitsOnly));
  }

  return (
    <div className="rounded-3xl bg-white border border-sagi-border p-6 sm:p-7 shadow-sagi-card space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sagi-gold-100 text-sagi-gold-600">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-extrabold text-sagi-brown-900">
              Kalkulator Angsuran Kredit
            </h3>
            <p className="text-xs text-sagi-brown-600 mt-0.5">
              Skema bunga flat transparan sesuai ketentuan {product.name}
            </p>
          </div>
        </div>

        <span className="rounded-full bg-sagi-gold-100 px-3 py-1 text-[11px] font-bold text-sagi-gold-600">
          Bunga {product.rateLabel}
        </span>
      </div>

      {/* Nominal Plafon */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="credit-principal-input"
            className="text-xs font-bold uppercase tracking-wider text-sagi-brown-700"
          >
            Nominal Plafon Pinjaman
          </label>
          <span className="text-sm font-extrabold text-sagi-brown-900 tabular-nums">
            {formatRupiah(numericPrincipal)}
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
          <span className="text-base font-extrabold text-sagi-gold-600">Rp</span>
          <input
            id="credit-principal-input"
            type="text"
            inputMode="numeric"
            value={numericPrincipal === 0 ? '' : formatNumberID(numericPrincipal)}
            onChange={handleNumericInputChange}
            className="w-full bg-transparent text-xl font-extrabold text-sagi-brown-900 tabular-nums focus:outline-none"
          />
        </div>

        {!result.isValid && (
          <div className="flex items-center gap-2 text-xs font-semibold text-sagi-danger">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{result.error}</span>
          </div>
        )}

        <div>
          <input
            type="range"
            aria-label={`Slider plafon ${product.name}`}
            min={product.minPlafon}
            max={product.maxPlafon}
            step={product.stepPlafon}
            value={sliderValue}
            onChange={(e) => onPrincipalChange(Number(e.target.value))}
            style={{ '--slider-progress': `${sliderProgress}%` }}
            className="sagi-slider w-full cursor-pointer"
          />
          <div className="mt-1 flex justify-between text-[11px] text-sagi-brown-500 tabular-nums">
            <span>Min: {formatRupiah(product.minPlafon)}</span>
            <span>Maks: {formatRupiah(product.maxPlafon)}</span>
          </div>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap gap-2">
          {product.presets.map((preset) => {
            const active = numericPrincipal === preset.value;
            return (
              <button
                key={preset.value}
                type="button"
                onClick={() => onPrincipalChange(preset.value)}
                className={[
                  'sagi-btn-press rounded-xl px-3 py-1.5 text-xs font-bold cursor-pointer tabular-nums',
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
        <p className="text-xs font-bold uppercase tracking-wider text-sagi-brown-700">
          Pilihan Jangka Waktu (Tenor)
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
          {product.tenors.map((t) => {
            const active = Number(tenorMonths) === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => onTenorChange(t)}
                className={[
                  'sagi-btn-press rounded-xl py-2.5 px-3 text-xs sm:text-sm font-bold cursor-pointer border tabular-nums',
                  active
                    ? 'bg-sagi-brown-900 text-white border-sagi-brown-900 shadow-sagi-card'
                    : 'bg-sagi-cream-soft text-sagi-brown-900 border-sagi-border hover:border-sagi-brown-900/40',
                ].join(' ')}
              >
                {t} Bulan
              </button>
            );
          })}
        </div>
      </div>

      {/* Dark Result Box */}
      <div className="rounded-2xl bg-sagi-brown-900 text-white p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-sagi-brown-300">
            Estimasi Angsuran per Bulan
          </span>
          <span className="rounded-full bg-sagi-gold-500/20 border border-sagi-gold-400/30 px-2.5 py-0.5 text-[10px] font-bold text-sagi-gold-400">
            Bunga Flat {product.rateLabel}
          </span>
        </div>

        <div className="flex items-baseline gap-1.5">
          <p className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums tracking-tight">
            {result.isValid ? (
              <AnimatedNumber value={result.monthlyInstallment} formatter={formatRupiah} />
            ) : (
              '—'
            )}
          </p>
          <span className="text-xs text-sagi-brown-300">/ bulan</span>
        </div>

        {/* Live Principal vs Interest Ratio Bar */}
        {result.isValid && result.totalPayment > 0 && (
          <div className="space-y-1.5">
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10 flex">
              <div
                style={{ width: `${(result.principal / result.totalPayment) * 100}%` }}
                className="h-full bg-sagi-sand transition-all duration-500 ease-out"
              />
              <div
                style={{ width: `${(result.totalInterest / result.totalPayment) * 100}%` }}
                className="h-full bg-sagi-gold-400 transition-all duration-500 ease-out"
              />
            </div>
          </div>
        )}

        <dl className="grid grid-cols-3 gap-3 border-t border-white/15 pt-4 text-xs">
          <div>
            <dt className="text-sagi-brown-300 text-[11px]">Pokok Bulanan</dt>
            <dd className="mt-0.5 font-bold text-white tabular-nums">
              {result.isValid ? (
                <AnimatedNumber value={result.monthlyPrincipal} formatter={formatRupiah} />
              ) : (
                '—'
              )}
            </dd>
          </div>
          <div>
            <dt className="text-sagi-brown-300 text-[11px]">Total Bunga</dt>
            <dd className="mt-0.5 font-bold text-sagi-gold-400 tabular-nums">
              {result.isValid ? (
                <AnimatedNumber value={result.totalInterest} formatter={formatRupiah} />
              ) : (
                '—'
              )}
            </dd>
          </div>
          <div>
            <dt className="text-sagi-brown-300 text-[11px]">Total Pembayaran</dt>
            <dd className="mt-0.5 font-bold text-white tabular-nums">
              {result.isValid ? (
                <AnimatedNumber value={result.totalPayment} formatter={formatRupiah} />
              ) : (
                '—'
              )}
            </dd>
          </div>
        </dl>

        <p className="text-[11px] text-sagi-brown-300 leading-relaxed border-t border-white/10 pt-3">
          Perhitungan menggunakan rumus bunga flat (
          <code>Total bunga = Pokok × Bunga bulanan × Tenor</code>). Angka di atas merupakan{' '}
          <strong>estimasi perhitungan</strong> berdasarkan parameter yang Anda pilih.
        </p>
      </div>
    </div>
  );
}
