export function formatRupiah(amount) {
  const safeValue = Number.isFinite(Number(amount)) ? Math.round(Number(amount)) : 0;
  return `Rp ${new Intl.NumberFormat('id-ID').format(safeValue)}`;
}

export function formatNumberID(amount) {
  const safeValue = Number.isFinite(Number(amount)) ? Math.round(Number(amount)) : 0;
  return new Intl.NumberFormat('id-ID').format(safeValue);
}

export function formatDateTimeID(dateInput = new Date()) {
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}
