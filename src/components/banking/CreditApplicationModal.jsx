import { useMemo } from 'react';
import { X } from 'lucide-react';
import { getCreditProductBySlug } from '../../data/creditProducts';
import { calculateCreditSimulation } from '../../utils/financeCalculators';
import CreditApplicationForm from './CreditApplicationForm';

export default function CreditApplicationModal({
  isOpen,
  onClose,
  productSlug = 'sagi-personal',
  calculationResult = null,
}) {
  const product = getCreditProductBySlug(productSlug) || getCreditProductBySlug('sagi-personal');

  const resolvedCalculation = useMemo(() => {
    if (calculationResult) return calculationResult;
    return calculateCreditSimulation({
      principal: product.defaultPlafon,
      tenorMonths: product.defaultTenor,
      monthlyFlatRate: product.monthlyFlatRate,
      minPlafon: product.minPlafon,
      maxPlafon: product.maxPlafon,
      allowedTenors: product.tenors,
    });
  }, [calculationResult, product]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="credit-modal-title"
    >
      <div className="my-8 w-full max-w-xl rounded-3xl bg-white border border-sagi-border shadow-sagi-elevated overflow-hidden">
        <div className="bg-sagi-brown-950 text-white px-6 py-4 flex items-center justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-sagi-gold-500/20 border border-sagi-gold-400/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sagi-gold-400">
              Pengajuan Kredit Online
            </span>
            <h2 id="credit-modal-title" className="mt-1 text-lg font-extrabold">
              {product.name} ({product.code})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="p-1.5 rounded-lg text-sagi-brown-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[82vh] overflow-y-auto">
          <CreditApplicationForm
            product={product}
            calculationResult={resolvedCalculation}
          />
        </div>
      </div>
    </div>
  );
}
