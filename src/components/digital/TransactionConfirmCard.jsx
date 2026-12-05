import { ArrowLeft, CheckCircle2, Info, ShieldCheck, X } from 'lucide-react';
import { formatRupiah } from '../../utils/formatters';

export default function TransactionConfirmCard({
  title,
  rows = [],
  amount,
  adminFee = 0,
  notice = '',
  isSubmitting = false,
  onBack,
  onCancel,
  onConfirm,
}) {
  const total = (Number(amount) || 0) + (Number(adminFee) || 0);

  return (
    <div className="animate-sagi-scale-in rounded-2xl bg-sagi-cream-soft border border-sagi-border p-5 sm:p-6 space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <span className="inline-block rounded-full bg-sagi-gold-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sagi-gold-600">
            Konfirmasi Transaksi
          </span>
          <h3 className="mt-1 text-lg font-extrabold text-sagi-brown-900">{title}</h3>
        </div>
        <ShieldCheck className="h-6 w-6 text-sagi-gold-600 shrink-0" />
      </div>

      <dl className="divide-y divide-sagi-border rounded-2xl bg-white border border-sagi-border px-4 text-xs sm:text-sm">
        {rows.map((row) => (
          <div key={row.label} className="py-3 flex items-center justify-between gap-4">
            <dt className="text-sagi-brown-600">{row.label}</dt>
            <dd className="font-bold text-sagi-brown-900 text-right">{row.value}</dd>
          </div>
        ))}
        <div className="py-3 flex items-center justify-between gap-4">
          <dt className="text-sagi-brown-600">Nominal Transaksi</dt>
          <dd className="font-bold text-sagi-brown-900 tabular-nums">{formatRupiah(amount)}</dd>
        </div>
        <div className="py-3 flex items-center justify-between gap-4">
          <dt className="text-sagi-brown-600">Biaya Admin</dt>
          <dd className="font-bold text-sagi-success tabular-nums">
            {adminFee === 0 ? 'Rp 0 (Gratis)' : formatRupiah(adminFee)}
          </dd>
        </div>
        <div className="py-3.5 flex items-center justify-between gap-4">
          <dt className="font-extrabold text-sagi-brown-900">Total Debet</dt>
          <dd className="text-base font-extrabold text-sagi-gold-600 tabular-nums">
            {formatRupiah(total)}
          </dd>
        </div>
      </dl>

      <div className="flex items-start gap-2 text-[11px] text-sagi-brown-600">
        <Info className="h-4 w-4 shrink-0 text-sagi-gold-600 mt-0.5" />
        <span>
          {notice ||
            'Pastikan seluruh informasi tujuan dan nominal transaksi sudah benar sebelum melanjutkan.'}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row gap-2.5">
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onBack}
          className="sagi-btn-press inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-sagi-sand text-sagi-brown-900 border border-sagi-border font-semibold text-sm px-4 py-3 cursor-pointer disabled:opacity-50"
        >
          <ArrowLeft className="h-4 w-4" />
          Ubah Data
        </button>
        {onCancel && (
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onCancel}
            className="sagi-btn-press inline-flex items-center justify-center gap-1.5 rounded-xl bg-white hover:bg-sagi-danger-bg text-sagi-danger border border-sagi-danger/30 font-semibold text-sm px-4 py-3 cursor-pointer disabled:opacity-50"
          >
            <X className="h-4 w-4" />
            Batalkan
          </button>
        )}
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onConfirm}
          className="sagi-btn-press flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white font-bold text-sm px-5 py-3 cursor-pointer disabled:opacity-50"
        >
          <CheckCircle2 className="h-4 w-4 text-sagi-gold-400" />
          {isSubmitting ? 'Memproses...' : 'Konfirmasi & Proses Transaksi'}
        </button>
      </div>
    </div>
  );
}
