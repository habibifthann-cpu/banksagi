import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { calculateCreditSimulation } from '../../utils/financeCalculators';
import { formatDateTimeID, formatNumberID, formatRupiah } from '../../utils/formatters';
import { getCreditApplications, saveCreditApplication } from '../../utils/storage';

export default function CreditApplicationForm({
  product,
  initialPrincipal = null,
  initialTenor = null,
  embeddedInModal = false,
  onClose = null,
}) {
  const [principal, setPrincipal] = useState(initialPrincipal ?? product.defaultPlafon);
  const [tenorMonths, setTenorMonths] = useState(initialTenor ?? product.defaultTenor);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [occupation, setOccupation] = useState('');
  const [purpose, setPurpose] = useState(product.purposeOptions[0]);
  const [error, setError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    setPrincipal(initialPrincipal ?? product.defaultPlafon);
    setTenorMonths(initialTenor ?? product.defaultTenor);
    setPurpose(product.purposeOptions[0]);
    setError('');
    setSubmittedRecord(null);
    setHistory(getCreditApplications());
  }, [product.slug, initialPrincipal, initialTenor]);

  const calculationResult = useMemo(
    () =>
      calculateCreditSimulation({
        principal,
        tenorMonths,
        monthlyFlatRate: product.monthlyFlatRate,
        minPlafon: product.minPlafon,
        maxPlafon: product.maxPlafon,
        allowedTenors: product.tenors,
      }),
    [principal, tenorMonths, product]
  );

  function handlePrincipalInput(e) {
    const digitsOnly = e.target.value.replace(/\D/g, '');
    setPrincipal(digitsOnly === '' ? 0 : Number(digitsOnly));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!calculationResult.isValid) {
      setError('Pastikan nominal pinjaman pada kalkulator berada dalam batas plafon produk.');
      return;
    }
    if (fullName.trim().length < 3) {
      setError('Masukkan nama lengkap pemohon minimal 3 karakter.');
      return;
    }
    if (phone.trim().length < 9) {
      setError('Masukkan nomor HP yang valid (minimal 9 digit).');
      return;
    }
    if (!email.includes('@')) {
      setError('Masukkan format alamat email yang valid.');
      return;
    }
    if (occupation.trim().length < 3) {
      setError('Masukkan pekerjaan atau jenis usaha pemohon.');
      return;
    }

    const saved = saveCreditApplication({
      productSlug: product.slug,
      productName: product.name,
      applicantName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      occupation: occupation.trim(),
      purpose,
      principal: calculationResult.principal,
      tenorMonths: calculationResult.tenorMonths,
      monthlyInstallment: calculationResult.monthlyInstallment,
      totalPayment: calculationResult.totalPayment,
    });

    setSubmittedRecord(saved);
    setHistory(getCreditApplications());
    setError('');
  }

  return (
    <div
      className={
        embeddedInModal
          ? 'space-y-5'
          : 'rounded-3xl bg-white border border-sagi-border p-6 sm:p-7 shadow-sagi-card space-y-5'
      }
    >
      {!embeddedInModal && (
        <div>
          <h3 className="text-lg sm:text-xl font-extrabold text-sagi-brown-900">
            Formulir Pengajuan Kredit
          </h3>
          <p className="text-xs text-sagi-brown-600 mt-0.5">
            Lengkapi data permohonan untuk pengajuan fasilitas kredit {product.name} BANK SAGI.
          </p>
        </div>
      )}

      {submittedRecord ? (
        <div className="rounded-2xl bg-sagi-success-bg border border-sagi-success/25 p-5 space-y-3">
          <div className="flex items-center gap-2 text-sagi-success">
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <h4 className="font-extrabold text-sm sm:text-base">
              Pengajuan Kredit Berhasil Dikirim ({submittedRecord.id})
            </h4>
          </div>

          <dl className="grid grid-cols-2 gap-2.5 text-xs text-sagi-brown-800">
            <div>
              <dt className="text-sagi-brown-600">Produk:</dt>
              <dd className="font-bold">{submittedRecord.productName}</dd>
            </div>
            <div>
              <dt className="text-sagi-brown-600">Pemohon:</dt>
              <dd className="font-bold">{submittedRecord.applicantName}</dd>
            </div>
            <div>
              <dt className="text-sagi-brown-600">Plafon &amp; Tenor:</dt>
              <dd className="font-bold tabular-nums">
                {formatRupiah(submittedRecord.principal)} / {submittedRecord.tenorMonths} Bln
              </dd>
            </div>
            <div>
              <dt className="text-sagi-brown-600">Estimasi Cicilan:</dt>
              <dd className="font-bold tabular-nums">
                {formatRupiah(submittedRecord.monthlyInstallment)}/bln
              </dd>
            </div>
          </dl>

          <p className="text-[11px] text-sagi-brown-700 leading-relaxed">
            Pengajuan Anda berhasil dikirim dan sedang menunggu proses verifikasi oleh tim BANK
            SAGI.
          </p>

          <button
            type="button"
            onClick={() => setSubmittedRecord(null)}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-white border border-sagi-border text-sagi-brown-900 hover:bg-sagi-sand cursor-pointer"
          >
            Ajukan Permohonan Baru
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-sagi-brown-700 mb-1">
              Nama Lengkap Pemohon (Sesuai KTP) *
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={`Contoh: ${product.defaultApplicant.name}`}
              className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-sagi-brown-700 mb-1">
                Nomor HP *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="08xxxxxxxxxx"
                className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-sagi-brown-700 mb-1">
                Email *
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

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-sagi-brown-700 mb-1">
              Pekerjaan / Jenis Usaha *
            </label>
            <input
              type="text"
              required
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
              placeholder={`Contoh: ${product.defaultApplicant.job}`}
              className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-sagi-brown-700 mb-1">
              Tujuan Pengajuan *
            </label>
            <select
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              className="w-full rounded-xl border border-sagi-border bg-sagi-cream-soft px-3.5 py-2.5 text-sm font-medium text-sagi-brown-900 focus:outline-none focus:ring-2 focus:ring-sagi-gold-500"
            >
              {product.purposeOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Ringkasan Pilihan Terpilih (Tersinkronisasi dari Kalkulator) */}
          <div className="rounded-2xl bg-sagi-sand/70 border border-sagi-border p-3.5">
            <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-sagi-brown-600">
              <span>Ringkasan Produk, Plafon &amp; Tenor Terpilih</span>
              <span className="rounded bg-white px-2 py-0.5 text-[10px] text-sagi-gold-600 border border-sagi-border">
                Tersinkronisasi
              </span>
            </div>
            <p className="mt-1.5 text-xs sm:text-sm font-extrabold text-sagi-brown-900 tabular-nums">
              {product.name} •{' '}
              {calculationResult.isValid
                ? `${formatRupiah(calculationResult.principal)} / ${calculationResult.tenorMonths} Bulan (${formatRupiah(
                    calculationResult.monthlyInstallment
                  )}/bln)`
                : 'Sesuaikan nominal pada kalkulator'}
            </p>
          </div>

          {error && (
            <p className="rounded-xl bg-sagi-danger-bg border border-sagi-danger/25 px-3.5 py-2 text-xs font-semibold text-sagi-danger">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white font-bold text-sm py-3.5 px-5 transition-colors cursor-pointer shadow-sagi-card"
          >
            Ajukan Kredit {product.name}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      )}

      {/* 3-Step Flow */}
      <div className="pt-2 border-t border-sagi-border">
        <p className="text-[10px] font-bold uppercase tracking-wider text-sagi-brown-500 mb-2.5 text-center">
          Tahapan Proses Pengajuan Kredit
        </p>
        <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
          <div className="rounded-xl bg-sagi-cream-soft border border-sagi-border p-2">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-sagi-gold-500 text-sagi-brown-950 font-extrabold text-[10px]">
              1
            </span>
            <p className="mt-1 font-bold text-sagi-brown-900">Terkirim</p>
            <p className="text-[10px] text-sagi-brown-500">Data Diterima</p>
          </div>
          <div className="rounded-xl bg-sagi-cream-soft border border-sagi-border p-2 opacity-75">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-sagi-sand text-sagi-brown-800 font-bold text-[10px]">
              2
            </span>
            <p className="mt-1 font-bold text-sagi-brown-900">Verifikasi Data</p>
            <p className="text-[10px] text-sagi-brown-500">Review Kelayakan</p>
          </div>
          <div className="rounded-xl bg-sagi-cream-soft border border-sagi-border p-2 opacity-75">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-sagi-sand text-sagi-brown-800 font-bold text-[10px]">
              3
            </span>
            <p className="mt-1 font-bold text-sagi-brown-900">Persetujuan</p>
            <p className="text-[10px] text-sagi-brown-500">Keputusan Hasil</p>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-2 rounded-xl bg-sagi-cream-soft border border-sagi-border p-3 text-[11px] text-sagi-brown-600 leading-relaxed">
        <Info className="h-4 w-4 shrink-0 text-sagi-gold-600 mt-0.5" />
        <p>
          Pastikan seluruh data pemohon, nominal plafon, dan tenor sudah sesuai sebelum mengirim
          permohonan pengajuan kredit.
        </p>
      </div>

      {history.length > 0 && (
        <div className="pt-3 border-t border-sagi-border">
          <p className="text-[11px] font-bold uppercase tracking-wider text-sagi-brown-600 mb-2">
            Riwayat Pengajuan Kredit ({history.length})
          </p>
          <ul className="space-y-1.5 max-h-28 overflow-y-auto">
            {history.slice(0, 3).map((item) => (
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
                  {formatRupiah(item.principal)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
