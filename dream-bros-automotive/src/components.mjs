// Larger interactive components shared by several pages.
import { esc, icon, btn, eyebrow } from './lib.mjs';
import { packages, vehicleSizes, extraFeeNote } from './data/content.mjs';

const money = (n) => '$' + n;

export function priceGuide(ctx, { heading = 'h2', compact = false } = {}) {
  const data = { packages: packages.map(({ id, name, prices, duration, includes, blurb, priceNote, caveat }) => ({ id, name, prices, duration, includes, blurb, priceNote, caveat })) };
  const first = packages.find((p) => p.featured) || packages[0];
  return `<section class="section price-guide" id="price-guide" aria-labelledby="pg-h">
  <div class="wrap">
    <div class="section__head" data-reveal>
      ${eyebrow('Instant price guide')}
      <${heading} id="pg-h" class="display display--lg">Build your detail.</${heading}>
      <p class="lede">Pick your vehicle and a package to see the listed price before you call.</p>
    </div>
    <div class="pg" data-price-guide data-reveal>
      <div class="pg__controls">
        <fieldset class="pg__field">
          <legend>1. Your vehicle</legend>
          <div class="chips" role="radiogroup" aria-label="Vehicle size">
            ${vehicleSizes.map((v, i) => `<label class="chip"><input type="radio" name="pg-size" value="${v.id}"${i === 0 ? ' checked' : ''}><span>${v.label}</span></label>`).join('')}
          </div>
        </fieldset>
        <fieldset class="pg__field">
          <legend>2. Your package</legend>
          <div class="pg__list" role="radiogroup" aria-label="Package">
            ${packages
              .map(
                (p) => `<label class="pg__opt"><input type="radio" name="pg-pack" value="${p.id}"${p.id === first.id ? ' checked' : ''}>
              <span class="pg__opt-body"><span class="pg__opt-name">${esc(p.name)}</span><span class="pg__opt-kicker">${esc(p.kicker)}</span></span>
              <span class="pg__opt-price" data-pg-opt-price="${p.id}">${money(p.prices.sedan)}</span></label>`
              )
              .join('\n            ')}
          </div>
        </fieldset>
      </div>
      <div class="pg__result" aria-live="polite">
        <div class="pg__result-top">
          <p class="pg__label">Listed price ${ctx.confirm.prices ? ctx.tag('Confirm') : ''}</p>
          <p class="pg__price"><span data-pg-price>${money(first.prices.sedan)}</span></p>
          <p class="pg__name" data-pg-name>${esc(first.name)}</p>
          <p class="pg__meta">${icon('clock')}<span data-pg-duration>${esc(first.duration)}</span></p>
        </div>
        <p class="pg__blurb" data-pg-blurb>${esc(first.blurb)}</p>
        <ul class="ticks" data-pg-includes>
          ${first.includes.map((i) => `<li>${icon('check')}<span>${esc(i)}</span></li>`).join('')}
        </ul>
        <p class="pg__note" data-pg-note${first.priceNote || first.caveat ? '' : ' hidden'}>${esc(first.priceNote || first.caveat || '')}</p>
        <div class="btn-row">
          <a class="btn btn--primary" href="${ctx.href('contact/')}?service=${first.id}" data-pg-book><span>Book this detail</span>${icon('arrow')}</a>
          <a class="btn btn--ghost" href="tel:${ctx.config.phone.e164}"><span>Call</span>${icon('phone')}</a>
        </div>
        <p class="fineprint">Prices as listed on the shop’s booking page, ${ctx.config.rating.checked}. ${compact ? '' : esc(extraFeeNote)}</p>
      </div>
      <script type="application/json" data-pg-data>${JSON.stringify(data)}</script>
    </div>
  </div>
</section>`;
}

export function tintSimulator(ctx) {
  // Side-profile car drawn in SVG so each pane of glass can be tinted on its own.
  return `<div class="tint" data-tint>
  <div class="tint__stage">
    <svg class="tint__car" viewBox="0 0 800 300" role="img" aria-labelledby="tint-svg-t">
      <title id="tint-svg-t">Side view of a car. The window shade changes as you move the sliders.</title>
      <defs>
        <linearGradient id="t-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#3a3c41"/><stop offset=".45" stop-color="#17181b"/><stop offset="1" stop-color="#050506"/>
        </linearGradient>
        <linearGradient id="t-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#cfe3ee"/><stop offset="1" stop-color="#7f97a6"/>
        </linearGradient>
        <linearGradient id="t-shine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
        </linearGradient>
        <radialGradient id="t-floor" cx=".5" cy=".5" r=".5">
          <stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/>
        </radialGradient>
        <clipPath id="t-rear-clip"><path d="M262 138C290 108 330 92 392 90V138Z"/></clipPath>
        <clipPath id="t-front-clip"><path d="M404 90C460 90 505 102 548 138H404Z"/></clipPath>
      </defs>
      <ellipse cx="400" cy="268" rx="370" ry="16" fill="url(#t-floor)"/>
      <path d="M40 205C38 180 50 160 90 152L200 140C250 100 310 78 400 76C470 75 520 90 580 135L700 152C745 160 765 178 765 205V215L690 218A55 55 0 0 0 580 218H250A55 55 0 0 0 140 218L45 215Z" fill="url(#t-body)" stroke="#55585f" stroke-width="1.5"/>
      <path d="M96 156L200 144C250 106 312 84 400 82C466 81 516 95 574 138" fill="none" stroke="#9da1a8" stroke-opacity=".55" stroke-width="1.5"/>
      <path d="M60 186H750" stroke="#000" stroke-opacity=".5" stroke-width="2"/>
      <path d="M398 86V214M262 140C258 170 258 196 262 214" stroke="#000" stroke-opacity=".55" stroke-width="2" fill="none"/>
      <rect x="430" y="150" width="34" height="6" rx="3" fill="#8f939a"/><rect x="296" y="150" width="34" height="6" rx="3" fill="#8f939a"/>
      <path d="M742 170C756 174 764 184 765 196L728 190C728 180 733 173 742 170Z" fill="#f3f6f8"/>
      <path d="M42 176C40 184 40 192 41 200L66 196C66 186 60 178 42 176Z" fill="#ed1f25"/>
      <g clip-path="url(#t-rear-clip)">
        <rect x="250" y="80" width="150" height="60" fill="url(#t-glass)"/>
        <path d="M300 138V112C300 104 318 102 322 112V138Z" fill="#2a3138"/>
        <rect class="tint__film" data-tint-film="rear" x="250" y="80" width="150" height="60" fill="#050608" opacity=".8"/>
        <rect x="250" y="80" width="60" height="60" fill="url(#t-shine)" transform="skewX(-28) translate(70 0)" opacity=".5"/>
      </g>
      <g clip-path="url(#t-front-clip)">
        <rect x="400" y="80" width="150" height="60" fill="url(#t-glass)"/>
        <path d="M430 138V110C430 101 450 99 454 110V138Z" fill="#2a3138"/>
        <path d="M486 138C484 124 496 116 508 122" fill="none" stroke="#2a3138" stroke-width="5" stroke-linecap="round"/>
        <rect class="tint__film" data-tint-film="front" x="400" y="80" width="150" height="60" fill="#050608" opacity=".65"/>
        <rect x="400" y="80" width="50" height="60" fill="url(#t-shine)" transform="skewX(-28) translate(100 0)" opacity=".5"/>
      </g>
      <path d="M262 138C290 108 330 92 392 90V138ZM404 90C460 90 505 102 548 138H404Z" fill="none" stroke="#0b0b0c" stroke-width="3"/>
      <g class="tint__wheel"><circle cx="195" cy="218" r="48" fill="#0a0a0b" stroke="#2b2d31" stroke-width="3"/><circle cx="195" cy="218" r="30" fill="#1b1c1f" stroke="#a4a8af" stroke-width="2"/><path d="M195 190v56M167 218h56M175 198l40 40M215 198l-40 40" stroke="#a4a8af" stroke-width="3"/><circle cx="195" cy="218" r="7" fill="#ed1f25"/></g>
      <g class="tint__wheel"><circle cx="635" cy="218" r="48" fill="#0a0a0b" stroke="#2b2d31" stroke-width="3"/><circle cx="635" cy="218" r="30" fill="#1b1c1f" stroke="#a4a8af" stroke-width="2"/><path d="M635 190v56M607 218h56M615 198l40 40M655 198l-40 40" stroke="#a4a8af" stroke-width="3"/><circle cx="635" cy="218" r="7" fill="#ed1f25"/></g>
    </svg>
    <div class="tint__sun" aria-hidden="true"></div>
  </div>
  <div class="tint__panel">
    <fieldset class="tint__field">
      <legend>Vehicle type</legend>
      <div class="chips" role="radiogroup" aria-label="Vehicle type">
        <label class="chip"><input type="radio" name="tint-type" value="sedan" checked><span>Sedan / coupe</span></label>
        <label class="chip"><input type="radio" name="tint-type" value="mpv"><span>SUV / truck / van</span></label>
      </div>
    </fieldset>
    ${[
      ['front', 'Front side windows', 2],
      ['rear', 'Rear side windows', 3],
    ]
      .map(
        ([id, label, start]) => `<div class="tint__field">
      <label for="tint-${id}">${label} <output data-tint-out="${id}" for="tint-${id}"></output></label>
      <input class="range" id="tint-${id}" type="range" min="0" max="5" step="1" value="${start}" data-tint-range="${id}" aria-describedby="tint-${id}-legal">
      <div class="range__ticks" aria-hidden="true"><span>70%</span><span>50%</span><span>35%</span><span>20%</span><span>15%</span><span>5%</span></div>
      <p class="tint__legal" id="tint-${id}-legal" data-tint-legal="${id}"></p>
    </div>`
      )
      .join('\n    ')}
    <p class="fineprint">Lower percentage means darker film. Legal notes reflect Florida’s limits for side windows and are a guide only. We confirm current rules and what suits your vehicle before any work.</p>
  </div>
</div>`;
}

export function compare(ctx, key, alt) {
  // Before/after slider. Until a real pair is supplied the "before" side is
  // the same photo with a dull filter, and it is labelled as simulated.
  return `<figure class="compare" data-compare style="--pos:50%">
  <div class="compare__after">${ctx.img(key, { alt, sizes: '(min-width: 900px) 60vw, 100vw' })}<span class="compare__label compare__label--after">After</span></div>
  <div class="compare__before" aria-hidden="true">${ctx.img(key, { alt: '', sizes: '(min-width: 900px) 60vw, 100vw' })}<span class="compare__label">Before</span></div>
  <div class="compare__handle" aria-hidden="true"><span>${icon('drag')}</span></div>
  <input class="compare__range" type="range" min="0" max="100" value="50" aria-label="Drag to compare before and after" data-compare-range>
  <figcaption>${ctx.tag('Demo')} Simulated “before”. Swap in a real before and after pair of a customer’s car.</figcaption>
</figure>`;
}

export function steps() {
  const items = [
    ['Tell us about your car', 'Send the inquiry form, book online or call. Share the year, make and model, where the car is parked and what it needs.'],
    ['We come to you', 'The team arrives at your home, office or hotel with everything needed for the job. Open daily, 9 AM to 6 PM.'],
    ['Fall for your car again', 'Walk around it with us when we finish. Clean glass, dressed tires and that cotton-fresh interior.'],
  ];
  return `<ol class="steps">
  ${items.map(([t, d], i) => `<li class="steps__item" data-reveal style="--d:${i * 90}ms"><span class="steps__n">0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('\n  ')}
</ol>`;
}

export function marquee(words) {
  const row = words.map((w) => `<span>${w}</span><i aria-hidden="true"></i>`).join('');
  return `<div class="marquee" aria-hidden="true"><div class="marquee__row">${row}${row}</div></div>`;
}

export { esc, icon, btn, eyebrow };
