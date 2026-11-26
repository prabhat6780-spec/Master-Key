import { BUSINESS_CONFIG } from '../config/business';

/**
 * Privacy-respecting analytics dispatcher for Google Analytics 4.
 * Only transmits events when a real GA4 measurement ID is configured.
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  const measurementId = BUSINESS_CONFIG.analytics.ga4MeasurementId;
  if (!measurementId) return;

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: eventName, ...params });
  }
}

export function initAnalytics() {
  if (typeof window === 'undefined') return;
  const id = BUSINESS_CONFIG.analytics.ga4MeasurementId;
  if (!id || document.getElementById('mk-ga4-script')) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', id, { anonymize_ip: true });

  const script = document.createElement('script');
  script.id = 'mk-ga4-script';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}
