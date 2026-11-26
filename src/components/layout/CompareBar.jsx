import { Link, useLocation } from 'react-router-dom';
import { Scale, X, ArrowRight } from 'lucide-react';
import { useCompare } from '../../context/CompareContext';
import { PRODUCT_MAP } from '../../data/products';

export default function CompareBar() {
  const { selectedSlugs, removeCompare, clearCompare } = useCompare();
  const location = useLocation();

  if (selectedSlugs.length === 0 || location.pathname === '/compare') {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Selected coolers for comparison"
      className="fixed inset-x-0 bottom-16 z-30 mx-auto max-w-4xl px-4 md:bottom-5"
    >
      <div className="flex flex-col gap-3 rounded-2xl border border-[#082B78]/20 bg-[#071526] p-3.5 text-white shadow-2xl sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#EAF7FF] uppercase">
            <Scale className="h-4 w-4" />
            Compare ({selectedSlugs.length}/4):
          </span>
          {selectedSlugs.map((slug) => {
            const p = PRODUCT_MAP[slug];
            if (!p) return null;
            return (
              <span
                key={slug}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-medium"
              >
                <span>{p.modelNumber}</span>
                <button
                  type="button"
                  onClick={() => removeCompare(slug)}
                  aria-label={`Remove ${p.name} from comparison`}
                  className="rounded-full p-0.5 hover:bg-white/20"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={clearCompare}
            className="rounded-lg px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
          >
            Clear
          </button>
          <Link
            to="/compare"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#EAF7FF] px-4 py-2 text-xs font-bold text-[#071526] transition hover:bg-white"
          >
            Compare Now <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
