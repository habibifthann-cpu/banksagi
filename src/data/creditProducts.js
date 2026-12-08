export const CREDIT_CATEGORIES = [
  { id: 'all', label: 'Semua Produk Kredit (4)' },
  { id: 'produktif', label: 'Produktif / UMKM (2)' },
  { id: 'konsumtif', label: 'Konsumtif (2)' },
];

export const CREDIT_PRODUCTS = [
  {
    slug: 'sagi-personal',
    orderLabel: '01 SAGI Personal',
    code: 'SAGI-KRD-01',
    category: 'konsumtif',
    categoryTag: 'KREDIT KONSUMTIF',
    heroBadge: '01 — KREDIT KONSUMTIF • KODE: SAGI-KRD-01 • TANPA AGUNAN',
    name: 'SAGI Personal',
    catalogDesc:
      'Kredit konsumtif tanpa agunan bagi individu berpenghasilan tetap untuk pendidikan, barang pribadi, dan kebutuhan rumah tangga dengan bunga 1,25% flat/bulan.',
    shortDesc:
      'Kredit konsumtif tanpa agunan bagi WNI berusia minimal 21 tahun yang memiliki penghasilan tetap untuk kebutuhan pendidikan, barang pribadi, kebutuhan rumah tangga, dan kebutuhan pribadi terencana dengan angsuran flat.',
    targetAudience: 'WNI usia min. 21 tahun dengan penghasilan tetap',
    purposeSummary: 'Pendidikan, barang pribadi, rumah tangga & kebutuhan pribadi terencana',
    plafonRangeLabel: 'Rp 5 – 40 Jt',
    isFeatured: false,
    minPlafon: 5_000_000,
    maxPlafon: 40_000_000,
    defaultPlafon: 15_000_000,
    stepPlafon: 1_000_000,
    presets: [
      { label: 'Rp 5 Jt', value: 5_000_000 },
      { label: 'Rp 10 Jt', value: 10_000_000 },
      { label: 'Rp 15 Jt', value: 15_000_000 },
      { label: 'Rp 25 Jt', value: 25_000_000 },
      { label: 'Rp 40 Jt', value: 40_000_000 },
    ],
    tenors: [6, 12, 24],
    defaultTenor: 12,
    monthlyFlatRate: 0.0125,
    rateLabel: '1,25% / bln',
    adminFeeLabel: 'Rp150.000 (sekali di pencairan)',
    provisionFeeLabel: '1% dari plafon disetujui',
    collateralPolicy: 'Tidak diperlukan',
    catalogMetrics: [
      { label: 'Plafon Pinjaman', value: 'Rp 5 – 40 Jt', highlight: false },
      { label: 'Jangka Waktu', value: '6, 12, 24 Bln', highlight: false },
      { label: 'Bunga Flat (Tetap)', value: '1,25% / bln', highlight: true },
      { label: 'Agunan', value: 'Tanpa Agunan', highlight: false },
    ],
    heroMetrics: [
      { label: 'PLAFON PEMBIAYAAN', value: 'Rp 5 – 40 Jt', note: 'Rp5 juta – Rp40 juta' },
      { label: 'PILIHAN TENOR', value: '6, 12, 24 Bln', note: 'Skema jangka menengah' },
      { label: 'SUKU BUNGA', value: '1,25% / bln', note: 'Flat per bulan (tetap)', highlight: true },
      { label: 'AGUNAN', value: 'Tidak Diperlukan', note: 'Admin Rp150rb • Provisi 1%' },
    ],
    feeRows: [
      { label: 'Jenis Kredit', value: 'Kredit Konsumtif' },
      { label: 'Plafon Pembiayaan', value: 'Rp5.000.000 – Rp40.000.000', highlight: true },
      { label: 'Tenor Tersedia', value: '6, 12, dan 24 Bulan' },
      { label: 'Bunga Flat', value: '1,25% per bulan', highlight: true },
      { label: 'Biaya Administrasi', value: 'Rp150.000 sekali pada pencairan' },
      { label: 'Biaya Provisi', value: '1% dari plafon yang disetujui' },
      {
        label: 'Denda Keterlambatan',
        value: '0,05% / hari dari angsuran tertunggak (maks. 5%)',
      },
      { label: 'Pelunasan Dipercepat', value: '1% dari sisa pokok' },
      { label: 'Agunan', value: 'Tidak diperlukan', highlight: true },
    ],
    purposesBadge: 'FASILITAS KONSUMTIF',
    purposesSubtitle:
      'Pembiayaan konsumtif tanpa agunan yang dirancang terukur untuk berbagai kebutuhan pribadi terencana.',
    purposes: [
      {
        title: 'Biaya Pendidikan',
        desc: 'Pendanaan biaya sekolah, kuliah, kursus keahlian, atau sertifikasi profesional dengan cicilan bulanan pasti.',
      },
      {
        title: 'Pengadaan Barang Pribadi',
        desc: 'Pembelian perangkat elektronik, laptop kerja, maupun barang pribadi pendukung produktivitas.',
      },
      {
        title: 'Kebutuhan Rumah Tangga',
        desc: 'Pemenuhan kebutuhan perlengkapan rumah tangga penting secara terencana tanpa mengganggu tabungan.',
      },
      {
        title: 'Kebutuhan Pribadi Terencana',
        desc: 'Mendukung agenda penting pribadi maupun keluarga dengan kepastian nilai angsuran setiap bulan.',
      },
      {
        title: 'Keunggulan SAGI Personal',
        desc: 'Tanpa agunan, bunga flat 1,25%/bulan, biaya administrasi Rp150.000 sekali pada pencairan, dan provisi 1% transparan.',
        featured: true,
      },
    ],
    requirementsSubtitle:
      'Persyaratan dan dokumen wajib untuk pengajuan kredit SAGI Personal.',
    requirements: [
      {
        title: 'Warga Negara Indonesia (WNI)',
        desc: 'Berusia minimal 21 tahun pada saat mengajukan permohonan kredit.',
      },
      {
        title: 'Memiliki Penghasilan Tetap',
        desc: 'Karyawan atau profesional berpenghasilan tetap yang stabil setiap bulan.',
      },
      {
        title: 'Lolos Penilaian Kredit',
        desc: 'Memenuhi verifikasi kelayakan dan kemampuan bayar sesuai analisis kredit BANK SAGI.',
      },
      {
        title: 'Tanpa Agunan',
        desc: 'Fasilitas kredit personal ini tidak memerlukan penyerahan agunan.',
      },
    ],
    documents: [
      'KTP pemohon yang masih berlaku',
      'Slip gaji / bukti penghasilan tetap',
      'Rekening koran / riwayat transaksi',
    ],
    purposeOptions: [
      'Pendidikan',
      'Barang Pribadi',
      'Kebutuhan Rumah Tangga',
      'Kebutuhan Pribadi Terencana',
    ],
    defaultApplicant: {
      name: 'Raden Ario Wicaksono',
      job: 'Staf Operasional - PT Telekomunikasi Palembang',
    },
  },
  {
    slug: 'sagi-modal',
    orderLabel: '02 SAGI Modal',
    code: 'SAGI-KRD-02',
    category: 'produktif',
    categoryTag: 'KREDIT MODAL KERJA UMKM • UNGGULAN',
    heroBadge: '02 — KREDIT MODAL KERJA UMKM • UNGGULAN • KODE: SAGI-KRD-02',
    name: 'SAGI Modal',
    catalogDesc:
      'Kredit modal kerja UMKM dengan plafon hingga Rp75 juta dan bunga flat 1,00%/bulan untuk stok barang, bahan baku, perlengkapan, dan biaya operasional.',
    shortDesc:
      'Kredit modal kerja UMKM bagi pelaku usaha aktif untuk pembiayaan stok barang, bahan baku, perlengkapan, dan biaya operasional dengan bunga flat 1,00% per bulan.',
    targetAudience: 'WNI pemilik usaha aktif UMKM',
    purposeSummary: 'Stok barang, bahan baku, perlengkapan & biaya operasional',
    plafonRangeLabel: 'Rp 5 – 75 Jt',
    isFeatured: true,
    minPlafon: 5_000_000,
    maxPlafon: 75_000_000,
    defaultPlafon: 25_000_000,
    stepPlafon: 1_000_000,
    presets: [
      { label: 'Rp 5 Jt', value: 5_000_000 },
      { label: 'Rp 15 Jt', value: 15_000_000 },
      { label: 'Rp 25 Jt', value: 25_000_000 },
      { label: 'Rp 50 Jt', value: 50_000_000 },
      { label: 'Rp 75 Jt', value: 75_000_000 },
    ],
    tenors: [6, 12, 18, 24],
    defaultTenor: 12,
    monthlyFlatRate: 0.01,
    rateLabel: '1,00% / bln',
    adminFeeLabel: 'Rp200.000 (sekali)',
    provisionFeeLabel: '0,75% dari plafon disetujui',
    collateralPolicy: 'Dapat dipertimbangkan berdasarkan nominal & penilaian kredit',
    catalogMetrics: [
      { label: 'Plafon Pinjaman', value: 'Rp 5 – 75 Jt', highlight: false },
      { label: 'Jangka Waktu Fleksibel', value: '6, 12, 18, 24 Bln', highlight: false },
      { label: 'Bunga Flat Kompetitif', value: '1,00% / bln', highlight: true },
      { label: 'Provisi & Admin', value: '0,75% • Rp200rb', highlight: false },
    ],
    heroMetrics: [
      { label: 'PLAFON PEMBIAYAAN', value: 'Rp 5 – 75 Jt', note: 'Rp5 juta – Rp75 juta' },
      { label: 'PILIHAN TENOR', value: '6, 12, 18, 24 Bln', note: 'Tenor modal kerja fleksibel' },
      { label: 'SUKU BUNGA', value: '1,00% / bln', note: 'Flat per bulan (tetap)', highlight: true },
      { label: 'BIAYA ADMIN & PROVISI', value: 'Rp200rb • 0,75%', note: 'Agunan sesuai penilaian' },
    ],
    feeRows: [
      { label: 'Jenis Kredit', value: 'Kredit Modal Kerja UMKM' },
      { label: 'Plafon Pembiayaan', value: 'Rp5.000.000 – Rp75.000.000', highlight: true },
      { label: 'Tenor Tersedia', value: '6, 12, 18, dan 24 Bulan' },
      { label: 'Bunga Flat', value: '1,00% per bulan', highlight: true },
      { label: 'Biaya Administrasi', value: 'Rp200.000 sekali' },
      { label: 'Biaya Provisi', value: '0,75% dari plafon yang disetujui' },
      {
        label: 'Denda Keterlambatan',
        value: '0,05% / hari dari angsuran tertunggak (maks. 5%)',
      },
      { label: 'Pelunasan Dipercepat', value: '1% dari sisa pokok' },
      {
        label: 'Agunan',
        value: 'Dapat dipertimbangkan berdasarkan nominal dan hasil penilaian kredit',
      },
    ],
    storyQuote: {
      eyebrow: 'CERITA PEMBERDAYAAN USAHA',
      quote:
        '“Arus kas lancar, perputaran stok kopi nusantara kini lebih tertata tanpa cemas biaya tersembunyi.”',
      detail:
        'Melalui skema SAGI Modal, pelaku usaha kuliner dan kerajinan dapat menjaga pasokan bahan baku segar serta melayani lonjakan pesanan pelanggan tepat waktu.',
      author: 'Bapak Hendra Gunawan • Nasabah SAGI Modal',
    },
    purposesBadge: 'MODAL KERJA UMKM',
    purposesSubtitle:
      'Skema penyaluran kredit modal kerja untuk memperkuat likuiditas harian dan perputaran usaha UMKM.',
    purposes: [
      {
        title: 'Pembelian Stok Barang',
        desc: 'Penambahan persediaan stok barang dagangan guna memenuhi permintaan pelanggan secara berkelanjutan.',
      },
      {
        title: 'Pengadaan Bahan Baku',
        desc: 'Modal kerja likuid untuk belanja bahan baku produksi rutin usaha kuliner, perdagangan, maupun kriya.',
      },
      {
        title: 'Pengadaan Perlengkapan Usaha',
        desc: 'Pembelian perlengkapan penunjang operasional toko, gerai, maupun peralatan kerja harian.',
      },
      {
        title: 'Biaya Operasional Usaha',
        desc: 'Mendukung kelancaran biaya operasional rutin, distribusi, dan arus kas kerja usaha aktif.',
      },
      {
        title: 'Keunggulan SAGI Modal',
        desc: 'Bunga flat 1,00%/bulan, plafon hingga Rp75 juta, biaya provisi 0,75%, dan admin Rp200.000 sekali.',
        featured: true,
      },
    ],
    requirementsSubtitle:
      'Standar kelayakan dan dokumen pengajuan kredit modal kerja UMKM.',
    requirements: [
      {
        title: 'Warga Negara Indonesia (WNI)',
        desc: 'Pemohon berkewarganegaraan Indonesia yang cakap hukum.',
      },
      {
        title: 'Memiliki Usaha Aktif',
        desc: 'Menjalankan usaha mikro atau kecil secara aktif di bidang perdagangan, produksi, atau jasa.',
      },
      {
        title: 'Lolos Penilaian Kredit',
        desc: 'Memenuhi verifikasi kelayakan usaha dan hasil penilaian kredit internal BANK SAGI.',
      },
      {
        title: 'Ketentuan Agunan',
        desc: 'Agunan dapat dipertimbangkan berdasarkan nominal pinjaman dan hasil penilaian kredit.',
      },
    ],
    documents: [
      'KTP pemilik usaha yang masih berlaku',
      'Bukti kepemilikan usaha aktif',
      'Catatan transaksi / keuangan sederhana',
    ],
    purposeOptions: [
      'Stok Barang',
      'Bahan Baku',
      'Perlengkapan Usaha',
      'Biaya Operasional',
    ],
    defaultApplicant: {
      name: 'Hendra Gunawan',
      job: 'Pemilik Warung Kopi & Sentra Snack Nusantara',
    },
  },
  {
    slug: 'sagi-multiguna',
    orderLabel: '03 SAGI Multiguna',
    code: 'SAGI-KRD-03',
    category: 'konsumtif',
    categoryTag: 'KREDIT MULTIGUNA PERORANGAN',
    heroBadge: '03 — KREDIT MULTIGUNA PERORANGAN • KODE: SAGI-KRD-03 • PLAFON S.D. RP250 JT',
    name: 'SAGI Multiguna',
    catalogDesc:
      'Kredit multiguna perorangan dengan plafon Rp25 juta–Rp250 juta dan bunga flat 1,15%/bulan untuk renovasi rumah, pendidikan, kesehatan, dan kebutuhan besar keluarga.',
    shortDesc:
      'Kredit multiguna perorangan bagi WNI berusia minimal 21 tahun dengan penghasilan tetap untuk pembiayaan renovasi rumah, pendidikan, kesehatan, kebutuhan rumah tangga, dan kebutuhan lainnya.',
    targetAudience: 'WNI usia min. 21 tahun berpenghasilan tetap',
    purposeSummary: 'Renovasi rumah, pendidikan, kesehatan, rumah tangga & kebutuhan lainnya',
    plafonRangeLabel: 'Rp 25 – 250 Jt',
    isFeatured: false,
    minPlafon: 25_000_000,
    maxPlafon: 250_000_000,
    defaultPlafon: 50_000_000,
    stepPlafon: 5_000_000,
    presets: [
      { label: 'Rp 25 Jt', value: 25_000_000 },
      { label: 'Rp 50 Jt', value: 50_000_000 },
      { label: 'Rp 100 Jt', value: 100_000_000 },
      { label: 'Rp 150 Jt', value: 150_000_000 },
      { label: 'Rp 250 Jt', value: 250_000_000 },
    ],
    tenors: [12, 24, 36],
    defaultTenor: 24,
    monthlyFlatRate: 0.0115,
    rateLabel: '1,15% / bln',
    adminFeeLabel: 'Rp250.000 (sekali)',
    provisionFeeLabel: '1% dari plafon disetujui',
    collateralPolicy: 'Dapat diminta berdasarkan nominal & penilaian kredit',
    catalogMetrics: [
      { label: 'Plafon Pinjaman', value: 'Rp 25 – 250 Jt', highlight: false },
      { label: 'Tenor Tersedia', value: '12, 24, 36 Bln', highlight: false },
      { label: 'Bunga Flat (Tetap)', value: '1,15% / bln', highlight: true },
      { label: 'Provisi & Admin', value: '1% • Rp250rb', highlight: false },
    ],
    heroMetrics: [
      { label: 'PLAFON PEMBIAYAAN', value: 'Rp 25 – 250 Jt', note: 'Rp25 juta – Rp250 juta' },
      { label: 'PILIHAN TENOR', value: '12, 24, 36 Bln', note: 'Skema jangka menengah & panjang' },
      { label: 'SUKU BUNGA', value: '1,15% / bln', note: 'Flat per bulan (tetap)', highlight: true },
      { label: 'BIAYA ADMIN & PROVISI', value: 'Rp250rb • 1%', note: 'Agunan sesuai nominal & penilaian' },
    ],
    feeRows: [
      { label: 'Jenis Kredit', value: 'Kredit Multiguna Perorangan' },
      { label: 'Plafon Pembiayaan', value: 'Rp25.000.000 – Rp250.000.000', highlight: true },
      { label: 'Tenor Tersedia', value: '12, 24, dan 36 Bulan' },
      { label: 'Bunga Flat', value: '1,15% per bulan', highlight: true },
      { label: 'Biaya Administrasi', value: 'Rp250.000 sekali' },
      { label: 'Biaya Provisi', value: '1% dari plafon yang disetujui' },
      {
        label: 'Denda Keterlambatan',
        value: '0,05% / hari dari angsuran tertunggak (maks. 5%)',
      },
      { label: 'Pelunasan Dipercepat', value: '1% dari sisa pokok' },
      {
        label: 'Agunan',
        value: 'Dapat diminta berdasarkan nominal dan hasil penilaian kredit',
      },
    ],
    purposesBadge: 'MULTIGUNA PERORANGAN',
    purposesSubtitle:
      'Skema pembiayaan fleksibel berplafon tinggi untuk mewujudkan rencana besar keluarga secara terukur.',
    purposes: [
      {
        title: 'Renovasi Rumah',
        desc: 'Pembiayaan perbaikan, perluasan ruang, maupun peremajaan hunian keluarga.',
      },
      {
        title: 'Biaya Pendidikan',
        desc: 'Mendukung pendanaan pendidikan tinggi, pascasarjana, maupun sertifikasi profesional.',
      },
      {
        title: 'Layanan Kesehatan',
        desc: 'Pendanaan kebutuhan layanan medis dan perawatan kesehatan secara terencana.',
      },
      {
        title: 'Kebutuhan Rumah Tangga & Lainnya',
        desc: 'Pengadaan kebutuhan rumah tangga bernilai besar serta kebutuhan konsumtif terencana lainnya.',
      },
      {
        title: 'Keunggulan SAGI Multiguna',
        desc: 'Plafon Rp25 juta–Rp250 juta, bunga flat 1,15%/bulan, tenor hingga 36 bulan, dan rincian biaya transparan.',
        featured: true,
      },
    ],
    requirementsSubtitle:
      'Persyaratan dan dokumen pengajuan kredit SAGI Multiguna.',
    requirements: [
      {
        title: 'Warga Negara Indonesia (WNI)',
        desc: 'Pemohon berusia minimal 21 tahun pada saat pengajuan fasilitas kredit.',
      },
      {
        title: 'Memiliki Penghasilan Tetap',
        desc: 'Memiliki penghasilan tetap bulanan yang dapat diverifikasi.',
      },
      {
        title: 'Lolos Penilaian Kredit',
        desc: 'Memenuhi verifikasi kelayakan kredit dan kemampuan bayar BANK SAGI.',
      },
      {
        title: 'Ketentuan Agunan',
        desc: 'Agunan dapat diminta berdasarkan nominal pengajuan dan hasil penilaian kredit.',
      },
    ],
    documents: [
      'KTP pemohon yang masih berlaku',
      'Bukti penghasilan tetap',
      'Rekening koran / riwayat transaksi',
      'Dokumen pendukung tujuan penggunaan dana (jika diperlukan)',
    ],
    purposeOptions: [
      'Renovasi Rumah',
      'Pendidikan',
      'Kesehatan',
      'Kebutuhan Rumah Tangga & Lainnya',
    ],
    defaultApplicant: {
      name: 'Hendro Wibowo, M.Si',
      job: 'Aparatur Sipil Negara (ASN)',
    },
  },
  {
    slug: 'sagi-grow',
    orderLabel: '04 SAGI Grow',
    code: 'SAGI-KRD-04',
    category: 'produktif',
    categoryTag: 'KREDIT PENGEMBANGAN USAHA',
    heroBadge: '04 — KREDIT PENGEMBANGAN USAHA • KODE: SAGI-KRD-04 • PLAFON S.D. RP300 JT',
    name: 'SAGI Grow',
    catalogDesc:
      'Kredit pengembangan usaha berplafon Rp30 juta–Rp300 juta dengan bunga flat terendah 0,90%/bulan untuk mesin/peralatan, renovasi, peningkatan kapasitas, dan ekspansi usaha.',
    shortDesc:
      'Kredit pengembangan usaha bagi usaha yang telah berjalan untuk pembiayaan mesin/peralatan, renovasi tempat usaha, peningkatan kapasitas produksi, dan ekspansi usaha dengan bunga flat 0,90% per bulan.',
    targetAudience: 'WNI pemilik usaha berjalan dengan riwayat usaha',
    purposeSummary: 'Mesin/peralatan, renovasi, peningkatan kapasitas & ekspansi usaha',
    plafonRangeLabel: 'Rp 30 – 300 Jt',
    isFeatured: false,
    minPlafon: 30_000_000,
    maxPlafon: 300_000_000,
    defaultPlafon: 75_000_000,
    stepPlafon: 5_000_000,
    presets: [
      { label: 'Rp 30 Jt', value: 30_000_000 },
      { label: 'Rp 75 Jt', value: 75_000_000 },
      { label: 'Rp 150 Jt', value: 150_000_000 },
      { label: 'Rp 200 Jt', value: 200_000_000 },
      { label: 'Rp 300 Jt', value: 300_000_000 },
    ],
    tenors: [12, 24, 36],
    defaultTenor: 24,
    monthlyFlatRate: 0.009,
    rateLabel: '0,90% / bln',
    adminFeeLabel: 'Rp350.000 (sekali)',
    provisionFeeLabel: '0,5% dari plafon disetujui',
    collateralPolicy: 'Dapat diwajibkan berdasarkan nominal & penilaian kredit',
    catalogMetrics: [
      { label: 'Plafon Pengembangan', value: 'Rp 30 – 300 Jt', highlight: false },
      { label: 'Tenor Tersedia', value: '12, 24, 36 Bln', highlight: false },
      { label: 'Bunga Terendah Flat', value: '0,90% / bln', highlight: true },
      { label: 'Provisi & Admin', value: '0,5% • Rp350rb', highlight: false },
    ],
    heroMetrics: [
      { label: 'PLAFON PEMBIAYAAN', value: 'Rp 30 – 300 Jt', note: 'Rp30 juta – Rp300 juta' },
      { label: 'PILIHAN TENOR', value: '12, 24, 36 Bln', note: 'Skema tenor pengembangan usaha' },
      { label: 'SUKU BUNGA', value: '0,90% / bln', note: 'Bunga flat paling kompetitif', highlight: true },
      { label: 'BIAYA ADMIN & PROVISI', value: 'Rp350rb • 0,5%', note: 'Agunan sesuai nominal & penilaian' },
    ],
    feeRows: [
      { label: 'Jenis Kredit', value: 'Kredit Pengembangan Usaha' },
      { label: 'Plafon Pembiayaan', value: 'Rp30.000.000 – Rp300.000.000', highlight: true },
      { label: 'Tenor Tersedia', value: '12, 24, dan 36 Bulan' },
      { label: 'Bunga Flat', value: '0,90% per bulan', highlight: true },
      { label: 'Biaya Administrasi', value: 'Rp350.000 sekali' },
      { label: 'Biaya Provisi', value: '0,5% dari plafon yang disetujui' },
      {
        label: 'Denda Keterlambatan',
        value: '0,05% / hari dari angsuran tertunggak (maks. 5%)',
      },
      { label: 'Pelunasan Dipercepat', value: '1% dari sisa pokok' },
      {
        label: 'Agunan',
        value: 'Dapat diwajibkan berdasarkan nominal dan hasil penilaian kredit',
      },
    ],
    storyQuote: {
      eyebrow: 'CERITA EKSPANSI USAHA',
      quote:
        '“Ekspansi workshop kriya & butik kami berjalan tepat waktu berkat pembiayaan investasi terencana tanpa membebani arus kas bulanan.”',
      detail:
        'Skema SAGI Grow dirancang untuk kebutuhan belanja modal usaha yang siap meningkatkan kapasitas produksi.',
      author: 'Ibu Ratna Kartika • Nasabah SAGI Grow',
    },
    purposesBadge: 'PENGEMBANGAN USAHA',
    purposesSubtitle:
      'Pembiayaan investasi jangka menengah untuk memperluas skala bisnis, peralatan, dan kapasitas operasional.',
    purposes: [
      {
        title: 'Mesin & Peralatan Usaha',
        desc: 'Pengadaan mesin produksi, alat kerja presisi, perlengkapan otomasi, maupun perangkat operasional bisnis.',
      },
      {
        title: 'Renovasi Tempat Usaha',
        desc: 'Perbaikan maupun perluasan outlet komersial, ruang produksi, atau fasilitas penyimpanan usaha.',
      },
      {
        title: 'Peningkatan Kapasitas',
        desc: 'Penambahan kapasitas produksi dan layanan agar bisnis mampu memenuhi permintaan pasar yang meningkat.',
      },
      {
        title: 'Ekspansi Usaha',
        desc: 'Pembukaan cabang atau titik distribusi baru dengan rencana penggunaan dana yang terukur.',
      },
      {
        title: 'Keunggulan SAGI Grow',
        desc: 'Bunga flat 0,90%/bulan, plafon Rp30 juta–Rp300 juta, biaya provisi 0,5%, dan tenor hingga 36 bulan.',
        featured: true,
      },
    ],
    requirementsSubtitle:
      'Persyaratan dan dokumen pengajuan kredit pengembangan usaha SAGI Grow.',
    requirements: [
      {
        title: 'Warga Negara Indonesia (WNI)',
        desc: 'Pemilik atau pengurus usaha berkewarganegaraan Indonesia.',
      },
      {
        title: 'Usaha Berjalan & Memiliki Riwayat Usaha',
        desc: 'Usaha telah beroperasi aktif dan memiliki catatan riwayat operasional usaha.',
      },
      {
        title: 'Lolos Penilaian Kredit',
        desc: 'Memenuhi verifikasi kelayakan usaha, omzet, serta hasil penilaian kredit BANK SAGI.',
      },
      {
        title: 'Ketentuan Agunan',
        desc: 'Agunan dapat diwajibkan berdasarkan nominal pembiayaan dan hasil penilaian kredit.',
      },
    ],
    documents: [
      'KTP pemilik / pengurus usaha',
      'Legalitas usaha yang berlaku',
      'Laporan keuangan / catatan omzet usaha',
      'Rekening koran',
      'Rencana penggunaan dana',
    ],
    purposeOptions: [
      'Mesin / Peralatan',
      'Renovasi Tempat Usaha',
      'Peningkatan Kapasitas',
      'Ekspansi Usaha',
    ],
    defaultApplicant: {
      name: 'Ratna Kartika Dewi',
      job: 'CV Songket Swarna Dwipa (Usaha Kriya)',
    },
  },
];

export function getCreditProductBySlug(slug) {
  return CREDIT_PRODUCTS.find((item) => item.slug === slug);
}
