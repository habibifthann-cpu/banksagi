import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';

export default function PagePlaceholder({
  badge = 'Fase 1 • Route Placeholder',
  title,
  description,
  routePath,
  phaseTarget,
  links = [],
  children,
}) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="rounded-3xl bg-white border border-sagi-border shadow-sagi-card p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full bg-sagi-gold-100 text-sagi-gold-600">
            <Layers className="h-3.5 w-3.5" />
            {badge}
          </span>
          {phaseTarget && (
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-sagi-sand text-sagi-brown-700 border border-sagi-border">
              Target Implementasi: {phaseTarget}
            </span>
          )}
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-sagi-brown-900 tracking-tight">
          {title}
        </h1>
        <p className="mt-3 text-sm sm:text-base text-sagi-brown-600 max-w-3xl leading-relaxed">
          {description}
        </p>

        <div className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sagi-cream-soft border border-sagi-border px-4 py-2 text-xs text-sagi-brown-700">
          <span className="font-semibold">Route Aktif:</span>
          <code className="font-mono text-sagi-brown-900 font-bold">{routePath}</code>
        </div>

        {children && <div className="mt-8">{children}</div>}

        {links.length > 0 && (
          <div className="mt-8 pt-6 border-t border-sagi-border">
            <p className="text-xs font-bold uppercase tracking-wider text-sagi-brown-600 mb-3">
              Uji Navigasi Terkait
            </p>
            <div className="flex flex-wrap gap-3">
              {links.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-sagi-sand hover:bg-sagi-brown-900 text-sagi-brown-900 hover:text-white border border-sagi-border transition-colors"
                >
                  {item.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
