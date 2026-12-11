// Shared layout and components. Every page is a function of `ctx`.

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const ICONS = {
  phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.800 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.300 1.100 6.100L12 16.900 6.600 19.800l1.100-6.100L3.200 9.400l6.100-.8z" fill="currentColor" stroke="none"/>',
  check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 7l9 6 9-6"/>',
  truck: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7.500" cy="17.500" r="1.800"/><circle cx="17.500" cy="17.500" r="1.800"/>',
  instagram: '<rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="12" cy="12" r="3.500"/><circle cx="16.800" cy="7.200" r=".8" fill="currentColor"/>',
  facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
  tiktok: '<path d="M14 4v10.500a3.500 3.500 0 1 1-3.500-3.500M14 4c.4 2.600 2 4.200 4.500 4.500"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="1"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  reset: '<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5"/>',
  chevL: '<path d="M15 5l-7 7 7 7"/>',
  chevR: '<path d="M9 5l7 7-7 7"/>',
  drag: '<path d="M9 6l-5 6 5 6M15 6l5 6-5 6"/>',
  sms: '<path d="M4 5h16v11H9l-5 4z"/>',
  shield: '<path d="M12 3l8 3v6c0 4.500-3.200 7.800-8 9-4.800-1.200-8-4.500-8-9V6z"/>',
};

export const icon = (name, cls = '') =>
  `<svg class="ic ${cls}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;

export function makeCtx({ config, images, credits, preview, demo, page }) {
  const depth = page.path === '' || page.file ? 0 : page.path.split('/').filter(Boolean).length;
  const root = depth === 0 ? '' : '../'.repeat(depth);
  const href = (p = '') => {
    if (/^(https?:|tel:|mailto:|sms:|#)/.test(p)) return p;
    const [path, hash = ''] = p.split('#');
    const isFile = /\.[a-z0-9]+$/i.test(path);
    let out = root + path;
    if (!isFile) out += preview ? 'index.html' : '';
    if (out === '') out = './';
    return out + (hash ? '#' + hash : '');
  };
  const asset = (p) => root + 'assets/' + p;
  const abs = (p = '') => config.siteUrl.replace(/\/$/, '') + '/' + p;
  const confirm = config.needsConfirmation || {};

  const img = (key, { alt = '', sizes = '100vw', cls = '', eager = false, pos = '' } = {}) => {
    const m = images[key];
    if (!m) return `<div class="img-missing ${cls}" role="img" aria-label="${esc(alt)}"></div>`;
    const widths = Object.keys(m.srcs).map(Number).sort((a, b) => a - b);
    const srcset = widths.map((w) => `${asset('img/' + m.srcs[w])} ${w}w`).join(', ');
    const focal = pos || (credits[key] && credits[key].focal) || '';
    const style = `background-color:${m.color}${focal ? `;object-position:${focal}` : ''}`;
    return `<img class="${cls}" src="${asset('img/' + m.srcs[widths[0]])}" srcset="${srcset}" sizes="${sizes}" width="${m.w}" height="${m.h}" alt="${esc(alt || (credits[key] && credits[key].alt) || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" style="${style}">`;
  };
  const imgUrl = (key, w) => {
    const m = images[key];
    if (!m) return '';
    const widths = Object.keys(m.srcs).map(Number).sort((a, b) => a - b);
    const pick = widths.find((x) => x >= w) || widths[widths.length - 1];
    return asset('img/' + m.srcs[pick]);
  };
  const tag = (label = 'Demo') => `<span class="demo-tag" title="Placeholder content, to be confirmed by the business owner">${esc(label)}</span>`;

  return { config, images, credits, preview, demo, page, root, href, asset, abs, img, imgUrl, confirm, tag };
}

export const logo = (ctx, { cls = '', eager = false } = {}) =>
  `<img class="logo-img ${cls}" src="${ctx.asset('img/brand/logo-on-dark-480.webp')}" srcset="${ctx.asset('img/brand/logo-on-dark-480.webp')} 480w, ${ctx.asset('img/brand/logo-on-dark-900.webp')} 900w" sizes="(min-width: 900px) 190px, 150px" width="480" height="139" alt="${esc(ctx.config.name)}" ${eager ? '' : 'loading="lazy"'} decoding="async">`;

export const btn = (ctx, { to, label, kind = 'primary', ic = 'arrow', attrs = '' }) =>
  `<a class="btn btn--${kind}" href="${ctx.href(to)}" ${attrs}><span>${label}</span>${ic ? icon(ic) : ''}</a>`;

export const eyebrow = (text) => `<p class="eyebrow"><span class="eyebrow__bar" aria-hidden="true"></span>${text}</p>`;

export const nav = [
  ['Home', ''],
  ['Services', 'services/'],
  ['Gallery', 'gallery/'],
  ['About Us', 'about/'],
  ['Contact', 'contact/'],
];

function head(ctx) {
  const { config, page } = ctx;
  const canonical = ctx.abs(page.path);
  const ogImage = ctx.abs('assets/img/brand/og-card.jpg');
  const schemas = [...(page.schema ? page.schema(ctx) : [])];
  if (page.breadcrumbs) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: page.breadcrumbs.map(([name, path], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name,
        item: ctx.abs(path),
      })),
    });
  }
  return `<!DOCTYPE html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
${ctx.preview ? `<meta name="claude:search" content="Demo website for Dream Bros Automotive, a mobile car detailing business in Miami. Visitors browse detailing packages with a live price guide, try a window tint shade slider, view a photo gallery and send a booking inquiry. Dark automotive design with a red accent and an animated logo intro.">\n` : ''}<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
${page.noindex ? '' : `<link rel="canonical" href="${canonical}">`}
<meta name="theme-color" content="#0a0a0b">
<meta name="format-detection" content="telephone=no">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(config.name)}">
<meta property="og:title" content="${esc(page.ogTitle || page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
${config.analytics.googleSiteVerification ? `<meta name="google-site-verification" content="${esc(config.analytics.googleSiteVerification)}">\n` : ''}<link rel="icon" href="${ctx.asset('img/brand/favicon-48.png')}" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="${ctx.asset('img/brand/apple-touch-icon.png')}">
<link rel="manifest" href="${ctx.root}site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,75..125,400..900;1,75..125,400..900&family=Inter:wght@400;500;600&display=swap">
<link rel="stylesheet" href="${ctx.asset('css/main.css')}">
<script>(function(d){var h=d.documentElement;h.className=h.className.replace('no-js','js');try{if(sessionStorage.getItem('db-intro'))h.className+=' intro-seen'}catch(e){}})(document)</script>
${schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
</head>`;
}

function header(ctx) {
  const { config, page } = ctx;
  const current = (path) => (path === '' ? page.path === '' : page.path.startsWith(path));
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header" data-header>
  <div class="site-header__inner">
    <a class="site-header__logo" href="${ctx.href('')}" aria-label="${esc(config.name)} home">${logo(ctx, { eager: true })}</a>
    <nav class="site-nav" aria-label="Main">
      <ul>
        ${nav.map(([label, path]) => `<li><a href="${ctx.href(path)}"${current(path) ? ' aria-current="page"' : ''}>${label}</a></li>`).join('\n        ')}
      </ul>
    </nav>
    <div class="site-header__cta">
      <a class="site-header__phone" href="tel:${config.phone.e164}" aria-label="Call ${config.phone.display}">${icon('phone')}<span>${config.phone.display}</span></a>
      ${btn(ctx, { to: 'contact/', label: 'Book Now', kind: 'primary btn--sm', ic: '' })}
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" data-menu-toggle>
        <span class="menu-toggle__bars" aria-hidden="true"><i></i><i></i></span>
        <span class="sr-only">Menu</span>
      </button>
    </div>
  </div>
</header>
<div class="mobile-menu" id="mobile-menu" data-menu hidden>
  <nav aria-label="Mobile">
    <ul>
      ${nav.map(([label, path], i) => `<li style="--i:${i}"><a href="${ctx.href(path)}"${current(path) ? ' aria-current="page"' : ''}><span class="mobile-menu__n">0${i + 1}</span>${label}</a></li>`).join('\n      ')}
    </ul>
  </nav>
  <div class="mobile-menu__foot">
    <a href="tel:${config.phone.e164}">${icon('phone')}${config.phone.display}</a>
    <span>${icon('clock')}${config.hours.summary}</span>
  </div>
</div>`;
}

const socialLinks = (ctx) =>
  Object.entries(ctx.config.social)
    .filter(([, url]) => url)
    .map(([name, url]) => `<a href="${url}" rel="noopener" target="_blank" aria-label="${ctx.config.name} on ${name[0].toUpperCase() + name.slice(1)}">${icon(name)}</a>`)
    .join('');

function footer(ctx) {
  const { config } = ctx;
  const a = config.address;
  return `<footer class="site-footer">
  <div class="wrap site-footer__grid">
    <div class="site-footer__brand">
      ${logo(ctx)}
      <p class="site-footer__tag">${esc(config.tagline)}.</p>
      <p>Mobile car detailing in ${config.serviceArea.join(' and ')}. We come to you.</p>
      <div class="social">${socialLinks(ctx)}</div>
    </div>
    <nav aria-label="Footer">
      <p class="site-footer__h">Explore</p>
      <ul>
        ${nav.map(([label, path]) => `<li><a href="${ctx.href(path)}">${label}</a></li>`).join('')}
      </ul>
    </nav>
    <nav aria-label="Services">
      <p class="site-footer__h">Services</p>
      <ul>
        <li><a href="${ctx.href('services/auto-detailing/')}">Auto Detailing</a></li>
        <li><a href="${ctx.href('services/window-tinting/')}">Window Tint Guide</a></li>
        <li><a href="${ctx.href('services/#mobile')}">Hotel Service</a></li>
        <li><a href="${ctx.href('services/#mobile')}">Mobile Tire Repair</a></li>
      </ul>
    </nav>
    <div>
      <p class="site-footer__h">Contact</p>
      <ul class="site-footer__contact">
        <li>${icon('phone')}<a href="tel:${config.phone.e164}">${config.phone.display}</a></li>
        <li>${icon('mail')}<a href="mailto:${config.email}">${config.email}</a></li>
        <li>${icon('pin')}<a href="${a.mapsUrl}" rel="noopener" target="_blank">${a.street}<br>${a.city}, ${a.region} ${a.postalCode}</a></li>
        <li>${icon('clock')}<span>${config.hours.summary}</span></li>
      </ul>
    </div>
  </div>
  <div class="wrap site-footer__base">
    <p>&copy; <span data-year>2026</span> ${esc(config.name)}. All rights reserved.</p>
    <p><a href="${ctx.href('privacy/')}">Privacy Policy</a></p>
    <p class="site-footer__credit">${esc(config.credit)}</p>
  </div>
</footer>
<div class="dock" data-dock>
  <a href="tel:${config.phone.e164}">${icon('phone')}<span>Call</span></a>
  <a href="${ctx.href('services/auto-detailing/#price-guide')}">${icon('star')}<span>Prices</span></a>
  <a class="dock__primary" href="${ctx.href('contact/')}">${icon('calendar')}<span>Book</span></a>
</div>`;
}

export function cta(ctx, { title = 'Ready to give your vehicle the attention it deserves?', text = '' } = {}) {
  const { config } = ctx;
  return `<section class="cta" aria-labelledby="cta-h">
  <div class="cta__media" aria-hidden="true">${ctx.img('stock/headlight', { sizes: '100vw', alt: '' })}</div>
  <div class="wrap cta__inner" data-reveal>
    ${eyebrow(config.hours.summary)}
    <h2 id="cta-h" class="display display--lg">${title}</h2>
    <p class="lede">${text || `Tell us about your car and where it is parked. We will bring the detail to you anywhere in ${config.serviceArea.join(' or ')}.`}</p>
    <div class="btn-row">
      ${btn(ctx, { to: 'contact/', label: 'Book an Appointment' })}
      ${btn(ctx, { to: `tel:${config.phone.e164}`, label: 'Call Our Team', kind: 'ghost', ic: 'phone' })}
    </div>
    <p class="cta__phone">or call <a href="tel:${config.phone.e164}">${config.phone.display}</a></p>
  </div>
</section>`;
}

export function pageHero(ctx, { kicker, title, text, image, crumbs = [], extra = '' }) {
  return `<section class="page-hero">
  <div class="page-hero__media" aria-hidden="true">${ctx.img(image, { sizes: '100vw', eager: true, alt: '' })}</div>
  <div class="wrap page-hero__inner">
    ${crumbs.length ? `<nav class="crumbs" aria-label="Breadcrumb"><ol>${crumbs.map(([n, p], i) => (i === crumbs.length - 1 ? `<li aria-current="page">${n}</li>` : `<li><a href="${ctx.href(p)}">${n}</a></li>`)).join('')}</ol></nav>` : ''}
    ${eyebrow(kicker)}
    <h1 class="display display--xl">${title}</h1>
    <p class="lede">${text}</p>
    ${extra}
  </div>
</section>`;
}

export function faq(items, id = 'faq') {
  return `<div class="faq" id="${id}">
  ${items
    .map(
      (f) => `<details class="faq__item">
    <summary><span>${esc(f.q)}</span><i aria-hidden="true"></i></summary>
    <div class="faq__a"><p>${esc(f.a)}</p></div>
  </details>`
    )
    .join('\n  ')}
</div>`;
}

export const faqSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export function businessSchema(ctx) {
  const { config } = ctx;
  const a = config.address;
  const sameAs = Object.values(config.social).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoWash',
    '@id': ctx.abs('#business'),
    name: config.name,
    url: ctx.abs(''),
    image: ctx.abs('assets/img/brand/og-card.jpg'),
    logo: ctx.abs('assets/img/brand/logo.png'),
    telephone: config.phone.e164,
    email: config.email,
    slogan: config.tagline,
    priceRange: '$95-$950',
    hasMap: a.mapsUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.city,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    areaServed: config.serviceArea.map((name) => ({ '@type': 'City', name: `${name}, FL` })),
    openingHoursSpecification: config.hours.days.map(([day, opens, closes]) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${day}`,
      opens,
      closes,
    })),
    sameAs,
  };
}

export function reviewsBlock(ctx, reviews) {
  const { config } = ctx;
  const r = config.rating;
  return `<section class="section reviews" aria-labelledby="reviews-h">
  <div class="wrap">
    <div class="section__head section__head--split" data-reveal>
      <div>
        ${eyebrow('Customer reviews')}
        <h2 id="reviews-h" class="display display--lg">Word gets around.</h2>
      </div>
      ${r.show ? `<div class="rating" role="img" aria-label="Rated ${r.value} out of 5 from ${r.count} reviews">
        <span class="rating__value">${r.value}</span>
        <span class="rating__stars" aria-hidden="true">${icon('star').repeat(5)}</span>
        <span class="rating__meta">${r.count} reviews · ${r.source}, ${r.checked}</span>
      </div>` : ''}
    </div>
    <div class="carousel" data-carousel>
      <div class="carousel__track" role="region" tabindex="0" aria-label="Customer reviews" data-carousel-track>
        ${reviews
          .map(
            (rv) => `<figure class="review">
          <span class="review__stars" aria-hidden="true">${icon('star').repeat(5)}</span>
          <blockquote><p>${esc(rv.text)}</p></blockquote>
          <figcaption><strong>${esc(rv.name)}</strong><span>via Google</span></figcaption>
        </figure>`
          )
          .join('\n        ')}
      </div>
      <div class="carousel__nav">
        <button type="button" class="round-btn" data-carousel-prev aria-label="Previous review">${icon('chevL')}</button>
        <button type="button" class="round-btn" data-carousel-next aria-label="Next review">${icon('chevR')}</button>
        ${ctx.confirm.reviews ? `<span class="carousel__note">${ctx.tag('Confirm')} Real public reviews. Owner to approve featuring them.</span>` : ''}
      </div>
    </div>
  </div>
</section>`;
}

export function layout(ctx, body) {
  return `${head(ctx)}
<body class="page-${ctx.page.id}">
${ctx.preview || ctx.demo ? '<p style="position:fixed;left:50%;bottom:calc(72px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:90;margin:0;padding:8px 14px;width:max-content;max-width:calc(100vw - 24px);background:#ffd34d;color:#111;font:600 12px/1.3 Inter,system-ui,sans-serif;border-radius:100px;box-shadow:0 6px 24px rgba(0,0,0,.6);text-align:center">Preview concept by LTGPEAK. Not the official Dream Bros Automotive website.</p>' : ''}
${ctx.page.intro ? ctx.page.intro(ctx) : ''}
${header(ctx)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(ctx)}
<script>window.DB_CONFIG=${JSON.stringify({
    phone: ctx.config.phone,
    email: ctx.config.email,
    name: ctx.config.name,
    form: { endpoint: ctx.config.form.endpoint, accessKey: ctx.config.form.accessKey },
  })}</script>
<script src="${ctx.asset('js/main.js')}" defer></script>
</body>
</html>
`;
}
