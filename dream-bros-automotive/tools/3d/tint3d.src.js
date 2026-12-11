/* Dream Bros Automotive: 3D window tint configurator.
   Source for src/assets/js/tint3d.js (bundle with `npm run build` in tools/3d).
   Model: "Car Concept" (Khronos glTF Sample Assets, CC-BY 4.0), see README. */
import {
  ACESFilmicToneMapping, AdditiveBlending, Box3, BoxGeometry, CanvasTexture, CircleGeometry, Color, DoubleSide,
  FrontSide, Mesh, MeshBasicMaterial, MeshPhysicalMaterial, MeshStandardMaterial, PerspectiveCamera, PlaneGeometry,
  PMREMGenerator, Scene, SRGBColorSpace, Vector3, WebGLRenderer, BackSide, MathUtils,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const STOPS = [70, 50, 35, 20, 15, 5];
const WORDS = { 70: 'Very light', 50: 'Lighter', 35: 'Medium', 20: 'Dark', 15: 'Very dark', 5: 'Extremely dark' };
const FACTORY_ALPHA = 0.3; // clear factory glass still hides a little of the cabin
// Florida limits: side/rear glass must let in MORE than this share of light.
const LIMIT = { sedan: { front: 28, rear: 15, back: 15 }, mpv: { front: 28, rear: 6, back: 6 } };
const ZONE_OF = {
  BodyWindshield: 'windshield', BodyDoorLWindow: 'front', BodyDoorRWindow: 'front',
  BodyWindowsRearSides: 'rear', BodyRearwindow: 'back',
};
const ZONE_LABEL = { front: 'Front side windows', rear: 'Rear side windows', back: 'Rear window' };
const PAINTS = {
  black: { color: 0x060607, metalness: 0.9, roughness: 0.28 },
  silver: { color: 0x9a9ea5, metalness: 1, roughness: 0.3 },
  white: { color: 0xe9e9ea, metalness: 0.25, roughness: 0.32 },
  red: { color: 0x9c0508, metalness: 0.9, roughness: 0.26 },
};
const VIEWS = {
  front: { az: -58, pol: 76, zoom: 1 },
  side: { az: -90, pol: 84, zoom: 0.94 },
  rear: { az: -136, pol: 72, zoom: 1 },
  top: { az: -90, pol: 8, zoom: 1.3 },
};

const $ = (s, r) => r.querySelector(s);
const $$ = (s, r) => Array.from(r.querySelectorAll(s));
const filmAlpha = (vlt) => 1 - 0.7 * Math.pow(vlt / 75, 1.3);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function webglOk() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch (e) {
    return false;
  }
}

/* A small studio made of light panels. Baked into the environment map so paint and glass
   pick up long, soft strip reflections like a photo studio. */
function studioEnv(renderer) {
  const s = new Scene();
  const room = new Mesh(new BoxGeometry(40, 20, 40), new MeshBasicMaterial({ color: 0x0a0a0c, side: BackSide }));
  room.position.y = 8;
  s.add(room);
  const panel = (w, h, d, x, y, z, v, tint) => {
    const m = new MeshBasicMaterial({ color: new Color(tint || 0xffffff).multiplyScalar(v) });
    const b = new Mesh(new BoxGeometry(w, h, d), m);
    b.position.set(x, y, z);
    s.add(b);
  };
  panel(3.6, 0.1, 16, 0, 7.5, 0, 11); // overhead softbox running the length of the car
  panel(0.8, 0.1, 14, -4.6, 6.4, 0, 16);
  panel(0.8, 0.1, 14, 4.6, 6.4, 0, 16);
  panel(0.1, 3, 14, -11, 3.4, 0, 7); // side walls of light
  panel(0.1, 3, 14, 11, 3.4, 0, 7);
  panel(10, 2.6, 0.1, 0, 3.6, 13, 8); // front fill
  panel(10, 2, 0.1, 0, 3.2, -13, 5, 0xffe2c4); // warm rim from behind
  const pmrem = new PMREMGenerator(renderer);
  const tex = pmrem.fromScene(s, 0.035).texture;
  pmrem.dispose();
  s.traverse((o) => {
    if (o.isMesh) {
      o.geometry.dispose();
      o.material.dispose();
    }
  });
  return tex;
}

function radialTexture(stops, size) {
  const c = document.createElement('canvas');
  c.width = c.height = size || 256;
  const g = c.getContext('2d');
  const r = c.width / 2;
  const grad = g.createRadialGradient(r, r, 0, r, r, r);
  stops.forEach(([o, col]) => grad.addColorStop(o, col));
  g.fillStyle = grad;
  g.fillRect(0, 0, c.width, c.height);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

function shadowTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const g = c.getContext('2d');
  g.filter = 'blur(26px)';
  g.fillStyle = '#000';
  const rr = (x, y, w, h, r) => {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.fill();
  };
  rr(52, 70, 152, 372, 60);
  g.filter = 'blur(10px)';
  g.globalAlpha = 0.55;
  rr(66, 96, 124, 320, 40);
  return new CanvasTexture(c);
}

export function mount(root) {
  if (root.dataset.cfgMounted) return;
  root.dataset.cfgMounted = '1';

  const stage = $('[data-cfg-stage]', root);
  const canvas = $('[data-cfg-canvas]', root);
  const loading = $('[data-cfg-loading]', root);
  const bar = $('[data-cfg-bar]', root);
  const range = $('[data-cfg-range]', root);
  const out = $('[data-cfg-out]', root);
  const word = $('[data-cfg-word]', root);
  const badge = $('[data-cfg-badge]', root);
  const legalBox = $('[data-cfg-legal]', root);
  const splitEl = $('[data-cfg-split]', root);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const state = {
    vlt: STOPS[+range.value] || 35,
    zones: { front: true, rear: true, back: true },
    mode: 'tint', // tint | factory | split
    split: 0.5,
    cls: 'sedan',
    touched: false,
  };

  /* ── Controls that work with or without WebGL ── */
  function targetAlpha(zone, factory) {
    if (zone === 'windshield' || factory || !state.zones[zone]) return FACTORY_ALPHA;
    return filmAlpha(state.vlt);
  }

  function syncUI() {
    const idx = STOPS.indexOf(state.vlt);
    range.value = idx;
    range.style.setProperty('--fill', (idx / (STOPS.length - 1)) * 100 + '%');
    range.setAttribute('aria-valuetext', state.vlt + ' percent visible light transmission, ' + WORDS[state.vlt].toLowerCase());
    out.textContent = state.vlt + '%';
    word.textContent = WORDS[state.vlt];
    badge.textContent = state.mode === 'factory' ? 'Factory glass' : state.vlt + '% VLT';
    $$('[data-cfg-stop]', root).forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.cfgStop === state.vlt)));
    $$('[data-cfg-mode]', root).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cfgMode === state.mode)));
    root.classList.toggle('is-split', state.mode === 'split');
    const rightLabel = $('[data-cfg-split-right]', root);
    if (rightLabel) rightLabel.textContent = state.vlt + '% VLT';
    legalBox.innerHTML = '';
    Object.keys(ZONE_LABEL).forEach((z) => {
      const li = document.createElement('li');
      const lim = LIMIT[state.cls][z];
      if (!state.zones[z]) {
        li.className = 'is-off';
        li.textContent = ZONE_LABEL[z] + ': left as factory glass.';
      } else if (state.vlt > lim) {
        li.textContent = ZONE_LABEL[z] + ': within Florida’s limit (must let in more than ' + lim + '%).';
      } else {
        li.className = 'is-over';
        li.textContent = ZONE_LABEL[z] + ': darker than Florida allows (must let in more than ' + lim + '%).';
      }
      legalBox.appendChild(li);
    });
  }

  let invalidate = () => {};

  function setVlt(v) {
    state.vlt = v;
    if (state.mode === 'factory') state.mode = 'tint';
    syncUI();
    invalidate();
  }

  range.addEventListener('input', () => {
    state.touched = true;
    setVlt(STOPS[+range.value]);
  });
  $$('[data-cfg-stop]', root).forEach((b) =>
    b.addEventListener('click', () => {
      state.touched = true;
      setVlt(+b.dataset.cfgStop);
    })
  );
  $$('[data-cfg-zone]', root).forEach((c) =>
    c.addEventListener('change', () => {
      state.zones[c.value] = c.checked;
      syncUI();
      invalidate();
    })
  );
  $$('[data-cfg-mode]', root).forEach((b) =>
    b.addEventListener('click', () => {
      state.touched = true;
      state.mode = b.dataset.cfgMode;
      syncUI();
      invalidate();
    })
  );
  $$('input[name="cfg-class"]', root).forEach((r) =>
    r.addEventListener('change', () => {
      state.cls = r.value;
      syncUI();
    })
  );
  syncUI();

  if (!webglOk()) {
    root.classList.add('is-fallback');
    return;
  }

  /* ── Renderer and scene ── */
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) {
    root.classList.add('is-fallback');
    return;
  }
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const maxDpr = coarse ? 1.75 : 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);

  const scene = new Scene();
  scene.environment = studioEnv(renderer);
  const camera = new PerspectiveCamera(30, 1, 0.1, 100);
  const target = new Vector3(0, 0.5, 0);

  // Floor: glossy dark disc that fades into the page, plus a soft contact shadow.
  const floor = new Mesh(
    new CircleGeometry(9, 64),
    new MeshStandardMaterial({
      color: 0x060607, roughness: 0.85, metalness: 0, transparent: true,
      alphaMap: radialTexture([[0, '#fff'], [0.45, '#fff'], [1, '#000']]), envMapIntensity: 0.03,
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.002;
  scene.add(floor);
  const shadow = new Mesh(
    new PlaneGeometry(3.6, 7.2),
    new MeshBasicMaterial({ color: 0x000000, transparent: true, alphaMap: shadowTexture(), opacity: 0.92, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.004;
  shadow.renderOrder = 1;
  scene.add(shadow);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.enableZoom = false; // switched on once the visitor touches the stage, so page scroll is never hijacked
  controls.rotateSpeed = 0.7;
  controls.zoomSpeed = 0.8;
  controls.minPolarAngle = MathUtils.degToRad(4);
  controls.maxPolarAngle = MathUtils.degToRad(88);
  controls.target.copy(target);
  canvas.style.touchAction = 'pan-y';

  let baseRadius = 9;
  let dirty = true;
  let visible = true;
  let tween = null;
  const glass = []; // { zone, film: material, alpha }
  const paintMats = [];
  invalidate = () => {
    dirty = true;
  };

  function sph() {
    const v = camera.position.clone().sub(target);
    const r = v.length();
    return { r, pol: Math.acos(MathUtils.clamp(v.y / r, -1, 1)), az: Math.atan2(v.x, v.z) };
  }
  function place(r, pol, az) {
    const s = Math.sin(pol);
    camera.position.set(target.x + r * s * Math.sin(az), target.y + r * Math.cos(pol), target.z + r * s * Math.cos(az));
    camera.lookAt(target);
  }
  function flyTo(view, ms) {
    const from = sph();
    const to = { r: baseRadius * (view.zoom || 1), pol: MathUtils.degToRad(view.pol), az: MathUtils.degToRad(view.az) };
    let d = to.az - from.az;
    d = Math.atan2(Math.sin(d), Math.cos(d)); // shortest way round
    to.az = from.az + d;
    if (reduce || !ms) {
      place(to.r, to.pol, to.az);
      controls.update();
      dirty = true;
      return;
    }
    tween = { from, to, t0: performance.now(), ms };
  }
  function dolly(f) {
    const s = sph();
    const r = MathUtils.clamp(s.r * f, controls.minDistance, controls.maxDistance);
    tween = { from: s, to: { r, pol: s.pol, az: s.az }, t0: performance.now(), ms: 350 };
  }

  function fit() {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const vfov = MathUtils.degToRad(camera.fov);
    const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect);
    // car is about 4.4 m long and 1.2 m tall: keep both in frame with breathing room
    const prev = baseRadius;
    baseRadius = Math.max((camera.aspect < 1.4 ? 2.5 : 3.05) / Math.tan(hfov / 2), 1.5 / Math.tan(vfov / 2));
    controls.minDistance = baseRadius * 0.55;
    controls.maxDistance = baseRadius * 1.45;
    const s = sph();
    if (s.r > 0.01) place(s.r * (baseRadius / prev), s.pol, s.az);
    dirty = true;
  }

  function applyAlphas(factory) {
    for (const g of glass) g.film.opacity = factory ? FACTORY_ALPHA : g.alpha;
  }

  function frame(now) {
    if (!visible) return;
    requestAnimationFrame(frame);
    if (tween) {
      const k = Math.min(1, (now - tween.t0) / tween.ms), e = ease(k);
      place(
        MathUtils.lerp(tween.from.r, tween.to.r, e),
        MathUtils.lerp(tween.from.pol, tween.to.pol, e),
        MathUtils.lerp(tween.from.az, tween.to.az, e)
      );
      if (k >= 1) tween = null;
      dirty = true;
    }
    if (controls.update()) dirty = true;
    // ease each pane of glass toward its target so changes glide instead of snapping
    for (const g of glass) {
      const t = targetAlpha(g.zone, state.mode === 'factory');
      if (Math.abs(t - g.alpha) > 0.002) {
        g.alpha = reduce ? t : g.alpha + (t - g.alpha) * 0.14;
        dirty = true;
      } else if (g.alpha !== t) {
        g.alpha = t;
        dirty = true;
      }
    }
    if (!dirty) return;
    dirty = false;
    const w = stage.clientWidth, h = stage.clientHeight;
    if (state.mode === 'split') {
      const x = Math.round(w * state.split);
      renderer.setScissorTest(true);
      renderer.setViewport(0, 0, w, h);
      applyAlphas(true);
      renderer.setScissor(0, 0, x, h);
      renderer.render(scene, camera);
      applyAlphas(false);
      renderer.setScissor(x, 0, w - x, h);
      renderer.render(scene, camera);
      renderer.setScissorTest(false);
    } else {
      applyAlphas(false);
      renderer.render(scene, camera);
    }
  }

  /* ── Stage interactions ── */
  controls.addEventListener('start', () => {
    tween = null;
    state.touched = true;
    root.classList.add('is-touched');
  });
  canvas.addEventListener('pointerdown', () => {
    controls.enableZoom = true;
  });
  canvas.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') controls.enableZoom = false;
  });
  canvas.addEventListener('keydown', (e) => {
    const s = sph();
    const step = MathUtils.degToRad(10);
    if (e.key === 'ArrowLeft') place(s.r, s.pol, s.az - step);
    else if (e.key === 'ArrowRight') place(s.r, s.pol, s.az + step);
    else if (e.key === 'ArrowUp') place(s.r, Math.max(controls.minPolarAngle, s.pol - step / 2), s.az);
    else if (e.key === 'ArrowDown') place(s.r, Math.min(controls.maxPolarAngle, s.pol + step / 2), s.az);
    else if (e.key === '+' || e.key === '=') return dolly(0.85);
    else if (e.key === '-') return dolly(1.18);
    else return;
    e.preventDefault();
    tween = null;
    controls.update();
    dirty = true;
  });
  $$('[data-cfg-view]', root).forEach((b) =>
    b.addEventListener('click', () => {
      state.touched = true;
      $$('[data-cfg-view]', root).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      flyTo(VIEWS[b.dataset.cfgView], 900);
    })
  );
  const zin = $('[data-cfg-zoom="in"]', root), zout = $('[data-cfg-zoom="out"]', root), zreset = $('[data-cfg-zoom="reset"]', root);
  zin && zin.addEventListener('click', () => dolly(0.82));
  zout && zout.addEventListener('click', () => dolly(1.22));
  zreset &&
    zreset.addEventListener('click', () => {
      $$('[data-cfg-view]', root).forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.cfgView === 'front')));
      flyTo(VIEWS.front, 800);
    });
  $$('[data-cfg-paint]', root).forEach((b) =>
    b.addEventListener('click', () => {
      const p = PAINTS[b.dataset.cfgPaint];
      if (!p) return;
      $$('[data-cfg-paint]', root).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      paintMats.forEach((m) => {
        m.color.setHex(p.color);
        m.metalness = p.metalness;
        m.roughness = p.roughness;
      });
      dirty = true;
    })
  );

  // Split-view divider: drag, or use the arrow keys.
  if (splitEl) {
    const setSplit = (f) => {
      state.split = MathUtils.clamp(f, 0.08, 0.92);
      root.style.setProperty('--split', state.split * 100 + '%');
      splitEl.setAttribute('aria-valuenow', Math.round(state.split * 100));
      dirty = true;
    };
    const move = (e) => {
      const r = stage.getBoundingClientRect();
      setSplit((e.clientX - r.left) / r.width);
    };
    splitEl.addEventListener('pointerdown', (e) => {
      splitEl.setPointerCapture(e.pointerId);
      splitEl.addEventListener('pointermove', move);
      e.preventDefault();
    });
    const stop = () => splitEl.removeEventListener('pointermove', move);
    splitEl.addEventListener('pointerup', stop);
    splitEl.addEventListener('pointercancel', stop);
    splitEl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') setSplit(state.split - 0.04);
      else if (e.key === 'ArrowRight') setSplit(state.split + 0.04);
      else return;
      e.preventDefault();
    });
    setSplit(0.5);
  }

  new ResizeObserver(fit).observe(stage);
  new IntersectionObserver((en) => {
    const was = visible;
    visible = en[0].isIntersecting;
    if (visible && !was) {
      dirty = true;
      requestAnimationFrame(frame);
    }
  }).observe(stage);

  /* ── Model ── */
  const onModel = (gltf) => {
      const car = gltf.scene;
      const box = new Box3().setFromObject(car);
      const c = box.getCenter(new Vector3());
      car.position.set(-c.x, -box.min.y, -c.z);
      const reflect = new MeshPhysicalMaterial({
        color: 0x000000, roughness: 0.02, metalness: 0, transparent: true, blending: AdditiveBlending,
        depthWrite: false, side: FrontSide, envMapIntensity: 0.9,
      });
      const films = {};
      const adds = [];
      car.traverse((o) => {
        if (!o.isMesh) return;
        const mat = o.material;
        const zone = ZONE_OF[o.name];
        if (zone) {
          // Each pane gets two layers: a film layer whose darkness follows the slider,
          // and a reflection layer on top so the glass keeps its shine at every shade.
          if (!films[zone]) {
            films[zone] = new MeshBasicMaterial({
              color: 0x040506, transparent: true, opacity: FACTORY_ALPHA, depthWrite: false, side: DoubleSide,
            });
            glass.push({ zone, film: films[zone], alpha: FACTORY_ALPHA });
          }
          o.material = films[zone];
          o.renderOrder = 2;
          const shine = new Mesh(o.geometry, reflect);
          shine.renderOrder = 3;
          adds.push([o, shine]);
          return;
        }
        if (mat && mat.name && mat.name.indexOf('Paint 1') === 0) {
          if (paintMats.indexOf(mat) < 0) paintMats.push(mat);
        }
        if (mat && mat.name === 'Tireside') {
          mat.map = null;
          mat.color.setHex(0x0d0d0e);
          mat.needsUpdate = true;
        }
        if (mat && mat.name === 'License') {
          mat.map = null;
          mat.color.setHex(0x0b0b0c);
          mat.needsUpdate = true;
        }
        if (mat && 'envMapIntensity' in mat) mat.envMapIntensity = 1.15;
      });
      adds.forEach(([o, shine]) => o.add(shine));
      const p = PAINTS.silver;
      paintMats.forEach((m) => {
        m.color.setHex(p.color);
        m.metalness = p.metalness;
        m.roughness = p.roughness;
        m.clearcoat = 1;
        m.clearcoatRoughness = 0.04;
        m.normalMap = null;
        m.clearcoatNormalMap = null;
        m.iridescence = 0;
        m.needsUpdate = true;
      });
      scene.add(car);
      fit();
      root.classList.add('is-ready');
      if (loading) loading.hidden = true;
      // Play it once so nobody lands on a static car: sweep in from the side while the glass darkens.
      if (reduce) {
        place(baseRadius, MathUtils.degToRad(VIEWS.front.pol), MathUtils.degToRad(VIEWS.front.az));
      } else {
        place(baseRadius * 1.12, MathUtils.degToRad(82), MathUtils.degToRad(-96));
        flyTo(VIEWS.front, 2200);
      }
      controls.update();
      dirty = true;
      root.dispatchEvent(new CustomEvent('cfg:ready'));
    };
  const onFail = () => {
    root.classList.add('is-fallback');
    if (loading) loading.hidden = true;
  };
  const modelUrl = new URL(root.dataset.model, document.baseURI).href;
  const loader = new GLTFLoader();
  if (/\.json$/.test(modelUrl)) {
    // Some hosts cannot serve .glb, so the preview build wraps the same file as base64 in JSON.
    fetch(modelUrl)
      .then((r) => r.json())
      .then((j) => {
        if (bar) bar.style.width = '80%';
        const bin = atob(j.glb);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        loader.parse(bytes.buffer, '', onModel, onFail);
      })
      .catch(onFail);
  } else {
    loader.load(
      modelUrl,
      onModel,
      (ev) => {
        if (bar && ev.total) bar.style.width = Math.round((ev.loaded / ev.total) * 100) + '%';
      },
      onFail
    );
  }

  place(baseRadius, MathUtils.degToRad(VIEWS.front.pol), MathUtils.degToRad(VIEWS.front.az));
  fit();
  requestAnimationFrame(frame);

  // Handle for tests and for the poster capture script.
  root.__cfg = { state, setVlt, flyTo, VIEWS, glass, render: () => (dirty = true) };
}
