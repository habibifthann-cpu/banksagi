import { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  Bell,
  ChevronRight,
  Eye,
  EyeOff,
  FileText,
  HelpCircle,
  QrCode,
  RotateCcw,
  Smartphone,
  Zap,
} from 'lucide-react';
import BillsForm from '../components/digital/BillsForm';
import QrisForm from '../components/digital/QrisForm';
import TopUpForm from '../components/digital/TopUpForm';
import TransactionHistory from '../components/digital/TransactionHistory';
import TransferForm from '../components/digital/TransferForm';
import AnimatedNumber from '../components/ui/AnimatedNumber';
import { useToast } from '../components/ui/ToastProvider';
import { executeDigitalTransaction } from '../utils/digitalTransactionEngine';
import { formatRupiah } from '../utils/formatters';
import { loadDigitalState, resetDigitalState, saveDigitalState } from '../utils/storage';

const SERVICE_MODES = [
  {
    id: 'transfer',
    title: 'Transfer Dana',
    subtitle: 'Antarbank & BI-FAST',
    icon: ArrowLeftRight,
  },
  {
    id: 'tagihan',
    title: 'Pembayaran Tagihan',
    subtitle: 'PLN, PDAM, Internet, BPJS',
    icon: FileText,
  },
  {
    id: 'qris',
    title: 'Bayar QRIS',
    subtitle: 'Pembayaran QR Merchant',
    icon: QrCode,
  },
  {
    id: 'topup',
    title: 'Top Up E-Wallet',
    subtitle: 'E-Wallet, Pulsa, Paket Data',
    icon: Smartphone,
  },
];

export default function DigitalServicesPage() {
  const [digitalState, setDigitalState] = useState(() => loadDigitalState());
  const [activeMode, setActiveMode] = useState('transfer');
  const [hideBalance, setHideBalance] = useState(false);
  const [helpTopic, setHelpTopic] = useState(null);
  const { showToast } = useToast();

  useEffect(() => {
    saveDigitalState(digitalState);
  }, [digitalState]);

  const activeAccount =
    digitalState.accounts.find((acc) => acc.id === digitalState.activeAccountId) ??
    digitalState.accounts[0];

  const remainingQuota = Math.max(0, activeAccount.biFastLimit - activeAccount.biFastUsed);

  function handleAccountSwitch(accountId) {
    setDigitalState((prev) => ({
      ...prev,
      activeAccountId: accountId,
    }));
  }

  function handleExecuteTransaction(payload) {
    const result = executeDigitalTransaction(digitalState, payload);
    if (result.ok) {
      setDigitalState(result.nextState);
      showToast('Transaksi berhasil diproses dan tercatat di riwayat mutasi.');
    }
    return result;
  }

  function handleMarkAllRead() {
    setDigitalState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
    showToast('Semua notifikasi telah ditandai dibaca.', 'info');
  }

  function handleResetSimulation() {
    const confirmed = window.confirm(
      'Atur ulang saldo rekening dan riwayat transaksi ke kondisi awal?'
    );
    if (!confirmed) return;
    const fresh = resetDigitalState();
    setDigitalState(fresh);
    showToast('Data simulasi rekening telah diatur ulang ke kondisi awal.', 'info');
  }

  return (
    <div className="bg-sagi-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {/* 1. Top Row: Account Balance Card + 4 Service Shortcuts */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Dark Espresso Balance Card */}
          <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-sagi-brown-900 via-[#2E190C] to-sagi-brown-950 text-white p-6 sm:p-7 shadow-sagi-elevated flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="active-account-select" className="sr-only">
                  Pilih Rekening Aktif
                </label>
                <select
                  id="active-account-select"
                  value={activeAccount.id}
                  onChange={(e) => handleAccountSwitch(e.target.value)}
                  className="rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-sagi-sand focus:outline-none focus:ring-2 focus:ring-sagi-gold-400 cursor-pointer"
                >
                  {digitalState.accounts.map((acc) => (
                    <option key={acc.id} value={acc.id} className="text-sagi-brown-900">
                      {acc.productName} • {acc.accountNumber}
                    </option>
                  ))}
                </select>

                <span className="text-[10px] font-bold uppercase tracking-wider text-sagi-gold-400">
                  {activeAccount.ownerName}
                </span>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs text-sagi-brown-300">
                  <span>Saldo Efektif</span>
                  <button
                    type="button"
                    onClick={() => setHideBalance((prev) => !prev)}
                    aria-label={hideBalance ? 'Tampilkan saldo' : 'Sembunyikan saldo'}
                    className="p-1 rounded hover:bg-white/10 text-sagi-sand cursor-pointer"
                  >
                    {hideBalance ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  </button>
                </div>
                <p className="mt-1 text-3xl sm:text-4xl font-extrabold text-white tabular-nums tracking-tight">
                  {hideBalance ? (
                    'Rp •••••••••'
                  ) : (
                    <AnimatedNumber value={activeAccount.balance} formatter={formatRupiah} duration={500} />
                  )}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 text-sagi-gold-400 font-semibold">
                <Zap className="h-3.5 w-3.5" />
                Gratis BI-FAST {remainingQuota}/{activeAccount.biFastLimit}× bulan ini
              </span>
              <span className="font-bold tracking-wider text-sagi-brown-300 uppercase text-[10px]">
                SAGI DIGITAL
              </span>
            </div>
          </div>

          {/* 4 Service Mode Shortcut Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SERVICE_MODES.map((mode) => {
              const Icon = mode.icon;
              const active = activeMode === mode.id;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setActiveMode(mode.id)}
                  className={[
                    'sagi-card-interactive sagi-btn-press flex flex-col justify-between rounded-2xl p-5 text-left cursor-pointer shadow-sagi-card',
                    active
                      ? 'bg-white border-2 border-sagi-brown-900'
                      : 'bg-white/90 border border-sagi-border hover:border-sagi-brown-900/40',
                  ].join(' ')}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sagi-cream-soft border border-sagi-border text-sagi-brown-900">
                      <Icon className="h-5 w-5" />
                    </div>
                    {active && <span className="h-2.5 w-2.5 rounded-full bg-sagi-brown-900" />}
                  </div>
                  <div className="mt-4">
                    <p className="text-sm sm:text-base font-extrabold text-sagi-brown-900">
                      {mode.title}
                    </p>
                    <p className="text-xs text-sagi-brown-600 mt-0.5">{mode.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 2. Middle Row: Active Form + Notifications & Help Sidebar */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Active Transaction Form */}
          <div
            key={`${activeAccount.id}-${activeMode}`}
            className="animate-sagi-fade-up lg:col-span-8 rounded-3xl bg-white border border-sagi-border p-6 sm:p-8 shadow-sagi-card"
          >
            {activeMode === 'transfer' && (
              <TransferForm
                key={activeAccount.id}
                activeAccount={activeAccount}
                accounts={digitalState.accounts}
                onExecuteTransaction={handleExecuteTransaction}
              />
            )}
            {activeMode === 'tagihan' && (
              <BillsForm
                key={activeAccount.id}
                activeAccount={activeAccount}
                onExecuteTransaction={handleExecuteTransaction}
              />
            )}
            {activeMode === 'qris' && (
              <QrisForm
                key={activeAccount.id}
                activeAccount={activeAccount}
                onExecuteTransaction={handleExecuteTransaction}
              />
            )}
            {activeMode === 'topup' && (
              <TopUpForm
                key={activeAccount.id}
                activeAccount={activeAccount}
                onExecuteTransaction={handleExecuteTransaction}
              />
            )}
          </div>

          {/* Right Sidebar: Notifications & Help */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Notifikasi Terbaru */}
            <div className="rounded-3xl bg-white border border-sagi-border p-6 shadow-sagi-card space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-sagi-brown-900" />
                  <h3 className="text-sm font-extrabold text-sagi-brown-900">Notifikasi Terbaru</h3>
                </div>
                <button
                  type="button"
                  onClick={handleMarkAllRead}
                  className="text-xs font-bold text-sagi-gold-600 hover:underline cursor-pointer"
                >
                  Tandai Dibaca
                </button>
              </div>

              <ul className="space-y-3">
                {digitalState.notifications.slice(0, 4).map((n) => (
                  <li key={n.id} className="flex items-start gap-2.5 text-xs">
                    <span
                      className={[
                        'mt-1.5 h-2 w-2 rounded-full shrink-0',
                        n.read ? 'bg-sagi-sand-dark' : 'bg-sagi-gold-500 animate-sagi-pulse-soft',
                      ].join(' ')}
                    />
                    <div>
                      <p className="font-bold text-sagi-brown-900">{n.title}</p>
                      <p className="text-sagi-brown-600">{n.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bantuan Sahabat SAGI + Reset Simulasi */}
            <div className="rounded-3xl bg-white border border-sagi-border p-6 shadow-sagi-card space-y-4">
              <div className="flex items-center gap-2">
                <HelpCircle className="h-4 w-4 text-sagi-brown-900" />
                <h3 className="text-sm font-extrabold text-sagi-brown-900">
                  Bantuan Sahabat SAGI
                </h3>
              </div>
              <p className="text-xs text-sagi-brown-600 leading-relaxed">
                Panduan penggunaan layanan digital perbankan dan pengelolaan kas usaha:
              </p>

              <div className="space-y-2">
                <div>
                  <button
                    type="button"
                    aria-expanded={helpTopic === 'kas'}
                    onClick={() => setHelpTopic(helpTopic === 'kas' ? null : 'kas')}
                    className="w-full flex items-center justify-between rounded-xl bg-sagi-cream-soft border border-sagi-border px-3.5 py-2.5 text-xs font-semibold text-sagi-brown-900 hover:bg-sagi-sand/60 transition-colors cursor-pointer text-left"
                  >
                    <span>Cara memisahkan kas usaha &amp; pribadi</span>
                    <ChevronRight
                      className={[
                        'h-4 w-4 shrink-0 text-sagi-brown-600 transition-transform duration-200',
                        helpTopic === 'kas' ? 'rotate-90 text-sagi-gold-600' : '',
                      ].join(' ')}
                    />
                  </button>
                  <div className="sagi-accordion-content" data-open={helpTopic === 'kas'}>
                    <div className="sagi-accordion-inner">
                      <p className="mt-2 rounded-xl bg-sagi-sand/50 p-3 text-[11px] text-sagi-brown-700 leading-relaxed">
                        Gunakan pilihan kategori <strong>Operasional Usaha</strong> atau{' '}
                        <strong>Pribadi</strong> pada setiap transaksi agar mutasi tercatat terpisah di
                        tabel riwayat.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    aria-expanded={helpTopic === 'bifast'}
                    onClick={() => setHelpTopic(helpTopic === 'bifast' ? null : 'bifast')}
                    className="w-full flex items-center justify-between rounded-xl bg-sagi-cream-soft border border-sagi-border px-3.5 py-2.5 text-xs font-semibold text-sagi-brown-900 hover:bg-sagi-sand/60 transition-colors cursor-pointer text-left"
                  >
                    <span>Panduan kuota gratis BI-FAST</span>
                    <ChevronRight
                      className={[
                        'h-4 w-4 shrink-0 text-sagi-brown-600 transition-transform duration-200',
                        helpTopic === 'bifast' ? 'rotate-90 text-sagi-gold-600' : '',
                      ].join(' ')}
                    />
                  </button>
                  <div className="sagi-accordion-content" data-open={helpTopic === 'bifast'}>
                    <div className="sagi-accordion-inner">
                      <p className="mt-2 rounded-xl bg-sagi-sand/50 p-3 text-[11px] text-sagi-brown-700 leading-relaxed">
                        SAGI Simpan Usaha mendapat 20× kuota gratis BI-FAST per bulan, sedangkan SAGI
                        Simpan mendapat 10× kuota gratis per bulan.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleResetSimulation}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sagi-cream-soft hover:bg-sagi-sand text-sagi-brown-900 border border-sagi-border font-bold text-xs py-2.5 px-4 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 text-sagi-gold-600" />
                Atur Ulang Data
              </button>
            </div>
          </aside>
        </section>

        {/* 3. Bottom Row: Riwayat Transaksi */}
        <TransactionHistory
          transactions={digitalState.transactions}
          activeAccount={activeAccount}
        />
      </div>
    </div>
  );
}
