import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Globe,
  Landmark,
  MapPin,
  Quote,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import logoSagi from '../assets/bank-sagi-logo.png';
import teamIllustration from '../assets/sagi-team-illustration.jpg';
import umkmSiomayImg from '../assets/sagi-umkm-siomay-batagor.jpg';
import Reveal from '../components/ui/Reveal';
import TiltCard from '../components/ui/TiltCard';
import {
  BANK_IDENTITY,
  BANK_STORY,
  COMPETITIVE_ADVANTAGES,
  CORE_VALUES,
  MISSION_ITEMS,
  VISION_TEXT,
} from '../data/bankProfile';

const VALUE_ICONS = {
  shield: ShieldCheck,
  trending: TrendingUp,
  globe: Globe,
  users: Users,
};

const IDENTITY_ROWS = [
  { label: 'Nama Bank', value: BANK_IDENTITY.brandName, strong: true },
  { label: 'Nama Badan Hukum', value: BANK_IDENTITY.legalName, strong: true },
  { label: 'Tagline Utama', value: BANK_IDENTITY.tagline, accent: true },
  { label: 'Slogan Pendamping', value: BANK_IDENTITY.secondarySlogan, strong: true },
  { label: 'Jenis Lembaga', value: BANK_IDENTITY.institutionType },
  { label: 'Model Pendekatan', value: BANK_IDENTITY.approachModel },
  { label: 'Kantor Wilayah', value: BANK_IDENTITY.regionalOffice },
  { label: 'Kanal Layanan', value: BANK_IDENTITY.serviceChannels },
];

export default function BankProfilePage() {
  return (
    <div className="bg-sagi-cream">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-sagi-border bg-gradient-to-br from-sagi-cream-soft via-sagi-cream to-sagi-sand/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5 animate-sagi-fade-up">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-sagi-brown-700 hover:text-sagi-brown-900 transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Kembali ke Home
              </Link>

              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-sagi-gold-100/90 border border-sagi-gold-500/25 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-sagi-brown-800">
                  <span className="h-2 w-2 rounded-full bg-sagi-gold-500" />
                  Tentang PT Bank Sahabat Sinergi Digital
                </div>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-sagi-brown-900 leading-[1.08]">
                Grow Together with
                <br />
                SAGI.
              </h1>

              <p className="text-base sm:text-lg text-sagi-brown-600 leading-relaxed max-w-2xl">
                Bank umum konvensional yang memadukan kemudahan layanan perbankan digital dengan
                pendampingan manusiawi bagi individu dan pelaku usaha.
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-xs sm:text-sm font-medium text-sagi-brown-700">
                <span className="inline-flex items-center gap-2">
                  <Landmark className="h-4 w-4 text-sagi-gold-600" />
                  Tata Kelola Perbankan Konvensional
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-sagi-gold-600" />
                  Kantor Operasional Palembang
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-sagi-gold-600" />
                  Layanan Digital 24/7
                </span>
              </div>
            </div>

            {/* Right Editorial Brand Emblem Card */}
            <div className="lg:col-span-5">
              <TiltCard maxTilt={7} className="rounded-3xl">
                <div className="relative overflow-hidden rounded-3xl border border-sagi-border bg-gradient-to-br from-[#F2E7D7] via-[#EAD8BF] to-[#DBC09A] p-8 shadow-sagi-elevated">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-sagi-gold-400/25 blur-2xl"
                />
                <div className="relative z-10 flex flex-col items-center text-center space-y-4 py-4">
                  <div className="rounded-2xl bg-sagi-brown-950 p-5 shadow-xl border border-sagi-gold-400/30">
                    <img
                      src={logoSagi}
                      alt="Logo BANK SAGI"
                      className="h-16 w-16 object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-sagi-brown-700">
                      Identitas Konseptual
                    </p>
                    <h2 className="mt-1 text-2xl font-extrabold text-sagi-brown-900">
                      {BANK_IDENTITY.brandName}
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-sagi-brown-700">
                      {BANK_IDENTITY.tagline}
                    </p>
                  </div>
                  <div className="w-full rounded-2xl bg-white/85 backdrop-blur-sm border border-sagi-border px-4 py-3 text-xs text-sagi-brown-700">
                    Mendukung langkah finansial individu &amp; pelaku UMKM secara bertahap dan
                    transparan.
                  </div>
                </div>
              </div>
              </TiltCard>
            </div>
          </div>
        </div>
      </section>

      {/* 2A. Awal Inspirasi SAGI: Cerita UMKM Siomay & Batagor */}
      <section className="pt-14 sm:pt-18 pb-8 sm:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl bg-white border border-sagi-border p-6 sm:p-8 lg:p-10 shadow-sagi-card grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              <figure className="lg:col-span-6 space-y-3">
                <div className="overflow-hidden rounded-2xl border border-sagi-border bg-sagi-cream-soft">
                  <img
                    src={umkmSiomayImg}
                    alt="Ilustrasi gerobak UMKM siomay dan batagor di lingkungan kampus yang menjadi inspirasi awal BANK SAGI"
                    className="w-full h-auto object-contain"
                  />
                </div>
                <figcaption className="text-xs text-sagi-brown-600 text-center sm:text-left">
                  Inspirasi awal BANK SAGI: sosok pedagang siomay dan batagor di lingkungan kampus.
                </figcaption>
              </figure>

              <div className="lg:col-span-6 space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-sagi-gold-600">
                  01 • Awal Inspirasi SAGI
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-sagi-brown-900 tracking-tight leading-snug">
                  Berawal dari Pedagang Siomay &amp; Batagor di Lingkungan Kampus
                </h2>
                <p className="text-sm sm:text-[15px] text-sagi-brown-700 leading-relaxed">
                  Inspirasi nama dan identitas <strong>BANK SAGI</strong> berawal dari sosok pedagang
                  siomay dan batagor di lingkungan kampus—sebuah usaha mikro sederhana yang akrab
                  dengan keseharian mahasiswa serta masyarakat sekitar.
                </p>
                <p className="text-sm sm:text-[15px] text-sagi-brown-700 leading-relaxed">
                  Dari pengamatan nyata terhadap pelaku UMKM seperti pedagang siomay dan batagor
                  tersebut, lahir kesadaran tentang pentingnya layanan perbankan yang dekat,
                  transparan, dan membumi agar pelaku usaha kecil dapat menata keuangan harian serta
                  memisahkan dana usaha dari kebutuhan pribadi sejak awal.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2B. Makna & Filosofi Identitas BANK SAGI + Ringkasan Identitas Bank */}
      <section className="py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left Storytelling Card */}
            <article className="lg:col-span-7 flex flex-col justify-between rounded-3xl bg-white border border-sagi-border p-7 sm:p-9 shadow-sagi-card">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-sagi-gold-600 mb-2">
                  {BANK_STORY.eyebrow}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-sagi-brown-900 tracking-tight">
                  {BANK_STORY.title}
                </h2>

                <div className="mt-5 space-y-4 text-sm sm:text-[15px] text-sagi-brown-700 leading-relaxed">
                  {BANK_STORY.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <blockquote className="mt-7 flex items-center gap-3.5 rounded-2xl bg-sagi-cream-soft border border-sagi-border px-5 py-4">
                <Quote className="h-6 w-6 shrink-0 text-sagi-gold-600" />
                <p className="text-sm sm:text-base font-bold italic text-sagi-brown-900">
                  {BANK_STORY.quote}
                </p>
              </blockquote>
            </article>

            {/* Right Ringkasan Identitas Bank */}
            <aside className="lg:col-span-5 rounded-3xl bg-sagi-brown-900 text-white p-7 sm:p-8 shadow-sagi-elevated flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-3 pb-5 border-b border-white/10">
                  <div>
                    <h3 className="text-lg font-extrabold text-white">Ringkasan Identitas Bank</h3>
                    <p className="text-xs text-sagi-brown-300 mt-0.5">
                      Data Administratif &amp; Tata Kelola Konseptual
                    </p>
                  </div>
                  <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-sagi-gold-400 shrink-0" />
                </div>

                <dl className="mt-4 divide-y divide-white/10 text-xs sm:text-sm">
                  {IDENTITY_ROWS.map((row) => (
                    <div
                      key={row.label}
                      className="py-3.5 flex items-center justify-between gap-4"
                    >
                      <dt className="text-sagi-brown-300">{row.label}</dt>
                      <dd
                        className={[
                          'text-right',
                          row.accent
                            ? 'font-bold text-sagi-gold-400'
                            : row.strong
                            ? 'font-bold text-white'
                            : 'font-medium text-sagi-sand',
                        ].join(' ')}
                      >
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <p className="mt-5 pt-4 border-t border-white/10 text-[11px] text-sagi-brown-300 leading-relaxed">
                Identitas di atas mencerminkan komitmen PT Bank Sahabat Sinergi Digital dalam
                menghadirkan layanan yang transparan dan dekat dengan nasabah.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* 2C. Proses Terbentuknya Gagasan & Kolaborasi Lima Anggota Kelompok */}
      <section className="pt-4 sm:pt-6 pb-14 sm:pb-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="rounded-3xl bg-white border border-sagi-border p-6 sm:p-8 lg:p-10 shadow-sagi-card grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              <div className="lg:col-span-5 space-y-4 order-2 lg:order-1">
                <p className="text-xs font-bold uppercase tracking-wider text-sagi-gold-600">
                  03 • Kolaborasi Pembentuk Gagasan
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-sagi-brown-900 tracking-tight leading-snug">
                  Dibangun Bersama oleh Lima Anggota Kelompok
                </h2>
                <p className="text-sm sm:text-[15px] text-sagi-brown-700 leading-relaxed">
                  Gagasan <strong>BANK SAGI</strong> dirumuskan dan dikembangkan melalui kolaborasi
                  lima anggota kelompok yang menyatukan perspektif perancangan layanan, edukasi
                  finansial, serta kebutuhan nyata masyarakat dan pelaku UMKM.
                </p>
                <p className="text-sm sm:text-[15px] text-sagi-brown-700 leading-relaxed">
                  Melalui kerja bersama tersebut, inspirasi sederhana dari lingkungan kampus
                  diwujudkan menjadi konsep bank digital yang hangat, transparan, dan tetap
                  menjaga sentuhan pendampingan manusiawi.
                </p>
              </div>

              <figure className="lg:col-span-7 space-y-3 order-1 lg:order-2">
                <div className="overflow-hidden rounded-2xl border border-sagi-border bg-sagi-cream-soft">
                  <img
                    src={teamIllustration}
                    alt="Ilustrasi lima anggota kelompok pembentuk gagasan BANK SAGI"
                    className="w-full h-auto object-contain"
                  />
                </div>
                <figcaption className="text-xs text-sagi-brown-600 text-center sm:text-right">
                  Lima anggota kelompok yang berkolaborasi merancang dan membangun gagasan BANK
                  SAGI.
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Visi & Misi Strategis */}
      <section className="pb-14 sm:pb-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Visi Card */}
            <article className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-sagi-brown-900 text-white p-7 sm:p-9 shadow-sagi-elevated">
              <div>
                <span className="inline-block rounded-full bg-sagi-gold-500/20 border border-sagi-gold-400/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sagi-gold-400">
                  Visi Korporasi
                </span>
                <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                  VISI
                </h2>
                <p className="mt-5 text-lg sm:text-xl font-medium leading-relaxed text-sagi-sand">
                  {VISION_TEXT}
                </p>
              </div>

              <div className="mt-8 flex items-center gap-3.5 rounded-2xl bg-sagi-brown-950/70 border border-white/10 p-4">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sagi-gold-500/15 border border-sagi-gold-400/30">
                  <img src={logoSagi} alt="" className="h-6 w-6 object-contain" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Fondasi Kepercayaan Bersama</p>
                  <p className="text-xs text-sagi-brown-300">
                    Terarah, bertahap, dan berkelanjutan
                  </p>
                </div>
              </div>
            </article>

            {/* Misi Card */}
            <article className="lg:col-span-7 rounded-3xl bg-white border border-sagi-border p-7 sm:p-9 shadow-sagi-card">
              <span className="inline-block rounded-full bg-sagi-gold-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sagi-gold-600">
                Misi Strategis
              </span>
              <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-sagi-brown-900">
                MISI
              </h2>

              <ol className="mt-6 space-y-4">
                {MISSION_ITEMS.map((mission, index) => (
                  <li key={mission} className="flex items-start gap-4">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sagi-gold-100 text-xs font-extrabold text-sagi-brown-900 border border-sagi-gold-500/25 mt-0.5">
                      {index + 1}
                    </span>
                    <p className="text-sm sm:text-[15px] text-sagi-brown-700 leading-relaxed">
                      {mission}
                    </p>
                  </li>
                ))}
              </ol>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Pilar Budaya Kerja & Pelayanan SAGI (Brand Values) */}
      <section className="py-16 sm:py-20 bg-sagi-sand/45 border-y border-sagi-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-wider text-sagi-gold-600 mb-2">
              Nilai Dasar Kami
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-sagi-brown-900 tracking-tight">
              Pilar Budaya Kerja &amp; Pelayanan SAGI
            </h2>
            <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-sagi-gold-500" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CORE_VALUES.map((val, index) => {
              const Icon = VALUE_ICONS[val.icon];
              return (
                <Reveal key={val.id} delay={index * 80}>
                  <article className="group sagi-card-interactive h-full rounded-2xl bg-white border border-sagi-border hover:border-sagi-gold-500/45 p-6 shadow-sagi-card">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sagi-gold-100 text-sagi-gold-600 mb-5 transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-extrabold text-sagi-brown-900">{val.title}</h3>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-wider text-sagi-gold-600">
                      {val.subtitle}
                    </p>
                    <p className="mt-3 text-xs sm:text-sm text-sagi-brown-600 leading-relaxed">
                      {val.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Keunggulan Kompetitif: Mengapa Memilih BANK SAGI? */}
      <section className="py-16 sm:py-20 bg-white border-b border-sagi-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-wider text-sagi-gold-600 mb-2">
              Keunggulan Kompetitif
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-sagi-brown-900 tracking-tight">
              Mengapa Memilih BANK SAGI?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {COMPETITIVE_ADVANTAGES.map((item, index) => (
              <Reveal key={item.number} delay={index * 80}>
                <article className="sagi-card-interactive h-full rounded-2xl bg-sagi-cream-soft border border-sagi-border hover:border-sagi-gold-500/45 p-6">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sagi-gold-100 text-xs font-extrabold text-sagi-brown-900 tabular-nums mb-4">
                    {item.number}
                  </span>
                  <h3 className="text-base font-bold text-sagi-brown-900 leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-sagi-brown-600 leading-relaxed">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Closing Section */}
      <section className="py-14 sm:py-16 bg-sagi-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-sagi-brown-900 to-sagi-brown-950 text-white p-8 sm:p-10 lg:p-12 shadow-sagi-elevated flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <span className="inline-block rounded-full bg-sagi-gold-500/20 border border-sagi-gold-400/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-sagi-gold-400">
                Sahabat untuk Setiap Langkah
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Grow Together with SAGI
              </h2>
              <p className="text-sm sm:text-base text-sagi-brown-300 leading-relaxed">
                Mulai jelajahi produk simpanan, hitung estimasi pembiayaan kredit, atau akses
                Layanan Digital BANK SAGI sekarang.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/simpanan"
                className="inline-flex items-center gap-2 rounded-xl bg-sagi-gold-500 hover:bg-sagi-gold-400 text-sagi-brown-950 font-bold text-sm px-5 py-3 transition-colors"
              >
                Produk Simpanan
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/kredit"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 font-semibold text-sm px-5 py-3 transition-colors"
              >
                Produk Kredit
              </Link>
              <Link
                to="/layanan-digital"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 font-semibold text-sm px-5 py-3 transition-colors"
              >
                Layanan Digital
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
