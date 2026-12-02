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
    categoryBadge: 'TABUNGAN PERORANGAN REGULER',
    name: 'SAGI Simpan',
    shortDesc:
      'Tabungan harian praktis dengan ringkasan transaksi bulanan untuk mahasiswa, pekerja, profesional, dan masyarakat umum yang membutuhkan likuiditas fleksibel.',
    catalogDesc:
      'Tabungan harian praktis dengan ringkasan transaksi bulanan untuk mahasiswa, pekerja, dan masyarakat umum yang membutuhkan likuiditas fleksibel.',
    isFeatured: false,
    catalogMetrics: [
      { label: 'SETORAN AWAL', value: 'Rp100.000', highlight: false },
      { label: 'SALDO MINIMUM', value: 'Rp50.000', highlight: false },
      { label: 'SUKU BUNGA', value: '0,25%', suffix: 'p.a.', highlight: true },
      { label: 'BIAYA ADMIN', value: 'Rp0', suffix: '(Bebas Biaya)', highlight: true },
    ],
    bonusBanner: 'Keuntungan Nasabah: Bebas biaya transfer BI-FAST 10× per bulan',
    catalogFeaturesTitle: 'FASILITAS UTAMA:',
    catalogFeatures: [
      'Bebas biaya administrasi bulanan (Rp0)',
      'Gratis 10× transfer BI-FAST per bulan',
      'Ringkasan transaksi bulanan & akses layanan digital 24/7',
    ],
    primaryCtaLabel: 'Detail SAGI Simpan',
    secondaryCtaLabel: 'Buka Rekening',
    heroMetrics: [
      { label: 'SETORAN AWAL', value: 'Rp100.000', note: 'Sangat terjangkau' },
      { label: 'SALDO MINIMUM', value: 'Rp50.000', note: 'Mengendap di rekening' },
      { label: 'SUKU BUNGA', value: '0,25%', note: 'p.a. dihitung harian' },
      { label: 'BIAYA ADMIN', value: 'Rp0', note: 'Bebas biaya bulanan' },
    ],
    cardVisual: {
      variant: 'personal',
      badge: 'Bebas Biaya BI-FAST • 10× Kuota/Bulan',
      cardTitle: 'SAGI SIMPAN',
      tierLabel: 'SAGI SIMPAN REGULER',
      holderName: 'NASABAH PERORANGAN',
      lastDigits: '8821',
      exp: '12/29',
      tag: 'GPN DEBIT',
    },
    advantagesTitle: 'Keunggulan & Manfaat Utama',
    advantagesSubtitle: 'Fitur terdepan untuk kenyamanan transaksi harian',
    advantages: [
      {
        title: 'Bebas biaya administrasi bulanan (Rp0)',
        desc: 'tanpa syarat saldo mengendap jutaan rupiah untuk kebutuhan tabungan harian.',
      },
      {
        title: 'Setoran awal ringan mulai Rp100.000',
        desc: 'dengan saldo minimum mengendap Rp50.000 yang tetap terjangkau.',
      },
      {
        title: 'Gratis transfer BI-FAST 10× setiap bulan',
        desc: 'untuk kebutuhan transaksi ke berbagai bank secara praktis dan hemat.',
      },
      {
        title: 'Ringkasan transaksi bulanan otomatis',
        desc: 'memudahkan pemantauan arus kas pribadi dan catatan pengeluaran rutin.',
      },
      {
        title: 'Akses layanan digital 24/7',
        desc: 'terhubung dengan transfer, QRIS, pembayaran tagihan, dan top up e-wallet.',
      },
    ],
    requirementsTitle: 'Persyaratan Pembukaan Rekening',
    requirementsSubtitle: 'Kriteria umum calon nasabah BANK SAGI',
    requirements: [
      {
        title: 'Identitas Diri (e-KTP)',
        desc: 'Mengisi nama lengkap dan identitas diri sesuai dokumen resmi yang berlaku.',
      },
      {
        title: 'Usia Minimal 17 Tahun',
        desc: 'Diperuntukkan bagi mahasiswa, pekerja, dan nasabah perorangan.',
      },
      {
        title: 'Kontak Aktif Pribadi',
        desc: 'Nomor ponsel dan alamat surel aktif untuk pengiriman konfirmasi rekening.',
      },
      {
        title: 'Setoran Awal Rp100.000',
        desc: 'Setoran pembukaan rekening awal setelah pengajuan rekening diverifikasi.',
      },
    ],
    tariffTitle: 'Spesifikasi & Ketentuan Tarif',
    tariffSubtitle: 'Matriks parameter produk tabungan SAGI Simpan',
    tariffRows: [
      { label: 'Jenis Produk', value: 'Tabungan Perorangan Konvensional' },
      { label: 'Sasaran Nasabah', value: 'Mahasiswa, pekerja, profesional, masyarakat umum' },
      { label: 'Setoran Awal Minimum', value: 'Rp100.000', highlight: true },
      { label: 'Saldo Minimum Mengendap', value: 'Rp50.000' },
      { label: 'Suku Bunga', value: '0,25% per tahun (p.a.)', highlight: true },
      { label: 'Skema Perhitungan Bunga', value: 'Dihitung berdasarkan saldo harian' },
      { label: 'Biaya Administrasi Rekening', value: 'Rp0 (Bebas Biaya Bulanan)', highlight: true },
      { label: 'Kuota Bebas Transfer BI-FAST', value: '10 kali per bulan' },
      { label: 'Ringkasan Transaksi', value: 'Ringkasan transaksi bulanan otomatis' },
    ],
    nextRecommendation: {
      title: 'Ingin memisahkan keuangan pribadi dan usaha UMKM Anda?',
      desc: 'Pelajari SAGI Simpan Usaha dengan kuota transfer 20× BI-FAST gratis dan fitur pengelolaan dana pribadi serta usaha terpisah.',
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
    shortDesc:
      'Dirancang khusus bagi pemilik usaha mikro dan kecil untuk memisahkan dana pribadi dan operasional usaha secara rapi, transparan, dan terarah.',
    catalogDesc:
      'Tabungan usaha terpadu untuk memisahkan dana pribadi dan operasional bisnis UMKM, dilengkapi kategori transaksi usaha dan pemisahan kas.',
    isFeatured: true,
    featuredTopLabel: 'UNGGULAN UMKM',
    catalogMetrics: [
      { label: 'SETORAN AWAL', value: 'Rp100.000', highlight: false },
      { label: 'SALDO MINIMUM', value: 'Rp50.000', highlight: false },
      { label: 'SUKU BUNGA', value: '0,25%', suffix: 'p.a.', highlight: true },
      { label: 'BIAYA ADMIN', value: 'Rp0', suffix: '(Gratis)', highlight: true },
    ],
    bonusBanner: 'Dukungan Bisnis: Bebas biaya transfer BI-FAST 20× per bulan',
    catalogFeaturesTitle: 'FASILITAS BISNIS:',
    catalogFeatures: [
      'Kategori transaksi usaha & ringkasan transaksi terstruktur',
      'Fitur pengelolaan dana pribadi & usaha terpisah',
      'Gratis 20× transfer BI-FAST per bulan untuk pembayaran vendor',
    ],
    primaryCtaLabel: 'Detail SAGI Simpan Usaha',
    secondaryCtaLabel: 'Buka Rekening Usaha',
    heroMetrics: [
      { label: 'SETORAN AWAL', value: 'Rp100.000', note: 'Terjangkau untuk UMKM' },
      { label: 'SALDO MINIMUM', value: 'Rp50.000', note: 'Mengendap di rekening' },
      { label: 'SUKU BUNGA', value: '0,25%', note: 'p.a. dihitung harian' },
      { label: 'BIAYA ADMIN', value: 'Rp0', note: 'Bebas biaya bulanan' },
    ],
    cardVisual: {
      variant: 'business',
      badge: 'Transfer BI-FAST 20× Bebas Biaya/Bln',
      cardTitle: 'SAGI SIMPAN USAHA',
      tierLabel: 'BUSINESS DEBIT',
      holderName: 'KEDAI KOPI SAGI / ALIFIA K.',
      lastDigits: '9924',
      exp: '12/29',
      tag: 'GPN SAGI',
    },
    advantagesTitle: 'Keunggulan & Manfaat Usaha',
    advantagesSubtitle: 'Fitur terdepan pendukung kelancaran bisnis UMKM',
    advantages: [
      {
        title: 'Pemisahan dana pribadi dan kas operasional usaha',
        desc: 'membantu pemilik usaha menjaga disiplin arus kas sejak langkah awal.',
      },
      {
        title: 'Bebas biaya administrasi bulanan Rp0',
        desc: 'tanpa syarat saldo mengendap tinggi yang membebani perputaran modal.',
      },
      {
        title: 'Kuota gratis transfer BI-FAST 20× per bulan',
        desc: 'untuk efisiensi transaksi ke pemasok, bahan baku, dan mitra bisnis.',
      },
      {
        title: 'Kategori transaksi usaha & ringkasan transaksi',
        desc: 'memudahkan pelacakan pos operasional vs kebutuhan pribadi secara akurat.',
      },
      {
        title: 'Terintegrasi dengan layanan digital 24/7',
        desc: 'terhubung ke transfer, penerimaan QRIS usaha, dan pembayaran tagihan.',
      },
    ],
    requirementsTitle: 'Persyaratan Pembukaan Rekening',
    requirementsSubtitle: 'Kriteria pemilik usaha & dokumen legalitas dasar',
    requirements: [
      {
        title: 'Identitas Pemilik Usaha',
        desc: 'Nama lengkap pemilik dan nomor identitas sesuai e-KTP yang berlaku.',
      },
      {
        title: 'Nama & Bidang Usaha UMKM',
        desc: 'Informasi jenis usaha aktif (kuliner, perdagangan, jasa, kriya, dsb.).',
      },
      {
        title: 'Kontak Aktif Bisnis/Pribadi',
        desc: 'Nomor ponsel dan alamat surel untuk pengiriman notifikasi dan laporan rekening.',
      },
      {
        title: 'Setoran Awal Rp100.000',
        desc: 'Setoran pembukaan rekening usaha yang langsung tercatat pada saldo efektif.',
      },
    ],
    tariffTitle: 'Spesifikasi & Ketentuan Tarif',
    tariffSubtitle: 'Matriks parameter produk SAGI Simpan Usaha',
    tariffRows: [
      { label: 'Jenis Produk', value: 'Tabungan Transaksi Usaha Konvensional' },
      { label: 'Sasaran Nasabah', value: 'Pemilik UMKM, wirausaha mandiri & pedagang' },
      { label: 'Setoran Awal Minimum', value: 'Rp100.000', highlight: true },
      { label: 'Saldo Minimum Mengendap', value: 'Rp50.000' },
      { label: 'Suku Bunga', value: '0,25% per tahun (p.a.)', highlight: true },
      { label: 'Biaya Administrasi Rekening', value: 'Rp0 (Bebas Biaya Bulanan)', highlight: true },
      { label: 'Kuota Bebas Transfer BI-FAST', value: '20 kali per bulan' },
      { label: 'Fitur Pengelolaan Kas', value: 'Kategori transaksi & pemisahan dana pribadi/usaha' },
      { label: 'Ringkasan Mutasi', value: 'Ringkasan transaksi bulanan & kategori usaha' },
    ],
    nextRecommendation: {
      title: 'Usaha Anda berkembang dengan volume transaksi bisnis yang lebih besar?',
      desc: 'Pelajari SAGI Giro dengan pencatatan transaksi terstruktur, laporan transaksi yang dapat diunduh, dan layanan konsultasi cabang.',
      targetSlug: 'sagi-giro',
      targetLabel: 'Lihat SAGI Giro',
    },
  },
  {
    slug: 'sagi-giro',
    code: 'SAGI-GIR-03',
    category: 'umkm',
    categoryBadge: 'GIRO USAHA BERKEMBANG • SAGI-GIR-03',
    name: 'SAGI Giro',
    shortDesc:
      'Rekening transaksi bisnis untuk usaha berkembang, pemilik bisnis, dan badan usaha dengan pencatatan arus dana terstruktur serta laporan yang dapat diunduh.',
    catalogDesc:
      'Rekening transaksi bisnis intensif dengan pencatatan transaksi terstruktur, laporan transaksi yang dapat diunduh, dan layanan konsultasi cabang.',
    isFeatured: false,
    catalogMetrics: [
      { label: 'SETORAN AWAL', value: 'Rp1.000.000', highlight: false },
      { label: 'SALDO MINIMUM', value: 'Rp500.000', highlight: false },
      { label: 'JASA GIRO', value: '0,25%', suffix: 'p.a.', highlight: true },
      { label: 'BIAYA ADMIN', value: 'Rp15.000', suffix: '/bln', highlight: false },
    ],
    bonusBanner: 'Kelengkapan Bisnis: Pencatatan transaksi terstruktur & konsultasi cabang',
    catalogFeaturesTitle: 'FASILITAS GIRO:',
    catalogFeatures: [
      'Laporan transaksi terstruktur yang dapat diunduh kapan saja',
      'Pencatatan transaksi bisnis intensif dan tertib',
      'Layanan konsultasi cabang (kantor operasional Palembang)',
    ],
    primaryCtaLabel: 'Detail Giro',
    secondaryCtaLabel: 'Ajukan SAGI Giro',
    heroMetrics: [
      { label: 'SETORAN AWAL', value: 'Rp1.000.000', note: 'Skala bisnis aktif' },
      { label: 'SALDO MINIMUM', value: 'Rp500.000', note: 'Mengendap di rekening' },
      { label: 'JASA GIRO', value: '0,25%', note: 'p.a. saldo rata-rata' },
      { label: 'BIAYA ADMIN', value: 'Rp15.000', note: 'per bulan kalender' },
    ],
    cardVisual: {
      variant: 'giro',
      badge: 'LAYANAN BISNIS DIGITAL',
      headline: 'Laporan Transaksi & Arus Kas Bisnis Terstruktur',
      accountLabel: 'REKENING GIRO USAHA BANK SAGI',
      accountNumber: '9840 •••• •••• 4120',
      holderName: 'PT SAGI SINERGI MANDIRI',
      office: 'SENTRA PALEMBANG',
    },
    advantagesTitle: 'Keunggulan & Manfaat Bisnis',
    advantagesSubtitle: 'Solusi perbankan untuk likuiditas & tata kelola kas usaha',
    advantages: [
      {
        title: 'Pencatatan transaksi terstruktur',
        desc: 'memudahkan pemantauan arus kas masuk dan keluar untuk pembukuan bisnis.',
      },
      {
        title: 'Laporan transaksi yang dapat diunduh',
        desc: 'tersedia ringkasan mutasi giro yang dapat diunduh langsung melalui portal layanan.',
      },
      {
        title: 'Konsultasi cabang operasional',
        desc: 'pendampingan perencanaan arus kas dan tata kelola rekening di sentra Palembang.',
      },
      {
        title: 'Transparansi biaya administrasi Rp15.000/bulan',
        desc: 'dengan jasa giro kompetitif 0,25% per tahun.',
      },
    ],
    requirementsTitle: 'Persyaratan Pembukaan Rekening',
    requirementsSubtitle: 'Kelengkapan data pemilik usaha & badan usaha',
    requirements: [
      {
        title: 'Identitas Pemilik / Pengurus',
        desc: 'Nama pemohon atau penanggung jawab rekening usaha yang berwenang.',
      },
      {
        title: 'Nama Badan Usaha / Bisnis',
        desc: 'Informasi entitas usaha (usaha perorangan berkembang, CV, atau PT).',
      },
      {
        title: 'Kontak & Surel Resmi Usaha',
        desc: 'Untuk pengiriman ringkasan laporan transaksi dan konfirmasi pembukaan rekening.',
      },
      {
        title: 'Setoran Awal Rp1.000.000',
        desc: 'Dengan saldo minimum mengendap Rp500.000 pada rekening giro aktif.',
      },
    ],
    tariffTitle: 'Spesifikasi & Ketentuan Tarif',
    tariffSubtitle: 'Ketentuan operasional rekening SAGI Giro',
    tariffRows: [
      { label: 'Jenis Produk', value: 'Giro Usaha & Komersial' },
      { label: 'Sasaran Nasabah', value: 'Usaha berkembang, wirausaha & badan usaha' },
      { label: 'Setoran Awal Minimum', value: 'Rp1.000.000', highlight: true },
      { label: 'Saldo Minimum Mengendap', value: 'Rp500.000' },
      { label: 'Suku Bunga / Jasa Giro', value: '0,25% per tahun (p.a.)', highlight: true },
      { label: 'Biaya Administrasi Rekening', value: 'Rp15.000 / bulan kalender' },
      { label: 'Laporan Transaksi', value: 'Laporan mutasi dapat diunduh' },
      { label: 'Pendampingan', value: 'Konsultasi cabang operasional Palembang' },
    ],
    nextRecommendation: {
      title: 'Memiliki dana mengendap usaha yang ingin dioptimalkan secara berjangka?',
      desc: 'Hitung estimasi imbal hasil penempatan dana dengan SAGI Depo berjangka 1, 3, 6, atau 12 bulan tanpa biaya administrasi.',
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
    shortDesc:
      'Instrumen penempatan dana berjangka dengan suku bunga kompetitif 3,00%–3,75% per tahun, pilihan tenor fleksibel, dan opsi ARO, ARO Plus, serta Non-ARO.',
    catalogDesc:
      'Penempatan dana berjangka dengan suku bunga bertingkat sesuai pilihan tenor dan fleksibilitas instruksi jatuh tempo tanpa biaya administrasi.',
    isFeatured: false,
    catalogMetrics: [
      { label: 'MIN. PENEMPATAN', value: 'Rp1.000.000', highlight: false },
      { label: 'SUKU BUNGA', value: '3,00% – 3,75%', suffix: 'p.a.', highlight: true },
      { label: 'PILIHAN TENOR', value: '1, 3, 6, 12 Bln', highlight: false },
      { label: 'BIAYA ADMIN', value: 'Rp0', suffix: '(Gratis)', highlight: true },
    ],
    bonusBanner: 'Tanpa Biaya Admin: Fleksibel pilih instruksi ARO, ARO Plus, atau Non-ARO',
    catalogFeaturesTitle: 'FASILITAS PENEMPATAN:',
    catalogFeatures: [
      'Pilihan instruksi jatuh tempo: ARO, ARO Plus, & Non-ARO',
      'Tanpa biaya administrasi pembukaan maupun pengelolaan bulanan',
      'Dilengkapi kalkulator imbal hasil & ringkasan e-Bilyet digital',
    ],
    primaryCtaLabel: 'Detail Deposito',
    secondaryCtaLabel: 'Ajukan SAGI Depo',
    heroMetrics: [
      { label: 'MIN. PENEMPATAN', value: 'Rp1.000.000', note: 'Kelipatan fleksibel' },
      { label: 'SUKU BUNGA', value: '3,00% – 3,75%', note: 'p.a. bertingkat tenor' },
      { label: 'PILIHAN TENOR', value: '1, 3, 6, 12', note: 'Bulan kalender' },
      { label: 'BIAYA ADMIN', value: 'Rp0', note: 'Tanpa biaya administrasi' },
    ],
    advantagesTitle: 'Keunggulan Utama & Syarat Pengajuan',
    advantagesSubtitle: 'Fleksibilitas penempatan dana berjangka yang terencana',
    advantages: [
      {
        title: 'Minimum penempatan terjangkau mulai Rp1.000.000',
        desc: 'memudahkan individu maupun pelaku usaha merencanakan cadangan dana.',
      },
      {
        title: 'Tanpa biaya administrasi (Rp0)',
        desc: 'baik saat pembukaan, pengelolaan, maupun pencairan sesuai jatuh tempo.',
      },
      {
        title: 'Pilihan tenor 1, 3, 6, dan 12 bulan',
        desc: 'dengan tingkat bunga bertingkat dari 3,00% hingga 3,75% per tahun.',
      },
      {
        title: 'Tiga opsi instruksi jatuh tempo lengkap',
        desc: 'tersedia ARO Pokok, ARO Plus (reinvestasi pokok + bunga), serta Non-ARO.',
      },
    ],
    requirementsTitle: 'Persyaratan Penempatan Deposito',
    requirementsSubtitle: 'Ketentuan dasar pembukaan penempatan dana SAGI Depo',
    requirements: [
      {
        title: 'Identitas Pemohon',
        desc: 'Nama lengkap dan kontak aktif pemohon sesuai data identitas resmi.',
      },
      {
        title: 'Rekening Induk BANK SAGI',
        desc: 'Memilih rekening asal atau penampungan pencairan (SAGI Simpan atau SAGI Giro).',
      },
      {
        title: 'Menentukan Nominal, Tenor & Opsi Jatuh Tempo',
        desc: 'Minimal Rp1.000.000 dengan pilihan ARO, ARO Plus, atau Non-ARO.',
      },
    ],
    tariffTitle: 'Spesifikasi Tarif & Ketentuan Penempatan',
    tariffSubtitle: 'Ringkasan parameter produk SAGI Depo',
    tariffRows: [
      { label: 'Minimum Penempatan', value: 'Rp1.000.000', highlight: true },
      { label: 'Pilihan Tenor', value: '1, 3, 6, dan 12 Bulan' },
      { label: 'Suku Bunga', value: '3,00% – 3,75% p.a.', highlight: true },
      { label: 'Biaya Administrasi', value: 'Rp0 (Tanpa biaya administrasi)', highlight: true },
      { label: 'Opsi Jatuh Tempo', value: 'ARO, ARO Plus, Non-ARO' },
      { label: 'Ketentuan Pajak Bunga', value: 'PPh Final 20% (untuk pokok > Rp7.500.000)' },
    ],
  },
];

export const SAVINGS_COMPARISON_ROWS = [
  {
    parameter: 'Jenis Produk',
    values: {
      'sagi-simpan': 'Tabungan Perorangan',
      'sagi-simpan-usaha': 'Tabungan Transaksi Usaha',
      'sagi-giro': 'Rekening Giro Bisnis',
      'sagi-depo': 'Deposito Berjangka',
    },
  },
  {
    parameter: 'Sasaran Nasabah',
    values: {
      'sagi-simpan': 'Mahasiswa, pekerja & individu',
      'sagi-simpan-usaha': 'Pelaku UMKM & wirausaha',
      'sagi-giro': 'Usaha berkembang & badan usaha',
      'sagi-depo': 'Individu & pelaku usaha berjangka',
    },
  },
  {
    parameter: 'Setoran / Penempatan Awal',
    values: {
      'sagi-simpan': 'Rp100.000',
      'sagi-simpan-usaha': 'Rp100.000',
      'sagi-giro': 'Rp1.000.000',
      'sagi-depo': 'Rp1.000.000',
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
      'sagi-simpan-usaha': '0,25% per tahun',
      'sagi-giro': '0,25% per tahun',
      'sagi-depo': '3,00% – 3,75% per tahun',
    },
  },
  {
    parameter: 'Biaya Administrasi Bulanan',
    values: {
      'sagi-simpan': 'Rp0',
      'sagi-simpan-usaha': 'Rp0',
      'sagi-giro': 'Rp15.000 / bln',
      'sagi-depo': 'Rp0 (Tanpa biaya admin)',
    },
  },
  {
    parameter: 'Gratis Transfer BI-FAST',
    values: {
      'sagi-simpan': '10× per bulan',
      'sagi-simpan-usaha': '20× per bulan',
      'sagi-giro': 'Sesuai ketentuan giro',
      'sagi-depo': 'N/A (Penempatan berjangka)',
    },
  },
  {
    parameter: 'Fitur Khas Utama',
    values: {
      'sagi-simpan': 'Ringkasan transaksi bulanan',
      'sagi-simpan-usaha': 'Pemisahan dana pribadi & usaha',
      'sagi-giro': 'Laporan unduh & konsultasi cabang',
      'sagi-depo': 'Opsi ARO, ARO Plus & Non-ARO',
    },
  },
];

export function getSavingsProductBySlug(slug) {
  return SAVINGS_PRODUCTS.find((item) => item.slug === slug);
}
