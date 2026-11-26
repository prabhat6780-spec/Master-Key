import { BUSINESS_CONFIG, SITE_URL } from '../config/business';

export function buildOrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BUSINESS_CONFIG.brandName,
    alternateName: `${BUSINESS_CONFIG.brandName} — ${BUSINESS_CONFIG.tagline}`,
    url: SITE_URL,
    logo: `${SITE_URL}/assets/brand/master-key-logo.webp`,
    parentOrganization: {
      '@type': 'Organization',
      name: BUSINESS_CONFIG.companyName,
    },
  };
  if (BUSINESS_CONFIG.social.length > 0) {
    schema.sameAs = BUSINESS_CONFIG.social.map((s) => s.url);
  }
  return schema;
}

export function buildLocalBusinessSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Store',
    name: `${BUSINESS_CONFIG.companyName} (${BUSINESS_CONFIG.brandName})`,
    description: `${BUSINESS_CONFIG.brandName} air coolers, cooling appliances and electronics in Bharuch, Gujarat.`,
    url: SITE_URL,
    image: `${SITE_URL}/assets/brand/master-key-logo.webp`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${BUSINESS_CONFIG.address.line1}, ${BUSINESS_CONFIG.address.line2}`,
      addressLocality: BUSINESS_CONFIG.address.city,
      addressRegion: BUSINESS_CONFIG.address.state,
      postalCode: BUSINESS_CONFIG.address.postalCode,
      addressCountry: BUSINESS_CONFIG.address.countryCode,
    },
    hasMap: BUSINESS_CONFIG.maps.placeUrl,
  };
  if (BUSINESS_CONFIG.contact.phone) {
    schema.telephone = BUSINESS_CONFIG.contact.phone;
  }
  if (BUSINESS_CONFIG.contact.email) {
    schema.email = BUSINESS_CONFIG.contact.email;
  }
  return schema;
}

export function buildWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${BUSINESS_CONFIG.brandName} Air Coolers`,
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/air-coolers?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path ? `${SITE_URL}${item.path}` : undefined,
    })),
  };
}

export function buildProductSchema(product) {
  const additionalProperty = [
    { '@type': 'PropertyValue', name: 'Cooling Media', value: product.coolingMedia },
    { '@type': 'PropertyValue', name: 'Honeycomb Coverage', value: product.honeycombSides },
    { '@type': 'PropertyValue', name: 'RPM', value: `${product.rpm} RPM` },
    {
      '@type': 'PropertyValue',
      name: 'Motor & Voltage',
      value: `${product.motorType} ${product.voltage}`,
    },
    {
      '@type': 'PropertyValue',
      name: 'Inverter Compatible',
      value: product.inverterCompatible ? 'Yes' : 'No',
    },
  ];

  if (product.verifiedTankCapacity !== null) {
    additionalProperty.unshift({
      '@type': 'PropertyValue',
      name: 'Verified Tank Capacity',
      value: `${product.verifiedTankCapacity} Litres`,
    });
  }
  if (product.fanSize) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'Fan Size',
      value: product.fanSize,
    });
  }
  if (product.weight) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'Weight',
      value: product.weight,
    });
  }
  if (product.dimensions) {
    additionalProperty.push({
      '@type': 'PropertyValue',
      name: 'Dimensions',
      value: product.dimensions,
    });
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    model: product.modelNumber,
    sku: product.id,
    category: product.category,
    description: product.fullDescription,
    brand: {
      '@type': 'Brand',
      name: BUSINESS_CONFIG.brandName,
    },
    manufacturer: {
      '@type': 'Organization',
      name: BUSINESS_CONFIG.companyName,
    },
    url: `${SITE_URL}/air-coolers/${product.slug}`,
    additionalProperty,
  };

  if (product.imageVerified && product.images.main) {
    schema.image = `${SITE_URL}${product.images.main}`;
  }

  return schema;
}

export function buildArticleSchema(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    publisher: {
      '@type': 'Organization',
      name: `${BUSINESS_CONFIG.brandName} — ${BUSINESS_CONFIG.companyName}`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/assets/brand/master-key-logo.webp`,
      },
    },
  };
}
