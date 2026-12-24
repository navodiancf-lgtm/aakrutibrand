/* Gujarat Fire Safety Corporation: scroll scenes.
   The page scrolls natively. Every scene is a function of its own progress (0 to 1), so it plays the same way forwards and backwards.
   Contact numbers live in index.html; the list button uses WHATSAPP below. */
(function () {
  'use strict';
  const WHATSAPP = '917874731342';
  const GF = (window.GF = window.GF || {}), root = document.documentElement;
  if (!GF.tracks || !GF.createStage) root.className = 'js still';                    // tracks.js or gl.js did not arrive: the calm page needs neither
  const fx = root.classList.contains('fx');
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x), mix = (a, b, k) => a + (b - a) * k, seg = (p, a, b) => clamp((p - a) / (b - a));
  const soft = (x) => x * x * (3 - 2 * x), out = (x) => 1 - (1 - x) ** 3, over = (x) => 1 + 2.6 * (x - 1) ** 3 + 1.6 * (x - 1) ** 2;
  const file = (path) => (GF.files && GF.files[path]) || path;                       // the single-file copy keeps its pictures in GF.files
  const desk = matchMedia('(min-width: 900px) and (min-aspect-ratio: 1/1)'), touch = matchMedia('(pointer: coarse)').matches;
  // Words that are not on stage are only made transparent, so screen readers and the Tab key still find them (.gone also switches off their clicks).
  const stageOn = (el, v) => { if (el._v !== v) { el._v = v; el.classList.toggle('gone', !v); } };
  const show = (el, o, y = 0) => { const v = o > 0.004; stageOn(el, v); if (v) { el.style.opacity = o; el.style.transform = `translate3d(0,${y}px,0)`; } };

  /* ---------- menu, list, copy button: work in every mode ---------- */
  const menuBtn = $('.hd__menu');
  const menu = (open) => { root.classList.toggle('menu-open', open); menuBtn.setAttribute('aria-expanded', open); menuBtn.textContent = open ? 'Close' : 'Menu'; $$('.skip, main, footer, .dock').forEach((e) => { e.inert = open; }); };      // Tab stays inside the open menu
  menuBtn.addEventListener('click', () => { const open = !root.classList.contains('menu-open'); menu(open); if (open) $('.hd__nav a').focus({ preventScroll: true }); });
  $$('.hd__nav a, .hd__logo').forEach((a) => a.addEventListener('click', () => menu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && root.classList.contains('menu-open')) { menu(false); menuBtn.focus(); } });
  desk.addEventListener('change', () => menu(false));

  const keep = {                                                                      // lasts until the tab is closed
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* private mode */ } },
  };
  let list = [];
  const adds = $$('.add'), waBtn = $('[data-wa]'), waHref = waBtn.href, waLabel = $('[data-wa-label]'), mine = $('.mylist'), say = $('[data-say]');
  const press = (b, on) => {
    b.setAttribute('aria-pressed', on); $('span', b).textContent = on ? 'On my list' : 'Add to my list'; b.parentNode.parentNode.classList.toggle('is-on', on);
    list = list.filter((name) => name !== b.dataset.item); if (on) list.push(b.dataset.item);
  };
  const write = () => {
    const n = list.length, all = list.join(', '), url = `https://wa.me/${WHATSAPP}?text=` + encodeURIComponent(`Hello, I need: ${all}. My site is at: `);
    waBtn.href = n ? url : waHref; waLabel.textContent = n ? `Send list (${n})` : 'WhatsApp'; waBtn.classList.toggle('is-list', n > 0);
    mine.hidden = !n; $('.mylist__t').textContent = all; $('[data-list]').href = url; say.textContent = n ? `Your list: ${all}` : 'Your list is empty'; keep.set('list', JSON.stringify(list));
  };
  adds.forEach((b) => b.addEventListener('click', () => { press(b, b.getAttribute('aria-pressed') !== 'true'); write(); if (fx) later(); }));
  $$('.it__box').forEach((x) => x.addEventListener('click', () => $('.add', x.parentNode).click()));
  const saved = JSON.parse(keep.get('list') || '[]');
  if (saved.length) { adds.forEach((b) => saved.includes(b.dataset.item) && press(b, true)); write(); }
  $$('.copy').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; } catch (e) { const r = document.createRange(); r.selectNodeContents($('.gst')); getSelection().removeAllRanges(); getSelection().addRange(r); let ok = false; try { ok = document.execCommand('copy'); } catch (x) {} b.textContent = ok ? 'Copied' : 'Selected'; }
    setTimeout(() => (b.textContent = 'Copy'), 1800);
  }));

  // the contact section has its own buttons: on wide screens the floating one steps aside there
  if (window.IntersectionObserver) new IntersectionObserver((e) => root.classList.toggle('at-call', e[e.length - 1].isIntersecting), { rootMargin: '-50% 0px -12% 0px' }).observe($('.call'));

  /* ---------- header and gauge: follow the whole page ---------- */
  (function () {
    const hd = $('.hd'), n = $('.dock__n'); let was = scrollY, off = false;
    const sync = () => {
      const now = scrollY, max = root.scrollHeight - innerHeight; if (Math.abs(now - was) > 6) { off = now > was && now > 80; was = now; } hd.classList.toggle('is-off', off); hd.classList.toggle('is-solid', now > (desk.matches ? 40 : 14));
      n.setAttribute('transform', `rotate(${-98 + 101 * clamp(now / max)})`);
    };
    addEventListener('scroll', sync, { passive: true }); hd.addEventListener('focusin', () => { off = false; hd.classList.remove('is-off'); }); sync();
  })();

  // The place is kept when the window changes its size or a phone is turned: the lowest of these blocks that has come up to the middle of the screen (the first of two side by side),
  // and where it stands there. In a pinned scene it is how far the scene has played.
  const marks = $$('main > section, .it, .empty, .brands, .yard__h, .reg, .person, .places, .ft'), plays = (q) => q.matches('.drill, .refill, .exit');
  let at = null, here = null, own = -1e4, busy = false, resting, settling, measured = () => {}; try { at = (history.state || {}).at; if (at) history.replaceState(null, ''); } catch (e) { /* no history here */ }
  const goBack = ([i, v]) => { const r = marks[i].getBoundingClientRect(), h = innerHeight; own = performance.now(); scrollTo(0, scrollY + r.top + (plays(marks[i]) ? (fx ? v * (r.height - h) : 0) : -v * h)); };
  const note = () => {
    if (busy || low.matches !== wasLow) return; const h = innerHeight; let i = 0, b = null;
    marks.forEach((q, n) => { const r = q.getBoundingClientRect(); if (r.height && r.top < h / 2 && r.bottom > 0 && (!b || r.top > b.top + h * 0.08)) { i = n; b = r; } });
    if (b && (fx || !here || here[0] !== i || !plays(marks[i]))) here = [i, !plays(marks[i]) ? b.top / h : fx ? -b.top / (b.height - h) : 0];
  };
  let lastW = innerWidth, lastH = innerHeight;
  addEventListener('resize', () => {
    if (innerWidth === lastW && touch && Math.abs(innerHeight - lastH) <= 160) return;                  // the phone's address bar alone does not count
    lastW = innerWidth; lastH = innerHeight; busy = true; clearTimeout(settling); settling = setTimeout(() => { measured(); if (here) goBack(here); measured(true); busy = false; }, 120);
  });

  // A phone turned sideways is too low for the pinned scenes: it gets the plain page.
  // It waits a moment first: phones also change the size for an instant when the visitor switches to another app.
  const low = matchMedia('(max-height: 480px), (max-width: 899px) and (max-height: 600px) and (min-aspect-ratio: 1/1)'), wasLow = low.matches; let turning;
  addEventListener('scroll', () => { if (performance.now() - own > 250) { clearTimeout(resting); resting = setTimeout(note, 140); } }, { passive: true });      // not after a jump of our own
  const turned = () => { clearTimeout(turning); turning = setTimeout(() => { if (low.matches === wasLow || document.hidden) return; try { history.replaceState({ at: here }, ''); } catch (e) { /* no history here */ } location.reload(); }, 350); };
  low.addEventListener('change', turned); document.addEventListener('visibilitychange', turned);
  if (at) { here = at; history.scrollRestoration = 'manual'; goBack(at); addEventListener('pagehide', () => { history.scrollRestoration = 'auto'; }); }      // 'auto' again on leaving, so that a reload or Back finds the place
  addEventListener('load', () => { if (at && here === at) goBack(at); else note(); });

  /* ---------- pictures ----------
     The first screen loads by itself. Everything else is asked for right after it, in the order of the page: the browser's own lazy loading waits until a
     picture is almost on the screen, and that is too late for a quick thumb. (It stays on until then, for a visitor who jumps far down at once.)
     Until a picture is there, a tiny blurred copy of it, written into index.html, stands in its place. */
  // A picture that did not arrive, because the line dropped, is asked for again: up to 8 times, later each time, and at once when the phone is back online
  // or the visitor comes back with the browser's Back button.
  // Whether it is whole shows only when the browser opens it: Firefox reports one as loaded that was cut off half way.
  const lost = new Map(), ask = (im) => { const l = lost.get(im); if (l) { clearTimeout(l.t); im.src = im.src; } }, retry = () => lost.forEach((l, im) => { l.n = 0; ask(im); });
  const again = (im) => { const l = lost.get(im) || { n: 0 }; lost.set(im, l); clearTimeout(l.t); if (l.n < 8) l.t = setTimeout(ask, 2000 * 1.6 ** l.n++, im); };
  const watch = (im, there) => {
    const open = () => im.decode().then(() => { lost.delete(im); there(); }, () => { again(im); if (im.naturalWidth && lost.get(im).n > 2) there(); });
    im.addEventListener('load', open); im.addEventListener('error', () => again(im)); if (im.currentSrc && im.complete) open();
  };
  $$('img').forEach((im) => watch(im, () => { if ('soft' in im.dataset) im.style.backgroundImage = 'none'; }));
  addEventListener('online', retry); addEventListener('pageshow', (e) => { if (e.persisted) retry(); });
  const pause = (ms) => new Promise((ok) => setTimeout(ok, ms)), loaded = Promise.race([new Promise((ok) => { if (document.readyState === 'complete') ok(); else ['load', 'pageshow'].forEach((e) => addEventListener(e, ok)); }), pause(7000)]);      // a file of the first screen that hangs does not hold up the rest
  const pictures = () => Promise.all($$('img[loading="lazy"]').filter((im) => im.getClientRects().length).map((im) => { im.loading = 'eager'; return im.complete || new Promise((ok) => ['load', 'error'].forEach((e) => im.addEventListener(e, ok, { once: true }))); }));

  if (!fx) { loaded.then(pictures); GF.ok = true; return; }                           // without GF.ok, index.html shows the plain page

  /* ---------- engine ---------- */
  const scenes = []; let vw = 0, vh = 0, wide = false, y = scrollY, cur = y, ahead = y, speed = 0, last = 0, raf = 0;      // cur follows the page smoothly; ahead is the further of the two: whatever has come onto the screen counts at once
  const scene = (el, o) => scenes.push(Object.assign({ el, was: true }, o));
  let left = null; addEventListener('blur', () => { left = document.activeElement; }); addEventListener('focus', () => setTimeout(() => { left = null; }));      // coming back to the window gives the last button its focus again: that is not the Tab key
  const bring = (el, to) => el.addEventListener('focusin', (e) => { if (e.target !== left && el.classList.contains('gone')) scrollTo(0, to()); });      // Tab reached a button that is not on stage: go to its place
  const topOf = (el) => el.getBoundingClientRect().top + scrollY;
  const tick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  function measure() {
    vw = root.clientWidth; vh = $('.drill__stage').offsetHeight - 2; wide = desk.matches; 
    for (const s of scenes) { s.top = topOf(s.el); s.h = s.el.offsetHeight; if (s.size) s.size(s); s.was = true; }
    tick();
  }
  function frame(now) {
    raf = 0; const dt = clamp(now - last, 1, 50); last = now; y = scrollY; const d = y - cur;
    cur = Math.abs(d) > vh * 2.2 ? y : cur + d * (1 - Math.exp(-dt / (touch ? 65 : 105))); if (Math.abs(y - cur) < 0.4) cur = y; ahead = Math.max(cur, y);
    speed = mix(speed, clamp(Math.abs(d) / 260), 0.09);
    let live = cur !== y;
    for (const s of scenes) {
      const on = ahead + vh * 1.15 > s.top && Math.min(cur, y) < s.top + s.h + vh * 0.15;
      if (on || s.was) { try { if (s.update(s, now) && on) live = true; } catch (e) { if (!s.bad) console.error(e); s.bad = true; } s.was = on; }      // a fault in one scene must not stop the others
    }
    if (live) tick();
  }
  let wait; const later = () => { clearTimeout(wait); wait = setTimeout(measure, 120); };
  addEventListener('scroll', tick, { passive: true });
  measured = (moved) => { if (moved) { y = cur = scrollY; tick(); } else measure(); };

  /* ---------- 1. the drill ---------- */
  (function () {
    const el = $('.drill'), stage = $('.drill__stage'), lines = $$('.intro .ln'), intro = $('.intro'), introP = $('.intro p'), cta = $('.intro__cta'), steps = $$('.steps li'), after = $('.after'), gun = $('.gun'), night = $('.ff--night'), day = $('.ff--day'), ribbons = $('.ribbons'), group = $('.ribbons__g'), stamp = $('.stamp'), card = $('.cardface');
    const [cb, cf] = $$('[data-gl]'), back = GF.createStage(cb, file(desk.matches ? 'assets/hero/flames.webp' : 'assets/hero/flames-s.webp')), front = back && GF.createStage(cf, null), dust = $$('.dust'), photo = $('.drill__flames'), EDGE = GF.EDGE, FRONT = 0.524;
    const white = (X, dy) => (wide ? `polygon(0 0,${EDGE.map((e, i) => `${(X + e) * 100}% ${i * 10}%`).join()},0 100%)` : `polygon(0 200%,${EDGE.map((e, i) => `${i * 10}% ${(1 - X - e - dy) * 100}%`).join()},100% 200%)`);   // everything on the white side of the card edge
    for (const l of [back, front]) if (l) l.onchange = tick;
    $$('[data-src]', el).forEach((im) => { im.src = file(im.dataset.src); }); bring(intro, () => 0); const flip = $$('.flip span'); let flipBox = null, g = null, ffTop = 0, slow = 0, n = 0, prev = 0, wasLive;
    scene(el, {
      size() {
        for (const l of [back, front]) if (l) { l.wide = wide; l.resize(); }
        group.setAttribute('transform', wide ? '' : 'matrix(0 -1 1 0 0 100)');
        gun.style.transform = 'none'; g = { x: gun.offsetLeft, y: gun.offsetTop, w: gun.offsetWidth, h: gun.offsetWidth * 0.641 }; ffTop = $('.ff--night img').offsetTop; const li = $('.flip'); flipBox = { x: li.offsetLeft, y: li.offsetTop, w: li.offsetWidth, h: li.offsetHeight };
      },
      update(s, now) {
        const p = clamp((cur - s.top) / (s.h - vh)), px = cur - s.top, H = stage.offsetHeight;
        // words
        const io = 1 - seg(p, 0.045, 0.115); stageOn(intro, io > 0);
        if (io) { lines.forEach((l, i) => { l.style.transform = `translate3d(0,${-px * (1.2 - i * 0.14)}px,0)`; l.style.opacity = io; }); introP.style.transform = cta.style.transform = `translate3d(0,${-px * 0.78}px,0)`; introP.style.opacity = cta.style.opacity = 1 - seg(p, 0.012, 0.055); }
        [[0.115, 0.2], [0.226, 0.285], [0.312, 0.43]].forEach(([a, b], i) => { const k = out(seg(p, a, a + 0.03)), q = seg(p, b, b + 0.022); show(steps[i], k * (1 - q), (1 - k) * 46 - q * 40); });
        
        // powder front, 0 to 1 across the picture
        let X = mix(-0.42, 1.32, soft(seg(p, 0.26, 0.46))), A = 0.23; const r1 = seg(p, 0.49, 0.575), r2 = soft(seg(p, 0.69, 0.83));
        if (r1) { X = mix(1.32, FRONT, out(r1)); A = mix(0.23, 0.004, seg(r1, 0.45, 1)); }
        { const b = flipBox, at = wide ? (X - 0.03) * vw - b.x : (1 - X + 0.03) * H - b.y, c = clamp(at / (wide ? b.w : b.h)) * 100;       // white words turn dark exactly where the powder passes
          flip[0].style.clipPath = wide ? `inset(-10% -5% -10% ${c}%)` : `inset(-10% -5% ${100 - c}% 0)`; flip[1].style.clipPath = wide ? `inset(-10% ${100 - c}% -10% 0)` : `inset(${c}% -5% -10% 0)`; }
        const Xf = X; if (r2) X = mix(FRONT, 1.22, r2);
        const heat = mix(mix(1, 0.86, seg(p, 0.2, 0.3)), 0.66, seg(p, 0.3, 0.47)), rest = seg(p, 0.8, 0.9);
        // nozzle
        const gi = out(seg(p, 0.1, 0.175)), go = seg(p, 0.46, 0.53), jet = seg(p, 0.226, 0.258) * (1 - seg(p, 0.45, 0.49)), sw = Math.sin(seg(p, 0.3, 0.46) * Math.PI * 2.5);
        const vis = gi > 0 && go < 1 && gun.naturalWidth > 0; gun.style.visibility = vis ? 'visible' : 'hidden'; const J = [0, 0, 0, 0];
        if (vis) {
          const kick = seg(p, 0.226, 0.239) * (1 - seg(p, 0.239, 0.264)), a = (wide ? mix(40, 23, gi) : mix(40, 14, gi)) + sw * (wide ? 11 : 13) + (jet ? Math.sin(now * 0.05) * 0.35 : 0), tx = -kick * 16 + sw * vw * 0.025, ty = (1 - gi) * g.h * 1.15 + kick * 10 + go * go * g.h * 1.3;
          gun.style.transform = `translate3d(${tx}px,${ty}px,0) rotate(${a}deg)`;
          const c = Math.cos((a * Math.PI) / 180), q = Math.sin((a * Math.PI) / 180), lx = (0.9535 - 0.3) * g.w, ly = (0.0995 - 0.8) * g.h;
          J[0] = (g.x + 0.3 * g.w + tx + c * lx - q * ly) / vw; J[1] = 1 - (g.y + 0.8 * g.h + ty + q * lx + c * ly) / H; J[2] = ((31.3 - a) * Math.PI) / 180; J[3] = jet;
        }
        // the business card
        const rb = p > 0.485 && p < 0.835; ribbons.style.visibility = rb ? 'visible' : 'hidden'; const sh = X - FRONT;
        if (rb) ribbons.style.transform = wide ? `translate3d(${sh * vw}px,0,0)` : `translate3d(0,${-sh * H}px,0)`;
        show(stamp, seg(p, 0.555, 0.59) * (1 - seg(p, 0.69, 0.72))); if (p > 0.69) stamp.style.transform = wide ? `translate3d(${sh * vw}px,0,0)` : `translate3d(0,${-sh * H}px,0)`;
        const co = seg(p, 0.555, 0.6) * (1 - seg(p, 0.695, 0.735)); card.style.visibility = co ? 'visible' : 'hidden'; card.style.opacity = co;
        // the firefighter: on a phone he stands lower at first, and moves up while the powder hides him
        const lift = !wide && p > 0.475 ? 1 : 0, fy = lift ? H * 0.52 - 330 - ffTop : 0, ft = `translate3d(0,${fy}px,0) scale(${wide ? 1 + 0.03 * seg(p, 0, 0.3) * (1 - seg(p, 0.46, 0.47)) : 1})`;
        night.style.transform = day.style.transform = ft; night.style.visibility = p < 0.835 ? 'visible' : 'hidden'; day.style.visibility = r2 > 0 ? 'visible' : 'hidden';
        day.style.clipPath = r2 > 0 && r2 < 1 ? white(X, fy / H) : 'none';
        show(after, seg(p, 0.82, 0.88), (1 - out(seg(p, 0.82, 0.9))) * 34);
        // fire and powder
        const live = !!(back && front && back.ready && !back.lost && !front.lost), done = r2 === 1 && rest === 1;
        if (live !== wasLive) { wasLive = live; stage.classList.toggle('gl-on', live); stage.classList.toggle('gl-off', !live); }
        if (!live) { dust[0].style.clipPath = white(X, 0); dust[1].style.clipPath = white(Xf, 0); photo.style.transform = lift ? 'translate3d(0,-44%,0)' : 'none'; }      // no WebGL: a plain white sheet does the powder's work
        else if (!(done && back.done) && (done || now - prev > (touch ? 24 : 12))) {
          const t = now / 1000; Object.assign(back, { heat, X, A: r2 ? 0.004 : A, lift, jet: J, bank: 0 }); Object.assign(front, { heat, X: Xf, A: r2 ? mix(0.004, wide ? 0.004 : 0.10, seg(p, 0.69, 0.72)) : A, bank: wide ? 0.17 * rest : 0 });
          back.done = done && back.ready; back.draw(t); if (p > 0.2) front.draw(t); cf.style.visibility = p > 0.2 ? 'visible' : 'hidden';
          if (prev && now - prev < 200) { slow += now - prev; if (++n === 50) { if (slow / n > (touch ? 40 : 27) && back.scale > 0.5) for (const l of [back, front]) { l.scale *= 0.78; l.resize(); l.draw(t); } n = slow = 0; } } prev = now;   // slower machine: fewer pixels, same speed
        }
        return live && (p < 0.9 || cur < s.top + s.h - vh * 0.6);
      },
    });
  })();

  /* ---------- picture sequence on a canvas ----------
     The pictures come in two files: -a holds every 4th one (enough for the whole movement), -b the ones in between. Both are ordinary animated WebP files.
     They are cut into single pictures while they arrive; the number of a picture stands in its duration.
     The pictures stay compressed in memory. Only those around the current one are decoded, away from the main thread;
     every 8th is always kept ready, so a fast flick still has something close to show. */
  const cut = (found) => {                                                            // takes the file piece by piece, hands out picture after picture
    let b = new Uint8Array(1 << 20), len = 0, p = 12; const n = (i) => b[i] | (b[i + 1] << 8) | (b[i + 2] << 16);
    return (piece) => {
      if (len + piece.length > b.length) { const q = new Uint8Array(Math.max(b.length * 2, len + piece.length)); q.set(b.subarray(0, len)); b = q; } b.set(piece, len); len += piece.length;
      for (;;) {
        const size = n(p + 4), end = p + 8 + size + (size & 1); if (len < p + 8 || len < end) return;
        if (b[p + 2] === 77 && b[p + 3] === 70) {                                      // ANMF: one picture. A new file head in front makes it a file of its own.
          const h = new Uint8Array(30), k = size - 16 + 22; h.set([82, 73, 70, 70, k & 255, (k >> 8) & 255, k >> 16, 0, 87, 69, 66, 80, 86, 80, 56, 88, 10, 0, 0, 0, 16]); h.set(b.subarray(p + 14, p + 20), 24);
          found(n(p + 20) - 1, new Blob([h, b.subarray(p + 24, p + 8 + size)], { type: 'image/webp' }));
        }
        p = end;
      }
    };
  };
  const bitmap = (b) => { if (window.createImageBitmap) return createImageBitmap(b); const m = new Image(); m.src = URL.createObjectURL(b); return m.decode().then(() => m); };
  function Player(cv) {
    const ctx = cv.getContext('2d'), R = touch ? 6 : 11, KEY = 8; let set, name, mid = 0, src = [], bmp = new Map(), busy = new Set(), bad = {}, have = {}, part = '', more = false, going = false, tries = 0, wait = 0, halt = 0, shown = -1, drawn = -1, at = 0, run = 0, first; const coarse = new Promise((ok) => { first = ok; });
    const wanted = (i) => i % KEY === 0 || i === mid || i === set.n - 1 || Math.abs(i - at) <= R;
    const read = async (tag, g) => {
      const url = file(`assets/seq/${name}-${tag}.webp`); if (location.protocol === 'file:' && !url.startsWith('data:')) throw 404;
      const stop = window.AbortController ? new AbortController() : { abort() {} }; let dog = 0, got = 0; const feed = () => { clearTimeout(dog); dog = setTimeout(() => stop.abort(), 10000); };      // 10 seconds without a single byte: given up and asked for again
      const eat = cut((i, blob) => { got++; if (g === run && !(src[i] instanceof Blob)) { src[i] = blob; decode(); } }), all = [...Array(set.n).keys()].filter((i) => (i % 4 === 0 || i === set.n - 1) === (tag === 'a')).length;
      try {
        feed(); const r = await fetch(url, { signal: stop.signal, priority: tag === 'b' ? 'low' : 'auto' }); if (!r.ok) throw r.status;
        if (!r.body) { clearTimeout(dog); eat(new Uint8Array(await r.arrayBuffer())); } else for (const rd = r.body.getReader(); ;) { feed(); const q = await rd.read(); if (g !== run) return void rd.cancel(); if (q.done) break; eat(q.value); }
      } finally { clearTimeout(dog); }
      if (got < all) throw 0;                                                          // the file ended too early
    };
    // no luck with the packed files: four single pictures (closed, open and empty, open and full, closed again) stand in, and the files are asked for again later
    const singles = (g) => [0, 48, mid, set.n - 1].forEach((i) => { const m = new Image(); m.onload = () => { if (g === run && !src[i]) { src[i] = m; decode(); } }; m.src = file(`assets/seq/${name}/${String(i).padStart(3, '0')}.webp`); });
    const next = () => {
      const tag = !have.a ? 'a' : more && !have.b ? 'b' : '', g = run; if (!going || !set || part || !tag) return; part = tag;
      read(tag, g).then(() => { if (g === run) { have[tag] = true; part = ''; first(); tick(); next(); } }, (e) => {
        if (g !== run) return; if (!tries++) singles(g);
        if (e === 404) halt = Infinity; else if (tries > 6) halt = performance.now(); else wait = setTimeout(go, 2000 * 1.5 ** tries);      // later each time, and not for ever: the file starts from its first byte again
      });
    };
    const go = () => { clearTimeout(wait); wait = halt = 0; part = ''; next(); };
    const decode = () => {
      for (let d = 0; d < set.n && busy.size < 4; d++) for (const i of d ? [at + d, at - d] : [at]) {
        if (!src[i] || bmp.has(i) || busy.has(i) || !wanted(i) || busy.size > 3) continue; const g = run, s = src[i]; busy.add(i);
        (s instanceof Blob ? bitmap(s) : s.decode().then(() => s)).then((b) => { if (g !== run) { if (b.close) b.close(); return; } busy.delete(i); bmp.set(i, b); shown = -1; tick(); decode(); }, () => { if (g === run) { busy.delete(i); bad[i] = (bad[i] || 0) + 1; if (bad[i] > 2) src[i] = null; } });
      }
    };
    // Between two pictures the parts would show twice. So both are moved towards each other first: the shift, turn and
    // size that take one picture to the next, worked out from where the parts are (tracks.js).
    const bend = (i) => {
      const m = set.bend || (set.bend = []); if (m[i]) return m[i];
      const q = Object.values(set.a).map((a) => [a[i][0] * set.w, a[i][1] * set.h, a[i + 1][0] * set.w, a[i + 1][1] * set.h]), c = [0, 1, 2, 3].map((j) => q.reduce((s, r) => s + r[j], 0) / q.length); let u = 0, v = 0, d = 0, before = 0, after = 0;
      q.forEach((r) => { const x0 = r[0] - c[0], y0 = r[1] - c[1], x1 = r[2] - c[2], y1 = r[3] - c[3]; u += x0 * x1 + y0 * y1; v += x0 * y1 - y0 * x1; d += x0 * x0 + y0 * y0; });
      u /= d; v /= d; const e = c[2] - u * c[0] + v * c[1], g = c[3] - v * c[0] - u * c[1];
      q.forEach((r) => { before += Math.hypot(r[2] - r[0], r[3] - r[1]); after += Math.hypot(u * r[0] - v * r[1] + e - r[2], v * r[0] + u * r[1] + g - r[3]); });
      return (m[i] = after < before * 0.6 ? [u, v, e, g] : [1, 0, 0, 0]);
    };
    const near = (i) => { for (let d = 0; d < set.n; d++) { if (bmp.has(i - d)) return i - d; if (bmp.has(i + d)) return i + d; } return -1; };
    return {
      use(to) {
        if (set === GF.tracks[to]) return; run++; bmp.forEach((b) => b.close && b.close()); name = to; set = GF.tracks[to]; mid = set.t.reduce((b, v, i) => (Math.abs(v - 0.74) < Math.abs(set.t[b] - 0.74) ? i : b), 0);
        src = []; bmp = new Map(); busy = new Set(); bad = {}; have = {}; clearTimeout(wait); wait = halt = 0; part = ''; tries = 0; shown = drawn = -1; at = 0; cv.width = set.w; cv.height = set.h; cv.style.background = ''; next();
      },
      load(all) { going = true; more = more || all; if (halt && performance.now() - halt > 60000) go(); next(); return coarse; },                          // the coarse file first; the fine one when all is true
      retry() { if (wait || halt) { tries = 1; go(); } },
      index(t) { const a = set.t; let i = 0; while (i < set.n - 2 && a[i + 1] <= t) i++; return clamp(i + (t - a[i]) / (a[i + 1] - a[i]), 0, set.n - 1); },
      at(key, f) { const a = set.a[key], i = Math.min(f | 0, set.n - 2), k = f - i; return [mix(a[i][0], a[i + 1][0], k), mix(a[i][1], a[i + 1][1], k)]; },
      open(i) { const t = i < 0 ? 0 : set.t[Math.round(i)]; return t > 0.47 && t < 0.83; },          // is the cylinder cut open in this picture?
      draw(f) {                                                                        // gives back the picture that is on the screen: until all have arrived it is the nearest one there is, or -1
        if (Math.abs(f - shown) < 0.004) return drawn; let i = Math.min(f | 0, set.n - 1), k = f - i; at = Math.round(f);
        bmp.forEach((b, j) => { if (!wanted(j) && Math.abs(j - at) > R + 3) { if (b.close) b.close(); bmp.delete(j); } }); decode();
        if (!bmp.has(i) || (k > 0.004 && !bmp.has(i + 1))) {
          i = near(at); k = 0;
          if (i < 0 || (drawn < 0 && !tries && (!have.a || busy.size) && Math.abs(i - at) > 10)) { const o = this.open(at); cv.classList.toggle('mid', o); cv.classList.toggle('late', !o && at > mid); return -1; }
          drawn = i;
        } else drawn = shown = f;
        ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, set.w, set.h); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1;
        if (k > 0.004) {
          const [u, v, e, g] = bend(i), a = 1 + k * (u - 1), b = k * v, d = u * u + v * v, p = (a * u + b * v) / d, q = (b * u - a * v) / d;
          ctx.globalAlpha = k; ctx.setTransform(p, q, -q, p, k * e - p * e + q * g, k * g - p * g - q * e); ctx.drawImage(bmp.get(i + 1), 0, 0, set.w, set.h);
          ctx.globalAlpha = 1 - k; ctx.setTransform(a, b, -b, a, k * e, k * g);
        }
        ctx.drawImage(bmp.get(i), 0, 0, set.w, set.h); cv.style.background = 'none'; return drawn;
      },
    };
  }

  const player = Player($('.refill__cv')), below = loaded.then(() => Promise.race([player.load(false), pause(2500)]));      // below: the line is free for the pictures further down
  addEventListener('online', player.retry); addEventListener('pageshow', (e) => { if (e.persisted) player.retry(); });
  below.then(pictures).then(() => { if (cur < topOf($('.board'))) player.load(true); });      // the fine 3D pictures come last; a visitor who is past them gets them on the way back

  /* ---------- 2. the refill ---------- */
  (function () {
    const el = $('.refill'), cv = $('.refill__cv'), box = $('.refill__stage .extbox'), svg = $('.leaders'), ul = $('.parts'), rc = $$('.rc'), dial = $('.dial'), needle = $('.dial__n'), good = $('.dial__g'), crest = $('.crest'), head = $('.board__head');
    // name, part, side of the label, label position in the picture: landscape, then portrait
    const PARTS = [
      ['Levers', 'lever', 'r', 0.835, 0.04, 'r', 0.44, 0.045], ['Safety pin', 'pin', 'r', 0.955, 0.69, 'r', 0.20, 0.145], ['Pressure gauge', 'gauge', 'r', 0.80, 0.60, 'r', 0.20, 0.212], ['Valve', 'valve', 'r', 0.715, 0.215, 'l', 0.76, 0.275],
      ['Siphon tube', 'siphon', 'r', 0.485, 0.375, 'l', 0.76, 0.42], ['Hose and nozzle', 'hose', 'l', 0.715, 0.765, 'r', 0.05, 0.49, 'Hose'], ['Powder', 'powder', 'r', 0.10, 0.46, 'l', 0.90, 0.80], ['Cylinder', 'shell', 'r', 0.10, 0.955, 'r', 0.18, 0.90],
    ];
    const NS = 'http://www.w3.org/2000/svg', rows = PARTS.map((q) => { const li = document.createElement('li'), sp = document.createElement('span'), ln = document.createElementNS(NS, 'line'), dot = document.createElementNS(NS, 'circle'); sp.textContent = q[0]; li.append(sp); ul.append(li); dot.setAttribute('r', 4); svg.append(ln, dot); return { q, li, ln, dot }; });
    let bw = 0, bh = 0, f = 0; bring(rc[2], () => topOf(el) + 0.94 * (el.offsetHeight - 2 * vh));
    scene(el, {
      size() { player.use(wide ? 'wide' : 'tall'); bw = box.offsetWidth; bh = box.offsetHeight; rows.forEach((r) => { r.li.className = wide ? r.q[2] : r.q[5]; r.li.firstChild.textContent = (!wide && r.q[8]) || r.q[0]; }); },
      update(s) {
        if (ahead + vh > s.top && cur < s.top + s.h) player.load(true);
        const p = clamp((cur - s.top) / (s.h - 2 * vh)), up = clamp((cur - (s.top + s.h - 2 * vh)) / vh), inn = clamp((cur + vh - s.top) / vh);
        const t = [[0, 0], [0.15, 0.24], [0.33, 0.46], [0.45, 0.555], [0.73, 0.77], [0.9, 0.93], [0.985, 1], [1, 1]].reduce((v, b, i, a) => (i && p > a[i - 1][0] ? mix(a[i - 1][1], b[1], seg(p, a[i - 1][0], b[0])) : v), 0);
        const want = player.index(t), aim = cur === y ? Math.round(want) : want; f = Math.abs(want - f) > 6 ? want : f + (aim - f) * (cur === y ? 0.2 : 0.75); if (Math.abs(aim - f) < 0.01) f = aim; const g = player.draw(f), open = player.open(g);
        head.style.opacity = wide ? 1 : seg(up, 0.955, 1);                                             // on a phone the words wait until the extinguisher hangs
        crest.style.transform = `scaleY(${mix(1, 0.25, seg(inn, 0.3, 1))})`;
        // words leave upwards together with the page when the wall arrives
        show(rc[0], 1 - seg(p, 0.2, 0.26), -seg(p, 0.2, 0.26) * 36); { const a = out(seg(p, 0.29, 0.36)), b = seg(p, 0.7, 0.75); show(rc[1], a * (1 - b), (1 - a) * 40 - b * 36); } { const a = out(seg(p, 0.84, 0.91)); show(rc[2], a, (1 - a) * 40 - up * vh); }
        needle.setAttribute('transform', `rotate(${-98 + (wide ? 123 : 73) * over(seg(t, 0.9, 1))})`); good.style.stroke = t > 0.97 ? '#23b877' : ''; dial.style.transform = `translate3d(0,${-up * vh}px,0)`; dial.style.opacity = 1 - 0.72 * seg(p, 0.36, 0.42) * (1 - seg(p, 0.74, 0.8));   // steps back while the parts have their names
        rows.forEach((r, i) => {
          const a = open ? out(seg(p, 0.41 + i * 0.009, 0.47 + i * 0.009)) * (1 - seg(p, 0.71, 0.745)) : 0, v = a > 0.01; if (r.v !== v) { r.v = v; r.li.style.visibility = r.ln.style.visibility = r.dot.style.visibility = v ? 'visible' : 'hidden'; } if (!v) return;
          const [ax, ay] = player.at(r.q[1], g), lx = (wide ? r.q[3] : r.q[6]) * bw, ly = (wide ? r.q[4] : r.q[7]) * bh, X = ax * bw, Y = ay * bh, side = wide ? r.q[2] : r.q[5], gx = lx + (side === 'r' ? 7 : -7);
          r.li.style.transform = `translate3d(${lx}px,${ly}px,0)`; r.li.style.opacity = a; r.ln.setAttribute('x1', X); r.ln.setAttribute('y1', Y); r.ln.setAttribute('x2', mix(X, gx, a)); r.ln.setAttribute('y2', mix(Y, ly, a)); r.dot.setAttribute('cx', X); r.dot.setAttribute('cy', Y); r.dot.style.opacity = a;
        });
        return f !== aim;
      },
    });
  })();

  /* ---------- 3. the wall ---------- */
  (function () {
    // A product is there as soon as its outline is: it comes up a little beside its place (in % of its own size) and settles. Only the harness rolls in along its rail.
    const MOVE = {
      drop: (e, r, i) => `translate3d(0,${(1 - over(r)) * -Math.min(i.h * 0.15, i.up)}px,0) rotate(${(1 - e) * -4}deg)`, right: (e) => `translate3d(${(1 - e) * 15}%,0,0)`, left: (e) => `translate3d(${(1 - e) * -15}%,0,0)`, slide: (e) => `translate3d(${(1 - e) * -13}%,0,0)`,
      roll: (e) => `translate3d(${(1 - e) * 15}%,0,0) rotate(${(1 - e) * 10}deg)`, press: (e, r, i) => `scale(${1 + (1 - e) * Math.min(0.2, (2 * i.up) / i.h)})`, swing: (e, r) => `translate3d(0,${(1 - e) * -5}%,0) rotate(${Math.cos(r * 9.4) * (1 - r) * 12}deg)`,
      ride: (e, r, i) => `translate3d(${(e - 1) * i.out}px,0,0) rotate(${Math.sin(r * 9.4) * (1 - r) * 13}deg)`,
    };
    const items = $$('.it').map((el) => ({ box: $('.it__box', el), add: $('.add', el), img: $('.rig', el) || $('.it__box img', el), kind: el.dataset.in, r: -1 })), rows = $$('.brands__row'), band = $('.brands'); let bt = 0, bhh = 0;
    items.forEach((i) => { if (i.kind === 'swing' || i.kind === 'ride') i.img.style.transformOrigin = '50% 0'; });
    scene($('.board'), {
      size() {
        const adds = items.map((i) => i.add.getBoundingClientRect());
        items.forEach((i, k) => { const b = i.box.getBoundingClientRect(); i.up = Math.max(20, Math.min(...adds.map((c, n) => (n !== k && c.bottom < b.top + 40 && c.right > b.left && c.left < b.right ? b.top - c.bottom - 4 : 1e4))));      // room up to the button above
          i.top = topOf(i.box); i.h = i.box.offsetHeight; i.r = -1; i.out = i.box.getBoundingClientRect().right + 60; }); bt = topOf(band); bhh = band.offsetHeight; rows.forEach((r) => { r.over = r.scrollWidth - vw; }); },
      update() {
        for (const i of items) {
          const seen = ahead + vh - i.top, r = i.kind === 'ride' ? seg(seen, vh * -0.3, vh * 0.34) : seg(seen, vh * 0.04, vh * 0.52); if (r === i.r) continue; i.r = r;
          i.img.style.transform = r === 1 ? 'none' : MOVE[i.kind](out(r), r, i);
        }
        const b = seg(cur + vh - bt, vh * 0.3, vh * 0.95); rows.forEach((r, i) => { const q = i ? 1 - b : b; r.style.transform = `translate3d(${mix(vw * 0.12, -(r.over + vw * 0.12), q)}px,0,0)`; });
      },
    });
  })();

  /* ---------- the hose: on wide screens it is pulled across the wall, between the products ---------- */
  (function () {
    const wall = $('.wall--white'), svg = $('.hose'), lines = $$('path', svg), tip = $('.hose__tip'); let pts = [], total = 0, from = 0, to = 1;
    const box = (name, part) => { const b = $(`.it--${name} ${part}`).getBoundingClientRect(), w = wall.getBoundingClientRect(); return { l: b.left - w.left, r: b.right - w.left, t: b.top - w.top, b: b.bottom - w.top }; };
    scene(wall, {
      size(s) {
        pts = []; if (!wide) return;
        const ext = box('extinguishers', '.it__box'), extC = box('extinguishers', 'figcaption'), al = box('alarm', '.it__box'), alC = box('alarm', 'figcaption'), hy = box('hydrant', '.it__box'), hyC = box('hydrant', 'figcaption'), fo = box('foam', '.it__box'), po = box('powder', '.it__box'), ac = box('accessories', '.it__box');
        const w = clamp(vw * 0.0195, 22, 44), pad = ext.l, x1 = (ext.r + al.l) / 2, x2 = (pad + hy.l) / 2 - w, x3 = (fo.r + po.l) / 2, y0 = Math.max(w, al.t * 0.36), yb = (Math.max(extC.b, alC.b) + hy.t) / 2 + 4, yc = (hyC.b + Math.min(fo.t, po.t)) / 2 + 4, ye = ac.t - w * 3.4;
        const R = Math.min(96, (al.l - ext.r) * 0.72), a = (x, y, k) => `A${R} ${R} 0 0 ${k} ${x} ${y}`;
        const d = `M${vw + 90} ${y0}H${x1 + R}${a(x1, y0 + R, 0)}V${yb - R}${a(x1 - R, yb, 1)}H${x2 + R}${a(x2, yb + R, 0)}V${yc - R}${a(x2 + R, yc, 0)}H${x3 - R}${a(x3, yc + R, 1)}V${ye}`;
        [[w + 5, 'rgba(25,22,20,.15)'], [w, '#7d1510'], [w * 0.84, '#c4261c'], [w * 0.17, 'rgba(255,255,255,.24)']].forEach(([q, c], i) => { const l = lines[i]; l.setAttribute('d', d); l.setAttribute('stroke-width', q); l.setAttribute('stroke', c); }); lines[0].setAttribute('transform', 'translate(7 11)');
        const L = lines[1].getTotalLength(), n = 260; let v = 0, o = null;                                   // sideways runs count for less, so the nozzle stays in view
        for (let i = 0; i <= n; i++) { const q = lines[1].getPointAtLength((L * i) / n); if (o) v += Math.abs(q.y - o.y) + 0.42 * Math.abs(q.x - o.x); pts.push([v, (L * i) / n, q.x, q.y]); o = q; } total = v;
        lines.forEach((l) => { l.style.strokeDasharray = `${L} ${L}`; }); s.L = L; tip.style.width = `${(w * 200) / 119}px`; from = s.top - vh * 0.78; to = s.top + ye - vh * 0.46;
      },
      update(s) {
        if (!pts.length) return; const k = seg(cur, from, to), v = k * total, on = k > 0.002; svg.style.visibility = tip.style.visibility = on ? 'visible' : 'hidden'; if (!on) return;
        let lo = 0, hi = pts.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (pts[m][0] <= v) lo = m; else hi = m; }
        const p = pts[lo], q = pts[hi], f = clamp((v - p[0]) / (q[0] - p[0] || 1)), len = mix(p[1], q[1], f); lines.forEach((l) => { l.style.strokeDashoffset = s.L - len; });
        tip.style.transform = `translate3d(${mix(p[2], q[2], f)}px,${mix(p[3], q[3], f)}px,0) rotate(${Math.atan2(q[3] - p[3], q[2] - p[2]) - Math.PI / 2}rad) translate(-50%,-5px)`;
      },
    });
  })();

  /* ---------- 4. lights out ---------- */
  (function () {
    const el = $('.exit'), stage = $('.exit__stage'), world = $('.exit__world'), dark = $('.exit__dark'), tube = $('.tube'), spill = $('.spill'), ray = $('.ray'), doorway = $('.doorway'), day = $('.doorway__day'), [dl, dr] = $$('.door'), copy = $('.exit__copy'), signs = $('.signs'); let cx = 0, cy = 0, k = 4;
    scene(el, {
      size() { world.style.transform = 'none'; const a = doorway.offsetWidth, b = doorway.offsetHeight; cx = doorway.offsetLeft + a / 2; cy = doorway.offsetTop + b / 2; k = Math.max(vw / (a * 0.72), vh / (b * 0.88)); world.style.transformOrigin = `${cx}px ${cy}px`; },
      update(s) {
        const p = clamp((cur - s.top) / (s.h - vh)), d = p < 0.1 ? seg(p, 0.075, 0.1) * 0.6 : p < 0.135 ? mix(0.6, 0.28, seg(p, 0.11, 0.135)) : mix(0.28, 0.94, seg(p, 0.16, 0.2));
        dark.style.opacity = d; signs.style.opacity = 1 - seg(d, 0.5, 0.9); tube.style.opacity = 1 - d; doorway.style.setProperty('--dk', d * 0.86);
        const o = soft(seg(p, 0.5, 0.74)), w = seg(p, 0.6, 0.98), e = w * w * (3 - 2 * w), z = Math.exp(Math.log(k) * e) * (1 + 0.05 * seg(p, 0.28, 0.55) * (1 - e));
        spill.style.opacity = seg(p, 0.17, 0.26) * (1 - seg(p, 0.56, 0.74)); day.style.opacity = 1 - soft(seg(p, 0.64, 0.84)); stage.style.visibility = e < 1 ? 'visible' : 'hidden'; ray.style.opacity = o * 0.8; dl.style.transform = `rotateY(${o * 84}deg)`; dr.style.transform = `rotateY(${-o * 84}deg)`;
        world.style.transform = `translate3d(${(vw / 2 - cx) * e}px,${(vh / 2 - cy) * e}px,0) scale(${z})`;
        const a = out(seg(p, 0.2, 0.28)), b = seg(p, 0.54, 0.61); show(copy, a * (1 - b), (1 - a) * 34 - b * 30);
      },
    });
  })();

  /* ---------- 5. the assembly point ---------- */
  (function () {
    const el = $('.yard'), strip = $('.skyline'), inner = $('.skyline__in'), blds = $$('.bld'), crowd = $$('.crowd li'), wrap = $('.crowd'), cv = $('.sock'), ctx = cv.getContext('2d'), img = new Image(); let st = 0, ct = 0, sy = 0, up = 0, phase = 0, prev = 0; const mid = (crowd.length - 1) / 2;
    const get = () => { if (!img.src) img.src = file(desk.matches ? 'assets/products/windsock_v01.webp' : 'assets/products/windsock-s_v01.webp'); }; let there = false;
    watch(img, () => { there = true; cv.style.background = 'none'; tick(); }); below.then(get);
    // The picture is cut into thin strips. Each strip hangs on the one before it, turned a little more: so the cloth stays on its ring and bends from there.
    const MAST = 0.232, CUT = 0.5, AXIS = 0.21, FALL = 0.16;                                             // where the cloth starts, how much of the height it uses, and the middle line of the cloth
    function sock(fill, wind) {
      if (!there || !img.naturalWidth) return; const W = cv.width, H = cv.height, iw = img.naturalWidth, ih = img.naturalHeight, x0 = MAST * W, n = 62, w = (W - x0) / n, step = (FALL * H) / n; ctx.clearRect(0, 0, W, H);
      ctx.drawImage(img, 0, 0, MAST * iw, ih, 0, 0, x0, H); ctx.drawImage(img, MAST * iw, CUT * ih, iw - MAST * iw, ih - CUT * ih, x0, CUT * H, W - x0, H - CUT * H);
      const droop = (1 - fill) * 0.98, e = 1 + w * 0.7 * droop; let x = x0, y = AXIS * H;                    // e: wider strips close the gaps on the outside of the bend
      ctx.save();
      for (let i = 0; i < n; i++) {
        const q = i / n, a = droop * soft(seg(q, 0, 0.5)) + Math.sin(phase * 0.6 - q * 2) * 0.05 * q * (1 - fill), c = Math.cos(a), s = Math.sin(a), dy = (Math.sin(q * 5.2 - phase) * (5 + wind * 16) + Math.sin(q * 11 - phase * 1.7) * 3.2) * q * fill;
        ctx.setTransform(c, s, -s, c, x, y); ctx.drawImage(img, MAST * iw + ((iw - MAST * iw) * i) / n, 0, ((w + e) * iw) / W, CUT * ih, 0, dy - AXIS * H - step * i, w + e, CUT * H); x += c * w - s * step; y += s * w + c * step;
      }
      ctx.restore();
    }
    scene(el, {
      size(s) { st = topOf(strip); ct = topOf(wrap); sy = topOf(cv); up = Math.min(vh * 0.85, s.top + vh - st); },      // up: the buildings all stand when the section fills the screen, also after a click in the menu
      update(s, now) {
        const r = seg(cur + vh - st, up - vh * 0.55, up);
        blds.forEach((b, i) => { b.style.transform = `translateY(${(1 - out(seg(r, i * 0.07, 0.5 + i * 0.08))) * 310}px)`; });
        if (!wide) inner.style.transform = `translate3d(${mix(14, vw - 1080 - 14, soft(seg(cur + vh - st, vh * 0.42, vh * 1.05)))}px,0,0)`;
        crowd.forEach((li, i) => { const q = seg(ahead + vh - ct, vh * 0.01 + Math.abs(i - mid) * vh * 0.012, vh * 0.3 + Math.abs(i - mid) * vh * 0.022), e = out(q); li.style.opacity = seg(q, 0, 0.15); li.style.translate = `0 ${(1 - e) * (wide ? 170 : 90)}px`; });
        const near = ahead + vh > sy - 60 && Math.min(cur, y) < sy + cv.offsetHeight + 40; if (near) { get(); const dt = Math.min(50, now - prev); prev = now; phase += dt * (0.0042 + speed * 0.012); sock(out(seg(cur - s.top, vh * -0.3, vh * 0.16)), speed); } return near;
      },
    });
  })();

  /* ---------- 6 and 7. paperwork, contact, footer ---------- */
  (function () {
    const regs = $$('.reg').map((el) => ({ el })); scene($('.papers'), { size() { regs.forEach((r) => { r.top = topOf(r.el); }); }, update() { regs.forEach((r) => r.el.style.setProperty('--r', soft(seg(cur + vh - r.top, vh * 0.04, vh * 0.42)))); } });
    const tag = $('.tag'), turn = $('.tag__in'); scene($('.call'), { update(s) { const k = clamp((cur + vh - s.top) / vh), q = soft(seg(k, 0.55, 0.92)); turn.style.transform = `rotateY(${q * 180}deg)`; tag.style.transform = `rotate(${Math.sin(k * 14) * (1 - k) * 9}deg)`; } });
    const hand = $('.ft__hand'), flames = $$('.ft__flames path'), word = $('.ft__word'), ember = $('.ft__ember');
    scene($('.ft'), { update(s) { const f = clamp((cur + vh - s.top) / s.h), e = seg(f, 0.12, 0.5); ember.style.opacity = e < 1 ? seg(e, 0, 0.1) : 0; ember.style.transform = `translate(${Math.sin(e * 7) * 9}px,${mix(-70, 128, e * e)}px)`; hand.style.opacity = seg(f, 0.25, 0.4); hand.style.transform = `translateY(${(1 - out(seg(f, 0.25, 0.55))) * 60}px)`; flames.forEach((p, i) => { const k = over(seg(f, 0.48 + i * 0.05, 0.76 + i * 0.05)); p.style.transformOrigin = '80px 124px'; p.style.transform = `scale(${mix(0.55, 1, clamp(k, 0, 1.2))},${clamp(k, 0, 1.2)})`; p.style.opacity = seg(k, 0, 0.2); }); word.style.opacity = seg(f, 0.74, 0.95); } });
  })();

  measure(); requestAnimationFrame(() => root.classList.add('run')); addEventListener('load', measure); if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  $$('.wall img, .crowd img').forEach((im) => im.complete || im.addEventListener('load', later, { once: true }));
  GF.ok = true;
})();
