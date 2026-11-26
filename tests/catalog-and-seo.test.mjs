import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getProducts,
  getProductBySlug,
  getFeaturedProducts,
  getRelatedProducts,
  getProductsByCategory,
  getHotspotsForProduct,
} from '../src/services/productService.js';
import { BLOG_POSTS } from '../src/data/blogs.js';
import { formatWhatsAppEnquiryMessage, validateWhatsAppPayload } from '../src/utils/whatsappEnquiry.js';

test('Product service returns all 13 required Master Key air cooler models', () => {
  const expectedSlugs = [
    'sunny-35',
    'yuvi-50',
    'yuvi-70',
    'veeru-75',
    'mahi-105',
    'virat-130',
    'keptancool-105',
    'suryavanshi-150',
    'rohit-160',
    'sachin-160',
    'kapil-150',
    'bumrah-200',
    'hardik-200',
  ];
  const all = getProducts();
  assert.equal(all.length, 13);
  for (const slug of expectedSlugs) {
    assert.ok(getProductBySlug(slug), `Missing product ${slug}`);
  }
  assert.equal(getFeaturedProducts().length, 5);
  assert.equal(getRelatedProducts(getProductBySlug('sachin-160'), 4).length, 4);
  assert.ok(getProductsByCategory('131-200').length >= 4);
  assert.ok(getHotspotsForProduct('kapil-150').length >= 4);
});

test('Discrepancy preservation & Hardik 200 branding safeguard', () => {
  const sunny = getProductBySlug('sunny-35');
  assert.equal(sunny.specificationStatus, 'pending-verification');
  assert.equal(sunny.verifiedTankCapacity, null);
  assert.equal(sunny.sourceData.productSheet.advertisedCapacityLtr, 30);
  assert.equal(sunny.sourceData.specificationTable.waterTankCapacityLtr, 15);

  const sachin = getProductBySlug('sachin-160');
  assert.equal(sachin.specificationStatus, 'verified');
  assert.equal(sachin.verifiedTankCapacity, 160);

  const hardik = getProductBySlug('hardik-200');
  assert.equal(hardik.imageVerified, false);
  assert.equal(hardik.images.main, null);
  assert.equal(hardik.specificationStatus, 'pending-verification');
});

test('All 8 initial SEO blog articles are present', () => {
  assert.equal(BLOG_POSTS.length, 8);
  for (const post of BLOG_POSTS) {
    assert.ok(post.slug && post.title && post.sections.length >= 2);
  }
});

test('WhatsApp enquiry validator & formatter enforce required fields and clean encoding', () => {
  const missingConsent = validateWhatsAppPayload({
    fullName: 'Rajesh Patel',
    phone: '9876543210',
    city: 'Bharuch',
    consent: false,
  });
  assert.equal(missingConsent.valid, false);

  const valid = validateWhatsAppPayload({
    fullName: 'Rajesh Patel',
    phone: '+91 9876543210',
    city: 'Bharuch',
    consent: true,
  });
  assert.equal(valid.valid, true);

  const msg = formatWhatsAppEnquiryMessage({
    fullName: 'Rajesh Patel',
    phone: '+91 9876543210',
    city: 'Bharuch',
    selectedModelLabel: 'Master Key Sachin 160',
    message: 'Need quote for 2 units',
    enquirySource: 'Product Detail Page',
  });
  assert.ok(msg.includes('Master Key Sachin 160'));
  assert.ok(msg.includes('Bharuch'));
});
