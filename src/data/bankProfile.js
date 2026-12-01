export const BANK_IDENTITY = {
  brandName: 'BANK SAGI',
  legalName: 'PT Bank Sahabat Sinergi Digital',
  tagline: 'Sahabat untuk Setiap Langkah.',
  secondarySlogan: 'Grow Together with SAGI.',
  institutionType: 'Bank Umum Konvensional',
  approachModel: 'Digital-First, Human-Supported',
  regionalOffice: 'Sekip, Kota Palembang',
  serviceChannels: 'Akses Web & Kantor Operasional',
};

export const HERO_HIGHLIGHTS = [
  'Bebas Biaya Admin Tabungan Usaha',
  'Transparansi Biaya Mutlak',
  'Suku Bunga Deposito s.d. 3,75% p.a.',
];

export const HOME_PHILOSOPHY_CARDS = [
  {
    id: 'sahabat-sinergi',
    icon: 'handshake',
    title: 'Sahabat Sinergi, Bukan Sekadar Institusi',
    description:
      'Pendekatan bahasa membumi, terbuka, dan tidak menggurui agar nasabah merasa didampingi secara setara dalam setiap keputusan keuangan dan target usaha.',
    tag: 'Kolaborasi Setara',
  },
  {
    id: 'pemisahan-keuangan',
    icon: 'split',
    title: 'Pemisahan Keuangan Pribadi & Usaha',
    description:
      'Dirancang untuk membantu pelaku usaha menata arus kas bisnis terpisah dari kebutuhan rumah tangga sejak dini secara tertib, sehat, dan terukur.',
    tag: 'Tata Kelola Kas Rapi',
  },
  {
    id: 'digital-human',
    icon: 'smartphone',
    title: 'Digital-First, Human-Supported',
    description:
      'Kemudahan akses informasi dan layanan perbankan berbasis web yang tetap selaras dengan konsultasi langsung di kantor cabang operasional Palembang.',
    tag: 'Responsif & Nyata',
  },
];

export const ECOSYSTEM_SERVICES = [
  {
    id: 'simpanan',
    icon: 'wallet',
    statusLabel: 'Aktif • 4 Produk',
    title: 'Simpanan',
    description:
      'Tabungan personal, tabungan usaha, giro, dan deposito berjangka dengan transparansi biaya penuh serta kemudahan pemantauan mutasi.',
    ctaLabel: 'Lihat 4 Produk Simpanan',
    to: '/simpanan',
    featured: true,
  },
  {
    id: 'kredit',
    icon: 'briefcase',
    statusLabel: 'Aktif • 4 Produk',
    title: 'Kredit & Pembiayaan',
    description:
      'Fasilitas pembiayaan konsumtif maupun modal kerja UMKM transparan, lengkap dengan kalkulator angsuran bunga flat dan formulir pengajuan.',
    ctaLabel: 'Lihat 4 Produk Kredit',
    to: '/kredit',
    featured: false,
  },
  {
    id: 'transfer',
    icon: 'zap',
    statusLabel: 'Layanan Aktif',
    title: 'Transfer & BI-FAST',
    description:
      'Layanan transfer antarbank 24/7 berkecepatan tinggi dengan kuota gratis BI-FAST serta pelabelan kategori kas usaha atau pribadi.',
    ctaLabel: 'Buka Layanan Transfer',
    to: '/layanan-digital',
    featured: false,
  },
  {
    id: 'pembayaran',
    icon: 'qr',
    statusLabel: 'Layanan Aktif',
    title: 'QRIS, Tagihan & Top Up',
    description:
      'Pembayaran QRIS usaha, tagihan listrik PLN, PDAM, internet, BPJS, hingga pengisian saldo e-wallet dalam satu dashboard terpadu.',
    ctaLabel: 'Buka Layanan Digital',
    to: '/layanan-digital',
    featured: false,
  },
];

export const HOME_SAVINGS_PREVIEW = [
  {
    slug: 'sagi-simpan',
    categoryLabel: 'Tabungan Perorangan',
    name: 'SAGI Simpan',
    description: 'Tabungan personal fleksibel untuk kebutuhan dan transaksi harian.',
    metrics: [
      { label: 'Setoran Awal:', value: 'Rp 100.000' },
      { label: 'Suku Bunga:', value: '0,25% p.a.' },
      { label: 'Biaya Admin:', value: 'Rp 0 (Gratis)' },
    ],
    facilityLabel: 'Fasilitas Utama:',
    facilityText: 'Gratis BI-FAST 10× / bln, Kartu Debit GPN',
    highlighted: false,
  },
  {
    slug: 'sagi-simpan-usaha',
    badgeTop: 'UNGGULAN UMKM',
    categoryLabel: 'Tabungan Bisnis Mikro',
    name: 'SAGI Simpan Usaha',
    description: 'Dikhususkan untuk memisahkan perputaran dana operasional dagang.',
    metrics: [
      { label: 'Setoran Awal:', value: 'Rp 100.000' },
      { label: 'Suku Bunga:', value: '0,25% p.a.' },
      { label: 'Biaya Admin:', value: 'Rp 0 (Gratis)' },
    ],
    facilityLabel: 'Fasilitas Utama:',
    facilityText: 'Gratis BI-FAST 20× / bln, Integrasi Pembukuan',
    highlighted: true,
  },
  {
    slug: 'sagi-giro',
    categoryLabel: 'Giro Usaha / Korporasi',
    name: 'SAGI Giro',
    description: 'Solusi lalu lintas transaksi bisnis dengan instrumen warkat resmi.',
    metrics: [
      { label: 'Setoran Awal:', value: 'Rp 1.000.000' },
      { label: 'Jasa Giro:', value: '0,25% p.a.' },
      { label: 'Biaya Admin:', value: 'Rp 15.000 / bln' },
    ],
    facilityLabel: 'Fasilitas Utama:',
    facilityText: 'E-Rekening Koran, Akses Cek & Bilyet Giro',
    highlighted: false,
  },
  {
    slug: 'sagi-depo',
    categoryLabel: 'Deposito Berjangka',
    name: 'SAGI Depo',
    description: 'Penempatan berjangka dengan suku bunga optimal dan fleksibel.',
    metrics: [
      { label: 'Penempatan Min:', value: 'Rp 1.000.000' },
      { label: 'Suku Bunga:', value: '3,00% – 3,75% p.a.' },
      { label: 'Pilihan Tenor:', value: '1, 3, 6, 12 Bulan' },
    ],
    facilityLabel: 'Opsi Perpanjangan:',
    facilityText: 'ARO, ARO Plus, Non-ARO',
    highlighted: false,
  },
];

export const HOME_CREDIT_PREVIEW = [
  {
    slug: 'sagi-personal',
    categoryLabel: 'Kredit Konsumtif',
    name: 'SAGI Personal',
    description: 'Pembiayaan kebutuhan personal bagi individu dengan penghasilan tetap.',
    plafon: 'Rp 5 – 30 Jt',
    tenor: '6, 12, 24 Bln',
    rate: '1,25% / bln (Flat)',
    target: 'Karyawan & ASN berpenghasilan tetap',
    highlighted: false,
  },
  {
    slug: 'sagi-modal',
    badgeTop: 'UNGGULAN UMKM',
    categoryLabel: 'Kredit Modal Kerja',
    name: 'SAGI Modal',
    description: 'Modal kerja likuid untuk stok barang, bahan baku, dan kas harian UMKM.',
    plafon: 'Rp 5 – 50 Jt',
    tenor: '6, 12, 18, 24 Bln',
    rate: '1,00% / bln (Flat)',
    target: 'Pelaku UMKM, pedagang & wirausaha',
    highlighted: true,
  },
  {
    slug: 'sagi-multiguna',
    categoryLabel: 'Kredit Multiguna',
    name: 'SAGI Multiguna',
    description: 'Pembiayaan plafon lebih besar untuk renovasi, pendidikan, dan keluarga.',
    plafon: 'Rp 10 – 75 Jt',
    tenor: '12, 24, 36 Bln',
    rate: '1,15% / bln (Flat)',
    target: 'Individu tetap dengan dukungan agunan',
    highlighted: false,
  },
  {
    slug: 'sagi-grow',
    categoryLabel: 'Kredit Investasi',
    name: 'SAGI Grow',
    description: 'Pembiayaan jangka menengah untuk ekspansi usaha dan pengadaan alat.',
    plafon: 'Rp 25 – 100 Jt',
    tenor: '12, 24, 36 Bln',
    rate: '0,90% / bln (Flat)',
    target: 'Usaha berkembang & kemitraan',
    highlighted: false,
  },
];

export const BANK_STORY = {
  eyebrow: 'LANDASAN NILAI & KISAH KONSEPTUAL',
  title: 'Filosofi Sahabat Sinergi',
  paragraphs: [
    'Lahir sebagai konsep perbankan konvensional modern, BANK SAGI berangkat dari pengamatan sederhana: banyak masyarakat produktif dan perintis usaha mikro ingin menata keuangannya secara rapi, namun sering kali merasa sistem perbankan terlalu jauh, kaku, dan penuh istilah yang membingungkan.',
    'Dari situlah nama Sahabat Sinergi (SAGI) dirumuskan—berakar pada nilai kesederhanaan, kepercayaan, kedekatan, dan semangat bertumbuh bersama. BANK SAGI memposisikan diri bukan sebagai institusi yang berjarak atau menggurui, melainkan sebagai sahabat seperjalanan yang menemani nasabah dari langkah finansial terkecil.',
    'Komitmen kami menjangkau dua kebutuhan yang saling terhubung: membantu individu mengelola tabungan harian, dana pendidikan, dan perencanaan keluarga, sekaligus mendampingi pelaku usaha kecil dan UMKM memisahkan keuangan pribadi dari arus kas usaha secara tertib serta transparan.',
  ],
  quote: '“Bertumbuh bertahap dari langkah kecil yang terarah.”',
};

export const VISION_TEXT =
  '“Menjadi bank yang terpercaya dan dekat dengan masyarakat, dengan menghadirkan layanan perbankan yang mudah diakses serta mendukung pertumbuhan finansial individu dan usaha.”';

export const MISSION_ITEMS = [
  'Menyediakan produk simpanan dan pembiayaan yang relevan, transparan, dan mudah dipahami oleh setiap lapisan nasabah.',
  'Menghadirkan layanan perbankan digital yang praktis untuk kelancaran arus transaksi harian.',
  'Mengedukasi dan memfasilitasi pemisahan keuangan pribadi dan dana operasional usaha UMKM sejak dini.',
  'Membangun hubungan nasabah yang terbuka, bersahabat, setara, dan tidak menggurui.',
  'Mengembangkan ekosistem layanan perbankan secara bertahap dan adaptif sesuai kematangan finansial nasabah.',
];

export const CORE_VALUES = [
  {
    id: 'trust',
    icon: 'shield',
    title: 'Trust',
    subtitle: 'KEPERCAYAAN',
    description:
      'Fondasi utama keterbukaan biaya mutlak, kepatuhan tata kelola perbankan yang baik, dan kejelasan setiap ketentuan layanan.',
  },
  {
    id: 'growth',
    icon: 'trending',
    title: 'Growth',
    subtitle: 'PERTUMBUHAN',
    description:
      'Komitmen mendampingi nasabah bertumbuh bertahap dari tabungan awal hingga pengelolaan keuangan usaha yang lebih mapan.',
  },
  {
    id: 'accessibility',
    icon: 'globe',
    title: 'Accessibility',
    subtitle: 'KETERJANGKAUAN',
    description:
      'Kemudahan memahami produk, menghitung estimasi biaya, dan bertransaksi melalui antarmuka digital yang sederhana tanpa birokrasi berbelit.',
  },
  {
    id: 'humanity',
    icon: 'users',
    title: 'Humanity',
    subtitle: 'PENDEKATAN MANUSIAWI',
    description:
      'Menempatkan empati, bahasa yang membumi, dan sentuhan pendampingan manusiawi di atas sekadar otomasi sistem.',
  },
];

export const COMPETITIVE_ADVANTAGES = [
  {
    number: '01',
    title: 'Bank untuk Berbagai Kebutuhan',
    description:
      'Fleksibilitas solusi dari tabungan perorangan, rekening usaha, giro, deposito berjangka, hingga pembiayaan konsumtif dan produktif.',
  },
  {
    number: '02',
    title: 'Ramah Individu & Berorientasi UMKM',
    description:
      'Dirancang untuk melayani kebutuhan harian pribadi sekaligus mendukung pelaku usaha menata perputaran modal dan arus kas bisnis.',
  },
  {
    number: '03',
    title: 'Layanan Digital Praktis',
    description:
      'Akses informasi saldo, mutasi rekening, pembayaran tagihan, QRIS, dan top up e-wallet langsung dari browser kapan saja.',
  },
  {
    number: '04',
    title: 'Transparansi Produk & Biaya',
    description:
      'Informasi suku bunga, biaya administrasi, pajak, hingga kuota gratis transfer disajikan terbuka tanpa potongan tersembunyi.',
  },
  {
    number: '05',
    title: 'Digital-First, Human-Supported',
    description:
      'Efisiensi platform web modern yang diperkuat dengan pendampingan staf layanan di kantor operasional wilayah Palembang.',
  },
  {
    number: '06',
    title: 'Layanan Bertahap (Fase Pertumbuhan)',
    description:
      'Portofolio produk yang selaras dengan tahapan kesiapan finansial nasabah dari skala pemula hingga ekspansi bisnis.',
  },
  {
    number: '07',
    title: 'Bahasa Membumi & Setara',
    description:
      'Komunikasi lugas, hangat, dan mudah dimengerti tanpa jargon perbankan yang membingungkan.',
  },
];
