import { Link } from 'react-router-dom';
import { MapPin, Download, ArrowRight, ShieldCheck, Wind, Handshake } from 'lucide-react';
import SeoHead from '../components/seo/SeoHead';
import Container from '../components/layout/Container';
import Breadcrumbs from '../components/common/Breadcrumbs';
import { BUSINESS_CONFIG } from '../config/business';
import { getProductCategories } from '../services/productService';
import {
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
  buildOrganizationSchema,
} from '../utils/seoSchemas';
import { trackEvent } from '../utils/analytics';

export default function AboutPage() {
  const categories = getProductCategories();

  return (
    <>
      <SeoHead
        title="About Master Key & Maruti Sales & Service | Bharuch, Gujarat"
        description="Learn about Master Key — The Coolest Wind, associated with Maruti Sales & Service in Bharuch, Gujarat. Committed to practical, dependable evaporative air coolers."
        keywords="About Master Key, Maruti Sales and Service Bharuch, Master Key air coolers Gujarat"
        canonicalPath="/about"
        schemas={[
          buildOrganizationSchema(),
          buildLocalBusinessSchema(),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About Us', path: '/about' },
          ]),
        ]}
      />

      <section className="border-b border-slate-200 bg-gradient-to-b from-[#EAF7FF]/75 to-white py-10 sm:py-14">
        <Container>
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'About Us' }]} />
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-wider text-[#082B78] uppercase">
                Master Key — The Coolest Wind
              </p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#071526] sm:text-5xl">
                Cooling a Better Tomorrow with Maruti Sales & Service
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Master Key is associated with {BUSINESS_CONFIG.companyName} in Bharuch, Gujarat,
                focused on air coolers, cooling appliances, and electronics designed for everyday
                comfort.
              </p>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Guided by our brand ethos—<em>Cooler Tomorrow. Brighter Lives.</em> and{' '}
                <em>Designed for a Cooler Life</em>—every Master Key cooler pairs practical
                mobility, Honeycomb 7090 cooling media, and transparent technical specifications.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/air-coolers"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#082B78] px-5 py-3 text-sm font-semibold text-white hover:bg-[#06205a]"
                >
                  Explore Cooler Range <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={BUSINESS_CONFIG.catalogue.pdfPath}
                  download={BUSINESS_CONFIG.catalogue.fileName}
                  onClick={() => trackEvent('catalogue_download', { source: 'about' })}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#071526] hover:border-[#082B78]"
                >
                  <Download className="h-4 w-4 text-[#082B78]" />
                  Download Catalogue
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#DDD7CE] bg-[#FAF9F7] p-4 shadow-sm">
                <picture>
                  <source
                    srcSet="/assets/backgrounds/interior-room-backdrop.avif"
                    type="image/avif"
                  />
                  <img
                    src="/assets/backgrounds/interior-room-backdrop.webp"
                    alt="Sunlit modern interior living room backdrop from the Master Key Air Cooler Catalogue"
                    width={1492}
                    height={1054}
                    className="h-72 w-full rounded-2xl object-cover"
                  />
                </picture>
                <div className="mt-4 flex items-center justify-between px-2 pb-2">
                  <img
                    src="/assets/brand/master-key-logo-480.webp"
                    alt="Master Key Logo"
                    width={132}
                    height={48}
                    className="h-9 w-auto object-contain"
                  />
                  <span className="text-xs font-semibold text-[#4A5058]">
                    Bharuch · Gujarat · India
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[#F5F7FA] py-14 sm:py-16">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <Wind className="h-6 w-6 text-[#082B78]" />
              <h2 className="mt-4 text-lg font-bold text-[#071526]">13 Purpose-Built Models</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Spanning compact 12-inch bedroom models up to 28-inch commercial coolers, grouped
                cleanly across four advertised capacity classes.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <ShieldCheck className="h-6 w-6 text-[#082B78]" />
              <h2 className="mt-4 text-lg font-bold text-[#071526]">Transparent Specifications</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                We publish verified specifications honestly and clearly flag any catalogue sheet vs.
                technical table discrepancies for confirmation.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <Handshake className="h-6 w-6 text-[#082B78]" />
              <h2 className="mt-4 text-lg font-bold text-[#071526]">Direct Local Presence</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Backed by Maruti Sales & Service on Railway Station Road, Bharuch for customer
                guidance, quotes, and dealer enquiries.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-[#071526]">Our Capacity Lineup</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((group) => (
                <Link
                  key={group.id}
                  to={`/air-coolers?capacity=${group.id}`}
                  className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-5 transition hover:border-[#082B78]"
                >
                  <p className="text-base font-bold text-[#082B78]">{group.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{group.description}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-6 rounded-3xl bg-[#0C356A] p-8 text-white sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#E6F2FC]" />
              <div>
                <h2 className="text-lg font-bold">{BUSINESS_CONFIG.companyName}</h2>
                <p className="mt-1 max-w-2xl text-sm text-[#E6F2FC]">
                  {BUSINESS_CONFIG.address.fullAddress}
                </p>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0C356A] hover:bg-[#E6F2FC]"
            >
              Contact Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
