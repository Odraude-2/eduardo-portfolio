import { SITE_CONFIG } from '../data/site';
import type { WorkbenchSystem } from '../data/portfolioContent';
import { initSystem } from '../lib/engine/system.js';
import '../lib/engine/motion.js';
import dg from '../lib/engine/diagram.js';
import ui from '../lib/engine/ui.js';
interface FxPalette {
  bg: string;
  surface: string;
  ink: string;
  accent: string;
}

type ThemeId = 'light' | 'dark' | 'aero';
type QmkLayer = 'BASE' | 'SYM' | 'NAV';

const THEME_ORDER: readonly ThemeId[] = ['light', 'dark', 'aero'];

const FX_PALETTES: Record<ThemeId, { meta: string; hero: FxPalette; grid: FxPalette; ascii: FxPalette; ridge: FxPalette }> = {
  dark: {
    meta: '#0a0d14',
    hero: { bg: '#070a11', surface: '#101829', ink: '#e9edf3', accent: '#5ab9fc' },
    grid: { bg: '#0b111e', surface: '#131c2e', ink: '#5ab9fc', accent: '#86d9b1' },
    ascii: { bg: '#0b111e', surface: '#131c2e', ink: '#e9edf3', accent: '#5ab9fc' },
    ridge: { bg: '#070a11', surface: '#121a2a', ink: '#9db5d1', accent: '#5ab9fc' },
  },
  light: {
    meta: '#f4f7fb',
    hero: { bg: '#f2f6fc', surface: '#e1ebf8', ink: '#0d1320', accent: '#1463c9' },
    grid: { bg: '#e9eff8', surface: '#dce6f5', ink: '#1463c9', accent: '#0f766e' },
    ascii: { bg: '#e9eff8', surface: '#dce6f5', ink: '#1e293b', accent: '#1463c9' },
    ridge: { bg: '#eef3fa', surface: '#dde7f4', ink: '#64748b', accent: '#1463c9' },
  },
  aero: {
    meta: '#e4f8f4',
    hero: { bg: '#e3faf5', surface: '#b7f0e6', ink: '#052e27', accent: '#10b981' },
    grid: { bg: '#d7f7f0', surface: '#b5ecf0', ink: '#059669', accent: '#0284c7' },
    ascii: { bg: '#d7f7f0', surface: '#b5ecf0', ink: '#064e3b', accent: '#0284c7' },
    ridge: { bg: '#dff8f2', surface: '#c1efe8', ink: '#1f6f62', accent: '#059669' },
  },
};

function renderBullets(listEl: HTMLElement | null, lines: string[]): void {
  if (!listEl) return;
  listEl.replaceChildren(
    ...lines.map((line) => {
      const li = document.createElement('li');
      li.textContent = line;
      return li;
    }),
  );
}

function initWorkbench(): void {
  const dataEl = document.getElementById('wb-data');
  if (!dataEl) return;

  let systems: WorkbenchSystem[] = [];
  try {
    systems = JSON.parse(dataEl.textContent || '[]');
  } catch {
    return;
  }

  const rows = document.querySelectorAll<HTMLElement>('[data-wb-id]');
  const mobTabs = document.querySelectorAll<HTMLElement>('[data-wb-tab]');
  const elScope = document.getElementById('wb-scope');
  const elTitle = document.getElementById('wb-title');
  const elStatus = document.getElementById('wb-status');
  const elSummary = document.getElementById('wb-summary');
  const elArch = document.getElementById('wb-arch');
  const elOutcomes = document.getElementById('wb-outcomes');
  const elTools = document.getElementById('wb-tools');
  const elModel = document.getElementById('wb-model') as HTMLImageElement | null;

  function selectSystem(id: string | null): void {
    const sys = systems.find((s) => s.id === id);
    if (!sys) return;

    rows.forEach((r) => {
      const active = r.dataset.wbId === id;
      r.classList.toggle('is-selected', active);
      r.setAttribute('aria-selected', String(active));
    });
    mobTabs.forEach((t) => {
      const active = t.dataset.wbTab === id;
      t.classList.toggle('is-selected', active);
      t.setAttribute('aria-selected', String(active));
    });

    if (elScope) elScope.textContent = sys.scope;
    if (elTitle) elTitle.textContent = sys.title;
    if (elStatus) elStatus.textContent = sys.status;
    if (elSummary) elSummary.textContent = sys.summary;
    if (elModel) {
      elModel.src = sys.modelSrc;
      elModel.alt = sys.modelAlt;
    }

    renderBullets(elArch, sys.architecture);
    renderBullets(elOutcomes, sys.outcomes);

    if (elTools) {
      elTools.replaceChildren(
        ...sys.tools.map((tool) => {
          const chip = document.createElement('span');
          chip.className = 'wb-tool-chip';
          const tile = document.createElement('span');
          tile.className = 'ic-tile';
          const img = document.createElement('img');
          img.src = `/assets/icons/${tool.id}.svg`;
          img.alt = '';
          img.width = 18;
          img.height = 18;
          tile.appendChild(img);
          const lbl = document.createElement('span');
          lbl.textContent = tool.label;
          chip.append(tile, lbl);
          return chip;
        }),
      );
    }
  }

  rows.forEach((row) => {
    row.addEventListener('click', () => selectSystem(row.dataset.wbId ?? null));
    row.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        selectSystem(row.dataset.wbId ?? null);
      }
    });
  });

  mobTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      selectSystem(tab.dataset.wbTab ?? null);
      try {
        tab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      } catch {}
    });
  });

  // Fallback scrollability fade hint when CSS scroll-driven animations are unsupported
  const tabBar = document.querySelector<HTMLElement>('.wb-mob-tabs');
  if (tabBar && !CSS.supports('animation-timeline', 'scroll()') && tabBar.firstElementChild && tabBar.lastElementChild) {
    const first = tabBar.firstElementChild;
    const last = tabBar.lastElementChild;
    const io = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio } of entries) {
          tabBar.classList.toggle(target === first ? 'more-start' : 'more-end', intersectionRatio < 1);
        }
      },
      { root: tabBar, threshold: 1, rootMargin: '1px' },
    );
    io.observe(first);
    io.observe(last);
  }
}

function initQmkKeyboard(): void {
  const leftHost = document.getElementById('qmk-left');
  const rightHost = document.getElementById('qmk-right');
  if (!leftHost || !rightHost) return;

  const LEFT: Record<QmkLayer, string[][]> = {
    BASE: [['Q', 'W', 'E', 'R', 'T'], ['A', 'S', 'D', 'F', 'G'], ['Z', 'X', 'C', 'V', 'B']],
    SYM: [['!', '@', '#', '$', '%'], ['(', '{', '[', '=', '-'], ['`', '~', '\\', '|', '_']],
    NAV: [['ESC', 'TAB', 'UP', 'BK', 'DEL'], ['CTL', 'LT', 'DN', 'RT', 'ENT'], ['SFT', 'HOM', 'PGU', 'PGD', 'END']],
  };
  const RIGHT: Record<QmkLayer, string[][]> = {
    BASE: [['Y', 'U', 'I', 'O', 'P'], ['H', 'J', 'K', 'L', ';'], ['N', 'M', ',', '.', '/']],
    SYM: [['^', '&', '*', '+', '?'], [':', ']', '}', ')', '"'], ['<', '>', '/', '=', ';']],
    NAV: [['F1', 'F2', 'F3', 'F4', 'F5'], ['F6', 'F7', 'F8', 'F9', 'F10'], ['V-', 'V+', 'MUT', 'RGB', 'RST']],
  };

  let layer: QmkLayer = 'BASE';
  let soundOn = false;
  let audioCtx: AudioContext | null = null;
  let buf = 'eduardo@qmk';
  let times: number[] = [];

  const oledBuf = document.getElementById('qmk-oled-buf');
  const oledLyr = document.getElementById('qmk-oled-lyr');
  const oledKey = document.getElementById('qmk-oled-key');
  const oledWpm = document.getElementById('qmk-oled-wpm');
  const sfxBtn = document.getElementById('qmk-sfx-btn');
  const tabs = document.querySelectorAll<HTMLElement>('[data-qmk-layer]');

  function clickAudio(): void {
    if (!soundOn) return;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') void audioCtx.resume();
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220 + Math.random() * 40, now);
      osc.frequency.exponentialRampToValueAtTime(72, now + 0.04);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } catch {}
  }

  function record(k: string): void {
    clickAudio();
    if (oledKey) oledKey.textContent = k;
    const now = performance.now();
    times = times.filter((t) => now - t < 6000);
    times.push(now);
    if (times.length >= 2 && oledWpm) {
      const mins = Math.max(0.04, (now - times[0]) / 60000);
      oledWpm.textContent = String(Math.min(180, Math.round(times.length / 5 / mins)));
    }
    if (k === 'BK' || k === 'DEL') buf = buf.slice(0, -1) || '_';
    else if (k === 'ENT') buf = 'ok >_';
    else if (k.length === 1) {
      const clean = buf === 'eduardo@qmk' || buf === 'ok >_' || buf === '_' ? '' : buf;
      buf = (clean + k.toLowerCase()).slice(-18);
    }
    if (oledBuf) oledBuf.textContent = `> ${buf}_`;
  }

  function renderHalf(host: HTMLElement, matrix: string[][]): void {
    host.replaceChildren(
      ...matrix.map((row) => {
        const rEl = document.createElement('div');
        rEl.className = 'qmk-row';
        row.forEach((label) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'qmk-key';
          btn.textContent = label;
          btn.dataset.qmkKey = label;
          btn.setAttribute('aria-label', `Key ${label}`);
          btn.addEventListener('click', () => {
            record(label);
            btn.classList.add('is-down');
            setTimeout(() => btn.classList.remove('is-down'), 160);
          });
          rEl.appendChild(btn);
        });
        return rEl;
      }),
    );
  }

  function render(): void {
    renderHalf(leftHost!, LEFT[layer]);
    renderHalf(rightHost!, RIGHT[layer]);
    if (oledLyr) oledLyr.textContent = layer;
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const next = tab.dataset.qmkLayer as QmkLayer | undefined;
      layer = next && next in LEFT ? next : 'BASE';
      tabs.forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
      clickAudio();
      render();
    });
  });

  sfxBtn?.addEventListener('click', () => {
    soundOn = !soundOn;
    sfxBtn.setAttribute('aria-pressed', String(soundOn));
    sfxBtn.textContent = soundOn ? sfxBtn.dataset.on ?? '' : sfxBtn.dataset.off ?? '';
    if (soundOn) clickAudio();
  });

  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    const k = e.key === 'Backspace' ? 'BK' : e.key === 'Enter' ? 'ENT' : e.key.length === 1 ? e.key.toUpperCase() : '';
    if (!k) return;
    const el = document.querySelector<HTMLElement>(`[data-qmk-key="${CSS.escape(k)}"]`);
    if (el) {
      el.classList.add('is-down');
      record(k);
      setTimeout(() => el.classList.remove('is-down'), 180);
    }
  });

  render();
}

function initThemeSwitcher(): void {
  const btns = document.querySelectorAll<HTMLElement>('[data-theme-btn]');
  const cycleBtn = document.querySelector<HTMLElement>('[data-theme-cycle]');
  if (!btns.length) return;

  const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  const metaColorScheme = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');

  function writePaletteAttrs(theme: ThemeId): HTMLElement | null {
    const pal = FX_PALETTES[theme];
    const heroFx = document.querySelector<HTMLElement>('.hero-fx[data-fx]');
    const gridEl = document.querySelector<HTMLElement>('[data-fx="grid-pulse"]');
    const asciiEl = document.querySelector<HTMLElement>('[data-fx="ascii-shade"]');
    const ridgeEl = document.querySelector<HTMLElement>('#craft[data-fx="ridgeline"]');

    if (heroFx) heroFx.dataset.fxPalette = JSON.stringify(pal.hero);
    if (gridEl) gridEl.dataset.fxPalette = JSON.stringify(pal.grid);
    if (asciiEl) asciiEl.dataset.fxPalette = JSON.stringify(pal.ascii);
    if (ridgeEl) ridgeEl.dataset.fxPalette = JSON.stringify(pal.ridge);
    return heroFx;
  }

  async function syncShaders(theme: ThemeId): Promise<void> {
    const pal = FX_PALETTES[theme];
    const heroFx = writePaletteAttrs(theme);

    try {
      const { default: fx } = await import('../lib/engine/fx.js');
      if (heroFx) {
        const ctrl = fx.get(heroFx);
        ctrl?.setPalette?.(pal.hero);
      }
      await ui.grounds(document, fx, { skip: (el: Element) => el === heroFx });
    } catch {}
  }

  function applyTheme(raw: string | undefined, persist: boolean, repaintFx: boolean): void {
    const next: ThemeId = raw === 'dark' || raw === 'aero' || raw === 'light' ? raw : 'light';
    const scheme = next === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    document.documentElement.dataset.tone = scheme;
    document.querySelectorAll<HTMLElement>('.dg').forEach((d) => {
      d.dataset.ground = scheme;
    });
    metaTheme?.setAttribute('content', FX_PALETTES[next].meta);
    metaColorScheme?.setAttribute('content', scheme);
    btns.forEach((b) => b.setAttribute('aria-checked', String(b.dataset.themeBtn === next)));

    if (persist) {
      try {
        localStorage.setItem('eduardo-theme', next);
      } catch {}
    }
    if (repaintFx) {
      void syncShaders(next);
    } else {
      // Write data-fx-palette synchronously before initSystem() mounts WebGL effects
      writePaletteAttrs(next);
    }
  }

  applyTheme(document.documentElement.dataset.theme, false, false);

  btns.forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themeBtn, true, true));
  });

  cycleBtn?.addEventListener('click', () => {
    const cur = (document.documentElement.dataset.theme as ThemeId | undefined) ?? 'light';
    const next = THEME_ORDER[(THEME_ORDER.indexOf(cur) + 1) % THEME_ORDER.length];
    applyTheme(next, true, true);
  });

  window.addEventListener('storage', (e) => {
    if (e.key === 'eduardo-theme' && e.newValue) {
      applyTheme(e.newValue, false, true);
    }
  });
}

function initLangSwitcher(): void {
  document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]').forEach((link) => {
    link.addEventListener('click', () => {
      const target = link.dataset.langSwitch;
      if (target === 'en' || target === 'es') {
        try {
          localStorage.setItem('eduardo-lang', target);
        } catch {}
      }
    });
  });
}

function initCloudflareAnalytics(): void {
  if (location.hostname !== '304400.xyz' && location.hostname !== 'www.304400.xyz') return;
  const s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', JSON.stringify({ token: SITE_CONFIG.cfBeaconToken }));
  document.head.appendChild(s);
}

function boot(): void {
  initWorkbench();
  initQmkKeyboard();
  initThemeSwitcher();
  initLangSwitcher();
  initSystem();
  dg.auto(document);
  initCloudflareAnalytics();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
