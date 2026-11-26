# Master Key — SEO Launch Checklist

Complete each item before pointing production DNS and submitting to Google Search Console.

## 1. Domain, HTTPS & Environment
- [ ] Set `VITE_SITE_URL` in `.env` to the final production HTTPS domain (e.g., `https://www.yourdomain.com`) before running `npm run build` so canonical tags, Open Graph URLs, JSON-LD URLs, `sitemap.xml`, `image-sitemap.xml`, and `robots.txt` reference the live domain.
- [ ] Enforce HTTPS and 301 redirect `http://` -> `https://` and non-canonical host (`www` vs apex) at DNS/reverse-proxy level.
- [ ] Confirm `dist/client/404.html` returns HTTP status `404` on unknown routes.

## 2. Business NAP & Google Maps Verification
- [ ] Verify Name, Address, Phone (NAP) consistency in `src/config/business.js` (`Maruti Sales & Service`, Sethana Plaza Complex, Railway Station Road, Bharuch 392001).
- [ ] Supply verified `VITE_BUSINESS_PHONE`, `VITE_BUSINESS_WHATSAPP`, `VITE_BUSINESS_EMAIL`, and `VITE_BUSINESS_HOURS`.
- [ ] Paste the exact verified Google Maps Business Profile Place URL (`VITE_GOOGLE_MAPS_PLACE_URL`) and official embed iframe URL (`VITE_GOOGLE_MAPS_EMBED_URL`).
- [ ] Add verified social profile URLs to `BUSINESS_CONFIG.social` in `src/config/business.js`.

## 3. Search Console, Analytics & Sitemaps
- [ ] Set `VITE_GSC_VERIFICATION_TOKEN` and verify site ownership in Google Search Console.
- [ ] Submit `/sitemap.xml` and `/image-sitemap.xml` in Google Search Console.
- [ ] Configure `VITE_GA4_MEASUREMENT_ID` with a real GA4 Measurement ID and verify events (`product_view`, `product_compare_add`, `cooler_finder_completed`, `catalogue_download`, `whatsapp_enquiry_opened`, `quote_email_submitted`, `dealer_email_submitted`, `contact_email_submitted`, `directions_click`, `phone_click`, `whatsapp_click`).

## 4. Structured Data & Crawl Validation
- [ ] Validate rendered HTML of `/`, `/air-coolers/sachin-160`, `/blog/how-to-choose-the-right-air-cooler-for-your-home`, and `/contact` using Google Rich Results Test.
- [ ] Confirm `Organization`, `Store` (LocalBusiness), `WebSite`, `Product`, `BreadcrumbList`, and `Article` JSON-LD schemas pass with zero errors and no unverified ratings/prices/offers.
- [ ] Verify filtered `/air-coolers?...` URLs emit `<meta name="robots" content="noindex, follow" />` while `/air-coolers` emits `index, follow`.

## 5. Core Web Vitals & Accessibility Audit
- [ ] Run Lighthouse on production URL for desktop and mobile (target: Performance, SEO 95+, Accessibility 95+, LCP <= 2.5s, CLS <= 0.1).
- [ ] Verify `HeroSection` featured image loads eagerly (`loading="eager"`, `fetchPriority="high"`) and below-fold images lazy load cleanly.
- [ ] Confirm keyboard tab navigation, skip-to-content link, modal focus/Escape closing, and `prefers-reduced-motion` behaviour.
