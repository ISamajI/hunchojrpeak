import { esc, icon, btn, eyebrow, cta, pageHero, faq, faqSchema, businessSchema, reviewsBlock } from './lib.mjs';
import { priceGuide, compare, steps, marquee } from './components.mjs';
import { tintConfigurator } from './configurator.mjs';
import { packages, mobileExtras, reviews, detailingFaq, tintFaq, whyUs, extraFeeNote, valuablesNote, vehicleSizes } from './data/content.mjs';

const area = (c) => c.serviceArea.join(' and ');

/* ───────────────────────── Home ───────────────────────── */

const intro = (ctx) => `<div class="intro" data-intro aria-hidden="true">
  <div class="intro__beam"></div>
  <div class="intro__lights"><i></i><i></i></div>
  <div class="intro__logo">
    <img src="${ctx.asset('img/brand/logo-on-dark-900.webp')}" width="900" height="260" alt="">
    <span class="intro__wipe"></span>
    <span class="intro__shine"></span>
    <span class="intro__glints"><i></i><i></i><i></i></span>
  </div>
  <p class="intro__tag">${esc(ctx.config.tagline)}</p>
  <div class="intro__line"></div>
  <button class="intro__skip" type="button" data-intro-skip tabindex="-1">Skip</button>
</div>`;

const galleryItems = [
  { key: 'shop/shop-5', real: true, cat: 'mobile', title: 'At your door', alt: 'A red Ferrari and a black Mercedes G-Class parked on the driveway of a modern Miami home under palm trees after a mobile detail', span: 'wide' },
  { key: 'shop/shop-3', real: true, cat: 'detail', title: 'Porsche 911, hand finished', alt: 'Front corner of a white Porsche 911 with a spotless headlight after detailing' },
  { key: 'stock/wheel', cat: 'detail', title: 'Wheels and calipers', span: 'tall' },
  { key: 'shop/shop-2', real: true, cat: 'detail', title: 'BMW, deep black gloss', alt: 'Glossy black BMW hood and headlight reflecting the lights of a parking garage after a detail' },
  { key: 'stock/wax', cat: 'wax', title: 'Wax protection' },
  { key: 'shop/shop-4', real: true, cat: 'detail', title: 'Clean to the wheel arches', alt: 'Side of a white Porsche 911 showing a clean silver five-spoke wheel and bright paint' },
  { key: 'stock/detail-interior', cat: 'interior', title: 'Interior care', span: 'wide' },
  { key: 'stock/portrait-car', cat: 'detail', title: 'Finish that holds the light', span: 'tall' },
  { key: 'stock/tint', cat: 'tint', title: 'Dark glass' },
  { key: 'stock/foam', cat: 'detail', title: 'Foam first' },
  { key: 'stock/headlight', cat: 'detail', title: 'Front-end detail' },
  { key: 'stock/miami', cat: 'mobile', title: 'Miami streets', span: 'wide' },
  { key: 'stock/tint-detail', cat: 'tint', title: 'Glass close-up', span: 'tall' },
  { key: 'stock/detailer', cat: 'wax', title: 'Machine finish' },
];

const galleryTile = (ctx, g, i, { sizes = '(min-width: 900px) 33vw, 50vw' } = {}) => {
  const alt = g.alt || (ctx.credits[g.key] && ctx.credits[g.key].alt) || g.title;
  return `<button type="button" class="tile${g.span ? ' tile--' + g.span : ''}" data-lightbox data-cat="${g.cat}" data-full="${ctx.imgUrl(g.key, 1600)}" data-title="${esc(g.title)}" data-alt="${esc(alt)}" data-reveal style="--d:${(i % 4) * 70}ms">
    ${ctx.img(g.key, { alt, sizes, pos: g.pos })}
    <span class="tile__cap"><span>${esc(g.title)}</span>${g.real ? '<em>Dream Bros work</em>' : ctx.confirm.stockPhotos ? '<em class="is-demo">Demo photo</em>' : ''}</span>
  </button>`;
};

const lightbox = () => `<dialog class="lightbox" data-lightbox-dialog aria-label="Photo viewer">
  <button type="button" class="round-btn lightbox__close" data-lightbox-close aria-label="Close photo viewer">${icon('close')}</button>
  <button type="button" class="round-btn lightbox__prev" data-lightbox-prev aria-label="Previous photo">${icon('chevL')}</button>
  <figure><img alt="" data-lightbox-img><figcaption data-lightbox-cap aria-live="polite"></figcaption></figure>
  <button type="button" class="round-btn lightbox__next" data-lightbox-next aria-label="Next photo">${icon('chevR')}</button>
</dialog>`;

const servicePanels = (ctx) => {
  const c = ctx.config;
  const items = [
    {
      key: 'stock/foam', n: '01', title: 'Automotive Detailing', to: 'services/auto-detailing/',
      text: 'Hand wash, deep interior work and tire dressing, brought to your driveway. Classic, Luxury and Supreme packages.',
      points: ['Exterior hand wash and dry', 'Interior vacuum and wipe-down', 'From $110'],
    },
    {
      key: 'stock/wax', n: '02', title: 'Wash & Wax Protection', to: 'services/auto-detailing/#packages',
      text: 'A full wax coat that brings the color back to a wet-look, showroom finish and helps the paint hold it.',
      points: ['Complete exterior wax', 'Full detail wash included', 'Listed at $320'],
    },
    {
      key: 'stock/detail-interior', n: '03', title: 'Interior Shampoo', to: 'services/auto-detailing/#packages',
      text: 'Carpets, mats and seats shampooed to lift stains and the odors that come with coffee, pets and Miami beach days.',
      points: ['Carpets, mats and seats', 'Dash and door frames', 'Listed at $280'],
    },
    {
      key: 'stock/tint', n: '04', title: 'Window Tinting', to: 'services/window-tinting/', pending: ctx.confirm.windowTinting,
      text: 'Cooler cabin, less glare and a sharper profile. Try shades on our simulator, then ask us about options for your car.',
      points: ['Heat and UV reduction', 'Privacy and glare control', 'Shade simulator'],
    },
  ];
  return `<div class="panels" data-panels>
  ${items
    .map(
      (s, i) => `<article class="panel${i === 0 ? ' is-active' : ''}" data-panel>
    <div class="panel__media">${ctx.img(s.key, { sizes: '(min-width: 900px) 50vw, 100vw' })}</div>
    <button type="button" class="panel__tab" data-panel-tab aria-expanded="${i === 0}"><span class="panel__n">${s.n}</span><span class="panel__tab-title">${s.title}</span></button>
    <div class="panel__body">
      <span class="panel__n">${s.n}</span>
      <h3>${s.title}</h3>${s.pending ? ctx.tag('Owner to confirm') : ''}
      <p>${s.text}</p>
      <ul class="ticks">${s.points.map((p) => `<li>${icon('check')}<span>${p}</span></li>`).join('')}</ul>
      <div class="btn-row">
        ${btn(ctx, { to: s.to, label: 'Learn More', kind: 'light' })}
        <a class="link-arrow" href="${ctx.href('contact/')}?service=${s.n === '04' ? 'tint' : s.n === '02' ? 'wax' : s.n === '03' ? 'shampoo' : 'supreme'}">Book this ${icon('arrow')}</a>
      </div>
    </div>
  </article>`
    )
    .join('\n  ')}
</div>`;
};

const home = {
  id: 'home',
  path: '',
  title: 'Dream Bros Automotive | Mobile Car Detailing in Miami, FL',
  description: 'Mobile car detailing in Miami and Miami Beach. Hand wash, interior detailing, shampoo and wax at your home, office or hotel. Open daily. (305) 748-1633.',
  intro,
  schema: (ctx) => [
    businessSchema(ctx),
    { '@context': 'https://schema.org', '@type': 'WebSite', name: ctx.config.name, url: ctx.abs('') },
  ],
  body: (ctx) => {
    const c = ctx.config;
    return `<section class="hero" data-hero>
  <div class="hero__media" aria-hidden="true">
    ${ctx.img('stock/hero', { sizes: '100vw', eager: true, cls: 'hero__img', alt: '' })}
    <div class="hero__spot">${ctx.img('stock/hero', { sizes: '100vw', eager: true, cls: 'hero__img', alt: '' })}</div>
  </div>
  <div class="wrap hero__inner">
    <p class="eyebrow hero__eyebrow"><span class="eyebrow__bar" aria-hidden="true"></span>Mobile detailing · Miami, FL</p>
    <h1 class="display display--hero"><span class="line"><span>Your vehicle deserves</span></span><span class="line"><span>more than <em>ordinary.</em></span></span></h1>
    <p class="lede hero__lede">Premium automotive care, delivered to your door. Hand washed, detailed inside and out, and finished so well you fall in love with your car all over again.</p>
    <div class="btn-row hero__btns">
      ${btn(ctx, { to: 'contact/', label: 'Book an Appointment' })}
      ${btn(ctx, { to: 'services/', label: 'Explore Our Services', kind: 'ghost' })}
    </div>
  </div>
  <p class="hero__hint" aria-hidden="true"><i></i>Move your cursor to inspect the finish</p>
  <a class="hero__scroll" href="#trust" aria-label="Scroll to learn more"><span></span></a>
</section>

<section class="trust" id="trust" aria-label="At a glance">
  <div class="wrap trust__grid">
    ${c.rating.show ? `<div class="trust__item" data-reveal><span class="trust__big">${c.rating.value}<small>${icon('star')}</small></span><span class="trust__label">${c.rating.count} customer reviews<br><em>${c.rating.source}</em></span></div>` : ''}
    <div class="trust__item" data-reveal style="--d:80ms"><span class="trust__big">7<small>days</small></span><span class="trust__label">Open every day<br><em>9 AM to 6 PM</em></span></div>
    <div class="trust__item" data-reveal style="--d:160ms"><span class="trust__big">${icon('truck')}</span><span class="trust__label">We come to you<br><em>Home, office or hotel</em></span></div>
    <div class="trust__item" data-reveal style="--d:240ms"><span class="trust__big">${icon('pin')}</span><span class="trust__label">${area(c)}<br><em>${c.address.street}, ${c.address.city}</em></span></div>
  </div>
</section>

<section class="section services" id="services" aria-labelledby="services-h">
  <div class="wrap">
    <div class="section__head section__head--split" data-reveal>
      <div>
        ${eyebrow('What we do')}
        <h2 id="services-h" class="display display--lg">Care for every surface.</h2>
      </div>
      <p class="lede">From a quick maintenance detail to a full wash, wax and shampoo. Choose a service to see what goes into it.</p>
    </div>
    <div data-reveal>${servicePanels(ctx)}</div>
    <div class="extras" id="also">
      ${mobileExtras.map((m, i) => `<a class="extra" href="${ctx.href('services/#mobile')}" data-reveal style="--d:${i * 80}ms"><span class="extra__price">${m.price}</span><h3>${m.name}</h3><p>${m.blurb}</p></a>`).join('\n      ')}
    </div>
  </div>
</section>

${marquee(['Hand wash', 'Deep interior', 'Wax protection', 'Interior shampoo', 'Luxury care', 'Hotel service', 'We come to you'])}

${priceGuide(ctx, { compact: true })}

<section class="section why" aria-labelledby="why-h">
  <div class="wrap why__grid">
    <div class="why__media" data-reveal>
      ${ctx.img('shop/shop-5', { alt: 'A red Ferrari and a black Mercedes G-Class on the driveway of a Miami home after a Dream Bros mobile detail', sizes: '(min-width: 900px) 45vw, 100vw' })}
      <span class="why__badge">Real Dream Bros job · Miami</span>
    </div>
    <div>
      <div data-reveal>
        ${eyebrow('Why choose us')}
        <h2 id="why-h" class="display display--lg">We do things differently.</h2>
        <p class="lede">We come to you, work by hand and take the time each package lists.</p>
      </div>
      <ol class="why__list">
        ${whyUs.map((w, i) => `<li data-reveal style="--d:${i * 70}ms"><span class="why__n">0${i + 1}</span><div><h3>${w.title}</h3><p>${w.text}</p></div></li>`).join('\n        ')}
      </ol>
    </div>
  </div>
</section>

<section class="section gallery-teaser" aria-labelledby="gal-h">
  <div class="wrap">
    <div class="section__head section__head--split" data-reveal>
      <div>
        ${eyebrow('Featured vehicles')}
        <h2 id="gal-h" class="display display--lg">The finish speaks for itself.</h2>
      </div>
      ${btn(ctx, { to: 'gallery/', label: 'View Full Gallery', kind: 'ghost' })}
    </div>
    <div class="mosaic">
      ${galleryItems.slice(0, 6).map((g, i) => galleryTile(ctx, g, i)).join('\n      ')}
    </div>
  </div>
  ${lightbox()}
</section>

<section class="section how" aria-labelledby="how-h">
  <div class="wrap">
    <div class="section__head" data-reveal>
      ${eyebrow('How it works')}
      <h2 id="how-h" class="display display--lg">Three steps. Zero trips.</h2>
    </div>
    ${steps()}
  </div>
</section>

<section class="section about-teaser" aria-labelledby="about-h">
  <div class="wrap about-teaser__grid">
    <div data-reveal>
      ${eyebrow('About us')}
      <h2 id="about-h" class="display display--lg">${esc(c.tagline)}.</h2>
      <blockquote class="pull">“At Dream Bros we do things differently. We are passionate about our work. We only use top-notch products delivered with our best customer service.”</blockquote>
      <p>Our passionate detailers will make you fall in love with your car all over again. ${ctx.confirm.about ? ctx.tag('Confirm') : ''}</p>
      ${btn(ctx, { to: 'about/', label: 'Meet Dream Bros', kind: 'ghost' })}
    </div>
    <div class="about-teaser__media" data-reveal style="--d:120ms">
      ${ctx.img('shop/shop-3', { alt: 'White Porsche 911 front corner, freshly detailed by Dream Bros Automotive', sizes: '(min-width: 900px) 40vw, 100vw' })}
      ${ctx.img('stock/detailer', { sizes: '(min-width: 900px) 22vw, 50vw' })}
    </div>
  </div>
</section>

${reviewsBlock(ctx, reviews)}

${cta(ctx)}`;
  },
};

/* ───────────────────────── Services index ───────────────────────── */

const services = {
  id: 'services',
  path: 'services/',
  title: 'Mobile Car Detailing Services Miami | Dream Bros',
  description: 'Mobile detailing, wash and wax, interior shampoo, hotel valet detailing and mobile flat tire repair in Miami and Miami Beach. See services and prices.',
  breadcrumbs: [['Home', ''], ['Services', 'services/']],
  schema: (ctx) => [businessSchema(ctx)],
  body: (ctx) => {
    const c = ctx.config;
    const big = [
      { key: 'stock/foam', title: 'Automotive Detailing', to: 'services/auto-detailing/', text: 'Seven packages, from a maintenance Classic Detail to the Full Package with wash, wax and interior shampoo. All mobile.', meta: 'From $110 · 1 hr 15 min and up', points: ['Hand wash and dry', 'Deep interior options', 'Wax and shampoo add-ons'] },
      { key: 'stock/tint', title: 'Window Tinting', to: 'services/window-tinting/', pending: ctx.confirm.windowTinting, text: 'Understand shades and Florida’s limits with our interactive simulator, then ask us about tint for your vehicle.', meta: 'By quote', points: ['Heat and UV reduction', 'Privacy and glare control', 'Florida shade guide'] },
    ];
    return `${pageHero(ctx, {
      kicker: 'Services',
      title: 'Everything your car needs, <em>wherever it is.</em>',
      text: `Dream Bros Automotive is a mobile auto care team serving ${area(c)}. Pick a service below, or call ${c.phone.display} and tell us what the car needs.`,
      image: 'stock/headlight',
      crumbs: services.breadcrumbs,
    })}

<section class="section">
  <div class="wrap feature-list">
    ${big
      .map(
        (s, i) => `<article class="feature${i % 2 ? ' feature--flip' : ''}" data-reveal>
      <a class="feature__media" href="${ctx.href(s.to)}" tabindex="-1" aria-hidden="true">${ctx.img(s.key, { sizes: '(min-width: 900px) 55vw, 100vw', pos: s.pos })}</a>
      <div class="feature__body">
        <span class="feature__n">0${i + 1}</span>
        <h2 class="display display--md">${s.title}</h2>${s.pending ? ctx.tag('Owner to confirm') : ''}
        <p class="feature__meta">${s.meta}</p>
        <p>${s.text}</p>
        <ul class="ticks">${s.points.map((p) => `<li>${icon('check')}<span>${p}</span></li>`).join('')}</ul>
        <div class="btn-row">
          ${btn(ctx, { to: s.to, label: 'Learn More' })}
          ${btn(ctx, { to: 'contact/', label: 'Request a Booking', kind: 'ghost', ic: '' })}
        </div>
      </div>
    </article>`
      )
      .join('\n    ')}
  </div>
</section>

<section class="section section--alt" id="mobile" aria-labelledby="mobile-h">
  <div class="wrap">
    <div class="section__head" data-reveal>
      ${eyebrow('Also on call')}
      <h2 id="mobile-h" class="display display--lg">More ways we come to you.</h2>
      <p class="lede">The same team handles more than detailing. These services are listed on our booking page too.</p>
    </div>
    <div class="extras extras--lg">
      ${mobileExtras.map((m, i) => `<article class="extra" data-reveal style="--d:${i * 80}ms"><span class="extra__price">${m.price}</span><h3>${m.name}</h3><p>${m.blurb}</p><a class="link-arrow" href="${ctx.href('contact/')}?service=${m.id}">Ask about this ${icon('arrow')}</a></article>`).join('\n      ')}
    </div>
    <p class="fineprint">Prices as listed on the shop’s booking page, ${c.rating.checked}. ${ctx.confirm.prices ? ctx.tag('Confirm') : ''}</p>
  </div>
</section>

<section class="section how">
  <div class="wrap">
    <div class="section__head" data-reveal>
      ${eyebrow('How it works')}
      <h2 class="display display--lg">Three steps. Zero trips.</h2>
    </div>
    ${steps()}
  </div>
</section>

${cta(ctx, { title: 'Not sure which service fits?', text: 'Tell us about the car and we will point you to the right package.' })}`;
  },
};

/* ───────────────────────── Auto detailing ───────────────────────── */

const fmtPrice = (p) => {
  const vals = [...new Set(Object.values(p.prices))];
  return vals.length === 1 ? `$${vals[0]}` : `$${Math.min(...vals)}–$${Math.max(...vals)}`;
};

const detailing = {
  id: 'detailing',
  path: 'services/auto-detailing/',
  title: 'Mobile Car Detailing Miami: Packages & Prices | Dream Bros',
  description: 'Mobile car detailing in Miami and Miami Beach. Classic Detail from $110, Supreme Deep Detail, interior shampoo, wash and wax. We come to you, open daily.',
  breadcrumbs: [['Home', ''], ['Services', 'services/'], ['Auto Detailing', 'services/auto-detailing/']],
  schema: (ctx) => [
    businessSchema(ctx),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      serviceType: 'Mobile car detailing',
      name: 'Mobile Auto Detailing',
      provider: { '@id': ctx.abs('#business') },
      areaServed: ctx.config.serviceArea.map((name) => ({ '@type': 'City', name: `${name}, FL` })),
      url: ctx.abs('services/auto-detailing/'),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Detailing packages',
        itemListElement: packages.map((p) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: p.name, description: p.blurb },
          priceCurrency: 'USD',
          price: Math.min(...Object.values(p.prices)),
        })),
      },
    },
    faqSchema(detailingFaq),
  ],
  body: (ctx) => {
    const c = ctx.config;
    return `${pageHero(ctx, {
      kicker: 'Automotive detailing',
      title: 'Mobile car detailing in Miami, <em>done by hand.</em>',
      text: `Exterior hand wash, deep interior work, shampoo and wax protection, carried out at your home, office or hotel in ${area(c)}.`,
      image: 'stock/wax',
      crumbs: detailing.breadcrumbs,
      extra: `<div class="btn-row">${btn(ctx, { to: 'contact/?service=supreme', label: 'Book an Appointment' })}${btn(ctx, { to: '#price-guide', label: 'See Prices', kind: 'ghost', ic: '' })}</div>`,
    })}

<section class="section" aria-labelledby="ov-h">
  <div class="wrap split">
    <div data-reveal>
      ${eyebrow('Overview')}
      <h2 id="ov-h" class="display display--lg">A proper detail, without the drive.</h2>
      <p class="lede">Detailing is more than a wash. It is the slow, careful work of cleaning every surface of a vehicle and leaving it protected.</p>
      <p>Our detailers arrive with what the job needs and work through the car by hand: paint, glass, wheels and tires outside, then carpets, mats, seats, console and vents inside. Choose a quick maintenance detail for a car that is cleaned often, or a deeper package when it has been a while.</p>
      <p>Every package below is a mobile service. Tell us where the car will be and we will take it from there.</p>
    </div>
    <div class="split__media" data-reveal style="--d:120ms">
      ${ctx.img('shop/shop-2', { alt: 'Glossy black BMW hood reflecting garage lights after a Dream Bros detail', sizes: '(min-width: 900px) 45vw, 100vw' })}
      <span class="why__badge">Real Dream Bros job</span>
    </div>
  </div>
</section>

<section class="section section--alt" aria-labelledby="ben-h">
  <div class="wrap">
    <div class="section__head" data-reveal>
      ${eyebrow('Benefits')}
      <h2 id="ben-h" class="display display--lg">Why regular detailing pays off.</h2>
    </div>
    <div class="benefits">
      ${[
        ['shield', 'Protects the paint', 'Salt air, sun and afternoon rain are hard on a finish in Miami. Hand washing and wax help the paint keep its color and gloss.'],
        ['star', 'A cabin you enjoy', 'Vacuumed carpets, clean vents and a fresh scent change how every drive feels.'],
        ['check', 'Holds its value', 'A car that is kept clean inside and out simply presents better when it is time to sell or return a lease.'],
        ['clock', 'Saves your time', 'We come to you, so the detail happens while you work, rest or enjoy your stay.'],
      ]
        .map(([ic, t, d], i) => `<article class="benefit" data-reveal style="--d:${i * 70}ms">${icon(ic)}<h3>${t}</h3><p>${d}</p></article>`)
        .join('\n      ')}
    </div>
  </div>
</section>

${priceGuide(ctx)}

<section class="section" id="packages" aria-labelledby="pk-h">
  <div class="wrap">
    <div class="section__head" data-reveal>
      ${eyebrow('Detailing packages')}
      <h2 id="pk-h" class="display display--lg">Every package, in full.</h2>
      <p class="lede">What is included in each service, exactly as we list it. ${ctx.confirm.prices ? ctx.tag('Confirm') : ''}</p>
    </div>
    <div class="packs">
      ${packages
        .map(
          (p, i) => `<article class="pack${p.featured ? ' pack--featured' : ''}" id="pack-${p.id}" data-reveal style="--d:${(i % 3) * 70}ms">
        ${p.featured ? '<span class="pack__flag">Most thorough wash</span>' : ''}
        <p class="pack__kicker">${esc(p.kicker)}</p>
        <h3>${esc(p.name)}</h3>
        <p class="pack__price">${fmtPrice(p)}</p>
        <p class="pack__dur">${icon('clock')}${esc(p.duration)}</p>
        <p>${esc(p.blurb)}</p>
        <ul class="ticks">${p.includes.map((x) => `<li>${icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul>
        ${Object.keys(p.prices).some((k) => p.prices[k] !== p.prices.sedan) ? `<dl class="pack__sizes">${vehicleSizes.map((v) => `<div><dt>${v.label}</dt><dd>$${p.prices[v.id]}</dd></div>`).join('')}</dl>` : ''}
        ${p.priceNote ? `<p class="fineprint">${esc(p.priceNote)}</p>` : ''}
        ${p.caveat ? `<p class="fineprint">${esc(p.caveat)}</p>` : ''}
        <a class="btn btn--${p.featured ? 'primary' : 'ghost'} btn--block" href="${ctx.href('contact/')}?service=${p.id}"><span>Book ${esc(p.name)}</span>${icon('arrow')}</a>
      </article>`
        )
        .join('\n      ')}
    </div>
    <div class="notes" data-reveal>
      <p>${icon('clock')}<span><strong>Cancellations.</strong> ${esc(c.booking.policy)}</span></p>
      <p>${icon('shield')}<span><strong>Extra cleaning.</strong> ${esc(extraFeeNote)}</span></p>
      <p>${icon('check')}<span><strong>Before we arrive.</strong> ${esc(valuablesNote)}</span></p>
    </div>
  </div>
</section>

<section class="section section--alt" aria-labelledby="dfaq-h">
  <div class="wrap narrow">
    <div class="section__head" data-reveal>
      ${eyebrow('Questions')}
      <h2 id="dfaq-h" class="display display--lg">Car detailing FAQ.</h2>
    </div>
    ${faq(detailingFaq)}
    <p class="after-faq">Thinking about darker glass too? See the <a href="${ctx.href('services/window-tinting/')}">window tint guide and shade simulator</a>.${ctx.confirm.windowTinting ? ' ' + ctx.tag('Owner to confirm') : ''}</p>
  </div>
</section>

${cta(ctx, { title: 'Ready for that just-detailed feeling?' })}`;
  },
};

/* ───────────────────────── Window tinting ───────────────────────── */

const tinting = {
  id: 'tinting',
  path: 'services/window-tinting/',
  noindexIf: 'windowTinting',
  title: 'Window Tint Shade Simulator & Florida Guide | Dream Bros',
  description: 'Thinking about window tint in Miami? Try shades on an interactive tint simulator and learn Florida’s legal tint limits for sedans, SUVs and trucks.',
  breadcrumbs: [['Home', ''], ['Services', 'services/'], ['Window Tinting', 'services/window-tinting/']],
  schema: (ctx) => (ctx.confirm.windowTinting ? [] : [businessSchema(ctx), faqSchema(tintFaq)]),
  body: (ctx) => {
    const c = ctx.config;
    const pending = ctx.confirm.windowTinting;
    return `${pageHero(ctx, {
      kicker: 'Window tinting',
      title: 'Cooler, sharper, <em>more private.</em>',
      text: 'Window tint changes how a car looks and how it feels on a Miami afternoon. Explore shades below, then ask us what suits your vehicle.',
      image: 'stock/tint',
      crumbs: tinting.breadcrumbs,
      extra: `<div class="btn-row">${btn(ctx, { to: 'contact/?service=tint', label: 'Ask About Tint' })}${btn(ctx, { to: '#simulator', label: 'Try the Simulator', kind: 'ghost', ic: '' })}</div>`,
    })}
${pending ? `<div class="wrap"><p class="notice">${ctx.tag('Owner to confirm')} <span>Window tinting is not listed on the shop’s public booking page. This page is ready to go, but should only be published once the owner confirms the service, film options and pricing.</span></p></div>` : ''}

<section class="section" id="simulator" aria-labelledby="sim-h">
  <div class="wrap">
    <div class="section__head" data-reveal>
      ${eyebrow('3D tint configurator')}
      <h2 id="sim-h" class="display display--lg">See the shade before you choose.</h2>
      <p class="lede">Turn the car, pick a shade and watch the glass change. Anything darker than Florida allows is flagged.</p>
    </div>
    <div data-reveal>${tintConfigurator(ctx)}</div>
  </div>
</section>

<section class="section section--alt" aria-labelledby="tb-h">
  <div class="wrap">
    <div class="section__head" data-reveal>
      ${eyebrow('Benefits')}
      <h2 id="tb-h" class="display display--lg">What tint does for you.</h2>
    </div>
    <div class="benefits">
      ${[
        ['shield', 'Blocks UV', 'Quality film filters most ultraviolet light, which is easier on your skin and on leather, dashboards and trim.'],
        ['clock', 'Less heat', 'Film that rejects solar heat helps the cabin cool down faster and eases the load on the air conditioning.'],
        ['star', 'Cuts glare', 'Softer light through the glass makes low sun and night-time headlights less tiring.'],
        ['check', 'Adds privacy', 'Darker glass keeps the cabin and what is in it out of plain view, and gives the car a cleaner profile.'],
      ]
        .map(([ic, t, d], i) => `<article class="benefit" data-reveal style="--d:${i * 70}ms">${icon(ic)}<h3>${t}</h3><p>${d}</p></article>`)
        .join('\n      ')}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="to-h">
  <div class="wrap split">
    <div class="split__media" data-reveal>
      ${ctx.img('stock/tint-detail', { sizes: '(min-width: 900px) 40vw, 100vw' })}
    </div>
    <div data-reveal style="--d:120ms">
      ${eyebrow('Tint options')}
      <h2 id="to-h" class="display display--lg">Film types, in plain terms.</h2>
      <p>Tint films differ in more than darkness. These are the common families you will hear about. ${ctx.tag('Placeholder')}</p>
      <dl class="deflist">
        <div><dt>Dyed film</dt><dd>The classic dark look and the entry price point. Adds privacy and cuts glare.</dd></div>
        <div><dt>Carbon film</dt><dd>A deeper, matte black finish that resists fading and rejects more heat than dyed film.</dd></div>
        <div><dt>Ceramic film</dt><dd>The strongest heat rejection for a given shade, so even lighter tints keep the cabin cooler.</dd></div>
      </dl>
      <p class="fineprint">General information only. The films, brands, shades, warranty and pricing offered by Dream Bros Automotive will be listed here once confirmed with the owner.</p>
      ${btn(ctx, { to: 'contact/?service=tint', label: 'Ask About Tint Options' })}
    </div>
  </div>
</section>

<section class="section section--alt" aria-labelledby="tfaq-h">
  <div class="wrap narrow">
    <div class="section__head" data-reveal>
      ${eyebrow('Questions')}
      <h2 id="tfaq-h" class="display display--lg">Window tint FAQ.</h2>
    </div>
    ${faq(tintFaq)}
    <p class="after-faq">Fresh tint looks best on a clean car. See our <a href="${ctx.href('services/auto-detailing/')}">mobile detailing packages</a>.</p>
  </div>
</section>

${cta(ctx, { title: 'Want to talk tint for your car?', text: `Send your year, make and model, or call ${c.phone.display}. We will tell you what is available.` })}`;
  },
};

/* ───────────────────────── Gallery ───────────────────────── */

const gallery = {
  id: 'gallery',
  path: 'gallery/',
  title: 'Car Detailing Gallery | Dream Bros Automotive Miami',
  description: 'See the finish Dream Bros Automotive leaves behind: detailed exotics, luxury SUVs and daily drivers across Miami and Miami Beach.',
  breadcrumbs: [['Home', ''], ['Gallery', 'gallery/']],
  schema: (ctx) => [businessSchema(ctx)],
  body: (ctx) => {
    const cats = [['all', 'All'], ['detail', 'Detailing'], ['wax', 'Wax & polish'], ['interior', 'Interior'], ...(ctx.confirm.windowTinting ? [] : [['tint', 'Tint']]), ['mobile', 'On location']];
    return `${pageHero(ctx, {
      kicker: 'Gallery',
      title: 'The finish <em>speaks for itself.</em>',
      text: 'A look at the level of clean we aim for on every vehicle. Tap any photo to view it full size.',
      image: 'stock/portrait-car',
      crumbs: gallery.breadcrumbs,
    })}

<section class="section">
  <div class="wrap">
    <div class="filters" role="group" aria-label="Filter photos" data-filters>
      ${cats.map(([id, label], i) => `<button type="button" class="filter${i === 0 ? ' is-active' : ''}" data-filter="${id}" aria-pressed="${i === 0}">${label}</button>`).join('')}
    </div>
    <p class="sr-only" role="status" data-filter-status></p>
    <div class="mosaic mosaic--full" data-gallery>
      ${galleryItems.map((g, i) => galleryTile(ctx, g, i)).join('\n      ')}
    </div>
    ${ctx.confirm.stockPhotos ? `<p class="notice">${ctx.tag('Demo')} <span>Photos marked “Dream Bros work” are from the shop’s own booking page. The rest are licensed stock placeholders, ready to be replaced with real customer vehicles.</span></p>` : ''}
  </div>
  ${lightbox()}
</section>

<section class="section section--alt" aria-labelledby="ba-h">
  <div class="wrap split">
    <div data-reveal>
      ${eyebrow('Before and after')}
      <h2 id="ba-h" class="display display--lg">Drag to see the difference.</h2>
      <p class="lede">Nothing shows a detail like the same car, before and after.</p>
      <p>This slider is built for real transformation photos. Take one shot before the job and one from the same spot after, and they drop straight in.</p>
      ${btn(ctx, { to: 'contact/', label: 'Book Your Transformation' })}
    </div>
    <div data-reveal style="--d:120ms">${compare(ctx, 'shop/shop-4', 'Side of a white Porsche 911 after detailing')}</div>
  </div>
</section>

<section class="section" aria-labelledby="ig-h">
  <div class="wrap social-band" data-reveal>
    <div>
      ${eyebrow('Follow the work')}
      <h2 id="ig-h" class="display display--md">Follow the work on Instagram.</h2>
      <p>See the shop’s own posts: <strong>@dreambrosautomotive</strong></p>
    </div>
    ${ctx.config.social.instagram ? `<a class="btn btn--light" href="${ctx.config.social.instagram}" target="_blank" rel="noopener">${icon('instagram')}<span>See us on Instagram</span></a>` : ''}
  </div>
</section>

${cta(ctx)}`;
  },
};

/* ───────────────────────── About ───────────────────────── */

const about = {
  id: 'about',
  path: 'about/',
  title: 'About Dream Bros Automotive | Mobile Detailers in Miami, FL',
  description: 'Dream Bros Automotive is a Miami mobile detailing team: top-notch products and their best customer service, brought to your door.',
  breadcrumbs: [['Home', ''], ['About Us', 'about/']],
  schema: (ctx) => [businessSchema(ctx)],
  body: (ctx) => {
    const c = ctx.config;
    return `${pageHero(ctx, {
      kicker: 'About us',
      title: `${esc(c.tagline)}<em>.</em>`,
      text: 'Mobile detailing in Miami, brought to your door.',
      image: 'stock/miami-alt',
      crumbs: about.breadcrumbs,
    })}

<section class="section" aria-labelledby="who-h">
  <div class="wrap split">
    <div data-reveal>
      ${eyebrow('Who we are')}
      <h2 id="who-h" class="display display--lg">We do things differently.</h2>
      <p class="lede">At Dream Bros we are passionate about our work. We only use top-notch products, delivered with our best customer service.</p>
      <p>Our passionate detailers will make you fall in love with your car all over again.</p>
      <p>We are a mobile team, which means the shop comes to you.</p>
      <p class="notice">${ctx.tag('Owner to add')} <span>Founding story, how the name came about, team photo and any certifications or insurance details. The text above is based on the shop’s own public description.</span></p>
    </div>
    <div class="split__media split__media--stack" data-reveal style="--d:120ms">
      ${ctx.img('shop/shop-5', { alt: 'A red Ferrari and a black Mercedes G-Class at a Miami home after a Dream Bros mobile detail', sizes: '(min-width: 900px) 45vw, 100vw' })}
      <span class="why__badge">Real Dream Bros job · Miami</span>
    </div>
  </div>
</section>

<section class="section section--alt" aria-labelledby="val-h">
  <div class="wrap">
    <div class="section__head" data-reveal>
      ${eyebrow('Our approach')}
      <h2 id="val-h" class="display display--lg">How we look after your car.</h2>
    </div>
    <ol class="why__list why__list--cols">
      ${whyUs.map((w, i) => `<li data-reveal style="--d:${i * 70}ms"><span class="why__n">0${i + 1}</span><div><h3>${w.title}</h3><p>${w.text}</p></div></li>`).join('\n      ')}
    </ol>
  </div>
</section>

<section class="section" aria-labelledby="area-h">
  <div class="wrap split">
    <div class="split__media" data-reveal>
      ${ctx.img('stock/miami', { sizes: '(min-width: 900px) 45vw, 100vw' })}
    </div>
    <div data-reveal style="--d:120ms">
      ${eyebrow('Where we work')}
      <h2 id="area-h" class="display display--lg">Serving ${area(c)}.</h2>
      <p>We are based at ${c.address.street}, ${c.address.city}, ${c.address.region} ${c.address.postalCode} and travel to customers across the city and the beach. Not sure if we reach you? Call and ask.</p>
      <ul class="facts">
        <li>${icon('clock')}<span>${c.hours.summary}</span></li>
        <li>${icon('phone')}<a href="tel:${c.phone.e164}">${c.phone.display}</a></li>
        <li>${icon('pin')}<a href="${c.address.mapsUrl}" target="_blank" rel="noopener">${c.address.street}, ${c.address.city}</a></li>
      </ul>
      ${btn(ctx, { to: 'contact/', label: 'Book an Appointment' })}
    </div>
  </div>
</section>

${reviewsBlock(ctx, reviews)}

${cta(ctx)}`;
  },
};

/* ───────────────────────── Contact / booking ───────────────────────── */

const serviceOptions = [
  ...packages.map((p) => [p.id, p.name]),
  ['tint', 'Window tinting (ask if available)'],
  ...mobileExtras.map((m) => [m.id, m.name]),
  ['unsure', 'Not sure yet, please advise'],
];

const contact = {
  id: 'contact',
  path: 'contact/',
  title: 'Book Mobile Detailing in Miami | Dream Bros Automotive',
  description: 'Request a mobile detailing appointment with Dream Bros Automotive in Miami. Send your vehicle and preferred date, book online or call (305) 748-1633.',
  breadcrumbs: [['Home', ''], ['Contact', 'contact/']],
  schema: (ctx) => [businessSchema(ctx)],
  body: (ctx) => {
    const c = ctx.config;
    const a = c.address;
    const year = new Date().getFullYear() + 1;
    return `<section class="page-hero page-hero--short">
  <div class="page-hero__media" aria-hidden="true">${ctx.img('stock/headlight', { sizes: '100vw', eager: true, alt: '' })}</div>
  <div class="wrap page-hero__inner">
    <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="${ctx.href('')}">Home</a></li><li aria-current="page">Contact</li></ol></nav>
    ${eyebrow('Book an appointment')}
    <h1 class="display display--xl">Let’s get your car <em>on the schedule.</em></h1>
    <p class="lede">Three quick steps. We reply to confirm the time, the price and that we cover your area.</p>
  </div>
</section>

<section class="section booking">
  <div class="wrap booking__grid">
    <div data-reveal>
      <div class="booking__card"><noscript><div class="form__nojs">
        <h2 class="display display--sm">Book by phone, email or online</h2>
        <p>The request form needs JavaScript, which is turned off in your browser. You can still reach us directly:</p>
        <div class="btn-row">
          <a class="btn btn--primary" href="tel:${c.phone.e164}">${icon('phone')}<span>Call ${c.phone.display}</span></a>
          <a class="btn btn--light" href="mailto:${c.email}">${icon('mail')}<span>Email us</span></a>
          ${c.booking.onlineUrl ? `<a class="btn btn--ghost" href="${c.booking.onlineUrl}" rel="noopener"><span>Book online with Setmore</span></a>` : ''}
        </div>
      </div></noscript><form class="form" data-booking novalidate>
        <input type="hidden" name="size" data-sizes="${esc(JSON.stringify(Object.fromEntries(vehicleSizes.map((v) => [v.id, v.label]))))}">
        <ol class="form__progress" aria-label="Progress">
          <li class="is-active" data-step-dot><span>1</span>Vehicle</li>
          <li data-step-dot><span>2</span>Service</li>
          <li data-step-dot><span>3</span>Your details</li>
        </ol>
        <p class="form__error-summary" role="alert" data-form-errors hidden></p>

        <fieldset class="form__step is-active" data-step>
          <legend class="display display--sm">Tell us about your vehicle</legend>
          <div class="form__row form__row--3">
            <div class="field"><label for="f-year">Year</label><input id="f-year" name="vehicle_year" type="text" inputmode="numeric" pattern="(19|20)[0-9]{2}" maxlength="4" autocomplete="off" placeholder="2023" required data-msg="Enter a 4-digit year, for example 2023." data-max-year="${year}"><p class="field__err" aria-live="polite"></p></div>
            <div class="field"><label for="f-make">Make</label><input id="f-make" name="vehicle_make" type="text" autocomplete="off" placeholder="BMW" required data-msg="Enter the make, for example BMW."><p class="field__err" aria-live="polite"></p></div>
            <div class="field"><label for="f-model">Model</label><input id="f-model" name="vehicle_model" type="text" autocomplete="off" placeholder="M4" required data-msg="Enter the model, for example M4."><p class="field__err" aria-live="polite"></p></div>
          </div>
          <div class="form__actions"><button type="button" class="btn btn--primary" data-next><span>Next: choose a service</span>${icon('arrow')}</button></div>
        </fieldset>

        <fieldset class="form__step" data-step hidden>
          <legend class="display display--sm">What does it need?</legend>
          <div class="field"><label for="f-service">Desired service</label>
            <select id="f-service" name="service" required data-msg="Choose a service, or pick “Not sure yet”.">
              <option value="">Choose a service</option>
              ${serviceOptions.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('')}
            </select><p class="field__err" aria-live="polite"></p></div>
          <div class="form__row">
            <div class="field"><label for="f-date">Preferred appointment date</label><input id="f-date" name="preferred_date" type="date" required aria-describedby="f-date-hint" data-msg="Choose a preferred date between today and 12 months from now."><p class="field__hint" id="f-date-hint">Open daily, 9 AM to 6 PM</p><p class="field__err" aria-live="polite"></p></div>
            <div class="field"><label for="f-where">Where will the car be? <span class="opt">optional</span></label><input id="f-where" name="location" type="text" autocomplete="off" placeholder="Brickell, home garage"></div>
          </div>
          <div class="field"><label for="f-notes">Additional information <span class="opt">optional</span></label><textarea id="f-notes" name="notes" rows="3" placeholder="Pet hair, stains, preferred time of day..."></textarea></div>
          <div class="form__actions"><button type="button" class="btn btn--ghost" data-back><span>Back</span></button><button type="button" class="btn btn--primary" data-next><span>Next: your details</span>${icon('arrow')}</button></div>
        </fieldset>

        <fieldset class="form__step" data-step hidden>
          <legend class="display display--sm">How do we reach you?</legend>
          <div class="field"><label for="f-name">Your name</label><input id="f-name" name="name" type="text" autocomplete="name" required data-msg="Enter your name."><p class="field__err" aria-live="polite"></p></div>
          <div class="form__row">
            <div class="field"><label for="f-phone">Phone number</label><input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="(305) 555-0123" required data-msg="Enter a phone number with at least 10 digits."><p class="field__err" aria-live="polite"></p></div>
            <div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required data-msg="Enter an email address like name@example.com."><p class="field__err" aria-live="polite"></p></div>
          </div>
          <div class="hp" aria-hidden="true"><input name="hp_field" type="text" tabindex="-1" autocomplete="new-password"></div>
          <p class="fineprint">We use these details only to reply about your appointment. See our <a href="${ctx.href('privacy/')}">privacy policy</a>.</p>
          <div class="form__actions"><button type="button" class="btn btn--ghost" data-back><span>Back</span></button><button type="submit" class="btn btn--primary" data-submit><span>Review my request</span>${icon('arrow')}</button></div>
        </fieldset>

        <div class="form__step form__done" data-done role="status" hidden tabindex="-1">
          <span class="form__done-ic">${icon('check')}</span>
          <h2 class="display display--sm" data-done-title>Your request is ready to send</h2>
          <p data-done-text>This site does not have a booking system connected yet, so nothing has been sent. Choose how to send your request and it will open pre-written, ready to go.</p>
          <pre class="form__summary" data-summary></pre>
          <div class="btn-row" data-done-actions>
            <a class="btn btn--primary" data-send-email href="mailto:${c.email}">${icon('mail')}<span>Send by email</span></a>
            <a class="btn btn--light" data-send-sms href="sms:${c.phone.e164}">${icon('sms')}<span>Send by text</span></a>
            <button type="button" class="btn btn--ghost" data-copy><span>Copy details</span></button>
          </div>
          <p class="fineprint" data-done-foot>Your appointment is confirmed only when Dream Bros Automotive replies. Prefer to talk? Call <a href="tel:${c.phone.e164}">${c.phone.display}</a>.</p>
          <button type="button" class="link-arrow" data-restart>Edit my request</button>
        </div>
      </form></div>
      <div class="next">
        <h2 class="site-footer__h">What happens next</h2>
        <ol>
          <li><strong>We read your request</strong>During opening hours, 9 AM to 6 PM.</li>
          <li><strong>We confirm the details</strong>Time, price for your vehicle and that we cover your location.</li>
          <li><strong>We come to you</strong>Your car is detailed where it is parked.</li>
        </ol>
      </div>
    </div>

    <aside class="booking__side" data-reveal style="--d:120ms">
      <a class="side-card side-card--call" href="tel:${c.phone.e164}">
        ${icon('phone')}
        <span><small>Call or text</small><strong>${c.phone.display}</strong></span>
      </a>
      ${c.booking.onlineUrl ? `<a class="side-card" href="${c.booking.onlineUrl}" target="_blank" rel="noopener">
        ${icon('calendar')}
        <span><small>Prefer instant booking?</small><strong>Book online with Setmore</strong></span>
      </a>` : ''}
      <div class="side-info">
        <h2 class="site-footer__h">Hours</h2>
        <table class="hours" data-hours>
          <tbody>
            ${c.hours.days.map(([d, o, cl], i) => `<tr data-day="${(i + 1) % 7}"><th scope="row">${d}</th><td>9 AM – 6 PM</td></tr>`).join('')}
          </tbody>
        </table>
        <h2 class="site-footer__h">Find us</h2>
        <p><a href="${a.mapsUrl}" target="_blank" rel="noopener">${a.street}<br>${a.city}, ${a.region} ${a.postalCode}</a></p>
        <p class="fineprint">We are a mobile service. Most appointments happen at your location in ${area(c)}.</p>
        <a class="map-card" href="${a.mapsUrl}" target="_blank" rel="noopener" aria-label="Open Dream Bros Automotive in Google Maps">
          <svg viewBox="0 0 400 180" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><g stroke="#2a2b30" stroke-width="10" fill="none"><path d="M-10 40H410M-10 110H410M70-10V190M190-10V190M310-10V190"/></g><g stroke="#1c1d21" stroke-width="4" fill="none"><path d="M-10 75H410M-10 150H410M130-10V190M250-10V190M360-10V190"/></g><path d="M330-10C340 60 380 120 410 150V-10Z" fill="#12202b"/><circle cx="190" cy="110" r="26" fill="#ed1f25" opacity=".18"/><circle cx="190" cy="110" r="9" fill="#ed1f25"/></svg>
          <span>Open in Google Maps ${icon('arrow')}</span>
        </a>
        <p><a href="mailto:${c.email}">${c.email}</a></p>
        <div class="social">${Object.entries(c.social).filter(([, u]) => u).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${c.name} on ${n}">${icon(n)}</a>`).join('')}</div>
      </div>
    </aside>
  </div>
</section>`;
  },
};

/* ───────────────────────── Privacy / 404 ───────────────────────── */

const privacy = {
  id: 'privacy',
  path: 'privacy/',
  title: 'Privacy Policy | Dream Bros Automotive',
  description: 'How Dream Bros Automotive handles the information you share when you request an appointment or contact us.',
  breadcrumbs: [['Home', ''], ['Privacy Policy', 'privacy/']],
  body: (ctx) => {
    const c = ctx.config;
    return `<section class="section legal">
  <div class="wrap narrow prose">
    <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="${ctx.href('')}">Home</a></li><li aria-current="page">Privacy Policy</li></ol></nav>
    <h1 class="display display--lg">Privacy Policy</h1>
    <p class="notice">${ctx.tag('Draft')} <span>Plain-language starting point. The owner should review it, and have it checked against their actual tools and legal obligations, before the site goes live.</span></p>
    <h2>What we collect</h2>
    <p>When you send an appointment request we receive the details you type in: your name, phone number, email address, your vehicle’s year, make and model, the service you want, your preferred date and any notes you add.</p>
    <h2>How we use it</h2>
    <p>We use this information only to reply to you, schedule and carry out your service, and keep a record of the job. We do not sell your information or share it for advertising.</p>
    <h2>How it reaches us</h2>
    <p>Depending on how you send your request, it travels through your own email or messaging app, or through the form service connected to this website. Online bookings are handled by our booking provider, Setmore, under its own privacy policy.</p>
    <h2>Cookies and tracking</h2>
    <p>This website does not set advertising cookies. It stores one small item in your browser for the current visit so the opening animation plays only once.</p>
    <h2>Your choices</h2>
    <p>Ask us at any time to correct or delete the details you sent. Email <a href="mailto:${c.email}">${c.email}</a> or call <a href="tel:${c.phone.e164}">${c.phone.display}</a>.</p>
    <h2>Contact</h2>
    <p>${esc(c.name)}, ${c.address.street}, ${c.address.city}, ${c.address.region} ${c.address.postalCode}.</p>
  </div>
</section>`;
  },
};

const notFound = {
  id: 'notfound',
  path: '404.html',
  file: '404.html',
  noindex: true,
  title: 'Page Not Found | Dream Bros Automotive',
  description: 'The page you were looking for could not be found.',
  body: (ctx) => `<section class="section legal notfound">
  <div class="wrap narrow">
    ${eyebrow('Error 404')}
    <h1 class="display display--xl">Wrong turn<em>.</em></h1>
    <p class="lede">That page is not here, but your car can still get the attention it deserves.</p>
    <div class="btn-row">${btn(ctx, { to: '', label: 'Back to Home' })}${btn(ctx, { to: 'contact/', label: 'Book an Appointment', kind: 'ghost' })}</div>
  </div>
</section>`,
};

export const pages = [home, services, detailing, tinting, gallery, about, contact, privacy, notFound];
