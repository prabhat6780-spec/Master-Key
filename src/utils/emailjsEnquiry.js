import emailjs from '@emailjs/browser';
import { BUSINESS_CONFIG } from '../config/business.js';

let lastSubmissionHash = '';
let lastSubmissionTime = 0;

export function isEmailJsConfigured() {
  return BUSINESS_CONFIG.enabledEnquiryMethods.emailjs;
}

export async function sendEmailJsEnquiry(data) {
  if (!isEmailJsConfigured()) {
    return {
      ok: false,
      error:
        'Email enquiry is currently disabled because EmailJS public configuration has not been supplied.',
    };
  }

  // Honeypot check
  if (data.website && String(data.website).trim() !== '') {
    return { ok: false, error: 'Spam check triggered.' };
  }

  // Rapid bot submission check (< 1.2s)
  if (typeof data.formOpenedAt === 'number' && Date.now() - data.formOpenedAt < 1200) {
    return { ok: false, error: 'Please wait a moment before submitting.' };
  }

  // Duplicate submission prevention (30s window for identical payload)
  const payloadHash = JSON.stringify({
    fullName: data.fullName,
    phone: data.phone,
    email: data.email,
    selectedModelLabel: data.selectedModelLabel,
    message: data.message,
  });

  if (payloadHash === lastSubmissionHash && Date.now() - lastSubmissionTime < 30000) {
    return {
      ok: false,
      error: 'This enquiry was just submitted. Please wait 30 seconds before sending again.',
    };
  }

  const templateParams = {
    to_email: BUSINESS_CONFIG.contact.enquiryEmail || '',
    company_name: BUSINESS_CONFIG.companyName,
    brand_name: BUSINESS_CONFIG.brandName,
    from_name: String(data.fullName || '').trim(),
    from_phone: String(data.phone || '').trim(),
    from_email: String(data.email || '').trim() || 'Not provided',
    city: String(data.city || '').trim(),
    state: String(data.state || '').trim(),
    pin_code: String(data.pinCode || '').trim(),
    business_name: String(data.businessName || '').trim(),
    business_type: String(data.businessType || '').trim(),
    selected_model: String(data.selectedModelLabel || 'General Enquiry').trim(),
    enquiry_source: String(data.enquirySource || 'Website').trim(),
    message: String(data.message || '').trim(),
  };

  try {
    const response = await emailjs.send(
      BUSINESS_CONFIG.emailjs.serviceId,
      BUSINESS_CONFIG.emailjs.templateId,
      templateParams,
      { publicKey: BUSINESS_CONFIG.emailjs.publicKey }
    );

    if (response.status !== 200) {
      return {
        ok: false,
        error: 'Email service returned an unexpected status. Please try again or use WhatsApp.',
      };
    }

    lastSubmissionHash = payloadHash;
    lastSubmissionTime = Date.now();

    return {
      ok: true,
      message:
        'Your email enquiry has been sent successfully. Maruti Sales & Service will review and reply shortly.',
    };
  } catch (err) {
    return {
      ok: false,
      error:
        err?.text ||
        err?.message ||
        'Unable to send email right now. Please check your connection and try again.',
    };
  }
}
