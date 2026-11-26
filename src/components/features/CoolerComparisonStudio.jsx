import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  X,
  ArrowRight,
  AlertCircle,
  MessageSquare,
  Fan,
  Gauge,
  Zap,
  Droplets,
  Weight,
  Ruler,
  Wind,
  Snowflake,
  SlidersHorizontal,
} from 'lucide-react';
import { getProductBySlug, getProducts } from '../../services/productService';
import { useCompare } from '../../context/CompareContext';
import ProductVisual from '../common/ProductVisual';
import { useQuoteModal } from '../layout/Layout';

const DEFAULT_SLUGS = ['yuvi-70', 'veeru-75', 'virat-130', 'sachin-160'];

/**
 * Recreates the PDF Pages 15-16 Specifications & Features comparison table
 * with deep blue headers, alternating ice-blue rows, circular feature icons,
 * product thumbnails, and interactive selection of 2 to 4 products.
 */
export default function CoolerComparisonStudio({ allowFallbackDefaults = true }) {
  const products = getProducts();
  const { selectedSlugs, toggleCompare, removeCompare, clearCompare } = useCompare();
  const { openQuote } = useQuoteModal();
  const [highlightDiffs, setHighlightDiffs] = useState(false);

  const activeSlugs = useMemo(() => {
    if (selectedSlugs.length > 0) return selectedSlugs;
    return allowFallbackDefaults ? DEFAULT_SLUGS : [];
  }, [selectedSlugs, allowFallbackDefaults]);

  const activeProducts = activeSlugs.map((slug) => getProductBySlug(slug)).filter(Boolean);

  const handleReplaceOrAdd = (slotIndex, newSlug) => {
    if (!newSlug || activeSlugs.includes(newSlug)) return;
    if (selectedSlugs.length === 0 && allowFallbackDefaults) {
      const next = [...DEFAULT_SLUGS];
      next[slotIndex] = newSlug;
      next.forEach((s) => {
        if (!selectedSlugs.includes(s)) toggleCompare(s);
      });
      return;
    }
    const existing = selectedSlugs[slotIndex];
    if (existing) removeCompare(existing);
    toggleCompare(newSlug);
  };

  const rows = [
    {
      icon: Fan,
      label: 'Fan/Blower size (Inch)',
      getValue: (p) => p.fanSize || `Pending verification (${p.fanSizeInches}" sheet)`,
    },
    { icon: Gauge, label: 'RPM', getValue: (p) => `${p.rpm}` },
    {
      icon: Zap,
      label: 'Motor type',
      getValue: (p) => `${p.motorType} ${p.voltage}`,
    },
    {
      icon: Droplets,
      label: 'Water tank capacity (Ltr)',
      getValue: (p) =>
        p.verifiedTankCapacity !== null
          ? `${p.verifiedTankCapacity} Ltr (Verified)`
          : `Pending verification (${p.advertisedCapacity}L sheet)`,
    },
    {
      icon: Weight,
      label: 'Weight (Kg)',
      getValue: (p) => p.weight || 'Pending verification',
    },
    {
      icon: Ruler,
      label: 'LxBxH in mm',
      getValue: (p) => p.dimensions || 'Pending verification',
    },
    {
      icon: Snowflake,
      label: 'Cooling Media',
      getValue: (p) => `${p.coolingMedia} (${p.honeycombSides})`,
    },
    {
      icon: Wind,
      label: 'Swing Function',
      getValue: (p) => (p.swingFunction ? 'YES' : 'NO'),
    },
    {
      icon: Droplets,
      label: 'Water inlet / Ice chamber',
      getValue: (p) => (p.iceChamber ? 'YES' : 'NO'),
    },
    {
      icon: SlidersHorizontal,
      label: 'Collapsible Louvers',
      getValue: (p) => (p.collapsibleLouvers ? 'YES' : 'NO'),
    },
    {
      icon: Zap,
      label: 'Works on Inverter',
      getValue: (p) => (p.inverterCompatible ? 'YES' : 'Not listed'),
    },
  ];

  return (
    <div className="min-w-0 border border-[#D4E2F0] bg-white p-4 shadow-xs sm:p-8">
      {/* Header matching PDF Pages 15-16 */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#D4E2F0] pb-5 lg:flex-row lg:items-center">
        <div>
          <p className="text-xs font-bold tracking-widest text-[#0077D9] uppercase">
            Master Key Technical Comparison
          </p>
          <h2 className="mt-1 font-condensed text-3xl font-extrabold tracking-tight text-[#0C356A] uppercase sm:text-4xl">
            Specifications & Features
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-[#D4E2F0] bg-[#F4F9FE] px-3.5 py-2 text-xs font-semibold text-[#1E2126]">
            <input
              type="checkbox"
              checked={highlightDiffs}
              onChange={(e) => setHighlightDiffs(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-[#082B78] focus:ring-[#082B78]"
            />
            <span>Highlight Differences</span>
          </label>

          <button
            type="button"
            onClick={() =>
              openQuote({
                selectedModels: activeSlugs,
                source: 'Comparison Table',
              })
            }
            className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#082B78] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#06205a]"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            Enquire Selected ({activeProducts.length})
          </button>

          {selectedSlugs.length > 0 && (
            <button
              type="button"
              onClick={clearCompare}
              className="min-h-[42px] rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-600 hover:border-[#C8102E] hover:text-[#C8102E]"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Add-model quick selector when < 4 selected */}
      {activeProducts.length < 4 && (
        <div className="mt-4 flex flex-wrap items-center gap-2 border border-[#D4E2F0] bg-[#E6F2FC] p-3 text-xs text-[#0C356A]">
          <Plus className="h-4 w-4 shrink-0" />
          <span className="font-bold">Select 2 to 4 coolers to compare:</span>
          <select
            aria-label="Add cooler model to comparison"
            defaultValue=""
            onChange={(e) => {
              if (e.target.value) {
                toggleCompare(e.target.value);
                e.target.value = '';
              }
            }}
            className="min-h-[40px] rounded border border-[#0C356A]/25 bg-white px-3 py-1.5 text-base font-medium text-[#1E2126] sm:text-xs"
          >
            <option value="" disabled>
              Add a Master Key model...
            </option>
            {products
              .filter((p) => !activeSlugs.includes(p.slug))
              .map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.modelNumber} ({p.advertisedCapacity}L Class)
                </option>
              ))}
          </select>
        </div>
      )}

      {/* PDF-Styled Specification Table with Sticky Left Column */}
      <div className="mt-6 overflow-x-auto border border-[#D4E2F0]">
        <table className="w-full min-w-[740px] border-collapse text-left text-sm">
          <thead>
            {/* Product Thumbnails Row above Blue Header */}
            <tr className="bg-white">
              <th
                scope="col"
                className="sticky left-0 z-10 w-56 border-r border-[#D4E2F0] bg-[#0C356A] p-4 align-middle text-left text-white"
              >
                <p className="font-condensed text-xl leading-tight font-extrabold tracking-wide uppercase">
                  Specifications
                  <br />
                  &amp; Features
                </p>
                <div className="mt-2 h-0.5 w-10 bg-[#38BDF8]" />
              </th>

              {activeProducts.map((product, idx) => (
                <th
                  key={product.slug}
                  scope="col"
                  className="min-w-[170px] border-r border-[#D4E2F0] bg-white p-3 align-bottom last:border-r-0"
                >
                  <div className="relative flex flex-col items-center">
                    {selectedSlugs.includes(product.slug) && activeProducts.length > 2 && (
                      <button
                        type="button"
                        onClick={() => removeCompare(product.slug)}
                        aria-label={`Remove ${product.name}`}
                        className="absolute top-0 right-0 rounded-full bg-slate-100 p-1 text-slate-500 hover:text-[#C8102E]"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}

                    <div className="flex h-36 items-center justify-center p-2">
                      <ProductVisual product={product} variant="card" />
                    </div>

                    <select
                      aria-label={`Change cooler in column ${idx + 1}`}
                      value={product.slug}
                      onChange={(e) => handleReplaceOrAdd(idx, e.target.value)}
                      className="mt-2 w-full rounded border border-[#D4E2F0] bg-[#F4F9FE] px-2 py-1 text-xs font-bold text-[#0C356A]"
                    >
                      {products.map((opt) => (
                        <option
                          key={opt.slug}
                          value={opt.slug}
                          disabled={activeSlugs.includes(opt.slug) && opt.slug !== product.slug}
                        >
                          {opt.modelNumber}
                        </option>
                      ))}
                    </select>
                  </div>
                </th>
              ))}
            </tr>

            {/* Deep Navy Model Name Header Bar matching PDF Pages 15-16 */}
            <tr className="bg-[#0C356A] text-white">
              <th
                scope="col"
                className="sticky left-0 z-10 border-r border-white/15 bg-[#0C356A] px-4 py-3 text-xs font-bold tracking-wider uppercase"
              >
                Model Name
              </th>
              {activeProducts.map((product) => (
                <th
                  key={`hdr-${product.slug}`}
                  scope="col"
                  className="border-r border-white/15 px-3 py-3 text-center font-condensed text-lg font-extrabold tracking-wide uppercase last:border-r-0"
                >
                  <Link to={`/air-coolers/${product.slug}`} className="hover:underline">
                    {product.modelNumber}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, rowIdx) => {
              const Icon = row.icon;
              const values = activeProducts.map((p) => row.getValue(p));
              const isDifferent = new Set(values).size > 1;
              const rowBg =
                highlightDiffs && isDifferent
                  ? 'bg-[#FFF7E6]'
                  : rowIdx % 2 === 0
                    ? 'bg-[#E6F2FC]'
                    : 'bg-[#F4F9FE]';
              const stickyBg =
                highlightDiffs && isDifferent
                  ? 'bg-[#FFF7E6]'
                  : rowIdx % 2 === 0
                    ? 'bg-[#DCEBF9]'
                    : 'bg-[#EEF6FD]';

              return (
                <tr key={row.label} className={`border-t border-[#D4E2F0] ${rowBg}`}>
                  <th
                    scope="row"
                    className={`sticky left-0 z-10 border-r border-[#D4E2F0] px-4 py-3 text-xs font-semibold text-[#1E2126] ${stickyBg}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0C356A] text-white">
                        <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{row.label}</span>
                    </div>
                  </th>
                  {values.map((val, i) => (
                    <td
                      key={`${row.label}-${activeProducts[i].slug}`}
                      className={`border-r border-[#D4E2F0] px-3 py-3 text-center text-xs font-semibold last:border-r-0 ${
                        val.startsWith('Pending') ? 'text-amber-900' : 'text-[#1E2126]'
                      }`}
                    >
                      {val}
                    </td>
                  ))}
                </tr>
              );
            })}

            {/* Action Row */}
            <tr className="border-t border-[#D4E2F0] bg-white">
              <th
                scope="row"
                className="sticky left-0 z-10 border-r border-[#D4E2F0] bg-white px-4 py-3 text-xs font-bold text-[#0C356A]"
              >
                Explore Model
              </th>
              {activeProducts.map((product) => (
                <td
                  key={`act-${product.slug}`}
                  className="border-r border-[#D4E2F0] px-3 py-3 text-center last:border-r-0"
                >
                  <Link
                    to={`/air-coolers/${product.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#082B78] hover:underline"
                  >
                    View Specs <ArrowRight className="h-3 w-3" />
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <p className="mt-4 flex items-start gap-2 text-xs text-[#4A4F57]">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#082B78]" />
        <span>
          Fields marked &ldquo;Pending verification&rdquo; reflect discrepancies between individual
          PDF product sheets (Pages 2–14) and summary specification tables (Pages 15–16).
        </span>
      </p>
    </div>
  );
}
