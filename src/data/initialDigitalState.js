import { getSavingsProductBySlug } from './savingsProducts.js';

const sagiSimpanUsaha = getSavingsProductBySlug('sagi-simpan-usaha');
const sagiSimpan = getSavingsProductBySlug('sagi-simpan');

export const INITIAL_DIGITAL_ACCOUNTS = [
  {
    id: 'acc-usaha-01',
    productName: sagiSimpanUsaha.name,
    accountNumber: '8820-1049-2210',
    ownerName: 'Rian Dwi Efendi',
    balance: 1_000_000_000_000,
    biFastUsed: 2,
    biFastLimit: sagiSimpanUsaha.biFastFreeQuota,
  },
  {
    id: 'acc-simpan-02',
    productName: sagiSimpan.name,
    accountNumber: '8810-2204-5519',
    ownerName: 'Rian Dwi Efendi',
    balance: 12_450_000,
    biFastUsed: 0,
    biFastLimit: sagiSimpan.biFastFreeQuota,
  },
];

export const INITIAL_DIGITAL_TRANSACTIONS = [
  {
    id: 'TRX-20250324-01',
    accountId: 'acc-usaha-01',
    dateLabel: '24 Mar 2025, 14:10 WIB',
    serviceType: 'Transfer BI-FAST',
    filterGroup: 'transfer',
    description: 'Supplier Biji Kopi Lahat (BCA • 014-9982)',
    category: 'Usaha',
    direction: 'out',
    amount: 4_500_000,
    adminFee: 0,
    status: 'Berhasil',
  },
  {
    id: 'TRX-20250324-02',
    accountId: 'acc-usaha-01',
    dateLabel: '24 Mar 2025, 12:45 WIB',
    serviceType: 'Penerimaan QRIS',
    filterGroup: 'qris',
    description: 'Pelanggan Kasir Siang (QRIS Sagi-01)',
    category: 'Usaha',
    direction: 'in',
    amount: 1_250_000,
    adminFee: 0,
    status: 'Berhasil',
  },
  {
    id: 'TRX-20250322-03',
    accountId: 'acc-usaha-01',
    dateLabel: '22 Mar 2025, 09:30 WIB',
    serviceType: 'Bayar Tagihan',
    filterGroup: 'tagihan',
    description: 'Listrik Pascabayar Ruko (IDPEL PLN)',
    category: 'Usaha',
    direction: 'out',
    amount: 1_680_000,
    adminFee: 0,
    status: 'Berhasil',
  },
  {
    id: 'TRX-20250320-04',
    accountId: 'acc-usaha-01',
    dateLabel: '20 Mar 2025, 18:20 WIB',
    serviceType: 'Top Up E-Wallet',
    filterGroup: 'topup',
    description: 'Isi Saldo DANA Kasir (0812-7729)',
    category: 'Usaha',
    direction: 'out',
    amount: 500_000,
    adminFee: 0,
    status: 'Berhasil',
  },
];

export const INITIAL_DIGITAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Dana masuk QRIS Usaha',
    detail: '(+Rp1.250.000) • 10 menit lalu',
    read: false,
  },
  {
    id: 'notif-2',
    title: 'Kuota gratis BI-FAST aktif',
    detail: '(Sisa 18 dari 20 kali) • Hari ini',
    read: false,
  },
  {
    id: 'notif-3',
    title: 'Info jatuh tempo SAGI Depo',
    detail: '(Bilyet digital #0884) • Kemarin',
    read: false,
  },
];
