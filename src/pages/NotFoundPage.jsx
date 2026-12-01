import { useLocation } from 'react-router-dom';
import PagePlaceholder from '../components/ui/PagePlaceholder';

export default function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <PagePlaceholder
      badge="404 • Halaman Tidak Ditemukan"
      title="Halaman Tidak Tersedia"
      description="Alamat URL yang Anda tuju tidak tersedia pada situs BANK SAGI. Silakan kembali ke halaman utama atau pilih menu navigasi di atas."
      routePath={pathname}
      links={[
        { label: 'Kembali ke Home', to: '/' },
        { label: 'Layanan Digital', to: '/layanan-digital' },
        { label: 'Simpanan', to: '/simpanan' },
        { label: 'Kredit', to: '/kredit' },
      ]}
    />
  );
}
