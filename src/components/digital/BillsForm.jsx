import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { formatNumberID, formatRupiah } from '../../utils/formatters';
import TransactionConfirmCard from './TransactionConfirmCard';

const BILL_CATEGORIES = [
  { id: 'pln', label: 'Listrik PLN', prefix: 'IDPEL PLN', defaultAmount: 450_000 },
  { id: 'pdam', label: 'Air / PDAM', prefix: 'No. Pelanggan PDAM', defaultAmount: 185_000 },
  { id: 'internet', label: 'Internet & TV Kabel', prefix: 'ID Pelanggan Internet', defaultAmount: 350_000 },
  { id: 'telpon', label: 'Telepon / BPJS', prefix: 'No. Tagihan / VA', defaultAmount: 150_000 },
];

export default function BillsForm({ activeAccount, onExecuteTransaction }) {
  const [billType, setBillType] = useState('pln');
  const [customerNumber, setCustomerNumber] = useState('521048829103');
  const [amount, setAmount] = useState(450_000);
  const [category, setCategory] = useState('Usaha');
  const [step, setStep] = useState('form');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastReceipt, setLastReceipt] = useState(null);

  const selectedBill = BILL_CATEGORIES.find((b) => b.id === billType) ?? BILL_CATEGORIES[0];
  const adminFee = 2_500;

  function handleBillTypeChange(nextId) {
    setBillType(nextId);
    const found = BILL_CATEGORIES.find((b) => b.id === nextId);
    if (found) setAmount(found.defaultAmount);
  }

  function handleAmountChange(e) {
    const digits = e.target.value.replace(/\D/g, '');
    setAmount(digits === '' ? 0 : Number(digits));
  }

  function handleProceed(e) {
    e.preventDefault();
    if (customerNumber.trim().length < 6) {
      setError('Masukkan nomor pelanggan / ID tagihan minimal 6 karakter.');
      return;
    }
    if ((Number(amount) || 0) < 10_000) {
      setError('Nominal pembayaran tagihan minimal Rp 10.000.');
      return;
    }
    if ((Number(amount) || 0) + adminFee > activeAccount.balance) {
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
      serviceType: 'Bayar Tagihan',
      filterGroup: 'tagihan',
      description: `${selectedBill.label} (${customerNumber.trim()})`,
      category,
      amount,
      adminFee,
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
        title="Konfirmasi Pembayaran Tagihan"
        rows={[
          { label: 'Kategori Tagihan', value: selectedBill.label },
          { label: selectedBill.prefix, value: customerNumber.trim() },
          { label: 'Kategori Pencatatan', value: category === 'Usaha' ? 'Operasional Usaha' : 'Pribadi' },
        ]}
        amount={amount}
        adminFee={adminFee}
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
              Pembayaran Tagihan Berhasil ({lastReceipt.id})
            </h3>
            <p className="text-xs text-sagi-brown-700">{lastReceipt.dateLabel}</p>
          </div>
        </div>
        <p className="text-xs text-sagi-brown-800">
          Tagihan: <strong>{lastReceipt.description}</strong> • Total:{' '}
          <strong className="tabular-nums">
            {formatRupiah(lastReceipt.amount + lastReceipt.adminFee)}
          </strong>
        </p>
        <button
          type="button"
          onClick={() => setStep('form')}
          className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white cursor-pointer"
        >
          Bayar Tagihan Lainnya
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleProceed} className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-sagi-brown-900">
            Pembayaran Tagihan
          </h2>
          <p className="text-xs sm:text-sm text-sagi-brown-600">
            Bayar tagihan listrik, air/PDAM, internet, atau telepon/BPJS dengan praktis.
          </p>
        </div>
        <span className="rounded-full bg-sagi-sand px-3 py-1 text-[11px] font-bold text-sagi-brown-800">
          Biaya Admin Rp2.500
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {BILL_CATEGORIES.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => handleBillTypeChange(b.id)}
            className={[
              'rounded-xl py-2.5 px-3 text-xs font-bold transition-colors cursor-pointer border',
              billType === b.id
                ? 'bg-sagi-brown-900 text-white border-sagi-brown-900'
                : 'bg-sagi-cream-soft text-sagi-brown-800 border-sagi-border hover:bg-sagi-sand/60',
            ].join(' ')}
          >
            {b.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">
            {selectedBill.prefix} *
          </label>
          <input
            type="text"
            required
            value={customerNumber}
            onChange={(e) => setCustomerNumber(e.target.value)}
            placeholder="Masukkan nomor pelanggan"
            className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm font-mono font-semibold text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">
            Nominal Tagihan *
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

      <div>
        <p className="text-xs font-bold text-sagi-brown-800 mb-1.5">Kategori Pencatatan</p>
        <div className="grid grid-cols-2 gap-2 max-w-xs">
          {['Usaha', 'Pribadi'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={[
                'rounded-xl py-2 px-3 text-xs font-bold transition-colors cursor-pointer border',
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

      {error && (
        <p className="rounded-xl bg-sagi-danger-bg border border-sagi-danger/25 px-3.5 py-2.5 text-xs font-semibold text-sagi-danger">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white font-bold text-sm py-3.5 px-5 transition-colors cursor-pointer"
      >
        Lanjutkan Pembayaran Tagihan
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
