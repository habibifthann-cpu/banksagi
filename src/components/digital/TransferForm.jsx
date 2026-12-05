import { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Info } from 'lucide-react';
import { normalizeAccountNumber } from '../../utils/digitalTransactionEngine';
import { formatNumberID, formatRupiah } from '../../utils/formatters';
import TransactionConfirmCard from './TransactionConfirmCard';

const TRANSFER_METHODS = [
  {
    id: 'sesama',
    label: 'Sesama BANK SAGI',
    shortFee: 'Rp 0',
    adminFee: 0,
    minAmount: 10_000,
    maxAmount: null,
    status: 'Berhasil',
    serviceType: 'Transfer Sesama SAGI',
    scheduleTitle: 'Real-time 24/7 (Internal BANK SAGI)',
    scheduleDesc:
      'Pemindahbukuan instan antar rekening BANK SAGI tanpa biaya admin. Saldo rekening internal tujuan otomatis bertambah.',
  },
  {
    id: 'bi-fast',
    label: 'BI-FAST',
    shortFee: 'Rp 2.500',
    adminFee: 2_500,
    minAmount: 10_000,
    maxAmount: 250_000_000,
    status: 'Berhasil',
    serviceType: 'Transfer BI-FAST',
    scheduleTitle: 'Real-time 24/7 • Maks. Rp 250 Juta / transaksi',
    scheduleDesc:
      'Layanan transfer ritel instan tersedia 24 jam setiap hari dengan batas maksimal Rp 250.000.000 per transaksi.',
  },
  {
    id: 'sknbi',
    label: 'SKNBI',
    shortFee: 'Rp 2.900 / DKE',
    adminFee: 2_900,
    minAmount: 10_000,
    maxAmount: 1_000_000_000,
    status: 'Diproses (Kliring Terjadwal)',
    serviceType: 'Transfer SKNBI',
    scheduleTitle: 'Kliring Terjadwal • Maks. Rp 1 Miliar / DKE',
    scheduleDesc:
      'Diproses melalui siklus kliring terjadwal pada hari kerja operasional (tidak real-time seketika).',
  },
  {
    id: 'bi-rtgs',
    label: 'BI-RTGS',
    shortFee: 'Rp 30.000',
    adminFee: 30_000,
    minAmount: 100_000_001,
    maxAmount: null,
    status: 'Menunggu Settlement RTGS',
    serviceType: 'Transfer BI-RTGS',
    scheduleTitle: 'Nominal Besar (> Rp 100 Juta) • Jam Operasional Hari Kerja',
    scheduleDesc:
      'Khusus transaksi bernilai besar di atas Rp 100.000.000 dengan penyelesaian settlement pada jam operasional RTGS hari kerja.',
  },
];

const EXTERNAL_BANKS = [
  { id: 'bca', name: 'Bank Central Asia (BCA)', code: 'BCA' },
  { id: 'mandiri', name: 'Bank Mandiri', code: 'MANDIRI' },
  { id: 'bni', name: 'Bank Negara Indonesia (BNI)', code: 'BNI' },
  { id: 'bri', name: 'Bank Rakyat Indonesia (BRI)', code: 'BRI' },
];

const QUICK_ADD_AMOUNTS = [
  { label: '+Rp500rb', add: 500_000 },
  { label: '+Rp1jt', add: 1_000_000 },
  { label: '+Rp5jt', add: 5_000_000 },
  { label: '+Rp50jt', add: 50_000_000 },
];

export default function TransferForm({
  activeAccount,
  accounts = [],
  onExecuteTransaction,
}) {
  const defaultCategory = activeAccount.productName === 'SAGI Simpan' ? 'Pribadi' : 'Usaha';
  const otherInternalAccounts = accounts.filter((acc) => acc.id !== activeAccount.id);

  const [methodId, setMethodId] = useState('bi-fast');
  const [bankId, setBankId] = useState('bca');
  const [accountNumber, setAccountNumber] = useState('8270-4921-00');
  const [recipientName, setRecipientName] = useState('Supplier Biji Kopi Lahat');
  const [amount, setAmount] = useState(3_500_000);
  const [category, setCategory] = useState(defaultCategory);
  const [note, setNote] = useState('');
  const [step, setStep] = useState('form'); // form | confirm | success
  const [error, setError] = useState('');
  const [cancelNotice, setCancelNotice] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastReceipt, setLastReceipt] = useState(null);
  const [lastInternalCredited, setLastInternalCredited] = useState(false);
  const [idempotencyKey, setIdempotencyKey] = useState('');

  const submitLockRef = useRef(false);

  const selectedMethod =
    TRANSFER_METHODS.find((m) => m.id === methodId) ?? TRANSFER_METHODS[1];
  const isInternal = methodId === 'sesama';
  const selectedBank = isInternal
    ? { id: 'sagi', name: 'BANK SAGI', code: 'SAGI' }
    : EXTERNAL_BANKS.find((b) => b.id === bankId) ?? EXTERNAL_BANKS[0];

  function handleMethodChange(nextMethodId) {
    setMethodId(nextMethodId);
    setError('');
    setCancelNotice('');

    if (nextMethodId === 'sesama' && otherInternalAccounts.length > 0) {
      const target = otherInternalAccounts[0];
      setAccountNumber(target.accountNumber);
      setRecipientName(target.ownerName);
    } else if (nextMethodId === 'bi-rtgs' && (Number(amount) || 0) <= 100_000_000) {
      setAmount(105_000_000);
    }
  }

  function handleSelectInternalAccount(targetAcc) {
    setAccountNumber(targetAcc.accountNumber);
    setRecipientName(targetAcc.ownerName);
    setError('');
    setCancelNotice('');
  }

  function handleAmountChange(e) {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 12);
    setAmount(digits === '' ? 0 : Number(digits));
  }

  function handleProceed(e) {
    e.preventDefault();
    setCancelNotice('');

    const normalizedAcc = normalizeAccountNumber(accountNumber);
    if (!/^\d{8,16}$/.test(normalizedAcc)) {
      setError('Nomor rekening tujuan harus berupa 8–16 digit angka.');
      return;
    }

    if (normalizedAcc === normalizeAccountNumber(activeAccount.accountNumber)) {
      setError('Tidak dapat melakukan transfer ke rekening sumber yang sedang aktif.');
      return;
    }

    if (recipientName.trim().length < 3) {
      setError('Nama penerima minimal 3 karakter.');
      return;
    }

    const numericAmount = Number(amount) || 0;
    if (methodId === 'bi-rtgs' && numericAmount <= 100_000_000) {
      setError('Nominal transfer BI-RTGS minimal harus di atas Rp 100.000.000.');
      return;
    }

    if (numericAmount < selectedMethod.minAmount) {
      setError(
        `Nominal transfer minimal untuk ${selectedMethod.label} adalah ${formatRupiah(
          selectedMethod.minAmount
        )}.`
      );
      return;
    }

    if (selectedMethod.maxAmount && numericAmount > selectedMethod.maxAmount) {
      setError(
        `Nominal transfer maksimal untuk ${selectedMethod.label} adalah ${formatRupiah(
          selectedMethod.maxAmount
        )}.`
      );
      return;
    }

    const totalDebit = numericAmount + selectedMethod.adminFee;
    if (totalDebit > activeAccount.balance) {
      setError(
        `Saldo tidak mencukupi. Total debet ${formatRupiah(
          totalDebit
        )} melebihi saldo tersedia ${formatRupiah(activeAccount.balance)}.`
      );
      return;
    }

    setError('');
    setIdempotencyKey(`REQ-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`);
    setStep('confirm');
  }

  function handleCancelConfirm() {
    if (submitLockRef.current) return;
    setIdempotencyKey('');
    setStep('form');
    setCancelNotice('Transfer dibatalkan. Saldo rekening Anda tidak berkurang.');
  }

  function handleConfirm() {
    if (submitLockRef.current || isSubmitting) return;
    submitLockRef.current = true;
    setIsSubmitting(true);

    try {
      const res = onExecuteTransaction({
        idempotencyKey,
        serviceType: selectedMethod.serviceType,
        filterGroup: 'transfer',
        description: `${recipientName.trim()} (${selectedBank.code} • ${accountNumber.trim()})`,
        category,
        amount,
        adminFee: selectedMethod.adminFee,
        usesBiFast: methodId === 'bi-fast',
        isInternalTransfer: isInternal,
        targetAccountNumber: accountNumber,
        status: selectedMethod.status,
        note: note.trim(),
      });

      if (!res.ok) {
        setError(res.error);
        setStep('form');
        return;
      }

      setLastReceipt(res.receipt);
      setLastInternalCredited(Boolean(res.internalCredited));
      setStep('success');
    } finally {
      submitLockRef.current = false;
      setIsSubmitting(false);
    }
  }

  function handleResetForNewTransfer() {
    setStep('form');
    setLastReceipt(null);
    setLastInternalCredited(false);
    setIdempotencyKey('');
    setError('');
    setCancelNotice('');
    setNote('');
    setCategory(defaultCategory);
    if (!isInternal) {
      setAccountNumber('');
      setRecipientName('');
      setAmount(0);
    }
  }

  if (step === 'confirm') {
    return (
      <TransactionConfirmCard
        title={`Konfirmasi ${selectedMethod.label}`}
        rows={[
          { label: 'Rekening Sumber', value: `${activeAccount.productName} (${activeAccount.accountNumber})` },
          { label: 'Metode Transfer', value: selectedMethod.label },
          { label: 'Bank Tujuan', value: selectedBank.name },
          { label: 'Nomor Rekening Tujuan', value: accountNumber.trim() },
          { label: 'Nama Penerima', value: recipientName.trim() },
          { label: 'Kategori Pencatatan', value: category === 'Usaha' ? 'Operasional Usaha' : 'Pribadi' },
          ...(note.trim() ? [{ label: 'Catatan', value: note.trim() }] : []),
        ]}
        amount={amount}
        adminFee={selectedMethod.adminFee}
        notice={`${selectedMethod.scheduleTitle} — ${selectedMethod.scheduleDesc}`}
        isSubmitting={isSubmitting}
        onBack={() => setStep('form')}
        onCancel={handleCancelConfirm}
        onConfirm={handleConfirm}
      />
    );
  }

  if (step === 'success' && lastReceipt) {
    const totalDebited = lastReceipt.amount + (lastReceipt.adminFee || 0);
    return (
      <div className="rounded-2xl bg-sagi-success-bg border border-sagi-success/25 p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5 text-sagi-success">
            <CheckCircle2 className="h-6 w-6 shrink-0" />
            <div>
              <h3 className="font-extrabold text-base sm:text-lg">
                Struk Transaksi — {lastReceipt.serviceType}
              </h3>
              <p className="text-xs text-sagi-brown-700">{lastReceipt.dateLabel}</p>
            </div>
          </div>
          <span className="rounded-full bg-white border border-sagi-success/30 px-3 py-1 text-[11px] font-bold text-sagi-success">
            {lastReceipt.status}
          </span>
        </div>

        <dl className="divide-y divide-sagi-border rounded-xl bg-white border border-sagi-border px-4 text-xs sm:text-sm">
          <div className="py-2.5 flex justify-between gap-3">
            <dt className="text-sagi-brown-600">ID Referensi</dt>
            <dd className="font-mono font-bold text-sagi-brown-900">{lastReceipt.id}</dd>
          </div>
          <div className="py-2.5 flex justify-between gap-3">
            <dt className="text-sagi-brown-600">Tujuan</dt>
            <dd className="font-bold text-sagi-brown-900 text-right">{lastReceipt.description}</dd>
          </div>
          <div className="py-2.5 flex justify-between gap-3">
            <dt className="text-sagi-brown-600">Kategori</dt>
            <dd className="font-semibold text-sagi-brown-900">{lastReceipt.category}</dd>
          </div>
          <div className="py-2.5 flex justify-between gap-3">
            <dt className="text-sagi-brown-600">Nominal Transfer</dt>
            <dd className="font-bold text-sagi-brown-900 tabular-nums">
              {formatRupiah(lastReceipt.amount)}
            </dd>
          </div>
          <div className="py-2.5 flex justify-between gap-3">
            <dt className="text-sagi-brown-600">Biaya Admin</dt>
            <dd className="font-semibold text-sagi-brown-900 tabular-nums">
              {lastReceipt.adminFee === 0 ? 'Rp 0 (Gratis)' : formatRupiah(lastReceipt.adminFee)}
            </dd>
          </div>
          <div className="py-2.5 flex justify-between gap-3">
            <dt className="font-bold text-sagi-brown-900">Total Debet</dt>
            <dd className="font-extrabold text-sagi-gold-600 tabular-nums">
              {formatRupiah(totalDebited)}
            </dd>
          </div>
          <div className="py-2.5 flex justify-between gap-3">
            <dt className="text-sagi-brown-600">Sisa Saldo Rekening</dt>
            <dd className="font-extrabold text-sagi-brown-900 tabular-nums">
              {formatRupiah(lastReceipt.balanceAfter ?? activeAccount.balance)}
            </dd>
          </div>
        </dl>

        {lastInternalCredited && (
          <p className="text-xs font-semibold text-sagi-success">
            Saldo rekening internal BANK SAGI penerima juga telah otomatis bertambah.
          </p>
        )}

        <button
          type="button"
          onClick={handleResetForNewTransfer}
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
            Pilih metode transfer sesuai kebutuhan nominal, jadwal penyelesaian, dan tarif.
          </p>
        </div>
        <span className="rounded-full bg-sagi-gold-100 px-3 py-1 text-[11px] font-bold text-sagi-gold-600">
          Biaya: {selectedMethod.shortFee}
        </span>
      </div>

      {/* Pilihan 4 Metode Transfer */}
      <div className="space-y-2">
        <p className="text-xs font-bold text-sagi-brown-800">Metode Transfer</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {TRANSFER_METHODS.map((m) => {
            const active = methodId === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleMethodChange(m.id)}
                className={[
                  'rounded-xl p-3 text-left transition-colors cursor-pointer border',
                  active
                    ? 'bg-sagi-brown-900 text-white border-sagi-brown-900'
                    : 'bg-sagi-cream-soft text-sagi-brown-900 border-sagi-border hover:bg-sagi-sand/60',
                ].join(' ')}
              >
                <p className="text-xs font-extrabold leading-tight">{m.label}</p>
                <p
                  className={[
                    'mt-1 text-[11px] font-semibold tabular-nums',
                    active ? 'text-sagi-gold-400' : 'text-sagi-brown-600',
                  ].join(' ')}
                >
                  {m.shortFee}
                </p>
              </button>
            );
          })}
        </div>

        {/* Info Karakteristik Metode */}
        <div className="flex items-start gap-2 rounded-xl bg-sagi-cream-soft border border-sagi-border px-3.5 py-2.5 text-[11px] text-sagi-brown-700">
          <Clock className="h-3.5 w-3.5 shrink-0 text-sagi-gold-600 mt-0.5" />
          <div>
            <span className="font-bold text-sagi-brown-900">{selectedMethod.scheduleTitle}:</span>{' '}
            {selectedMethod.scheduleDesc}
          </div>
        </div>
      </div>

      {/* Quick Select Internal Recipient for Sesama BANK SAGI */}
      {isInternal && otherInternalAccounts.length > 0 && (
        <div className="rounded-xl bg-sagi-sand/50 border border-sagi-border p-3 space-y-2">
          <p className="text-[11px] font-bold text-sagi-brown-800">
            Pilih Cepat Rekening Internal Terdaftar:
          </p>
          <div className="flex flex-wrap gap-2">
            {otherInternalAccounts.map((acc) => (
              <button
                key={acc.id}
                type="button"
                onClick={() => handleSelectInternalAccount(acc)}
                className="rounded-lg bg-white hover:bg-sagi-gold-100 border border-sagi-border px-3 py-1.5 text-xs font-semibold text-sagi-brown-900 cursor-pointer"
              >
                {acc.productName} • {acc.accountNumber}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">Bank Tujuan</label>
          {isInternal ? (
            <input
              type="text"
              readOnly
              value="BANK SAGI (Internal)"
              className="w-full rounded-xl border border-sagi-border bg-sagi-sand/50 px-3.5 py-2.5 text-sm font-semibold text-sagi-brown-700"
            />
          ) : (
            <select
              value={bankId}
              onChange={(e) => setBankId(e.target.value)}
              className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm font-semibold text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
            >
              {EXTERNAL_BANKS.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          )}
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
            placeholder="Contoh: 8810-2204-5519"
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
          placeholder="Nama lengkap penerima atau mitra usaha"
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
              placeholder="0"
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
            Default sesuai rekening aktif ({defaultCategory}).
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

      {cancelNotice && (
        <p className="flex items-center gap-2 rounded-xl bg-sagi-gold-100/80 border border-sagi-gold-500/30 px-3.5 py-2.5 text-xs font-semibold text-sagi-brown-900">
          <Info className="h-4 w-4 shrink-0 text-sagi-gold-600" />
          <span>{cancelNotice}</span>
        </p>
      )}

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
    </form>
  );
}
