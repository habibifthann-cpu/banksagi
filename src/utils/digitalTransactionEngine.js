import { formatDateTimeID } from './formatters.js';

export function normalizeAccountNumber(value) {
  return String(value || '').replace(/[\s-]/g, '');
}

/**
 * Mengeksekusi transaksi pada state layanan digital secara murni (immutable).
 * Mendukung idempotencyKey untuk mencegah eksekusi ganda serta kredit otomatis
 * pada transfer intrabank (Sesama BANK SAGI) ke rekening internal terdaftar.
 */
export function executeDigitalTransaction(state, payload) {
  const activeAccount = state.accounts.find((acc) => acc.id === state.activeAccountId);
  if (!activeAccount) {
    return { ok: false, error: 'Rekening aktif tidak ditemukan.' };
  }

  if (
    payload.idempotencyKey &&
    state.transactions.some((trx) => trx.idempotencyKey === payload.idempotencyKey)
  ) {
    return { ok: false, error: 'Transaksi ini sudah diproses sebelumnya.' };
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

  const normalizedTarget = normalizeAccountNumber(payload.targetAccountNumber);
  const internalRecipient =
    payload.isInternalTransfer && normalizedTarget
      ? state.accounts.find(
          (acc) =>
            acc.id !== activeAccount.id &&
            normalizeAccountNumber(acc.accountNumber) === normalizedTarget
        )
      : null;

  const now = new Date();
  const trxId = `TRX-${now.getTime().toString().slice(-8)}`;
  const dateLabel = `${formatDateTimeID(now)} WIB`;
  const useBiFastQuota =
    Boolean(payload.usesBiFast) && activeAccount.biFastUsed < activeAccount.biFastLimit;

  const senderBalanceAfter = activeAccount.balance - totalDebit;

  const updatedAccounts = state.accounts.map((acc) => {
    if (acc.id === activeAccount.id) {
      return {
        ...acc,
        balance: senderBalanceAfter,
        biFastUsed: useBiFastQuota ? acc.biFastUsed + 1 : acc.biFastUsed,
      };
    }
    if (internalRecipient && acc.id === internalRecipient.id) {
      return {
        ...acc,
        balance: acc.balance + amount,
      };
    }
    return acc;
  });

  const txStatus = payload.status || 'Berhasil';

  const outgoingTransaction = {
    id: trxId,
    idempotencyKey: payload.idempotencyKey || undefined,
    accountId: activeAccount.id,
    dateLabel,
    serviceType: payload.serviceType,
    filterGroup: payload.filterGroup,
    description: payload.description,
    category: payload.category || 'Usaha',
    direction: 'out',
    amount,
    adminFee,
    balanceAfter: senderBalanceAfter,
    note: payload.note || '',
    status: txStatus,
  };

  const nextTransactions = [outgoingTransaction];

  if (internalRecipient) {
    nextTransactions.push({
      id: `${trxId}-IN`,
      accountId: internalRecipient.id,
      dateLabel,
      serviceType: 'Transfer Masuk SAGI',
      filterGroup: 'transfer',
      description: `Dari ${activeAccount.ownerName} (${activeAccount.productName} • ${activeAccount.accountNumber})`,
      category: internalRecipient.id === 'acc-simpan-02' ? 'Pribadi' : 'Usaha',
      direction: 'in',
      amount,
      adminFee: 0,
      balanceAfter: internalRecipient.balance + amount,
      note: payload.note || '',
      status: 'Berhasil',
    });
  }

  const newNotification = {
    id: `notif-${now.getTime()}`,
    title: `${payload.serviceType} (${txStatus})`,
    detail: `(-Rp${new Intl.NumberFormat('id-ID').format(totalDebit)}) • Baru saja`,
    read: false,
  };

  return {
    ok: true,
    error: '',
    receipt: outgoingTransaction,
    internalCredited: Boolean(internalRecipient),
    nextState: {
      ...state,
      accounts: updatedAccounts,
      transactions: [...nextTransactions, ...state.transactions],
      notifications: [newNotification, ...state.notifications].slice(0, 8),
    },
  };
}
