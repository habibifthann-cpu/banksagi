import { useCallback, useEffect, useRef, useState } from 'react';
import jsQR from 'jsqr';
import QRCode from 'qrcode';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  Clock,
  Delete,
  History,
  Info,
  Loader2,
  QrCode,
  RefreshCw,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Store,
  X,
} from 'lucide-react';
import { formatDateTimeID, formatRupiah } from '../../utils/formatters';

const DEMO_MERCHANTS = [
  {
    id: 'wkn',
    merchantName: 'Warung Kopi Nusantara',
    amount: 85_000,
    note: 'Pembayaran QRIS simulasi',
  },
  {
    id: 'tbk',
    merchantName: 'Toko Bahan Kue Palembang',
    amount: 145_000,
    note: 'Belanja operasional UMKM',
  },
  {
    id: 'kps',
    merchantName: 'Kedai Pempek Sekip',
    amount: 50_000,
    note: 'Pembayaran konsumsi',
  },
];

const CASHIER_DEMO = {
  merchantName: 'Alfamart Sekip (Simulasi Kasir)',
  amount: 42_500,
  note: 'Simulasi pembayaran QR nasabah di kasir',
};

const QR_TTL_SECONDS = 300;
const KEYPAD_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'CLEAR', '0', 'BACKSPACE'];

function maskAccountNumber(accountNumber) {
  const digits = String(accountNumber || '').replace(/\D/g, '');
  if (digits.length <= 4) return accountNumber;
  return `•••• •••• ${digits.slice(-4)}`;
}

function formatCountdown(totalSeconds) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

/**
 * Mengurai payload QR yang terbaca oleh kamera.
 * Jika QR bukan format merchant terstruktur, gunakan data transaksi contoh berlabel simulasi.
 */
function parseScannedQr(rawValue) {
  const cleaned = String(rawValue || '').trim();
  if (!cleaned) {
    return {
      merchantName: 'Merchant QR Simulasi',
      amount: 50_000,
      isSimulatedFallback: true,
      summaryLabel: 'Data transaksi contoh (simulasi)',
    };
  }

  // Format standar QRIS / EMVCo (diawali 000201)
  if (cleaned.startsWith('000201')) {
    let idx = 0;
    let merchant = '';
    let amount = 0;

    while (idx + 4 <= cleaned.length) {
      const tag = cleaned.slice(idx, idx + 2);
      const len = Number(cleaned.slice(idx + 2, idx + 4));
      if (!Number.isFinite(len) || len < 0 || idx + 4 + len > cleaned.length) break;
      const val = cleaned.slice(idx + 4, idx + 4 + len);
      if (tag === '59' && val.trim()) merchant = val.trim();
      if (tag === '54') {
        const parsedAmt = Math.round(Number(val));
        if (Number.isFinite(parsedAmt) && parsedAmt >= 1_000) amount = parsedAmt;
      }
      idx += 4 + len;
    }

    if (merchant) {
      return {
        merchantName: merchant,
        amount: amount || 50_000,
        isSimulatedFallback: !amount,
        summaryLabel: amount
          ? 'Data merchant & nominal terbaca dari QR (Simulasi)'
          : 'Nama merchant terbaca; nominal menggunakan contoh simulasi',
      };
    }
  }

  // Format JSON internal/simulasi
  if (cleaned.startsWith('{') && cleaned.endsWith('}')) {
    try {
      const parsed = JSON.parse(cleaned);
      const merchant = String(parsed.merchantName || parsed.merchant || parsed.name || '').trim();
      const parsedAmt = Math.round(Number(parsed.amount || parsed.nominal || 0));
      if (merchant) {
        return {
          merchantName: merchant,
          amount: parsedAmt >= 1_000 ? parsedAmt : 50_000,
          isSimulatedFallback: parsedAmt < 1_000,
          summaryLabel: 'Data transaksi simulasi terbaca dari QR',
        };
      }
    } catch {
      // Lanjutkan ke fallback
    }
  }

  // Kode QR sembarang -> gunakan data transaksi contoh yang jelas berlabel simulasi
  return {
    merchantName: 'Merchant QR Simulasi',
    amount: 50_000,
    isSimulatedFallback: true,
    summaryLabel: 'QR terbaca • menggunakan data transaksi contoh (simulasi)',
  };
}

export default function QrisForm({ activeAccount, onExecuteTransaction }) {
  const defaultCategory = activeAccount.productName === 'SAGI Simpan' ? 'Pribadi' : 'Usaha';
  const maskedAccount = maskAccountNumber(activeAccount.accountNumber);

  // Dua mode utama: 'scan' (default) dan 'show'
  const [activeTab, setActiveTab] = useState('scan');

  // Alur Scan QRIS: 'camera' | 'detail' | 'pin' | 'processing' | 'success'
  const [scanStep, setScanStep] = useState('camera');
  const [merchantName, setMerchantName] = useState(DEMO_MERCHANTS[0].merchantName);
  const [amount, setAmount] = useState(DEMO_MERCHANTS[0].amount);
  const [category, setCategory] = useState(defaultCategory);
  const [note, setNote] = useState(DEMO_MERCHANTS[0].note);
  const [summaryNote, setSummaryNote] = useState('Simulasi pembayaran QRIS BANK SAGI');
  const [error, setError] = useState('');
  const [idempotencyKey, setIdempotencyKey] = useState('');

  // PIN 6 digit (hanya di state sementara, tidak pernah disimpan)
  const [pin, setPin] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lastReceipt, setLastReceipt] = useState(null);

  // Kamera scanner state
  const [cameraStatus, setCameraStatus] = useState('initializing'); // 'initializing' | 'active' | 'unavailable'
  const [cameraMessage, setCameraMessage] = useState('');
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const scanTimerRef = useRef(null);
  const processTimerRef = useRef(null);
  const submitLockRef = useRef(false);

  // Mode Tampilkan QRIS state
  const [qrTokenNonce, setQrTokenNonce] = useState(() => Date.now());
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [qrSecondsLeft, setQrSecondsLeft] = useState(QR_TTL_SECONDS);
  const [cashierStatus, setCashierStatus] = useState('idle'); // 'idle' | 'processing' | 'success'
  const [cashierReceipt, setCashierReceipt] = useState(null);
  const [cashierError, setCashierError] = useState('');

  const stopCamera = useCallback(() => {
    if (scanTimerRef.current) {
      window.clearInterval(scanTimerRef.current);
      scanTimerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  const handleDetectedQr = useCallback(
    (rawValue) => {
      const parsed = parseScannedQr(rawValue);
      stopCamera();
      setError('');
      setPin('');
      setMerchantName(parsed.merchantName);
      setAmount(parsed.amount);
      setCategory(defaultCategory);
      setNote('Pembayaran QRIS simulasi');
      setSummaryNote(parsed.summaryLabel);
      setScanStep('detail');
    },
    [defaultCategory, stopCamera]
  );

  const startCamera = useCallback(async () => {
    stopCamera();
    setCameraMessage('');
    setCameraStatus('initializing');

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraStatus('unavailable');
      setCameraMessage('Perangkat atau browser tidak mendukung akses kamera. Gunakan Simulasi Scan.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      });

      streamRef.current = stream;
      setCameraStatus('active');

      window.requestAnimationFrame(async () => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          try {
            await videoRef.current.play();
          } catch {
            // Abaikan jika browser menunda autoplay
          }
        }
      });

      scanTimerRef.current = window.setInterval(() => {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (!video || !canvas || video.readyState < 2 || !video.videoWidth || !video.videoHeight) {
          return;
        }

        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;

        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const decoded = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: 'dontInvert',
        });

        if (decoded && decoded.data) {
          handleDetectedQr(decoded.data);
        }
      }, 220);
    } catch {
      stopCamera();
      setCameraStatus('unavailable');
      setCameraMessage(
        'Izin kamera tidak diberikan atau kamera tidak tersedia. Gunakan Simulasi Scan di bawah.'
      );
    }
  }, [handleDetectedQr, stopCamera]);

  // Aktifkan kamera otomatis saat masuk tab Scan QRIS di langkah kamera; hentikan saat pindah/keluar
  useEffect(() => {
    if (activeTab === 'scan' && scanStep === 'camera') {
      startCamera();
    } else {
      stopCamera();
    }
    return () => {
      stopCamera();
    };
  }, [activeTab, scanStep, startCamera, stopCamera]);

  // Bersihkan timer proses saat unmount
  useEffect(() => {
    return () => {
      if (processTimerRef.current) {
        window.clearTimeout(processTimerRef.current);
      }
    };
  }, []);

  // Generate QR code yang benar-benar dapat dipindai pada tab Tampilkan QRIS
  useEffect(() => {
    let active = true;
    const payload = JSON.stringify({
      issuer: 'BANK_SAGI_DEMO',
      holder: activeAccount.ownerName,
      accountRef: maskedAccount,
      token: qrTokenNonce,
    });

    QRCode.toDataURL(payload, {
      width: 280,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#1D0F07',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [activeAccount.ownerName, maskedAccount, qrTokenNonce]);

  // Hitung mundur status QR simulasi pada tab Tampilkan QRIS
  useEffect(() => {
    if (activeTab !== 'show') return undefined;
    const timer = window.setInterval(() => {
      setQrSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeTab]);

  // Dukungan keyboard angka saat bottom sheet PIN terbuka
  useEffect(() => {
    if (activeTab !== 'scan' || scanStep !== 'pin') return undefined;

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
        setScanStep('detail');
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, scanStep]);

  function handleTabChange(nextTab) {
    setActiveTab(nextTab);
    setError('');
    setPin('');
    if (nextTab === 'show') {
      stopCamera();
      setCashierError('');
    }
  }

  function handleSimulateScan(demoItem = DEMO_MERCHANTS[0]) {
    stopCamera();
    setError('');
    setPin('');
    setMerchantName(demoItem.merchantName);
    setAmount(demoItem.amount);
    setCategory(defaultCategory);
    setNote(demoItem.note);
    setSummaryNote('Transaksi contoh (simulasi scan QRIS)');
    setScanStep('detail');
  }

  function handleOpenPinSheet() {
    if (amount > activeAccount.balance) {
      setError(`Saldo tidak mencukupi. Saldo tersedia ${formatRupiah(activeAccount.balance)}.`);
      return;
    }
    setError('');
    setPin('');
    setIdempotencyKey(`QRIS-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`);
    setScanStep('pin');
  }

  function handleClosePinSheet() {
    if (isSubmitting) return;
    setPin('');
    setScanStep('detail');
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

  function handleConfirmPinPayment() {
    if (pin.length !== 6 || isSubmitting || submitLockRef.current) return;

    submitLockRef.current = true;
    setIsSubmitting(true);
    setError('');
    // Segera kosongkan PIN dari state
    setPin('');
    setScanStep('processing');

    const payload = {
      idempotencyKey,
      serviceType: 'Bayar QRIS',
      filterGroup: 'qris',
      description: `${merchantName} (QRIS)`,
      category,
      amount,
      adminFee: 0,
      status: 'Berhasil',
      note,
    };

    processTimerRef.current = window.setTimeout(() => {
      try {
        const res = onExecuteTransaction(payload);
        setPin('');

        if (!res.ok) {
          setError(res.error);
          setScanStep('detail');
          return;
        }

        setLastReceipt(res.receipt);
        setScanStep('success');
      } finally {
        submitLockRef.current = false;
        setIsSubmitting(false);
      }
    }, 650);
  }

  function handleFinishSuccess() {
    setPin('');
    setError('');
    setLastReceipt(null);
    setIdempotencyKey('');
    setScanStep('camera');
  }

  function handleScrollToHistory() {
    const target = document.getElementById('riwayat-transaksi');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleRefreshCustomerQr() {
    setQrTokenNonce(Date.now());
    setQrSecondsLeft(QR_TTL_SECONDS);
    setCashierStatus('idle');
    setCashierReceipt(null);
    setCashierError('');
  }

  function handleSimulateCashierPayment() {
    if (cashierStatus === 'processing' || submitLockRef.current) return;
    if (qrSecondsLeft === 0) {
      setCashierError('QR simulasi telah kedaluwarsa. Tekan "Perbarui QR" terlebih dahulu.');
      return;
    }
    if (CASHIER_DEMO.amount > activeAccount.balance) {
      setCashierError(`Saldo tidak mencukupi. Saldo tersedia ${formatRupiah(activeAccount.balance)}.`);
      return;
    }

    submitLockRef.current = true;
    setCashierError('');
    setCashierStatus('processing');
    const cashierKey = `QRIS-KASIR-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    processTimerRef.current = window.setTimeout(() => {
      try {
        const res = onExecuteTransaction({
          idempotencyKey: cashierKey,
          serviceType: 'Bayar QRIS',
          filterGroup: 'qris',
          description: `${CASHIER_DEMO.merchantName} (QRIS)`,
          category: defaultCategory,
          amount: CASHIER_DEMO.amount,
          adminFee: 0,
          status: 'Berhasil',
          note: CASHIER_DEMO.note,
        });

        if (!res.ok) {
          setCashierError(res.error);
          setCashierStatus('idle');
          return;
        }

        setCashierReceipt(res.receipt);
        setCashierStatus('success');
      } finally {
        submitLockRef.current = false;
      }
    }, 600);
  }

  return (
    <div className="space-y-5">
      {/* Header & 2 Tab Sederhana */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-sagi-brown-900">QRIS BANK SAGI</h2>
          <p className="text-xs sm:text-sm text-sagi-brown-600">
            {activeTab === 'scan'
              ? 'Pindai kode QR merchant atau tampilkan QR Anda di kasir.'
              : 'Tunjukkan kode QR simulasi Anda kepada kasir.'}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Mode QRIS"
          className="grid grid-cols-2 rounded-2xl bg-sagi-cream-soft border border-sagi-border p-1 sm:w-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'scan'}
            onClick={() => handleTabChange('scan')}
            className={[
              'inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer',
              activeTab === 'scan'
                ? 'bg-sagi-brown-900 text-white shadow-sm'
                : 'text-sagi-brown-700 hover:text-sagi-brown-900',
            ].join(' ')}
          >
            <ScanLine className="h-3.5 w-3.5" />
            Scan QRIS
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'show'}
            onClick={() => handleTabChange('show')}
            className={[
              'inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer',
              activeTab === 'show'
                ? 'bg-sagi-brown-900 text-white shadow-sm'
                : 'text-sagi-brown-700 hover:text-sagi-brown-900',
            ].join(' ')}
          >
            <QrCode className="h-3.5 w-3.5" />
            Tampilkan QRIS
          </button>
        </div>
      </div>

      {/* MODE 1: SCAN QRIS */}
      {activeTab === 'scan' && (
        <div className="space-y-4">
          {/* Tampilan Kamera (tetap tampil di atas saat detail atau bottom sheet PIN terbuka) */}
          {(scanStep === 'camera' || scanStep === 'detail' || scanStep === 'pin') && (
            <div className="rounded-3xl bg-sagi-brown-950 text-white overflow-hidden border border-sagi-border shadow-sagi-card">
              <div
                className={[
                  'relative w-full flex items-center justify-center bg-gradient-to-b from-[#241309] to-[#140A04] transition-all duration-300',
                  scanStep === 'camera' ? 'h-72 sm:h-80' : 'h-36 sm:h-40',
                ].join(' ')}
              >
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className={[
                    'absolute inset-0 h-full w-full object-cover transition-opacity duration-300',
                    cameraStatus === 'active' ? 'opacity-100' : 'opacity-0',
                  ].join(' ')}
                />
                <canvas ref={canvasRef} className="hidden" />

                {/* Overlay viewfinder */}
                <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center">
                  {cameraStatus === 'active' ? (
                    <>
                      <div
                        className={[
                          'relative rounded-2xl border-2 border-sagi-gold-400/80 shadow-[0_0_0_9999px_rgba(18,9,4,0.45)] overflow-hidden transition-all',
                          scanStep === 'camera' ? 'h-44 w-44 sm:h-48 sm:w-48' : 'h-24 w-24',
                        ].join(' ')}
                      >
                        {scanStep === 'camera' && (
                          <div className="animate-sagi-scan-line mx-2 mt-2 h-0.5 rounded-full bg-sagi-gold-400 shadow-[0_0_8px_#DFA443]" />
                        )}
                      </div>
                      {scanStep === 'camera' && (
                        <p className="mt-4 rounded-full bg-black/55 backdrop-blur-xs px-3.5 py-1 text-xs font-medium text-white">
                          Arahkan kamera ke kode QR untuk membayar
                        </p>
                      )}
                    </>
                  ) : (
                    <div className="max-w-xs space-y-2.5">
                      <div className="mx-auto h-12 w-12 rounded-2xl bg-white/10 flex items-center justify-center text-sagi-gold-400">
                        {cameraStatus === 'initializing' ? (
                          <Loader2 className="h-6 w-6 animate-spin" />
                        ) : (
                          <Camera className="h-6 w-6" />
                        )}
                      </div>
                      <p className="text-xs text-sagi-sand leading-relaxed">
                        {cameraStatus === 'initializing'
                          ? 'Menghubungkan ke kamera perangkat...'
                          : cameraMessage || 'Arahkan kamera ke kode QR untuk membayar'}
                      </p>
                      {cameraStatus === 'unavailable' && scanStep === 'camera' && (
                        <button
                          type="button"
                          onClick={startCamera}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 hover:bg-white/25 px-3.5 py-1.5 text-xs font-bold text-white cursor-pointer"
                        >
                          <Camera className="h-3.5 w-3.5 text-sagi-gold-400" />
                          Coba Aktifkan Kamera
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Aksi Simulasi Scan langsung di bawah viewfinder tanpa mengetik kode QR */}
              {scanStep === 'camera' && (
                <div className="bg-white text-sagi-brown-900 p-4 sm:p-5 border-t border-sagi-border space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-sagi-gold-600" />
                      <span className="text-xs font-extrabold text-sagi-brown-900">
                        Alternatif Simulasi Scan
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSimulateScan(DEMO_MERCHANTS[0])}
                      className="sagi-btn-press inline-flex items-center gap-1.5 rounded-xl bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white px-4 py-2 text-xs font-bold cursor-pointer"
                    >
                      <ScanLine className="h-3.5 w-3.5 text-sagi-gold-400" />
                      Simulasikan Scan
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {DEMO_MERCHANTS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSimulateScan(item)}
                        className="sagi-btn-press rounded-xl bg-sagi-cream-soft hover:bg-sagi-sand border border-sagi-border px-3 py-1.5 text-[11px] font-bold text-sagi-brown-800 cursor-pointer"
                      >
                        {item.merchantName} • {formatRupiah(item.amount)}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Panel Detail Pembayaran setelah QR terbaca / simulasi scan */}
          {(scanStep === 'detail' || scanStep === 'pin') && (
            <div className="animate-sagi-scale-in rounded-3xl bg-sagi-cream-soft border border-sagi-border p-5 sm:p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-sagi-gold-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sagi-gold-600">
                    Detail Pembayaran QRIS
                  </span>
                  <h3 className="mt-1 text-lg sm:text-xl font-extrabold text-sagi-brown-900">
                    {merchantName}
                  </h3>
                  <p className="text-xs text-sagi-brown-600">{summaryNote}</p>
                </div>
                <ShieldCheck className="h-6 w-6 text-sagi-gold-600 shrink-0" />
              </div>

              <dl className="divide-y divide-sagi-border rounded-2xl bg-white border border-sagi-border px-4 text-xs sm:text-sm">
                <div className="py-3 flex items-center justify-between gap-3">
                  <dt className="text-sagi-brown-600">Nominal Pembayaran</dt>
                  <dd className="text-base sm:text-lg font-extrabold text-sagi-gold-600 tabular-nums">
                    {formatRupiah(amount)}
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-3">
                  <dt className="text-sagi-brown-600">Sumber Rekening</dt>
                  <dd className="font-bold text-sagi-brown-900 text-right">
                    {activeAccount.productName} ({maskedAccount})
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-3">
                  <dt className="text-sagi-brown-600">Saldo Tersedia</dt>
                  <dd className="font-bold text-sagi-brown-900 tabular-nums">
                    {formatRupiah(activeAccount.balance)}
                  </dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-3">
                  <dt className="text-sagi-brown-600">Biaya Admin</dt>
                  <dd className="font-bold text-sagi-success">Rp 0 (Gratis)</dd>
                </div>
                <div className="py-3 flex items-center justify-between gap-3">
                  <dt className="text-sagi-brown-600">Kategori Catatan</dt>
                  <dd className="flex items-center gap-1.5">
                    {['Usaha', 'Pribadi'].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={[
                          'rounded-lg px-2.5 py-1 text-[11px] font-bold border cursor-pointer transition-colors',
                          category === cat
                            ? 'bg-sagi-brown-900 text-white border-sagi-brown-900'
                            : 'bg-sagi-cream-soft text-sagi-brown-700 border-sagi-border',
                        ].join(' ')}
                      >
                        {cat}
                      </button>
                    ))}
                  </dd>
                </div>
              </dl>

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
                    setScanStep('camera');
                  }}
                  className="sagi-btn-press rounded-xl bg-white hover:bg-sagi-sand text-sagi-brown-900 border border-sagi-border font-semibold text-sm px-4 py-3 cursor-pointer"
                >
                  Scan Ulang
                </button>
                <button
                  type="button"
                  onClick={handleOpenPinSheet}
                  className="sagi-btn-press flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white font-bold text-sm px-5 py-3 cursor-pointer"
                >
                  Bayar Sekarang
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Indikator Proses Singkat */}
          {scanStep === 'processing' && (
            <div className="animate-sagi-fade-in rounded-3xl bg-sagi-cream-soft border border-sagi-border p-10 text-center space-y-3">
              <div className="mx-auto h-12 w-12 rounded-2xl bg-sagi-brown-900 text-sagi-gold-400 flex items-center justify-center">
                <Loader2 className="h-6 w-6 animate-spin" />
              </div>
              <h3 className="text-lg font-extrabold text-sagi-brown-900">
                Memproses Pembayaran...
              </h3>
              <p className="text-xs text-sagi-brown-600">
                Sedang menyelesaikan simulasi pembayaran QRIS Anda.
              </p>
            </div>
          )}

          {/* Tampilan Sukses Modern & Bukti Transaksi */}
          {scanStep === 'success' && lastReceipt && (
            <div className="animate-sagi-scale-in rounded-3xl bg-sagi-success-bg border border-sagi-success/25 p-6 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 text-sagi-success">
                  <div className="h-11 w-11 rounded-2xl bg-white border border-sagi-success/25 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-lg text-sagi-brown-900">
                      Pembayaran Berhasil
                    </h3>
                    <p className="text-xs text-sagi-brown-700">
                      Bukti transaksi simulasi BANK SAGI
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-white border border-sagi-success/30 px-3 py-1 text-[11px] font-bold text-sagi-success">
                  {lastReceipt.status}
                </span>
              </div>

              <dl className="divide-y divide-sagi-border rounded-2xl bg-white border border-sagi-border px-4 text-xs sm:text-sm">
                <div className="py-3 flex justify-between gap-3">
                  <dt className="text-sagi-brown-600">Status</dt>
                  <dd className="font-bold text-sagi-success">{lastReceipt.status}</dd>
                </div>
                <div className="py-3 flex justify-between gap-3">
                  <dt className="text-sagi-brown-600">Nama Merchant</dt>
                  <dd className="font-bold text-sagi-brown-900 text-right">{merchantName}</dd>
                </div>
                <div className="py-3 flex justify-between gap-3">
                  <dt className="text-sagi-brown-600">Nominal Pembayaran</dt>
                  <dd className="font-extrabold text-sagi-gold-600 tabular-nums">
                    {formatRupiah(lastReceipt.amount)}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-3">
                  <dt className="text-sagi-brown-600">Sumber Rekening</dt>
                  <dd className="font-bold text-sagi-brown-900 text-right">
                    {activeAccount.productName} ({maskedAccount})
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-3">
                  <dt className="text-sagi-brown-600">Tanggal &amp; Waktu</dt>
                  <dd className="font-semibold text-sagi-brown-900 text-right">
                    {lastReceipt.dateLabel || formatDateTimeID(new Date())}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-3">
                  <dt className="text-sagi-brown-600">Nomor Referensi Simulasi</dt>
                  <dd className="font-mono font-bold text-sagi-brown-900">{lastReceipt.id}</dd>
                </div>
              </dl>

              <p className="text-[11px] text-sagi-brown-700 leading-relaxed">
                Simulasi akademik: transaksi dicatat pada riwayat lokal aplikasi dan tidak
                terhubung ke jaringan QRIS sungguhan.
              </p>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={handleScrollToHistory}
                  className="sagi-btn-press inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-sagi-sand text-sagi-brown-900 border border-sagi-border font-bold text-xs sm:text-sm px-4 py-3 cursor-pointer"
                >
                  <History className="h-4 w-4 text-sagi-gold-600" />
                  Lihat Riwayat Transaksi
                </button>
                <button
                  type="button"
                  onClick={handleFinishSuccess}
                  className="sagi-btn-press flex-1 inline-flex items-center justify-center rounded-xl bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white font-bold text-xs sm:text-sm px-5 py-3 cursor-pointer"
                >
                  Selesai
                </button>
              </div>
            </div>
          )}

          {/* MODERN BOTTOM SHEET PIN 6 DIGIT */}
          {scanStep === 'pin' && (
            <div
              onClick={(e) => {
                if (e.target === e.currentTarget) handleClosePinSheet();
              }}
              className="animate-sagi-fade-in fixed inset-0 z-50 flex items-end justify-center bg-black/45 backdrop-blur-[1px]"
              role="dialog"
              aria-modal="true"
              aria-labelledby="qris-pin-sheet-title"
            >
              <div className="animate-sagi-slide-up w-full max-w-md rounded-t-3xl bg-white border-t border-x border-sagi-border shadow-sagi-elevated px-5 pt-3 pb-6 sm:px-6 space-y-4">
                {/* 1. Handle kecil & tombol tutup */}
                <div className="relative flex items-center justify-center pt-1">
                  <div className="h-1.5 w-10 rounded-full bg-sagi-sand-dark" />
                  <button
                    type="button"
                    onClick={handleClosePinSheet}
                    aria-label="Tutup panel PIN"
                    className="absolute right-0 top-0 p-1.5 rounded-full text-sagi-brown-500 hover:text-sagi-brown-900 hover:bg-sagi-sand/70 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* 2. Judul & 3. Keterangan singkat */}
                <div className="text-center space-y-1">
                  <h3 id="qris-pin-sheet-title" className="text-lg font-extrabold text-sagi-brown-900">
                    Masukkan PIN
                  </h3>
                  <p className="text-xs text-sagi-brown-600">
                    Masukkan 6 digit PIN untuk melanjutkan pembayaran
                  </p>
                  <p className="text-[11px] font-bold text-sagi-gold-600 tabular-nums">
                    {merchantName} • {formatRupiah(amount)}
                  </p>
                </div>

                {/* 4. Enam indikator digit berbentuk titik */}
                <div
                  className="flex items-center justify-center gap-3.5 py-2"
                  aria-label="Indikator PIN 6 digit"
                >
                  {Array.from({ length: 6 }).map((_, idx) => {
                    const filled = idx < pin.length;
                    return (
                      <span
                        key={idx}
                        className={[
                          'h-3.5 w-3.5 rounded-full transition-all duration-150',
                          filled
                            ? 'bg-sagi-brown-900 scale-115 shadow-xs'
                            : 'bg-sagi-sand-dark/65 scale-100',
                        ].join(' ')}
                      />
                    );
                  })}
                </div>

                {/* 5. Keypad angka 0–9 & 6. Tombol hapus satu digit / hapus semua */}
                <div className="grid grid-cols-3 gap-2.5 max-w-xs mx-auto">
                  {KEYPAD_KEYS.map((key) => {
                    if (key === 'CLEAR') {
                      return (
                        <button
                          key={key}
                          type="button"
                          disabled={pin.length === 0 || isSubmitting}
                          onClick={() => handleKeypadPress('CLEAR')}
                          className="sagi-btn-press rounded-2xl bg-sagi-cream-soft hover:bg-sagi-sand active:scale-95 py-3.5 text-xs font-bold text-sagi-brown-700 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-all"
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
                          className="sagi-btn-press rounded-2xl bg-sagi-cream-soft hover:bg-sagi-sand active:scale-95 py-3.5 flex items-center justify-center text-sagi-brown-900 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-all"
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
                        className="sagi-btn-press rounded-2xl bg-sagi-cream-soft hover:bg-sagi-gold-100/80 active:scale-95 border border-sagi-border/70 py-3.5 text-lg font-extrabold text-sagi-brown-900 tabular-nums cursor-pointer disabled:opacity-50 transition-all"
                      >
                        {key}
                      </button>
                    );
                  })}
                </div>

                {/* 7. Tombol konfirmasi pembayaran */}
                <div className="pt-1 space-y-2">
                  <button
                    type="button"
                    disabled={pin.length !== 6 || isSubmitting}
                    onClick={handleConfirmPinPayment}
                    className="sagi-btn-press w-full rounded-2xl bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white font-bold text-sm py-3.5 px-5 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition-all"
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
      )}

      {/* MODE 2: TAMPILKAN QRIS (QR NASABAH UNTUK DIPINDAI KASIR) */}
      {activeTab === 'show' && (
        <div className="animate-sagi-fade-in space-y-4">
          <div className="rounded-3xl bg-sagi-cream-soft border border-sagi-border p-5 sm:p-6 flex flex-col items-center text-center space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span
                className={[
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold border',
                  qrSecondsLeft > 0
                    ? 'bg-sagi-success-bg text-sagi-success border-sagi-success/25'
                    : 'bg-sagi-danger-bg text-sagi-danger border-sagi-danger/25',
                ].join(' ')}
              >
                <Clock className="h-3.5 w-3.5" />
                {qrSecondsLeft > 0
                  ? `QR Aktif (Simulasi) • ${formatCountdown(qrSecondsLeft)}`
                  : 'QR Kedaluwarsa • Perbarui QR'}
              </span>
            </div>

            {/* QR Code Asli yang Dapat Dipindai Scanner */}
            <div className="rounded-3xl bg-white border border-sagi-border p-5 shadow-sagi-card">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="Kode QRIS Simulasi Nasabah BANK SAGI"
                  className="h-52 w-52 sm:h-60 sm:w-60 mx-auto"
                />
              ) : (
                <div className="h-52 w-52 sm:h-60 sm:w-60 flex items-center justify-center text-xs text-sagi-brown-500">
                  Menyiapkan QR...
                </div>
              )}
            </div>

            {/* Identitas Nasabah & Rekening Aman */}
            <div className="space-y-1">
              <p className="text-base sm:text-lg font-extrabold text-sagi-brown-900">
                {activeAccount.ownerName}
              </p>
              <p className="text-xs font-semibold text-sagi-brown-600">
                {activeAccount.productName} •{' '}
                <span className="font-mono text-sagi-brown-800">{maskedAccount}</span>
              </p>
              <p className="text-xs sm:text-sm font-bold text-sagi-brown-800 pt-1">
                Tunjukkan QR ini kepada kasir untuk melakukan pembayaran
              </p>
            </div>

            {/* Aksi Perbarui QR & Simulasi Pembayaran di Kasir */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleRefreshCustomerQr}
                className="sagi-btn-press inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-sagi-sand text-sagi-brown-900 border border-sagi-border px-4 py-2.5 text-xs font-bold cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5 text-sagi-gold-600" />
                Perbarui QR
              </button>

              <button
                type="button"
                disabled={cashierStatus === 'processing'}
                onClick={handleSimulateCashierPayment}
                className="sagi-btn-press inline-flex items-center gap-1.5 rounded-xl bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white px-4 py-2.5 text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                {cashierStatus === 'processing' ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-sagi-gold-400" />
                ) : (
                  <Store className="h-3.5 w-3.5 text-sagi-gold-400" />
                )}
                {cashierStatus === 'processing'
                  ? 'Memproses di Kasir...'
                  : 'Simulasikan Pembayaran di Kasir'}
              </button>
            </div>

            {cashierError && (
              <p className="w-full max-w-md rounded-xl bg-sagi-danger-bg border border-sagi-danger/25 px-3.5 py-2.5 text-xs font-semibold text-sagi-danger">
                {cashierError}
              </p>
            )}

            {cashierStatus === 'success' && cashierReceipt && (
              <div className="w-full max-w-md animate-sagi-scale-in rounded-2xl bg-sagi-success-bg border border-sagi-success/25 p-4 text-left space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-sagi-success">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold">
                    <CheckCircle2 className="h-4 w-4" />
                    Pembayaran di Kasir Berhasil
                  </span>
                  <span className="font-mono text-[11px] font-bold">{cashierReceipt.id}</span>
                </div>
                <p className="text-xs text-sagi-brown-800">
                  Merchant: <strong>{CASHIER_DEMO.merchantName}</strong> • Nominal:{' '}
                  <strong className="tabular-nums">{formatRupiah(cashierReceipt.amount)}</strong>
                </p>
                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="text-[11px] text-sagi-brown-600">
                    {cashierReceipt.dateLabel}
                  </span>
                  <button
                    type="button"
                    onClick={handleScrollToHistory}
                    className="text-xs font-bold text-sagi-brown-900 hover:text-sagi-gold-600 underline cursor-pointer"
                  >
                    Lihat Riwayat
                  </button>
                </div>
              </div>
            )}

            <div className="w-full max-w-md flex items-start gap-2 rounded-2xl bg-white border border-sagi-border p-3 text-left text-[11px] text-sagi-brown-600 leading-relaxed">
              <Info className="h-4 w-4 shrink-0 text-sagi-gold-600 mt-0.5" />
              <span>
                Catatan Simulasi: QR ini adalah QR demonstrasi internal BANK SAGI untuk keperluan
                akademik dan tidak dapat digunakan untuk transaksi nyata di Alfamart, Indomaret,
                maupun merchant sungguhan.
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
