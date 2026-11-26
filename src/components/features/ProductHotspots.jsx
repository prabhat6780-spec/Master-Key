import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Crosshair, ArrowRight } from 'lucide-react';
import { getHotspotsForProduct, getProductBySlug } from '../../services/productService';
import ProductVisual from '../common/ProductVisual';

const EXPLORABLE_SLUGS = ['veeru-75', 'yuvi-70', 'kapil-150', 'sachin-160', 'bumrah-200'];

export default function ProductHotspots({ fixedSlug = null }) {
  const [selectedSlug, setSelectedSlug] = useState(fixedSlug || 'veeru-75');
  const activeSlug = fixedSlug || selectedSlug;
  const product = getProductBySlug(activeSlug);
  const hotspots = getHotspotsForProduct(activeSlug);
  const [activeHotspotId, setActiveHotspotId] = useState(hotspots[0]?.id || '');

  useEffect(() => {
    const list = getHotspotsForProduct(activeSlug);
    setActiveHotspotId(list[0]?.id || '');
  }, [activeSlug]);

  if (!product) return null;

  const activeHotspot = hotspots.find((h) => h.id === activeHotspotId) || hotspots[0];

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:p-10">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 lg:flex-row lg:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7FF] px-3 py-1 text-xs font-semibold text-[#082B78]">
            <Crosshair className="h-3.5 w-3.5" />
            Interactive Component Explorer
          </span>
          <h2 className="mt-2.5 text-2xl font-bold text-[#071526] sm:text-3xl">
            Inspect Every Cooling Detail
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">
            Select any numbered hotspot on the {product.name} to inspect controls, airflow grilles,
            honeycomb cooling pads, water indicators, and castor mobility.
          </p>
        </div>

        {!fixedSlug && (
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select model to inspect">
            {EXPLORABLE_SLUGS.map((slug) => {
              const p = getProductBySlug(slug);
              if (!p) return null;
              const isCurrent = slug === activeSlug;
              return (
                <button
                  key={slug}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  onClick={() => setSelectedSlug(slug)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    isCurrent
                      ? 'bg-[#082B78] text-white shadow-xs'
                      : 'border border-slate-200 bg-[#F5F7FA] text-[#071526] hover:border-[#082B78]'
                  }`}
                >
                  {p.modelNumber}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
        {/* Image with Positioned Interactive Hotspots */}
        <div className="relative flex min-w-0 justify-center rounded-3xl bg-gradient-to-b from-[#EAF7FF]/60 to-[#F5F7FA] p-4 sm:p-10 lg:col-span-6">
          <div className="relative inline-flex h-[300px] items-center justify-center sm:h-[380px] md:h-[440px]">
            <ProductVisual product={product} variant="full" />

            {product.imageVerified &&
              hotspots.map((spot, idx) => {
                const active = spot.id === activeHotspot?.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspotId(spot.id)}
                    aria-label={`${spot.label}: ${spot.part}`}
                    aria-pressed={active}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    className={`absolute z-20 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-xs font-bold shadow-lg transition focus-visible:ring-4 focus-visible:ring-[#082B78]/40 ${
                      active
                        ? 'scale-115 bg-[#C8102E] text-white ring-4 ring-white'
                        : 'bg-[#082B78] text-white ring-2 ring-white hover:scale-110'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
          </div>
        </div>

        {/* Hotspot Selector List & Explanation */}
        <div className="min-w-0 space-y-4 lg:col-span-6">
          <AnimatePresence mode="wait">
            {activeHotspot && (
              <motion.div
                key={`${activeSlug}-${activeHotspot.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl border border-[#082B78]/20 bg-[#EAF7FF]/70 p-6"
              >
                <p className="text-xs font-bold tracking-wider text-[#082B78] uppercase">
                  {activeHotspot.part}
                </p>
                <h3 className="mt-1 text-xl font-bold text-[#071526]">{activeHotspot.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {activeHotspot.description}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {hotspots.map((spot, idx) => {
              const active = spot.id === activeHotspot?.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setActiveHotspotId(spot.id)}
                  className={`flex items-center gap-3 rounded-xl border p-3.5 text-left transition ${
                    active
                      ? 'border-[#082B78] bg-white shadow-xs'
                      : 'border-slate-200 bg-[#F5F7FA]/70 hover:bg-white'
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                      active ? 'bg-[#C8102E] text-white' : 'bg-[#082B78] text-white'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div>
                    <span className="block text-xs font-bold text-[#071526]">{spot.label}</span>
                    <span className="block text-[11px] text-slate-500">{spot.part}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {!fixedSlug && (
            <div className="pt-2">
              <Link
                to={`/air-coolers/${product.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#082B78] hover:underline"
              >
                Explore full {product.name} specifications <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
