import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { formatNumberID, formatRupiah } from '../../utils/formatters';
import TransactionConfirmCard from './TransactionConfirmCard';

const TOPUP_TYPES = [
  {
    id: 'ewallet',
    label: 'E-Wallet',
    providers: ['DANA', 'GoPay', 'OVO', 'ShopeePay'],
    adminFee: 1000,
    presets: [50_000, 100_000, 250_000, 500_000],
  },
  {
    id: 'pulsa',
    label: 'Pulsa',
    providers: ['Telkomsel', 'Indosat', 'XL Axiata', 'Tri'],
    adminFee: 1500,
    presets: [25_000, 50_000, 100_000, 200_000],
  },
  {
    id: 'data',
    label: 'Paket Data',
    providers: ['Telkomsel Data', 'Indosat Freedom', 'XL Xtra Combo', 'Smartfren'],
    adminFee: 1500,
    presets: [50_000, 75_000, 100_000, 150_000],
  },
];

export default function TopUpForm({ activeAccount, onExecuteTransaction }) {
  const [topUpType, setTopUpType] = useState('ewallet');
  const [provider, setProvider] = useState('DANA');
  const [targetNumber, setTargetNumber] = useState('081277290011');
  const [amount, setAmount] = useState(100_000);
  const [category, setCategory] = useState('Usaha');
  const [step, setStep] = useState('form');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastReceipt, setLastReceipt] = useState(null);

  const selectedType = TOPUP_TYPES.find((t) => t.id === topUpType) ?? TOPUP_TYPES[0];

  function handleTypeChange(nextId) {
    setTopUpType(nextId);
    const found = TOPUP_TYPES.find((t) => t.id === nextId);
    if (found) {
      setProvider(found.providers[0]);
      setAmount(found.presets[1]);
    }
  }

  function handleAmountChange(e) {
    const digits = e.target.value.replace(/\D/g, '');
    setAmount(digits === '' ? 0 : Number(digits));
  }

  function handleProceed(e) {
    e.preventDefault();
    if (targetNumber.trim().length < 9) {
      setError('Masukkan nomor tujuan minimal 9 digit.');
      return;
    }
    if ((Number(amount) || 0) < 10_000) {
      setError('Nominal top up minimal Rp 10.000.');
      return;
    }
    if ((Number(amount) || 0) + selectedType.adminFee > activeAccount.balance) {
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
      serviceType: `Top Up ${selectedType.label}`,
      filterGroup: 'topup',
      description: `Isi ${provider} (${targetNumber.trim()})`,
      category,
      amount,
      adminFee: selectedType.adminFee,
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
        title={`Konfirmasi Top Up ${selectedType.label}`}
        rows={[
          { label: 'Jenis Top Up', value: selectedType.label },
          { label: 'Provider', value: provider },
          { label: 'Nomor Tujuan', value: targetNumber.trim() },
          { label: 'Kategori Pencatatan', value: category === 'Usaha' ? 'Operasional Usaha' : 'Pribadi' },
        ]}
        amount={amount}
        adminFee={selectedType.adminFee}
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
              Transaksi Top Up Berhasil ({lastReceipt.id})
            </h3>
            <p className="text-xs text-sagi-brown-700">{lastReceipt.dateLabel}</p>
          </div>
        </div>
        <p className="text-xs text-sagi-brown-800">
          Tujuan: <strong>{lastReceipt.description}</strong> • Total:{' '}
          <strong className="tabular-nums">
            {formatRupiah(lastReceipt.amount + lastReceipt.adminFee)}
          </strong>
        </p>
        <button
          type="button"
          onClick={() => setStep('form')}
          className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white cursor-pointer"
        >
          Lakukan Top Up Lainnya
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleProceed} className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-sagi-brown-900">
            Top Up E-Wallet, Pulsa &amp; Paket Data
          </h2>
          <p className="text-xs sm:text-sm text-sagi-brown-600">
            Isi ulang saldo dompet digital, pulsa, atau paket data dengan cepat.
          </p>
        </div>
        <span className="rounded-full bg-sagi-sand px-3 py-1 text-[11px] font-bold text-sagi-brown-800">
          Biaya Admin {formatRupiah(selectedType.adminFee)}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {TOPUP_TYPES.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => handleTypeChange(t.id)}
            className={[
              'rounded-xl py-2.5 px-3 text-xs font-bold transition-colors cursor-pointer border',
              topUpType === t.id
                ? 'bg-sagi-brown-900 text-white border-sagi-brown-900'
                : 'bg-sagi-cream-soft text-sagi-brown-800 border-sagi-border hover:bg-sagi-sand/60',
            ].join(' ')}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">
            Pilih Provider
          </label>
          <select
            value={provider}
            onChange={(e) => setProvider(e.target.value)}
            className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm font-semibold text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
          >
            {selectedType.providers.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">
            Nomor Tujuan *
          </label>
          <input
            type="tel"
            required
            value={targetNumber}
            onChange={(e) => setTargetNumber(e.target.value)}
            placeholder="08xxxxxxxxxx"
            className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm font-mono font-semibold text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">
          Nominal Top Up *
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
        <div className="mt-2 flex flex-wrap gap-1.5">
          {selectedType.presets.map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setAmount(val)}
              className={[
                'rounded-lg px-3 py-1 text-[11px] font-bold cursor-pointer border tabular-nums',
                amount === val
                  ? 'bg-sagi-brown-900 text-white border-sagi-brown-900'
                  : 'bg-sagi-sand/80 text-sagi-brown-800 border-sagi-border hover:bg-sagi-sand',
              ].join(' ')}
            >
              {formatRupiah(val)}
            </button>
          ))}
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
        Lanjutkan Top Up
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
