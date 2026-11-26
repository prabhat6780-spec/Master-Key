import { ShieldAlert, Wind } from 'lucide-react';

/**
 * Renders verified Master Key product photography using <picture> (AVIF + WebP fallback)
 * with explicit dimensions and eager/lazy priority control.
 * For products without verified Master Key photography (such as Hardik 200),
 * displays a clean specification frame instead of third-party branding.
 */
export default function ProductVisual({
  product,
  variant = 'card',
  priority = false,
  className = '',
}) {
  if (!product.imageVerified || !product.images?.main) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center rounded-2xl border border-dashed border-[#082B78]/25 bg-gradient-to-b from-[#EAF7FF]/75 to-[#F5F7FA] p-6 text-center ${className}`}
        role="img"
        aria-label={product.images?.alt || `${product.name} visual pending confirmation`}
      >
        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#082B78]/10 text-[#082B78]">
          <Wind className="h-7 w-7" aria-hidden="true" />
        </div>
        <span className="text-xs font-semibold tracking-wider text-[#082B78] uppercase">
          {product.modelNumber}
        </span>
        <p className="mt-1 text-sm font-semibold text-[#071526]">
          {product.verifiedTankCapacity
            ? `${product.verifiedTankCapacity}L`
            : `${product.advertisedCapacity}L Class`}{' '}
          · {product.fanSize} Fan
        </p>
        <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-medium text-amber-800">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Official unit photo pending confirmation</span>
        </div>
      </div>
    );
  }

  const isCard = variant === 'card';
  const webpSrc = isCard ? product.images.card : product.images.main;
  const avifSrc = webpSrc.replace(/\.webp$/, '.avif');
  const width = isCard ? product.images.cardWidth : product.images.width;
  const height = isCard ? product.images.cardHeight : product.images.height;

  return (
    <picture className="flex h-full w-full items-center justify-center">
      <source srcSet={avifSrc} type="image/avif" />
      <img
        src={webpSrc}
        alt={product.images.alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
        className={`max-h-full w-auto object-contain drop-shadow-[0_18px_30px_rgba(7,21,38,0.14)] ${className}`}
      />
    </picture>
  );
}
