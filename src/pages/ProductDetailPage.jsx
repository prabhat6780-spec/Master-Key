import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ZoomIn,
  ZoomOut,
  Download,
  Scale,
  Check,
  AlertTriangle,
  Droplets,
  Wind,
  BatteryCharging,
  ArrowRight,
  MessageSquare,
  Move,
  Fan,
  Snowflake,
} from 'lucide-react';
import SeoHead from '../components/seo/SeoHead';
import Container from '../components/layout/Container';
import Breadcrumbs from '../components/common/Breadcrumbs';
import ProductVisual from '../components/common/ProductVisual';
import ProductCard from '../components/common/ProductCard';
import ProductHotspots from '../components/features/ProductHotspots';
import AirflowAnimation from '../components/home/AirflowAnimation';
import EnquiryForm from '../components/common/EnquiryForm';
import FaqAccordion from '../components/common/FaqAccordion';
import NotFoundPage from './NotFoundPage';
import { BUSINESS_CONFIG } from '../config/business';
import { getProductBySlug, getRelatedProducts } from '../services/productService';
import { useCompare } from '../context/CompareContext';
import { useQuoteModal } from '../components/layout/Layout';
import { buildBreadcrumbSchema, buildProductSchema } from '../utils/seoSchemas';
import { trackEvent } from '../utils/analytics';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const [zoomed, setZoomed] = useState(false);
  const [activeView, setActiveView] = useState('interior');
  const { isSelected, toggleCompare, maxReached } = useCompare();
  const { openQuote } = useQuoteModal();

  useEffect(() => {
    setZoomed(false);
    setActiveView('interior');
    if (product) {
      trackEvent('product_view', {
        product_slug: product.slug,
        product_name: product.name,
      });
    }
  }, [product]);

  if (!product) {
    return <NotFoundPage />;
  }

  const compared = isSelected(product.slug);
  const relatedProducts = getRelatedProducts(product, 4);

  const parts = product.modelNumber.split(' ');
  const modelPrefix = parts.length > 1 ? parts.slice(0, -1).join(' ') : product.modelNumber;
  const modelSuffix = parts.length > 1 ? parts[parts.length - 1] : '';

  // Two-column catalogue feature icons matching PDF Pages 2-14
  const catalogueFeatureDiscs = [
    product.verifiedTankCapacity !== null
      ? {
          icon: Droplets,
          top: `${product.verifiedTankCapacity} LITER`,
          bottom: 'TANK CAPACITY',
        }
      : {
          icon: Droplets,
          top: `${product.advertisedCapacity} LITER CLASS`,
          bottom: 'ADVERTISED SHEET',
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

  if (product.iceChamber) {
    catalogueFeatureDiscs.push({
      icon: Snowflake,
      top: 'ICE CHAMBER',
      bottom: 'FOR EXTRA COOLING',
    });
  }

  const specRows = [
    { label: 'Model Number', value: product.modelNumber },
    {
      label: 'Tank Capacity',
      value:
        product.verifiedTankCapacity !== null
          ? `${product.verifiedTankCapacity} Litres (Verified)`
          : `Pending Verification (${product.advertisedCapacity}L advertised on sheet)`,
      pending: product.verifiedTankCapacity === null,
    },
    {
      label: 'Fan / Blower Size',
      value: product.fanSize
        ? `${product.fanSize} Fan`
        : `Pending Verification (${product.fanSizeInches}" on product sheet)`,
      pending: !product.fanSize,
    },
    { label: 'Speed (RPM)', value: `${product.rpm} RPM` },
    { label: 'Motor & Voltage', value: `${product.motorType} ${product.voltage}` },
    {
      label: 'Net Weight',
      value: product.weight || 'Pending physical verification',
      pending: !product.weight,
    },
    {
      label: 'Dimensions (L × B × H)',
      value: product.dimensions || 'Pending physical verification',
      pending: !product.dimensions,
    },
    { label: 'Cooling Media', value: product.coolingMedia },
    { label: 'Honeycomb Coverage', value: product.honeycombSides },
    {
      label: 'Inverter Compatibility',
      value: product.inverterCompatible ? 'Yes (Works on Inverter)' : 'Not listed for inverter',
    },
    { label: 'Swing Function', value: product.swingFunction ? 'Yes' : 'No' },
    { label: 'Water Inlet / Ice Chamber', value: product.iceChamber ? 'Yes' : 'No' },
    { label: 'Collapsible Louvers', value: product.collapsibleLouvers ? 'Yes' : 'No' },
    { label: 'Mobility', value: product.castorWheels },
  ];

  return (
    <>
      <SeoHead
        title={product.seoTitle}
        description={product.seoDescription}
        keywords={product.seoKeywords}
        canonicalPath={`/air-coolers/${product.slug}`}
        image={product.imageVerified ? product.images.main : '/assets/brand/master-key-logo.webp'}
        schemas={[
          buildProductSchema(product),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Air Coolers', path: '/air-coolers' },
            { name: product.name, path: `/air-coolers/${product.slug}` },
          ]),
        ]}
      />

      {/* Exact PDF Product Spread Layout (Pages 2-14) */}
      <section className="relative overflow-hidden border-b border-[#E5E0D9] bg-[#EAE5DE]/50 py-8 sm:py-12">
        <Container>
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Air Coolers', path: '/air-coolers' },
              { name: product.name },
            ]}
          />

          <div className="grid items-center gap-8 border border-[#DDD7CE] bg-white shadow-xs lg:grid-cols-12">
            {/* LEFT: Lifestyle Interior Background + Large Original Cooler Image */}
            <div className="relative flex flex-col justify-between bg-[#EAE5DE] p-5 sm:p-8 lg:col-span-6 lg:min-h-[580px]">
              {activeView === 'interior' && (
                <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                  <picture>
                    <source
                      srcSet="/assets/backgrounds/interior-room-backdrop.avif"
                      type="image/avif"
                    />
                    <img
                      src="/assets/backgrounds/interior-room-backdrop.webp"
                      alt=""
                      width={1492}
                      height={1054}
                      className="h-full w-full object-cover object-left"
                    />
                  </picture>
                </div>
              )}

              <div className="relative z-10 flex items-center justify-between gap-2">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveView('interior')}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                      activeView === 'interior'
                        ? 'border-[#082B78] bg-[#082B78] text-white'
                        : 'border-[#DDD7CE] bg-white/90 text-[#1E2126]'
                    }`}
                  >
                    Catalogue Setting
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveView('studio')}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                      activeView === 'studio'
                        ? 'border-[#082B78] bg-[#082B78] text-white'
                        : 'border-[#DDD7CE] bg-white/90 text-[#1E2126]'
                    }`}
                  >
                    Studio Clean
                  </button>
                </div>

                {product.imageVerified && (
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    aria-pressed={zoomed}
                    aria-label={zoomed ? 'Zoom out product image' : 'Zoom in product image'}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#DDD7CE] bg-white/95 px-3 py-1.5 text-xs font-bold text-[#1E2126] hover:border-[#082B78]"
                  >
                    {zoomed ? (
                      <>
                        <ZoomOut className="h-4 w-4 text-[#082B78]" />
                        <span>Reset</span>
                      </>
                    ) : (
                      <>
                        <ZoomIn className="h-4 w-4 text-[#082B78]" />
                        <span>Zoom</span>
                      </>
                    )}
                  </button>
                )}
              </div>

              <div
                onClick={() => {
                  if (product.imageVerified) setZoomed((z) => !z);
                }}
                className={`relative z-10 my-4 flex h-[340px] items-end justify-center overflow-hidden transition-transform duration-300 sm:h-[440px] ${
                  zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100'
                }`}
              >
                <ProductVisual product={product} variant="full" priority />
              </div>

              <p className="relative z-10 text-[11px] font-semibold tracking-[0.18em] text-[#4A4F57] uppercase">
                Cooler Today · Brighter Tomorrow
              </p>
            </div>

            {/* RIGHT: Bold Uppercase Model Name, 2-Column Feature Discs & Slogan */}
            <div className="relative min-w-0 p-5 sm:p-8 lg:col-span-6 lg:p-10">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EAE5DE] pb-5">
                <div>
                  <span className="inline-block bg-[#EAF5FF] px-3 py-1 text-[11px] font-bold tracking-wider text-[#082B78] uppercase">
                    {product.category}
                  </span>
                  <h1 className="mt-2 font-condensed text-4xl leading-none font-extrabold tracking-tight text-[#1E2126] uppercase sm:text-6xl">
                    {modelPrefix}{' '}
                    {modelSuffix && <span className="text-[#6E6259]">{modelSuffix}</span>}
                  </h1>
                </div>

                <div className="border-l-2 border-[#082B78] pl-3 text-[11px] leading-snug font-semibold tracking-widest text-[#4A4F57] uppercase">
                  Designed
                  <br />
                  For a
                  <br />
                  Cooler Life
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#4A4F57] sm:text-base">
                {product.fullDescription}
              </p>

              {/* 2-Column Neutral Circular Icon Features matching PDF */}
              <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
                {catalogueFeatureDiscs.map((feat) => {
                  const Icon = feat.icon;
                  return (
                    <div key={feat.bottom} className="flex items-center gap-3.5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#E9E4DE] text-[#1E2126] ring-1 ring-[#D9D2C9]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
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

              {/* Gentle Airflow + Ice Illustration */}
              <div className="mt-7 flex items-center border-y border-[#EAE5DE] py-4">
                <AirflowAnimation showIce={product.iceChamber} className="w-48 sm:w-64" />
              </div>

              {/* Primary Enquiry & Compare Actions */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={() =>
                    openQuote({
                      productSlug: product.slug,
                      source: `Product Detail: ${product.name}`,
                    })
                  }
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#082B78] px-6 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#06205a] sm:w-auto"
                >
                  <MessageSquare className="h-4 w-4" />
                  Enquire About {product.modelNumber}
                </button>
                <button
                  type="button"
                  disabled={!compared && maxReached}
                  onClick={() => toggleCompare(product.slug)}
                  className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border px-5 py-3 text-sm font-bold transition sm:w-auto ${
                    compared
                      ? 'border-[#082B78] bg-[#EAF5FF] text-[#082B78]'
                      : 'border-[#DDD7CE] bg-white text-[#1E2126] hover:border-[#082B78]'
                  } disabled:opacity-50`}
                >
                  <Scale className="h-4 w-4" />
                  {compared ? 'Added to Compare' : 'Add to Compare'}
                </button>
              </div>

              <div className="mt-4">
                <a
                  href={BUSINESS_CONFIG.catalogue.pdfPath}
                  download={BUSINESS_CONFIG.catalogue.fileName}
                  onClick={() =>
                    trackEvent('catalogue_download', { source: `product_${product.slug}` })
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#082B78] hover:underline"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Full Master Key PDF Catalogue
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Interactive Product Hotspots */}
      {product.imageVerified && (
        <section className="border-b border-[#E5E0D9] bg-[#F7F5F2] py-12 sm:py-16">
          <Container>
            <ProductHotspots fixedSlug={product.slug} />
          </Container>
        </section>
      )}

      {/* Detailed Specs Table (PDF Pages 15-16 Style) + Direct Enquiry */}
      <section className="bg-white py-12 sm:py-16">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="min-w-0 space-y-8 lg:col-span-7">
              <div className="border border-[#D4E2F0] bg-white">
                <div className="bg-[#0C356A] px-6 py-4 text-white">
                  <h2 className="font-condensed text-2xl font-extrabold tracking-wide uppercase">
                    Technical Specifications — {product.modelNumber}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-200">
                    Verified against Master Key Catalogue Pages 2–16
                  </p>
                </div>

                {product.sourceData.discrepancies.length > 0 && (
                  <div className="m-4 border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950">
                    <div className="flex items-center gap-2 font-bold">
                      <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700" />
                      <span>Catalogue Verification Notice</span>
                    </div>
                    <ul className="mt-2 list-disc space-y-1 pl-5">
                      {product.sourceData.discrepancies.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <dl className="divide-y divide-[#D4E2F0]">
                  {specRows.map((row, idx) => (
                    <div
                      key={row.label}
                      className={`flex flex-col justify-between gap-1 px-6 py-3 sm:flex-row sm:items-center ${
                        idx % 2 === 0 ? 'bg-[#E6F2FC]/65' : 'bg-[#F4F9FE]'
                      }`}
                    >
                      <dt className="text-sm font-semibold text-[#4A4F57]">{row.label}</dt>
                      <dd
                        className={`text-sm font-bold ${
                          row.pending ? 'text-amber-900' : 'text-[#1E2126]'
                        }`}
                      >
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="border border-[#E5E0D9] bg-[#FAF9F7] p-6 sm:p-8">
                <h2 className="text-xl font-bold text-[#1E2126]">Key Features</h2>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {product.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-[#4A4F57]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#082B78]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#E5E0D9] bg-white p-6 sm:p-8">
                <h2 className="text-xl font-bold text-[#1E2126]">Model FAQs</h2>
                <div className="mt-4">
                  <FaqAccordion faqs={product.faqs} idPrefix={`p-${product.slug}`} />
                </div>
              </div>
            </div>

            {/* Direct Enquiry Composer */}
            <aside className="min-w-0 border border-[#DDD7CE] bg-[#FAF9F7] p-5 sm:p-8 lg:sticky lg:top-24 lg:col-span-5">
              <p className="text-xs font-bold tracking-wider text-[#082B78] uppercase">
                Maruti Sales & Service · Bharuch
              </p>
              <h2 className="mt-1 font-condensed text-3xl font-extrabold text-[#1E2126] uppercase">
                Enquire for {product.modelNumber}
              </h2>
              <p className="mt-1 mb-5 text-sm text-[#4A4F57]">
                Contact us using verified WhatsApp, Email, or Phone options with{' '}
                <strong>{product.modelNumber}</strong> preselected.
              </p>
              <EnquiryForm
                formType={`product-${product.slug}`}
                enquirySource={`Product Detail Page: ${product.name}`}
                initialProductSlug={product.slug}
                showProductSelection={false}
                compact
              />
            </aside>
          </div>
        </Container>
      </section>

      {/* Related Air Coolers */}
      <section className="border-t border-[#E5E0D9] bg-[#F7F5F2] py-12 sm:py-16">
        <Container>
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-condensed text-3xl font-extrabold text-[#1E2126] uppercase">
              Related Master Key Models
            </h2>
            <Link
              to="/air-coolers"
              className="inline-flex items-center gap-1 text-sm font-bold text-[#082B78] hover:underline"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
