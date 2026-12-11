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
  ['/packages/', 'Packages'],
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
    description: 'Fixed-price cosmetic renovations for real estate investors in Shreveport–Bossier City, Louisiana: paint, flooring, fixtures and curb appeal.',
    makesOffer: ['Rent-ready renovation', 'Refresh renovation', 'Curb appeal'].map(n => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n } })),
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

const cta = (
  headline = 'Book a free walkthrough',
  text = "We'll walk the property with you or your property manager and send a written scope and fixed price within 48 hours.",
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
  title: 'Rental Renovations Shreveport | Block Development Group',
  description: 'Fixed-price rent-ready renovations for Shreveport–Bossier investors: paint, flooring, fixtures and curb appeal in about a week.',
  body: `
<section class="hero">
  <div class="wrap">
    <h1 class="display">Rent-ready renovations for Shreveport investors.</h1>
    <p class="lead">Fixed-price paint, flooring, fixtures and curb appeal, done in about a week, so your property rents faster and for more.</p>
    <div class="btns">
      <a class="btn btn-light" href="${WALK}">Book a Free Walkthrough ${arrow}</a>
      <a class="btn btn-ghost" href="/packages/">See Packages</a>
    </div>
  </div>
</section>

<section class="section"><div class="wrap split">
  <div>
    <h2>Every empty day costs you rent</h2>
    <p class="lead">A vacant rental earns nothing. We turn units fast, at a price you know before we start, with the same finishes every time so your properties stay consistent and easy to maintain.</p>
  </div>
  ${detailList([
    ['Fixed price', 'You get one number for the package, in writing, before work starts.'],
    ['About a week', 'Most rent-ready jobs on a 2-bedroom are done in about 7 days.'],
    ['Same finishes every time', 'One paint color system, one flooring line, one fixture set. Touch-ups are easy and every unit looks like it belongs to the same owner.'],
    ['The owner shows up', 'No sales rep. Nico walks the property, writes the scope and does the work.'],
  ])}
</div></section>

<section class="section alt">
  <div class="wrap">
    <h2 class="sec-title">Packages</h2>
    <div class="cards">
      <article class="card"><p class="meta">01</p><h3>Rent-ready</h3><p>Patch, paint, blinds, cover plates, locks, smoke detectors, trash-out, move-in clean</p></article>
      <article class="card"><p class="meta">02</p><h3>Refresh</h3><p>Rent-ready plus LVP flooring, cabinet paint and hardware, new light fixtures, bath refresh</p></article>
      <article class="card"><p class="meta">03</p><h3>Curb appeal</h3><p>Exterior trim paint, front door, house numbers and mailbox, landscape cleanup and mulch, pressure washing</p></article>
    </div>
    <p class="more-line"><a class="btn" href="/packages/">See What's Included ${arrow}</a></p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <h2 class="sec-title">How it works</h2>
    <div class="steps steps-4">
      <div class="step"><p class="meta">01</p><h3>Free walkthrough</h3><p>We walk the property with you or your property manager.</p></div>
      <div class="step"><p class="meta">02</p><h3>Written scope and price within 48 hours</h3><p>One package price, plus anything extra listed line by line.</p></div>
      <div class="step"><p class="meta">03</p><h3>Work starts</h3><p>50% deposit to schedule and buy materials.</p></div>
      <div class="step"><p class="meta">04</p><h3>Final walkthrough</h3><p>You check the work. Balance is due on completion.</p></div>
    </div>
  </div>
</section>

<section class="section roi">
  <div class="wrap">
    <p class="eyebrow">First property offer</p>
    <h2>New to working with us?</h2>
    <p>Take 10% off your first property. Send us another investor who hires us and you get $500 off your next job.</p>
  </div>
</section>
${cta('Got a unit turning over or a property you just bought?', 'Book a free walkthrough.')}`,
});

// ---------- PACKAGES ----------
pages.push({
  path: '/packages/', file: 'packages/index.html',
  title: 'Rent-Ready & Refresh Packages | Shreveport Investors',
  description: 'Rent-ready, Refresh with LVP flooring and fixtures, and Curb appeal. Every property gets its own written quote.',
  body: `
<section class="page-head"><div class="wrap">
  <h1>Fixed-price packages for rental and resale properties</h1>
  <p class="lead">Pick a package, add what the property needs, and get one price in writing before we start. Every property is different, so every quote is written for your property after the walkthrough.</p>
</div></section>

<section class="section" id="rent-ready"><div class="wrap split">
  <div>
    <h2>Rent-ready</h2>
    <p class="lead">For turnovers and fresh acquisitions in livable condition. About 7 days.</p>
  </div>
  ${list(['Drywall patch, sand and caulk', 'Full interior repaint, walls and trim, in our standard rental colors', 'Interior doors and frames painted', 'New outlet and switch cover plates', 'New 2-inch faux wood blinds', 'Exterior door locksets replaced or rekeyed', 'Smoke detectors replaced', 'Trash-out and haul-off', 'Move-in deep clean'])}
</div></section>

<section class="section alt" id="refresh"><div class="wrap split">
  <div>
    <h2>Refresh</h2>
    <p class="lead">Everything in Rent-ready, plus the updates that move rent and appraisal. About 2 weeks.</p>
  </div>
  ${list(['Carpet removed, LVP flooring in the main living areas', 'Kitchen cabinets painted, with new pulls and hinges', 'New light fixtures, installed by a licensed electrician', 'Bath refresh: mirror, towel bar, accessories, recaulk'])}
</div></section>

<section class="section" id="curb-appeal"><div class="wrap split">
  <div>
    <h2>Curb appeal</h2>
    <p class="lead">The first thing renters and buyers see. 2–3 days, and it pairs with either package.</p>
  </div>
  ${list(['Exterior trim and fascia paint', 'Front door painted, new handle set', 'New house numbers and mailbox', 'Landscape cleanup, trimming and fresh mulch', 'Driveway, walks and siding pressure washed'])}
</div></section>

<section class="section alt"><div class="wrap">
  <div class="graybox white">
    <h2>What's not included</h2>
    <p>Structural repairs, roofing, plumbing, HVAC and new electrical work. If we find rot, leaks, mold or wiring problems during the job, we stop, photograph it and price it separately before going further. Plumbing and electrical go to licensed trades.</p>
    <a class="btn" href="${WALK}">Book a Free Walkthrough ${arrow}</a>
  </div>
</div></section>`,
});

// ---------- ABOUT ----------
pages.push({
  path: '/about/', file: 'about/index.html',
  title: 'About Block Development Group | Shreveport–Bossier',
  description: 'Owner-run renovation company for real estate investors in Shreveport and Bossier City. Standard scopes, fixed prices.',
  body: `
<section class="page-head"><div class="wrap"><h1>Built to make your properties worth more</h1></div></section>
<section class="section"><div class="wrap narrow prose">
  <p>Block Development Group renovates rental and resale properties for real estate investors in Shreveport and Bossier City. We focus on the cosmetic work that changes what a property rents or sells for (paint, flooring, fixtures and curb appeal) and we do it at a fixed price on a short schedule.</p>
  <p>BDG is run by Nico, who walks every property, writes every scope and works on every job. His background is in process improvement: standard scopes, standard materials and a checklist on every unit, so the tenth job looks like the first.</p>
  <p>We're building Block Development Group the way developers build: one property at a time, measured by what it adds to the owner's bottom line.</p>
  <p class="note"><strong>Service area:</strong> Shreveport, Bossier City, Haughton, Benton, Stonewall and Greenwood. Farther out for multi-property jobs.</p>
  <p><a class="btn" href="${WALK}">Book a Free Walkthrough ${arrow}</a></p>
</div></section>`,
});

// ---------- CONTACT ----------
const formAttrs = CONFIG.formspree
  ? `action="${CONFIG.formspree}" method="POST"`
  : `action="mailto:${CONFIG.email}" method="POST" enctype="text/plain"`;
pages.push({
  path: '/contact/', file: 'contact/index.html',
  title: 'Free Property Walkthrough | Block Development Group',
  description: 'Book a free walkthrough. Written scope and fixed price within 48 hours for rentals in Shreveport and Bossier City.',
  body: `
<section class="page-head"><div class="wrap">
  <h1>Book a free walkthrough</h1>
  <p class="lead">Tell us about the property. We'll walk it with you or your property manager and send a written scope and fixed price within 48 hours.</p>
</div></section>
<section class="section"><div class="wrap narrow">
  <form id="estimate-form" class="form" ${formAttrs} data-formspree="${CONFIG.formspree ? '1' : ''}" data-phone="${CONFIG.phoneDisplay}">
    <label>Name<input name="name" type="text" autocomplete="name" required></label>
    <label>Phone<input name="phone" type="tel" autocomplete="tel" required></label>
    <label>Email<input name="email" type="email" autocomplete="email" required></label>
    <label>Property address<input name="address" type="text" autocomplete="street-address" required></label>
    <label>Property type
      <select name="property_type" required>
        <option value="" disabled selected>Select one</option>
        <option>Single-family</option><option>Duplex</option><option>Small multifamily (3–10 units)</option><option>Other</option>
      </select>
    </label>
    <label>Bedrooms / bathrooms <span class="opt">(optional)</span><input name="bed_bath" type="text"></label>
    <label>What do you need? <span class="opt">(optional)</span>
      <select name="need">
        <option value="" selected>Select one</option>
        <option>Rent-ready</option><option>Refresh</option><option>Curb appeal</option><option>Not sure</option>
      </select>
    </label>
    <label>When is it vacant? <span class="opt">(optional)</span><input name="vacant_date" type="date"></label>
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
writeFileSync(join(OUT, '_redirects'), `# Pages from the previous version of the site\n/services/ /packages/ 301\n/maintenance-plan/ /packages/ 301\n/service-area/ /about/ 301\n`);
console.log(`Built ${pages.length} pages -> ${OUT}`);
