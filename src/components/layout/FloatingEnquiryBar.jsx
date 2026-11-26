import { Phone, MessageCircle, FileText } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { getCleanWhatsAppDigits, isWhatsAppConfigured } from '../../utils/whatsappEnquiry';
import { trackEvent } from '../../utils/analytics';
import { useQuoteModal } from './Layout';

export default function FloatingEnquiryBar() {
  const { openQuote } = useQuoteModal();
  const hasPhone = BUSINESS_CONFIG.enabledEnquiryMethods.phone;
  const hasWhatsApp = isWhatsAppConfigured();
  const waDigits = getCleanWhatsAppDigits();

  return (
    <>
      {/* Desktop Floating WhatsApp Action (only when verified number is configured) */}
      {hasWhatsApp && (
        <div className="fixed right-6 bottom-6 z-[600] hidden md:block">
          <a
            href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
              `Hello ${BUSINESS_CONFIG.companyName}, I would like information about Master Key air coolers.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'floating_desktop' })}
            aria-label="Chat on WhatsApp with Maruti Sales & Service"
            className="inline-flex items-center gap-2.5 rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-xl transition hover:scale-[1.03] hover:bg-emerald-700"
          >
            <MessageCircle className="h-5 w-5" />
            <span>WhatsApp Enquiry</span>
          </a>
        </div>
      )}

      {/* Mobile Sticky Bottom Action Bar (below z-[1000] overlays, with iOS safe-area support) */}
      <div
        role="region"
        aria-label="Quick mobile enquiry actions"
        className="fixed inset-x-0 bottom-0 z-[600] border-t border-slate-200 bg-white/95 px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(7,21,38,0.08)] backdrop-blur-md md:hidden"
      >
        <div className="mx-auto flex max-w-md items-center gap-2.5">
          {hasPhone && (
            <a
              href={`tel:${BUSINESS_CONFIG.contact.contactNumber}`}
              onClick={() => trackEvent('phone_click', { location: 'mobile_sticky' })}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#071526]"
            >
              <Phone className="h-4 w-4 text-[#082B78]" />
              <span>Call Now</span>
            </a>
          )}

          {hasWhatsApp && (
            <a
              href={`https://wa.me/${waDigits}?text=${encodeURIComponent(
                `Hello ${BUSINESS_CONFIG.companyName}, I would like information about Master Key air coolers.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'mobile_sticky' })}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => openQuote({ source: 'Mobile Sticky Bar' })}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#082B78] px-4 py-2 text-xs font-bold text-white shadow-xs"
          >
            <FileText className="h-4 w-4" />
            <span>Get a Quote</span>
          </button>
        </div>
      </div>
    </>
  );
}
