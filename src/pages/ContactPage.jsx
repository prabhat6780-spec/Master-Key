import { MapPin, Phone, Mail, Clock, ExternalLink, MessageCircle } from 'lucide-react';
import SeoHead from '../components/seo/SeoHead';
import Container from '../components/layout/Container';
import Breadcrumbs from '../components/common/Breadcrumbs';
import EnquiryForm from '../components/common/EnquiryForm';
import { BUSINESS_CONFIG } from '../config/business';
import { getCleanWhatsAppDigits, isWhatsAppConfigured } from '../utils/whatsappEnquiry';
import { buildBreadcrumbSchema, buildLocalBusinessSchema } from '../utils/seoSchemas';
import { trackEvent } from '../utils/analytics';

export default function ContactPage() {
  const { contactNumber, enquiryEmail, businessHours } = BUSINESS_CONFIG.contact;
  const whatsappClean = getCleanWhatsAppDigits();

  return (
    <>
      <SeoHead
        title="Contact Maruti Sales & Service | Master Key Air Coolers, Bharuch"
        description="Visit or contact Maruti Sales & Service in Bharuch, Gujarat for Master Key air coolers, product quotes, and dealer support."
        keywords="Maruti Sales and Service Bharuch, Master Key cooler Bharuch, air cooler shop in Bharuch"
        canonicalPath="/contact"
        schemas={[
          buildLocalBusinessSchema(),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact Us', path: '/contact' },
          ]),
        ]}
      />

      <section className="border-b border-slate-200 bg-gradient-to-b from-[#EAF7FF]/75 to-white py-10">
        <Container>
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Contact Us' }]} />
          <h1 className="text-3xl font-extrabold tracking-tight text-[#071526] sm:text-5xl">
            Contact Us
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            Connect with {BUSINESS_CONFIG.companyName} in Bharuch, Gujarat for product enquiries,
            quotes, and support.
          </p>
        </Container>
      </section>

      <section className="bg-[#F5F7FA] py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-wider text-[#082B78] uppercase">
                  Business Address
                </p>
                <h2 className="mt-1 text-xl font-bold text-[#071526]">
                  {BUSINESS_CONFIG.companyName}
                </h2>
                <p className="text-xs font-medium text-slate-500">
                  Associated with {BUSINESS_CONFIG.brandName} — {BUSINESS_CONFIG.tagline}
                </p>

                <div className="mt-5 space-y-4 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#082B78]" />
                    <address className="not-italic leading-relaxed">
                      {BUSINESS_CONFIG.address.fullAddress}
                    </address>
                  </div>

                  {contactNumber && (
                    <a
                      href={`tel:${contactNumber}`}
                      onClick={() => trackEvent('phone_click', { location: 'contact' })}
                      className="flex items-center gap-3 font-medium text-[#082B78] hover:underline"
                    >
                      <Phone className="h-5 w-5 shrink-0" />
                      <span>{contactNumber}</span>
                    </a>
                  )}

                  {enquiryEmail && (
                    <a
                      href={`mailto:${enquiryEmail}`}
                      className="flex items-center gap-3 font-medium text-[#082B78] hover:underline"
                    >
                      <Mail className="h-5 w-5 shrink-0" />
                      <span>{enquiryEmail}</span>
                    </a>
                  )}

                  {businessHours && (
                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#082B78]" />
                      <span>{businessHours}</span>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={BUSINESS_CONFIG.maps.placeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('directions_click', { location: 'contact' })}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#082B78] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#06205a]"
                  >
                    Get Directions <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  {isWhatsAppConfigured() && whatsappClean && (
                    <a
                      href={`https://wa.me/${whatsappClean}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('whatsapp_click', { location: 'contact' })}
                      className="inline-flex items-center gap-2 rounded-xl border border-emerald-600 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      WhatsApp Enquiry
                    </a>
                  )}
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
                <iframe
                  title="Google Maps location for Maruti Sales & Service, Bharuch"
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

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
              <h2 className="text-2xl font-bold text-[#071526]">Send an Enquiry</h2>
              <p className="mt-1 mb-6 text-sm text-slate-600">
                Ask about a Master Key air cooler model, local availability in Bharuch, or bulk
                requirements.
              </p>
              <EnquiryForm formType="contact" enquirySource="Contact Page" />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
