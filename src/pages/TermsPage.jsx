import SeoHead from '../components/seo/SeoHead';
import Container from '../components/layout/Container';
import Breadcrumbs from '../components/common/Breadcrumbs';
import { BUSINESS_CONFIG } from '../config/business';
import { buildBreadcrumbSchema } from '../utils/seoSchemas';

export default function TermsPage() {
  return (
    <>
      <SeoHead
        title="Terms & Conditions | Master Key — Maruti Sales & Service"
        description="Terms of use for the Master Key Air Coolers website operated in association with Maruti Sales & Service, Bharuch."
        canonicalPath="/terms-and-conditions"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Terms & Conditions', path: '/terms-and-conditions' },
          ]),
        ]}
      />

      <section className="bg-white py-12 sm:py-16">
        <Container size="narrow">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Terms & Conditions' }]} />
          <h1 className="text-3xl font-extrabold text-[#071526] sm:text-4xl">Terms & Conditions</h1>
          <p className="mt-2 text-sm text-slate-500">
            Master Key — {BUSINESS_CONFIG.companyName}, Bharuch, Gujarat, India
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
            <section>
              <h2 className="text-lg font-bold text-[#071526]">
                1. Catalogue & Specification Accuracy
              </h2>
              <p className="mt-2">
                Product descriptions and specifications presented on this website are sourced from
                the Master Key Air Cooler Catalogue. Where catalogue pages show differing figures,
                items are marked as Pending Verification and should be confirmed directly with{' '}
                {BUSINESS_CONFIG.companyName} before ordering.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-[#071526]">2. Enquiries & Quotes</h2>
              <p className="mt-2">
                Submitting a quote, contact, or dealer enquiry via WhatsApp or EmailJS does not
                constitute a binding purchase order or dealership agreement. Pricing, availability,
                warranty coverage, and delivery terms are confirmed directly by{' '}
                {BUSINESS_CONFIG.companyName}.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-[#071526]">3. Evaporative Cooling Usage</h2>
              <p className="mt-2">
                Master Key air coolers are evaporative cooling appliances and are not air
                conditioners. Performance depends on ambient humidity, water supply, and room
                cross-ventilation.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-[#071526]">4. Intellectual Property</h2>
              <p className="mt-2">
                The Master Key name, logo, and official catalogue materials remain the property of
                their respective owners and {BUSINESS_CONFIG.companyName}.
              </p>
            </section>
          </div>
        </Container>
      </section>
    </>
  );
}
