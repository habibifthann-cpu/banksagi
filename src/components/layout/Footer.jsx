import { Link } from 'react-router-dom';
import logoSagi from '../../assets/bank-sagi-logo.png';

export default function Footer() {
  return (
    <footer className="bg-sagi-brown-950 text-sagi-sand-dark border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Brand Identity */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={logoSagi}
                alt="Logo BANK SAGI"
                className="h-9 w-9 object-contain"
              />
              <div>
                <div className="text-base font-bold tracking-wide text-white leading-tight">
                  BANK SAGI
                </div>
                <div className="text-[11px] font-semibold tracking-wider text-sagi-gold-400 uppercase">
                  PT BANK SAHABAT SINERGI DIGITAL
                </div>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-sagi-brown-300 leading-relaxed max-w-sm">
              Sahabat sinergi finansial terpercaya Anda. Menghadirkan solusi perbankan transparan, bertanggung jawab, dan membumi untuk kemajuan individu serta pengusaha mikro tanah air.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-sagi-gold-400 font-medium">
              <span className="h-2 w-2 rounded-full bg-sagi-gold-400" />
              Standar Tata Kelola &amp; Keamanan Terpadu
            </div>
          </div>

          {/* Navigasi Utama */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Navigasi Utama
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-sagi-brown-300 hover:text-sagi-gold-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/layanan-digital" className="text-sagi-brown-300 hover:text-sagi-gold-400 transition-colors">
                  Layanan Digital
                </Link>
              </li>
              <li>
                <Link to="/simpanan" className="text-sagi-brown-300 hover:text-sagi-gold-400 transition-colors">
                  Produk Simpanan
                </Link>
              </li>
              <li>
                <Link to="/kredit" className="text-sagi-brown-300 hover:text-sagi-gold-400 transition-colors">
                  Produk Kredit
                </Link>
              </li>
            </ul>
          </div>

          {/* Produk & Profil */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Produk &amp; Tentang Bank
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/simpanan/sagi-simpan" className="text-sagi-brown-300 hover:text-sagi-gold-400 transition-colors">
                  SAGI Simpan
                </Link>
              </li>
              <li>
                <Link to="/simpanan/sagi-simpan-usaha" className="text-sagi-brown-300 hover:text-sagi-gold-400 transition-colors">
                  SAGI Simpan Usaha
                </Link>
              </li>
              <li>
                <Link to="/simpanan/sagi-giro" className="text-sagi-brown-300 hover:text-sagi-gold-400 transition-colors">
                  SAGI Giro
                </Link>
              </li>
              <li>
                <Link to="/simpanan/sagi-depo" className="text-sagi-brown-300 hover:text-sagi-gold-400 transition-colors">
                  SAGI Depo
                </Link>
              </li>
              <li>
                <Link to="/profil-bank" className="text-sagi-brown-300 hover:text-sagi-gold-400 transition-colors">
                  Profil, Visi &amp; Filosofi SAGI
                </Link>
              </li>
            </ul>
          </div>

          {/* Kantor Operasional & Kontak */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Kantor Operasional &amp; Kontak
            </h3>
            <div className="text-sm text-sagi-brown-300 space-y-1 leading-relaxed">
              <p className="font-medium text-white">Kantor Cabang:</p>
              <p>Sekip, Kota Palembang,</p>
              <p>Sumatera Selatan, Indonesia</p>
            </div>
            <div className="text-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-sagi-brown-300">
                Layanan Nasabah 24/7:
              </p>
              <p className="text-base font-bold text-sagi-gold-400">1500-SAGI (1500-5461)</p>
            </div>
            <div className="text-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-sagi-brown-300">
                Surel Resmi:
              </p>
              <p className="text-white">halo@banksagi.id</p>
            </div>
          </div>
        </div>

        {/* Academic Transparency Disclaimer */}
        <div className="mt-10 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-4 text-center">
          <p className="text-xs text-sagi-brown-300 leading-relaxed">
            Informasi dan layanan pada situs BANK SAGI merupakan bagian dari proyek akademik dan
            tidak merepresentasikan layanan perbankan yang beroperasi secara nyata.
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sagi-brown-300">
          <p>&copy; 2025 PT Bank Sahabat Sinergi Digital. Seluruh hak cipta dilindungi.</p>
          <p className="font-semibold text-sagi-gold-400">
            Grow Together with SAGI (Sahabat Sinergi)
          </p>
        </div>
      </div>
    </footer>
  );
}
