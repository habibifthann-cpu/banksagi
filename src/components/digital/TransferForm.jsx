import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { formatNumberID, formatRupiah } from '../../utils/formatters';
import TransactionConfirmCard from './TransactionConfirmCard';

const BANK_OPTIONS = [
  { id: 'sesama', name: 'Sesama BANK SAGI', code: 'SAGI' },
  { id: 'bca', name: 'Bank Central Asia (BCA)', code: 'BCA' },
  { id: 'mandiri', name: 'Bank Mandiri', code: 'MANDIRI' },
  { id: 'bni', name: 'Bank Negara Indonesia (BNI)', code: 'BNI' },
  { id: 'bri', name: 'Bank Rakyat Indonesia (BRI)', code: 'BRI' },
];

const QUICK_ADD_AMOUNTS = [
  { label: '+Rp500rb', add: 500_000 },
  { label: '+Rp1jt', add: 1_000_000 },
  { label: '+Rp5jt', add: 5_000_000 },
];

export default function TransferForm({ activeAccount, onExecuteTransaction }) {
  const [bankId, setBankId] = useState('bca');
  const [accountNumber, setAccountNumber] = useState('8270-4921-00');
  const [recipientName, setRecipientName] = useState('Supplier Biji Kopi Lahat');
  const [amount, setAmount] = useState(3_500_000);
  const [category, setCategory] = useState('Usaha');
  const [note, setNote] = useState('Pembelian bahan baku');
  const [step, setStep] = useState('form'); // form | confirm | success
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastReceipt, setLastReceipt] = useState(null);

  const selectedBank = BANK_OPTIONS.find((b) => b.id === bankId) ?? BANK_OPTIONS[0];
  const isInterbank = bankId !== 'sesama';
  const hasFreeQuota = activeAccount.biFastUsed < activeAccount.biFastLimit;
  const adminFee = isInterbank && !hasFreeQuota ? 2500 : 0;

  function handleAmountChange(e) {
    const digits = e.target.value.replace(/\D/g, '');
    setAmount(digits === '' ? 0 : Number(digits));
  }

  function handleProceed(e) {
    e.preventDefault();
    if (accountNumber.trim().length < 6) {
      setError('Nomor rekening tujuan minimal 6 karakter.');
      return;
    }
    if (recipientName.trim().length < 3) {
      setError('Nama penerima minimal 3 karakter.');
      return;
    }
    if ((Number(amount) || 0) < 10_000) {
      setError('Nominal transfer minimal Rp 10.000.');
      return;
    }
    if ((Number(amount) || 0) + adminFee > activeAccount.balance) {
      setError(
        `Saldo tidak mencukupi. Saldo tersedia ${formatRupiah(activeAccount.balance)}.`
      );
      return;
    }
    setError('');
    setStep('confirm');
  }

  function handleConfirm() {
    if (isSubmitting) return;
    setIsSubmitting(true);
    const res = onExecuteTransaction({
      serviceType: isInterbank ? 'Transfer BI-FAST' : 'Transfer Sesama SAGI',
      filterGroup: 'transfer',
      description: `${recipientName.trim()} (${selectedBank.code} • ${accountNumber.trim()})`,
      category,
      amount,
      adminFee,
      usesBiFast: isInterbank,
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
        title="Konfirmasi Transfer Dana"
        rows={[
          { label: 'Bank Tujuan', value: selectedBank.name },
          { label: 'Nomor Rekening Tujuan', value: accountNumber.trim() },
          { label: 'Nama Penerima', value: recipientName.trim() },
          { label: 'Kategori Pencatatan', value: category === 'Usaha' ? 'Operasional Usaha' : 'Pribadi' },
          ...(note.trim() ? [{ label: 'Catatan', value: note.trim() }] : []),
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
              Transaksi Transfer Berhasil ({lastReceipt.id})
            </h3>
            <p className="text-xs text-sagi-brown-700">{lastReceipt.dateLabel}</p>
          </div>
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-white border border-sagi-border p-4 text-xs">
          <div>
            <dt className="text-sagi-brown-600">Tujuan:</dt>
            <dd className="font-bold text-sagi-brown-900">{lastReceipt.description}</dd>
          </div>
          <div>
            <dt className="text-sagi-brown-600">Nominal Transfer:</dt>
            <dd className="font-extrabold text-sagi-brown-900 tabular-nums">
              {formatRupiah(lastReceipt.amount)}
            </dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => {
            setStep('form');
            setNote('');
          }}
          className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white cursor-pointer"
        >
          Buat Transfer Baru
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleProceed} className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-sagi-brown-900">
            Transfer Dana
          </h2>
          <p className="text-xs sm:text-sm text-sagi-brown-600">
            Kirim dana ke sesama BANK SAGI atau antarbank secara instan via BI-FAST.
          </p>
        </div>
        <span className="rounded-full bg-sagi-gold-100 px-3 py-1 text-[11px] font-bold text-sagi-gold-600">
          {hasFreeQuota ? 'Bebas Biaya BI-FAST' : 'Biaya BI-FAST Rp2.500'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">Bank Tujuan</label>
          <select
            value={bankId}
            onChange={(e) => setBankId(e.target.value)}
            className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm font-semibold text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
          >
            {BANK_OPTIONS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">
            Nomor Rekening Tujuan *
          </label>
          <input
            type="text"
            required
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value)}
            placeholder="8270-4921-00"
            className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm font-mono font-semibold text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">
          Nama Penerima *
        </label>
        <input
          type="text"
          required
          value={recipientName}
          onChange={(e) => setRecipientName(e.target.value)}
          placeholder="Nama penerima atau supplier"
          className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
        <div>
          <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">
            Nominal Transfer *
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
            {QUICK_ADD_AMOUNTS.map((q) => (
              <button
                key={q.label}
                type="button"
                onClick={() => setAmount((prev) => (Number(prev) || 0) + q.add)}
                className="rounded-lg bg-sagi-sand/80 hover:bg-sagi-sand border border-sagi-border px-2.5 py-1 text-[11px] font-bold text-sagi-brown-800 cursor-pointer"
              >
                {q.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold text-sagi-brown-800 mb-1.5">Kategori Pencatatan SAGI</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'Usaha', label: 'Operasional Usaha' },
              { id: 'Pribadi', label: 'Pribadi' },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={[
                  'rounded-xl py-2.5 px-3 text-xs font-bold transition-colors cursor-pointer border',
                  category === cat.id
                    ? 'bg-sagi-brown-900 text-white border-sagi-brown-900'
                    : 'bg-sagi-cream-soft text-sagi-brown-800 border-sagi-border hover:bg-sagi-sand/60',
                ].join(' ')}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <p className="mt-1.5 text-[11px] text-sagi-brown-500">
            Otomatis dipisahkan dalam riwayat mutasi SAGI.
          </p>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">
          Catatan Singkat (Opsional)
        </label>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Contoh: Pembelian bahan baku"
          className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
        />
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
        Lanjutkan Transfer
        <ArrowRight className="h-4 w-4" />
      </button>

      <p className="text-center text-[11px] text-sagi-brown-500">
        Pastikan informasi rekening tujuan dan nominal sudah benar sebelum melanjutkan.
      </p>
    </form>
  );
}
