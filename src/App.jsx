import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import { ToastProvider } from './components/ui/ToastProvider';
import HomePage from './pages/HomePage';
import BankProfilePage from './pages/BankProfilePage';
import DigitalServicesPage from './pages/DigitalServicesPage';
import SavingsCatalogPage from './pages/SavingsCatalogPage';
import SavingsDetailPage from './pages/SavingsDetailPage';
import CreditCatalogPage from './pages/CreditCatalogPage';
import CreditDetailPage from './pages/CreditDetailPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="profil-bank" element={<BankProfilePage />} />
            <Route path="layanan-digital" element={<DigitalServicesPage />} />
            <Route path="simpanan" element={<SavingsCatalogPage />} />
            <Route path="simpanan/:slug" element={<SavingsDetailPage />} />
            <Route path="kredit" element={<CreditCatalogPage />} />
            <Route path="kredit/:slug" element={<CreditDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}
