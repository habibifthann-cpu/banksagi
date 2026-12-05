import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, RotateCw, TrendingUp, Wifi } from 'lucide-react';
import logoSagi from '../../assets/bank-sagi-logo.png';
import { formatRupiah } from '../../utils/formatters';
import AnimatedNumber from '../ui/AnimatedNumber';
import TiltCard from '../ui/TiltCard';
import { useToast } from '../ui/ToastProvider';

export default function DebitCardShowcase() {
  const [hideBalance, setHideBalance] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showCvv, setShowCvv] = useState(false);
  const { showToast } = useToast();

  function handleFlipCard() {
    setIsFlipped((prev) => {
      const next = !prev;
      showToast(
        next
          ? 'Menampilkan sisi belakang Kartu Debit GPN BANK SAGI.'
          : 'Menampilkan sisi depan Kartu Debit GPN BANK SAGI.',
        'info'
      );
      return next;
    });
  }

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

        {/* Floating Interactive 3D Flippable Debit Card */}
        <TiltCard
          maxTilt={9}
          baseRotateDeg={-2}
          className="relative z-10 ml-auto w-full max-w-[360px] rounded-2xl sagi-perspective"
        >
          <div
            onClick={handleFlipCard}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleFlipCard();
              }
            }}
            aria-label="Klik untuk membalik Kartu Debit BANK SAGI"
            className={[
              'relative w-full cursor-pointer rounded-2xl sagi-preserve-3d focus:outline-none focus-visible:ring-2 focus-visible:ring-sagi-gold-400',
              isFlipped ? 'sagi-rotate-y-180' : '',
            ].join(' ')}
          >
            {/* Front Face */}
            <div className="sagi-backface-hidden sagi-shine-hover rounded-2xl bg-gradient-to-br from-[#3C2211] via-[#261409] to-[#170B04] text-white p-5 sm:p-6 pb-7 sm:pb-8 shadow-2xl border border-sagi-gold-400/25">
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
                <div className="flex items-center gap-2">
                  <Wifi className="h-5 w-5 rotate-90 text-sagi-gold-400/80" />
                  <RotateCw className="h-3.5 w-3.5 text-sagi-brown-300/70" />
                </div>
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

            {/* Back Face */}
            <div className="sagi-backface-hidden sagi-rotate-y-180 absolute inset-0 rounded-2xl bg-gradient-to-br from-[#2B170A] via-[#1C0E05] to-[#120802] text-white py-5 shadow-2xl border border-sagi-gold-400/30 flex flex-col justify-between">
              <div className="h-9 w-full bg-[#0C0602] border-y border-white/10" />

              <div className="px-5 sm:px-6 space-y-3">
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-8 rounded bg-sagi-sand/90 px-3 flex items-center justify-between text-sagi-brown-900">
                    <span className="font-mono text-[11px] italic text-sagi-brown-700">
                      Rian Dwi Efendi
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowCvv((prev) => !prev);
                      }}
                      className="font-mono text-xs font-extrabold tracking-widest px-1.5 py-0.5 rounded bg-sagi-brown-900/10 hover:bg-sagi-brown-900/20 cursor-pointer"
                      aria-label={showCvv ? 'Sembunyikan CVV' : 'Lihat CVV'}
                    >
                      {showCvv ? '418' : '•••'}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] text-sagi-brown-300">
                  <span>1500-SAGI (1500-5461)</span>
                  <span className="inline-flex items-center gap-1 text-sagi-gold-400 font-semibold">
                    <RotateCw className="h-3 w-3" />
                    GPN DEBIT
                  </span>
                </div>
              </div>

              <div className="px-5 sm:px-6 flex items-center justify-between border-t border-white/10 pt-2.5 text-[9px] text-sagi-brown-300">
                <span>PT BANK SAHABAT SINERGI DIGITAL</span>
                <img src={logoSagi} alt="" className="h-4 w-4 object-contain opacity-80" />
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
            <Link
              to="/simpanan/sagi-simpan"
              className="sagi-btn-press rounded-xl bg-sagi-cream-soft border border-sagi-border px-3 py-2 hover:border-sagi-gold-500 hover:bg-sagi-gold-100/40 transition-colors"
            >
              <p className="text-[11px] text-sagi-brown-600">Tabungan</p>
              <p className="text-xs sm:text-sm font-bold text-sagi-brown-900 tabular-nums">
                0,25% p.a.
              </p>
            </Link>
            <Link
              to="/simpanan/sagi-depo"
              className="sagi-btn-press rounded-xl bg-sagi-cream-soft border border-sagi-border px-3 py-2 hover:border-sagi-gold-500 hover:bg-sagi-gold-100/40 transition-colors"
            >
              <p className="text-[11px] text-sagi-brown-600">Deposito s.d.</p>
              <p className="text-xs sm:text-sm font-bold text-sagi-brown-900 tabular-nums">
                3,75% p.a.
              </p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
