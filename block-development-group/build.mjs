// Block Development Group: static site generator. Run: node build.mjs  ->  site/   (or --out=DIR)
// Edit the CONFIG block, rebuild, deploy the output folder to any static host.
import { mkdirSync, writeFileSync, rmSync, cpSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const outArg = process.argv.find(a => a.startsWith('--out='));
const OUT = outArg ? resolve(process.cwd(), outArg.slice(6)) : join(ROOT, 'site');

// ---------- CONFIG ----------
const CONFIG = {
  name: 'Block Development Group',
  tagline: 'Commercial Outdoor Property Maintenance',
  url: 'https://blockdevelopmentgroup.com',
  phoneDisplay: '(318) 600-5626',
  phoneTel: '+13186005626',
  email: 'nico@blockdevelopmentgroup.com',
  formspree: '', // e.g. 'https://formspree.io/f/xxxxxxx'. Empty = opens the visitor's email app (mailto).
};
// Before & After gallery. Swap the files in static/img/ (keep the names, or change them here).
const GALLERY = [
  { before: 'ba-1-before.svg', after: 'ba-1-after.svg', caption: 'Lot and grounds cleanup' },
  { before: 'ba-2-before.svg', after: 'ba-2-after.svg', caption: 'Storefront and sidewalk pressure washing' },
  { before: 'ba-3-before.svg', after: 'ba-3-after.svg', caption: 'Dumpster area cleanup' },
];
// ----------------------------

const phoneReady = !!CONFIG.phoneTel;
const emailReady = CONFIG.email.includes('@');
const telHref = phoneReady ? `tel:${CONFIG.phoneTel}` : '/contact/#estimate-form';
const mailHref = emailReady ? `mailto:${CONFIG.email}` : '/contact/#estimate-form';
const PLAN_HREF = '/contact/?interest=plan#estimate-form';
const ONETIME_HREF = '/contact/?interest=one-time#estimate-form';

const NAV = [
  ['/maintenance-plan/', 'Maintenance Plan'],
  ['/services/', 'Services'],
  ['/service-area/', 'Service Area'],
  ['/about/', 'About'],
  ['/contact/', 'Get a Quote'],
];

const mark = `<svg class="mark" viewBox="0 0 64 64" aria-hidden="true" fill="currentColor"><rect width="64" height="28"/><rect y="36" width="40" height="28"/><rect x="48" y="36" width="16" height="28"/></svg>`;
const phoneIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/></svg>`;
const esc = s => s.replace(/&amp;/g, '&').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const SUFFIX = `${CONFIG.name} | ${CONFIG.tagline}`;

function layout({ path, title, description, body, schema = true, noindex = false }) {
  const canonical = CONFIG.url + path;
  const nav = NAV.map(([h, l]) => `<a href="${h}"${h === path ? ' aria-current="page"' : ''}>${l}</a>`).join('');
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: CONFIG.name,
    slogan: CONFIG.tagline,
    url: CONFIG.url,
    telephone: CONFIG.phoneTel,
    email: CONFIG.email,
    address: { '@type': 'PostalAddress', addressLocality: 'Shreveport', addressRegion: 'LA', addressCountry: 'US' },
    areaServed: ['Shreveport', 'Bossier City', 'Caddo Parish', 'Bossier Parish'].map(n => ({ '@type': 'Place', name: n })),
    description: 'Veteran-owned commercial outdoor property maintenance in Shreveport–Bossier City, Louisiana. Scheduled maintenance plans and one-time cleanups.',
    makesOffer: ['Property maintenance plan', 'Lot and grounds cleanup', 'Pressure washing', 'Overgrowth and brush clearing', 'Landscape bed and hedge trimming', 'Dumpster area cleanup', 'Storm drain cleanout', 'Crack sealing', 'Pothole repair'].map(n => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n } })),
  };
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#000000">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${CONFIG.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="32x32 48x48">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/archivo-variable.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/newsreader.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/site.css">
${schema ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap bar">
    <a class="logo" href="/" aria-label="${CONFIG.name}, ${CONFIG.tagline}, home">${mark}<span class="logo-text"><strong>Block</strong><small class="l2">Development Group</small><small class="l3">${CONFIG.tagline}</small></span></a>
    <nav class="nav" id="nav" aria-label="Main">${nav}</nav>
    <a class="hdr-phone" href="${telHref}" aria-label="Call ${CONFIG.phoneDisplay}">${phoneIcon}<span class="num">${CONFIG.phoneDisplay}</span></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="site-footer">
  <div class="wrap foot-grid">
    <div>
      <p class="foot-name">${CONFIG.name}</p>
      <p class="foot-tag">${CONFIG.tagline}</p>
      <p>Veteran-owned &amp; operated.</p>
    </div>
    <div>
      <p class="foot-h">Contact</p>
      <p><a href="${telHref}">${CONFIG.phoneDisplay}</a></p>
      <p><a href="${mailHref}">${CONFIG.email}</a></p>
    </div>
    <div>
      <p class="foot-h">Service Area</p>
      <p>Shreveport–Bossier City, Louisiana.</p>
    </div>
    <div>
      <p class="foot-h">Navigate</p>
      <p><a href="/">Home</a></p>
      ${NAV.map(([h, l]) => `<p><a href="${h}">${l}</a></p>`).join('\n      ')}
    </div>
  </div>
  <div class="wrap copy">&copy; <span id="yr">2026</span> ${CONFIG.name}. All rights reserved.</div>
</footer>
<script src="/js/site.js" defer></script>
</body>
</html>`;
}

const arrow = '<span class="arrow" aria-hidden="true">→</span>';
const cta = (
  headline = "Never think about your property's exterior again.",
  text = "Tell us about your property. We'll walk it and send you a written quote for a maintenance plan. No pressure.",
  btn = 'Get a Maintenance Plan Quote',
  href = PLAN_HREF,
) => `
<section class="cta">
  <div class="wrap">
    <h2>${headline}</h2>
    <p>${text}</p>
    <a class="btn" href="${href}">${btn} ${arrow}</a>
  </div>
</section>`;

const detailList = items => `<ul class="checks">${items.map(([t, d]) => `<li><span class="t">${t}</span>${d ? `<span class="d">${d}</span>` : ''}</li>`).join('')}</ul>`;

const OUTDOOR = [
  ['Lot and grounds cleanup', 'Weeds pulled and cut from cracks and curb lines, edging, blowing, litter and debris removal, haul-off'],
  ['Overgrowth and brush clearing', 'Overgrown brush cut back so lots, fences and sight lines stay clear'],
  ['Landscape bed and hedge trimming', 'Beds and hedges kept neat and trimmed'],
  ['Dumpster area cleanup', 'Dumpster areas cleaned up and kept tidy'],
  ['Pressure washing', 'Storefronts, sidewalks, entrances, dumpster pads, drive-thrus'],
  ['Storm drain cleanout', 'Drains cleared of debris so water moves off your property'],
];
const REPAIR = [
  ['Crack sealing', 'Cracks sealed early, before they spread'],
  ['Pothole repair', 'Potholes filled to keep your lot safe for drivers and pedestrians'],
];
const PLAN_FEATURES = [
  ['Scheduled recurring visits', 'Billed quarterly. We show up on schedule, so you never have to chase anyone.'],
  ['Multi-year agreements available', 'Lock in your schedule and your service for the long term.'],
  ['Quarterly property condition report', 'Before and after photos of the work, delivered every quarter.'],
  ['Priority scheduling for plan members', 'Plan members go to the front of the line.'],
];

const pages = [];

// ---------- HOME ----------
pages.push({
  path: '/', file: 'index.html',
  title: `Commercial Property Maintenance Shreveport & Bossier City | ${SUFFIX}`,
  description: `${CONFIG.name}: ${CONFIG.tagline} in Shreveport–Bossier City, LA. Scheduled maintenance plans for strip centers, churches, self-storage, apartments and office parks. Veteran-owned.`,
  body: `
<section class="hero">
  <div class="wrap">
    <p class="eyebrow">${CONFIG.tagline} · Shreveport–Bossier City</p>
    <h1 class="display">Your property's exterior, handled all year.</h1>
    <p class="lead">We keep your property's exterior clean, safe and presentable all year, on a schedule, so you never have to think about it.</p>
    <div class="btns">
      <a class="btn btn-light" href="${PLAN_HREF}">Get a Maintenance Plan Quote ${arrow}</a>
      <a class="btn btn-ghost" href="${ONETIME_HREF}">Request a Free Estimate</a>
    </div>
  </div>
</section>

<section class="trust" aria-label="Why choose us">
  <ul class="wrap trust-list">
    <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>Veteran-Owned &amp; Operated</li>
    <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3L7.2 5H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.2L15 3zm3 14a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"/></svg>Photo Documentation Every Visit</li>
    <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 16.2l-3.5-3.5L4 14.1l5 5 11-11-1.4-1.4z"/></svg>Free Estimates</li>
    <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>Serving Shreveport–Bossier City</li>
  </ul>
</section>

<section class="section alt plan" id="plan">
  <div class="wrap split">
    <div>
      <p class="eyebrow">Featured · Start here</p>
      <h2>Property Maintenance Plan</h2>
      <p class="lead">One company for the whole exterior, on a recurring schedule. Cleanup, pressure washing, drainage and small repairs, handled for you all year.</p>
      <a class="btn" href="${PLAN_HREF}">Get a Maintenance Plan Quote ${arrow}</a>
      <p class="more-line"><a class="more" href="/maintenance-plan/">How the plan works</a></p>
    </div>
    ${detailList(PLAN_FEATURES)}
  </div>
</section>

<section class="section">
  <div class="wrap">
    <p class="eyebrow">Why Block</p>
    <h2 class="sec-title">One company. The whole exterior.</h2>
    <div class="steps">
      <div class="step"><h3>No juggling vendors</h3><p>Cleanup, pressure washing, drainage and repairs from one crew, on one schedule, with one point of contact.</p></div>
      <div class="step"><h3>Photo documentation on every visit</h3><p>You see what we did with before and after photos, whether or not you are on site.</p></div>
      <div class="step"><h3>Never think about it</h3><p>Visits happen on schedule, and plan members get priority scheduling when something comes up.</p></div>
    </div>
  </div>
</section>

<section class="section alt">
  <div class="wrap">
    <p class="eyebrow">Services</p>
    <h2 class="sec-title">What we do</h2>
    <div class="cards cards-2">
      <article class="card">
        <p class="meta">01 · Outdoor Maintenance</p>
        <h3>Outdoor Maintenance</h3>
        <p>Lot and grounds cleanup, brush clearing, hedge trimming, dumpster areas, pressure washing and storm drain cleanout.</p>
        <a class="more" href="/services/#outdoor">Learn more →</a>
      </article>
      <article class="card">
        <p class="meta">02 · Lot Care &amp; Repair</p>
        <h3>Lot Care &amp; Repair</h3>
        <p>Crack sealing and pothole repair, so small problems stay small.</p>
        <a class="more" href="/services/#repair">Learn more →</a>
      </article>
    </div>
  </div>
</section>

<section class="section roi" id="one-time">
  <div class="wrap">
    <p class="eyebrow">One-time services</p>
    <h2>Want to try us first?</h2>
    <p>Book a single cleanup or property refresh. Same-day service is available for one-time cleanups.</p>
    <a class="btn btn-light" href="${ONETIME_HREF}">Request a Free Estimate ${arrow}</a>
  </div>
</section>

<section class="section" id="gallery">
  <div class="wrap">
    <p class="eyebrow">Our work</p>
    <h2 class="sec-title">Before &amp; After</h2>
    <div class="gallery">
${GALLERY.map(g => `      <figure class="ba">
        <div class="ba-pair">
          <div><img src="/img/${g.before}" alt="Before: ${g.caption}. Placeholder photo." width="800" height="600" loading="lazy"><span class="tag">Before</span></div>
          <div><img src="/img/${g.after}" alt="After: ${g.caption}. Placeholder photo." width="800" height="600" loading="lazy"><span class="tag tag-after">After</span></div>
        </div>
        <figcaption>${g.caption}</figcaption>
      </figure>`).join('\n')}
    </div>
  </div>
</section>

<section class="section alt">
  <div class="wrap">
    <p class="eyebrow">Who we serve</p>
    <h2 class="sec-title">Built for owners who run their own property.</h2>
    <ul class="serve">
      <li>Independent strip centers</li><li>Churches</li><li>Self-storage facilities</li><li>Small apartment complexes</li><li>Office parks</li><li>Auto shops</li><li>Medical &amp; dental offices</li><li>Local motels</li>
    </ul>
  </div>
</section>
${cta()}`,
});

// ---------- MAINTENANCE PLAN ----------
pages.push({
  path: '/maintenance-plan/', file: 'maintenance-plan/index.html',
  title: `Commercial Property Maintenance Plan Shreveport | ${SUFFIX}`,
  description: `Scheduled commercial property maintenance plans in Shreveport–Bossier City, billed quarterly, with before/after photo reports. ${CONFIG.name}: ${CONFIG.tagline}.`,
  body: `
<section class="page-head"><div class="wrap">
  <p class="eyebrow">Featured</p>
  <h1>Property Maintenance Plan</h1>
  <p class="lead">We keep your property's exterior clean, safe and presentable all year, on a schedule, so you never have to think about it.</p>
  <div class="btns" style="margin-top:32px"><a class="btn btn-light" href="${PLAN_HREF}">Get a Maintenance Plan Quote ${arrow}</a></div>
</div></section>

<section class="section"><div class="wrap split">
  <div>
    <h2>What you get</h2>
    <p>One company for the whole exterior: no juggling vendors, no chasing anyone down. Your plan covers the recurring outdoor work your property needs, set up around how your property is used.</p>
  </div>
  ${detailList(PLAN_FEATURES)}
</div></section>

<section class="section alt"><div class="wrap">
  <p class="eyebrow">How it works</p>
  <h2 class="sec-title">Simple from the first visit.</h2>
  <div class="steps steps-4">
    <div class="step"><p class="meta">01</p><h3>We walk the property</h3><p>We look at the whole exterior with you and agree on what it needs.</p></div>
    <div class="step"><p class="meta">02</p><h3>You get a written quote</h3><p>A clear quote for a recurring schedule. Multi-year agreements are available.</p></div>
    <div class="step"><p class="meta">03</p><h3>We show up on schedule</h3><p>Every visit is photo-documented. Billing is quarterly.</p></div>
    <div class="step"><p class="meta">04</p><h3>You get a quarterly report</h3><p>A property condition report with before and after photos.</p></div>
  </div>
</div></section>

<section class="section"><div class="wrap split">
  <div>
    <h2>What a plan can include</h2>
    <p>Everything under Outdoor Maintenance, plus lot care and repair as your property needs it.</p>
    <a class="more" href="/services/">See all services →</a>
  </div>
  ${detailList([...OUTDOOR.map(([t]) => [t, '']), ...REPAIR.map(([t]) => [t, ''])])}
</div></section>

<section class="section roi"><div class="wrap">
  <p class="eyebrow">Not ready for a plan?</p>
  <h2>Try us first.</h2>
  <p>Book a single cleanup or property refresh. Same-day service is available for one-time cleanups.</p>
  <a class="btn btn-light" href="${ONETIME_HREF}">Request a Free Estimate ${arrow}</a>
</div></section>
${cta()}`,
});

// ---------- SERVICES ----------
pages.push({
  path: '/services/', file: 'services/index.html',
  title: `Commercial Outdoor Maintenance & Pressure Washing Shreveport | ${SUFFIX}`,
  description: `Lot and grounds cleanup, pressure washing, brush clearing, dumpster areas, storm drain cleanout, crack sealing and pothole repair in Shreveport–Bossier City. ${CONFIG.tagline}.`,
  body: `
<section class="page-head"><div class="wrap">
  <h1>Commercial Outdoor Property Maintenance Services</h1>
  <p class="lead">One reliable company for the whole exterior of your property. Add it to a maintenance plan, or book a one-time visit.</p>
</div></section>

<section class="section svc" id="outdoor"><div class="wrap split">
  <div>
    <h2>Outdoor Maintenance</h2>
    <p>First impressions matter for your tenants, patients, members and customers. We keep the outside of your property clean, clear and presentable, with photo documentation on every visit.</p>
  </div>
  ${detailList(OUTDOOR)}
</div></section>

<section class="section svc alt" id="repair"><div class="wrap split">
  <div>
    <h2>Lot Care &amp; Repair</h2>
    <p>Small repairs, handled early, keep your lot safe and keep minor problems from turning into major ones.</p>
  </div>
  ${detailList(REPAIR)}
</div></section>

<section class="section"><div class="wrap">
  <div class="two-up">
    <div class="graybox dark">
      <p class="eyebrow">Featured</p>
      <h2>Property Maintenance Plan</h2>
      <p>Scheduled recurring visits, billed quarterly, with a quarterly property condition report and priority scheduling.</p>
      <a class="btn btn-light" href="${PLAN_HREF}">Get a Maintenance Plan Quote ${arrow}</a>
    </div>
    <div class="graybox">
      <p class="eyebrow">One-time services</p>
      <h2>Want to try us first?</h2>
      <p>A single cleanup or property refresh. Same-day service is available for one-time cleanups.</p>
      <a class="btn" href="${ONETIME_HREF}">Request a Free Estimate ${arrow}</a>
    </div>
  </div>
</div></section>

<section class="section alt"><div class="wrap">
  <div class="graybox white">
    <h2>Have a need that doesn't fit neatly into one of these?</h2>
    <p>If you have other exterior or site maintenance needs for your property, reach out. We'd like to hear about it.</p>
    <a class="more" href="/contact/">Contact Us →</a>
  </div>
</div></section>
${cta()}`,
});

// ---------- SERVICE AREA ----------
pages.push({
  path: '/service-area/', file: 'service-area/index.html',
  title: `Commercial Property Maintenance Shreveport–Bossier City LA | ${SUFFIX}`,
  description: `${CONFIG.name} provides ${CONFIG.tagline.toLowerCase()} across Shreveport–Bossier City, Louisiana, including Caddo and Bossier Parish.`,
  body: `
<section class="page-head"><div class="wrap">
  <h1>Serving Shreveport–Bossier City, Louisiana</h1>
  <p class="lead">We provide commercial outdoor property maintenance for property owners and managers across the Shreveport–Bossier City metro.</p>
</div></section>
<section class="section"><div class="wrap">
  <ul class="serve serve-2">
    <li>Shreveport</li><li>Bossier City</li>
  </ul>
  <div class="map"><iframe title="Map of Shreveport, Louisiana" src="https://www.google.com/maps?q=Shreveport,+LA&amp;z=11&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>
</div></section>
${cta('Not sure if we cover your property?', 'Send us the address and we will let you know, and get you a free written quote.', 'Get a Maintenance Plan Quote')}`,
});

// ---------- ABOUT ----------
pages.push({
  path: '/about/', file: 'about/index.html',
  title: `About | Veteran-Owned Property Maintenance Shreveport | ${SUFFIX}`,
  description: `${CONFIG.name} is a veteran-owned commercial outdoor property maintenance company in Shreveport, Louisiana. We keep exteriors clean, safe and presentable all year.`,
  body: `
<section class="page-head"><div class="wrap"><h1>Veteran-Owned. Hands-On. Local.</h1></div></section>
<section class="section"><div class="wrap narrow prose">
  <p>Block Development Group is a veteran-owned commercial outdoor property maintenance company based in Shreveport, Louisiana. We keep the exterior of your property clean, safe and presentable all year, on a schedule, so you never have to think about it.</p>
  <p>We work with locally owned properties: independent strip centers, churches, self-storage facilities, small apartment complexes, office parks, auto shops, medical and dental offices, and local motels.</p>
  <p>We're not a brokerage or a referral service. We show up, we do the work, we document every visit with photos, and we stand behind it.</p>
  <p class="note">One company for the whole exterior. If you have exterior or site maintenance needs beyond what's listed, we'd like to hear about it.</p>
</div></section>
${cta()}`,
});

// ---------- CONTACT ----------
const formAttrs = CONFIG.formspree
  ? `action="${CONFIG.formspree}" method="POST"`
  : `action="${emailReady ? 'mailto:' + CONFIG.email : '#'}" method="POST" enctype="text/plain"`;
pages.push({
  path: '/contact/', file: 'contact/index.html',
  title: `Get a Maintenance Plan Quote or Free Estimate | Shreveport & Bossier City | ${SUFFIX}`,
  description: `Request a maintenance plan quote or a free estimate for your Shreveport–Bossier City property. ${CONFIG.name}: ${CONFIG.tagline}.`,
  body: `
<section class="page-head"><div class="wrap">
  <h1>Get a Maintenance Plan Quote or Free Estimate</h1>
  <p class="lead">Tell us about your property. We'll walk it, assess what it needs, and send you a written quote.</p>
  <a class="big-phone" href="${telHref}">${phoneIcon}${CONFIG.phoneDisplay}</a>
</div></section>
<section class="section"><div class="wrap narrow">
  <form id="estimate-form" class="form" ${formAttrs} data-formspree="${CONFIG.formspree ? '1' : ''}">
    <label>I'm interested in
      <select name="interest" id="interest" required>
        <option value="Maintenance plan">A maintenance plan (recurring service)</option>
        <option value="One-time service">A one-time cleanup or refresh</option>
        <option value="Not sure">Not sure yet</option>
      </select>
    </label>
    <label>Full Name<input name="name" type="text" autocomplete="name" required></label>
    <label>Company / Property Name<input name="company" type="text" autocomplete="organization" required></label>
    <label>Property Address<input name="address" type="text" autocomplete="street-address" required></label>
    <label>Property Type
      <select name="property_type" required>
        <option value="" disabled selected>Select one</option>
        <option>Strip center</option><option>Church</option><option>Self-storage facility</option><option>Apartment complex</option><option>Office park</option><option>Auto shop</option><option>Medical / dental office</option><option>Motel</option><option>Other</option>
      </select>
    </label>
    <label>Approximate Lot Size
      <select name="lot_size" required>
        <option value="" disabled selected>Select one</option>
        <option>Small</option><option>Medium</option><option>Large</option><option>Not Sure</option>
      </select>
    </label>
    <label>Phone Number<input name="phone" type="tel" autocomplete="tel" required></label>
    <label>Email Address<input name="email" type="email" autocomplete="email" required></label>
    <label>Additional Notes <span class="opt">(optional)</span><textarea name="notes" rows="4"></textarea></label>
    <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">
    <button class="btn" type="submit">Request My Free Quote ${arrow}</button>
    <p class="form-msg" role="status" aria-live="polite"></p>
  </form>
</div></section>`,
});

pages.push({
  path: '/404.html', file: '404.html', schema: false, noindex: true,
  title: `Page Not Found | ${CONFIG.name}`,
  description: 'Page not found.',
  body: `<section class="page-head"><div class="wrap"><h1>Page not found</h1><p class="lead">That page doesn't exist.</p><div class="btns" style="margin-top:32px"><a class="btn btn-light" href="/">Back to Home</a></div></div></section>`,
});

// ---------- WRITE ----------
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(ROOT, 'static'), OUT, { recursive: true });
for (const p of pages) {
  const f = join(OUT, p.file);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, layout(p));
}
const indexable = pages.filter(p => !p.noindex);
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable.map(p => `  <url><loc>${CONFIG.url}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${CONFIG.url}/sitemap.xml\n`);
console.log(`Built ${pages.length} pages -> ${OUT}`);
