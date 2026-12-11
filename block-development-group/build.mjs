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
  tagline: 'Excellence is our niche',
  url: 'https://blockdevelopmentgroup.com',
  phoneDisplay: '(318) 600-5626',
  phoneTel: '+13186005626',
  email: 'nico@blockdevelopmentgroup.com',
  formspree: '', // e.g. 'https://formspree.io/f/xxxxxxx'. Empty = opens the visitor's email app (mailto).
};
// ----------------------------

const telHref = `tel:${CONFIG.phoneTel}`;
const mailHref = `mailto:${CONFIG.email}`;
const WALK = '/contact/';

const NAV = [
  ['/services/', 'Services'],
  ['/about/', 'About'],
  ['/contact/', 'Free Walkthrough'],
];

const mark = `<svg class="mark" viewBox="0 0 64 64" aria-hidden="true" fill="currentColor"><rect width="64" height="28"/><rect y="36" width="40" height="28"/><rect x="48" y="36" width="16" height="28"/></svg>`;
const phoneIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/></svg>`;
const arrow = '<span class="arrow" aria-hidden="true">→</span>';
const esc = s => s.replace(/&amp;/g, '&').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

function layout({ path, title, description, body, head = '', schema = true, noindex = false }) {
  const canonical = CONFIG.url + path;
  const nav = NAV.map(([h, l]) => `<a href="${h}"${h === path ? ' aria-current="page"' : ''}>${l}</a>`).join('');
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: CONFIG.name,
    url: CONFIG.url,
    telephone: CONFIG.phoneTel,
    email: CONFIG.email,
    address: { '@type': 'PostalAddress', addressLocality: 'Shreveport', addressRegion: 'LA', addressCountry: 'US' },
    areaServed: ['Shreveport', 'Bossier City', 'Haughton', 'Benton', 'Stonewall', 'Greenwood'].map(n => ({ '@type': 'Place', name: n })),
    description: 'Exterior value-add projects and ongoing maintenance for commercial investment properties in Shreveport–Bossier City, Louisiana.',
    makesOffer: ['Commercial property maintenance', 'Parking lot crack sealing', 'Pothole repair', 'Parking lot striping', 'Pressure washing', 'Landscape cleanup', 'Graffiti removal'].map(n => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n } })),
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
${head}
${schema ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap bar">
    <a class="logo" href="/" aria-label="${CONFIG.name}, home">${mark}<span class="logo-text"><strong>Block</strong><small class="l2">Development Group</small></span></a>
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
      <p class="foot-tag">${CONFIG.tagline}.</p>
    </div>
    <div>
      <p class="foot-h">Contact</p>
      <p><a href="${telHref}">${CONFIG.phoneDisplay}</a></p>
      <p><a href="${mailHref}">${CONFIG.email}</a></p>
    </div>
    <div>
      <p class="foot-h">Service Area</p>
      <p>Shreveport, Bossier City, Haughton, Benton, Stonewall, Greenwood and nearby.</p>
    </div>
    <div>
      <p class="foot-h">Navigate</p>
      <p><a href="/">Home</a></p>
      ${NAV.map(([h, l]) => `<p><a href="${h}">${l}</a></p>`).join('\n      ')}
    </div>
  </div>
  <div class="wrap copy">&copy; <span id="yr">2026</span> ${CONFIG.name}. All rights reserved.</div>
</footer>
${path === '/contact/' || noindex ? '' : `<div class="mobile-bar"><a class="mb-call" href="${telHref}">${phoneIcon}Call</a><a class="mb-quote" href="${WALK}">Free Walkthrough</a></div>`}
<script src="/js/site.js" defer></script>
</body>
</html>`;
}

const cta = (
  headline = 'Book a free property walkthrough',
  text = "Tell us about the property. We'll walk it, then send a written scope and quote for the project, a maintenance plan, or both.",
) => `
<section class="cta">
  <div class="wrap">
    <h2>${headline}</h2>
    <p>${text}</p>
    <div class="btns"><a class="btn" href="${WALK}">Book a Free Walkthrough ${arrow}</a><a class="btn btn-outline" href="${telHref}">${CONFIG.phoneDisplay}</a></div>
  </div>
</section>`;

const list = (items, plain = true) => `<ul class="checks${plain ? ' plain' : ''}">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
const detailList = items => `<ul class="checks">${items.map(([t, d]) => `<li><span class="t">${t}</span><span class="d">${d}</span></li>`).join('')}</ul>`;

const pages = [];

// ---------- HOME ----------
pages.push({
  path: '/', file: 'index.html',
  head: '<link rel="preload" as="image" href="/img/hero.jpg" fetchpriority="high">',
  title: 'Commercial Property Maintenance Shreveport | BDG',
  description: 'Exterior value-add projects and ongoing maintenance for commercial properties in Shreveport–Bossier City. Get it pretty, keep it pretty.',
  body: `
<section class="hero">
  <div class="wrap">
    <h1 class="display">Get it pretty. Keep it pretty.</h1>
    <p class="lead">Exterior value-add and ongoing maintenance for commercial investment properties in Shreveport–Bossier City.</p>
    <div class="btns">
      <a class="btn btn-light" href="${WALK}">Book a Free Walkthrough ${arrow}</a>
      <a class="btn btn-ghost" href="/services/">See Services</a>
    </div>
  </div>
</section>

<section class="section"><div class="wrap split">
  <div>
    <h2>Curb appeal is part of the investment</h2>
  </div>
  <p class="lead">Tenants and customers judge a property before they walk in the door. Cracked asphalt, faded stripes, weeds and stained sidewalks cost you leases and rent. We fix what the last owner let slide, then keep it from sliding again.</p>
</div></section>

<section class="section alt">
  <div class="wrap">
    <h2 class="sec-title">Two steps, one company</h2>
    <div class="steps steps-2">
      <div class="step"><p class="meta">01</p><h3>Get it pretty</h3><p>Right after you buy, we bring the exterior up to standard: parking lot repair and striping, landscape cleanup, pressure washing, paint touch-ups, signs and lighting. One written scope, one price.</p></div>
      <div class="step"><p class="meta">02</p><h3>Keep it pretty</h3><p>Then we take over upkeep on a monthly or quarterly plan, with a photo condition report after every visit, so you see the property without driving to it.</p></div>
    </div>
  </div>
</section>

<section class="section"><div class="wrap split">
  <div>
    <h2>Who we work for</h2>
  </div>
  <p class="lead">Owners, investors and property managers of strip centers, office and flex buildings, medical offices, industrial sites and small apartment complexes.</p>
</div></section>

<section class="section roi">
  <div class="wrap split">
    <div><h2>Why owners use BDG</h2></div>
    <ul class="checks dark">
      <li><span class="t">The owner shows up</span><span class="d">Nico walks every property and is on every job.</span></li>
      <li><span class="t">One vendor for the whole exterior</span><span class="d">Parking lot, landscape, cleaning and repairs on one schedule and one invoice.</span></li>
      <li><span class="t">Work around your tenants</span><span class="d">Evening and weekend scheduling so customers can park and shop.</span></li>
      <li><span class="t">Proof every visit</span><span class="d">Before-and-after photos and a short report after each service.</span></li>
    </ul>
  </div>
</section>
${cta('Just bought a property, or tired of chasing three different vendors?', 'Book a free walkthrough.')}`,
});

// ---------- SERVICES ----------
pages.push({
  path: '/services/', file: 'services/index.html',
  title: 'Parking Lot, Landscape & Exterior Services | BDG',
  description: 'Crack sealing, striping, landscape cleanup, pressure washing and monthly maintenance plans for commercial properties.',
  body: `
<section class="page-head"><div class="wrap">
  <h1>Exterior value-add and maintenance for commercial properties</h1>
  <p class="lead">Every property is different. We walk it with you, then send a written scope and quote for the project, the maintenance plan, or both.</p>
</div></section>

<section class="section" id="get-it-pretty"><div class="wrap split">
  <div>
    <p class="eyebrow">Step 01</p>
    <h2>Get it pretty: value-add projects</h2>
    <p class="lead">For new acquisitions, lease-up pushes, or properties that have been let go.</p>
  </div>
  ${detailList([
    ['Parking lot', 'Crack sealing, pothole repair, restriping, ADA stalls, curb and fire lane paint'],
    ['Landscape', 'Overgrowth removal, bed cleanup, fresh mulch, plantings, edging'],
    ['Cleaning', 'Pressure washing storefronts, sidewalks, dumpster pads and building faces'],
    ['Exterior touch-ups', 'Trim, bollards, railings and curb paint; dumpster enclosure repair'],
    ['Signs and lighting', 'Sign cleanup and replacement; lighting repairs by a licensed electrician'],
    ['Graffiti and debris', 'Removal and haul-off'],
  ])}
</div></section>

<section class="section alt" id="keep-it-pretty"><div class="wrap">
  <p class="eyebrow">Step 02</p>
  <h2>Keep it pretty: maintenance plans</h2>
  <p class="lead plan-lead">Scheduled upkeep after the project, or on any property that just needs consistent care.</p>
  <div class="cards">
    <article class="card"><p class="meta">Monthly</p><h3>Essential</h3><p>Lot sweep and litter pickup, weed control, trash enclosure cleanup, graffiti and flyer removal, photo report</p></article>
    <article class="card"><p class="meta">Monthly, plus quarterly service</p><h3>Standard</h3><p>Everything in Essential, plus landscape upkeep and quarterly pressure washing of storefronts and walks</p></article>
    <article class="card"><p class="meta">Twice monthly, plus quarterly service</p><h3>Premium</h3><p>Everything in Standard, plus quarterly condition report with a ranked repair list and budget estimates for the coming year</p></article>
  </div>
  <p class="plan-note">Plan customers get priority scheduling and plan rates on repairs like crack sealing and restriping.</p>
</div></section>

<section class="section"><div class="wrap">
  <div class="graybox">
    <h2>What we don't do</h2>
    <p>Roofing, HVAC, plumbing, structural repairs and full parking lot repaving. We'll point you to someone who does.</p>
    <a class="btn" href="${WALK}">Book a Free Walkthrough ${arrow}</a>
  </div>
</div></section>`,
});

// ---------- ABOUT ----------
pages.push({
  path: '/about/', file: 'about/index.html',
  title: 'About Block Development Group | Shreveport–Bossier',
  description: 'Owner-run exterior maintenance company for commercial investors and property managers in Shreveport and Bossier City.',
  body: `
<section class="page-head"><div class="wrap"><h1>We make commercial properties worth more, and keep them that way.</h1></div></section>
<section class="section"><div class="wrap narrow prose">
  <p>Block Development Group improves and maintains the exteriors of commercial investment properties in Shreveport and Bossier City. We work for owners, investors and property managers who know that a clean, well-kept property leases faster and holds its rents.</p>
  <p>BDG is run by Nico, who walks every property and works every job. His background is in process improvement, so every property gets a written scope, a set schedule and a photo report after every visit. You always know what was done.</p>
  <p class="note"><strong>Service area:</strong> Shreveport, Bossier City, Haughton, Benton, Stonewall, Greenwood and nearby.</p>
</div></section>
${cta()}`,
});

// ---------- CONTACT ----------
const formAttrs = CONFIG.formspree
  ? `action="${CONFIG.formspree}" method="POST"`
  : `action="mailto:${CONFIG.email}" method="POST" enctype="text/plain"`;
pages.push({
  path: '/contact/', file: 'contact/index.html',
  title: 'Free Property Walkthrough | Block Development Group',
  description: 'Book a free walkthrough. Written scope and quote for commercial properties in Shreveport and Bossier City.',
  body: `
<section class="page-head"><div class="wrap">
  <h1>Book a free property walkthrough</h1>
  <p class="lead">Tell us about the property. We'll walk it, then send a written scope and quote for the project, a maintenance plan, or both.</p>
</div></section>
<section class="section"><div class="wrap narrow">
  <form id="estimate-form" class="form" ${formAttrs} data-formspree="${CONFIG.formspree ? '1' : ''}" data-phone="${CONFIG.phoneDisplay}">
    <label>Name<input name="name" type="text" autocomplete="name" required></label>
    <label>Company <span class="opt">(optional)</span><input name="company" type="text" autocomplete="organization"></label>
    <label>Phone<input name="phone" type="tel" inputmode="tel" autocomplete="tel" required></label>
    <label>Email<input name="email" type="email" inputmode="email" autocapitalize="none" autocomplete="email" required></label>
    <label>Property address<input name="address" type="text" autocomplete="street-address" enterkeyhint="next" required></label>
    <label>Property type
      <select name="property_type" required>
        <option value="" disabled selected>Select one</option>
        <option>Retail/strip center</option><option>Office/flex</option><option>Medical</option><option>Industrial</option><option>Apartments</option><option>Other</option>
      </select>
    </label>
    <label>I'm interested in <span class="opt">(optional)</span>
      <select name="interest">
        <option value="" selected>Select one</option>
        <option>Value-add project</option><option>Maintenance plan</option><option>Both</option><option>Not sure</option>
      </select>
    </label>
    <label>Did you recently buy this property? <span class="opt">(optional)</span>
      <select name="recent_purchase">
        <option value="" selected>Select one</option>
        <option>Yes</option><option>No</option>
      </select>
    </label>
    <label>Anything else? <span class="opt">(optional)</span><textarea name="notes" rows="4"></textarea></label>
    <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">
    <button class="btn" type="submit">Request My Walkthrough ${arrow}</button>
    <p class="form-msg" role="status" aria-live="polite"></p>
  </form>
  <p class="form-foot"><a href="${telHref}">${CONFIG.phoneDisplay}</a> · <a href="${mailHref}">${CONFIG.email}</a> · Serving Shreveport–Bossier City</p>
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
writeFileSync(join(OUT, '_redirects'), `# Pages from the previous version of the site\n/packages/ /services/ 301\n/maintenance-plan/ /services/ 301\n/service-area/ /about/ 301\n`);
console.log(`Built ${pages.length} pages -> ${OUT}`);
