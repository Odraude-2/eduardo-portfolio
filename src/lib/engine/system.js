import ui from './ui.js';

/*
  Minimal runtime orchestrator:
  - nav: mobile menu toggle, mega-menu expanders, Escape / desktop breakpoint close
  - tone: sets <html data-tone="dark|light"> from --p-bg luminance
  - visuals: mounts [data-fx] WebGL grounds, [data-glow] border traces, and [data-ui] fragments
  - moments: mounts [data-moment] scroll/interaction moments
*/
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const kindOther = () => {
  const m = document.querySelector('meta[name="site-kind"]');
  return document.documentElement.dataset.type === 'place' || (!!m && m.content.trim().toLowerCase() === 'other');
};

function nav() {
  const navEl = document.querySelector('.nav');
  if (!navEl) return;
  const toggle = navEl.querySelector('.nav__toggle');
  const bars = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  const cross = '<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';

  const setOpen = open => {
    navEl.classList.toggle('is-open', open);
    document.body.classList.toggle('nav-locked', open);
    if (toggle) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.innerHTML = open ? cross : bars;
    }
  };

  toggle?.addEventListener('click', () => setOpen(!navEl.classList.contains('is-open')));

  navEl.querySelectorAll('.nav__item').forEach(item => {
    if (!item.querySelector('.nav__menu')) return;
    let btn = item.querySelector('.nav__expand');
    if (!btn) {
      btn = document.createElement('button');
      btn.className = 'nav__expand';
      btn.type = 'button';
      btn.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      item.querySelector('.nav__link')?.after(btn);
    }
    const label = item.querySelector('.nav__link')?.textContent.trim() || 'section';
    btn.setAttribute('aria-label', `Show ${label} links`);
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', () => {
      const open = !item.classList.contains('is-expanded');
      item.classList.toggle('is-expanded', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (navEl.classList.contains('is-open')) { setOpen(false); toggle?.focus(); return; }
    if (navEl.contains(document.activeElement)) document.activeElement.blur();
  });

  navEl.addEventListener('click', e => {
    if (navEl.classList.contains('is-open') && e.target.closest?.('a[href]')) setOpen(false);
  });

  window.matchMedia('(min-width: 1024px)').addEventListener('change', e => {
    if (e.matches) setOpen(false);
  });
}

let probe;
function rgb(value) {
  value = (value || '').trim();
  if (!value) return null;
  probe = probe || document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  probe.canvas.width = probe.canvas.height = 1;
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = '#000';
  probe.fillStyle = value;
  probe.fillRect(0, 0, 1, 1);
  const d = probe.getImageData(0, 0, 1, 1).data;
  return d[3] ? [d[0], d[1], d[2]] : null;
}

const hex = c => '#' + c.map(v => Math.round(v).toString(16).padStart(2, '0')).join('');

function groundTokens() {
  const cs = getComputedStyle(document.documentElement);
  const t = k => cs.getPropertyValue(`--ground-${k}`).trim();
  return { bg: t('bg'), surface: t('surface'), ink: t('ink'), muted: t('muted'), accent: t('accent') };
}

function lightGrounds() {
  const g = groundTokens();
  document.querySelectorAll('[data-fx]').forEach(el => {
    if (el.dataset.fxPalette) return;
    if (!el.matches('.panel, .panel__screen, .frame')) return;
    const hue = rgb(getComputedStyle(el).getPropertyValue('--hue'));
    el.dataset.fxPalette = JSON.stringify({ ...g, ...(hue ? { accent: hex(hue) } : {}) });
    el.style.backgroundColor = g.bg;
  });
}

function glowOnHover(fx, els) {
  for (const el of els) {
    let busy = false;
    const lap = async () => {
      if (busy || reduced()) return;
      busy = true;
      try {
        let params = {};
        try { params = JSON.parse(el.dataset.glowParams || '{}'); } catch {}
        const c = await fx.mount(el, el.dataset.glow, { palette: fx.readPalette(el), params, seed: 2 });
        const r = el.getBoundingClientRect();
        const per = 2 * (r.width + r.height);
        await new Promise(res => setTimeout(res, per / Math.max(40, Math.min(c.params?.speed || 400, per / 4)) * 1000));
        el.classList.add('is-fading');
        await new Promise(res => setTimeout(res, 650));
        c.destroy();
      } catch (e) { console.warn('system: glow', e); }
      el.classList.remove('is-fading');
      busy = false;
    };
    el.addEventListener('pointerenter', lap);
    el.addEventListener('focusin', lap);
    fx.load(el.dataset.glow).catch(() => {});
  }
}

async function visuals() {
  const grounds = [...document.querySelectorAll('[data-fx]')];
  const glows = [...document.querySelectorAll('[data-glow]')];
  const frags = [...document.querySelectorAll('[data-ui]')];
  if (!grounds.length && !frags.length && !glows.length) return;

  const phone = window.matchMedia('(max-width: 639px)').matches || kindOther();
  const moving = phone ? [] : grounds.filter(el => el.closest('.hero, .section--hero'));
  const live = el => moving.includes(el);

  const fx = grounds.length || glows.length ? (await import('./fx.js')).default : null;

  const loops = el => !phone && !!el.closest('[data-ui-loop], [data-ui-cycles]');
  frags.forEach(el => { if (!loops(el)) el.setAttribute('data-ui-still', ''); });

  if (fx) lightGrounds();
  await Promise.all([
    fx && Promise.all(moving.map(el => fx.mountAll(el))),
    fx && grounds.length && ui.grounds(document, fx, { skip: live }),
    ...frags.map(el => ui.start(el).catch(e => console.warn(e))),
  ]);

  if (fx && ui) {
    moving.forEach(el => {
      const c = fx.get(el);
      if (c) ui.pausable(el.closest('.panel__screen, .panel, .frame') || el, c);
    });
  }
  if (fx && glows.length) glowOnHover(fx, glows);
}

function tone() {
  const c = rgb(getComputedStyle(document.documentElement).getPropertyValue('--p-bg'));
  if (!c) return;
  const lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  const L = 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
  document.documentElement.dataset.tone = L < 0.18 ? 'dark' : 'light';
}

async function moments() {
  if (!document.querySelector('[data-moment]')) return;
  const m = await import('./moments.js');
  await m.ready;
}

export function initSystem() {
  try { tone(); } catch (e) { console.warn('system: tone', e); }
  nav();
  Promise.all([
    visuals().catch(e => console.warn('system: visuals', e)),
    moments().catch(e => console.warn('system: moments', e)),
  ]).finally(() => { document.documentElement.dataset.ready = '1'; });
}
