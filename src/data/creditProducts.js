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
    heroBadge: '01 — KREDIT KONSUMTIF • KODE: SAGI-KRD-01 • INDIVIDU PENGHASILAN TETAP',
    name: 'SAGI Personal',
    catalogDesc:
      'Pembiayaan kebutuhan personal bagi individu dengan penghasilan tetap untuk kebutuhan terencana dengan kepastian angsuran bulanan.',
    shortDesc:
      'Pembiayaan kebutuhan personal bagi individu dengan penghasilan tetap untuk kebutuhan pribadi, pendidikan, perlengkapan rumah tangga, dan pembelian personal terencana dengan kepastian angsuran flat.',
    targetAudience: 'Individu dengan penghasilan tetap',
    purposeSummary: 'Kebutuhan pribadi, pendidikan, rumah tangga, & pembelian personal',
    isFeatured: false,
    minPlafon: 5_000_000,
    maxPlafon: 30_000_000,
    defaultPlafon: 15_000_000,
    stepPlafon: 1_000_000,
    presets: [
      { label: 'Rp 5 Jt', value: 5_000_000 },
      { label: 'Rp 10 Jt', value: 10_000_000 },
      { label: 'Rp 15 Jt', value: 15_000_000 },
      { label: 'Rp 25 Jt', value: 25_000_000 },
      { label: 'Rp 30 Jt', value: 30_000_000 },
    ],
    tenors: [6, 12, 24],
    defaultTenor: 12,
    monthlyFlatRate: 0.0125,
    rateLabel: '1,25% / bln',
    catalogMetrics: [
      { label: 'Plafon Pinjaman', value: 'Rp 5 – 30 Jt', highlight: false },
      { label: 'Jangka Waktu', value: '6, 12, 24 Bln', highlight: false },
      { label: 'Bunga Flat (Tetap)', value: '1,25% / bln', highlight: true },
      { label: 'Karyawan / ASN', value: 'Individu Tetap', highlight: false },
    ],
    heroMetrics: [
      { label: 'PLAFON PEMBIAYAAN', value: 'Rp 5 – 30 Jt', note: 'Limit fleksibel terukur' },
      { label: 'PILIHAN TENOR', value: '6, 12, 24 Bln', note: 'Skema jangka menengah' },
      { label: 'SUKU BUNGA', value: '1,25% / bln', note: 'Flat per bulan (tetap)', highlight: true },
      { label: 'SASARAN NASABAH', value: 'Individu Tetap', note: 'Karyawan & ASN berpenghasilan' },
    ],
    purposesBadge: 'FASILITAS KONSUMTIF',
    purposesSubtitle:
      'Penyaluran pembiayaan yang dirancang adaptif untuk mendukung stabilitas neraca keuangan pribadi tanpa mengorbankan rencana masa depan.',
    purposes: [
      {
        title: 'Kebutuhan Personal & Keluarga',
        desc: 'Dana darurat terencana atau pemenuhan agenda keluarga penting tanpa mengganggu tabungan harian.',
      },
      {
        title: 'Biaya Pendidikan & Kursus Keahlian',
        desc: 'Pembayaran uang pangkal, semesteran sekolah/universitas, atau sertifikasi profesional keahlian.',
      },
      {
        title: 'Renovasi Ringan & Rumah Tangga',
        desc: 'Pengadaan perlengkapan tempat tinggal, perbaikan minor rumah, atau peremajaan fasilitas hunian.',
      },
      {
        title: 'Pembelian Elektronik & Personal',
        desc: 'Pengadaan perangkat kerja penunjang produktivitas seperti laptop atau gawai dengan cicilan tetap terencana.',
      },
      {
        title: 'Keunggulan SAGI Personal',
        desc: 'Angsuran bernilai pasti setiap bulan, tanpa biaya provisi tersembunyi, dan pencairan langsung ke rekening SAGI Simpan.',
        featured: true,
      },
    ],
    requirementsSubtitle:
      'Parameter dokumen dasar untuk pengajuan kredit personal BANK SAGI.',
    requirements: [
      {
        title: 'Warga Negara Indonesia (WNI)',
        desc: 'Usia pemohon minimal 21 tahun dan maksimal 55 tahun pada saat masa kredit berakhir.',
      },
      {
        title: 'Identitas Diri (e-KTP)',
        desc: 'Data e-KTP yang masih berlaku sesuai dengan informasi pemohon.',
      },
      {
        title: 'Bukti Penghasilan Tetap',
        desc: 'Slip gaji atau surat keterangan kerja aktif bagi karyawan swasta, BUMN, atau ASN.',
      },
      {
        title: 'Rekening Tabungan SAGI Simpan',
        desc: 'Memiliki rekening SAGI Simpan sebagai media pencairan dan autodebet angsuran.',
      },
      {
        title: 'Riwayat Finansial Baik',
        desc: 'Memenuhi kriteria kelayakan verifikasi dan administrasi perbankan internal.',
      },
    ],
    purposeOptions: [
      'Biaya Pendidikan & Pelatihan',
      'Kebutuhan Personal & Keluarga',
      'Renovasi Ringan & Rumah Tangga',
      'Pembelian Elektronik / Perangkat Kerja',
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
    categoryTag: 'KREDIT MODAL KERJA • UNGGULAN UMKM',
    heroBadge: '02 — KREDIT MODAL KERJA • UNGGULAN UMKM • KODE: SAGI-KRD-02',
    name: 'SAGI Modal',
    catalogDesc:
      'Pembiayaan kebutuhan operasional dan modal kerja likuid bagi pelaku usaha mikro dan kecil untuk kelancaran perputaran usaha harian.',
    shortDesc:
      'Pembiayaan kebutuhan operasional dan modal kerja likuid bagi pelaku usaha mikro dan kecil untuk pembelian stok barang dagangan, pengadaan bahan baku, dan perputaran arus kas harian dengan kepastian angsuran flat terjangkau.',
    targetAudience: 'Pelaku UMKM & Pedagang Aktif',
    purposeSummary: 'Stok barang, pembelian bahan baku, & perputaran biaya operasional',
    isFeatured: true,
    minPlafon: 5_000_000,
    maxPlafon: 50_000_000,
    defaultPlafon: 20_000_000,
    stepPlafon: 1_000_000,
    presets: [
      { label: 'Rp 5 Jt', value: 5_000_000 },
      { label: 'Rp 10 Jt', value: 10_000_000 },
      { label: 'Rp 20 Jt', value: 20_000_000 },
      { label: 'Rp 35 Jt', value: 35_000_000 },
      { label: 'Rp 50 Jt', value: 50_000_000 },
    ],
    tenors: [6, 12, 18, 24],
    defaultTenor: 12,
    monthlyFlatRate: 0.01,
    rateLabel: '1,00% / bln',
    catalogMetrics: [
      { label: 'Plafon Pinjaman', value: 'Rp 5 – 50 Jt', highlight: false },
      { label: 'Jangka Waktu Fleksibel', value: '6, 12, 18, 24 Bln', highlight: false },
      { label: 'Bunga Flat Kompetitif', value: '1,00% / bln', highlight: true },
      { label: 'Wirausaha & Usaha Mikro', value: 'Pelaku UMKM', highlight: false },
    ],
    heroMetrics: [
      { label: 'PLAFON PEMBIAYAAN', value: 'Rp 5 – 50 Jt', note: 'Limit fleksibel perputaran usaha' },
      { label: 'PILIHAN TENOR', value: '6, 12, 18, 24 Bln', note: 'Skema tenor fleksibel adaptif' },
      { label: 'SUKU BUNGA', value: '1,00% / bln', note: 'Bunga flat kompetitif (tetap)', highlight: true },
      { label: 'SASARAN NASABAH', value: 'Pelaku UMKM', note: 'Pedagang, wirausaha & perajin' },
    ],
    storyQuote: {
      eyebrow: 'CERITA PEMBERDAYAAN USAHA',
      quote:
        '“Arus kas lancar, perputaran stok kopi nusantara kini lebih tertata tanpa cemas biaya tersembunyi.”',
      detail:
        'Melalui skema SAGI Modal, pelaku usaha kuliner dan kerajinan dapat menjaga pasokan bahan baku segar serta melayani lonjakan pesanan pelanggan tepat waktu.',
      author: 'Bapak Hendra Gunawan • Nasabah SAGI Modal',
    },
    purposesBadge: 'SOLUSI LIKUIDITAS',
    purposesSubtitle:
      'Skema penyaluran kredit produktif dirancang untuk memperkuat likuiditas modal lancar UMKM tanpa mengorbankan stabilitas neraca usaha harian.',
    purposes: [
      {
        title: 'Pembelian Stok Barang Dagangan',
        desc: 'Penambahan persediaan inventaris toko atau etalase dagang untuk memenuhi lonjakan permintaan pasar saat musim belanja.',
      },
      {
        title: 'Pengadaan Bahan Baku Usaha',
        desc: 'Modal likuid untuk belanja bahan baku produksi rutin, perajin lokal, kuliner, dan kriya tanpa jeda operasional.',
      },
      {
        title: 'Talangan Biaya Operasional Lancar',
        desc: 'Membantu perputaran kas bulanan, biaya pengiriman/logistik barang, dan gaji tenaga kerja pembantu tepat jadwal.',
      },
      {
        title: 'Peremajaan Alat Bantu Kerja',
        desc: 'Pengadaan perkakas pendukung usaha mikro seperti timbangan digital, etalase portabel, atau peranti mesin kasir POS.',
      },
      {
        title: 'Keunggulan SAGI Modal',
        desc: 'Bunga flat kompetitif 1,00%/bulan, pencairan ke rekening SAGI Simpan Usaha, dan pembukuan kas terpisah.',
        featured: true,
      },
    ],
    requirementsSubtitle:
      'Standar kelayakan pengajuan kredit modal kerja UMKM.',
    requirements: [
      {
        title: 'Warga Negara Indonesia (WNI)',
        desc: 'Usia pemohon minimal 21 tahun dan maksimal 58 tahun saat jatuh tempo fasilitas kredit.',
      },
      {
        title: 'Identitas Pribadi (e-KTP)',
        desc: 'Data e-KTP dan informasi dasar pemohon sesuai ketentuan yang berlaku.',
      },
      {
        title: 'Usaha Mikro/Kecil Aktif',
        desc: 'Usaha perdagangan, produksi kriya, atau jasa yang telah berjalan secara aktif.',
      },
      {
        title: 'Dokumen Legalitas Usaha',
        desc: 'Nomor Induk Berusaha (NIB) atau Surat Keterangan Usaha (SKU) yang masih berlaku.',
      },
      {
        title: 'Rekening SAGI Simpan Usaha',
        desc: 'Memiliki rekening SAGI Simpan Usaha untuk memisahkan dana usaha dan pribadi.',
      },
    ],
    purposeOptions: [
      'Pembelian Stok Barang & Bahan Baku',
      'Talangan Biaya Operasional Usaha',
      'Peremajaan Alat Bantu Kerja UMKM',
      'Modal Kerja Musiman / Pesanan Besar',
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
    categoryTag: 'KREDIT MULTIGUNA',
    heroBadge: '03 — KREDIT MULTIGUNA • KODE: SAGI-KRD-03 • INDIVIDU PENGHASILAN TETAP',
    name: 'SAGI Multiguna',
    catalogDesc:
      'Pembiayaan fleksibel berplafon lebih tinggi untuk berbagai kebutuhan besar personal keluarga khususnya bagi nasabah berpenghasilan tetap.',
    shortDesc:
      'Pembiayaan fleksibel dengan plafon lebih besar untuk berbagai kebutuhan personal nasabah seperti renovasi, pendidikan lanjutan, kesehatan, rumah tangga, dan keperluan terencana lainnya.',
    targetAudience: 'Individu dengan penghasilan tetap & kepemilikan agunan',
    purposeSummary: 'Renovasi hunian, pendidikan tinggi, kesehatan, & kebutuhan besar lainnya',
    isFeatured: false,
    minPlafon: 10_000_000,
    maxPlafon: 75_000_000,
    defaultPlafon: 36_000_000,
    stepPlafon: 1_000_000,
    presets: [
      { label: 'Rp 10 Jt', value: 10_000_000 },
      { label: 'Rp 20 Jt', value: 20_000_000 },
      { label: 'Rp 36 Jt', value: 36_000_000 },
      { label: 'Rp 50 Jt', value: 50_000_000 },
      { label: 'Rp 75 Jt', value: 75_000_000 },
    ],
    tenors: [12, 24, 36],
    defaultTenor: 24,
    monthlyFlatRate: 0.0115,
    rateLabel: '1,15% / bln',
    catalogMetrics: [
      { label: 'Plafon Pinjaman', value: 'Rp 10 – 75 Jt', highlight: false },
      { label: 'Jangka Menengah–Panjang', value: '12, 24, 36 Bln', highlight: false },
      { label: 'Bunga Flat (Tetap)', value: '1,15% / bln', highlight: true },
      { label: 'Karyawan / Profesional', value: 'Individu Tetap', highlight: false },
    ],
    heroMetrics: [
      { label: 'PLAFON PEMBIAYAAN', value: 'Rp 10 – 75 Jt', note: 'Limit plafon fleksibel tinggi' },
      { label: 'PILIHAN TENOR', value: '12, 24, 36 Bln', note: 'Skema jangka menengah & panjang' },
      { label: 'SUKU BUNGA', value: '1,15% / bln', note: 'Bunga flat kompetitif & transparan', highlight: true },
      { label: 'SASARAN NASABAH', value: 'Individu Tetap', note: 'Karyawan, ASN & profesional' },
    ],
    purposesBadge: 'SOLUSI SERBAGUNA',
    purposesSubtitle:
      'Skema pembiayaan fleksibel dengan plafon memadai untuk mewujudkan rencana besar nasabah secara terukur dan terencana.',
    purposes: [
      {
        title: 'Renovasi Tempat Tinggal & Hunian',
        desc: 'Pembiayaan perbaikan, perluasan ruang hunian, atau peremajaan fasilitas rumah tinggal keluarga.',
      },
      {
        title: 'Biaya Pendidikan Lanjutan & Spesialis',
        desc: 'Mendukung pendanaan kuliah pascasarjana, kursus sertifikasi profesional, dan uang pangkal sekolah.',
      },
      {
        title: 'Kebutuhan Layanan Kesehatan & Medis',
        desc: 'Dana siaga medis terencana dan biaya perawatan pengobatan tanpa mengganggu arus kas tabungan pokok.',
      },
      {
        title: 'Pengadaan Kebutuhan Rumah Tangga & Elektronik',
        desc: 'Pengadaan perabot interior, furnitur, dan peralatan elektronik esensial berkualitas.',
      },
      {
        title: 'Keunggulan SAGI Multiguna',
        desc: 'Bunga flat kompetitif 1,15%/bulan, tenor hingga 36 bulan, dan jadwal angsuran pasti sepanjang tenor.',
        featured: true,
      },
    ],
    requirementsSubtitle:
      'Kelengkapan data untuk pengajuan kredit multiguna BANK SAGI.',
    requirements: [
      {
        title: 'Warga Negara Indonesia (WNI)',
        desc: 'Usia pemohon minimal 21 tahun dan maksimal 58 tahun saat fasilitas kredit berakhir.',
      },
      {
        title: 'Identitas Pribadi (e-KTP)',
        desc: 'Data e-KTP dan informasi keluarga pemohon sesuai ketentuan.',
      },
      {
        title: 'Individu Berpenghasilan Tetap',
        desc: 'Karyawan tetap, ASN, atau profesional dengan penghasilan bulanan stabil.',
      },
      {
        title: 'Dokumen Pendukung Agunan',
        desc: 'Kesiapan dokumen agunan/aset pendukung sesuai plafon pembiayaan yang diajukan.',
      },
      {
        title: 'Rekening Tabungan SAGI Simpan',
        desc: 'Memiliki rekening SAGI Simpan sebagai media pencairan dan autodebet angsuran.',
      },
    ],
    purposeOptions: [
      'Renovasi Rumah & Tempat Tinggal Keluarga',
      'Biaya Pendidikan Lanjutan / Spesialis',
      'Kebutuhan Layanan Kesehatan & Medis',
      'Pengadaan Kebutuhan Rumah Tangga Besar',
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
    categoryTag: 'KREDIT INVESTASI & EKSPANSI',
    heroBadge: '04 — KREDIT INVESTASI / PENGEMBANGAN USAHA • KODE: SAGI-KRD-04 • EKSPANSI BISNIS',
    name: 'SAGI Grow',
    catalogDesc:
      'Pembiayaan jangka menengah untuk mendukung ekspansi bisnis, peremajaan peralatan usaha, dan peningkatan kapasitas produksi.',
    shortDesc:
      'Pembiayaan investasi jangka menengah untuk mendukung ekspansi bisnis, pembelian peralatan baru, renovasi tempat usaha, dan peningkatan kapasitas produksi secara berkesinambungan.',
    targetAudience: 'Usaha yang ingin berkembang & badan usaha/kemitraan',
    purposeSummary: 'Pengadaan mesin/peralatan, renovasi outlet cabang, & ekspansi operasional',
    isFeatured: false,
    minPlafon: 25_000_000,
    maxPlafon: 100_000_000,
    defaultPlafon: 60_000_000,
    stepPlafon: 5_000_000,
    presets: [
      { label: 'Rp 25 Jt', value: 25_000_000 },
      { label: 'Rp 40 Jt', value: 40_000_000 },
      { label: 'Rp 60 Jt', value: 60_000_000 },
      { label: 'Rp 80 Jt', value: 80_000_000 },
      { label: 'Rp 100 Jt', value: 100_000_000 },
    ],
    tenors: [12, 24, 36],
    defaultTenor: 24,
    monthlyFlatRate: 0.009,
    rateLabel: '0,90% / bln',
    catalogMetrics: [
      { label: 'Plafon Investasi', value: 'Rp 25 – 100 Jt', highlight: false },
      { label: 'Skema Investasi Usaha', value: '12, 24, 36 Bln', highlight: false },
      { label: 'Bunga Terendah Flat', value: '0,90% / bln', highlight: true },
      { label: 'UMKM Skala Siap Maju', value: 'Usaha Berkembang', highlight: false },
    ],
    heroMetrics: [
      { label: 'PLAFON PEMBIAYAAN', value: 'Rp 25 – 100 Jt', note: 'Limit investasi ekspansi skala menengah' },
      { label: 'PILIHAN TENOR', value: '12, 24, 36 Bln', note: 'Skema tenor terencana jangka menengah' },
      { label: 'SUKU BUNGA', value: '0,90% / bln', note: 'Bunga flat investasi paling kompetitif', highlight: true },
      { label: 'SASARAN NASABAH', value: 'Usaha Berkembang', note: 'Pelaku usaha, CV/Firma & wirausaha' },
    ],
    storyQuote: {
      eyebrow: 'CERITA EKSPANSI USAHA',
      quote:
        '“Ekspansi workshop kriya & butik kami berjalan tepat waktu berkat pembiayaan investasi terencana tanpa membebani arus kas bulanan.”',
      detail:
        'Skema SAGI Grow dirancang untuk kebutuhan belanja modal (Capex) usaha yang siap meningkatkan kapasitas produksi.',
      author: 'Ibu Ratna Kartika • Nasabah SAGI Grow',
    },
    purposesBadge: 'FOKUS: INVESTASI & EKSPANSI USAHA',
    purposesSubtitle:
      'Skema pembiayaan investasi terencana untuk mempercepat skala bisnis tanpa mengganggu likuiditas operasional rutin harian.',
    purposes: [
      {
        title: 'Pembelian Peralatan & Mesin Produksi',
        desc: 'Pengadaan mesin baru, alat kerja presisi, perlengkapan otomasi, atau armada logistik operasional.',
      },
      {
        title: 'Renovasi & Perluasan Tempat Usaha',
        desc: 'Penambahan kapasitas gerai komersial, peremajaan interior toko fisik, atau ekspansi gudang/workshop.',
      },
      {
        title: 'Peningkatan Kapasitas Operasional',
        desc: 'Peningkatan volume output produksi pesanan, pemenuhan standardisasi mutu, dan integrasi perangkat inventori.',
      },
      {
        title: 'Ekspansi Cabang & Titik Distribusi',
        desc: 'Pembukaan cabang atau pop-up outlet baru di titik komersial strategis untuk memperluas jangkauan pasar.',
      },
      {
        title: 'Keunggulan SAGI Grow',
        desc: 'Bunga flat kompetitif mulai 0,90%/bulan dan tenor fleksibel hingga 36 bulan.',
        featured: true,
      },
    ],
    requirementsSubtitle:
      'Kriteria kelayakan pengajuan kredit investasi pengembangan usaha.',
    requirements: [
      {
        title: 'Warga Negara Indonesia (WNI) Pemilik Usaha',
        desc: 'Usia pemohon minimal 21 tahun dan maksimal 60 tahun saat jatuh tempo fasilitas.',
      },
      {
        title: 'Identitas Pemilik Usaha',
        desc: 'Data e-KTP dan informasi NPWP pemilik atau badan usaha.',
      },
      {
        title: 'Legalitas Usaha Aktif',
        desc: 'Memiliki NIB / SIUP / SKU dan usaha telah berjalan stabil.',
      },
      {
        title: 'Catatan Arus Kas & Mutasi Rekening',
        desc: 'Memiliki riwayat transaksi usaha yang terstruktur sebagai gambaran kapasitas bayar.',
      },
      {
        title: 'Rekening Usaha BANK SAGI',
        desc: 'Memiliki rekening SAGI Simpan Usaha atau SAGI Giro sebagai media pencairan.',
      },
    ],
    purposeOptions: [
      'Modernisasi Alat Tenun & Mesin Produksi',
      'Renovasi & Perluasan Tempat Usaha / Outlet',
      'Peningkatan Kapasitas Operasional & Gudang',
      'Ekspansi Cabang & Titik Distribusi',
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
