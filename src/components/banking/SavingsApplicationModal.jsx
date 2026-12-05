import { useEffect, useState } from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';
import { EXTERNAL_APPLICATION_FORMS } from '../../data/externalLinks';
import { SAVINGS_PRODUCTS } from '../../data/savingsProducts';
import { DEPOSIT_MATURITY_OPTIONS, DEPOSIT_TENORS } from '../../utils/financeCalculators';
import { formatDateTimeID, formatRupiah } from '../../utils/formatters';
import { getSavingsApplications, saveSavingsApplication } from '../../utils/storage';
import { useToast } from '../ui/ToastProvider';

export default function SavingsApplicationModal({
  isOpen,
  onClose,
  initialSlug = 'sagi-simpan',
  depositPreset = null,
}) {
  const [selectedSlug, setSelectedSlug] = useState(initialSlug);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [initialDeposit, setInitialDeposit] = useState('100000');
  const [tenorMonths, setTenorMonths] = useState(12);
  const [maturityOption, setMaturityOption] = useState('aro-plus');
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [recentHistory, setRecentHistory] = useState([]);
  const { showToast } = useToast();

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    setSelectedSlug(initialSlug || 'sagi-simpan');
    setError('');
    setSubmittedRecord(null);
    setRecentHistory(getSavingsApplications());

    if (depositPreset && initialSlug === 'sagi-depo') {
      setInitialDeposit(String(depositPreset.principal || 20000000));
      setTenorMonths(depositPreset.tenorMonths || 12);
      setMaturityOption(depositPreset.maturityOption || 'aro-plus');
    } else if (initialSlug === 'sagi-giro' || initialSlug === 'sagi-depo') {
      setInitialDeposit('1000000');
    } else {
      setInitialDeposit('100000');
    }
  }, [isOpen, initialSlug, depositPreset]);

  if (!isOpen) return null;

  const selectedProduct =
    SAVINGS_PRODUCTS.find((p) => p.slug === selectedSlug) || SAVINGS_PRODUCTS[0];
  const minAmount =
    selectedSlug === 'sagi-giro' || selectedSlug === 'sagi-depo' ? 1_000_000 : 100_000;
  const needsBusinessInfo =
    selectedSlug === 'sagi-simpan-usaha' || selectedSlug === 'sagi-giro';

  function handleProductChange(nextSlug) {
    setSelectedSlug(nextSlug);
    setError('');
    setSubmittedRecord(null);
    if (nextSlug === 'sagi-giro' || nextSlug === 'sagi-depo') {
      if (Number(initialDeposit) < 1_000_000) setInitialDeposit('1000000');
    } else if (Number(initialDeposit) < 100_000) {
      setInitialDeposit('100000');
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const numericAmount = Number(String(initialDeposit).replace(/\D/g, '')) || 0;

    if (trimmedName.length < 3) {
      setError('Masukkan nama lengkap minimal 3 karakter.');
      return;
    }
    if (!email.includes('@')) {
      setError('Masukkan format alamat surel yang valid.');
      return;
    }
    if (numericAmount < minAmount) {
      setError(`Nominal awal minimal untuk ${selectedProduct.name} adalah ${formatRupiah(minAmount)}.`);
      return;
    }
    if (needsBusinessInfo && businessName.trim().length < 2) {
      setError('Masukkan nama usaha atau entitas bisnis.');
      return;
    }

    const saved = saveSavingsApplication({
      productSlug: selectedProduct.slug,
      productName: selectedProduct.name,
      applicantName: trimmedName,
      email: email.trim(),
      phone: phone.trim() || '-',
      businessName: needsBusinessInfo ? businessName.trim() : '-',
      amount: numericAmount,
      tenorMonths: selectedSlug === 'sagi-depo' ? Number(tenorMonths) : null,
      maturityOption: selectedSlug === 'sagi-depo' ? maturityOption : null,
    });

    setSubmittedRecord(saved);
    setRecentHistory(getSavingsApplications());
    setError('');
    showToast(`Pengajuan ${selectedProduct.name} (${saved.id}) berhasil dikirim.`);
  }

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="animate-sagi-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="savings-sim-modal-title"
    >
      <div className="animate-sagi-scale-in my-8 w-full max-w-xl rounded-3xl bg-white border border-sagi-border shadow-sagi-elevated overflow-hidden">
        {/* Header */}
        <div className="bg-sagi-brown-950 text-white px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-sagi-gold-500/20 border border-sagi-gold-400/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sagi-gold-400">
              Pembukaan Rekening Online
            </span>
            <h2 id="savings-sim-modal-title" className="mt-1.5 text-lg sm:text-xl font-extrabold">
              Formulir Pengajuan {selectedProduct.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="p-1.5 rounded-lg text-sagi-brown-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 max-h-[80vh] overflow-y-auto space-y-5">
          {/* Info */}
          <div className="flex items-start gap-2.5 rounded-xl bg-sagi-cream-soft border border-sagi-border p-3.5 text-xs text-sagi-brown-700 leading-relaxed">
            <Info className="h-4 w-4 shrink-0 text-sagi-gold-600 mt-0.5" />
            <span>
              Lengkapi data diri Anda di bawah ini untuk mengajukan pembukaan rekening{' '}
              <strong>{selectedProduct.name}</strong> di BANK SAGI.
            </span>
          </div>

          {submittedRecord ? (
            <div className="rounded-2xl bg-sagi-success-bg border border-sagi-success/25 p-5 space-y-3">
              <div className="flex items-center gap-2.5 text-sagi-success">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <h3 className="font-extrabold text-base">
                  Pengajuan Berhasil Dikirim ({submittedRecord.id})
                </h3>
              </div>
              <dl className="grid grid-cols-2 gap-2 text-xs text-sagi-brown-800 pt-1">
                <div>
                  <dt className="text-sagi-brown-600">Produk:</dt>
                  <dd className="font-bold">{submittedRecord.productName}</dd>
                </div>
                <div>
                  <dt className="text-sagi-brown-600">Nama Pemohon:</dt>
                  <dd className="font-bold">{submittedRecord.applicantName}</dd>
                </div>
                <div>
                  <dt className="text-sagi-brown-600">Setoran Awal:</dt>
                  <dd className="font-bold tabular-nums">{formatRupiah(submittedRecord.amount)}</dd>
                </div>
                <div>
                  <dt className="text-sagi-brown-600">Status:</dt>
                  <dd className="font-bold text-sagi-success">{submittedRecord.status}</dd>
                </div>
              </dl>
              <div className="pt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-white border border-sagi-border text-sagi-brown-900 hover:bg-sagi-sand cursor-pointer"
                >
                  Ajukan Rekening Lain
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-sagi-brown-900 text-white hover:bg-sagi-brown-800 cursor-pointer"
                >
                  Selesai
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">
                  Pilih Produk Simpanan
                </label>
                <select
                  value={selectedSlug}
                  onChange={(e) => handleProductChange(e.target.value)}
                  className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm font-semibold text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
                >
                  {SAVINGS_PRODUCTS.filter((item) => !EXTERNAL_APPLICATION_FORMS[item.slug]).map(
                    (item) => (
                      <option key={item.slug} value={item.slug}>
                        {item.name} ({item.code})
                      </option>
                    )
                  )}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">
                    Nama Lengkap (Sesuai e-KTP) *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Contoh: Rian Dwi Efendi"
                    className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">
                    Alamat Surel *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@contoh.id"
                    className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">
                    Nomor Ponsel (Opsional)
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="08xxxxxxxxxx"
                    className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">
                    Nominal Setoran Awal (Min. {formatRupiah(minAmount)}) *
                  </label>
                  <input
                    type="number"
                    min={minAmount}
                    step={50000}
                    required
                    value={initialDeposit}
                    onChange={(e) => setInitialDeposit(e.target.value)}
                    className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm font-bold text-sagi-brown-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
                  />
                </div>
              </div>

              {needsBusinessInfo && (
                <div>
                  <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">
                    Nama Usaha / Entitas Bisnis *
                  </label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Contoh: Kedai Kopi Sagi"
                    className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
                  />
                </div>
              )}

              {selectedSlug === 'sagi-depo' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">
                      Tenor Penempatan
                    </label>
                    <select
                      value={tenorMonths}
                      onChange={(e) => setTenorMonths(Number(e.target.value))}
                      className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm font-semibold text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
                    >
                      {DEPOSIT_TENORS.map((t) => (
                        <option key={t.months} value={t.months}>
                          {t.label} ({t.rateText} p.a.)
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-sagi-brown-800 mb-1.5">
                      Instruksi Jatuh Tempo
                    </label>
                    <select
                      value={maturityOption}
                      onChange={(e) => setMaturityOption(e.target.value)}
                      className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm font-semibold text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
                    >
                      {DEPOSIT_MATURITY_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {error && (
                <p className="rounded-xl bg-sagi-danger-bg border border-sagi-danger/25 px-3.5 py-2 text-xs font-semibold text-sagi-danger">
                  {error}
                </p>
              )}

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-sagi-brown-700 hover:bg-sagi-sand cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white transition-colors cursor-pointer"
                >
                  Kirim Pengajuan Pembukaan
                </button>
              </div>
            </form>
          )}

          {/* Recent Applications */}
          {recentHistory.length > 0 && (
            <div className="pt-4 border-t border-sagi-border">
              <p className="text-[11px] font-bold uppercase tracking-wider text-sagi-brown-600 mb-2">
                Riwayat Pengajuan Rekening ({recentHistory.length})
              </p>
              <ul className="space-y-2 max-h-32 overflow-y-auto">
                {recentHistory.slice(0, 3).map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-xl bg-sagi-cream-soft border border-sagi-border px-3 py-2 text-xs"
                  >
                    <div>
                      <span className="font-bold text-sagi-brown-900">{item.productName}</span>
                      <span className="text-sagi-brown-600"> • {item.applicantName}</span>
                      <p className="text-[10px] text-sagi-brown-500">
                        {formatDateTimeID(item.createdAt)}
                      </p>
                    </div>
                    <span className="font-bold text-sagi-brown-900 tabular-nums">
                      {formatRupiah(item.amount)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
