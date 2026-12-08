import {
  DEPOSIT_MAX_AMOUNT,
  DEPOSIT_MIN_AMOUNT,
  DEPOSIT_STEP_AMOUNT,
  DEPOSIT_TENORS,
} from '../utils/financeCalculators.js';

const formatIdrCompact = (value) => `Rp${new Intl.NumberFormat('id-ID').format(value)}`;
const minDepositRate = DEPOSIT_TENORS[0].rateText;
const maxDepositRate = DEPOSIT_TENORS[DEPOSIT_TENORS.length - 1].rateText;
const depositRateRange = `${minDepositRate} – ${maxDepositRate}`;
const depositTenorList = DEPOSIT_TENORS.map((t) => t.months).join(', ');

export const SAVINGS_CATEGORIES = [
  { id: 'all', label: 'Semua Produk (4)' },
  { id: 'perorangan', label: 'Perorangan' },
  { id: 'umkm', label: 'UMKM & Usaha' },
  { id: 'deposito', label: 'Deposito Berjangka' },
];

export const SAVINGS_PRODUCTS = [
  {
    slug: 'sagi-simpan',
    code: 'SAGI-IND-01',
    category: 'perorangan',
    categoryBadge: 'TABUNGAN PERORANGAN',
    name: 'SAGI Simpan',
    minInitialDeposit: 100_000,
    minSubsequentDeposit: 10_000,
    minBalance: 50_000,
    rateText: '0,25%',
    monthlyAdminFee: 2_000,
    biFastFreeQuota: 10,
    biFastPostQuotaFee: 2_500,
    onlineTransferFee: 6_000,
    shortDesc:
      'Tabungan perorangan praktis untuk mahasiswa, pekerja, profesional, dan masyarakat umum dengan dashboard web, mutasi transaksi, ringkasan bulanan, serta dukungan layanan kantor cabang.',
    catalogDesc:
      'Tabungan perorangan untuk kebutuhan transaksi harian dengan setoran awal Rp100.000, kuota gratis BI-FAST 10× per bulan, serta akses dashboard web dan layanan cabang.',
    isFeatured: false,
    catalogMetrics: [
      { label: 'SETORAN AWAL', value: 'Rp100.000', highlight: false },
      { label: 'SALDO MINIMUM', value: 'Rp50.000', highlight: false },
      { label: 'SUKU BUNGA', value: '0,25%', suffix: 'p.a.', highlight: true },
      { label: 'BIAYA ADMIN', value: 'Rp2.000', suffix: '/bln', highlight: false },
    ],
    bonusBanner: 'Keuntungan Nasabah: Gratis transfer BI-FAST 10× per bulan (selanjutnya Rp2.500/trx)',
    catalogFeaturesTitle: 'FASILITAS UTAMA:',
    catalogFeatures: [
      'Dashboard web, riwayat/mutasi transaksi & ringkasan transaksi bulanan',
      'Gratis 10× transfer BI-FAST per bulan (di luar kuota Rp2.500/trx)',
      'Layanan kantor cabang serta setoran lanjutan ringan mulai Rp10.000',
    ],
    primaryCtaLabel: 'Detail SAGI Simpan',
    secondaryCtaLabel: 'Buka Rekening',
    heroMetrics: [
      { label: 'SETORAN AWAL', value: 'Rp100.000', note: 'Setoran lanjutan min. Rp10.000' },
      { label: 'SALDO MINIMUM', value: 'Rp50.000', note: 'Mengendap di rekening' },
      { label: 'SUKU BUNGA', value: '0,25%', note: 'per tahun (p.a.)' },
      { label: 'BIAYA ADMIN', value: 'Rp2.000', note: 'per bulan kalender' },
    ],
    cardVisual: {
      variant: 'personal',
      badge: 'Gratis BI-FAST • 10× Kuota/Bulan',
      cardTitle: 'SAGI SIMPAN',
      tierLabel: 'TABUNGAN PERORANGAN',
      holderName: 'NASABAH PERORANGAN',
      lastDigits: '8821',
      exp: '12/29',
      tag: 'GPN DEBIT',
    },
    advantagesTitle: 'Keunggulan & Fitur Layanan',
    advantagesSubtitle: 'Kemudahan pengelolaan tabungan perorangan yang transparan',
    advantages: [
      {
        title: 'Setoran awal dan lanjutan sangat terjangkau',
        desc: 'mulai Rp100.000 untuk pembukaan rekening dan minimum Rp10.000 untuk setoran selanjutnya.',
      },
      {
        title: 'Gratis transfer BI-FAST 10× setiap bulan',
        desc: 'dengan tarif transparan Rp2.500/transaksi setelah kuota habis, dan Rp6.000/transaksi untuk transfer antarbank online di luar kuota.',
      },
      {
        title: 'Dashboard web & riwayat/mutasi transaksi',
        desc: 'memudahkan pemantauan saldo, arus kas keluar-masuk, serta ringkasan transaksi bulanan.',
      },
      {
        title: 'Biaya administrasi & ketentuan tarif jelas',
        desc: 'biaya admin Rp2.000/bulan, penutupan rekening Rp25.000, serta biaya pasif Rp5.000/bulan jika saldo di bawah minimum dan tanpa transaksi 6 bulan berturut-turut.',
      },
      {
        title: 'Dukungan layanan kantor cabang',
        desc: 'mendampingi kebutuhan transaksi maupun konsultasi perbankan secara langsung.',
      },
    ],
    requirementsTitle: 'Persyaratan Pembukaan Rekening',
    requirementsSubtitle: 'Kriteria calon nasabah SAGI Simpan BANK SAGI',
    requirements: [
      {
        title: 'Warga Negara Indonesia (WNI)',
        desc: 'Berusia minimal 17 tahun untuk mahasiswa, pekerja, profesional, dan masyarakat umum.',
      },
      {
        title: 'KTP Valid',
        desc: 'Memiliki identitas diri (e-KTP) yang sah dan masih berlaku.',
      },
      {
        title: 'Nomor HP & Email Aktif',
        desc: 'Digunakan untuk verifikasi pembukaan rekening dan notifikasi transaksi.',
      },
      {
        title: 'Setoran Awal Rp100.000',
        desc: 'Dengan saldo minimum mengendap Rp50.000 dan setoran selanjutnya minimal Rp10.000.',
      },
    ],
    tariffTitle: 'Spesifikasi & Ketentuan Tarif',
    tariffSubtitle: 'Matriks parameter produk tabungan SAGI Simpan',
    tariffRows: [
      { label: 'Jenis Produk', value: 'Tabungan Perorangan' },
      { label: 'Target Nasabah', value: 'Mahasiswa, pekerja, profesional, masyarakat umum' },
      { label: 'Setoran Awal Minimum', value: 'Rp100.000', highlight: true },
      { label: 'Setoran Selanjutnya Minimum', value: 'Rp10.000' },
      { label: 'Saldo Minimum Mengendap', value: 'Rp50.000' },
      { label: 'Suku Bunga', value: '0,25% per tahun', highlight: true },
      { label: 'Biaya Administrasi Bulanan', value: 'Rp2.000 per bulan' },
      { label: 'Biaya Penutupan Rekening', value: 'Rp25.000' },
      {
        label: 'Biaya Saldo < Min. & Pasif 6 Bulan',
        value: 'Rp5.000 per bulan',
      },
      { label: 'Transfer BI-FAST Gratis', value: '10 kali per bulan', highlight: true },
      { label: 'BI-FAST Setelah Kuota Habis', value: 'Rp2.500 per transaksi' },
      { label: 'Transfer Antarbank Online (Luar Kuota)', value: 'Rp6.000 per transaksi' },
      {
        label: 'Fitur Layanan',
        value: 'Dashboard web, riwayat/mutasi, ringkasan bulanan & kantor cabang',
      },
    ],
    nextRecommendation: {
      title: 'Ingin memisahkan keuangan pribadi dan usaha UMKM Anda?',
      desc: 'Pelajari SAGI Simpan Usaha dengan bunga 0,30% p.a., bebas biaya admin Rp0, kuota transfer 20× BI-FAST gratis, dan fitur kategori pengeluaran usaha.',
      targetSlug: 'sagi-simpan-usaha',
      targetLabel: 'Lihat SAGI Simpan Usaha',
    },
  },
  {
    slug: 'sagi-simpan-usaha',
    code: 'SAGI-SMB-02',
    category: 'umkm',
    categoryBadge: 'UNGGULAN UMKM • TABUNGAN USAHA',
    name: 'SAGI Simpan Usaha',
    minInitialDeposit: 100_000,
    minSubsequentDeposit: 25_000,
    minBalance: 50_000,
    rateText: '0,30%',
    monthlyAdminFee: 0,
    biFastFreeQuota: 20,
    biFastPostQuotaFee: 2_500,
    onlineTransferFee: 6_000,
    shortDesc:
      'Tabungan usaha bagi pemilik usaha mikro dan kecil dengan bunga 0,30% per tahun, bebas biaya administrasi Rp0, dashboard web, ringkasan transaksi usaha, kategori pengeluaran, dan konsultasi kantor cabang.',
    catalogDesc:
      'Tabungan usaha untuk pemilik usaha mikro dan kecil dengan bunga 0,30% p.a., bebas biaya admin Rp0, dan kuota gratis 20× BI-FAST per bulan.',
    isFeatured: true,
    featuredTopLabel: 'UNGGULAN UMKM',
    catalogMetrics: [
      { label: 'SETORAN AWAL', value: 'Rp100.000', highlight: false },
      { label: 'SALDO MINIMUM', value: 'Rp50.000', highlight: false },
      { label: 'SUKU BUNGA', value: '0,30%', suffix: 'p.a.', highlight: true },
      { label: 'BIAYA ADMIN', value: 'Rp0', suffix: '/bln (Gratis)', highlight: true },
    ],
    bonusBanner: 'Dukungan Bisnis: Gratis transfer BI-FAST 20× per bulan & bebas admin Rp0',
    catalogFeaturesTitle: 'FASILITAS BISNIS:',
    catalogFeatures: [
      'Dashboard web, ringkasan transaksi usaha & kategori pengeluaran',
      'Gratis 20× transfer BI-FAST per bulan (setelahnya Rp2.500/trx)',
      'Bebas biaya admin Rp0/bulan & layanan konsultasi kantor cabang',
    ],
    primaryCtaLabel: 'Detail SAGI Simpan Usaha',
    secondaryCtaLabel: 'Buka Rekening Usaha',
    heroMetrics: [
      { label: 'SETORAN AWAL', value: 'Rp100.000', note: 'Setoran lanjutan min. Rp25.000' },
      { label: 'SALDO MINIMUM', value: 'Rp50.000', note: 'Mengendap di rekening' },
      { label: 'SUKU BUNGA', value: '0,30%', note: 'per tahun (p.a.)' },
      { label: 'BIAYA ADMIN', value: 'Rp0', note: 'Bebas biaya bulanan' },
    ],
    cardVisual: {
      variant: 'business',
      badge: 'Transfer BI-FAST 20× Bebas Biaya/Bln',
      cardTitle: 'SAGI SIMPAN USAHA',
      tierLabel: 'TABUNGAN USAHA',
      holderName: 'KEDAI KOPI SAGI / ALIFIA K.',
      lastDigits: '9924',
      exp: '12/29',
      tag: 'GPN SAGI',
    },
    advantagesTitle: 'Keunggulan & Fitur Usaha',
    advantagesSubtitle: 'Fitur pendukung tata kelola kas usaha mikro dan kecil',
    advantages: [
      {
        title: 'Bebas biaya administrasi bulanan Rp0',
        desc: 'dengan suku bunga kompetitif 0,30% per tahun untuk membantu efisiensi dana operasional UMKM.',
      },
      {
        title: 'Kuota gratis transfer BI-FAST 20× per bulan',
        desc: 'untuk pembayaran pemasok; setelah kuota habis dikenakan Rp2.500/transaksi dan transfer antarbank online di luar kuota Rp6.000/transaksi.',
      },
      {
        title: 'Dashboard web, ringkasan transaksi usaha & kategori pengeluaran',
        desc: 'memudahkan pemisahan kas operasional usaha dari pengeluaran pribadi sejak awal.',
      },
      {
        title: 'Ketentuan setoran & penutupan transparan',
        desc: 'setoran awal Rp100.000, setoran selanjutnya min. Rp25.000, penutupan Rp25.000, dan biaya Rp5.000/bln jika saldo di bawah minimum tanpa aktivitas usaha selama 6 bulan.',
      },
      {
        title: 'Konsultasi kantor cabang',
        desc: 'pendampingan langsung bagi pemilik usaha mikro dan kecil untuk pertumbuhan bisnis.',
      },
    ],
    requirementsTitle: 'Persyaratan Pembukaan Rekening',
    requirementsSubtitle: 'Kriteria pemilik usaha mikro dan kecil',
    requirements: [
      {
        title: 'Identitas Pemilik Usaha',
        desc: 'Identitas diri pemilik usaha yang sah dan masih berlaku sesuai ketentuan.',
      },
      {
        title: 'Nomor HP & Email Aktif',
        desc: 'Kontak aktif pemilik usaha untuk pengiriman konfirmasi transaksi dan akses layanan digital.',
      },
      {
        title: 'Bukti Kepemilikan Usaha',
        desc: 'Dokumen atau keterangan pendukung aktivitas usaha mikro maupun kecil yang dijalankan.',
      },
      {
        title: 'Setoran Awal Rp100.000',
        desc: 'Dengan saldo minimum Rp50.000 dan setoran selanjutnya minimal Rp25.000.',
      },
    ],
    tariffTitle: 'Spesifikasi & Ketentuan Tarif',
    tariffSubtitle: 'Matriks parameter produk SAGI Simpan Usaha',
    tariffRows: [
      { label: 'Jenis Produk', value: 'Tabungan Usaha' },
      { label: 'Target Nasabah', value: 'Pemilik usaha mikro dan kecil' },
      { label: 'Setoran Awal Minimum', value: 'Rp100.000', highlight: true },
      { label: 'Setoran Selanjutnya Minimum', value: 'Rp25.000' },
      { label: 'Saldo Minimum Mengendap', value: 'Rp50.000' },
      { label: 'Suku Bunga', value: '0,30% per tahun', highlight: true },
      { label: 'Biaya Administrasi Bulanan', value: 'Rp0 per bulan', highlight: true },
      { label: 'Biaya Penutupan Rekening', value: 'Rp25.000' },
      {
        label: 'Biaya Saldo < Min. & Pasif 6 Bulan',
        value: 'Rp5.000 per bulan',
      },
      { label: 'Transfer BI-FAST Gratis', value: '20 kali per bulan', highlight: true },
      { label: 'BI-FAST Setelah Kuota Habis', value: 'Rp2.500 per transaksi' },
      { label: 'Transfer Antarbank Online (Luar Kuota)', value: 'Rp6.000 per transaksi' },
      {
        label: 'Fitur Layanan',
        value: 'Dashboard web, ringkasan transaksi usaha, kategori pengeluaran & konsultasi cabang',
      },
    ],
    nextRecommendation: {
      title: 'Usaha Anda membutuhkan rekening giro dengan e-statement & instruksi pembayaran bisnis?',
      desc: 'Pelajari SAGI Giro dengan bebas biaya administrasi Rp0/bulan, instruksi transfer/pembayaran usaha, laporan bulanan, dan verifikasi kantor cabang.',
      targetSlug: 'sagi-giro',
      targetLabel: 'Lihat SAGI Giro',
    },
  },
  {
    slug: 'sagi-giro',
    code: 'SAGI-GIR-03',
    category: 'umkm',
    categoryBadge: 'REKENING GIRO USAHA • SAGI-GIR-03',
    name: 'SAGI Giro',
    minInitialDeposit: 1_000_000,
    minBalance: 500_000,
    rateText: '0,25%',
    monthlyAdminFee: 0,
    shortDesc:
      'Rekening giro usaha bebas biaya administrasi Rp0 per bulan dengan bunga giro 0,25% per tahun, instruksi transfer/pembayaran usaha, e-statement, riwayat transaksi, laporan bulanan, dan verifikasi kantor cabang.',
    catalogDesc:
      'Rekening giro usaha dengan biaya admin Rp0/bulan, bunga giro 0,25% p.a., e-statement, laporan bulanan, dan instruksi pembayaran bisnis.',
    isFeatured: false,
    catalogMetrics: [
      { label: 'SETORAN AWAL', value: 'Rp1.000.000', highlight: false },
      { label: 'SALDO MINIMUM', value: 'Rp500.000', highlight: false },
      { label: 'BUNGA GIRO', value: '0,25%', suffix: 'p.a.', highlight: true },
      { label: 'BIAYA ADMIN', value: 'Rp0', suffix: '/bln (Gratis)', highlight: true },
    ],
    bonusBanner: 'Efisiensi Bisnis: Biaya administrasi Rp0/bulan lengkap dengan e-statement & laporan bulanan',
    catalogFeaturesTitle: 'FASILITAS GIRO:',
    catalogFeatures: [
      'Instruksi transfer/pembayaran usaha & verifikasi kantor cabang',
      'E-statement, riwayat transaksi & laporan bulanan terstruktur',
      'Bebas biaya administrasi bulanan (Rp0/bulan)',
    ],
    primaryCtaLabel: 'Detail Giro',
    secondaryCtaLabel: 'Ajukan SAGI Giro',
    heroMetrics: [
      { label: 'SETORAN AWAL', value: 'Rp1.000.000', note: 'Skala transaksi usaha' },
      { label: 'SALDO MINIMUM', value: 'Rp500.000', note: 'Mengendap di rekening' },
      { label: 'BUNGA GIRO', value: '0,25%', note: 'per tahun (p.a.)' },
      { label: 'BIAYA ADMIN', value: 'Rp0', note: 'per bulan kalender' },
    ],
    cardVisual: {
      variant: 'giro',
      badge: 'REKENING GIRO USAHA',
      headline: 'E-Statement, Instruksi Pembayaran & Laporan Bulanan',
      accountLabel: 'REKENING GIRO USAHA BANK SAGI',
      accountNumber: '9840 •••• •••• 4120',
      holderName: 'PT SAGI SINERGI MANDIRI',
      office: 'SENTRA PALEMBANG',
    },
    advantagesTitle: 'Keunggulan & Fitur Giro Usaha',
    advantagesSubtitle: 'Solusi tata kelola lalu lintas pembayaran bisnis yang rapi dan bebas biaya admin',
    advantages: [
      {
        title: 'Bebas biaya administrasi Rp0 per bulan',
        desc: 'disertai bunga giro kompetitif 0,25% per tahun untuk saldo rekening giro usaha.',
      },
      {
        title: 'Instruksi transfer dan pembayaran usaha',
        desc: 'mendukung kebutuhan antarbank, SKN, RTGS, dan BI-FAST sesuai tarif bank yang berlaku.',
      },
      {
        title: 'E-statement, riwayat transaksi, dan laporan bulanan',
        desc: 'mempermudah rekonsiliasi pembukuan dan pelaporan arus kas usaha secara berkala.',
      },
      {
        title: 'Verifikasi kantor cabang & ketentuan transparan',
        desc: 'biaya penutupan rekening Rp50.000 dan biaya cek atau instruksi pembayaran ditolak karena dana tidak mencukupi sebesar Rp50.000.',
      },
    ],
    requirementsTitle: 'Persyaratan Pembukaan Rekening',
    requirementsSubtitle: 'Kelengkapan data pemilik/pengurus dan dokumen usaha',
    requirements: [
      {
        title: 'Identitas Pemilik / Pengurus',
        desc: 'Identitas resmi pemilik usaha atau pengurus yang berwenang mengelola rekening giro.',
      },
      {
        title: 'Dokumen Usaha',
        desc: 'Kelengkapan profil dan dokumen aktivitas usaha yang masih aktif.',
      },
      {
        title: 'Legalitas Terkait & Administrasi',
        desc: 'Dokumen legalitas usaha yang relevan serta kelengkapan administrasi pembukaan rekening sesuai ketentuan.',
      },
      {
        title: 'Setoran Awal Rp1.000.000',
        desc: 'Dengan saldo minimum mengendap Rp500.000 pada rekening giro usaha.',
      },
    ],
    tariffTitle: 'Spesifikasi & Ketentuan Tarif',
    tariffSubtitle: 'Ketentuan operasional rekening SAGI Giro',
    tariffRows: [
      { label: 'Jenis Produk', value: 'Rekening Giro Usaha' },
      { label: 'Setoran Awal Minimum', value: 'Rp1.000.000', highlight: true },
      { label: 'Saldo Minimum Mengendap', value: 'Rp500.000' },
      { label: 'Bunga Giro', value: '0,25% per tahun', highlight: true },
      { label: 'Biaya Administrasi Bulanan', value: 'Rp0 per bulan', highlight: true },
      { label: 'Biaya Penutupan Rekening', value: 'Rp50.000' },
      {
        label: 'Tolakan Cek / Instruksi Dana Kurang',
        value: 'Rp50.000',
      },
      {
        label: 'Biaya Transfer (Antarbank, SKN, RTGS, BI-FAST)',
        value: 'Mengikuti tarif bank yang berlaku',
      },
      {
        label: 'Fitur Layanan',
        value: 'Instruksi transfer/pembayaran usaha, e-statement, riwayat, laporan bulanan & verifikasi cabang',
      },
    ],
    nextRecommendation: {
      title: 'Memiliki dana mengendap yang ingin dioptimalkan secara berjangka?',
      desc: `Hitung estimasi imbal hasil penempatan dana dengan SAGI Depo berjangka ${depositTenorList} bulan hingga ${formatIdrCompact(DEPOSIT_MAX_AMOUNT)} tanpa biaya administrasi.`,
      targetSlug: 'sagi-depo',
      targetLabel: 'Lihat SAGI Depo',
    },
  },
  {
    slug: 'sagi-depo',
    code: 'SAGI-DEP-04',
    category: 'deposito',
    categoryBadge: 'DEPOSITO BERJANGKA • SIMPANAN TERENCANA',
    name: 'SAGI Depo',
    minInitialDeposit: DEPOSIT_MIN_AMOUNT,
    maxDepositAmount: DEPOSIT_MAX_AMOUNT,
    stepDepositAmount: DEPOSIT_STEP_AMOUNT,
    rateText: depositRateRange,
    monthlyAdminFee: 0,
    shortDesc: `Deposito berjangka mulai ${formatIdrCompact(DEPOSIT_MIN_AMOUNT)} (kelipatan ${formatIdrCompact(DEPOSIT_STEP_AMOUNT)}) dengan suku bunga ${depositRateRange} per tahun, pilihan tenor ${depositTenorList} bulan, opsi ARO, ARO Plus, Non-ARO, dan kalkulator hingga ${formatIdrCompact(DEPOSIT_MAX_AMOUNT)}.`,
    catalogDesc: `Penempatan dana berjangka mulai ${formatIdrCompact(DEPOSIT_MIN_AMOUNT)} (kelipatan ${formatIdrCompact(DEPOSIT_STEP_AMOUNT)}) dengan bunga ${depositRateRange} p.a. tanpa biaya administrasi.`,
    isFeatured: false,
    catalogMetrics: [
      { label: 'MIN. PENEMPATAN', value: formatIdrCompact(DEPOSIT_MIN_AMOUNT), highlight: false },
      { label: 'SUKU BUNGA', value: depositRateRange, suffix: 'p.a.', highlight: true },
      { label: 'PILIHAN TENOR', value: `${depositTenorList} Bln`, highlight: false },
      { label: 'BIAYA ADMIN', value: 'Rp0', suffix: '(Gratis)', highlight: true },
    ],
    bonusBanner: 'Tanpa Biaya Admin: Kelipatan Rp500.000 dengan opsi ARO, ARO Plus, atau Non-ARO',
    catalogFeaturesTitle: 'FASILITAS PENEMPATAN:',
    catalogFeatures: [
      `Kalkulator deposito s.d. ${formatIdrCompact(DEPOSIT_MAX_AMOUNT)} & pilihan tenor ${depositTenorList} bulan`,
      'Skema perpanjangan otomatis: ARO, ARO Plus & Non-ARO',
      'Tanpa biaya administrasi (Rp0)',
    ],
    primaryCtaLabel: 'Detail Deposito',
    secondaryCtaLabel: 'Ajukan SAGI Depo',
    heroMetrics: [
      {
        label: 'MIN. PENEMPATAN',
        value: formatIdrCompact(DEPOSIT_MIN_AMOUNT),
        note: `Kelipatan ${formatIdrCompact(DEPOSIT_STEP_AMOUNT)}`,
      },
      { label: 'SUKU BUNGA', value: depositRateRange, note: 'p.a. sesuai pilihan tenor' },
      { label: 'PILIHAN TENOR', value: depositTenorList, note: 'Bulan kalender' },
      { label: 'BIAYA ADMIN', value: 'Rp0', note: 'Tanpa biaya administrasi' },
    ],
    advantagesTitle: 'Keunggulan & Fitur Deposito',
    advantagesSubtitle: 'Fleksibilitas penempatan dana berjangka dengan ketentuan transparan',
    advantages: [
      {
        title: `Penempatan minimum ${formatIdrCompact(DEPOSIT_MIN_AMOUNT)} dengan kelipatan ${formatIdrCompact(DEPOSIT_STEP_AMOUNT)}`,
        desc: `serta dukungan kalkulator simulasi deposito hingga ${formatIdrCompact(DEPOSIT_MAX_AMOUNT)}.`,
      },
      {
        title: 'Tanpa biaya administrasi (Rp0)',
        desc: 'untuk pembukaan maupun pengelolaan deposito berjangka.',
      },
      {
        title: `Pilihan tenor ${depositTenorList} bulan`,
        desc: `dengan bunga bertingkat: ${DEPOSIT_TENORS.map((t) => `${t.label} (${t.rateText})`).join(', ')} per tahun.`,
      },
      {
        title: 'Skema perpanjangan otomatis lengkap',
        desc: 'tersedia opsi ARO Pokok, ARO Plus (pokok + bunga), maupun Non-ARO saat jatuh tempo.',
      },
      {
        title: 'Ketentuan pencairan sebelum jatuh tempo jelas',
        desc: 'dikenakan penalti 1% dari pokok ditambah penyesuaian bunga yang sudah berjalan.',
      },
    ],
    requirementsTitle: 'Persyaratan Penempatan Deposito',
    requirementsSubtitle: 'Ketentuan pembukaan penempatan dana SAGI Depo',
    requirements: [
      {
        title: 'WNI & Usia Minimal 17 Tahun',
        desc: 'Diperuntukkan bagi Warga Negara Indonesia yang telah berusia minimal 17 tahun.',
      },
      {
        title: 'KTP Valid',
        desc: 'Memiliki identitas diri (e-KTP) resmi yang sah dan masih berlaku.',
      },
      {
        title: 'Rekening Sumber Dana & Email Aktif',
        desc: 'Memiliki rekening sumber dana BANK SAGI serta alamat email aktif untuk konfirmasi penempatan.',
      },
    ],
    tariffTitle: 'Spesifikasi Tarif & Ketentuan Penempatan',
    tariffSubtitle: 'Ringkasan parameter produk SAGI Depo',
    tariffRows: [
      { label: 'Jenis Produk', value: 'Deposito Berjangka' },
      { label: 'Penempatan Minimum', value: formatIdrCompact(DEPOSIT_MIN_AMOUNT), highlight: true },
      { label: 'Kelipatan Penempatan', value: formatIdrCompact(DEPOSIT_STEP_AMOUNT) },
      { label: 'Maksimum Nominal Kalkulator', value: formatIdrCompact(DEPOSIT_MAX_AMOUNT) },
      { label: 'Pilihan Tenor', value: `${depositTenorList} Bulan` },
      {
        label: 'Suku Bunga (p.a.)',
        value: DEPOSIT_TENORS.map((t) => `${t.months} Bln: ${t.rateText}`).join(' • '),
        highlight: true,
      },
      { label: 'Biaya Administrasi', value: 'Rp0 (Tanpa biaya administrasi)', highlight: true },
      { label: 'Pilihan Jatuh Tempo', value: 'ARO, ARO Plus, dan Non-ARO' },
      {
        label: 'Penalti Pencairan Sebelum Jatuh Tempo',
        value: '1% dari pokok + penyesuaian bunga berjalan',
      },
      { label: 'Ketentuan Pajak Bunga', value: 'PPh Final 20% (untuk pokok > Rp7.500.000)' },
    ],
  },
];

export const SAVINGS_COMPARISON_ROWS = [
  {
    parameter: 'Jenis Produk',
    values: {
      'sagi-simpan': 'Tabungan Perorangan',
      'sagi-simpan-usaha': 'Tabungan Usaha',
      'sagi-giro': 'Rekening Giro Usaha',
      'sagi-depo': 'Deposito Berjangka',
    },
  },
  {
    parameter: 'Target Nasabah',
    values: {
      'sagi-simpan': 'Mahasiswa, pekerja, profesional & umum',
      'sagi-simpan-usaha': 'Pemilik usaha mikro dan kecil',
      'sagi-giro': 'Pemilik usaha & badan usaha',
      'sagi-depo': 'WNI ≥ 17 tahun & pelaku usaha',
    },
  },
  {
    parameter: 'Setoran / Penempatan Awal',
    values: {
      'sagi-simpan': 'Rp100.000',
      'sagi-simpan-usaha': 'Rp100.000',
      'sagi-giro': 'Rp1.000.000',
      'sagi-depo': 'Rp1.000.000 (kelipatan Rp500.000)',
    },
  },
  {
    parameter: 'Setoran Selanjutnya Min.',
    values: {
      'sagi-simpan': 'Rp10.000',
      'sagi-simpan-usaha': 'Rp25.000',
      'sagi-giro': 'Sesuai transaksi giro',
      'sagi-depo': 'N/A (Penempatan berjangka)',
    },
  },
  {
    parameter: 'Saldo Minimum Mengendap',
    values: {
      'sagi-simpan': 'Rp50.000',
      'sagi-simpan-usaha': 'Rp50.000',
      'sagi-giro': 'Rp500.000',
      'sagi-depo': 'Sesuai nominal penempatan',
    },
  },
  {
    parameter: 'Suku Bunga (p.a.)',
    values: {
      'sagi-simpan': '0,25% per tahun',
      'sagi-simpan-usaha': '0,30% per tahun',
      'sagi-giro': '0,25% per tahun',
      'sagi-depo': `${depositRateRange} per tahun`,
    },
  },
  {
    parameter: 'Biaya Administrasi Bulanan',
    values: {
      'sagi-simpan': 'Rp2.000 / bln',
      'sagi-simpan-usaha': 'Rp0 / bln',
      'sagi-giro': 'Rp0 / bln',
      'sagi-depo': 'Rp0 (Tanpa biaya admin)',
    },
  },
  {
    parameter: 'Biaya Penutupan / Penalti',
    values: {
      'sagi-simpan': 'Penutupan Rp25.000',
      'sagi-simpan-usaha': 'Penutupan Rp25.000',
      'sagi-giro': 'Penutupan Rp50.000',
      'sagi-depo': 'Cair dini: 1% pokok + penyesuaian bunga',
    },
  },
  {
    parameter: 'Transfer BI-FAST Gratis',
    values: {
      'sagi-simpan': '10× / bln (lalu Rp2.500)',
      'sagi-simpan-usaha': '20× / bln (lalu Rp2.500)',
      'sagi-giro': 'Mengikuti tarif bank',
      'sagi-depo': 'N/A (Penempatan berjangka)',
    },
  },
  {
    parameter: 'Fitur Khas Utama',
    values: {
      'sagi-simpan': 'Dashboard web, mutasi & ringkasan bulanan',
      'sagi-simpan-usaha': 'Kategori pengeluaran & ringkasan usaha',
      'sagi-giro': 'E-statement, instruksi usaha & verifikasi cabang',
      'sagi-depo': 'Kalkulator s.d. Rp1 M, ARO, ARO Plus & Non-ARO',
    },
  },
];

export function getSavingsProductBySlug(slug) {
  return SAVINGS_PRODUCTS.find((item) => item.slug === slug);
}
