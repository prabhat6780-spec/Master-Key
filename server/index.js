import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';

const PORT = Number(process.env.PORT || 8787);
const DIST_DIR = path.resolve('dist/client');
const DATA_DIR = path.resolve('server/data');
const ENQUIRY_LOG = path.join(DATA_DIR, 'enquiries.ndjson');
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '*';
const ENQUIRY_WEBHOOK_URL = process.env.ENQUIRY_WEBHOOK_URL || '';

// Sliding-window rate limit: max 8 enquiry submissions per IP per 10 minutes
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 8;
const rateBuckets = new Map();

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

function checkRateLimit(ip) {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return false;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return true;
}

function sanitizeText(value, maxLen = 500) {
  return String(value || '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export function validateEnquiryPayload(body) {
  if (!body || typeof body !== 'object') {
    return { valid: false, error: 'Invalid request body.' };
  }
  // Honeypot check
  if (body.website && String(body.website).trim() !== '') {
    return { valid: false, error: 'Spam protection triggered.' };
  }
  // Too-fast bot submission check (< 1.2s)
  if (
    typeof body.formOpenedAt === 'number' &&
    typeof body.submittedAt === 'number' &&
    body.submittedAt - body.formOpenedAt < 1200
  ) {
    return { valid: false, error: 'Submission occurred too rapidly. Please retry.' };
  }

  const fullName = sanitizeText(body.fullName, 120);
  const phone = sanitizeText(body.phone, 24);
  const email = sanitizeText(body.email, 160);
  const city = sanitizeText(body.city, 100);
  const formType = sanitizeText(body.formType || 'contact', 40);

  if (fullName.length < 2) {
    return { valid: false, error: 'Please provide your full name.' };
  }
  if (!/^[+\d\s-]{10,15}$/.test(phone)) {
    return { valid: false, error: 'Please provide a valid mobile number.' };
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { valid: false, error: 'Please provide a valid email address.' };
  }
  if (city.length < 2) {
    return { valid: false, error: 'Please provide your city or town.' };
  }
  if (!body.consent) {
    return { valid: false, error: 'Consent is required before submitting.' };
  }

  if (formType === 'dealer') {
    const businessName = sanitizeText(body.businessName, 160);
    const pinCode = sanitizeText(body.pinCode, 10);
    if (businessName.length < 2) {
      return { valid: false, error: 'Business name is required for dealer enquiries.' };
    }
    if (!/^\d{6}$/.test(pinCode)) {
      return { valid: false, error: 'A valid 6-digit PIN code is required.' };
    }
    if (!email) {
      return { valid: false, error: 'Email address is required for dealer enquiries.' };
    }
  }

  return {
    valid: true,
    record: {
      id: `mk-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      receivedAt: new Date().toISOString(),
      formType,
      fullName,
      businessName: sanitizeText(body.businessName, 160),
      phone,
      email,
      city,
      state: sanitizeText(body.state, 80),
      pinCode: sanitizeText(body.pinCode, 10),
      businessType: sanitizeText(body.businessType, 60),
      productSlug: sanitizeText(body.productSlug, 80),
      interestedProducts: Array.isArray(body.interestedProducts)
        ? body.interestedProducts.map((item) => sanitizeText(item, 60)).slice(0, 13)
        : [],
      message: sanitizeText(body.message, 2000),
    },
  };
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(JSON.stringify(data));
}

async function readBody(req, maxBytes = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'));
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

async function serveStatic(req, res, pathname) {
  const cleanPath = decodeURIComponent(pathname.split('?')[0]);
  const safePath = path.normalize(cleanPath).replace(/^(\.\.[/\\])+/, '');
  let target = path.join(DIST_DIR, safePath === '/' ? 'index.html' : safePath);

  const tryFile = async (filePath) => {
    const stat = await fs.stat(filePath);
    if (stat.isDirectory()) {
      return tryFile(path.join(filePath, 'index.html'));
    }
    const ext = path.extname(filePath);
    const content = await fs.readFile(filePath);
    const cacheControl =
      ext === '.webp' || ext === '.js' || ext === '.css'
        ? 'public, max-age=31536000, immutable'
        : 'public, max-age=300';

    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    });
    res.end(content);
    return true;
  };

  try {
    await tryFile(target);
  } catch {
    try {
      await tryFile(path.join(target, 'index.html'));
    } catch {
      // Return proper 404 status with pre-rendered 404.html
      try {
        const html404 = await fs.readFile(path.join(DIST_DIR, '404.html'));
        res.writeHead(404, {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Robots-Tag': 'noindex',
        });
        res.end(html404);
      } catch {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('404 Not Found');
      }
    }
  }
}

export function createServer() {
  return http.createServer(async (req, res) => {
    const urlPath = req.url || '/';

    if (urlPath.startsWith('/api/enquiries')) {
      if (req.method === 'OPTIONS') {
        res.writeHead(204, {
          'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        });
        res.end();
        return;
      }

      if (req.method !== 'POST') {
        sendJson(res, 405, { success: false, error: 'Method not allowed.' });
        return;
      }

      const clientIp =
        req.headers['x-forwarded-for']?.split(',')[0]?.trim() ||
        req.socket.remoteAddress ||
        'unknown';
      if (!checkRateLimit(clientIp)) {
        sendJson(res, 429, {
          success: false,
          error: 'Too many requests. Please wait a few minutes before submitting again.',
        });
        return;
      }

      try {
        const body = await readBody(req);
        const validation = validateEnquiryPayload(body);
        if (!validation.valid) {
          sendJson(res, 400, { success: false, error: validation.error });
          return;
        }

        if (ENQUIRY_WEBHOOK_URL) {
          const forwardRes = await fetch(ENQUIRY_WEBHOOK_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(validation.record),
          });
          if (!forwardRes.ok) {
            throw new Error('Upstream enquiry webhook rejected the submission.');
          }
        } else {
          await fs.mkdir(DATA_DIR, { recursive: true });
          await fs.appendFile(ENQUIRY_LOG, `${JSON.stringify(validation.record)}\n`, 'utf8');
        }

        sendJson(res, 201, {
          success: true,
          referenceId: validation.record.id,
          message: 'Thank you. Your enquiry has been received by Maruti Sales & Service.',
        });
      } catch (err) {
        sendJson(res, 500, {
          success: false,
          error: err.message || 'Failed to process enquiry.',
        });
      }
      return;
    }

    if (urlPath === '/api/health') {
      sendJson(res, 200, { ok: true });
      return;
    }

    await serveStatic(req, res, urlPath);
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve('server/index.js')) {
  createServer().listen(PORT, () => {
    console.log(`Master Key server listening on http://localhost:${PORT}`);
  });
}
