import SeoHead from '../components/seo/SeoHead';
import Container from '../components/layout/Container';
import Breadcrumbs from '../components/common/Breadcrumbs';
import { BUSINESS_CONFIG } from '../config/business';
import { buildBreadcrumbSchema } from '../utils/seoSchemas';

export default function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Master Key — Maruti Sales & Service"
        description="Privacy policy explaining how Maruti Sales & Service handles enquiry submissions and website analytics for Master Key Air Coolers."
        canonicalPath="/privacy-policy"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Privacy Policy', path: '/privacy-policy' },
          ]),
        ]}
      />

      <section className="bg-white py-12 sm:py-16">
        <Container size="narrow">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Privacy Policy' }]} />
          <h1 className="text-3xl font-extrabold text-[#071526] sm:text-4xl">Privacy Policy</h1>
          <p className="mt-2 text-sm text-slate-500">
            Master Key — {BUSINESS_CONFIG.companyName}, Bharuch, Gujarat, India
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
            <section>
              <h2 className="text-lg font-bold text-[#071526]">1. Information You Provide</h2>
              <p className="mt-2">
                When you initiate a WhatsApp or EmailJS product quote, dealer enquiry, service
                request, or contact message on this website, we process only the details you
                voluntarily enter—such as your name, business name, phone number, email address,
                city, PIN code, and enquiry notes.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-[#071526]">2. How We Use Your Details</h2>
              <p className="mt-2">
                Submitted details are used by {BUSINESS_CONFIG.companyName} strictly to respond to
                your Master Key air cooler product, service, or dealership enquiries. We do not sell
                personal contact records to third-party data brokers.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-[#071526]">3. Local Storage & Analytics</h2>
              <p className="mt-2">
                We store your selected comparison models in browser localStorage so your comparison
                table stays intact while browsing. When Google Analytics 4 is configured with a
                verified measurement ID, anonymized interaction events (such as catalogue downloads
                and enquiry triggers) may be recorded.
              </p>
            </section>
            <section>
              <h2 className="text-lg font-bold text-[#071526]">4. Contact for Privacy Requests</h2>
              <p className="mt-2">
                To request updates or deletion of an enquiry submitted through this site, reach out
                to {BUSINESS_CONFIG.companyName} at {BUSINESS_CONFIG.address.fullAddress}.
              </p>
            </section>
          </div>
        </Container>
      </section>
    </>
  );
}
