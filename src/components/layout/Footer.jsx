import { Link } from 'react-router-dom';
import { Download, MapPin, Phone, Mail, ExternalLink } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { CAPACITY_GROUPS } from '../../data/navigation';
import { trackEvent } from '../../utils/analytics';
import Container from './Container';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#082B78]/30 bg-[#071526] pb-[calc(5.5rem+env(safe-area-inset-bottom))] text-slate-200 md:pb-0">
      <Container className="py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block rounded-xl bg-white px-4 py-2.5">
              <img
                src="/assets/brand/master-key-logo-480.webp"
                alt="Master Key — The Coolest Wind"
                width={156}
                height={57}
                loading="lazy"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              {BUSINESS_CONFIG.brandName} — {BUSINESS_CONFIG.tagline}. Evaporative air coolers
              engineered for refreshing comfort across homes, offices, shops, and commercial spaces,
              associated with {BUSINESS_CONFIG.companyName}.
            </p>
            <div className="mt-5">
              <a
                href={BUSINESS_CONFIG.catalogue.pdfPath}
                download={BUSINESS_CONFIG.catalogue.fileName}
                onClick={() => trackEvent('catalogue_download', { source: 'footer' })}
                className="inline-flex items-center gap-2 rounded-xl border border-[#EAF7FF]/25 bg-[#082B78] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0b389b]"
              >
                <Download className="h-4 w-4" />
                Download PDF Catalogue
              </a>
            </div>

            {BUSINESS_CONFIG.social.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-3">
                {BUSINESS_CONFIG.social.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-white hover:text-white"
                  >
                    {item.name}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Product Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">Air Coolers</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/air-coolers" className="text-slate-300 transition hover:text-white">
                  All 13 Models
                </Link>
              </li>
              {CAPACITY_GROUPS.map((group) => (
                <li key={group.id}>
                  <Link
                    to={`/air-coolers?capacity=${group.id}`}
                    className="text-slate-300 transition hover:text-white"
                  >
                    {group.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/compare" className="text-slate-300 transition hover:text-white">
                  Compare Coolers
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links & Support */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">
              Explore & Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/cooling-technology"
                  className="text-slate-300 transition hover:text-white"
                >
                  The Science of Cool
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-300 transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/dealer-enquiry" className="text-slate-300 transition hover:text-white">
                  Dealer Enquiry
                </Link>
              </li>
              <li>
                <Link to="/support" className="text-slate-300 transition hover:text-white">
                  Customer Support
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-slate-300 transition hover:text-white">
                  Cooling Guides & Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-300 transition hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Address & Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">
              {BUSINESS_CONFIG.companyName}
            </h3>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#EAF7FF]" />
                <address className="not-italic leading-relaxed">
                  {BUSINESS_CONFIG.address.line1}, {BUSINESS_CONFIG.address.line2},{' '}
                  {BUSINESS_CONFIG.address.city}, {BUSINESS_CONFIG.address.state}{' '}
                  {BUSINESS_CONFIG.address.postalCode}, {BUSINESS_CONFIG.address.country}
                </address>
              </div>

              {BUSINESS_CONFIG.contact.contactNumber && (
                <a
                  href={`tel:${BUSINESS_CONFIG.contact.contactNumber}`}
                  onClick={() => trackEvent('phone_click', { location: 'footer' })}
                  className="flex items-center gap-2.5 text-slate-300 hover:text-white"
                >
                  <Phone className="h-4 w-4 text-[#EAF7FF]" />
                  <span>{BUSINESS_CONFIG.contact.contactNumber}</span>
                </a>
              )}

              {BUSINESS_CONFIG.contact.enquiryEmail && (
                <a
                  href={`mailto:${BUSINESS_CONFIG.contact.enquiryEmail}`}
                  className="flex items-center gap-2.5 text-slate-300 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#EAF7FF]" />
                  <span>{BUSINESS_CONFIG.contact.enquiryEmail}</span>
                </a>
              )}

              <a
                href={BUSINESS_CONFIG.maps.placeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('directions_click', { location: 'footer' })}
                className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#EAF7FF] hover:underline"
              >
                Get Directions on Google Maps <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {BUSINESS_CONFIG.brandName} — {BUSINESS_CONFIG.companyName}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap gap-5">
            <Link to="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white">
              Terms and Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
