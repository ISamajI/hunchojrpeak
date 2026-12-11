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
      <div class="pg__result">
        <div class="pg__result-top" aria-live="polite" aria-atomic="true">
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

export function compare(ctx, key, alt) {
  // Before/after slider. Until a real pair is supplied the "before" side is
  // the same photo with a dull filter, and it is labelled as simulated.
  return `<figure class="compare" data-compare style="--pos:50%">
  <div class="compare__after">${ctx.img(key, { alt, sizes: '(min-width: 900px) 60vw, 100vw' })}<span class="compare__label compare__label--after">After</span></div>
  <div class="compare__before" aria-hidden="true">${ctx.img(key, { alt: '', sizes: '(min-width: 900px) 60vw, 100vw' })}<span class="compare__label">Before</span></div>
  <div class="compare__handle" aria-hidden="true"><span>${icon('drag')}</span></div>
  <input class="compare__range" type="range" min="0" max="100" value="50" aria-label="Before and after comparison" aria-valuetext="50% before" data-compare-range>
  <figcaption>${ctx.tag('Demo')} Simulated “before”. Swap in a real before and after pair of a customer’s car.</figcaption>
</figure>`;
}

export function steps() {
  const items = [
    ['Tell us about your car', 'Send the inquiry form, book online or call. Share the year, make and model, where the car is parked and what it needs.'],
    ['We come to you', 'The team arrives at your home, office or hotel with everything needed for the job. Open daily, 9 AM to 6 PM.'],
    ['Fall for your car again', 'Clean glass, dressed tires and that cotton-fresh interior.'],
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
