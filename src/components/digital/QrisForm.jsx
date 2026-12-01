import { useState } from 'react';
import { ArrowRight, CheckCircle2, QrCode } from 'lucide-react';
import { formatNumberID, formatRupiah } from '../../utils/formatters';
import TransactionConfirmCard from './TransactionConfirmCard';

export default function QrisForm({ activeAccount, onExecuteTransaction }) {
  const [merchantName, setMerchantName] = useState('Warung Kopi Nusantara');
  const [amount, setAmount] = useState(85_000);
  const [category, setCategory] = useState('Usaha');
  const [note, setNote] = useState('Pembelian operasional');
  const [step, setStep] = useState('form');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastReceipt, setLastReceipt] = useState(null);

  function handleAmountChange(e) {
    const digits = e.target.value.replace(/\D/g, '');
    setAmount(digits === '' ? 0 : Number(digits));
  }

  function handleProceed(e) {
    e.preventDefault();
    if (merchantName.trim().length < 3) {
      setError('Masukkan nama merchant minimal 3 karakter.');
      return;
    }
    if ((Number(amount) || 0) < 1_000) {
      setError('Nominal pembayaran QRIS minimal Rp 1.000.');
      return;
    }
    if ((Number(amount) || 0) > activeAccount.balance) {
      setError(`Saldo tidak mencukupi. Saldo tersedia ${formatRupiah(activeAccount.balance)}.`);
      return;
    }
    setError('');
    setStep('confirm');
  }

  function handleConfirm() {
    if (isSubmitting) return;
    setIsSubmitting(true);
    const res = onExecuteTransaction({
      serviceType: 'Bayar QRIS',
      filterGroup: 'qris',
      description: `${merchantName.trim()} (QRIS)`,
      category,
      amount,
      adminFee: 0,
      note: note.trim(),
    });
    setIsSubmitting(false);

    if (!res.ok) {
      setError(res.error);
      setStep('form');
      return;
    }

    setLastReceipt(res.receipt);
    setStep('success');
  }

  if (step === 'confirm') {
    return (
      <TransactionConfirmCard
        title="Konfirmasi Pembayaran QRIS"
        rows={[
          { label: 'Nama Merchant', value: merchantName.trim() },
          { label: 'Metode', value: 'QRIS BANK SAGI' },
          { label: 'Kategori Pencatatan', value: category === 'Usaha' ? 'Operasional Usaha' : 'Pribadi' },
        ]}
        amount={amount}
        adminFee={0}
        isSubmitting={isSubmitting}
        onBack={() => setStep('form')}
        onConfirm={handleConfirm}
      />
    );
  }

  if (step === 'success' && lastReceipt) {
    return (
      <div className="rounded-2xl bg-sagi-success-bg border border-sagi-success/25 p-6 space-y-4">
        <div className="flex items-center gap-2.5 text-sagi-success">
          <CheckCircle2 className="h-6 w-6 shrink-0" />
          <div>
            <h3 className="font-extrabold text-base sm:text-lg">
              Pembayaran QRIS Berhasil ({lastReceipt.id})
            </h3>
            <p className="text-xs text-sagi-brown-700">{lastReceipt.dateLabel}</p>
          </div>
        </div>
        <p className="text-xs text-sagi-brown-800">
          Merchant: <strong>{lastReceipt.description}</strong> • Nominal:{' '}
          <strong className="tabular-nums">{formatRupiah(lastReceipt.amount)}</strong>
        </p>
        <button
          type="button"
          onClick={() => setStep('form')}
          className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white cursor-pointer"
        >
          Bayar QRIS Lainnya
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleProceed} className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-sagi-brown-900">
            Bayar QRIS
          </h2>
          <p className="text-xs sm:text-sm text-sagi-brown-600">
            Pembayaran instan ke berbagai merchant dengan kode QRIS.
          </p>
        </div>
        <span className="rounded-full bg-sagi-gold-100 px-3 py-1 text-[11px] font-bold text-sagi-gold-600">
          Bebas Biaya Admin
        </span>
      </div>

      {/* Visual QRIS */}
      <div className="rounded-2xl bg-sagi-cream-soft border border-sagi-border p-4 flex flex-col sm:flex-row items-center gap-4">
        <div className="h-20 w-20 shrink-0 rounded-xl bg-white border border-sagi-border flex items-center justify-center text-sagi-brown-900 shadow-sm">
          <QrCode className="h-12 w-12" />
        </div>
        <div className="text-center sm:text-left">
          <p className="text-xs font-extrabold uppercase tracking-wider text-sagi-brown-900">
            Pembayaran QRIS BANK SAGI
          </p>
          <p className="mt-1 text-xs text-sagi-brown-600 leading-relaxed">
            Masukkan nama merchant dan nominal pembayaran untuk memproses transaksi QRIS Anda secara
            cepat dan terstruktur.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">
            Nama Merchant *
          </label>
          <input
            type="text"
            required
            value={merchantName}
            onChange={(e) => setMerchantName(e.target.value)}
            placeholder="Contoh: Toko Bahan Kue Palembang"
            className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">
            Nominal Pembayaran *
          </label>
          <div className="flex items-center gap-2 rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-sagi-gold-500">
            <span className="text-sm font-extrabold text-sagi-gold-600">Rp</span>
            <input
              type="text"
              inputMode="numeric"
              value={amount === 0 ? '' : formatNumberID(amount)}
              onChange={handleAmountChange}
              className="w-full bg-transparent text-base font-extrabold text-sagi-brown-900 tabular-nums focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <p className="text-xs font-bold text-sagi-brown-800 mb-1.5">Kategori Pencatatan</p>
          <div className="grid grid-cols-2 gap-2">
            {['Usaha', 'Pribadi'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={[
                  'rounded-xl py-2.5 px-3 text-xs font-bold transition-colors cursor-pointer border',
                  category === cat
                    ? 'bg-sagi-brown-900 text-white border-sagi-brown-900'
                    : 'bg-sagi-cream-soft text-sagi-brown-800 border-sagi-border',
                ].join(' ')}
              >
                {cat === 'Usaha' ? 'Operasional Usaha' : 'Pribadi'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">
            Catatan (Opsional)
          </label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Keterangan belanja"
            className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
          />
        </div>
      </div>

      {error && (
        <p className="rounded-xl bg-sagi-danger-bg border border-sagi-danger/25 px-3.5 py-2.5 text-xs font-semibold text-sagi-danger">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white font-bold text-sm py-3.5 px-5 transition-colors cursor-pointer"
      >
        Lanjutkan Pembayaran QRIS
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
