import { Download, Droplets, ShieldAlert, Wrench, Zap, CheckCircle2 } from 'lucide-react';
import SeoHead from '../components/seo/SeoHead';
import Container from '../components/layout/Container';
import Breadcrumbs from '../components/common/Breadcrumbs';
import FaqAccordion from '../components/common/FaqAccordion';
import EnquiryForm from '../components/common/EnquiryForm';
import { BUSINESS_CONFIG } from '../config/business';
import { SUPPORT_FAQS } from '../data/faqs';
import { buildBreadcrumbSchema } from '../utils/seoSchemas';
import { trackEvent } from '../utils/analytics';

const CARE_GUIDES = [
  {
    icon: Zap,
    title: 'Product Usage Instructions',
    points: [
      'Connect only to a grounded AC 220~240V supply (or verified sine-wave inverter for inverter-compatible models).',
      'Fill the water tank through the inlet without exceeding the maximum level indicator.',
      'Place the cooler near an open window or doorway so fresh dry air enters and humid air exits.',
      'Run the pump for 2 minutes to saturate Honeycomb 7090 pads before setting high fan speed.',
    ],
  },
  {
    icon: Droplets,
    title: 'Honeycomb Pad & Water Tank Cleaning',
    points: [
      'Always switch off and unplug the cooler before opening rear/side panels or draining water.',
      'Drain and wipe the tank every 1–2 weeks during peak summer to prevent mineral scale or odour.',
      'Rinse Honeycomb 7090 pads gently with clean low-pressure water; avoid harsh detergents or stiff brushes.',
      'Close collapsible louvers (on supported models) when storing the cooler off-season.',
    ],
  },
  {
    icon: Wrench,
    title: 'Routine Mobility & Mechanical Care',
    points: [
      'Roll the cooler slowly over thresholds on its heavy castor wheels while the tank is low or empty.',
      'Ensure rear and side air intakes remain at least 30 cm clear of walls or curtains.',
      'Verify pump and swing switches operate freely prior to each summer season.',
    ],
  },
];

export default function SupportPage() {
  return (
    <>
      <SeoHead
        title="Customer Support & Cooler Care Guide | Master Key — Maruti Sales & Service"
        description="Usage instructions, Honeycomb 7090 pad cleaning, water tank care, troubleshooting FAQs, catalogue download, and service enquiry form for Master Key air coolers."
        keywords="Master Key support, air cooler maintenance, honeycomb pad cleaning, Maruti Sales and Service Bharuch"
        canonicalPath="/support"
        schemas={[
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Support', path: '/support' },
          ]),
        ]}
      />

      <section className="border-b border-slate-200 bg-gradient-to-b from-[#EAF7FF]/75 to-white py-10">
        <Container>
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Support' }]} />
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-[#071526] sm:text-5xl">
                Customer Support & Maintenance Guide
              </h1>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                Keep your Master Key air cooler performing cleanly with practical care instructions,
                troubleshooting FAQs, and direct service enquiry support.
              </p>
            </div>
            <a
              href={BUSINESS_CONFIG.catalogue.pdfPath}
              download={BUSINESS_CONFIG.catalogue.fileName}
              onClick={() => trackEvent('catalogue_download', { source: 'support' })}
              className="inline-flex items-center gap-2 self-start rounded-xl bg-[#082B78] px-5 py-3 text-sm font-semibold text-white hover:bg-[#06205a]"
            >
              <Download className="h-4 w-4" />
              Download PDF Catalogue
            </a>
          </div>
        </Container>
      </section>

      <section className="bg-[#F5F7FA] py-12 sm:py-16">
        <Container className="space-y-12">
          <div className="grid gap-6 lg:grid-cols-3">
            {CARE_GUIDES.map((guide) => {
              const Icon = guide.icon;
              return (
                <div key={guide.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF7FF] text-[#082B78]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-[#071526]">{guide.title}</h2>
                  <ul className="mt-4 space-y-2.5">
                    {guide.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-sm text-slate-600">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#082B78]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-950">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div>
              <h2 className="font-bold">Warranty & Service Policy Note</h2>
              <p className="mt-1 leading-relaxed">{BUSINESS_CONFIG.warranty.note}</p>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold text-[#071526]">Troubleshooting FAQs</h2>
              <p className="mt-1 mb-5 text-sm text-slate-600">
                Common operational checks before requesting a technician visit.
              </p>
              <FaqAccordion faqs={SUPPORT_FAQS} idPrefix="support-faq" />
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
              <h2 className="text-2xl font-bold text-[#071526]">Service & Support Enquiry</h2>
              <p className="mt-1 mb-6 text-sm text-slate-600">
                Need model-specific assistance or spare part guidance? Reach out to{' '}
                {BUSINESS_CONFIG.companyName}.
              </p>
              <EnquiryForm formType="support" enquirySource="Support Page" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
