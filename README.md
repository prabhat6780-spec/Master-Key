# Master Key Air Coolers — Official Web Application

Production-ready React 19 (JavaScript + JSX), Vite, and Tailwind CSS web application for **Master Key — The Coolest Wind**, associated with **Maruti Sales & Service**, Bharuch, Gujarat, India.

## Tech Stack

- **Frontend:** React 19 (JavaScript / JSX), React Router 7, Tailwind CSS v4, Framer Motion, Lucide React, React Hook Form
- **Enquiry Channels:** Configurable **WhatsApp** (`https://wa.me/...`) and **EmailJS** (`@emailjs/browser`) integrations — zero custom backend dependency
- **Build & Pre-rendering:** Vite 6 client bundle + Vite SSR bundle (`src/entry-server.jsx`) + static route pre-rendering (`scripts/prerender.mjs`)
- **SEO & Sitemaps:** React 19 head metadata management (`src/components/seo/SeoHead.jsx`), JSON-LD structured data (`src/utils/seoSchemas.js`), automated `sitemap.xml`, `image-sitemap.xml`, and `robots.txt` (`scripts/generate-sitemaps.mjs`)
- **Code Quality:** ESLint 9 + Prettier 3 + Node built-in test runner

## Installation

```bash
npm install
cp .env.example .env
```

## Development

```bash
npm run dev
```

## Production Build & Static Pre-Rendering

```bash
npm run build
```

Executes in order:
1. `vite build` — builds client bundles into `dist/client` with route-based code splitting.
2. `vite build --ssr src/entry-server.jsx --outDir dist/server` — builds the SSR renderer.
3. `node scripts/prerender.mjs` — pre-renders 33 public routes + `404.html` into static HTML with unique metadata and JSON-LD.
4. `node scripts/generate-sitemaps.mjs` — generates `dist/client/sitemap.xml`, `dist/client/image-sitemap.xml`, and `dist/client/robots.txt`.

Preview locally:

```bash
npm run preview
```

## Product Data & Future CMS Integration

- UI components consume `src/services/productService.js` (`getProducts`, `getProductBySlug`, `getFeaturedProducts`, `getRelatedProducts`, `getProductsByCategory`, `getHotspotsForProduct`) so a future CMS or REST API can replace `src/data/products.js` without rewriting UI components.
- Optimized `.avif` and `.webp` assets plus the official PDF catalogue live in `public/assets/` (`products/`, `brand/`, `backgrounds/`, `features/`, `catalogue/`).
- Original supplied assets remain untouched in `original-assets/`.
- See `PRODUCT_VERIFICATION_CHECKLIST.md` for catalogue discrepancies and `Hardik 200` branding notes.

## Configuration & Environment Variables

See `.env.example` and `src/config/business.js`:
- `VITE_SITE_URL` — canonical HTTPS domain
- `VITE_BUSINESS_PHONE`, `VITE_BUSINESS_WHATSAPP`, `VITE_BUSINESS_EMAIL`, `VITE_BUSINESS_HOURS` — verified business details (disabled/omitted cleanly until configured)
- `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` — public EmailJS configuration
- `VITE_GOOGLE_MAPS_EMBED_URL`, `VITE_GOOGLE_MAPS_PLACE_URL` — verified Google Maps listing URLs
- `VITE_GA4_MEASUREMENT_ID`, `VITE_GSC_VERIFICATION_TOKEN` — analytics & Search Console verification

## Testing & Linting

```bash
npm run lint
npm run format:check
npm test
```

## Deployment

Deploy `dist/client` to any static host or edge CDN (Vercel via `vercel.json`, Netlify via `netlify.toml`, Cloudflare Pages, or Nginx/Caddy).
