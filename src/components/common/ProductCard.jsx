import { Link } from 'react-router-dom';
import { BatteryCharging, Wind, Droplets, ArrowRight, Check } from 'lucide-react';
import ProductVisual from './ProductVisual';
import { useCompare } from '../../context/CompareContext';
import { useQuoteModal } from '../layout/Layout';

export default function ProductCard({ product }) {
  const { isSelected, toggleCompare, maxReached } = useCompare();
  const { openQuote } = useQuoteModal();
  const checked = isSelected(product.slug);

  const capacityDisplay =
    product.verifiedTankCapacity !== null
      ? `${product.verifiedTankCapacity} L Verified`
      : `${product.advertisedCapacity} L Class`;

  const fanDisplay = product.fanSize ? `${product.fanSize} Fan` : `${product.fanSizeInches}" Sheet`;

  return (
    <article className="group flex h-full min-w-0 flex-col justify-between border border-[#E5E0D9] bg-white p-4 transition duration-300 hover:border-[#082B78]/45 hover:shadow-[0_14px_34px_rgba(8,43,120,0.08)] sm:p-5">
      <div className="min-w-0">
        {/* Top Row: Capacity & Compare */}
        <div className="flex items-start justify-between gap-2">
          <span className="inline-flex items-center bg-[#EAF5FF] px-3 py-1 text-[11px] font-bold tracking-wide text-[#082B78] uppercase">
            {capacityDisplay}
          </span>
          <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 border border-[#DDD7CE] bg-[#FAF9F7] px-2.5 py-1 text-xs font-medium text-[#1E2126] transition hover:border-[#082B78]">
            <input
              type="checkbox"
              checked={checked}
              disabled={!checked && maxReached}
              onChange={() => toggleCompare(product.slug)}
              className="h-4 w-4 rounded border-slate-300 text-[#082B78] focus:ring-[#082B78]"
            />
            <span>{checked ? 'Added' : 'Compare'}</span>
          </label>
        </div>

        {/* Neutral Catalogue Lifestyle Stage */}
        <Link
          to={`/air-coolers/${product.slug}`}
          className="relative mt-4 flex h-56 w-full items-end justify-center overflow-hidden border border-[#EAE5DE] bg-gradient-to-b from-[#F7F5F2] to-[#EAE5DE]/80 p-4 sm:h-64 md:h-68"
        >
          <ProductVisual
            product={product}
            variant="card"
            className="transition duration-500 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {/* Bold Condensed Uppercase Model Name matching PDF */}
        <div className="mt-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-condensed text-2xl font-extrabold tracking-tight text-[#1E2126] uppercase transition group-hover:text-[#082B78]">
              <Link to={`/air-coolers/${product.slug}`}>{product.modelNumber}</Link>
            </h3>
            {product.specificationStatus === 'pending-verification' && (
              <span
                title="See specification notes for catalogue sheet vs table differences"
                className="shrink-0 border border-amber-300 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-900 uppercase"
              >
                Spec Check
              </span>
            )}
          </div>
          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#4A4F57]">
            {product.shortDescription}
          </p>
        </div>

        {/* Clean Specification Row */}
        <dl className="mt-4 grid grid-cols-3 gap-2 border-y border-[#EAE5DE] bg-[#FAF9F7] py-2.5 text-center">
          <div>
            <dt className="text-[10px] font-semibold text-slate-500 uppercase">Fan</dt>
            <dd className="mt-0.5 flex items-center justify-center gap-1 text-xs font-bold text-[#1E2126]">
              <Wind className="h-3 w-3 text-[#0077D9]" />
              {fanDisplay}
            </dd>
          </div>
          <div className="border-x border-[#EAE5DE] px-1">
            <dt className="text-[10px] font-semibold text-slate-500 uppercase">Pads</dt>
            <dd className="mt-0.5 flex items-center justify-center gap-1 text-xs font-bold text-[#1E2126]">
              <Droplets className="h-3 w-3 text-[#0077D9]" />
              {product.honeycombSides === '4 Side'
                ? '4-Side'
                : product.honeycombSides === '3 Side'
                  ? '3-Side'
                  : 'HC 7090'}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] font-semibold text-slate-500 uppercase">Inverter</dt>
            <dd className="mt-0.5 flex items-center justify-center gap-1 text-xs font-bold text-[#1E2126]">
              <BatteryCharging className="h-3 w-3 text-[#0077D9]" />
              {product.inverterCompatible ? 'Yes' : 'Mains'}
            </dd>
          </div>
        </dl>

        {/* Key Features */}
        <ul className="mt-3.5 space-y-1.5">
          {product.features.slice(0, 2).map((feat) => (
            <li key={feat} className="flex items-start gap-2 text-xs text-[#4A4F57]">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0077D9]" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Actions */}
      <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[#EAE5DE] pt-4">
        <Link
          to={`/air-coolers/${product.slug}`}
          className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg border border-[#DDD7CE] px-3 py-2 text-xs font-bold text-[#1E2126] transition hover:border-[#082B78] hover:text-[#082B78]"
        >
          View Details
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <button
          type="button"
          onClick={() =>
            openQuote({ productSlug: product.slug, source: `Product Card: ${product.name}` })
          }
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#082B78] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#06205a]"
        >
          Enquire
        </button>
      </div>
    </article>
  );
}
