/* Dream Bros Automotive — interactions. No dependencies. Every block is
   guarded so one missing element never breaks the rest of the page. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var CFG = window.DB_CONFIG || {};
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var store = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} },
  };

  /* ── Intro: plays once per visit, skippable ── */
  (function () {
    var intro = $('[data-intro]');
    if (!intro) return;
    var done = false;
    function finish(fast) {
      if (done) return;
      done = true;
      store.set('db-intro', '1');
      if (fast) {
        intro.style.transition = 'opacity .35s';
        intro.style.opacity = '0';
        document.documentElement.classList.add('intro-skipped');
        setTimeout(function () { document.documentElement.classList.add('intro-seen'); }, 360);
      }
    }
    if (store.get('db-intro') || reduced) { finish(false); return; }
    intro.addEventListener('animationend', function (e) { if (e.animationName === 'intro-out') finish(false); });
    intro.addEventListener('click', function () { finish(true); });
    document.addEventListener('keydown', function onKey() { finish(true); document.removeEventListener('keydown', onKey); });
    setTimeout(function () { finish(false); }, 4200);
  })();

  /* ── Header: solid after scroll, hides on scroll down, returns on scroll up ── */
  (function () {
    var header = $('[data-header]');
    var dock = $('[data-dock]');
    if (!header) return;
    var last = 0, ticking = false;
    function update() {
      var y = window.scrollY;
      header.classList.toggle('is-stuck', y > 24);
      var menuOpen = document.body.classList.contains('menu-open');
      header.classList.toggle('is-hidden', !menuOpen && y > 520 && y > last + 4);
      if (y < last - 4) header.classList.remove('is-hidden');
      if (dock) dock.classList.toggle('is-on', y > 420);
      last = y;
      ticking = false;
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  })();

  /* ── Mobile menu ── */
  (function () {
    var toggle = $('[data-menu-toggle]');
    var menu = $('[data-menu]');
    if (!toggle || !menu) return;
    // Everything behind the open menu is inert, so focus stays in the header and menu.
    var behind = $$('main, .site-footer, .dock');
    function set(open) {
      toggle.setAttribute('aria-expanded', String(open));
      behind.forEach(function (el) { el.inert = open; });
      document.body.classList.toggle('menu-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) {
        menu.hidden = false;
        requestAnimationFrame(function () { menu.classList.add('is-open'); });
      } else {
        menu.classList.remove('is-open');
        setTimeout(function () { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 380);
      }
    }
    toggle.addEventListener('click', function () { set(toggle.getAttribute('aria-expanded') !== 'true'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { set(false); toggle.focus(); } });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1080 && toggle.getAttribute('aria-expanded') === 'true') set(false); });
  })();

  /* ── Reveal on scroll ── */
  (function () {
    var items = $$('[data-reveal]');
    if (!items.length) return;
    if (!('IntersectionObserver' in window) || reduced) { items.forEach(function (el) { el.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
    // Safety net: never leave content hidden if the observer misses it.
    setTimeout(function () { items.forEach(function (el) { var r = el.getBoundingClientRect(); if (r.top < window.innerHeight) el.classList.add('is-in'); }); }, 2500);
  })();

  /* ── Hero inspection light: follows the pointer, sweeps once on its own ── */
  (function () {
    var hero = $('[data-hero]');
    var spot = hero && $('.hero__spot', hero);
    var media = hero && $('.hero__media', hero);
    if (!spot || !media) return;
    var tx = 30, ty = 55, x = 30, y = 55, auto = true, raf = null, t0 = null;
    function paint() { spot.style.setProperty('--mx', x.toFixed(2) + '%'); spot.style.setProperty('--my', y.toFixed(2) + '%'); }
    function loop(ts) {
      if (auto) {
        if (t0 === null) t0 = ts;
        var p = ((ts - t0) / 7000) % 1;
        var s = 0.5 - 0.5 * Math.cos(p * Math.PI * 2);
        tx = 14 + s * 72; ty = 56 + Math.sin(p * Math.PI * 4) * 5;
      }
      x += (tx - x) * 0.09; y += (ty - y) * 0.09;
      paint();
      raf = requestAnimationFrame(loop);
    }
    function move(e) {
      var r = media.getBoundingClientRect();
      var px = ((e.clientX - r.left) / r.width) * 100, py = ((e.clientY - r.top) / r.height) * 100;
      if (px < -10 || px > 110 || py < -10 || py > 110) { auto = true; return; }
      auto = false; tx = px; ty = py;
    }
    if (reduced) { x = 62; y = 56; paint(); return; }
    hero.addEventListener('pointermove', move);
    hero.addEventListener('pointerleave', function () { auto = true; t0 = null; });
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { if (!raf) raf = requestAnimationFrame(loop); }
      else if (raf) { cancelAnimationFrame(raf); raf = null; }
    }) : null;
    if (io) io.observe(hero); else raf = requestAnimationFrame(loop);
  })();

  /* ── Service panels ── */
  $$('[data-panels]').forEach(function (group) {
    var panels = $$('[data-panel]', group);
    function activate(p) {
      panels.forEach(function (o) {
        var on = o === p;
        o.classList.toggle('is-active', on);
        var tab = $('[data-panel-tab]', o);
        if (tab) tab.setAttribute('aria-expanded', String(on));
      });
    }
    panels.forEach(function (p) {
      var tab = $('[data-panel-tab]', p);
      if (tab) tab.addEventListener('click', function () {
        activate(p);
        if (window.innerWidth <= 900) setTimeout(function () { p.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' }); }, 350);
        var link = $('.panel__body a', p);
        if (link) setTimeout(function () { link.focus({ preventScroll: true }); }, 400);
      });
      if (window.matchMedia('(hover: hover)').matches) {
        var timer;
        p.addEventListener('mouseenter', function () { timer = setTimeout(function () { if (window.innerWidth > 900) activate(p); }, 140); });
        p.addEventListener('mouseleave', function () { clearTimeout(timer); });
      }
    });
  });

  /* ── Price guide ── */
  $$('[data-price-guide]').forEach(function (root) {
    var data;
    try { data = JSON.parse($('[data-pg-data]', root).textContent); } catch (e) { return; }
    var byId = {};
    data.packages.forEach(function (p) { byId[p.id] = p; });
    var el = {
      price: $('[data-pg-price]', root), name: $('[data-pg-name]', root), dur: $('[data-pg-duration]', root),
      blurb: $('[data-pg-blurb]', root), inc: $('[data-pg-includes]', root), note: $('[data-pg-note]', root), book: $('[data-pg-book]', root),
    };
    var check = '<svg class="ic" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    function render(animate) {
      var size = ($('input[name="pg-size"]:checked', root) || {}).value || 'sedan';
      var pack = byId[($('input[name="pg-pack"]:checked', root) || {}).value] || data.packages[0];
      $$('[data-pg-opt-price]', root).forEach(function (s) { s.textContent = '$' + byId[s.getAttribute('data-pg-opt-price')].prices[size]; });
      var price = '$' + pack.prices[size];
      if (el.price.textContent !== price) {
        el.price.textContent = price;
        if (animate) { el.price.classList.remove('is-flip'); void el.price.offsetWidth; el.price.classList.add('is-flip'); }
      }
      el.name.textContent = pack.name;
      el.dur.textContent = pack.duration;
      el.blurb.textContent = pack.blurb;
      el.inc.innerHTML = '';
      pack.includes.forEach(function (t) { var li = document.createElement('li'); li.innerHTML = check; var sp = document.createElement('span'); sp.textContent = t; li.appendChild(sp); el.inc.appendChild(li); });
      var note = pack.priceNote || pack.caveat || '';
      el.note.textContent = note; el.note.hidden = !note;
      el.book.href = el.book.href.split('?')[0] + '?service=' + pack.id + '&size=' + size;
    }
    root.addEventListener('change', function () { render(true); });
    render(false);
  });

  /* ── Before / after ── */
  $$('[data-compare]').forEach(function (root) {
    var range = $('[data-compare-range]', root), cap = $('figcaption', root);
    function size() { if (cap) root.style.setProperty('--cap', cap.offsetHeight + 'px'); }
    function set() { root.style.setProperty('--pos', range.value + '%'); range.setAttribute('aria-valuetext', range.value + '% before'); }
    range.addEventListener('input', set);
    window.addEventListener('resize', size);
    size(); set();
    $$('img', root).forEach(function (im) { im.addEventListener('load', size); });
  });

  /* ── Carousel (native scroll snap + buttons + arrow keys) ── */
  $$('[data-carousel]').forEach(function (root) {
    var track = $('[data-carousel-track]', root);
    function go(dir) {
      var card = track.firstElementChild;
      var step = card ? card.getBoundingClientRect().width + 16 : track.clientWidth;
      track.scrollBy({ left: dir * step, behavior: reduced ? 'auto' : 'smooth' });
    }
    $('[data-carousel-prev]', root).addEventListener('click', function () { go(-1); });
    $('[data-carousel-next]', root).addEventListener('click', function () { go(1); });
    track.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } });
  });

  /* ── Gallery filters + lightbox ── */
  (function () {
    var filters = $('[data-filters]');
    if (filters) {
      filters.addEventListener('click', function (e) {
        var b = e.target.closest('[data-filter]');
        if (!b) return;
        var cat = b.getAttribute('data-filter');
        $$('[data-filter]', filters).forEach(function (o) { var on = o === b; o.classList.toggle('is-active', on); o.setAttribute('aria-pressed', String(on)); });
        $$('[data-gallery] .tile').forEach(function (t) { t.classList.toggle('is-filtered', cat !== 'all' && t.getAttribute('data-cat') !== cat); t.classList.add('is-in'); });
        var status = $('[data-filter-status]'), n = $$('[data-gallery] .tile:not(.is-filtered)').length;
        if (status) status.textContent = n + (n === 1 ? ' photo shown' : ' photos shown');
      });
    }
    var dialog = $('[data-lightbox-dialog]');
    if (!dialog || !dialog.showModal) return;
    var img = $('[data-lightbox-img]', dialog), cap = $('[data-lightbox-cap]', dialog), current = 0, opener = null;
    function tiles() { return $$('[data-lightbox]').filter(function (t) { return !t.classList.contains('is-filtered'); }); }
    function show(i) {
      var list = tiles();
      if (!list.length) return;
      current = (i + list.length) % list.length;
      var t = list[current];
      img.src = t.getAttribute('data-full');
      img.alt = t.getAttribute('data-alt') || '';
      cap.textContent = t.getAttribute('data-title') + '  ·  ' + (current + 1) + ' / ' + list.length;
    }
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-lightbox]');
      if (!t) return;
      opener = t;
      show(tiles().indexOf(t));
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    });
    $('[data-lightbox-close]', dialog).addEventListener('click', function () { dialog.close(); });
    $('[data-lightbox-prev]', dialog).addEventListener('click', function () { show(current - 1); });
    $('[data-lightbox-next]', dialog).addEventListener('click', function () { show(current + 1); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') show(current - 1); if (e.key === 'ArrowRight') show(current + 1); });
    dialog.addEventListener('close', function () { document.body.style.overflow = ''; if (opener) opener.focus(); });
    var sx = null;
    dialog.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
    dialog.addEventListener('touchend', function (e) { if (sx === null) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1)); sx = null; });
  })();

  /* ── Hours: mark today ── */
  (function () {
    var table = $('[data-hours]');
    if (!table) return;
    var row = $('tr[data-day="' + new Date().getDay() + '"]', table);
    if (row) row.classList.add('is-today');
  })();
  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ── Booking inquiry form ──
     With a form endpoint configured (site.config.json → form.endpoint) the
     request is POSTed as JSON. Without one, the visitor gets a ready-to-send
     email / text instead. The page never claims something was sent unless the
     endpoint confirmed it. */
  (function () {
    var form = $('[data-booking]');
    if (!form) return;
    var steps = $$('[data-step]', form), dots = $$('[data-step-dot]', form), done = $('[data-done]', form);
    var errBox = $('[data-form-errors]', form), current = 0, startedAt = Date.now();
    var endpoint = CFG.form && CFG.form.endpoint;

    var params = new URLSearchParams(location.search);
    var svc = params.get('service');
    var sel = form.elements.service;
    if (svc && sel && $('option[value="' + svc.replace(/[^a-z]/g, '') + '"]', sel)) sel.value = svc;
    // Vehicle size chosen in the price guide travels along in a hidden field.
    var sizeInput = form.elements.size, sizes = {};
    try { sizes = JSON.parse(sizeInput.getAttribute('data-sizes')) || {}; } catch (e) {}
    var size = params.get('size');
    if (sizeInput && size && Object.prototype.hasOwnProperty.call(sizes, size)) sizeInput.value = size;
    var dateInput = form.elements.preferred_date;
    var today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    if (dateInput) {
      dateInput.min = today.toISOString().slice(0, 10);
      var latest = new Date(today); latest.setMonth(latest.getMonth() + 12);
      dateInput.max = latest.toISOString().slice(0, 10);
    }
    var submitBtn = $('[data-submit]', form);
    if (endpoint && submitBtn) $('span', submitBtn).textContent = 'Send my request';

    function validate(field) {
      var v = field.value.trim(), ok = true;
      if (field.required && !v) ok = false;
      else if (field.name === 'vehicle_year') { var y = +v; ok = /^\d{4}$/.test(v) && y >= 1950 && y <= +field.getAttribute('data-max-year'); }
      else if (field.name === 'phone') ok = v.replace(/\D/g, '').length >= 10;
      else if (field.name === 'email') ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      else if (field.name === 'preferred_date') ok = /^\d{4}-\d{2}-\d{2}$/.test(v) && (!field.min || v >= field.min) && (!field.max || v <= field.max);
      var wrap = field.closest('.field'), msg = wrap && $('.field__err', wrap);
      if (wrap) wrap.classList.toggle('has-error', !ok);
      field.setAttribute('aria-invalid', String(!ok));
      if (msg) { msg.textContent = ok ? '' : field.getAttribute('data-msg') || 'Please check this field.'; if (!msg.id) msg.id = field.id + '-err'; var hint = $('.field__hint', wrap); field.setAttribute('aria-describedby', (hint && hint.id ? hint.id + ' ' : '') + msg.id); }
      return ok;
    }
    function validateStep(i) {
      var bad = $$('input, select, textarea', steps[i]).filter(function (f) { return f.name !== 'hp_field' && (f.required || f.value) && !validate(f); });
      errBox.hidden = !bad.length;
      if (bad.length) { errBox.textContent = bad.length === 1 ? 'One field needs attention before you continue.' : bad.length + ' fields need attention before you continue.'; bad[0].focus(); }
      return !bad.length;
    }
    function go(i) {
      current = i;
      steps.forEach(function (s, n) { s.hidden = n !== i; s.classList.toggle('is-active', n === i); });
      dots.forEach(function (d, n) { d.classList.toggle('is-active', n === i); d.classList.toggle('is-done', n < i); if (n === i) d.setAttribute('aria-current', 'step'); else d.removeAttribute('aria-current'); });
      done.hidden = true;
      errBox.hidden = true;
      var first = $('input, select, textarea', steps[i]);
      if (first) first.focus({ preventScroll: true });
      form.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
    }
    form.addEventListener('click', function (e) {
      if (e.target.closest('[data-next]')) { if (validateStep(current)) go(current + 1); }
      else if (e.target.closest('[data-back]')) go(current - 1);
      else if (e.target.closest('[data-restart]')) { $('.form__progress', form).hidden = false; go(0); }
      else if (e.target.closest('[data-copy]')) {
        var b = e.target.closest('[data-copy]'), text = $('[data-summary]', form).textContent;
        var ok = function () { $('span', b).textContent = 'Copied'; setTimeout(function () { $('span', b).textContent = 'Copy details'; }, 2000); };
        // No clipboard access: select the text so it can be copied by hand.
        var manual = function () {
          var range = document.createRange(), s = window.getSelection();
          range.selectNodeContents($('[data-summary]', form));
          s.removeAllRanges(); s.addRange(range);
          $('span', b).textContent = 'Press Ctrl+C to copy';
          setTimeout(function () { $('span', b).textContent = 'Copy details'; }, 4000);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, manual);
        else manual();
      }
    });
    // Clear an error as soon as the field is corrected. Done while typing, not on
    // blur: re-validating on blur moved the layout under the pointer mid-click.
    function recheck(e) {
      var f = e.target;
      if (!f.matches || !f.matches('input, select, textarea') || !f.closest('.has-error')) return;
      validate(f);
      if (!$('.has-error', steps[current])) errBox.hidden = true;
    }
    form.addEventListener('input', recheck);
    form.addEventListener('change', recheck);
    form.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.matches('input') && current < steps.length - 1) { e.preventDefault(); if (validateStep(current)) go(current + 1); }
    });

    function collect() {
      var d = {};
      $$('input, select, textarea', form).forEach(function (f) { if (f.name && f.name !== 'hp_field') d[f.name] = f.value.trim(); });
      d.size_label = sizes[d.size] || '';
      d.service_label = sel.options[sel.selectedIndex] ? sel.options[sel.selectedIndex].text : d.service;
      return d;
    }
    function summary(d) {
      var date = d.preferred_date;
      try { date = new Date(d.preferred_date + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }); } catch (e) {}
      var lines = [
        'Appointment request for ' + (CFG.name || 'Dream Bros Automotive'), '',
        'Vehicle:  ' + d.vehicle_year + ' ' + d.vehicle_make + ' ' + d.vehicle_model,
        'Service:  ' + d.service_label,
        'Date:     ' + date,
      ];
      if (d.size_label) lines.splice(3, 0, 'Size:     ' + d.size_label);
      if (d.location) lines.push('Location: ' + d.location);
      if (d.notes) lines.push('Notes:    ' + d.notes);
      lines.push('', 'Name:     ' + d.name, 'Phone:    ' + d.phone, 'Email:    ' + d.email);
      return lines.join('\n');
    }
    function showDone(sent, text, failed) {
      steps.forEach(function (s) { s.hidden = true; });
      $('.form__progress', form).hidden = true;
      done.hidden = false;
      done.classList.toggle('is-sent', sent);
      $('[data-summary]', form).textContent = text;
      var d = collect();
      $('[data-send-email]', form).href = 'mailto:' + CFG.email + '?subject=' + encodeURIComponent('Appointment request: ' + d.vehicle_year + ' ' + d.vehicle_make + ' ' + d.vehicle_model) + '&body=' + encodeURIComponent(text);
      $('[data-send-sms]', form).href = 'sms:' + CFG.phone.e164 + '?&body=' + encodeURIComponent(text);
      if (sent) {
        $('[data-done-title]', form).textContent = 'Request sent';
        $('[data-done-text]', form).textContent = 'Thank you, ' + d.name.split(' ')[0] + '. Your request has been delivered to Dream Bros Automotive. This is a request, not a confirmed booking: we will reply to confirm the time and price.';
        $('[data-done-actions]', form).hidden = true;
      } else {
        $('[data-done-title]', form).textContent = failed ? 'We could not send that automatically' : 'Your request is ready to send';
        $('[data-done-text]', form).textContent = failed
          ? 'Something went wrong on our side and your request was not delivered. Nothing is lost: send it by email or text below, or call us.'
          : 'Nothing has been sent yet. Choose how to send your request and it opens pre-written in your own email or messages app. Just press send there.';
        $('[data-done-actions]', form).hidden = false;
      }
      done.focus();
      form.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' });
    }

    var sending = false;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sending || !validateStep(current)) return;
      var d = collect(), text = summary(d);
      // Spam protection: hidden honeypot field, and a minimum time on the form.
      // A tripped check never posts; the visitor still gets the email / text option.
      var suspect = (form.elements.hp_field && form.elements.hp_field.value) || Date.now() - startedAt < 2500;
      if (!endpoint || suspect) { showDone(false, text, false); return; }
      sending = true;
      submitBtn.disabled = true;
      submitBtn.setAttribute('aria-busy', 'true');
      var payload = Object.assign({}, d, { subject: 'Website appointment request: ' + d.vehicle_year + ' ' + d.vehicle_make + ' ' + d.vehicle_model, message: text });
      if (CFG.form.accessKey) payload.access_key = CFG.form.accessKey;
      fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload) })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); showDone(true, text, false); })
        .catch(function () { showDone(false, text, true); })
        .then(function () { sending = false; submitBtn.disabled = false; submitBtn.removeAttribute('aria-busy'); });
    });
  })();
})();
