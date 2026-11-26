import { BUSINESS_CONFIG } from '../config/business.js';

export function isWhatsAppConfigured() {
  return BUSINESS_CONFIG.enabledEnquiryMethods.whatsapp;
}

export function getCleanWhatsAppDigits() {
  return (BUSINESS_CONFIG.contact.whatsappNumber || '').replace(/[^\d]/g, '');
}

export function validateWhatsAppPayload(data) {
  const fullName = String(data.fullName || '').trim();
  const city = String(data.city || '').trim();
  const phone = String(data.phone || '').trim();

  if (fullName.length < 2) {
    return { valid: false, error: 'Please enter your full name.' };
  }
  if (!/^[+\d\s-]{10,15}$/.test(phone)) {
    return { valid: false, error: 'Please enter a valid 10 to 15 digit mobile number.' };
  }
  if (city.length < 2) {
    return { valid: false, error: 'Please enter your city or town.' };
  }
  if (!data.consent) {
    return { valid: false, error: 'Please accept the privacy consent checkbox first.' };
  }
  return { valid: true };
}

export function formatWhatsAppEnquiryMessage(data) {
  const lines = [
    `Hello ${BUSINESS_CONFIG.companyName} (${BUSINESS_CONFIG.brandName}),`,
    '',
    `I would like to submit an enquiry:`,
    `- Name: ${String(data.fullName || '').trim()}`,
    `- Mobile: ${String(data.phone || '').trim()}`,
    `- City / Town: ${String(data.city || '').trim()}`,
  ];

  if (data.email && String(data.email).trim()) {
    lines.push(`- Email: ${String(data.email).trim()}`);
  }
  if (data.businessName && String(data.businessName).trim()) {
    lines.push(
      `- Business: ${String(data.businessName).trim()} (${data.businessType || 'Partner'})`
    );
  }
  if (data.state && String(data.state).trim()) {
    lines.push(
      `- State / PIN: ${String(data.state).trim()} ${data.pinCode ? `- ${data.pinCode}` : ''}`
    );
  }
  if (data.selectedModelLabel && String(data.selectedModelLabel).trim()) {
    lines.push(`- Selected Cooler Model(s): ${String(data.selectedModelLabel).trim()}`);
  }
  if (data.message && String(data.message).trim()) {
    lines.push(`- Enquiry Details: ${String(data.message).trim()}`);
  }
  lines.push(`- Enquiry Source: ${data.enquirySource || 'Website'}`);
  return lines.join('\n');
}

export function buildWhatsAppEnquiryUrl(data) {
  const digits = getCleanWhatsAppDigits();
  if (!digits) return null;
  const formattedMessage = formatWhatsAppEnquiryMessage(data);
  return `https://wa.me/${digits}?text=${encodeURIComponent(formattedMessage)}`;
}

export function openWhatsAppEnquiry(data) {
  if (!isWhatsAppConfigured()) {
    return {
      ok: false,
      error:
        'WhatsApp enquiry is not yet active because a verified business WhatsApp number has not been configured.',
    };
  }
  const validation = validateWhatsAppPayload(data);
  if (!validation.valid) {
    return { ok: false, error: validation.error };
  }
  const url = buildWhatsAppEnquiryUrl(data);
  if (!url) {
    return { ok: false, error: 'Unable to construct WhatsApp link.' };
  }
  window.open(url, '_blank', 'noopener,noreferrer');
  return {
    ok: true,
    url,
    message:
      'WhatsApp has opened with your formatted enquiry details. Please review and press Send in WhatsApp to deliver your message to Maruti Sales & Service.',
  };
}
