import { formatDateTimeID } from './formatters.js';

/**
 * Mengeksekusi transaksi simulasi pada state layanan digital secara murni (immutable).
 * Mengembalikan { ok, error, nextState, receipt }.
 */
export function executeDigitalTransaction(state, payload) {
  const activeAccount = state.accounts.find((acc) => acc.id === state.activeAccountId);
  if (!activeAccount) {
    return { ok: false, error: 'Rekening aktif tidak ditemukan.' };
  }

  const amount = Number(payload.amount) || 0;
  const adminFee = Number(payload.adminFee) || 0;
  const totalDebit = amount + adminFee;

  if (amount <= 0) {
    return { ok: false, error: 'Nominal transaksi harus lebih dari Rp 0.' };
  }

  if (totalDebit > activeAccount.balance) {
    return {
      ok: false,
      error: `Saldo efektif tidak mencukupi (dibutuhkan Rp ${new Intl.NumberFormat('id-ID').format(
        totalDebit
      )}, saldo tersedia Rp ${new Intl.NumberFormat('id-ID').format(activeAccount.balance)}).`,
    };
  }

  const now = new Date();
  const trxId = `TRX-${now.getTime().toString().slice(-8)}`;
  const useBiFastQuota = Boolean(payload.usesBiFast) && activeAccount.biFastUsed < activeAccount.biFastLimit;

  const updatedAccounts = state.accounts.map((acc) => {
    if (acc.id !== activeAccount.id) return acc;
    return {
      ...acc,
      balance: acc.balance - totalDebit,
      biFastUsed: useBiFastQuota ? acc.biFastUsed + 1 : acc.biFastUsed,
    };
  });

  const newTransaction = {
    id: trxId,
    accountId: activeAccount.id,
    dateLabel: `${formatDateTimeID(now)} WIB`,
    serviceType: payload.serviceType,
    filterGroup: payload.filterGroup,
    description: payload.description,
    category: payload.category || 'Usaha',
    direction: 'out',
    amount,
    adminFee,
    note: payload.note || '',
    status: 'Berhasil',
  };

  const newNotification = {
    id: `notif-${now.getTime()}`,
    title: `${payload.serviceType} berhasil`,
    detail: `(-Rp${new Intl.NumberFormat('id-ID').format(totalDebit)}) • Baru saja`,
    read: false,
  };

  return {
    ok: true,
    error: '',
    receipt: newTransaction,
    nextState: {
      ...state,
      accounts: updatedAccounts,
      transactions: [newTransaction, ...state.transactions],
      notifications: [newNotification, ...state.notifications].slice(0, 8),
    },
  };
}
