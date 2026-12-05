import { Link } from 'react-router-dom';
import { SAVINGS_PRODUCTS } from '../../data/savingsProducts';

export default function SavingsProductSubNav({ currentSlug, currentName }) {
  return (
    <div className="border-b border-sagi-border bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <nav aria-label="Breadcrumb" className="text-xs text-sagi-brown-600 flex items-center gap-1.5">
          <Link to="/" className="hover:text-sagi-brown-900 transition-colors">
            Home
          </Link>
          <span>&rsaquo;</span>
          <Link to="/simpanan" className="hover:text-sagi-brown-900 transition-colors">
            Produk Simpanan
          </Link>
          <span>&rsaquo;</span>
          <span className="font-bold text-sagi-brown-900">{currentName}</span>
        </nav>

        <div className="flex flex-wrap items-center gap-1.5">
          {SAVINGS_PRODUCTS.map((item) => {
            const active = item.slug === currentSlug;
            return (
              <Link
                key={item.slug}
                to={`/simpanan/${item.slug}`}
                className={[
                  'sagi-btn-press inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold',
                  active
                    ? 'bg-sagi-brown-900 text-white shadow-sm'
                    : 'bg-sagi-cream-soft text-sagi-brown-700 border border-sagi-border hover:border-sagi-brown-900/40 hover:text-sagi-brown-900',
                ].join(' ')}
              >
                {active && <span className="h-1.5 w-1.5 rounded-full bg-sagi-gold-400" />}
                {item.name}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
