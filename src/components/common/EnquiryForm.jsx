import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Info,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { getProductBySlug, getProducts } from '../../services/productService';
import {
  formatWhatsAppEnquiryMessage,
  isWhatsAppConfigured,
  openWhatsAppEnquiry,
} from '../../utils/whatsappEnquiry';
import { isEmailJsConfigured, sendEmailJsEnquiry } from '../../utils/emailjsEnquiry';
import { trackEvent } from '../../utils/analytics';

export default function EnquiryForm({
  formType = 'contact',
  enquirySource = 'Website',
  initialProductSlug = '',
  initialSelectedModels = [],
  showBusinessFields = false,
  showProductSelection = true,
  compact = false,
}) {
  const products = getProducts();
  const whatsappEnabled = isWhatsAppConfigured();
  const emailJsEnabled = isEmailJsConfigured();
  const emailMailtoEnabled = BUSINESS_CONFIG.enabledEnquiryMethods.emailMailto;
  const phoneEnabled = BUSINESS_CONFIG.enabledEnquiryMethods.phone;
  const hasAnyDirectChannel =
    whatsappEnabled || emailJsEnabled || emailMailtoEnabled || phoneEnabled;

  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [sendingEmail, setSendingEmail] = useState(false);
  const [formOpenedAt] = useState(() => Date.now());
  const [spamCheckInput, setSpamCheckInput] = useState('');

  const defaultSelectedModel = useMemo(() => {
    if (initialProductSlug) return initialProductSlug;
    if (initialSelectedModels.length === 1) return initialSelectedModels[0];
    return '';
  }, [initialProductSlug, initialSelectedModels]);

  const {
    register,
    trigger,
    getValues,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: '',
      businessName: '',
      phone: '',
      email: '',
      city: '',
      state: 'Gujarat',
      pinCode: '',
      businessType: 'Retailer',
      productSlug: defaultSelectedModel,
      interestedProducts: initialSelectedModels.map(
        (slug) => getProductBySlug(slug)?.modelNumber || slug
      ),
      message:
        initialSelectedModels.length > 1
          ? `Interested in comparing / quoting: ${initialSelectedModels
              .map((s) => getProductBySlug(s)?.modelNumber || s)
              .join(', ')}.`
          : '',
      consent: false,
      website: '',
    },
  });

  useEffect(() => {
    if (initialProductSlug) {
      setValue('productSlug', initialProductSlug);
    }
  }, [initialProductSlug, setValue]);

  const buildPayload = () => {
    const values = getValues();
    let selectedModelLabel = 'General Enquiry';
    if (
      showBusinessFields &&
      Array.isArray(values.interestedProducts) &&
      values.interestedProducts.length > 0
    ) {
      selectedModelLabel = values.interestedProducts.join(', ');
    } else if (values.productSlug) {
      const p = getProductBySlug(values.productSlug);
      selectedModelLabel = p ? p.name : values.productSlug;
    } else if (initialSelectedModels.length > 0) {
      selectedModelLabel = initialSelectedModels
        .map((s) => getProductBySlug(s)?.modelNumber || s)
        .join(', ');
    }

    return {
      ...values,
      selectedModelLabel,
      enquirySource,
      formType,
      formOpenedAt,
    };
  };

  const handleWhatsAppSubmit = async () => {
    setStatus({ type: 'idle', message: '' });
    const fieldsToValidate = ['fullName', 'phone', 'city', 'consent'];
    if (showBusinessFields) {
      fieldsToValidate.push('businessName', 'state', 'pinCode');
    }
    const ok = await trigger(fieldsToValidate);
    if (!ok) return;

    const result = openWhatsAppEnquiry(buildPayload());
    if (!result.ok) {
      setStatus({ type: 'error', message: result.error });
      return;
    }
    trackEvent('whatsapp_enquiry_opened', {
      form_type: formType,
      source: enquirySource,
    });
    setStatus({ type: 'info', message: result.message });
  };

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'idle', message: '' });

    if (emailJsEnabled) {
      if (String(spamCheckInput).trim() !== '7') {
        setStatus({
          type: 'error',
          message: 'Please answer the anti-spam check (3 + 4 = 7) before sending via email.',
        });
        return;
      }

      const ok = await trigger();
      if (!ok) return;

      setSendingEmail(true);
      const result = await sendEmailJsEnquiry(buildPayload());
      setSendingEmail(false);

      if (!result.ok) {
        setStatus({ type: 'error', message: result.error });
        return;
      }

      trackEvent(`${formType}_email_submitted`, {
        source: enquirySource,
      });
      setStatus({ type: 'success', message: result.message });
      reset();
      setSpamCheckInput('');
      return;
    }

    if (emailMailtoEnabled && BUSINESS_CONFIG.contact.enquiryEmail) {
      const ok = await trigger(['fullName', 'phone', 'city', 'consent', 'message']);
      if (!ok) return;
      const payload = buildPayload();
      const subject = `Master Key Enquiry — ${payload.selectedModelLabel} (${payload.city || 'Bharuch'})`;
      const body = formatWhatsAppEnquiryMessage(payload);
      const mailtoUrl = `mailto:${BUSINESS_CONFIG.contact.enquiryEmail}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      trackEvent(`${formType}_mailto_opened`, { source: enquirySource });
      setStatus({
        type: 'info',
        message: 'Your email client has been opened with your prepared Master Key enquiry.',
      });
    }
  };

  return (
    <form onSubmit={handleEmailSubmit} className="space-y-4" noValidate>
      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register('website')}
      />

      {status.type === 'success' && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <p>{status.message}</p>
        </div>
      )}

      {status.type === 'info' && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-[#082B78]/20 bg-[#EAF7FF] p-4 text-sm text-[#071526]"
        >
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#082B78]" />
          <p>{status.message}</p>
        </div>
      )}

      {status.type === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C8102E]" />
          <p>{status.message}</p>
        </div>
      )}

      <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <div className="min-w-0">
          <label
            htmlFor={`${formType}-fullName`}
            className="block text-sm font-medium text-[#071526]"
          >
            Full Name <span className="text-[#C8102E]">*</span>
          </label>
          <input
            id={`${formType}-fullName`}
            type="text"
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base text-[#071526] focus:border-[#082B78] focus:outline-none sm:text-sm"
            placeholder="Your full name"
            {...register('fullName', {
              required: 'Full name is required',
              minLength: { value: 2, message: 'Enter at least 2 characters' },
            })}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-[#C8102E]">{errors.fullName.message}</p>
          )}
        </div>

        {showBusinessFields ? (
          <div className="min-w-0">
            <label
              htmlFor={`${formType}-businessName`}
              className="block text-sm font-medium text-[#071526]"
            >
              Business / Firm Name <span className="text-[#C8102E]">*</span>
            </label>
            <input
              id={`${formType}-businessName`}
              type="text"
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base text-[#071526] focus:border-[#082B78] focus:outline-none sm:text-sm"
              placeholder="Shop or firm name"
              {...register('businessName', {
                required: 'Business name is required',
                minLength: { value: 2, message: 'Enter a valid business name' },
              })}
            />
            {errors.businessName && (
              <p className="mt-1 text-xs text-[#C8102E]">{errors.businessName.message}</p>
            )}
          </div>
        ) : (
          <div className="min-w-0">
            <label
              htmlFor={`${formType}-city`}
              className="block text-sm font-medium text-[#071526]"
            >
              City / Town <span className="text-[#C8102E]">*</span>
            </label>
            <input
              id={`${formType}-city`}
              type="text"
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base text-[#071526] focus:border-[#082B78] focus:outline-none sm:text-sm"
              placeholder="e.g., Bharuch"
              {...register('city', { required: 'City or town is required' })}
            />
            {errors.city && <p className="mt-1 text-xs text-[#C8102E]">{errors.city.message}</p>}
          </div>
        )}
      </div>

      <div className={`grid grid-cols-1 gap-4 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <div className="min-w-0">
          <label htmlFor={`${formType}-phone`} className="block text-sm font-medium text-[#071526]">
            Mobile Number <span className="text-[#C8102E]">*</span>
          </label>
          <input
            id={`${formType}-phone`}
            type="tel"
            inputMode="tel"
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base text-[#071526] focus:border-[#082B78] focus:outline-none sm:text-sm"
            placeholder="+91 98XXXXXXXX"
            {...register('phone', {
              required: 'Mobile number is required',
              pattern: {
                value: /^[+\d\s-]{10,15}$/,
                message: 'Enter a valid 10 to 15 digit phone number',
              },
            })}
          />
          {errors.phone && <p className="mt-1 text-xs text-[#C8102E]">{errors.phone.message}</p>}
        </div>

        <div className="min-w-0">
          <label htmlFor={`${formType}-email`} className="block text-sm font-medium text-[#071526]">
            Email Address {showBusinessFields && <span className="text-[#C8102E]">*</span>}
          </label>
          <input
            id={`${formType}-email`}
            type="email"
            inputMode="email"
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base text-[#071526] focus:border-[#082B78] focus:outline-none sm:text-sm"
            placeholder="you@example.com"
            {...register('email', {
              required: showBusinessFields ? 'Email address is required' : false,
              pattern: {
                value: /^$|^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email address',
              },
            })}
          />
          {errors.email && <p className="mt-1 text-xs text-[#C8102E]">{errors.email.message}</p>}
        </div>
      </div>

      {showBusinessFields && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="min-w-0">
              <label
                htmlFor={`${formType}-dealerCity`}
                className="block text-sm font-medium text-[#071526]"
              >
                City <span className="text-[#C8102E]">*</span>
              </label>
              <input
                id={`${formType}-dealerCity`}
                type="text"
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base text-[#071526] focus:border-[#082B78] focus:outline-none sm:text-sm"
                placeholder="Bharuch"
                {...register('city', { required: 'City is required' })}
              />
              {errors.city && <p className="mt-1 text-xs text-[#C8102E]">{errors.city.message}</p>}
            </div>

            <div className="min-w-0">
              <label
                htmlFor={`${formType}-state`}
                className="block text-sm font-medium text-[#071526]"
              >
                State <span className="text-[#C8102E]">*</span>
              </label>
              <input
                id={`${formType}-state`}
                type="text"
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base text-[#071526] focus:border-[#082B78] focus:outline-none sm:text-sm"
                {...register('state', { required: 'State is required' })}
              />
              {errors.state && (
                <p className="mt-1 text-xs text-[#C8102E]">{errors.state.message}</p>
              )}
            </div>

            <div className="min-w-0">
              <label
                htmlFor={`${formType}-pinCode`}
                className="block text-sm font-medium text-[#071526]"
              >
                PIN Code <span className="text-[#C8102E]">*</span>
              </label>
              <input
                id={`${formType}-pinCode`}
                type="text"
                inputMode="numeric"
                maxLength={6}
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base text-[#071526] focus:border-[#082B78] focus:outline-none sm:text-sm"
                placeholder="392001"
                {...register('pinCode', {
                  required: 'PIN code is required',
                  pattern: { value: /^\d{6}$/, message: 'Enter a valid 6-digit PIN code' },
                })}
              />
              {errors.pinCode && (
                <p className="mt-1 text-xs text-[#C8102E]">{errors.pinCode.message}</p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor={`${formType}-businessType`}
              className="block text-sm font-medium text-[#071526]"
            >
              Business Type
            </label>
            <select
              id={`${formType}-businessType`}
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-[#071526] focus:border-[#082B78] focus:outline-none sm:text-sm"
              {...register('businessType')}
            >
              <option value="Retailer">Electronics / Appliance Retailer</option>
              <option value="Distributor">Wholesale Distributor</option>
              <option value="Dealer">Regional Dealer</option>
              <option value="Institutional">Commercial / Institutional Buyer</option>
            </select>
          </div>

          <div>
            <p className="block text-sm font-medium text-[#071526]">Interested Product Models</p>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {products.map((p) => (
                <label
                  key={p.slug}
                  className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-[#071526] hover:bg-[#F5F7FA]"
                >
                  <input
                    type="checkbox"
                    value={p.modelNumber}
                    className="h-4 w-4 rounded border-slate-300 text-[#082B78]"
                    {...register('interestedProducts')}
                  />
                  <span>{p.modelNumber}</span>
                </label>
              ))}
            </div>
          </div>
        </>
      )}

      {showProductSelection && !showBusinessFields && (
        <div>
          <label
            htmlFor={`${formType}-productSlug`}
            className="block text-sm font-medium text-[#071526]"
          >
            Air Cooler Model
          </label>
          <select
            id={`${formType}-productSlug`}
            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-[#071526] focus:border-[#082B78] focus:outline-none sm:text-sm"
            {...register('productSlug')}
          >
            <option value="">General Enquiry / Recommendation</option>
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name} ({p.advertisedCapacity}L Class · {p.fanSize || `${p.fanSizeInches}"`} Fan)
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label htmlFor={`${formType}-message`} className="block text-sm font-medium text-[#071526]">
          Enquiry Details <span className="text-[#C8102E]">*</span>
        </label>
        <textarea
          id={`${formType}-message`}
          rows={compact ? 3 : 4}
          className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-base text-[#071526] focus:border-[#082B78] focus:outline-none sm:text-sm"
          placeholder="Share room or shop usage, quantity, or questions..."
          {...register('message', {
            required: 'Please include brief details about your enquiry',
            minLength: { value: 6, message: 'Please enter at least 6 characters' },
          })}
        />
        {errors.message && <p className="mt-1 text-xs text-[#C8102E]">{errors.message.message}</p>}
      </div>

      {/* Anti-spam challenge for EmailJS */}
      {emailJsEnabled && (
        <div>
          <label
            htmlFor={`${formType}-spam-check`}
            className="block text-xs font-semibold text-[#1E2126]"
          >
            Spam Verification (For Email Submission): What is 3 + 4?
          </label>
          <input
            id={`${formType}-spam-check`}
            type="text"
            inputMode="numeric"
            value={spamCheckInput}
            onChange={(e) => setSpamCheckInput(e.target.value)}
            placeholder="Enter 7"
            className="mt-1 min-h-[44px] w-36 rounded-lg border border-slate-300 px-3 py-1.5 text-base text-[#1E2126] focus:border-[#082B78] focus:outline-none sm:text-sm"
          />
        </div>
      )}

      <div className="flex items-start gap-3 pt-1">
        <input
          id={`${formType}-consent`}
          type="checkbox"
          className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 text-[#082B78] focus:ring-[#082B78]"
          {...register('consent', {
            required: 'Privacy consent is required to proceed',
          })}
        />
        <label htmlFor={`${formType}-consent`} className="text-xs leading-relaxed text-slate-600">
          I agree that Maruti Sales & Service may use these details to reply to my Master Key
          enquiry under the{' '}
          <a href="/privacy-policy" className="font-semibold text-[#082B78] underline">
            Privacy Policy
          </a>
          .
        </label>
      </div>
      {errors.consent && <p className="text-xs text-[#C8102E]">{errors.consent.message}</p>}

      {/* Verified Contact Action Buttons Only */}
      {hasAnyDirectChannel ? (
        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
          {whatsappEnabled && (
            <button
              type="button"
              onClick={handleWhatsAppSubmit}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Send via WhatsApp</span>
            </button>
          )}

          {phoneEnabled && (
            <a
              href={`tel:${BUSINESS_CONFIG.contact.contactNumber}`}
              onClick={() => trackEvent('phone_click', { source: enquirySource })}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#082B78]/30 bg-white px-5 py-3 text-sm font-semibold text-[#082B78] transition hover:bg-[#EAF7FF]"
            >
              <Phone className="h-4 w-4" />
              <span>Call Now</span>
            </a>
          )}

          {(emailJsEnabled || emailMailtoEnabled) && (
            <button
              type="submit"
              disabled={sendingEmail}
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#082B78] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#06205a] disabled:opacity-60"
            >
              {sendingEmail ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending Email...</span>
                </>
              ) : (
                <>
                  <Mail className="h-4 w-4" />
                  <span>Send via Email</span>
                </>
              )}
            </button>
          )}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#E5E0D9] bg-[#FAF9F7] p-4 text-xs leading-relaxed text-[#4A5058]">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#082B78]" />
            <div>
              <p className="font-semibold text-[#1E2126]">
                Visit {BUSINESS_CONFIG.companyName} in Bharuch
              </p>
              <p className="mt-1">{BUSINESS_CONFIG.address.fullAddress}</p>
              <p className="mt-1.5 text-slate-500">
                Direct WhatsApp, phone, and email channels appear here once verified business
                contact credentials are configured.
              </p>
              <a
                href={BUSINESS_CONFIG.maps.placeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('directions_click', { location: 'enquiry_form' })}
                className="mt-2.5 inline-flex items-center gap-1.5 font-semibold text-[#082B78] hover:underline"
              >
                <span>Open Showroom Directions on Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
