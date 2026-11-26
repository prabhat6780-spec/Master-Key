import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SeoHead from '../components/seo/SeoHead';
import Container from '../components/layout/Container';
import Breadcrumbs from '../components/common/Breadcrumbs';
import CoolerComparisonStudio from '../components/features/CoolerComparisonStudio';
import { buildBreadcrumbSchema } from '../utils/seoSchemas';

export default function ComparePage() {
  return (
    <>
      <SeoHead
        title="Compare Master Key Air Coolers Side by Side | Cooler Comparison Studio"
        description="Compare up to four Master Key air cooler models side by side—tank capacity, fan size, RPM, honeycomb pads, dimensions, weight, and inverter compatibility."
        keywords="compare Master Key air coolers, air cooler comparison, Yuvi 70 vs Virat 130, Sachin 160 vs Bumrah 200"
        canonicalPath="/compare"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Compare Coolers', path: '/compare' },
          ]),
        ]}
      />

      <section className="border-b border-[#E5E0D9] bg-gradient-to-b from-[#EAF7FF]/70 to-white py-10">
        <Container>
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Compare Coolers' }]} />
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-[#1E2126] sm:text-5xl">
                Compare Master Key Air Coolers
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-[#4A5058] sm:text-base">
                Select up to four Master Key models to inspect verified specifications side by side,
                highlight differences, and enquire directly.
              </p>
            </div>
            <Link
              to="/air-coolers"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#082B78] hover:underline"
            >
              Browse All 13 Coolers <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      <section className="bg-[#F5F7FA] py-10 sm:py-14">
        <Container>
          <CoolerComparisonStudio />
        </Container>
      </section>
    </>
  );
}
