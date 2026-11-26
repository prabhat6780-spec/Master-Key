import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BatteryCharging,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Fan,
  Move,
  Snowflake,
  Wind,
} from 'lucide-react';
import { getProducts } from '../../services/productService';
import ProductVisual from '../common/ProductVisual';
import AirflowAnimation from '../home/AirflowAnimation';

/**
 * Unique Interactive Feature: Digital Product Catalogue
 * Recreates the individual interior pages (Pages 2-14) of the Master Key PDF
 * in responsive, keyboard- and swipe-navigable HTML/CSS/React.
 */
export default function InteractiveDigitalCatalogue() {
  const prefersReduced = useReducedMotion();
  const products = getProducts();
  const [index, setIndex] = useState(2); // Starts on Yuvi 70, browseable 1..13 in exact PDF order
  const touchStartX = useRef(null);

  const product = products[index] || products[0];

  const goPrev = () => setIndex((i) => (i - 1 + products.length) % products.length);
  const goNext = () => setIndex((i) => (i + 1) % products.length);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const startX = touchStartX.current;
    const endX = e.changedTouches?.[0]?.clientX ?? null;
    touchStartX.current = null;
    if (endX !== null && Math.abs(endX - startX) > 40) {
      if (endX < startX) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const featureItems = [
    product.verifiedTankCapacity !== null
      ? {
          icon: Droplets,
          top: `${product.verifiedTankCapacity} LITER`,
          bottom: 'TANK CAPACITY',
        }
      : {
          icon: Droplets,
          top: `${product.advertisedCapacity} LITER CLASS`,
          bottom: 'CATALOGUE SHEET',
        },
    {
      icon: Move,
      top: 'HEAVY',
      bottom: 'CASTOR WHEEL',
    },
    {
      icon: Fan,
      top: product.fanSize ? `${product.fanSize} INCH` : `${product.fanSizeInches} INCH`,
      bottom: `FAN BLADE · ${product.rpm} RPM`,
    },
    {
      icon: BatteryCharging,
      top: product.inverterCompatible ? 'WORKS ON' : 'AC MAINS',
      bottom: product.inverterCompatible ? 'INVERTER' : product.voltage,
    },
    {
      icon: Snowflake,
      top: product.honeycombSides.toUpperCase(),
      bottom: 'HONEYCOMB 7090',
    },
    {
      icon: Wind,
      top: 'DYNAMIC',
      bottom: 'AIR COOLER',
    },
  ];

  // Split model number (e.g. "YUVI 70" -> "YUVI" + "70") to match PDF heading colour contrast
  const parts = product.modelNumber.split(' ');
  const modelPrefix = parts.length > 1 ? parts.slice(0, -1).join(' ') : product.modelNumber;
  const modelSuffix = parts.length > 1 ? parts[parts.length - 1] : '';

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') goPrev();
        if (e.key === 'ArrowRight') goNext();
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      tabIndex={0}
      aria-label="Interactive Master Key Digital Catalogue"
      className="relative overflow-hidden border border-[#DDD7CE] bg-[#EAE5DE] shadow-sm focus:outline-[#082B78]"
    >
      {/* Warm Beige & Sunlit Stone Interior Backdrop from PDF Pages 2-14 */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <picture>
          <source srcSet="/assets/backgrounds/interior-room-backdrop.avif" type="image/avif" />
          <img
            src="/assets/backgrounds/interior-room-backdrop.webp"
            alt=""
            width={1492}
            height={1054}
            loading="lazy"
            className="h-full w-full object-cover object-left opacity-90"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/75 to-white/95" />
      </div>

      {/* Top Catalogue Navigation Strip */}
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#DDD7CE] bg-white/85 px-4 py-3 backdrop-blur-xs sm:px-8">
        <div className="flex items-center gap-3">
          <span className="rounded bg-[#082B78] px-2.5 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
            Page {String(index + 2).padStart(2, '0')} / {products.length + 1}
          </span>
          <span className="text-xs font-semibold tracking-wider text-[#4A4F57] uppercase">
            Interactive Digital Catalogue
          </span>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="digital-catalogue-select" className="sr-only">
            Jump to air cooler model
          </label>
          <select
            id="digital-catalogue-select"
            value={index}
            onChange={(e) => setIndex(Number(e.target.value))}
            className="min-h-[40px] rounded-lg border border-[#DDD7CE] bg-white px-3 py-1.5 text-base font-semibold text-[#1E2126] sm:text-xs"
          >
            {products.map((p, i) => (
              <option key={p.slug} value={i}>
                {String(i + 1).padStart(2, '0')}. {p.modelNumber}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous catalogue model"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DDD7CE] bg-white text-[#1E2126] hover:border-[#082B78]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next catalogue model"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DDD7CE] bg-white text-[#1E2126] hover:border-[#082B78]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Catalogue Spread */}
      <div className="relative z-10 grid items-center gap-8 px-5 py-8 sm:px-10 sm:py-10 lg:grid-cols-12 lg:py-12">
        {/* Left: Large Original Product Image on Interior Floor */}
        <div className="relative flex flex-col items-center justify-center lg:col-span-5">
          <div className="relative flex h-[300px] w-full items-end justify-center sm:h-[380px] lg:h-[430px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={product.slug}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: 12 }}
                transition={{ duration: 0.28 }}
                className="flex h-full items-end justify-center"
              >
                <ProductVisual
                  product={product}
                  variant="full"
                  className="max-h-[285px] sm:max-h-[365px] lg:max-h-[415px]"
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <p className="mt-3 text-[11px] font-semibold tracking-widest text-[#555555] uppercase">
            Cooler Today · Brighter Tomorrow
          </p>
        </div>

        {/* Right: PDF-Styled Model Header & 2-Column Circular Feature Grid */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#DDD7CE] pb-5">
            <div>
              <h3 className="font-condensed text-4xl leading-none font-extrabold tracking-tight text-[#1E2126] uppercase sm:text-5xl">
                {modelPrefix} {modelSuffix && <span className="text-[#6E6259]">{modelSuffix}</span>}
              </h3>
              <p className="mt-2 text-sm text-[#4A4F57]">{product.shortDescription}</p>
            </div>

            <div className="border-l-2 border-[#082B78] pl-3 text-[11px] leading-snug font-semibold tracking-widest text-[#4A4F57] uppercase">
              Designed
              <br />
              For a
              <br />
              Cooler Life
            </div>
          </div>

          {/* 2-Column Feature Matrix with Neutral Circular Discs */}
          <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {featureItems.map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.bottom} className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E9E4DE] text-[#1E2126] ring-1 ring-[#D9D2C9]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-condensed text-lg leading-none font-extrabold text-[#1E2126] uppercase">
                      {feat.top}
                    </p>
                    <p className="mt-1 text-[11px] font-semibold tracking-wider text-[#555555] uppercase">
                      {feat.bottom}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Airflow Ribbon, Ice Accent & Action */}
          <div className="relative mt-8 flex flex-col justify-between gap-5 border-t border-[#DDD7CE] pt-6 sm:flex-row sm:items-center">
            <AirflowAnimation showIce={product.iceChamber} className="w-40 sm:w-52" />

            <div className="flex flex-wrap gap-3">
              <Link
                to={`/air-coolers/${product.slug}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#082B78] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#06205a]"
              >
                <span>Open {product.modelNumber} Page</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
