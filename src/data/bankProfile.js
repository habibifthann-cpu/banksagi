import { getCreditProductBySlug } from './creditProducts.js';
import { getSavingsProductBySlug } from './savingsProducts.js';
import { DEPOSIT_TENORS } from '../utils/financeCalculators.js';

const sagiSimpan = getSavingsProductBySlug('sagi-simpan');
const sagiSimpanUsaha = getSavingsProductBySlug('sagi-simpan-usaha');
const sagiGiro = getSavingsProductBySlug('sagi-giro');
const sagiDepo = getSavingsProductBySlug('sagi-depo');

const sagiPersonal = getCreditProductBySlug('sagi-personal');
const sagiModal = getCreditProductBySlug('sagi-modal');
const sagiMultiguna = getCreditProductBySlug('sagi-multiguna');
const sagiGrow = getCreditProductBySlug('sagi-grow');

const maxDepositRate = DEPOSIT_TENORS[DEPOSIT_TENORS.length - 1].rateText;
const depositTenorSummary = `${DEPOSIT_TENORS.map((t) => t.months).join(', ')} Bulan`;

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
  `Suku Bunga Deposito s.d. ${maxDepositRate} p.a.`,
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
    slug: sagiSimpan.slug,
    categoryLabel: 'Tabungan Perorangan',
    name: sagiSimpan.name,
    description: 'Tabungan perorangan fleksibel untuk kebutuhan dan transaksi harian.',
    metrics: [
      { label: 'Setoran Awal:', value: sagiSimpan.heroMetrics[0].value },
      { label: 'Suku Bunga:', value: `${sagiSimpan.rateText} p.a.` },
      { label: 'Biaya Admin:', value: `${sagiSimpan.heroMetrics[3].value} / bln` },
    ],
    facilityLabel: 'Fasilitas Utama:',
    facilityText: `Gratis BI-FAST ${sagiSimpan.biFastFreeQuota}× / bln, Dashboard Web`,
    highlighted: false,
  },
  {
    slug: sagiSimpanUsaha.slug,
    badgeTop: 'UNGGULAN UMKM',
    categoryLabel: 'Tabungan Usaha',
    name: sagiSimpanUsaha.name,
    description: 'Tabungan usaha khusus pelaku usaha mikro dan kecil agar kas tetap rapi.',
    metrics: [
      { label: 'Setoran Awal:', value: sagiSimpanUsaha.heroMetrics[0].value },
      { label: 'Suku Bunga:', value: `${sagiSimpanUsaha.rateText} p.a.` },
      { label: 'Biaya Admin:', value: `${sagiSimpanUsaha.heroMetrics[3].value} (Gratis)` },
    ],
    facilityLabel: 'Fasilitas Utama:',
    facilityText: `Gratis BI-FAST ${sagiSimpanUsaha.biFastFreeQuota}× / bln, Kategori Pengeluaran`,
    highlighted: true,
  },
  {
    slug: sagiGiro.slug,
    categoryLabel: 'Rekening Giro Usaha',
    name: sagiGiro.name,
    description: 'Rekening giro usaha bebas biaya admin dengan e-statement & laporan bulanan.',
    metrics: [
      { label: 'Setoran Awal:', value: sagiGiro.heroMetrics[0].value },
      { label: 'Bunga Giro:', value: `${sagiGiro.rateText} p.a.` },
      { label: 'Biaya Admin:', value: `${sagiGiro.heroMetrics[3].value} / bln` },
    ],
    facilityLabel: 'Fasilitas Utama:',
    facilityText: 'E-Statement, Instruksi Usaha & Verifikasi Cabang',
    highlighted: false,
  },
  {
    slug: sagiDepo.slug,
    categoryLabel: 'Deposito Berjangka',
    name: sagiDepo.name,
    description: 'Penempatan berjangka mulai Rp1 juta (kelipatan Rp500 ribu) tanpa biaya admin.',
    metrics: [
      { label: 'Penempatan Min:', value: sagiDepo.heroMetrics[0].value },
      { label: 'Suku Bunga:', value: `${sagiDepo.rateText} p.a.` },
      { label: 'Pilihan Tenor:', value: depositTenorSummary },
    ],
    facilityLabel: 'Opsi Perpanjangan:',
    facilityText: 'ARO, ARO Plus, Non-ARO',
    highlighted: false,
  },
];

export const HOME_CREDIT_PREVIEW = [
  {
    slug: sagiPersonal.slug,
    categoryLabel: 'Kredit Konsumtif',
    name: sagiPersonal.name,
    description: 'Pembiayaan konsumtif tanpa agunan bagi individu berpenghasilan tetap.',
    plafon: sagiPersonal.plafonRangeLabel,
    tenor: `${sagiPersonal.tenors.join(', ')} Bln`,
    rate: `${sagiPersonal.rateLabel} (Flat)`,
    target: sagiPersonal.targetAudience,
    highlighted: false,
  },
  {
    slug: sagiModal.slug,
    badgeTop: 'UNGGULAN UMKM',
    categoryLabel: 'Kredit Modal Kerja',
    name: sagiModal.name,
    description: 'Modal kerja UMKM untuk stok barang, bahan baku, dan biaya operasional.',
    plafon: sagiModal.plafonRangeLabel,
    tenor: `${sagiModal.tenors.join(', ')} Bln`,
    rate: `${sagiModal.rateLabel} (Flat)`,
    target: sagiModal.targetAudience,
    highlighted: true,
  },
  {
    slug: sagiMultiguna.slug,
    categoryLabel: 'Kredit Multiguna',
    name: sagiMultiguna.name,
    description: 'Pembiayaan multiguna perorangan untuk renovasi rumah, pendidikan & kesehatan.',
    plafon: sagiMultiguna.plafonRangeLabel,
    tenor: `${sagiMultiguna.tenors.join(', ')} Bln`,
    rate: `${sagiMultiguna.rateLabel} (Flat)`,
    target: sagiMultiguna.targetAudience,
    highlighted: false,
  },
  {
    slug: sagiGrow.slug,
    categoryLabel: 'Kredit Pengembangan Usaha',
    name: sagiGrow.name,
    description: 'Pembiayaan untuk mesin/peralatan, renovasi, kapasitas & ekspansi usaha.',
    plafon: sagiGrow.plafonRangeLabel,
    tenor: `${sagiGrow.tenors.join(', ')} Bln`,
    rate: `${sagiGrow.rateLabel} (Flat)`,
    target: sagiGrow.targetAudience,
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
