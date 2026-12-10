// Block Development Group: static site generator. Run: node build.mjs  ->  site/
// Edit the CONFIG block, rebuild, deploy the site/ folder to any static host.
import { mkdirSync, writeFileSync, rmSync, cpSync, existsSync } from 'node:fs';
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
  phoneDisplay: '(443) 365-8539', // e.g. '(318) 555-0123'
  phoneTel: '+14433658539',                         // e.g. '+13185550123'
  email: 'nico@blockdevelopmentgroup.com',         // e.g. 'info@blockdevelopmentgroup.com'
  formspree: '',                        // e.g. 'https://formspree.io/f/xxxxxxx'. Empty = mailto fallback.
};
// ----------------------------

const phoneReady = !!CONFIG.phoneTel;
const emailReady = CONFIG.email.includes('@');
const telHref = phoneReady ? `tel:${CONFIG.phoneTel}` : '/contact/#estimate-form';
const mailHref = emailReady ? `mailto:${CONFIG.email}` : '/contact/#estimate-form';
const phoneShort = phoneReady ? CONFIG.phoneDisplay : 'Call Us';

const NAV = [
  ['/services/', 'Services'],
  ['/service-area/', 'Service Area'],
  ['/about/', 'About'],
  ['/contact/', 'Free Estimate'],
];

const mark = `<svg class="mark" viewBox="0 0 64 64" aria-hidden="true" fill="currentColor"><rect width="64" height="28"/><rect y="36" width="40" height="28"/><rect x="48" y="36" width="16" height="28"/></svg>`;

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

function layout({ path, title, description, body, schema = true, noindex = false }) {
  const canonical = CONFIG.url + path;
  const nav = NAV.map(([h, l]) => `<a href="${h}"${h === path ? ' aria-current="page"' : ''}>${l}</a>`).join('');
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    name: CONFIG.name,
    slogan: CONFIG.tagline,
    url: CONFIG.url,
    ...(phoneReady && { telephone: CONFIG.phoneTel }),
    ...(emailReady && { email: CONFIG.email }),
    address: { '@type': 'PostalAddress', addressLocality: 'Shreveport', addressRegion: 'LA', addressCountry: 'US' },
    areaServed: ['Shreveport', 'Bossier City', 'Haughton', 'Minden', 'Natchitoches', 'Stonewall', 'Mansfield', 'Marshall, TX', 'Caddo Parish', 'Bossier Parish'].map(n => ({ '@type': 'Place', name: n })),
    description: 'Veteran-owned commercial parking lot and property maintenance in Shreveport–Bossier City, Louisiana.',
    makesOffer: ['Crack sealing', 'Asphalt sealcoating', 'Parking lot line striping', 'Pothole patching', 'Pressure washing', 'Property cleanup'].map(n => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n } })),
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
    <a class="logo" href="/" aria-label="${CONFIG.name}, home">${mark}<span class="logo-text"><strong>Block</strong><small>Development Group</small></span></a>
    <nav class="nav" id="nav" aria-label="Main">${nav}</nav>
    <a class="hdr-phone" href="${telHref}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/></svg><span>${phoneShort}</span></a>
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
      <p>${CONFIG.tagline}.</p>
      <p>Veteran-owned &amp; operated.</p>
    </div>
    <div>
      <p class="foot-h">Contact</p>
      <p><a href="${telHref}">${CONFIG.phoneDisplay}</a></p>
      <p><a href="${mailHref}">${CONFIG.email}</a></p>
    </div>
    <div>
      <p class="foot-h">Service Area</p>
      <p>Shreveport–Bossier City, Haughton, Minden, Natchitoches, Stonewall, Mansfield and Marshall, TX.</p>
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

const cta = (headline = 'Get your free parking lot inspection.', text = "We'll walk the property, identify what needs attention, and hand you a written estimate. No pressure.", btn = 'Schedule My Free Estimate') => `
<section class="cta">
  <div class="wrap center">
    <h2>${headline}</h2>
    <p>${text}</p>
    <a class="btn btn-light" href="/contact/#estimate-form">${btn} <span class="arrow" aria-hidden="true">→</span></a>
  </div>
</section>`;

const pages = [];

// ---------- HOME ----------
pages.push({
  path: '/',
  file: 'index.html',
  title: 'Parking Lot Sealcoating & Maintenance Shreveport | Block Development Group',
  description: 'Veteran-owned parking lot sealcoating, crack sealing and line striping in Shreveport & Bossier City, Louisiana. Commercial parking lot maintenance across northwest Louisiana. Free estimates.',
  body: `
<section class="hero">
  <div class="wrap">
    <p class="eyebrow">Veteran-Owned &amp; Operated</p>
    <h1 class="display">Commercial Parking Lot Maintenance — Shreveport &amp; Bossier City</h1>
    <p class="lead">Crack sealing, sealcoating, and line striping. Protect your asphalt before you're replacing it.</p>
    <a class="btn btn-light" href="/contact/#estimate-form">Request a Free Inspection <span class="arrow" aria-hidden="true">→</span></a>
  </div>
</section>

<section class="trust" aria-label="Why choose us">
  <ul class="wrap trust-list">
    <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8z"/></svg>Veteran-Owned &amp; Operated</li>
    <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l8 3v6c0 5-3.4 9.3-8 11-4.6-1.7-8-6-8-11V5zm-1 13l6-6-1.4-1.4L11 12.2 8.4 9.6 7 11z"/></svg>Licensed &amp; Insured</li>
    <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 16.2l-3.5-3.5L4 14.1l5 5 11-11-1.4-1.4z"/></svg>Free Estimates</li>
    <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>Serving Northwest Louisiana</li>
  </ul>
</section>

<section class="section">
  <div class="wrap">
    <p class="eyebrow">Services</p>
    <h2 class="sec-title">What we do</h2>
    <div class="cards">
      <article class="card">
        <p class="meta">01 · Pavement</p>
        <h3>Pavement Maintenance</h3>
        <p>Crack sealing, sealcoating, line striping, and pothole repair</p>
        <a class="more" href="/services/#pavement">Learn more →</a>
      </article>
      <article class="card">
        <p class="meta">02 · Cleanup</p>
        <h3>Property Cleanup</h3>
        <p>Lot sweeping, debris removal, pressure washing, post-storm cleanup</p>
        <a class="more" href="/services/#cleanup">Learn more →</a>
      </article>
      <article class="card">
        <p class="meta">03 · Exterior</p>
        <h3>Exterior Maintenance</h3>
        <p>Dumpster pads, drainage clearing, minor concrete repair</p>
        <a class="more" href="/services/#exterior">Learn more →</a>
      </article>
    </div>
  </div>
</section>

<section class="section roi">
  <div class="wrap narrow">
    <h2>The math is simple.</h2>
    <p>Reseal your parking lot every 3–5 years for a few thousand dollars. Or replace the asphalt entirely in 10 years for $50,000 or more. We handle the maintenance. You protect the investment.</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <p class="eyebrow">Clients</p>
    <h2 class="sec-title">Who we serve</h2>
    <ul class="serve">
      <li>Strip malls</li><li>Office parks</li><li>Industrial facilities</li><li>Apartment complexes</li><li>Churches</li><li>Storage facilities</li><li>HOAs</li>
    </ul>
  </div>
</section>
${cta()}`,
});

// ---------- SERVICES ----------
const list = items => `<ul class="checks">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
pages.push({
  path: '/services/',
  file: 'services/index.html',
  title: 'Crack Sealing, Sealcoating & Line Striping Shreveport LA | Block Development Group',
  description: 'Crack sealing Shreveport LA, asphalt sealcoating, line striping, pothole patching, pressure washing and property cleanup for commercial properties in northwest Louisiana.',
  body: `
<section class="page-head"><div class="wrap">
  <h1>Commercial Parking Lot &amp; Property Maintenance Services</h1>
  <p class="lead">One reliable vendor for the pavement, cleanup and exterior work your property needs.</p>
</div></section>

<section class="section svc" id="pavement"><div class="wrap split">
  <div><h2>Pavement Maintenance</h2>
  <p>Your parking lot is one of the largest assets on your property — and one of the most neglected. Regular maintenance costs a fraction of full replacement and extends asphalt life by 10 years or more.</p></div>
  ${list(['Crack sealing', 'Asphalt sealcoating', 'Parking lot line striping &amp; marking', 'Pothole patching', 'Curb painting'])}
</div></section>

<section class="section svc alt" id="cleanup"><div class="wrap split">
  <div><h2>Property Cleanup &amp; Appearance</h2>
  <p>First impressions matter for your tenants and their customers. We keep your property clean, compliant, and presentable year-round.</p></div>
  ${list(['Parking lot sweeping', 'Debris &amp; trash removal', 'Pressure washing (storefronts, sidewalks, dumpster pads)', 'Post-storm cleanup', 'Graffiti removal'])}
</div></section>

<section class="section svc" id="exterior"><div class="wrap split">
  <div><h2>Exterior Maintenance</h2>
  <p>The small things add up. We handle the ongoing exterior work that keeps your property functional and your tenants satisfied.</p></div>
  ${list(['Dumpster pad cleaning &amp; repair', 'Drainage ditch clearing', 'Minor concrete repair (sidewalk cracks, curb damage)'])}
</div></section>

<section class="section"><div class="wrap">
  <div class="graybox">
    <h2>Have a project that doesn't fit neatly into one of these?</h2>
    <p>We're a full-service property maintenance company. If you've got site work, cleanup, hauling, or other property needs, reach out — we'd like to hear about it.</p>
    <a class="more" href="/contact/">Contact Us →</a>
  </div>
</div></section>
${cta()}`,
});

// ---------- SERVICE AREA ----------
pages.push({
  path: '/service-area/',
  file: 'service-area/index.html',
  title: 'Parking Lot Maintenance Northwest Louisiana | Shreveport & Bossier City | Block Development Group',
  description: 'Commercial parking lot contractor serving Caddo Parish, Bossier City, Haughton, Minden, Natchitoches, Stonewall, Mansfield and Marshall, TX. Sealcoating, crack sealing and line striping.',
  body: `
<section class="page-head"><div class="wrap">
  <h1>Serving the Shreveport–Bossier City Metro and Surrounding Areas</h1>
  <p class="lead">We provide commercial parking lot maintenance and property services across northwest Louisiana. Our primary service area includes:</p>
</div></section>
<section class="section"><div class="wrap">
  <ul class="serve">
    <li>Shreveport</li><li>Bossier City</li><li>Haughton</li><li>Minden</li><li>Natchitoches</li><li>Stonewall</li><li>Mansfield</li><li>Marshall, TX</li>
  </ul>
  <div class="map"><iframe title="Map of Shreveport, Louisiana" src="https://www.google.com/maps?q=Shreveport,+LA&amp;z=9&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>
</div></section>
${cta('Not sure if we cover your property?', 'Send us the address. If it is in northwest Louisiana, we will get you a free written estimate.', 'Request a Free Estimate')}`,
});

// ---------- ABOUT ----------
pages.push({
  path: '/about/',
  file: 'about/index.html',
  title: 'About Block Development Group | Veteran-Owned Property Maintenance Shreveport',
  description: 'Block Development Group is a veteran-owned property maintenance company in Shreveport, Louisiana, specializing in commercial parking lot sealcoating, crack sealing and line striping.',
  body: `
<section class="page-head"><div class="wrap"><h1>Veteran-Owned. Hands-On. Local.</h1></div></section>
<section class="section"><div class="wrap narrow prose">
  <p>Block Development Group is a veteran-owned property maintenance company based in Shreveport, Louisiana. We specialize in commercial parking lot maintenance — crack sealing, sealcoating, and line striping — for strip malls, office parks, industrial facilities, and apartment complexes across northwest Louisiana.</p>
  <p>We're not a brokerage or a referral service. We show up, we do the work, and we stand behind it.</p>
  <p class="note">We're a full-service property maintenance company. If you have other site maintenance or property work needs beyond what's listed, we'd like to hear about it.</p>
</div></section>
${cta()}`,
});

// ---------- CONTACT ----------
const formAttrs = CONFIG.formspree
  ? `action="${CONFIG.formspree}" method="POST"`
  : `action="${emailReady ? 'mailto:' + CONFIG.email : '#'}" method="POST" enctype="text/plain"`;
pages.push({
  path: '/contact/',
  file: 'contact/index.html',
  title: 'Free Parking Lot Inspection & Estimate Shreveport | Block Development Group',
  description: 'Request a free parking lot inspection and written estimate for sealcoating, crack sealing and line striping in Shreveport, Bossier City and northwest Louisiana.',
  body: `
<section class="page-head"><div class="wrap">
  <h1>Request Your Free Parking Lot Inspection</h1>
  <p class="lead">We'll walk the property, assess what it needs, and hand you a written estimate on the spot.</p>
  <a class="big-phone" href="${telHref}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z"/></svg>${CONFIG.phoneDisplay}</a>
</div></section>
<section class="section"><div class="wrap narrow">
  <form id="estimate-form" class="form" ${formAttrs} data-formspree="${CONFIG.formspree ? '1' : ''}">
    <label>Full Name<input name="name" type="text" autocomplete="name" required></label>
    <label>Company / Property Name<input name="company" type="text" autocomplete="organization" required></label>
    <label>Property Address<input name="address" type="text" autocomplete="street-address" required></label>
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
    <button class="btn" type="submit">Request My Free Estimate</button>
    <p class="form-msg" role="status" aria-live="polite"></p>
  </form>
</div></section>`,
});

pages.push({
  path: '/404.html', file: '404.html', schema: false, noindex: true,
  title: 'Page Not Found | Block Development Group',
  description: 'Page not found.',
  body: `<section class="page-head"><div class="wrap center"><h1>Page not found</h1><p class="lead">That page doesn't exist.</p><a class="btn" href="/">Back to Home</a></div></section>`,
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
const indexable = pages.filter(p => !p.noindex && p.file !== '404.html');
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexable.map(p => `  <url><loc>${CONFIG.url}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${CONFIG.url}/sitemap.xml\n`);
console.log(`Built ${pages.length} pages -> ${OUT}`);
if (!phoneReady || !emailReady || (!CONFIG.formspree && !emailReady))
  console.warn('WARNING: phone/email/form placeholders are still set in build.mjs CONFIG.');
