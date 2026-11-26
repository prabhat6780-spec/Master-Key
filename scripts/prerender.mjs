import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { PRODUCTS } from '../src/data/products.js';
import { BLOG_POSTS } from '../src/data/blogs.js';

const distClient = path.resolve('dist/client');
const ssrEntry = path.resolve('dist/server/entry-server.js');

const staticRoutes = [
  '/',
  '/air-coolers',
  '/compare',
  '/cooling-technology',
  '/about',
  '/dealer-enquiry',
  '/support',
  '/contact',
  '/blog',
  '/privacy-policy',
  '/terms-and-conditions',
];

const productRoutes = PRODUCTS.map((p) => `/air-coolers/${p.slug}`);
const blogRoutes = BLOG_POSTS.map((b) => `/blog/${b.slug}`);
const allRoutes = [...staticRoutes, ...productRoutes, ...blogRoutes];

async function run() {
  const template = await fs.readFile(path.join(distClient, 'index.html'), 'utf8');
  const { render } = await import(pathToFileURL(ssrEntry).href);

  for (const route of allRoutes) {
    const { html, head } = render(route);
    const pageHtml = template.replace('<!--app-head-->', head).replace('<!--app-html-->', html);

    const outPath =
      route === '/'
        ? path.join(distClient, 'index.html')
        : path.join(distClient, route.slice(1), 'index.html');

    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, pageHtml, 'utf8');
  }

  // Generate static 404.html
  const notFound = render('/404-not-found');
  const notFoundHtml = template
    .replace('<!--app-head-->', notFound.head)
    .replace('<!--app-html-->', notFound.html);
  await fs.writeFile(path.join(distClient, '404.html'), notFoundHtml, 'utf8');

  console.log(`Pre-rendered ${allRoutes.length} routes + 404.html into dist/client.`);
}

run().catch((err) => {
  console.error('Pre-render failed:', err);
  process.exit(1);
});
