import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Delete,
  Droplets,
  GraduationCap,
  HeartPulse,
  History,
  Info,
  Landmark,
  Loader2,
  Receipt,
  Shield,
  ShieldCheck,
  Wifi,
  X,
  Zap,
} from 'lucide-react';
import { formatDateTimeID, formatNumberID, formatRupiah } from '../../utils/formatters';

const BILL_CATEGORIES = [
  {
    id: 'pendidikan',
    label: 'Pendidikan',
    icon: GraduationCap,
    services: [
      {
        id: 'ukt',
        label: 'Uang Kuliah / UKT',
        providerLabel: 'Perguruan Tinggi (Simulasi)',
        inputLabel: 'NIM / Nomor Tagihan UKT',
        placeholder: 'Contoh: 09021182328001',
        minLength: 8,
        defaultId: '09021182328001',
        sampleCustomer: 'Rian Dwi Efendi',
        period: 'Semester Genap 2026',
        defaultAmount: 3_500_000,
        adminFee: 2_500,
      },
      {
        id: 'sekolah',
        label: 'Biaya Sekolah',
        providerLabel: 'Sekolah / Yayasan Pendidikan (Simulasi)',
        inputLabel: 'NISN / Kode Siswa',
        placeholder: 'Contoh: 0054829103',
        minLength: 6,
        defaultId: '0054829103',
        sampleCustomer: 'Alya Putri Salsabila',
        period: 'Desember 2026',
        defaultAmount: 750_000,
        adminFee: 2_500,
      },
      {
        id: 'pendidikan-lain',
        label: 'Biaya Pendidikan Lainnya',
        providerLabel: 'Lembaga Kursus / Pelatihan (Simulasi)',
        inputLabel: 'Kode Pembayaran Pendidikan',
        placeholder: 'Contoh: EDU-2026-0881',
        minLength: 6,
        defaultId: 'EDU-2026-0881',
        sampleCustomer: 'Peserta Pelatihan SAGI',
        period: 'Periode Berjalan',
        defaultAmount: 500_000,
        adminFee: 2_500,
      },
    ],
  },
  {
    id: 'kesehatan',
    label: 'Kesehatan',
    icon: HeartPulse,
    services: [
      {
        id: 'bpjs',
        label: 'BPJS Kesehatan',
        providerLabel: 'Jaminan Kesehatan Nasional (Simulasi)',
        inputLabel: 'Nomor Peserta BPJS (13 Digit)',
        placeholder: 'Contoh: 0001849203812',
        minLength: 11,
        defaultId: '0001849203812',
        sampleCustomer: 'Keluarga Rian Dwi Efendi',
        period: 'Desember 2026 (1 Bulan)',
        defaultAmount: 150_000,
        adminFee: 2_500,
      },
      {
        id: 'rumah-sakit',
        label: 'Tagihan Rumah Sakit',
        providerLabel: 'Layanan Rumah Sakit / Klinik (Simulasi)',
        inputLabel: 'Nomor Rekam Medis / Invoice RS',
        placeholder: 'Contoh: RS-PLG-20260412',
        minLength: 6,
        defaultId: 'RS-PLG-20260412',
        sampleCustomer: 'Pasien Rawat Jalan',
        period: 'Tagihan Perawatan',
        defaultAmount: 1_250_000,
        adminFee: 2_500,
      },
      {
        id: 'kesehatan-lain',
        label: 'Layanan Kesehatan Lainnya',
        providerLabel: 'Laboratorium / Apotek Mitra (Simulasi)',
        inputLabel: 'Kode Tagihan Kesehatan',
        placeholder: 'Contoh: KES-884021',
        minLength: 6,
        defaultId: 'KES-884021',
        sampleCustomer: 'Pemeriksaan Laboratorium',
        period: 'Desember 2026',
        defaultAmount: 320_000,
        adminFee: 2_500,
      },
    ],
  },
  {
    id: 'pajak',
    label: 'Pajak',
    icon: Landmark,
    services: [
      {
        id: 'pbb',
        label: 'PBB',
        providerLabel: 'Pajak Bumi & Bangunan (Simulasi)',
        inputLabel: 'Nomor Objek Pajak (NOP)',
        placeholder: 'Contoh: 167104000100100120',
        minLength: 10,
        defaultId: '167104000100100120',
        sampleCustomer: 'Objek Pajak Kec. Kemuning',
        period: 'Tahun Pajak 2026',
        defaultAmount: 420_000,
        adminFee: 2_500,
      },
      {
        id: 'pajak-kendaraan',
        label: 'Pajak Kendaraan',
        providerLabel: 'Pajak Kendaraan Bermotor (Simulasi)',
        inputLabel: 'Kode Bayar / Nomor Polisi',
        placeholder: 'Contoh: BG1842ZP',
        minLength: 5,
        defaultId: 'BG1842ZP',
        sampleCustomer: 'Kendaraan Roda 4',
        period: 'Tahun Pajak 2026',
        defaultAmount: 680_000,
        adminFee: 2_500,
      },
      {
        id: 'pajak-lain',
        label: 'Pajak Lainnya',
        providerLabel: 'Pembayaran Pajak Daerah/Pusat (Simulasi)',
        inputLabel: 'Kode Billing Pajak',
        placeholder: 'Contoh: 029481726354120',
        minLength: 8,
        defaultId: '029481726354120',
        sampleCustomer: 'Wajib Pajak Terdaftar',
        period: 'Masa Pajak Berjalan',
        defaultAmount: 500_000,
        adminFee: 2_500,
      },
    ],
  },
  {
    id: 'listrik',
    label: 'Listrik',
    icon: Zap,
    services: [
      {
        id: 'pln-token',
        label: 'Token Listrik Prabayar',
        providerLabel: 'Listrik Prabayar (Simulasi)',
        inputLabel: 'Nomor Meter / IDPEL',
        placeholder: 'Contoh: 521048829103',
        minLength: 10,
        defaultId: '521048829103',
        sampleCustomer: 'Kedai Kopi Sagi (R1 / 2200 VA)',
        period: 'Token Prabayar',
        defaultAmount: 200_000,
        adminFee: 2_500,
      },
      {
        id: 'pln-pasca',
        label: 'Tagihan Listrik Pascabayar',
        providerLabel: 'Listrik Pascabayar (Simulasi)',
        inputLabel: 'ID Pelanggan PLN (12 Digit)',
        placeholder: 'Contoh: 521048829103',
        minLength: 10,
        defaultId: '521048829103',
        sampleCustomer: 'Kedai Kopi Sagi (R1 / 2200 VA)',
        period: 'Desember 2026',
        defaultAmount: 450_000,
        adminFee: 2_500,
      },
    ],
  },
  {
    id: 'air',
    label: 'Air',
    icon: Droplets,
    services: [
      {
        id: 'pdam',
        label: 'PDAM',
        providerLabel: 'Air Bersih Daerah / PDAM (Simulasi)',
        inputLabel: 'Nomor Sambungan / Pelanggan PDAM',
        placeholder: 'Contoh: 167100294812',
        minLength: 6,
        defaultId: '167100294812',
        sampleCustomer: 'Rian Dwi Efendi (Zona Sekip)',
        period: 'Desember 2026',
        defaultAmount: 185_000,
        adminFee: 2_500,
      },
    ],
  },
  {
    id: 'internet',
    label: 'Internet & Telepon',
    icon: Wifi,
    services: [
      {
        id: 'internet-rumah',
        label: 'Internet Rumah',
        providerLabel: 'Layanan Internet Fiber (Simulasi)',
        inputLabel: 'ID Pelanggan Internet',
        placeholder: 'Contoh: 122849201928',
        minLength: 6,
        defaultId: '122849201928',
        sampleCustomer: 'Paket Fiber 50 Mbps',
        period: 'Desember 2026',
        defaultAmount: 350_000,
        adminFee: 2_500,
      },
      {
        id: 'telepon',
        label: 'Telepon',
        providerLabel: 'Telepon Pascabayar (Simulasi)',
        inputLabel: 'Nomor Telepon',
        placeholder: 'Contoh: 0711352910',
        minLength: 8,
        defaultId: '0711352910',
        sampleCustomer: 'Kantor Usaha Sekip',
        period: 'Desember 2026',
        defaultAmount: 145_000,
        adminFee: 2_500,
      },
      {
        id: 'paket-lain',
        label: 'Paket Layanan Lainnya',
        providerLabel: 'TV Kabel & Bundling (Simulasi)',
        inputLabel: 'ID Pelanggan Layanan',
        placeholder: 'Contoh: NET-992014',
        minLength: 6,
        defaultId: 'NET-992014',
        sampleCustomer: 'Pelanggan Paket Bundling',
        period: 'Desember 2026',
        defaultAmount: 250_000,
        adminFee: 2_500,
      },
    ],
  },
  {
    id: 'asuransi',
    label: 'Asuransi',
    icon: Shield,
    services: [
      {
        id: 'premi-asuransi',
        label: 'Pembayaran Premi Asuransi',
        providerLabel: 'Asuransi Jiwa & Kesehatan (Simulasi)',
        inputLabel: 'Nomor Polis / VA Asuransi',
        placeholder: 'Contoh: POL-88401928',
        minLength: 6,
        defaultId: 'POL-88401928',
        sampleCustomer: 'Polis Perlindungan Keluarga',
        period: 'Premi Desember 2026',
        defaultAmount: 550_000,
        adminFee: 2_500,
      },
    ],
  },
  {
    id: 'lainnya',
    label: 'Lainnya',
    icon: Receipt,
    services: [
      {
        id: 'tagihan-umum',
        label: 'Pembayaran Lainnya',
        providerLabel: 'Tagihan Multi-Biller (Simulasi)',
        inputLabel: 'Kode Pembayaran / Referensi',
        placeholder: 'Contoh: PAY-2026-0192',
        minLength: 6,
        defaultId: 'PAY-2026-0192',
        sampleCustomer: 'Tagihan Layanan Terdaftar',
        period: 'Periode Berjalan',
        defaultAmount: 175_000,
        adminFee: 2_500,
      },
    ],
  },
];

const KEYPAD_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'CLEAR', '0', 'BACKSPACE'];

export default function BillsForm({ activeAccount, onExecuteTransaction }) {
  const autoCategory = activeAccount.productName === 'SAGI Simpan' ? 'Pribadi' : 'Usaha';

  const [categoryId, setCategoryId] = useState(BILL_CATEGORIES[0].id);
  const [serviceId, setServiceId] = useState(BILL_CATEGORIES[0].services[0].id);
  const [customerNumber, setCustomerNumber] = useState(BILL_CATEGORIES[0].services[0].defaultId);
  const [amount, setAmount] = useState(BILL_CATEGORIES[0].services[0].defaultAmount);

  // Tahapan: 'form' -> 'review' -> 'pin' -> 'processing' -> 'success'
  const [step, setStep] = useState('form');
  const [error, setError] = useState('');
  const [pin, setPin] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastReceipt, setLastReceipt] = useState(null);
  const [idempotencyKey, setIdempotencyKey] = useState('');

  const processTimerRef = useRef(null);
  const submitLockRef = useRef(false);

  const selectedCategory =
    BILL_CATEGORIES.find((c) => c.id === categoryId) ?? BILL_CATEGORIES[0];
  const selectedService =
    selectedCategory.services.find((s) => s.id === serviceId) ?? selectedCategory.services[0];

  useEffect(() => {
    return () => {
      if (processTimerRef.current) window.clearTimeout(processTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (step !== 'pin') return undefined;
    function handleKeyDown(e) {
      if (/^\d$/.test(e.key)) {
        e.preventDefault();
        setPin((prev) => (prev.length < 6 ? `${prev}${e.key}` : prev));
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        setPin((prev) => prev.slice(0, -1));
      } else if (e.key === 'Delete') {
        e.preventDefault();
        setPin('');
      } else if (e.key === 'Escape') {
        e.preventDefault();
        setPin('');
        setStep('review');
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [step]);

  function handleSelectCategory(nextCatId) {
    const foundCat = BILL_CATEGORIES.find((c) => c.id === nextCatId) ?? BILL_CATEGORIES[0];
    const firstService = foundCat.services[0];
    setCategoryId(foundCat.id);
    setServiceId(firstService.id);
    setCustomerNumber(firstService.defaultId);
    setAmount(firstService.defaultAmount);
    setError('');
  }

  function handleSelectService(nextServiceId) {
    const foundSvc =
      selectedCategory.services.find((s) => s.id === nextServiceId) ??
      selectedCategory.services[0];
    setServiceId(foundSvc.id);
    setCustomerNumber(foundSvc.defaultId);
    setAmount(foundSvc.defaultAmount);
    setError('');
  }

  function handleAmountChange(e) {
    const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
    setAmount(digits === '' ? 0 : Number(digits));
  }

  function handleCheckBill(e) {
    e.preventDefault();
    const trimmed = customerNumber.trim();
    if (trimmed.length < selectedService.minLength) {
      setError(
        `${selectedService.inputLabel} minimal ${selectedService.minLength} karakter.`
      );
      return;
    }
    const numericAmount = Number(amount) || 0;
    if (numericAmount < 10_000) {
      setError('Nominal pembayaran tagihan minimal Rp 10.000.');
      return;
    }
    if (numericAmount + selectedService.adminFee > activeAccount.balance) {
      setError(
        `Saldo ${activeAccount.productName} tidak mencukupi. Saldo tersedia ${formatRupiah(
          activeAccount.balance
        )}.`
      );
      return;
    }
    setError('');
    setStep('review');
  }

  function handleOpenPin() {
    setError('');
    setPin('');
    setIdempotencyKey(`BILL-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`);
    setStep('pin');
  }

  function handleKeypadPress(key) {
    if (isSubmitting) return;
    if (key === 'CLEAR') {
      setPin('');
      return;
    }
    if (key === 'BACKSPACE') {
      setPin((prev) => prev.slice(0, -1));
      return;
    }
    setPin((prev) => (prev.length < 6 ? `${prev}${key}` : prev));
  }

  function handleConfirmPayment() {
    if (pin.length !== 6 || isSubmitting || submitLockRef.current) return;

    submitLockRef.current = true;
    setIsSubmitting(true);
    setError('');
    setPin('');
    setStep('processing');

    const payload = {
      idempotencyKey,
      serviceType: 'Pembayaran Tagihan',
      filterGroup: 'tagihan',
      description: `${selectedCategory.label} • ${selectedService.label} (${customerNumber.trim()})`,
      category: autoCategory,
      amount: Number(amount) || 0,
      adminFee: selectedService.adminFee,
      status: 'Berhasil',
      note: `${selectedService.sampleCustomer} • ${selectedService.period} • Sumber: ${activeAccount.productName}`,
    };

    processTimerRef.current = window.setTimeout(() => {
      try {
        const res = onExecuteTransaction(payload);
        setPin('');

        if (!res.ok) {
          setError(res.error);
          setStep('review');
          return;
        }

        setLastReceipt(res.receipt);
        setStep('success');
      } finally {
        submitLockRef.current = false;
        setIsSubmitting(false);
      }
    }, 600);
  }

  function handleResetToForm() {
    setPin('');
    setError('');
    setLastReceipt(null);
    setIdempotencyKey('');
    setStep('form');
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-sagi-brown-900">
            Pembayaran Tagihan
          </h2>
          <p className="text-xs sm:text-sm text-sagi-brown-600">
            Pilih kategori, periksa rincian tagihan simulasi, lalu konfirmasi pembayaran.
          </p>
        </div>
        <span className="rounded-full bg-sagi-sand px-3 py-1 text-[11px] font-bold text-sagi-brown-800">
          Admin {formatRupiah(selectedService.adminFee)}
        </span>
      </div>

      {/* LANGKAH 1: PILIH KATEGORI, LAYANAN, & NOMOR IDENTITAS */}
      {step === 'form' && (
        <form onSubmit={handleCheckBill} className="space-y-5 animate-sagi-fade-in">
          {/* Grid 8 Kategori Pembayaran */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-sagi-brown-800">1. Kategori Pembayaran</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {BILL_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const active = cat.id === categoryId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategory(cat.id)}
                    className={[
                      'sagi-btn-press flex items-center gap-2.5 rounded-2xl p-3 text-left transition-all cursor-pointer border',
                      active
                        ? 'bg-sagi-brown-900 text-white border-sagi-brown-900 shadow-sm'
                        : 'bg-sagi-cream-soft text-sagi-brown-900 border-sagi-border hover:bg-sagi-sand/60',
                    ].join(' ')}
                  >
                    <span
                      className={[
                        'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl',
                        active
                          ? 'bg-white/15 text-sagi-gold-400'
                          : 'bg-white text-sagi-gold-600 border border-sagi-border',
                      ].join(' ')}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-xs font-bold leading-tight">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pilihan Jenis Layanan / Penyedia */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-sagi-brown-800">
              2. Jenis Layanan ({selectedCategory.label})
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedCategory.services.map((svc) => {
                const active = svc.id === selectedService.id;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => handleSelectService(svc.id)}
                    className={[
                      'sagi-btn-press rounded-xl px-3.5 py-2 text-xs font-bold border transition-colors cursor-pointer',
                      active
                        ? 'bg-sagi-gold-500 text-sagi-brown-950 border-sagi-gold-500'
                        : 'bg-white text-sagi-brown-800 border-sagi-border hover:bg-sagi-cream-soft',
                    ].join(' ')}
                  >
                    {svc.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Input Identitas Tagihan & Nominal Simulasi */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="bill-customer-id"
                className="block text-xs font-bold text-sagi-brown-800 mb-1.5"
              >
                3. {selectedService.inputLabel} *
              </label>
              <input
                id="bill-customer-id"
                type="text"
                required
                value={customerNumber}
                onChange={(e) => setCustomerNumber(e.target.value)}
                placeholder={selectedService.placeholder}
                className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm font-mono font-semibold text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
              />
            </div>

            <div>
              <label
                htmlFor="bill-amount-input"
                className="block text-xs font-bold text-sagi-brown-800 mb-1.5"
              >
                Nominal Tagihan (Simulasi) *
              </label>
              <div className="flex items-center gap-2 rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-sagi-gold-500">
                <span className="text-sm font-extrabold text-sagi-gold-600">Rp</span>
                <input
                  id="bill-amount-input"
                  type="text"
                  inputMode="numeric"
                  value={amount === 0 ? '' : formatNumberID(amount)}
                  onChange={handleAmountChange}
                  className="w-full bg-transparent text-base font-extrabold text-sagi-brown-900 tabular-nums focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-sagi-cream-soft border border-sagi-border px-4 py-2.5 text-xs">
            <span className="text-sagi-brown-600">Rekening Sumber</span>
            <span className="font-bold text-sagi-brown-900">
              {activeAccount.productName} ({activeAccount.accountNumber})
            </span>
          </div>

          {error && (
            <p className="rounded-xl bg-sagi-danger-bg border border-sagi-danger/25 px-3.5 py-2.5 text-xs font-semibold text-sagi-danger">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="sagi-btn-press w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white font-bold text-sm py-3.5 px-5 cursor-pointer"
          >
            Periksa Detail Tagihan
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      )}

      {/* LANGKAH 2: DETAIL TAGIHAN SIMULASI */}
      {(step === 'review' || step === 'pin') && (
        <div className="animate-sagi-scale-in rounded-3xl bg-sagi-cream-soft border border-sagi-border p-5 sm:p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-block rounded-full bg-sagi-gold-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sagi-gold-600">
                Detail Tagihan Simulasi
              </span>
              <h3 className="mt-1 text-lg font-extrabold text-sagi-brown-900">
                {selectedService.label}
              </h3>
              <p className="text-xs text-sagi-brown-600">{selectedService.providerLabel}</p>
            </div>
            <ShieldCheck className="h-6 w-6 text-sagi-gold-600 shrink-0" />
          </div>

          <dl className="divide-y divide-sagi-border rounded-2xl bg-white border border-sagi-border px-4 text-xs sm:text-sm">
            <div className="py-3 flex justify-between gap-3">
              <dt className="text-sagi-brown-600">{selectedService.inputLabel}</dt>
              <dd className="font-mono font-bold text-sagi-brown-900">{customerNumber.trim()}</dd>
            </div>
            <div className="py-3 flex justify-between gap-3">
              <dt className="text-sagi-brown-600">Nama Pelanggan (Simulasi)</dt>
              <dd className="font-bold text-sagi-brown-900 text-right">
                {selectedService.sampleCustomer}
              </dd>
            </div>
            <div className="py-3 flex justify-between gap-3">
              <dt className="text-sagi-brown-600">Periode Tagihan</dt>
              <dd className="font-semibold text-sagi-brown-900">{selectedService.period}</dd>
            </div>
            <div className="py-3 flex justify-between gap-3">
              <dt className="text-sagi-brown-600">Sumber Rekening</dt>
              <dd className="font-bold text-sagi-brown-900 text-right">
                {activeAccount.productName} ({activeAccount.accountNumber})
              </dd>
            </div>
            <div className="py-3 flex justify-between gap-3">
              <dt className="text-sagi-brown-600">Nominal Tagihan</dt>
              <dd className="font-bold text-sagi-brown-900 tabular-nums">
                {formatRupiah(amount)}
              </dd>
            </div>
            <div className="py-3 flex justify-between gap-3">
              <dt className="text-sagi-brown-600">Biaya Administrasi</dt>
              <dd className="font-bold text-sagi-brown-900 tabular-nums">
                {formatRupiah(selectedService.adminFee)}
              </dd>
            </div>
            <div className="py-3.5 flex justify-between gap-3">
              <dt className="font-extrabold text-sagi-brown-900">Total Pembayaran</dt>
              <dd className="text-base font-extrabold text-sagi-gold-600 tabular-nums">
                {formatRupiah((Number(amount) || 0) + selectedService.adminFee)}
              </dd>
            </div>
          </dl>

          <div className="flex items-start gap-2 text-[11px] text-sagi-brown-600">
            <Info className="h-4 w-4 shrink-0 text-sagi-gold-600 mt-0.5" />
            <span>
              Rincian di atas merupakan simulasi akademik BANK SAGI dan tidak terhubung secara
              resmi dengan penyedia layanan terkait.
            </span>
          </div>

          {error && (
            <p className="rounded-xl bg-sagi-danger-bg border border-sagi-danger/25 px-3.5 py-2.5 text-xs font-semibold text-sagi-danger">
              {error}
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => {
                setError('');
                setStep('form');
              }}
              className="sagi-btn-press inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-sagi-sand text-sagi-brown-900 border border-sagi-border font-semibold text-sm px-4 py-3 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Ubah Data
            </button>
            <button
              type="button"
              onClick={handleOpenPin}
              className="sagi-btn-press flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white font-bold text-sm px-5 py-3 cursor-pointer"
            >
              Bayar Tagihan
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* LANGKAH 3: PROSES SINGKAT */}
      {step === 'processing' && (
        <div className="animate-sagi-fade-in rounded-3xl bg-sagi-cream-soft border border-sagi-border p-10 text-center space-y-3">
          <div className="mx-auto h-12 w-12 rounded-2xl bg-sagi-brown-900 text-sagi-gold-400 flex items-center justify-center">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
          <h3 className="text-lg font-extrabold text-sagi-brown-900">
            Memproses Pembayaran Tagihan...
          </h3>
          <p className="text-xs text-sagi-brown-600">
            Mohon tunggu sebentar, transaksi simulasi sedang diselesaikan.
          </p>
        </div>
      )}

      {/* LANGKAH 4: BUKTI TRANSAKSI BERHASIL */}
      {step === 'success' && lastReceipt && (
        <div className="animate-sagi-scale-in rounded-3xl bg-sagi-success-bg border border-sagi-success/25 p-6 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5 text-sagi-success">
              <CheckCircle2 className="h-6 w-6 shrink-0" />
              <div>
                <h3 className="font-extrabold text-base sm:text-lg text-sagi-brown-900">
                  Pembayaran Tagihan Berhasil
                </h3>
                <p className="text-xs text-sagi-brown-700">{lastReceipt.id}</p>
              </div>
            </div>
            <span className="rounded-full bg-white border border-sagi-success/30 px-3 py-1 text-[11px] font-bold text-sagi-success">
              {lastReceipt.status}
            </span>
          </div>

          <dl className="divide-y divide-sagi-border rounded-2xl bg-white border border-sagi-border px-4 text-xs sm:text-sm">
            <div className="py-2.5 flex justify-between gap-3">
              <dt className="text-sagi-brown-600">Jenis Pembayaran</dt>
              <dd className="font-bold text-sagi-brown-900 text-right">
                {selectedCategory.label} • {selectedService.label}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-3">
              <dt className="text-sagi-brown-600">{selectedService.inputLabel}</dt>
              <dd className="font-mono font-bold text-sagi-brown-900">{customerNumber.trim()}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-3">
              <dt className="text-sagi-brown-600">Sumber Rekening</dt>
              <dd className="font-bold text-sagi-brown-900 text-right">
                {activeAccount.productName} ({activeAccount.accountNumber})
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-3">
              <dt className="text-sagi-brown-600">Total Pembayaran</dt>
              <dd className="font-extrabold text-sagi-gold-600 tabular-nums">
                {formatRupiah(lastReceipt.amount + lastReceipt.adminFee)}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-3">
              <dt className="text-sagi-brown-600">Waktu Transaksi</dt>
              <dd className="font-semibold text-sagi-brown-900 text-right">
                {lastReceipt.dateLabel || formatDateTimeID(new Date())}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-3">
              <dt className="text-sagi-brown-600">Sisa Saldo Rekening</dt>
              <dd className="font-extrabold text-sagi-brown-900 tabular-nums">
                {formatRupiah(lastReceipt.balanceAfter ?? activeAccount.balance)}
              </dd>
            </div>
          </dl>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('riwayat-transaksi');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="sagi-btn-press inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-sagi-sand text-sagi-brown-900 border border-sagi-border font-bold text-xs sm:text-sm px-4 py-3 cursor-pointer"
            >
              <History className="h-4 w-4 text-sagi-gold-600" />
              Lihat Riwayat Transaksi
            </button>
            <button
              type="button"
              onClick={handleResetToForm}
              className="sagi-btn-press flex-1 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white cursor-pointer"
            >
              Bayar Tagihan Lainnya
            </button>
          </div>
        </div>
      )}

      {/* BOTTOM SHEET PIN 6 DIGIT SIMULASI */}
      {step === 'pin' && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget && !isSubmitting) {
              setPin('');
              setStep('review');
            }
          }}
          className="animate-sagi-fade-in fixed inset-0 z-50 flex items-end justify-center bg-black/45 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="bills-pin-sheet-title"
        >
          <div className="animate-sagi-slide-up w-full max-w-md rounded-t-3xl bg-white border-t border-x border-sagi-border shadow-sagi-elevated px-5 pt-3 pb-6 sm:px-6 space-y-4">
            <div className="relative flex items-center justify-center pt-1">
              <div className="h-1.5 w-10 rounded-full bg-sagi-sand-dark" />
              <button
                type="button"
                onClick={() => {
                  if (!isSubmitting) {
                    setPin('');
                    setStep('review');
                  }
                }}
                aria-label="Tutup panel PIN"
                className="absolute right-0 top-0 p-1.5 rounded-full text-sagi-brown-500 hover:text-sagi-brown-900 hover:bg-sagi-sand/70 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="text-center space-y-1">
              <h3 id="bills-pin-sheet-title" className="text-lg font-extrabold text-sagi-brown-900">
                Masukkan PIN
              </h3>
              <p className="text-xs text-sagi-brown-600">
                Masukkan 6 digit PIN simulasi untuk menyelesaikan pembayaran tagihan
              </p>
              <p className="text-[11px] font-bold text-sagi-gold-600 tabular-nums">
                {selectedService.label} •{' '}
                {formatRupiah((Number(amount) || 0) + selectedService.adminFee)}
              </p>
            </div>

            <div className="flex items-center justify-center gap-3.5 py-2" aria-label="Indikator PIN">
              {Array.from({ length: 6 }).map((_, idx) => (
                <span
                  key={idx}
                  className={[
                    'h-3.5 w-3.5 rounded-full transition-all duration-150',
                    idx < pin.length ? 'bg-sagi-brown-900 scale-115' : 'bg-sagi-sand-dark/65',
                  ].join(' ')}
                />
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2.5 max-w-xs mx-auto">
              {KEYPAD_KEYS.map((key) => {
                if (key === 'CLEAR') {
                  return (
                    <button
                      key={key}
                      type="button"
                      disabled={pin.length === 0 || isSubmitting}
                      onClick={() => handleKeypadPress('CLEAR')}
                      className="sagi-btn-press rounded-2xl bg-sagi-cream-soft hover:bg-sagi-sand active:scale-95 py-3.5 text-xs font-bold text-sagi-brown-700 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Hapus Semua
                    </button>
                  );
                }
                if (key === 'BACKSPACE') {
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-label="Hapus satu digit"
                      disabled={pin.length === 0 || isSubmitting}
                      onClick={() => handleKeypadPress('BACKSPACE')}
                      className="sagi-btn-press rounded-2xl bg-sagi-cream-soft hover:bg-sagi-sand active:scale-95 py-3.5 flex items-center justify-center text-sagi-brown-900 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      <Delete className="h-5 w-5" />
                    </button>
                  );
                }
                return (
                  <button
                    key={key}
                    type="button"
                    disabled={pin.length >= 6 || isSubmitting}
                    onClick={() => handleKeypadPress(key)}
                    className="sagi-btn-press rounded-2xl bg-sagi-cream-soft hover:bg-sagi-gold-100/80 active:scale-95 border border-sagi-border/70 py-3.5 text-lg font-extrabold text-sagi-brown-900 tabular-nums cursor-pointer disabled:opacity-50"
                  >
                    {key}
                  </button>
                );
              })}
            </div>

            <div className="pt-1 space-y-2">
              <button
                type="button"
                disabled={pin.length !== 6 || isSubmitting}
                onClick={handleConfirmPayment}
                className="sagi-btn-press w-full rounded-2xl bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white font-bold text-sm py-3.5 px-5 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
              >
                Konfirmasi Pembayaran
              </button>
              <p className="text-center text-[10px] text-sagi-brown-500">
                Simulasi akademik: kombinasi 6 angka apa saja diterima (jangan gunakan PIN asli).
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
