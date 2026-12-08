export const DEPOSIT_MIN_AMOUNT = 1_000_000;
export const DEPOSIT_MAX_AMOUNT = 1_000_000_000;
export const DEPOSIT_STEP_AMOUNT = 500_000;
export const DEPOSIT_TAX_THRESHOLD = 7_500_000;
export const DEPOSIT_TAX_RATE = 0.2;

export const DEPOSIT_TENORS = [
  { months: 1, label: '1 Bulan', rate: 0.03, rateText: '3,00%', note: 'Pencairan fleksibel jangka pendek' },
  { months: 3, label: '3 Bulan', rate: 0.03, rateText: '3,00%', note: 'Perputaran likuiditas kuartalan' },
  { months: 6, label: '6 Bulan', rate: 0.035, rateText: '3,50%', note: 'Optimalisasi imbal hasil semester' },
  {
    months: 12,
    label: '12 Bulan',
    rate: 0.0375,
    rateText: '3,75%',
    note: 'Imbal hasil maksimal',
    recommended: true,
  },
];

export const DEPOSIT_MATURITY_OPTIONS = [
  {
    id: 'aro-pokok',
    label: 'ARO Pokok',
    shortDesc: 'Bunga ditransfer bulanan',
    fullTitle: 'ARO (Automatic Roll Over)',
    description:
      'Pokok deposito diperpanjang otomatis pada tenor yang sama, sementara imbal hasil bunga bersih ditransfer ke rekening tabungan SAGI Anda setiap periode.',
  },
  {
    id: 'aro-plus',
    label: 'ARO Plus (Pokok + Bunga)',
    shortDesc: 'Efek majemuk bunga berbunga',
    fullTitle: 'ARO Plus (Pokok + Akumulasi Bunga)',
    description:
      'Pokok beserta seluruh imbal hasil bunga bersih otomatis digabungkan dan direinvestasikan setiap bulan, menghasilkan efek perputaran bunga berbunga.',
  },
  {
    id: 'non-aro',
    label: 'Non-ARO',
    shortDesc: 'Cair otomatis ke rekening',
    fullTitle: 'Non-ARO (Cair Otomatis)',
    description:
      'Pada tanggal jatuh tempo, seluruh pokok deposito beserta bunga bersih langsung dicairkan ke rekening induk nasabah tanpa perpanjangan otomatis.',
  },
];

/**
 * Menghitung simulasi imbal hasil deposito SAGI Depo.
 * - Non-ARO & ARO Pokok: menggunakan bunga sederhana (pokok * suku bunga * tenor/12).
 * - ARO Plus: menggunakan simulasi reinvestasi bulanan (bunga bersih ditambahkan ke pokok tiap bulan).
 * - Pajak simulasi PPh Final 20% berlaku jika nominal penempatan > Rp 7.500.000.
 */
export function calculateDepositSimulation({ principal, tenorMonths, maturityOption }) {
  const numericPrincipal = Number(principal) || 0;
  const tenorConfig =
    DEPOSIT_TENORS.find((item) => item.months === Number(tenorMonths)) ?? DEPOSIT_TENORS[3];
  const isBelowMinimum = numericPrincipal < DEPOSIT_MIN_AMOUNT;
  const isAboveMaximum = numericPrincipal > DEPOSIT_MAX_AMOUNT;
  const isInvalidMultiple = numericPrincipal % DEPOSIT_STEP_AMOUNT !== 0;
  const isTaxable = numericPrincipal > DEPOSIT_TAX_THRESHOLD;

  let validationError = '';
  if (isBelowMinimum) {
    validationError = `Nominal penempatan minimal Rp ${new Intl.NumberFormat('id-ID').format(
      DEPOSIT_MIN_AMOUNT
    )}.`;
  } else if (isAboveMaximum) {
    validationError = `Nominal penempatan maksimal Rp ${new Intl.NumberFormat('id-ID').format(
      DEPOSIT_MAX_AMOUNT
    )}.`;
  } else if (isInvalidMultiple) {
    validationError = `Nominal penempatan harus kelipatan Rp ${new Intl.NumberFormat('id-ID').format(
      DEPOSIT_STEP_AMOUNT
    )}.`;
  }

  if (validationError) {
    return {
      isValid: false,
      error: validationError,
      principal: numericPrincipal,
      tenor: tenorConfig,
      maturityOption,
      isTaxable: false,
      grossInterest: 0,
      taxAmount: 0,
      netInterest: 0,
      totalAtMaturity: numericPrincipal,
    };
  }

  let grossInterest = 0;
  let taxAmount = 0;
  let netInterest = 0;

  if (maturityOption === 'aro-plus') {
    let runningBalance = numericPrincipal;
    let totalGross = 0;
    let totalTax = 0;
    const monthlyRate = tenorConfig.rate / 12;

    for (let month = 1; month <= tenorConfig.months; month += 1) {
      const monthGross = runningBalance * monthlyRate;
      const monthTax = isTaxable ? monthGross * DEPOSIT_TAX_RATE : 0;
      const monthNet = monthGross - monthTax;
      totalGross += monthGross;
      totalTax += monthTax;
      runningBalance += monthNet;
    }

    grossInterest = Math.round(totalGross);
    taxAmount = Math.round(totalTax);
    netInterest = Math.round(runningBalance - numericPrincipal);
  } else {
    const rawGross = numericPrincipal * tenorConfig.rate * (tenorConfig.months / 12);
    grossInterest = Math.round(rawGross);
    taxAmount = isTaxable ? Math.round(rawGross * DEPOSIT_TAX_RATE) : 0;
    netInterest = grossInterest - taxAmount;
  }

  const totalAtMaturity = numericPrincipal + netInterest;

  return {
    isValid: true,
    error: '',
    principal: numericPrincipal,
    tenor: tenorConfig,
    maturityOption,
    isTaxable,
    grossInterest,
    taxAmount,
    netInterest,
    totalAtMaturity,
  };
}

/**
 * Menghitung simulasi cicilan kredit dengan skema bunga flat.
 * Total bunga = Pokok pinjaman × Bunga bulanan × Jumlah bulan
 * Cicilan per bulan = (Pokok pinjaman + Total bunga) / Jumlah bulan
 */
export function calculateCreditSimulation({
  principal,
  tenorMonths,
  monthlyFlatRate,
  minPlafon,
  maxPlafon,
  allowedTenors = [],
}) {
  const numericPrincipal = Number(principal) || 0;
  const rawTenor = Number(tenorMonths);
  const numericTenor =
    allowedTenors.length > 0
      ? allowedTenors.includes(rawTenor)
        ? rawTenor
        : allowedTenors[0]
      : rawTenor || 12;

  if (numericPrincipal < minPlafon) {
    return {
      isValid: false,
      error: `Nominal pinjaman minimal Rp ${new Intl.NumberFormat('id-ID').format(minPlafon)}.`,
      principal: numericPrincipal,
      tenorMonths: numericTenor,
      monthlyFlatRate,
      monthlyPrincipal: 0,
      monthlyInterest: 0,
      monthlyInstallment: 0,
      totalInterest: 0,
      totalPayment: 0,
    };
  }

  if (numericPrincipal > maxPlafon) {
    return {
      isValid: false,
      error: `Nominal pinjaman maksimal Rp ${new Intl.NumberFormat('id-ID').format(maxPlafon)}.`,
      principal: numericPrincipal,
      tenorMonths: numericTenor,
      monthlyFlatRate,
      monthlyPrincipal: 0,
      monthlyInterest: 0,
      monthlyInstallment: 0,
      totalInterest: 0,
      totalPayment: 0,
    };
  }

  const totalInterest = Math.round(numericPrincipal * monthlyFlatRate * numericTenor);
  const totalPayment = numericPrincipal + totalInterest;
  const monthlyInstallment = Math.round(totalPayment / numericTenor);
  const monthlyPrincipal = Math.round(numericPrincipal / numericTenor);
  const monthlyInterest = Math.round(totalInterest / numericTenor);

  return {
    isValid: true,
    error: '',
    principal: numericPrincipal,
    tenorMonths: numericTenor,
    monthlyFlatRate,
    monthlyPrincipal,
    monthlyInterest,
    monthlyInstallment,
    totalInterest,
    totalPayment,
  };
}
