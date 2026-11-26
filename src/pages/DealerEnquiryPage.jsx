import { Handshake, PackageCheck, FileSpreadsheet, ShieldCheck } from 'lucide-react';
import SeoHead from '../components/seo/SeoHead';
import Container from '../components/layout/Container';
import Breadcrumbs from '../components/common/Breadcrumbs';
import EnquiryForm from '../components/common/EnquiryForm';
import { BUSINESS_CONFIG } from '../config/business';
import { buildBreadcrumbSchema } from '../utils/seoSchemas';

export default function DealerEnquiryPage() {
  return (
    <>
      <SeoHead
        title="Dealer & Distributor Enquiry | Grow Your Business with Master Key"
        description="Partner with Maruti Sales & Service as a Master Key air cooler dealer, retailer, or distributor across Bharuch and Gujarat."
        keywords="Master Key cooler dealer, air cooler dealer in Bharuch, air cooler distributor Gujarat"
        canonicalPath="/dealer-enquiry"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Dealer Enquiry', path: '/dealer-enquiry' },
          ]),
        ]}
      />

      <section className="border-b border-slate-200 bg-gradient-to-b from-[#EAF7FF]/75 to-white py-10 sm:py-14">
        <Container>
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Dealer Enquiry' }]} />
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7FF] px-3 py-1 text-xs font-semibold text-[#082B78]">
              <Handshake className="h-3.5 w-3.5" />
              Trade & Distribution Partnership
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#071526] sm:text-5xl">
              Grow Your Business with Master Key.
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Retailers, wholesalers, and regional distributors can connect with{' '}
              {BUSINESS_CONFIG.companyName} (Bharuch, Gujarat) for Master Key air cooler trade
              enquiries and model availability.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-[#F5F7FA] py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <PackageCheck className="h-6 w-6 text-[#082B78]" />
                <h2 className="mt-3 text-base font-bold text-[#071526]">
                  Complete 13-Model Lineup
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Cover compact 30–50L personal coolers up to 200L heavy commercial units under one
                  brand identity.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <FileSpreadsheet className="h-6 w-6 text-[#082B78]" />
                <h2 className="mt-3 text-base font-bold text-[#071526]">
                  Catalogue & Model Support
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Access the official Master Key PDF catalogue and request unit verification
                  directly from Maruti Sales & Service.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <ShieldCheck className="h-6 w-6 text-[#082B78]" />
                <h2 className="mt-3 text-base font-bold text-[#071526]">
                  Honest Trade Coordination
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  All trade terms, minimum order quantities, and dispatch schedules are confirmed
                  directly by our Bharuch office.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-8">
              <h2 className="text-2xl font-bold text-[#071526]">
                Dealer & Distributor Enquiry Form
              </h2>
              <p className="mt-1 mb-6 text-sm text-slate-600">
                Complete the form below and choose WhatsApp or EmailJS (when configured) to reach
                our team.
              </p>
              <EnquiryForm
                formType="dealer"
                enquirySource="Dealer Enquiry Page"
                showBusinessFields
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
