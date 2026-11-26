import { createContext, useContext } from 'react';
import { BUSINESS_CONFIG, SITE_URL } from '../../config/business';

/**
 * Collects head tags during server-side rendering / static pre-rendering,
 * and relies on React 19 native <title>, <meta>, <link>, <script> hoisting in the browser.
 */
export const HeadContext = createContext(null);

function escapeAttr(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function serializeHeadTags(headCollector) {
  if (!headCollector) return '';
  const tags = [];
  if (headCollector.title) {
    tags.push(`<title>${escapeAttr(headCollector.title)}</title>`);
  }
  for (const meta of headCollector.metas || []) {
    const attrs = Object.entries(meta)
      .filter(([, v]) => Boolean(v))
      .map(([k, v]) => `${k}="${escapeAttr(v)}"`)
      .join(' ');
    if (attrs) tags.push(`<meta ${attrs} />`);
  }
  for (const link of headCollector.links || []) {
    const attrs = Object.entries(link)
      .filter(([, v]) => Boolean(v))
      .map(([k, v]) => `${k}="${escapeAttr(v)}"`)
      .join(' ');
    if (attrs) tags.push(`<link ${attrs} />`);
  }
  for (const schema of headCollector.schemas || []) {
    tags.push(
      `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`
    );
  }
  return tags.join('\n    ');
}

export default function SeoHead({
  title,
  description,
  canonicalPath = '/',
  keywords = '',
  image = '/assets/brand/master-key-logo.webp',
  type = 'website',
  noindex = false,
  schemas = [],
}) {
  const headCollector = useContext(HeadContext);
  const fullTitle =
    title || `${BUSINESS_CONFIG.brandName} Air Coolers | ${BUSINESS_CONFIG.tagline}`;
  const canonicalUrl = `${SITE_URL}${canonicalPath === '/' ? '' : canonicalPath}`;
  const ogImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;
  const robots = noindex ? 'noindex, follow' : 'index, follow';

  const metas = [
    { name: 'description', content: description },
    keywords ? { name: 'keywords', content: keywords } : null,
    { name: 'robots', content: robots },
    BUSINESS_CONFIG.analytics.gscVerificationToken
      ? {
          name: 'google-site-verification',
          content: BUSINESS_CONFIG.analytics.gscVerificationToken,
        }
      : null,
    { property: 'og:type', content: type },
    { property: 'og:title', content: fullTitle },
    { property: 'og:description', content: description },
    { property: 'og:url', content: canonicalUrl },
    {
      property: 'og:site_name',
      content: `${BUSINESS_CONFIG.brandName} — ${BUSINESS_CONFIG.companyName}`,
    },
    { property: 'og:image', content: ogImage },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: fullTitle },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: ogImage },
  ].filter(Boolean);

  const links = [{ rel: 'canonical', href: canonicalUrl }];

  if (headCollector) {
    headCollector.title = fullTitle;
    headCollector.metas = metas;
    headCollector.links = links;
    headCollector.schemas = schemas;
  }

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={robots} />
      {BUSINESS_CONFIG.analytics.gscVerificationToken && (
        <meta
          name="google-site-verification"
          content={BUSINESS_CONFIG.analytics.gscVerificationToken}
        />
      )}
      <link rel="canonical" href={canonicalUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta
        property="og:site_name"
        content={`${BUSINESS_CONFIG.brandName} — ${BUSINESS_CONFIG.companyName}`}
      />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      {schemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
