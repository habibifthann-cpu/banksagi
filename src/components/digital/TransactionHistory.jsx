import { useEffect, useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, Download, Eye, X } from 'lucide-react';
import { formatRupiah } from '../../utils/formatters';
import { useToast } from '../ui/ToastProvider';

const FILTER_TABS = [
  { id: 'all', label: 'Semua' },
  { id: 'transfer', label: 'Transfer' },
  { id: 'tagihan', label: 'Tagihan' },
  { id: 'qris', label: 'QRIS' },
  { id: 'topup', label: 'Top Up E-Wallet' },
];

function downloadCsvStatement(transactions, account) {
  const header = 'ID Transaksi,Tanggal,Layanan,Keterangan,Kategori,Arah,Nominal (IDR),Biaya Admin,Status';
  const rows = transactions.map((t) =>
    [
      t.id,
      `"${t.dateLabel}"`,
      `"${t.serviceType}"`,
      `"${t.description.replace(/"/g, '""')}"`,
      t.category,
      t.direction === 'in' ? 'Masuk' : 'Keluar',
      t.amount,
      t.adminFee || 0,
      `"${t.status}"`,
    ].join(',')
  );

  const csvContent = [
    `"E-Statement BANK SAGI — ${account.productName} (${account.accountNumber})"`,
    header,
    ...rows,
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `e-statement-${account.accountNumber}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function TransactionHistory({ transactions, activeAccount }) {
  const [filter, setFilter] = useState('all');
  const [selectedTrx, setSelectedTrx] = useState(null);
  const { showToast } = useToast();

  useEffect(() => {
    if (!selectedTrx) return;
    function handleKeyDown(e) {
      if (e.key === 'Escape') setSelectedTrx(null);
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedTrx]);

  const accountTransactions = transactions.filter((t) => t.accountId === activeAccount.id);
  const filteredTransactions =
    filter === 'all'
      ? accountTransactions
      : accountTransactions.filter((t) => t.filterGroup === filter);

  return (
    <>
      <section
        id="riwayat-transaksi"
        className="rounded-3xl bg-white border border-sagi-border p-6 sm:p-8 shadow-sagi-card space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-sagi-brown-900">
              Riwayat Transaksi
            </h2>
            <p className="text-xs sm:text-sm text-sagi-brown-600 mt-0.5">
              Lihat ringkasan aktivitas rekening {activeAccount.productName} ({activeAccount.accountNumber})
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              downloadCsvStatement(accountTransactions, activeAccount);
              showToast(`E-Statement ${activeAccount.productName} (.csv) berhasil diunduh.`);
            }}
            className="sagi-btn-press inline-flex items-center justify-center gap-2 rounded-xl bg-sagi-cream-soft hover:bg-sagi-sand text-sagi-brown-900 border border-sagi-border font-semibold text-xs sm:text-sm px-4 py-2.5 cursor-pointer self-start sm:self-auto"
          >
            <Download className="h-4 w-4 text-sagi-gold-600" />
            Unduh E-Statement (.csv)
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={[
                  'sagi-btn-press rounded-full px-4 py-1.5 text-xs font-bold cursor-pointer',
                  active
                    ? 'bg-sagi-brown-900 text-white shadow-sm'
                    : 'bg-sagi-cream-soft text-sagi-brown-700 border border-sagi-border hover:bg-sagi-sand',
                ].join(' ')}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left border-collapse">
            <thead>
              <tr className="border-b border-sagi-border text-[11px] font-bold uppercase tracking-wider text-sagi-brown-500">
                <th className="py-3 pr-4">Tanggal</th>
                <th className="py-3 px-4">Layanan</th>
                <th className="py-3 px-4">Keterangan</th>
                <th className="py-3 px-4">Kategori</th>
                <th className="py-3 px-4 text-right">Nominal</th>
                <th className="py-3 pl-4 text-right">Detail</th>
              </tr>
            </thead>
            <tbody key={filter} className="animate-sagi-fade-up divide-y divide-sagi-border text-xs sm:text-sm">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-sagi-brown-500">
                    Belum ada transaksi pada kategori ini.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((trx) => {
                  const isIncoming = trx.direction === 'in';
                  const totalDisplay = trx.amount + (trx.adminFee || 0);
                  return (
                    <tr
                      key={trx.id}
                      onClick={() => setSelectedTrx(trx)}
                      className="hover:bg-sagi-gold-100/25 transition-colors cursor-pointer"
                    >
                      <td className="py-3.5 pr-4 text-sagi-brown-600 whitespace-nowrap">
                        {trx.dateLabel}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-sagi-brown-900 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5">
                          {isIncoming ? (
                            <ArrowDownLeft className="h-3.5 w-3.5 text-sagi-success" />
                          ) : (
                            <ArrowUpRight className="h-3.5 w-3.5 text-sagi-danger" />
                          )}
                          {trx.serviceType}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-sagi-brown-700">{trx.description}</td>
                      <td className="py-3.5 px-4">
                        <span className="inline-block rounded-lg bg-sagi-sand px-2.5 py-0.5 text-[11px] font-semibold text-sagi-brown-800">
                          {trx.category}
                        </span>
                      </td>
                      <td
                        className={[
                          'py-3.5 px-4 text-right font-extrabold tabular-nums whitespace-nowrap',
                          isIncoming ? 'text-sagi-success' : 'text-sagi-danger',
                        ].join(' ')}
                      >
                        {isIncoming ? '+' : '-'} {formatRupiah(totalDisplay)}
                      </td>
                      <td className="py-3.5 pl-4 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedTrx(trx);
                          }}
                          className="sagi-btn-press inline-flex items-center gap-1 rounded-lg bg-sagi-cream-soft hover:bg-sagi-sand border border-sagi-border px-2.5 py-1 text-xs font-semibold text-sagi-brown-800 cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          Detail
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-sagi-brown-500 pt-2 border-t border-sagi-border">
          <span>Menampilkan {filteredTransactions.length} transaksi terbaru</span>
          <span className="font-semibold text-sagi-brown-700">
            Terintegrasi dengan catatan mutasi rekening BANK SAGI
          </span>
        </div>
      </section>

      {/* Transaction Detail Modal */}
      {selectedTrx && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedTrx(null);
          }}
          className="animate-sagi-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="animate-sagi-scale-in w-full max-w-md rounded-3xl bg-white border border-sagi-border p-6 shadow-sagi-elevated space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-sagi-gold-600">
                  Detail Transaksi
                </span>
                <h3 className="text-lg font-extrabold text-sagi-brown-900">
                  {selectedTrx.serviceType}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTrx(null)}
                className="p-1.5 rounded-lg text-sagi-brown-500 hover:bg-sagi-sand cursor-pointer"
                aria-label="Tutup detail"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <dl className="divide-y divide-sagi-border text-xs sm:text-sm">
              <div className="py-2.5 flex justify-between gap-3">
                <dt className="text-sagi-brown-600">ID Referensi</dt>
                <dd className="font-mono font-bold text-sagi-brown-900">{selectedTrx.id}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-3">
                <dt className="text-sagi-brown-600">Waktu</dt>
                <dd className="font-semibold text-sagi-brown-900">{selectedTrx.dateLabel}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-3">
                <dt className="text-sagi-brown-600">Keterangan</dt>
                <dd className="font-semibold text-sagi-brown-900 text-right">
                  {selectedTrx.description}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-3">
                <dt className="text-sagi-brown-600">Nominal</dt>
                <dd className="font-extrabold text-sagi-brown-900 tabular-nums">
                  {formatRupiah(selectedTrx.amount)}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-3">
                <dt className="text-sagi-brown-600">Biaya Admin</dt>
                <dd className="font-semibold text-sagi-brown-900 tabular-nums">
                  {formatRupiah(selectedTrx.adminFee || 0)}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-3">
                <dt className="text-sagi-brown-600">Status</dt>
                <dd className="font-bold text-sagi-success">{selectedTrx.status}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => setSelectedTrx(null)}
              className="w-full rounded-xl bg-sagi-brown-900 hover:bg-sagi-brown-800 text-white font-bold text-sm py-2.5 cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </>
  );
}
