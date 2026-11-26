import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Building2,
  Home,
  Store,
  Briefcase,
  Handshake,
  MapPin,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import SeoHead from '../components/seo/SeoHead';
import Container from '../components/layout/Container';
import HeroSection from '../components/home/HeroSection';
import BrandHighlightsBar from '../components/home/BrandHighlightsBar';
import InteractiveDigitalCatalogue from '../components/features/InteractiveDigitalCatalogue';
import CapacityDiscoverySection from '../components/home/CapacityDiscoverySection';
import BentoFeaturesSection from '../components/home/BentoFeaturesSection';
import ProductCard from '../components/common/ProductCard';
import ProductHotspots from '../components/features/ProductHotspots';
import ScienceOfCool from '../components/features/ScienceOfCool';
import CoolerComparisonStudio from '../components/features/CoolerComparisonStudio';
import FaqAccordion from '../components/common/FaqAccordion';
import { Reveal } from '../components/common/Reveal';
import { BUSINESS_CONFIG } from '../config/business';
import { LIFESTYLE_SPACES } from '../data/sections';
import { CAPACITY_GROUPS } from '../data/navigation';
import { GENERAL_FAQS } from '../data/faqs';
import { getProducts } from '../services/productService';
import {
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  buildWebsiteSchema,
} from '../utils/seoSchemas';
import { useQuoteModal } from '../components/layout/Layout';
import { trackEvent } from '../utils/analytics';

const LIFESTYLE_ICONS = {
  bedrooms: Home,
  'living-rooms': Home,
  'offices-shops': Briefcase,
  commercial: Store,
};

export default function HomePage() {
  const prefersReduced = useReducedMotion();
  const { openQuote } = useQuoteModal();
  const allProducts = getProducts();

  const [capacityFilter, setCapacityFilter] = useState('all');
  const [fanFilter, setFanFilter] = useState('all');
  const [featureFilter, setFeatureFilter] = useState('all');

  const visibleProducts = useMemo(() => {
    return allProducts.filter((p) => {
      if (capacityFilter !== 'all' && p.capacityGroup !== capacityFilter) return false;
      if (fanFilter === '12' && p.fanSizeInches !== 12) return false;
      if (fanFilter === '16' && p.fanSizeInches !== 16) return false;
      if (fanFilter === '18-plus' && p.fanSizeInches < 18) return false;
      if (featureFilter === 'inverter' && !p.inverterCompatible) return false;
      if (featureFilter === '4-side' && p.honeycombSides !== '4 Side') return false;
      if (featureFilter === 'verified' && p.specificationStatus !== 'verified') return false;
      return true;
    });
  }, [allProducts, capacityFilter, fanFilter, featureFilter]);

  const hasFilters = capacityFilter !== 'all' || fanFilter !== 'all' || featureFilter !== 'all';

  return (
    <>
      <SeoHead
        title="Master Key Air Coolers | The Coolest Wind | Maruti Sales & Service, Bharuch"
        description="Explore Master Key evaporative air coolers (30L–200L class) by Maruti Sales & Service in Bharuch, Gujarat. Compare 13 models, inspect interactive hotspots, and download the official catalogue."
        keywords="Master Key air cooler, Master Key cooler, Master Key The Coolest Wind, air cooler in Bharuch, Maruti Sales and Service Bharuch, air cooler supplier in Gujarat"
        canonicalPath="/"
        schemas={[buildOrganizationSchema(), buildLocalBusinessSchema(), buildWebsiteSchema()]}
      />
      <link
        rel="preload"
        as="image"
        href="/assets/products/master-key-suryavanshi-150-air-cooler.avif"
        type="image/avif"
      />
      <link
        rel="preload"
        as="image"
        href="/assets/backgrounds/cover-terrace-backdrop.avif"
        type="image/avif"
      />

      {/* A. PDF Page 1 Cover Hero & 5-Cooler Interactive Stage */}
      <HeroSection />

      {/* B. PDF Page 1 Bottom Highlights Bar */}
      <BrandHighlightsBar />

      {/* C. Interactive Digital Catalogue (PDF Pages 2-14) */}
      <section className="border-b border-[#E5E0D9] bg-[#FAF9F7] py-14 sm:py-20">
        <Container>
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#0077D9] uppercase">
                  Interactive Edition · Cooler Tomorrow Brighter Together 3.0
                </p>
                <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#1E2126] sm:text-4xl">
                  Browse the Digital Catalogue
                </h2>
              </div>
              <a
                href={BUSINESS_CONFIG.catalogue.pdfPath}
                download={BUSINESS_CONFIG.catalogue.fileName}
                onClick={() => trackEvent('catalogue_download', { source: 'home_digital_viewer' })}
                className="inline-flex items-center gap-2 self-start rounded-xl border border-[#DDD7CE] bg-white px-4 py-2.5 text-sm font-semibold text-[#1E2126] transition hover:border-[#082B78] hover:text-[#082B78]"
              >
                <Download className="h-4 w-4 text-[#082B78]" />
                <span>Download Official PDF</span>
              </a>
            </div>
          </Reveal>
          <InteractiveDigitalCatalogue />
        </Container>
      </section>

      {/* D. Dynamic Product Collection (4 columns XL, 3 LG, 2 SM, 1-2 Mobile) */}
      <section className="bg-[#FAF9F7] py-14 sm:py-18">
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#082B78] uppercase">
                  Designed for a Cooler Life
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#1E2126] sm:text-4xl">
                  Explore the Master Key Collection
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4A5058] sm:text-base">
                  Filter all 13 models by advertised capacity, fan diameter, or verified
                  specifications.
                </p>
              </div>
              <Link
                to="/air-coolers"
                className="inline-flex items-center gap-2 self-start rounded-xl bg-[#082B78] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#06205a]"
              >
                Open Full Catalogue Page <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          {/* Interactive Collection Filter Controls */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setCapacityFilter('all')}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  capacityFilter === 'all'
                    ? 'bg-[#082B78] text-white'
                    : 'bg-[#F5F7FA] text-[#071526] hover:bg-[#EAF7FF]'
                }`}
              >
                All Models ({allProducts.length})
              </button>
              {CAPACITY_GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setCapacityFilter(g.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    capacityFilter === g.id
                      ? 'bg-[#082B78] text-white'
                      : 'bg-[#F5F7FA] text-[#071526] hover:bg-[#EAF7FF]'
                  }`}
                >
                  {g.label}
                </button>
              ))}
            </div>

            <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto">
              <select
                aria-label="Filter collection by fan size"
                value={fanFilter}
                onChange={(e) => setFanFilter(e.target.value)}
                className="min-h-[44px] flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-base font-semibold text-[#071526] sm:flex-initial sm:text-xs"
              >
                <option value="all">All Fan Sizes</option>
                <option value="12">12&quot; Fan</option>
                <option value="16">16&quot; Fan</option>
                <option value="18-plus">18&quot; – 28&quot; Fan</option>
              </select>

              <select
                aria-label="Filter collection by verified features"
                value={featureFilter}
                onChange={(e) => setFeatureFilter(e.target.value)}
                className="min-h-[44px] flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-base font-semibold text-[#071526] sm:flex-initial sm:text-xs"
              >
                <option value="all">All Verified Features</option>
                <option value="inverter">Works on Inverter</option>
                <option value="4-side">4-Side Honeycomb</option>
                <option value="verified">100% Spec Verified</option>
              </select>

              {hasFilters && (
                <button
                  type="button"
                  onClick={() => {
                    setCapacityFilter('all');
                    setFanFilter('all');
                    setFeatureFilter('all');
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-[#C8102E] hover:bg-red-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
              )}
            </div>
          </div>

          {visibleProducts.length > 0 ? (
            <motion.div
              layout={!prefersReduced}
              className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              <AnimatePresence>
                {visibleProducts.map((product) => (
                  <motion.div
                    key={product.slug}
                    layout={!prefersReduced}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.22 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-10 text-center">
              <p className="text-base font-bold text-[#071526]">
                No coolers matched that filter combination.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCapacityFilter('all');
                  setFanFilter('all');
                  setFeatureFilter('all');
                }}
                className="mt-4 rounded-xl bg-[#082B78] px-5 py-2.5 text-xs font-semibold text-white"
              >
                Show All 13 Models
              </button>
            </div>
          )}
        </Container>
      </section>

      {/* D. Shop by Capacity */}
      <section className="border-y border-slate-200/80 bg-white py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-wider text-[#082B78] uppercase">
                Capacity-Based Discovery
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071526] sm:text-4xl">
                Shop by Capacity
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Browse compact personal coolers up to extra-large commercial units using advertised
                catalogue tank classifications.
              </p>
            </div>
          </Reveal>
          <div className="mt-10">
            <CapacityDiscoverySection />
          </div>
        </Container>
      </section>

      {/* E. Modern Editorial Bento Grid */}
      <section className="bg-[#F5F7FA] py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="mb-10 max-w-3xl">
              <p className="text-xs font-bold tracking-wider text-[#082B78] uppercase">
                Built Around Practical Engineering
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071526] sm:text-4xl">
                Six Pillars of Master Key Cooling
              </h2>
            </div>
          </Reveal>
          <BentoFeaturesSection />
        </Container>
      </section>

      {/* F. Interactive Product Hotspots */}
      <section className="border-y border-slate-200/80 bg-white py-16 sm:py-20">
        <Container>
          <Reveal>
            <ProductHotspots />
          </Reveal>
        </Container>
      </section>

      {/* G. Interactive Cooling Technology (The Science of Cool) */}
      <section className="bg-[#FAF9F7] py-16 sm:py-20">
        <Container>
          <Reveal>
            <ScienceOfCool />
          </Reveal>
        </Container>
      </section>

      {/* I. Dynamic Product Comparison Studio */}
      <section className="border-y border-slate-200/80 bg-[#F5F7FA] py-16 sm:py-20">
        <Container>
          <Reveal>
            <CoolerComparisonStudio />
          </Reveal>
        </Container>
      </section>

      {/* J. Lifestyle Section */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold tracking-wider text-[#082B78] uppercase">
                Comfort for Every Space
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071526] sm:text-4xl">
                Stay Cool. Live Better.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Master Key coolers adapt naturally to ventilated homes, offices, retail shops, and
                commercial venues—delivering steady air circulation wherever cross-breeze is
                available.
              </p>
              <div className="mt-6 overflow-hidden rounded-3xl border border-[#DDD7CE] bg-[#EAE5DE] shadow-xs">
                <picture>
                  <source
                    srcSet="/assets/backgrounds/thank-you-terrace-backdrop.avif"
                    type="image/avif"
                  />
                  <img
                    src="/assets/backgrounds/thank-you-terrace-backdrop.webp"
                    alt="Sunlit modern architectural terrace from the Master Key catalogue"
                    width={1492}
                    height={1054}
                    loading="lazy"
                    className="h-72 w-full object-cover"
                  />
                </picture>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {LIFESTYLE_SPACES.map((space) => {
                const Icon = LIFESTYLE_ICONS[space.id] || Building2;
                return (
                  <div
                    key={space.id}
                    className="rounded-2xl border border-[#E5E0D9] bg-[#FAF9F7] p-6 transition hover:border-[#0077D9]/40 hover:bg-white"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#082B78] shadow-2xs">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#1E2126]">{space.title}</h3>
                    <p className="mt-1 text-xs font-semibold text-[#0077D9]">{space.modelNames}</p>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A5058]">{space.note}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* K. About Master Key, Dealer Partnership & Catalogue Download (PDF Pages 15-17 Light Navy & Pearl Palette) */}
      <section className="border-y border-[#E5E0D9] bg-[#EAE5DE]/60 py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#DDD7CE] bg-white p-8 shadow-xs lg:col-span-6 lg:p-10">
              <p className="text-xs font-bold tracking-wider text-[#0077D9] uppercase">
                Cooling a Better Tomorrow
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#1E2126]">
                About Master Key & Maruti Sales & Service
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4A5058] sm:text-base">
                Master Key — The Coolest Wind is associated with {BUSINESS_CONFIG.companyName} in
                Bharuch, Gujarat, serving residential and commercial buyers seeking dependable
                evaporative air coolers, cooling appliances, and electronics.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#082B78] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#06205a]"
                >
                  Read Our Story <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={BUSINESS_CONFIG.catalogue.pdfPath}
                  download={BUSINESS_CONFIG.catalogue.fileName}
                  onClick={() => trackEvent('catalogue_download', { source: 'home_about' })}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#DDD7CE] bg-[#FAF9F7] px-5 py-3 text-sm font-semibold text-[#1E2126] transition hover:border-[#082B78]"
                >
                  <Download className="h-4 w-4 text-[#082B78]" />
                  Download PDF Catalogue
                </a>
              </div>
            </div>

            <div className="rounded-3xl bg-[#0C356A] p-8 text-white shadow-sm lg:col-span-6 lg:p-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-[#E6F2FC]">
                <Handshake className="h-4 w-4" />
                <span>Retailers · Distributors · Dealers</span>
              </div>
              <h2 className="mt-3 text-3xl font-bold">Grow Your Business with Master Key</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#E6F2FC] sm:text-base">
                Partner with Maruti Sales & Service to stock the 13-model Master Key air cooler
                portfolio—spanning 30L personal units to 200L commercial coolers.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/dealer-enquiry"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0C356A] transition hover:bg-[#E6F2FC]"
                >
                  Submit Dealer Enquiry <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => openQuote({ source: 'Home Dealer Section' })}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/35 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Request Bulk Quote
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* L. FAQs */}
      <section className="bg-[#F5F7FA] py-16 sm:py-20">
        <Container size="narrow">
          <div className="text-center">
            <p className="text-xs font-bold tracking-wider text-[#082B78] uppercase">
              Helpful Answers
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071526] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mt-8">
            <FaqAccordion faqs={GENERAL_FAQS} idPrefix="home-faq" />
          </div>
        </Container>
      </section>

      {/* M. Contact & Location */}
      <section className="border-t border-slate-200/80 bg-white py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-[#F5F7FA]/75 p-6 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-bold tracking-wider text-[#082B78] uppercase">
                Visit or Contact Us
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#071526]">
                {BUSINESS_CONFIG.companyName} — Bharuch
              </h2>
              <div className="mt-4 flex items-start gap-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#082B78]" />
                <address className="not-italic">{BUSINESS_CONFIG.address.fullAddress}</address>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#082B78] px-5 py-3 text-sm font-semibold text-white hover:bg-[#06205a]"
                >
                  Open Contact Page <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={BUSINESS_CONFIG.maps.placeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('directions_click', { location: 'home' })}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#071526] hover:border-[#082B78]"
                >
                  Get Directions <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-6">
              <iframe
                title="Maruti Sales & Service Bharuch Location Map"
                src={
                  BUSINESS_CONFIG.maps.embedUrl ||
                  `https://www.google.com/maps?q=${BUSINESS_CONFIG.maps.fallbackEmbedQuery}&output=embed`
                }
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-72 w-full border-0"
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
