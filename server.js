/**
 * SIMHA GLOBAL — Multipage Enterprise Server
 * Built with Express, EJS, Helmet, and Rate-Limiting.
 * Strict Architecture: Zero raw commodity pricing, secure input handling,
 * and comprehensive corporate directory.
 */

'use strict';

const path = require('path');
const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const validator = require('validator');
require('dotenv').config();

// Load verified enterprise data models
const { SIMHA_COMPANIES, SIMHA_REGIONS, SIMHA_SEGMENTS } = require('./data/companies');
const { COMMODITIES } = require('./data/commodities');
const { VERTICALS } = require('./data/verticals');
const { REGIONAL_HUBS } = require('./data/hubs');
const { FOUNDERS, DIRECTORS } = require('./data/leadership');
const { INSIGHTS } = require('./data/insights');

const app = express();
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '0.0.0.0';

/* ==========================================================================
   SECURITY MIDDLEWARE
   ========================================================================== */

// Trust first proxy if behind Cloudflare/Nginx/Plesk
app.set('trust proxy', 1);

// Disable X-Powered-By
app.disable('x-powered-by');

// Helmet with strict Content Security Policy (CSP)
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
      styleSrc: ["'self'", "https://fonts.googleapis.com", "'unsafe-inline'"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"],
      frameSrc: ["'none'"],
      objectSrc: ["'none'"],
      baseUri: ["'self'"],
      formAction: ["'self'"]
    }
  },
  crossOriginEmbedderPolicy: false,
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  },
  referrerPolicy: {
    policy: 'strict-origin-when-cross-origin'
  },
  noSniff: true,
  frameguard: {
    action: 'sameorigin'
  }
}));

// Global Rate Limiter: 150 requests per 15 minutes per IP
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 150,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many requests from this IP address. Please retry in 15 minutes.'
  }
});
app.use(globalLimiter);

// Strict Rate Limiter for RFQ and Inquiries Desk: 10 per hour per IP
const rfqLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Institutional submission rate limit reached. Please contact hello@simhaglobal.com directly.'
  }
});

// Strict Body Parsers (Prevents buffer overflow and denial of service)
app.use(express.json({ limit: '50kb' }));
app.use(express.urlencoded({ extended: true, limit: '50kb' }));

/* ==========================================================================
   VIEW ENGINE & STATIC ASSETS
   ========================================================================== */

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static assets with cache headers
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: process.env.NODE_ENV === 'production' ? '7d' : '0',
  etag: true
}));

// Route path tracker middleware
app.use((req, res, next) => {
  res.locals.currentPath = req.path;
  next();
});

/* ==========================================================================
   PAGE ROUTES
   ========================================================================== */

// 1. Homepage
app.get('/', (req, res) => {
  res.render('pages/home', {
    title: 'Simha Global | Diversified International Trading & Investment Group',
    description: 'Dubai-headquartered diversified international trading, investment, and supply chain conglomerate operating across metals, agriculture, energy, and digital infrastructure across 27+ countries.',
    commodities: COMMODITIES,
    companies: SIMHA_COMPANIES,
    verticals: VERTICALS
  });
});

// 2. Corporate Heritage & Operating Model
app.get('/about', (req, res) => {
  res.render('pages/about', {
    title: 'Corporate Heritage & Operating Model | Simha Global',
    description: 'Simha Global corporate heritage, 4-stage integrated operating model, and governance framework coordinating 21 official portfolio entities across 27+ countries.'
  });
});

// 3. 12 Integrated Business Verticals
app.get('/business', (req, res) => {
  res.render('pages/business', {
    title: '12 Integrated Business Verticals | Simha Global',
    description: 'Detailed capabilities, capacities, and operational scope across Simha Global’s 12 core business lines spanning physical commodities, refining, trade finance, technology, and logistics.',
    verticals: VERTICALS
  });
});

// 4. Strategic Macro Sectors
app.get('/sectors', (req, res) => {
  res.render('pages/sectors', {
    title: 'Strategic Economic Sectors | Simha Global',
    description: 'Deep dive into Simha Global’s four foundational sectors: Metals & Minerals, Agriculture & Agri-Processing, Energy & Petrochemicals, and Enterprise IT & Cyber.'
  });
});

// 5. Physical Commodities Catalog (Zero raw prices)
app.get('/commodities', (req, res) => {
  res.render('pages/commodities', {
    title: 'Physical Commodities, Technical Assays & Specifications | Simha Global',
    description: 'Verified laboratory parameters, chemical assays, origins, and commercial Incoterms across Simha Global’s physical portfolio. Zero raw commodity prices published.',
    commodities: COMMODITIES
  });
});

// 6. SIMHA Global Portfolio
const renderEstablishments = (req, res) => {
  res.render('pages/directory', {
    title: 'SIMHA Global Portfolio | 21 Operating Entities',
    description: 'Verified portfolio of all 21 official legal operating companies of the SIMHA Group across 6 global regions coordinated from Dubai headquarters.',
    companies: SIMHA_COMPANIES,
    regions: SIMHA_REGIONS,
    segments: SIMHA_SEGMENTS
  });
};

app.get('/establishments', renderEstablishments);
app.get('/directory', (req, res) => res.redirect(301, '/establishments'));

// 7. Individual Company Detail Profile
const renderCompanyDetail = (req, res, next) => {
  const slug = req.params.slug;
  const company = SIMHA_COMPANIES.find(c => c.slug === slug);
  if (!company) {
    return next();
  }
  const relatedCompanies = SIMHA_COMPANIES.filter(c => c.region === company.region && c.slug !== company.slug).slice(0, 4);
  res.render('pages/company-detail', {
    company,
    relatedCompanies
  });
};

app.get('/establishments/:slug', renderCompanyDetail);
app.get('/directory/:slug', (req, res) => res.redirect(301, `/establishments/${req.params.slug}`));

// 8. 12 Global Operating Corridors & Hubs
app.get('/hubs', (req, res) => {
  res.render('pages/hubs', {
    title: 'Global Operating Corridors & Regional Hubs | Simha Global',
    description: '12 international operating corridors and regional directorates connecting primary source mining and agricultural basins with world consumption markets.',
    hubs: REGIONAL_HUBS
  });
});

// 9. Executive Leadership Board & Directors
app.get('/leadership', (req, res) => {
  res.render('pages/leadership', {
    title: 'Executive Leadership Board & International Directorate | Simha Global',
    description: 'Executive leadership, founders, and regional managing directors of Simha Global directing multinational operations across 27+ countries.',
    founders: FOUNDERS,
    directors: DIRECTORS
  });
});

// 10. Market Intelligence Articles
app.get('/insights', (req, res) => {
  res.render('pages/insights', {
    title: 'Market Intelligence & Strategic Perspectives | Simha Global',
    description: 'In-depth market intelligence, macro commodity outlooks, and trade research from the Simha Global Treasury and Investment Committee.',
    insights: INSIGHTS
  });
});

// 11. Individual Market Intelligence Article Detail
app.get('/insights/:slug', (req, res, next) => {
  const slug = req.params.slug;
  const article = INSIGHTS.find(a => a.slug === slug);
  if (!article) {
    return next();
  }
  const otherInsights = INSIGHTS.filter(a => a.slug !== article.slug);
  res.render('pages/insight-detail', {
    article,
    otherInsights
  });
});

// 12. Institutional RFQ & Inquiries Desk
app.get('/contact', (req, res) => {
  const defaultSubject = req.query.subject ? validator.escape(req.query.subject.slice(0, 150)) : 'Institutional Inquiries & Allocation Request';
  res.render('pages/contact', {
    title: 'Institutional RFQ & Inquiries Desk | Simha Global',
    description: 'Submit an institutional Request for Quotation (RFQ), allocation request, or joint venture proposal directly to the Simha Global Dubai Trading Desk.',
    defaultSubject
  });
});

// 13. Statutory Legal Notice & Imprint
app.get('/legal-notice', (req, res) => {
  res.render('pages/legal-notice', {
    title: 'Legal Notice & Imprint | Simha Global',
    description: 'Legal Notice (Imprint) for Simha Global, identifying publisher information, headquarters coordinates, and regulatory disclosures in accordance with UAE and international laws.'
  });
});

// 14. Privacy Protection Policy
app.get('/privacy-policy', (req, res) => {
  res.render('pages/privacy-policy', {
    title: 'Privacy Protection Policy | Simha Global',
    description: 'Privacy Protection Policy for Simha Global, detailing our data protection standards across global trade transactions and digital communications.'
  });
});

// 15. Terms of Commercial Trading
app.get('/terms-of-service', (req, res) => {
  res.render('pages/terms-of-service', {
    title: 'Terms of Commercial Trading | Simha Global',
    description: 'General Terms of Commercial Trading and Website Use for Simha Global, outlining conditions for institutional trade inquiries, offtake allocations, and international contracts.'
  });
});

/* ==========================================================================
   REST API ENDPOINTS (PROTECTED & VALIDATED)
   ========================================================================== */

// API: Get commodity specification by slug (used by modal)
app.get('/api/commodities/:slug', (req, res) => {
  const slug = req.params.slug;
  const item = COMMODITIES.find(c => c.slug === slug);
  if (!item) {
    return res.status(404).json({ error: 'Commodity specification not found.' });
  }
  res.json(item);
});

// API: Search/Filter companies
app.get('/api/companies', (req, res) => {
  const q = req.query.q ? validator.escape(req.query.q.trim().toLowerCase()) : '';
  const region = req.query.region ? validator.escape(req.query.region.trim()) : '';
  const segment = req.query.segment ? validator.escape(req.query.segment.trim()) : '';

  let filtered = SIMHA_COMPANIES;

  if (region) {
    filtered = filtered.filter(c => c.region === region);
  }
  if (segment) {
    filtered = filtered.filter(c => c.segment === segment);
  }
  if (q) {
    filtered = filtered.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.city.toLowerCase().includes(q) ||
      c.country.toLowerCase().includes(q) ||
      c.role.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q)
    );
  }

  res.json({
    total: filtered.length,
    results: filtered
  });
});

// API: Secure RFQ & Institutional Inquiries Submission
app.post('/api/rfq', rfqLimiter, (req, res) => {
  const { name, email, phone, company, businessLine, subject, message, hp } = req.body;

  // 1. Anti-spam honeypot verification
  if (hp) {
    // Silently return success to confuse malicious scrapers
    return res.json({ success: true, message: 'Inquiry received.' });
  }

  // 2. Validate mandatory fields
  if (!name || typeof name !== 'string' || validator.isEmpty(name.trim())) {
    return res.status(400).json({ error: 'Please enter your full name.' });
  }
  if (!email || typeof email !== 'string' || !validator.isEmail(email.trim())) {
    return res.status(400).json({ error: 'Please provide a valid corporate email address.' });
  }
  if (!company || typeof company !== 'string' || validator.isEmpty(company.trim())) {
    return res.status(400).json({ error: 'Please provide your company or institution name.' });
  }
  if (!message || typeof message !== 'string' || validator.isEmpty(message.trim())) {
    return res.status(400).json({ error: 'Please enter your specification or inquiry requirement.' });
  }

  // 3. Sanitize inputs and enforce maximum lengths
  const cleanName = validator.escape(validator.trim(name)).slice(0, 100);
  const cleanEmail = validator.normalizeEmail(validator.trim(email)).slice(0, 150);
  const cleanPhone = phone ? validator.escape(validator.trim(phone)).slice(0, 50) : '';
  const cleanCompany = validator.escape(validator.trim(company)).slice(0, 150);
  const cleanLine = businessLine ? validator.escape(validator.trim(businessLine)).slice(0, 100) : 'General Inquiries';
  const cleanSubject = subject ? validator.escape(validator.trim(subject)).slice(0, 200) : 'Institutional RFQ';
  const cleanMessage = validator.escape(validator.trim(message)).slice(0, 4000);

  // 4. Log transaction safely to console (In production: dispatch to secure CRM / Mailer)
  console.log(`[RFQ RECEIVED] Time: ${new Date().toISOString()} | Ref: ${cleanCompany} | Line: ${cleanLine} | Email: ${cleanEmail}`);

  return res.json({
    success: true,
    message: 'Institutional RFQ Transmitted Successfully. Ref: SG-' + Date.now().toString(36).toUpperCase(),
    refId: 'SG-' + Date.now().toString(36).toUpperCase()
  });
});

/* ==========================================================================
   ERROR HANDLING (404 & 500)
   ========================================================================== */

// 404 Handler
app.use((req, res) => {
  res.status(404).render('pages/404', {
    title: '404 - Document Not Found | Simha Global',
    description: 'The requested corporate document or page cannot be located on the Simha Global portal.'
  });
});

// 500 Error Handler
app.use((err, req, res, next) => {
  console.error('[SERVER ERROR]', err);
  res.status(500).render('pages/500', {
    title: '500 - Service Processing Interruption | Simha Global',
    description: 'An internal server exception occurred on the Simha Global enterprise portal.'
  });
});

/* ==========================================================================
   START SERVER
   ========================================================================== */

if (require.main === module) {
  app.listen(PORT, HOST, () => {
    console.log(`\n==================================================`);
    console.log(`SIMHA GLOBAL SECURE MULTIPAGE SERVER ACTIVE`);
    console.log(`Listening on: http://${HOST === '0.0.0.0' ? 'localhost' : HOST}:${PORT}`);
    console.log(`Security: Helmet Strict CSP, HSTS, Rate Limiting & Input Sanitization`);
    console.log(`Compliance: Zero Raw Commodity Prices Published`);
    console.log(`Multipage: 15 Routes, 21 Establishments, 12 Verticals, 8 Specs`);
    console.log(`==================================================\n`);
  });
}

module.exports = app;
