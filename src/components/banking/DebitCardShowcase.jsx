import { useState } from 'react';
import { Eye, EyeOff, TrendingUp, Wifi } from 'lucide-react';
import logoSagi from '../../assets/bank-sagi-logo.png';
import { formatRupiah } from '../../utils/formatters';
import AnimatedNumber from '../ui/AnimatedNumber';
import TiltCard from '../ui/TiltCard';
import { useToast } from '../ui/ToastProvider';

export default function DebitCardShowcase() {
  const [hideBalance, setHideBalance] = useState(false);
  const { showToast } = useToast();
  return (
    <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
      {/* Warm architectural studio container matching Homepage.png right hero area */}
      <div className="relative overflow-hidden rounded-3xl border border-sagi-border bg-gradient-to-br from-[#EFE3D1] via-[#E8D5BC] to-[#D6B892] p-6 sm:p-8 shadow-sagi-elevated min-h-[360px] sm:min-h-[410px] flex flex-col justify-between">
        {/* Soft decorative warmth arcs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-sagi-gold-400/25 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-sagi-brown-900/15 blur-2xl"
        />

        {/* Subtle watermark emblem */}
        <img
          src={logoSagi}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-6 top-6 h-24 w-24 object-contain opacity-15 select-none"
        />

        {/* Floating Debit Card */}
        <TiltCard
          maxTilt={9}
          baseRotateDeg={-2}
          className="relative z-10 ml-auto w-full max-w-[360px] rounded-2xl cursor-pointer"
        >
          <div
            onClick={() =>
              showToast('Kartu Debit GPN SAGI Simpan Usaha (•••• 8829) aktif & siap bertransaksi.', 'info')
            }
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                showToast('Kartu Debit GPN SAGI Simpan Usaha (•••• 8829) aktif & siap bertransaksi.', 'info');
              }
            }}
            aria-label="Pratinjau Kartu Debit BANK SAGI"
            className="rounded-2xl bg-gradient-to-br from-[#3C2211] via-[#261409] to-[#170B04] text-white p-5 sm:p-6 pb-7 sm:pb-8 shadow-2xl border border-sagi-gold-400/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-sagi-gold-400"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <img src={logoSagi} alt="Logo BANK SAGI" className="h-7 w-7 object-contain" />
                <div>
                  <p className="text-xs font-extrabold tracking-wider text-white">BANK SAGI</p>
                  <p className="text-[10px] font-medium tracking-wider text-sagi-gold-400 uppercase">
                    SAGI Simpan Usaha
                  </p>
                </div>
              </div>
              <Wifi className="h-5 w-5 rotate-90 text-sagi-gold-400/80" />
            </div>

            {/* EMV Chip */}
            <div className="mt-5 flex items-center justify-between">
              <div className="h-7 w-10 rounded-md bg-gradient-to-br from-[#F2C97D] to-[#B67A22] border border-white/20" />
              <span className="text-[10px] font-semibold uppercase tracking-widest text-sagi-brown-300">
                Kartu Debit
              </span>
            </div>

            {/* Masked Card Number */}
            <p className="mt-5 font-mono text-sm sm:text-base tracking-[0.22em] text-sagi-sand tabular-nums">
              •••• •••• •••• 8829
            </p>

            <div className="mt-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-[9px] uppercase tracking-wider text-sagi-brown-300">
                  Nama Nasabah
                </p>
                <p className="text-xs font-bold tracking-wide text-white uppercase">
                  Rian Dwi Efendi
                </p>
              </div>
              <div className="rounded-md bg-white/10 px-2.5 py-1 text-[10px] font-bold tracking-wider text-sagi-gold-400 border border-white/15">
                GPN DEBIT
              </div>
            </div>
          </div>
        </TiltCard>

        {/* Floating Saldo Rekening Summary Card */}
        <div className="animate-sagi-float relative z-20 mt-4 sm:-mt-3 mr-auto w-full max-w-[350px] rounded-2xl bg-white/95 backdrop-blur-md border border-sagi-border p-4 sm:p-5 shadow-sagi-elevated hover:border-sagi-gold-500/40 transition-colors">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sagi-brown-600">
                Saldo Rekening
              </span>
              <button
                type="button"
                onClick={() => setHideBalance((prev) => !prev)}
                aria-label={hideBalance ? 'Tampilkan saldo' : 'Sembunyikan saldo'}
                className="p-1 rounded-md text-sagi-brown-500 hover:text-sagi-brown-900 hover:bg-sagi-sand/70 transition-colors cursor-pointer"
              >
                {hideBalance ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              </button>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-sagi-success-bg px-2.5 py-0.5 text-[11px] font-bold text-sagi-success">
              <TrendingUp className="h-3 w-3" />
              +12,4%
            </span>
          </div>

          <p className="mt-1 text-2xl sm:text-[26px] font-extrabold text-sagi-brown-900 tabular-nums tracking-tight">
            {hideBalance ? (
              'Rp •••••••••'
            ) : (
              <AnimatedNumber value={148520000} formatter={formatRupiah} duration={700} />
            )}
          </p>

          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-sagi-cream-soft border border-sagi-border px-3 py-2 hover:border-sagi-gold-500/40 transition-colors">
              <p className="text-[11px] text-sagi-brown-600">Tabungan</p>
              <p className="text-xs sm:text-sm font-bold text-sagi-brown-900 tabular-nums">
                0,25% p.a.
              </p>
            </div>
            <div className="rounded-xl bg-sagi-cream-soft border border-sagi-border px-3 py-2 hover:border-sagi-gold-500/40 transition-colors">
              <p className="text-[11px] text-sagi-brown-600">Deposito s.d.</p>
              <p className="text-xs sm:text-sm font-bold text-sagi-brown-900 tabular-nums">
                3,75% p.a.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
