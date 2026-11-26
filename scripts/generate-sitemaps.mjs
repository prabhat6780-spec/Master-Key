import fs from 'node:fs/promises';
import path from 'node:path';
import { PRODUCTS } from '../src/data/products.js';
import { BLOG_POSTS } from '../src/data/blogs.js';
import { SITE_URL } from '../src/config/business.js';

const distClient = path.resolve('dist/client');
const today = new Date().toISOString().split('T')[0];

const staticPages = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/air-coolers', priority: '0.9', changefreq: 'weekly' },
  { path: '/compare', priority: '0.8', changefreq: 'monthly' },
  { path: '/cooling-technology', priority: '0.8', changefreq: 'monthly' },
  { path: '/about', priority: '0.7', changefreq: 'monthly' },
  { path: '/dealer-enquiry', priority: '0.8', changefreq: 'monthly' },
  { path: '/support', priority: '0.7', changefreq: 'monthly' },
  { path: '/contact', priority: '0.8', changefreq: 'monthly' },
  { path: '/blog', priority: '0.8', changefreq: 'weekly' },
  { path: '/privacy-policy', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms-and-conditions', priority: '0.3', changefreq: 'yearly' },
];

const productPages = PRODUCTS.map((p) => ({
  path: `/air-coolers/${p.slug}`,
  priority: '0.9',
  changefreq: 'weekly',
  image: p.imageVerified && p.images?.main ? `${SITE_URL}${p.images.main}` : null,
  imageTitle: p.name,
}));

const blogPages = BLOG_POSTS.map((b) => ({
  path: `/blog/${b.slug}`,
  priority: '0.7',
  changefreq: 'monthly',
  lastmod: b.publishedAt,
}));

function buildUrlXml(entries) {
  const urls = entries
    .map((entry) => {
      const loc = `${SITE_URL}${entry.path === '/' ? '' : entry.path}`;
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${entry.lastmod || today}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function buildImageSitemapXml(entries) {
  const items = entries
    .filter((e) => Boolean(e.image))
    .map(
      (e) => `  <url>
    <loc>${SITE_URL}${e.path}</loc>
    <image:image>
      <image:loc>${e.image}</image:loc>
      <image:title>${e.imageTitle}</image:title>
    </image:image>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${items}
</urlset>
`;
}

async function run() {
  const allEntries = [...staticPages, ...productPages, ...blogPages];
  await fs.mkdir(distClient, { recursive: true });
  await fs.writeFile(path.join(distClient, 'sitemap.xml'), buildUrlXml(allEntries), 'utf8');
  await fs.writeFile(
    path.join(distClient, 'image-sitemap.xml'),
    buildImageSitemapXml(productPages),
    'utf8'
  );

  const robots = `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${SITE_URL}/sitemap.xml
Sitemap: ${SITE_URL}/image-sitemap.xml
`;
  await fs.writeFile(path.join(distClient, 'robots.txt'), robots, 'utf8');
  console.log(
    `Generated sitemap.xml (${allEntries.length} URLs), image-sitemap.xml, and robots.txt.`
  );
}

run().catch((err) => {
  console.error('Sitemap generation failed:', err);
  process.exit(1);
});
