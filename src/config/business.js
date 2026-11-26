const getEnv = (key, fallback = '') => {
  if (typeof import.meta !== 'undefined' && import.meta.env && key in import.meta.env) {
    return import.meta.env[key] || fallback;
  }
  if (
    typeof globalThis !== 'undefined' &&
    globalThis.process?.env &&
    key in globalThis.process.env
  ) {
    return globalThis.process.env[key] || fallback;
  }
  return fallback;
};

export const SITE_URL = getEnv('VITE_SITE_URL', 'https://masterkeycoolers.example.com').replace(
  /\/$/,
  ''
);

const contactNumber = getEnv('VITE_BUSINESS_PHONE', '').trim();
const whatsappNumber = getEnv('VITE_BUSINESS_WHATSAPP', '').trim();
const enquiryEmail = getEnv('VITE_BUSINESS_EMAIL', '').trim();
const businessHours = getEnv('VITE_BUSINESS_HOURS', '').trim();

const emailjsServiceId = getEnv('VITE_EMAILJS_SERVICE_ID', '').trim();
const emailjsTemplateId = getEnv('VITE_EMAILJS_TEMPLATE_ID', '').trim();
const emailjsPublicKey = getEnv('VITE_EMAILJS_PUBLIC_KEY', '').trim();

export const BUSINESS_CONFIG = {
  brandName: 'Master Key',
  tagline: 'The Coolest Wind',
  companyName: 'Maruti Sales & Service',
  industry: 'Air coolers, cooling appliances and electronics',
  address: {
    line1: 'Sami Basement, Shop No. 3, Sethana Plaza Complex',
    line2: 'Railway Station Road, near HP Petrol Pump, Moficer Jin Compound',
    city: 'Bharuch',
    state: 'Gujarat',
    postalCode: '392001',
    country: 'India',
    countryCode: 'IN',
    fullAddress:
      'Sami Basement, Shop No. 3, Sethana Plaza Complex, Railway Station Road, near HP Petrol Pump, Moficer Jin Compound, Bharuch, Gujarat 392001, India',
  },
  messaging: {
    heroHeadlineLine1: 'Cooler Tomorrow.',
    heroHeadlineLine2: 'Brighter Together.',
    heroSupport:
      'Discover the Master Key range of air coolers, designed to bring refreshing comfort to your everyday spaces.',
    brandStatements: [
      'Cooler Tomorrow. Brighter Together.',
      'Designed for a Cooler Life.',
      'Cooling a Better Tomorrow.',
      'Stay Cool. Live Better.',
      'Breathe Better.',
      'Cooler Today. Brighter Tomorrow.',
    ],
  },
  catalogue: {
    pdfPath: '/assets/catalogue/master-key-air-cooler-catalogue.pdf',
    fileName: 'Master-Key-Air-Cooler-Catalogue.pdf',
    label: 'Download Catalogue',
  },
  contact: {
    phone: contactNumber,
    contactNumber,
    whatsapp: whatsappNumber,
    whatsappNumber,
    email: enquiryEmail,
    enquiryEmail,
    businessHours,
  },
  emailjs: {
    serviceId: emailjsServiceId,
    templateId: emailjsTemplateId,
    publicKey: emailjsPublicKey,
  },
  enabledEnquiryMethods: {
    whatsapp: Boolean(whatsappNumber.replace(/[^\d]/g, '')),
    emailjs: Boolean(emailjsServiceId && emailjsTemplateId && emailjsPublicKey),
    emailMailto: Boolean(enquiryEmail),
    phone: Boolean(contactNumber),
  },
  maps: {
    embedUrl: getEnv('VITE_GOOGLE_MAPS_EMBED_URL', ''),
    placeUrl: getEnv(
      'VITE_GOOGLE_MAPS_PLACE_URL',
      'https://www.google.com/maps/search/?api=1&query=Sethana+Plaza+Complex+Railway+Station+Road+Moficer+Jin+Compound+Bharuch+Gujarat+392001'
    ),
    fallbackEmbedQuery:
      'Sethana+Plaza+Complex+Railway+Station+Road+Moficer+Jin+Compound+Bharuch+Gujarat+392001',
  },
  social: [
    // Add verified social links here before launch:
    // { name: 'Instagram', url: 'https://instagram.com/...' }
  ],
  warranty: {
    verifiedTermsAvailable: false,
    note: 'Official model-specific warranty terms and service commitments are confirmed directly by Maruti Sales & Service at the time of purchase or enquiry.',
  },
  analytics: {
    ga4MeasurementId: getEnv('VITE_GA4_MEASUREMENT_ID', ''),
    gscVerificationToken: getEnv('VITE_GSC_VERIFICATION_TOKEN', ''),
  },
};
