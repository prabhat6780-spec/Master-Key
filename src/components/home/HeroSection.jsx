import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Download, Wind } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { getProductBySlug } from '../../services/productService';
import ProductVisual from '../common/ProductVisual';
import Container from '../layout/Container';
import { trackEvent } from '../../utils/analytics';
import { useQuoteModal } from '../layout/Layout';

/**
 * Five coolers matching the PDF Page 1 cover lineup in proportional scale:
 * smaller personal units flanking larger central desert & commercial coolers.
 */
const COVER_LINEUP = [
  { slug: 'yuvi-50', heightClass: 'h-[210px] xl:h-[260px]' },
  { slug: 'veeru-75', heightClass: 'h-[245px] xl:h-[300px]' },
  { slug: 'suryavanshi-150', heightClass: 'h-[310px] xl:h-[385px]' },
  { slug: 'yuvi-70', heightClass: 'h-[265px] xl:h-[325px]' },
  { slug: 'sunny-35', heightClass: 'h-[195px] xl:h-[240px]' },
];

export default function HeroSection() {
  const prefersReduced = useReducedMotion();
  const { openQuote } = useQuoteModal();

  const lineup = COVER_LINEUP.map((item) => ({
    ...item,
    product: getProductBySlug(item.slug),
  })).filter((item) => Boolean(item.product));

  const [selectedSlug, setSelectedSlug] = useState('suryavanshi-150');
  const activeIndex = Math.max(
    0,
    lineup.findIndex((i) => i.slug === selectedSlug)
  );
  const activeEntry = lineup[activeIndex] || lineup[0];
  const activeProduct = activeEntry?.product;

  if (!activeProduct) return null;

  const goPrev = () => {
    const prev = (activeIndex - 1 + lineup.length) % lineup.length;
    setSelectedSlug(lineup[prev].slug);
  };

  const goNext = () => {
    const next = (activeIndex + 1) % lineup.length;
    setSelectedSlug(lineup[next].slug);
  };

  return (
    <section
      aria-label="Master Key Air Cooler Catalogue Hero"
      className="relative overflow-hidden border-b border-[#E5E0D9] bg-[#F7F5F2]"
    >
      {/* Catalogue Cover Daylight Terrace & Marble Floor Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <picture>
          <source srcSet="/assets/backgrounds/cover-terrace-backdrop.avif" type="image/avif" />
          <img
            src="/assets/backgrounds/cover-terrace-backdrop.webp"
            alt=""
            width={1492}
            height={1054}
            loading="eager"
            fetchPriority="high"
            className="h-full w-full object-cover object-center opacity-90"
          />
        </picture>
        {/* Top daylight wash ensuring sharp typography legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/35 to-white/75" />
      </div>

      {/* Subtle foreground foliage accent matching PDF cover left edge (desktop only) */}
      <img
        src="/assets/backgrounds/foreground-plant-leaf.webp"
        alt=""
        aria-hidden="true"
        width={243}
        height={487}
        className="pointer-events-none absolute bottom-0 left-0 z-20 hidden h-56 w-auto opacity-85 lg:block"
      />

      <Container className="relative z-10 py-6 sm:py-8 lg:py-10">
        {/* Top Editorial Masthead matching PDF Page 1 */}
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12">
          {/* Left Callout */}
          <div className="hidden lg:col-span-3 lg:block">
            <p className="text-xs leading-relaxed font-semibold tracking-[0.26em] text-[#333840] uppercase">
              Cooler
              <br />
              Tomorrow
              <br />
              Brighter
              <br />
              Together
            </p>
            <div className="mt-3 h-0.5 w-10 bg-[#0077D9]" />
          </div>

          {/* Center Title Block — Single Semantic H1 */}
          <div className="text-center lg:col-span-6">
            <p className="text-[11px] font-bold tracking-[0.26em] text-[#082B78] uppercase">
              Master Key — The Coolest Wind
            </p>
            <h1 className="mt-2 font-condensed text-[clamp(2rem,4.6vw,4rem)] leading-[1.06] font-extrabold tracking-tight text-[#1E2126] uppercase">
              Cooler Tomorrow.{' '}
              <span className="block text-[#0077D9] sm:inline">Brighter Together.</span>
            </h1>
            <p className="mx-auto mt-2.5 max-w-xl text-[14px] leading-relaxed text-[#4A4F57] sm:text-base">
              Cooling a Better Tomorrow. Explore the official Master Key air cooler range associated
              with Maruti Sales & Service, Bharuch.
            </p>

            {/* Primary & Secondary CTAs (Desktop & Tablet placed cleanly; Mobile placed in requested order below) */}
            <div className="mt-5 hidden flex-wrap items-center justify-center gap-3 lg:flex">
              <Link
                to="/air-coolers"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#082B78] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#06205a]"
              >
                <span>Explore Air Coolers</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={BUSINESS_CONFIG.catalogue.pdfPath}
                download={BUSINESS_CONFIG.catalogue.fileName}
                onClick={() => trackEvent('catalogue_download', { source: 'hero_desktop' })}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#082B78]/30 bg-white/95 px-5 py-3 text-sm font-semibold text-[#1E2126] transition hover:border-[#082B78] hover:bg-[#EAF5FF]"
              >
                <Download className="h-4 w-4 text-[#082B78]" />
                <span>Download Catalogue</span>
              </a>
            </div>
          </div>

          {/* Right Callout */}
          <div className="hidden text-right lg:col-span-3 lg:flex lg:flex-col lg:items-end">
            <div className="border-r-2 border-[#0077D9] pr-3 text-xs leading-relaxed font-semibold tracking-[0.18em] text-[#333840] uppercase">
              Designed
              <br />
              For a
              <br />
              <span className="font-bold text-[#0077D9]">Cooler Life</span>
            </div>
          </div>
        </div>

        {/* MOBILE PRODUCT STAGE (Dedicated single-product stage, 250-320px image, wheels visible) */}
        <div className="mt-4 lg:hidden">
          <div className="relative flex h-[290px] w-full items-end justify-center pb-3 sm:h-[330px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProduct.slug}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="relative z-10 flex h-full w-full items-end justify-center"
              >
                <ProductVisual
                  product={activeProduct}
                  variant="full"
                  priority
                  className="max-h-[265px] sm:max-h-[305px]"
                />
              </motion.div>
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-1/2 h-4 w-40 -translate-x-1/2 rounded-full bg-black/20 blur-sm"
            />
          </div>

          {/* Mobile Model Selector */}
          <div className="mx-auto mt-2 flex max-w-sm items-center justify-between gap-2 rounded-xl border border-[#DDD7CE] bg-white/95 px-2 py-1.5 shadow-2xs">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous cooler model"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#1E2126] hover:bg-[#F7F5F2]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="min-w-0 text-center">
              <p className="font-condensed text-xl font-extrabold text-[#1E2126] uppercase">
                {activeProduct.modelNumber}
              </p>
              <p className="text-[11px] font-semibold text-[#0077D9]">
                0{activeIndex + 1} / 0{lineup.length} ·{' '}
                {activeProduct.fanSize || `${activeProduct.fanSizeInches}"`} Fan
              </p>
            </div>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next cooler model"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#1E2126] hover:bg-[#F7F5F2]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile CTAs (Order: Explore Air Coolers -> Download Catalogue) */}
          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
            <Link
              to="/air-coolers"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#082B78] px-6 py-3 text-sm font-bold text-white shadow-xs sm:w-auto"
            >
              <span>Explore Air Coolers</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={BUSINESS_CONFIG.catalogue.pdfPath}
              download={BUSINESS_CONFIG.catalogue.fileName}
              onClick={() => trackEvent('catalogue_download', { source: 'hero_mobile' })}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[#082B78]/30 bg-white px-5 py-3 text-sm font-semibold text-[#1E2126] sm:w-auto"
            >
              <Download className="h-4 w-4 text-[#082B78]" />
              <span>Download Catalogue</span>
            </a>
          </div>
        </div>

        {/* DESKTOP INTERACTIVE 5-COOLER COVER LINEUP */}
        <div className="mt-6 hidden lg:block">
          <div
            role="listbox"
            aria-label="Select a cooler from the Master Key cover lineup"
            className="relative flex items-end justify-center gap-4 pt-2 pb-4 xl:gap-8"
          >
            {lineup.map(({ slug, product, heightClass }) => {
              const isSelected = slug === activeProduct.slug;
              return (
                <button
                  key={slug}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => setSelectedSlug(slug)}
                  className={`group relative flex flex-col items-center transition-all duration-300 focus-visible:outline-[#082B78] ${
                    isSelected ? 'z-20 scale-[1.06]' : 'z-10 opacity-85 hover:opacity-100'
                  }`}
                >
                  <div className={`flex items-end justify-center ${heightClass}`}>
                    <ProductVisual
                      product={product}
                      variant="full"
                      priority={slug === 'suryavanshi-150' || slug === 'yuvi-70'}
                      className="h-full max-h-full w-auto transition-transform duration-300 group-hover:-translate-y-1"
                    />
                  </div>
                  {/* Ground Contact Shadow */}
                  <div
                    aria-hidden="true"
                    className={`mt-1 h-3 w-28 rounded-full blur-sm transition-all ${
                      isSelected ? 'bg-[#082B78]/35 w-36' : 'bg-black/20'
                    }`}
                  />
                  <span
                    className={`mt-2 inline-block border-b-2 pb-0.5 font-condensed text-sm font-bold tracking-wider uppercase transition ${
                      isSelected
                        ? 'border-[#082B78] text-[#082B78]'
                        : 'border-transparent text-[#4A4F57] group-hover:text-[#1E2126]'
                    }`}
                  >
                    {product.modelNumber}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Integrated Selected Cooler Bar (Desktop + Mobile Info) */}
        <div className="mt-4 border-t border-[#DDD7CE] bg-white/92 px-5 py-4 shadow-xs backdrop-blur-xs sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <p className="text-[11px] font-bold tracking-wider text-[#0077D9] uppercase">
                Selected Model · {activeProduct.category}
              </p>
              <h2 className="font-condensed text-2xl font-extrabold text-[#1E2126] uppercase sm:text-3xl">
                {activeProduct.name}
              </h2>
              <p className="mt-0.5 max-w-2xl text-xs text-[#4A4F57] sm:text-sm">
                {activeProduct.shortDescription}
              </p>
            </div>

            {/* Verified Specs Only + Actions */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <dl className="flex flex-wrap items-center gap-4 border-[#DDD7CE] text-xs sm:border-r sm:pr-6">
                {activeProduct.verifiedTankCapacity !== null && (
                  <div>
                    <dt className="text-[10px] font-semibold text-slate-500 uppercase">
                      Tank Capacity
                    </dt>
                    <dd className="font-condensed text-lg font-bold text-[#1E2126]">
                      {activeProduct.verifiedTankCapacity} L
                    </dd>
                  </div>
                )}
                {activeProduct.fanSize && (
                  <div>
                    <dt className="text-[10px] font-semibold text-slate-500 uppercase">Fan Size</dt>
                    <dd className="font-condensed text-lg font-bold text-[#1E2126]">
                      {activeProduct.fanSize}
                    </dd>
                  </div>
                )}
                <div>
                  <dt className="text-[10px] font-semibold text-slate-500 uppercase">Speed</dt>
                  <dd className="font-condensed text-lg font-bold text-[#1E2126]">
                    {activeProduct.rpm} RPM
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-semibold text-slate-500 uppercase">Media</dt>
                  <dd className="font-condensed text-lg font-bold text-[#1E2126]">
                    {activeProduct.coolingMedia}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  to={`/air-coolers/${activeProduct.slug}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#082B78] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#06205a]"
                >
                  <span>View Model Details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    openQuote({
                      productSlug: activeProduct.slug,
                      source: `Catalogue Cover Hero: ${activeProduct.name}`,
                    })
                  }
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#082B78]/30 bg-white px-4 py-2 text-xs font-bold text-[#082B78] transition hover:bg-[#EAF5FF]"
                >
                  <Wind className="h-3.5 w-3.5" />
                  <span>Enquire</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
