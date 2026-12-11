// 3D window tint configurator. Markup only: behaviour lives in assets/js/tint3d.js
// (built from tools/3d/tint3d.src.js) and is loaded when the section nears the viewport.
import { icon } from './lib.mjs';

const STOPS = [70, 50, 35, 20, 15, 5];

export function tintConfigurator(ctx) {
  const c = ctx.config;
  const view = (id, label, pressed) =>
    `<button type="button" class="cfg__view" data-cfg-view="${id}" aria-pressed="${pressed ? 'true' : 'false'}">${label}</button>`;
  return `<link rel="stylesheet" href="${ctx.asset('css/cfg.css')}">
<div class="cfg" data-cfg data-model="${ctx.asset(ctx.preview ? 'models/coupe.json' : 'models/coupe.glb')}" data-module="${ctx.asset('js/tint3d.js')}">
  <div class="cfg__stage" data-cfg-stage>
    <img class="cfg__poster" src="${ctx.asset('img/tint/poster.webp')}" width="1238" height="640" alt="" loading="lazy" decoding="async">
    <canvas class="cfg__canvas" data-cfg-canvas tabindex="0" role="img" aria-label="3D car. Drag to rotate, or use the arrow keys. Plus and minus zoom."></canvas>
    <div class="cfg__loading" data-cfg-loading role="status"><span>Loading 3D vehicle</span><i><b data-cfg-bar></b></i></div>
    <p class="cfg__fallback">3D preview needs WebGL, which this browser has switched off. The shade guide below still works.</p>
    <div class="cfg__badge" aria-hidden="true"><small>Showing</small><strong data-cfg-badge>35% VLT</strong></div>
    <div class="cfg__splitlabels" aria-hidden="true"><span>Factory glass</span><span data-cfg-split-right>35% VLT</span></div>
    <div class="cfg__split" data-cfg-split role="slider" tabindex="0" aria-label="Comparison divider" aria-valuemin="8" aria-valuemax="92" aria-valuenow="50">${icon('drag')}</div>
    <div class="cfg__views" role="group" aria-label="Camera view">
      ${view('front', 'Front', true)}${view('side', 'Side')}${view('rear', 'Rear')}${view('top', 'Top')}
    </div>
    <div class="cfg__zoom" role="group" aria-label="Zoom">
      <button type="button" data-cfg-zoom="in" aria-label="Zoom in">+</button>
      <button type="button" data-cfg-zoom="out" aria-label="Zoom out">&minus;</button>
      <button type="button" data-cfg-zoom="reset" aria-label="Reset camera">${icon('reset')}</button>
    </div>
    <p class="cfg__hint" aria-hidden="true"><i></i>Drag to rotate &middot; pinch or scroll to zoom</p>
  </div>

  <div class="cfg__panel">
    <div class="cfg__col">
      <div class="cfg__field">
        <p class="cfg__label" id="cfg-body-l">Vehicle</p>
        <div class="cfg__seg cfg__seg--4" role="group" aria-labelledby="cfg-body-l">
          <button type="button" aria-pressed="true">Coupe</button>
          <button type="button" disabled>Sedan <small>Soon</small></button>
          <button type="button" disabled>SUV <small>Soon</small></button>
          <button type="button" disabled>Truck <small>Soon</small></button>
        </div>
      </div>
      <div class="cfg__field">
        <p class="cfg__label" id="cfg-paint-l">Paint</p>
        <div class="cfg__paints" role="group" aria-labelledby="cfg-paint-l">
          <button type="button" data-cfg-paint="black" aria-pressed="false" aria-label="Black" style="--sw:#0b0b0d"></button>
          <button type="button" data-cfg-paint="silver" aria-pressed="true" aria-label="Silver" style="--sw:#a9adb4"></button>
          <button type="button" data-cfg-paint="white" aria-pressed="false" aria-label="White" style="--sw:#f1f1f2"></button>
          <button type="button" data-cfg-paint="red" aria-pressed="false" aria-label="Red" style="--sw:#b3090d"></button>
        </div>
      </div>
      <fieldset class="cfg__field">
        <legend class="cfg__label">Apply tint to</legend>
        <div class="chips">
          <label class="chip"><input type="checkbox" data-cfg-zone value="front" checked><span>Front sides</span></label>
          <label class="chip"><input type="checkbox" data-cfg-zone value="rear" checked><span>Rear sides</span></label>
          <label class="chip"><input type="checkbox" data-cfg-zone value="back" checked><span>Rear window</span></label>
        </div>
      </fieldset>
    </div>

    <div class="cfg__col cfg__col--main">
      <div class="cfg__field">
        <div class="cfg__readout">
          <label class="cfg__label" for="cfg-range">Tint darkness</label>
          <p><output data-cfg-out for="cfg-range">35%</output><span>VLT &middot; <em data-cfg-word>Medium</em></span></p>
        </div>
        <input class="cfg__range" id="cfg-range" type="range" min="0" max="5" step="1" value="2" data-cfg-range>
        <div class="cfg__stops" role="group" aria-label="Tint percentage">
          ${STOPS.map((s) => `<button type="button" data-cfg-stop="${s}" aria-pressed="${s === 35}">${s}%</button>`).join('')}
        </div>
        <p class="cfg__scale" aria-hidden="true"><span>Lighter</span><span>Darker</span></p>
      </div>
      <div class="cfg__field">
        <p class="cfg__label" id="cfg-mode-l">Compare</p>
        <div class="cfg__seg" role="group" aria-labelledby="cfg-mode-l">
          <button type="button" data-cfg-mode="factory" aria-pressed="false">Factory glass</button>
          <button type="button" data-cfg-mode="tint" aria-pressed="true">Your tint</button>
          <button type="button" data-cfg-mode="split" aria-pressed="false">Side by side</button>
        </div>
      </div>
    </div>

    <div class="cfg__col">
      <fieldset class="cfg__field">
        <legend class="cfg__label">Florida limit check</legend>
        <div class="chips">
          <label class="chip"><input type="radio" name="cfg-class" value="sedan" checked><span>Sedan / coupe</span></label>
          <label class="chip"><input type="radio" name="cfg-class" value="mpv"><span>SUV / truck / van</span></label>
        </div>
        <ul class="cfg__legal" data-cfg-legal aria-live="polite"></ul>
      </fieldset>
      <p class="fineprint">VLT is visible light transmission: the lower the number, the darker the glass. The windshield stays factory clear, since Florida only allows a strip along the top. A screen preview is a guide, not a match for real film. Check current rules before any work. 3D model: “Car Concept” by Khronos Group, based on a model by Unity Fan, <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener" target="_blank">CC BY 4.0</a>, modified.</p>
    </div>
  </div>

  <div class="cfg__cta">
    <a class="btn btn--ghost" href="tel:${c.phone.e164}">${icon('phone')}Call Now</a>
    <a class="btn btn--ghost" href="${ctx.href('services/auto-detailing/')}#packages">View Prices</a>
    <a class="btn btn--primary" href="${ctx.href('contact/')}?service=tint">Book Appointment${icon('arrow')}</a>
  </div>
</div>
<script type="module">
  const root = document.querySelector('[data-cfg]');
  const load = () => import(new URL(root.dataset.module, document.baseURI).href).then((m) => m.mount(root)).catch(() => root.classList.add('is-fallback'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { io.disconnect(); load(); } }, { rootMargin: '500px' });
    io.observe(root);
  } else load();
</script>`;
}
