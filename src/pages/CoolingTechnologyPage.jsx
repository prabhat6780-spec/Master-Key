import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BatteryCharging,
  Droplets,
  Fan,
  Move,
  RefreshCw,
  SlidersHorizontal,
} from 'lucide-react';
import SeoHead from '../components/seo/SeoHead';
import Container from '../components/layout/Container';
import Breadcrumbs from '../components/common/Breadcrumbs';
import ScienceOfCool from '../components/features/ScienceOfCool';
import ProductHotspots from '../components/features/ProductHotspots';
import { buildBreadcrumbSchema } from '../utils/seoSchemas';

const COMPONENTS_GUIDE = [
  {
    icon: Droplets,
    title: 'Honeycomb 7090 Cooling Media',
    body: 'Every Master Key cooler uses Honeycomb 7090 pads (3-side intake on 10 models, 4-side intake on Kapil 150, and high-efficiency honeycomb on Bumrah 200 & Hardik 200) to maximize water retention and air contact.',
  },
  {
    icon: Fan,
    title: 'Calibrated Fan Blade Sizes (12" to 28")',
    body: 'Compact 12-inch fans run at 2600 RPM for direct indoor airflow, 16" to 21" fans run at 1350 RPM, and heavy commercial 28" blades run at 1150 RPM.',
  },
  {
    icon: RefreshCw,
    title: 'Water Circulation & Ice Chamber',
    body: 'Internal pumps continuously feed the top distribution tray while dedicated water inlet / ice chambers let users add ice for extra daytime cooling comfort.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Swing Function & Collapsible Louvers',
    body: 'All 13 models include automatic horizontal swing, while 12 models also feature collapsible front louvers that close cleanly when idle to help shield dust.',
  },
  {
    icon: Move,
    title: 'Heavy-Duty Castor Wheels',
    body: 'Swivel castor assemblies allow effortless relocation across bedrooms, living rooms, offices, and shop floors.',
  },
  {
    icon: BatteryCharging,
    title: 'Inverter Compatibility (Applicable Models)',
    body: 'Eleven Master Key models (Sunny 35 through Kapil 150) are designated Works on Inverter with AC 220~240V motors.',
  },
];

export default function CoolingTechnologyPage() {
  return (
    <>
      <SeoHead
        title="Cooling Technology — The Science of Cool | Master Key Air Coolers"
        description="Discover how Master Key Honeycomb 7090 pads, fan assemblies, water circulation, collapsible louvers, and inverter-compatible motors deliver refreshing evaporative cooling."
        keywords="Master Key cooling technology, how honeycomb cooling pads work, evaporative cooler science"
        canonicalPath="/cooling-technology"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Cooling Technology', path: '/cooling-technology' },
          ]),
        ]}
      />

      <section className="border-b border-slate-200 bg-gradient-to-b from-[#EAF7FF]/70 to-white py-10">
        <Container>
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Cooling Technology' }]} />
          <h1 className="text-3xl font-extrabold tracking-tight text-[#071526] sm:text-5xl">
            Cooling Technology & Engineering
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Understand how evaporative cooling works inside Master Key air coolers and inspect every
            component in detail.
          </p>
        </Container>
      </section>

      <section className="bg-[#F5F7FA] py-12 sm:py-16">
        <Container className="space-y-12">
          <ScienceOfCool />
          <ProductHotspots />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {COMPONENTS_GUIDE.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF7FF] text-[#082B78]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-[#071526]">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#082B78] p-8 text-white">
            <div>
              <h2 className="text-2xl font-bold">Ready to compare Master Key models?</h2>
              <p className="mt-1 text-sm text-[#EAF7FF]">
                Compare tank capacities, fan sizes, honeycomb media, and dimensions side by side.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/compare"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#082B78]"
              >
                Compare Coolers <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/air-coolers"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white"
              >
                Explore All Coolers
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
