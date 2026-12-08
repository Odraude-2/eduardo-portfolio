import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowDownRight,
  Check,
  Command,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  GitBranch,
  Github,
  Linkedin,
  Mail,
  Palette,
  Printer,
  Radio,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  CASE_STUDIES,
  EXPERIENCE,
  MILESTONES,
  OPEN_SOURCE,
  SITE_CONFIG,
  TECHNICAL_INDEX,
  UI_COPY,
  type Lang,
  type PastelTone,
  type Perspective,
} from '../data/site';
import { DEFAULT_THEME_ID, THEME_PRESETS, type ThemeId } from '../data/themes';
import { AmbientTerrain3D, type SceneChapter, type TerrainPulse } from './AmbientTerrain3D';
import { HeroStage3D } from './HeroStage3D';
import { MetricsBand } from './MetricsBand';
import { MilestoneSpine } from './MilestoneSpine';
import { CaseDrawer } from './CaseDrawer';
import { CvPreviewModal } from './CvPreviewModal';
import { SplitKeyboardLab } from './SplitKeyboardLab';
import { CommandPalette } from './CommandPalette';
import { ThemeMixer } from './ThemeMixer';
import { TerminalEasterEgg } from './TerminalEasterEgg';
import { PrintableCV } from './PrintableCV';

gsap.registerPlugin(ScrollTrigger);

// Lazy-load Three.js + RoomEnvironment + Draco strictly on WebGL-capable clients
const LazyWebGLLogoLayer = lazy(() =>
  import('./WebGLLogoLayer').then((m) => ({ default: m.WebGLLogoLayer }))
);

function detectAdaptiveWebGL(): boolean {
  try {
    // On touch/mobile screens (coarse pointer), iOS/Android async momentum scrolling
    // causes fixed WebGL scissor overlays to lag behind DOM text during flick-scroll.
    // Using native in-flow 3D CSS plaques + Cycles studio renders gives zero-lag 120Hz sync & faster LTE loads!
    if (
      typeof window !== 'undefined' &&
      (window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768)
    ) {
      return false;
    }

    const c = document.createElement('canvas');
    const fast =
      c.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ||
      c.getContext('webgl', { failIfMajorPerformanceCaveat: true });
    if (fast) {
      const ext = fast.getExtension('WEBGL_lose_context');
      if (ext) ext.loseContext();
      return true;
    }
    const fallback =
      c.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      c.getContext('webgl', { failIfMajorPerformanceCaveat: false });
    if (!fallback) return false;
    const dbg = fallback.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = dbg
      ? String(fallback.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '').toLowerCase()
      : '';
    const ext = fallback.getExtension('WEBGL_lose_context');
    if (ext) ext.loseContext();
    if (
      !rendererStr ||
      rendererStr.includes('llvmpipe') ||
      rendererStr.includes('swiftshader') ||
      rendererStr.includes('software') ||
      rendererStr.includes('mesa offscreen')
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

type NavSectionId = 'milestones' | 'experience' | 'opensource' | 'lab' | 'contact';

const CHAPTER_LABELS: Record<SceneChapter, { num: string; en: string; es: string }> = {
  hero: { num: '00', en: 'Overview', es: 'Inicio' },
  sysadmin: { num: '01', en: 'SysAdmin & HA', es: 'SysAdmin y HA' },
  network: { num: '02', en: 'Core Net & Security', es: 'Redes y Seguridad' },
  ai: { num: '03', en: '6× DGX AI Cluster', es: 'Clúster IA 6× DGX' },
  iot: { num: '04', en: 'HL7 · BMS · Metrics', es: 'HL7 · BMS · Métricas' },
  fullstack: { num: '05', en: 'Full-Stack & QA', es: 'Full-Stack y QA' },
  lab: { num: '06', en: 'Hardware & Lab', es: 'Hardware y Lab' },
};

export const PortfolioApp: React.FC = () => {
  const [lang, setLang] = useState<Lang>('en');
  const [themeId, setThemeId] = useState<ThemeId>(DEFAULT_THEME_ID);
  const [perspective, setPerspective] = useState<Perspective>('overview');
  const [hideNonMatching, setHideNonMatching] = useState(false);
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);
  const [activeTone, setActiveTone] = useState<PastelTone | null>(null);
  const [activeChapter, setActiveChapter] = useState<SceneChapter>('hero');
  const [activeNav, setActiveNav] = useState<NavSectionId | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [termOpen, setTermOpen] = useState(false);
  const [mixerOpen, setMixerOpen] = useState(false);
  const [terrainDensity, setTerrainDensity] = useState(0.65);
  const [motionAmp, setMotionAmp] = useState(1.0);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [canUseWebGL, setCanUseWebGL] = useState(false);

  const mainRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const scrollProgressRef = useRef<number>(0);
  const pulseRef = useRef<TerrainPulse | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const triggerTerrainPulse = useCallback((tone: PastelTone) => {
    pulseRef.current = { time: performance.now(), tone };
  }, []);

  // Client boot: auto-detect language, restore theme, probe adaptive WebGL
  useEffect(() => {
    setCanUseWebGL(detectAdaptiveWebGL());
    try {
      const savedLang = localStorage.getItem('eduardo-lang') as Lang | null;
      if (savedLang === 'en' || savedLang === 'es') {
        setLang(savedLang);
      } else {
        const browserLang = (navigator.language || navigator.languages?.[0] || 'en').toLowerCase();
        if (browserLang.startsWith('es')) {
          setLang('es');
        }
      }

      const savedTheme = localStorage.getItem('eduardo-theme') as ThemeId | null;
      if (savedTheme && THEME_PRESETS.some((t) => t.id === savedTheme)) {
        setThemeId(savedTheme);
        document.documentElement.dataset.theme = savedTheme;
      } else {
        document.documentElement.dataset.theme = DEFAULT_THEME_ID;
      }
    } catch {
      document.documentElement.dataset.theme = DEFAULT_THEME_ID;
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Lenis silky smooth scroll synced to GSAP ScrollTrigger (auto-disabled under prefers-reduced-motion)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const handleSelectTheme = useCallback((next: ThemeId) => {
    setThemeId(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('eduardo-theme', next);
    } catch {
      // ignore
    }
  }, []);

  const handleCycleTheme = useCallback(() => {
    setThemeId((prev) => {
      const idx = THEME_PRESETS.findIndex((t) => t.id === prev);
      const next = THEME_PRESETS[(idx + 1) % THEME_PRESETS.length].id;
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem('eduardo-theme', next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => {
      const next: Lang = prev === 'en' ? 'es' : 'en';
      try {
        localStorage.setItem('eduardo-lang', next);
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMsg(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2600);
  }, []);

  const handleCopyEmail = useCallback(() => {
    const text = SITE_CONFIG.email;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast(UI_COPY.hero.copiedToast[lang]);
  }, [lang, showToast]);

  const handleOpenCvPreview = useCallback(() => {
    setCvModalOpen(true);
  }, []);

  // Global Ctrl+K (Command Palette) & Backtick (`) SysAdmin Terminal Easter Egg
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((o) => !o);
        return;
      }
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }
      if (e.key === '`' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        setTermOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Global scroll progress bar + Scroll-Spy + staggered experience & section reveals
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
          }
          if (self.progress < 0.07) {
            setActiveChapter('hero');
            setActiveNav(null);
          }
        },
      });

      // Scroll-spy per section
      const navSections: NavSectionId[] = ['milestones', 'experience', 'opensource', 'lab', 'contact'];
      navSections.forEach((secId) => {
        const el = document.getElementById(secId);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 52%',
          end: 'bottom 45%',
          onEnter: () => {
            setActiveNav(secId);
            if (secId === 'lab') setActiveChapter('lab');
          },
          onEnterBack: () => {
            setActiveNav(secId);
            if (secId === 'lab') setActiveChapter('lab');
          },
        });
      });

      if (reduced) return;

      gsap.utils.toArray<HTMLElement>('.reveal-block').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.62,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });

      // Per-row stagger for editorial experience ledger
      const expItems = gsap.utils.toArray<HTMLElement>('.exp-ledger-item');
      if (expItems.length) {
        gsap.fromTo(
          expItems,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.56,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '#experience',
              start: 'top 78%',
              once: true,
            },
          }
        );
      }
    }, mainRef);

    return () => ctx.revert();
  }, []);

  const activeCase = useMemo(
    () => CASE_STUDIES.find((c) => c.id === activeCaseId) ?? null,
    [activeCaseId]
  );

  const matchingCount = useMemo(
    () =>
      perspective === 'overview'
        ? MILESTONES.length
        : MILESTONES.filter((m) => m.perspective.includes(perspective)).length,
    [perspective]
  );

  const webglSuspended = cmdOpen || Boolean(activeCase) || cvModalOpen || termOpen;

  const mobileFilterLabels: Record<Perspective, { en: string; es: string }> = {
    overview: { en: 'All', es: 'Todo' },
    infra: { en: 'Infra', es: 'Infra' },
    'ai-dev': { en: 'AI & Dev', es: 'IA & Dev' },
  };

  return (
    <>
      {/* Subtle tactile drafting sheen (pure CSS, zero feTurbulence) */}
      <div
        aria-hidden="true"
        className="three-stage-layer paper-grain-overlay fixed inset-0 z-0 pointer-events-none opacity-45"
      />

      {/* Directionally Lit 3D Perspective Architectural Terrain (soft 4-edge fade!) */}
      <AmbientTerrain3D
        themeId={themeId}
        density={terrainDensity}
        motionAmp={motionAmp}
        activeChapter={activeChapter}
        activeTone={activeTone}
        scrollProgressRef={scrollProgressRef}
        pulseRef={pulseRef}
      />

      {/* Lazy-Loaded Three.js RoomEnvironment IBL + Draco Scissor Layer */}
      {canUseWebGL && (
        <Suspense fallback={null}>
          <LazyWebGLLogoLayer themeId={themeId} suspended={webglSuspended} />
        </Suspense>
      )}

      <div ref={mainRef} className="screen-only-site relative z-10 min-h-screen">
        {/* Sticky Top Navigation with Scroll-Spy + 2px Hairline Reading Progress Bar */}
        <header
          className="sticky top-0 z-30 border-b"
          style={{
            backgroundColor: 'var(--surface-glass)',
            borderColor: 'var(--border-hairline)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <a
                href="#top"
                className="flex items-center gap-2.5 font-display font-bold text-lg tracking-[-0.02em] shrink-0"
                style={{ color: 'var(--ink-primary)' }}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: 'var(--pastel-mint-ink)' }}
                />
                <span>{SITE_CONFIG.brand}</span>
              </a>

              {/* Live Exhibition Chapter Readout (animates smoothly on chapter cross!) */}
              <div
                className="hidden xl:flex items-center gap-1.5 pl-3 border-l h-5 overflow-hidden font-mono-tech text-[11px]"
                style={{ borderColor: 'var(--border-hairline)', color: 'var(--ink-subtle)' }}
              >
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeChapter}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <span style={{ color: 'var(--accent-focus)' }}>{CHAPTER_LABELS[activeChapter].num}</span>
                    <span>·</span>
                    <span style={{ color: 'var(--ink-secondary)' }}>{CHAPTER_LABELS[activeChapter][lang]}</span>
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <nav aria-label="Primary" className="hidden md:flex items-center gap-6 text-sm font-medium">
              {(
                [
                  { id: 'milestones', href: '#milestones', label: UI_COPY.nav.milestones[lang] },
                  { id: 'experience', href: '#experience', label: UI_COPY.nav.experience[lang] },
                  { id: 'opensource', href: '#opensource', label: UI_COPY.nav.opensource[lang] },
                  { id: 'lab', href: '#lab', label: UI_COPY.nav.lab[lang] },
                  { id: 'contact', href: '#contact', label: UI_COPY.nav.contact[lang] },
                ] as { id: NavSectionId; href: string; label: string }[]
              ).map((link) => {
                const isActive = activeNav === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    data-active={isActive ? 'true' : 'false'}
                    className="nav-link-slide py-1"
                    style={{
                      color: isActive ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                      transition: 'color 180ms var(--ease-snap)',
                    }}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setTermOpen(true)}
                aria-label={lang === 'en' ? 'Open SysAdmin Terminal' : 'Abrir Terminal SysAdmin'}
                title={lang === 'en' ? 'SysAdmin Terminal (`)' : 'Terminal SysAdmin (`)'}
                className="btn-tactile hidden lg:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border font-mono-tech text-xs cursor-pointer"
                style={{
                  backgroundColor: 'var(--surface-elevated)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>~</span>
              </button>

              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                aria-label="Open command palette"
                className="btn-tactile hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-mono-tech text-xs cursor-pointer"
                style={{
                  backgroundColor: 'var(--surface-elevated)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <Command className="w-3.5 h-3.5" />
                <span>Ctrl+K</span>
              </button>

              {/* Mobile-integrated Theme Mixer trigger (eliminates bottom floating overlap!) */}
              <button
                type="button"
                onClick={() => setMixerOpen((o) => !o)}
                aria-expanded={mixerOpen}
                aria-label={UI_COPY.mixer.buttonLabel[lang]}
                className="sm:hidden btn-tactile p-2 rounded-lg border cursor-pointer"
                style={{
                  backgroundColor: mixerOpen ? 'var(--accent-primary)' : 'var(--surface-elevated)',
                  borderColor: 'var(--border-hairline)',
                  color: mixerOpen ? 'var(--accent-primary-ink)' : 'var(--ink-primary)',
                }}
              >
                <Palette className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleToggleLang}
                aria-label="Toggle language"
                className="btn-tactile px-2.5 py-1.5 rounded-lg border font-mono-tech text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: 'var(--surface-elevated)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--ink-primary)',
                }}
              >
                {lang === 'en' ? 'EN / ES' : 'ES / EN'}
              </button>

              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="btn-tactile p-2 rounded-lg border"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--ink-primary)',
                }}
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="btn-tactile p-2 rounded-lg border"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--ink-primary)',
                }}
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* 2px Hairline Reading Progress Bar */}
          <div
            ref={progressBarRef}
            aria-hidden="true"
            className="h-[2px] w-full origin-left"
            style={{
              backgroundColor: 'var(--accent-focus)',
              transform: 'scaleX(0)',
            }}
          />
        </header>

        {/* =================================================================
            SECTION 1: HERO (Staggered Motion Entry + Frameless 3D Stage!)
            ================================================================= */}
        <section
          id="top"
          className="relative min-h-[calc(100dvh-5rem)] flex flex-col justify-center py-10 sm:py-14"
        >
          <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            <div className="lg:col-span-6 space-y-5">
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-extrabold tracking-[-0.04em] leading-[0.90] text-balance"
                style={{
                  fontSize: 'clamp(3.9rem, 9vw, 6.75rem)',
                  color: 'var(--ink-primary)',
                }}
              >
                {UI_COPY.hero.headline[lang]}
              </motion.h1>

              {/* Status & Location pill cleanly positioned BELOW H1 */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full border font-mono-tech text-[11px]"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--surface-elevated) 84%, transparent)',
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--pastel-mint-ink)' }} />
                <span>
                  {lang === 'en'
                    ? 'Santa Cruz, BO · IT Infrastructure Lead · Open to Remote'
                    : 'Santa Cruz, BO · Líder de Infraestructura TI · Remoto'}
                </span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.52, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="font-display font-semibold text-xl sm:text-2xl leading-snug max-w-[36ch]"
                style={{ color: 'var(--ink-primary)' }}
              >
                {UI_COPY.hero.roleLine[lang]}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.52, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="text-base sm:text-lg leading-relaxed max-w-[54ch]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {UI_COPY.hero.subtitle[lang]}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.52, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-2.5 pt-2"
              >
                <a
                  href="#milestones"
                  className="btn-tactile inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full text-sm font-semibold min-h-[44px]"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--accent-primary-ink)',
                  }}
                >
                  <span>{UI_COPY.hero.primaryCta[lang]}</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={handleOpenCvPreview}
                  className="btn-tactile inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full text-sm font-semibold border min-h-[44px] cursor-pointer"
                  style={{
                    backgroundColor: 'var(--surface-elevated)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  <Download className="w-4 h-4" />
                  <span>{UI_COPY.hero.secondaryCta[lang]}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-tactile inline-flex items-center gap-2 px-4 py-3 rounded-full text-xs font-mono-tech border min-h-[44px] cursor-pointer"
                  style={{
                    backgroundColor: 'var(--pastel-sky)',
                    borderColor: 'var(--border-hairline)',
                    color: 'var(--pastel-sky-ink)',
                  }}
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{SITE_CONFIG.email}</span>
                </button>
              </motion.div>
            </div>

            {/* Frameless 3D Blender Hardware Hero Stage */}
            <div className="lg:col-span-6 flex items-center justify-center lg:justify-end">
              <HeroStage3D lang={lang} onInteract={triggerTerrainPulse} />
            </div>
          </div>

          {/* Animated Engineering Scale Metrics Strip */}
          <MetricsBand lang={lang} />
        </section>

        {/* =================================================================
            SECTION 2: MILESTONE SPINE (Frameless Typography + Fixed Mobile Filter!)
            ================================================================= */}
        <section
          id="milestones"
          className="relative py-16 lg:py-24 border-t"
          style={{
            backgroundColor: 'transparent',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
            {/* Frameless Editorial Section Header (breaks rounded-2xl monotony!) */}
            <div className="reveal-block flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="space-y-3 max-w-2xl">
                <h2
                  className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.025em] leading-[1.05] text-balance"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {UI_COPY.milestones.heading[lang]}
                </h2>
                <p
                  className="text-base sm:text-lg leading-relaxed max-w-[65ch]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {UI_COPY.milestones.intro[lang]}
                </p>
              </div>

              <div className="w-full sm:w-auto shrink-0 space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="font-mono-tech text-[11px] uppercase tracking-wider"
                    style={{ color: 'var(--ink-subtle)' }}
                  >
                    {UI_COPY.milestones.perspectiveLabel[lang]}
                  </span>
                  {perspective !== 'overview' && (
                    <span className="font-mono-tech text-[11px]" style={{ color: 'var(--accent-focus)' }}>
                      {lang === 'en'
                        ? `${matchingCount} of ${MILESTONES.length} highlighted`
                        : `${matchingCount} de ${MILESTONES.length} destacados`}
                    </span>
                  )}
                </div>

                {/* Responsive Filter Bar: clean 3-column grid on mobile (no deformed oval!), pill on sm+ */}
                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="tablist"
                    aria-label={UI_COPY.milestones.perspectiveLabel[lang]}
                    className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto gap-1 p-1 rounded-2xl sm:rounded-full border"
                    style={{
                      backgroundColor: 'var(--surface-elevated)',
                      borderColor: 'var(--border-hairline)',
                    }}
                  >
                    {(['overview', 'infra', 'ai-dev'] as Perspective[]).map((p) => {
                      const active = perspective === p;
                      return (
                        <button
                          key={p}
                          role="tab"
                          aria-selected={active}
                          type="button"
                          onClick={() => setPerspective(p)}
                          className="relative px-2.5 sm:px-3.5 py-1.5 rounded-xl sm:rounded-full text-xs font-semibold cursor-pointer min-h-[36px] z-10 text-center"
                          style={{
                            color: active ? 'var(--accent-primary-ink)' : 'var(--ink-secondary)',
                            transition: 'color 180ms var(--ease-snap)',
                          }}
                        >
                          {active && (
                            <motion.span
                              layoutId="filter-focus-pill"
                              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                              className="absolute inset-0 rounded-xl sm:rounded-full -z-10"
                              style={{ backgroundColor: 'var(--accent-primary)' }}
                            />
                          )}
                          <span className="sm:hidden">{mobileFilterLabels[p][lang]}</span>
                          <span className="hidden sm:inline">{UI_COPY.milestones.perspectives[p][lang]}</span>
                        </button>
                      );
                    })}
                  </div>

                  {perspective !== 'overview' && (
                    <button
                      type="button"
                      onClick={() => setHideNonMatching((h) => !h)}
                      className="btn-tactile inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-mono-tech text-[11px] cursor-pointer min-h-[36px]"
                      style={{
                        backgroundColor: hideNonMatching ? 'var(--pastel-sky)' : 'var(--surface-elevated)',
                        borderColor: 'var(--border-hairline)',
                        color: hideNonMatching ? 'var(--pastel-sky-ink)' : 'var(--ink-secondary)',
                      }}
                    >
                      {hideNonMatching ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                      <span>
                        {hideNonMatching
                          ? lang === 'en'
                            ? 'Show all'
                            : 'Mostrar todos'
                          : lang === 'en'
                            ? 'Collapse dimmed'
                            : 'Ocultar otros'}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            <MilestoneSpine
              lang={lang}
              perspective={perspective}
              hideNonMatching={hideNonMatching}
              motionAmp={motionAmp}
              onOpenCase={(id) => setActiveCaseId(id)}
              onOpenMixer={() => setMixerOpen(true)}
              onActiveToneChange={setActiveTone}
              onActiveChapterChange={setActiveChapter}
              onTriggerPulse={triggerTerrainPulse}
            />
          </div>
        </section>

        {/* =================================================================
            SECTION 3: EXPERIENCE EDITORIAL LEDGER, CREDENTIALS & OPEN SOURCE
            ================================================================= */}
        <section
          id="experience"
          className="relative py-20 lg:py-24 border-t"
          style={{
            backgroundColor: 'transparent',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 space-y-5">
                <h2
                  className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] leading-tight"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {UI_COPY.profile.experienceHeading[lang]}
                </h2>

                {/* Editorial Ledger List with crisp hairline dividers & interactive row elevation */}
                <div
                  className="divide-y border-y"
                  style={{
                    borderColor: 'var(--border-hairline)',
                    backgroundColor: 'color-mix(in srgb, var(--surface-elevated) 78%, transparent)',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  {EXPERIENCE.map((exp) => (
                    <article
                      key={exp.id}
                      className="exp-ledger-item card-interactive px-5 sm:px-6 py-5 sm:py-6 space-y-3 border-l-2 border-transparent hover:border-l-[var(--accent-focus)]"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display font-bold text-lg" style={{ color: 'var(--ink-primary)' }}>
                          {exp.role[lang]}
                        </h3>
                        <span
                          className="font-mono-tech text-xs px-2.5 py-0.5 rounded-md"
                          style={{
                            backgroundColor: 'var(--surface-secondary)',
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          {exp.period[lang]}
                        </span>
                      </div>
                      <div className="text-xs font-semibold" style={{ color: 'var(--accent-focus)' }}>
                        {exp.org} · {exp.location}
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                        {exp.summary[lang]}
                      </p>
                      <ul className="space-y-1.5 pt-1 text-sm" style={{ color: 'var(--ink-primary)' }}>
                        {exp.bullets[lang].map((b, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span
                              className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                              style={{ backgroundColor: 'var(--accent-focus)' }}
                            />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>

              <aside className="lg:col-span-4 space-y-5 lg:pt-14">
                <div
                  className="reveal-block pt-5 border-t space-y-5"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <h3
                    className="font-display font-bold text-lg tracking-[-0.015em]"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {UI_COPY.profile.certsLabel[lang]}
                  </h3>

                  <div
                    className="rounded-xl p-4"
                    style={{
                      backgroundColor: 'var(--pastel-butter)',
                      color: 'var(--pastel-butter-ink)',
                    }}
                  >
                    <div className="font-display font-bold text-sm">
                      {UI_COPY.profile.educationTitle[lang]}
                    </div>
                    <div className="font-mono-tech text-xs mt-1 opacity-85">
                      {UI_COPY.profile.educationOrg[lang]}
                    </div>
                  </div>

                  <ul className="space-y-2.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                    {UI_COPY.profile.certs[lang].map((cert, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                          style={{ backgroundColor: 'var(--accent-focus)' }}
                        />
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>

            {/* Frameless Editorial Technical Index (Languages, Frameworks & Full CV Stack) */}
            <div
              id="stack"
              className="reveal-block pt-12 border-t space-y-6"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <h2
                  className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em]"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {lang === 'en'
                    ? 'Languages, Frameworks & Technical Stack'
                    : 'Lenguajes, Frameworks y Stack Técnico'}
                </h2>
                <span className="font-mono-tech text-xs" style={{ color: 'var(--ink-subtle)' }}>
                  {lang === 'en'
                    ? 'Full inventory · Software, Systems & Infrastructure'
                    : 'Inventario completo · Software, Sistemas e Infraestructura'}
                </span>
              </div>

              <div
                className="divide-y border-y"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'color-mix(in srgb, var(--surface-elevated) 72%, transparent)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                {TECHNICAL_INDEX.map((row) => (
                  <div
                    key={row.code}
                    className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 px-4 sm:px-6 py-4 items-baseline"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <div className="md:col-span-4 flex items-baseline gap-2.5">
                      <span
                        className="font-mono-tech text-[11px] font-semibold"
                        style={{ color: 'var(--accent-focus)' }}
                      >
                        {row.code}
                      </span>
                      <h3
                        className="font-display font-bold text-sm sm:text-[15px]"
                        style={{ color: 'var(--ink-primary)' }}
                      >
                        {row.label[lang]}
                      </h3>
                    </div>
                    <p
                      className="md:col-span-8 font-mono-tech text-xs sm:text-[13px] leading-relaxed"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {row.items[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Open-Source Spotlight */}
            <div
              id="opensource"
              className="reveal-block pt-12 border-t space-y-6"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <GitBranch className="w-5 h-5" style={{ color: 'var(--pastel-mint-ink)' }} />
                  <h2
                    className="font-display font-bold text-2xl sm:text-3xl tracking-[-0.02em]"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {UI_COPY.opensource.heading[lang]}
                  </h2>
                </div>
                <p className="text-sm sm:text-base max-w-[60ch]" style={{ color: 'var(--ink-secondary)' }}>
                  {UI_COPY.opensource.intro[lang]}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {OPEN_SOURCE.map((item) => (
                  <div
                    key={item.id}
                    className="card-interactive rounded-2xl border p-6 flex flex-col justify-between gap-5"
                    style={{
                      backgroundColor: 'var(--surface-elevated)',
                      borderColor: 'var(--border-hairline)',
                      boxShadow: '0 10px 28px rgba(14, 17, 24, 0.05)',
                    }}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <h3
                          className="font-display font-bold text-xl tracking-[-0.015em]"
                          style={{ color: 'var(--ink-primary)' }}
                        >
                          {item.name}
                        </h3>
                        <span
                          className="font-mono-tech text-[11px] font-semibold px-2.5 py-1 rounded-full"
                          style={{
                            backgroundColor: `var(--pastel-${item.tone})`,
                            color: `var(--pastel-${item.tone}-ink)`,
                          }}
                        >
                          {item.role[lang]}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                        {item.description[lang]}
                      </p>
                    </div>

                    <div
                      className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.map((t) => (
                          <span
                            key={t}
                            className="font-mono-tech text-[11px] px-2 py-0.5 rounded-md border"
                            style={{
                              borderColor: 'var(--border-hairline)',
                              color: 'var(--ink-subtle)',
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-2">
                        {item.isInteractiveThemePicker && (
                          <button
                            type="button"
                            onClick={() => setMixerOpen(true)}
                            className="btn-tactile inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold cursor-pointer"
                            style={{
                              backgroundColor: 'var(--accent-primary)',
                              color: 'var(--accent-primary-ink)',
                            }}
                          >
                            <Palette className="w-3.5 h-3.5" />
                            <span>{UI_COPY.opensource.tryMixer[lang]}</span>
                          </button>
                        )}
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-tactile inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border"
                          style={{
                            borderColor: 'var(--border-strong)',
                            color: 'var(--ink-primary)',
                          }}
                        >
                          <span>{UI_COPY.opensource.viewRepo[lang]}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 4: PERSONAL LAB, QMK OLED BENCH & CONTACT CLOSING
            ================================================================= */}
        <section
          id="lab"
          className="relative py-20 pb-24 border-t"
          style={{
            backgroundColor: 'transparent',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
            <div className="reveal-block space-y-3 max-w-2xl">
              <h2
                className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-[-0.025em] leading-[1.05]"
                style={{ color: 'var(--ink-primary)' }}
              >
                {UI_COPY.lab.heading[lang]}
              </h2>
              <p className="text-base sm:text-lg leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {UI_COPY.lab.intro[lang]}
              </p>
            </div>

            <div className="reveal-block grid grid-cols-1 lg:grid-cols-12 gap-5">
              <div className="lg:col-span-7">
                <SplitKeyboardLab lang={lang} />
              </div>

              <div className="lg:col-span-5 flex flex-col gap-5">
                <div
                  className="pt-5 border-t flex-1 flex flex-col justify-between gap-5"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 font-display font-bold text-lg" style={{ color: 'var(--ink-primary)' }}>
                      <Radio className="w-5 h-5" style={{ color: 'var(--pastel-sky-ink)' }} />
                      <h3>{UI_COPY.lab.diyTitle[lang]}</h3>
                    </div>
                    <ul className="space-y-2 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {UI_COPY.lab.diyItems[lang].map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 p-2.5 rounded-xl"
                          style={{ backgroundColor: 'var(--surface-primary)' }}
                        >
                          <Sparkles className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--pastel-peach-ink)' }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t space-y-2" style={{ borderColor: 'var(--border-hairline)' }}>
                    <div className="flex items-center gap-2 font-display font-bold text-sm" style={{ color: 'var(--ink-primary)' }}>
                      <Server className="w-4 h-4" style={{ color: 'var(--pastel-mint-ink)' }} />
                      <span>{UI_COPY.lab.homelabTitle[lang]}</span>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {UI_COPY.lab.homelabDesc[lang]}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Closing & Contact Banner */}
            <div
              id="contact"
              className="reveal-block rounded-2xl border p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
              style={{
                backgroundColor: 'var(--surface-elevated)',
                borderColor: 'var(--border-strong)',
                boxShadow: '0 16px 40px rgba(14, 17, 24, 0.07)',
              }}
            >
              <div className="space-y-3 max-w-xl">
                <div
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor: 'var(--pastel-mint)',
                    color: 'var(--pastel-mint-ink)',
                  }}
                >
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--pastel-mint-ink)' }} />
                  <span>{UI_COPY.contact.availability[lang]}</span>
                </div>

                <h2
                  className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] leading-tight"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {UI_COPY.contact.heading[lang]}
                </h2>

                <p className="text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {UI_COPY.contact.note[lang]}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="btn-tactile inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold min-h-[46px]"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--accent-primary-ink)',
                  }}
                >
                  <Mail className="w-4 h-4" />
                  <span>{SITE_CONFIG.email}</span>
                </a>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleOpenCvPreview}
                    className="btn-tactile flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-semibold border cursor-pointer min-h-[44px]"
                    style={{
                      backgroundColor: 'var(--surface-primary)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <Printer className="w-4 h-4" />
                    <span>{UI_COPY.contact.printAction[lang]}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={UI_COPY.hero.copyEmail[lang]}
                    className="btn-tactile p-3 rounded-full border cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
                    style={{
                      backgroundColor: 'var(--surface-primary)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Single Minimal Editorial Footer */}
            <footer
              className="pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--ink-subtle)',
              }}
            >
              <div className="flex items-center gap-3">
                <span className="font-display font-bold text-sm" style={{ color: 'var(--ink-primary)' }}>
                  {SITE_CONFIG.brand}
                </span>
                <span>·</span>
                <span>{SITE_CONFIG.location}</span>
              </div>
              <div className="flex items-center gap-4 font-mono-tech">
                <a href={SITE_CONFIG.githubUrl} target="_blank" rel="noreferrer" className="hover:underline">
                  GitHub
                </a>
                <a href={SITE_CONFIG.linkedinUrl} target="_blank" rel="noreferrer" className="hover:underline">
                  LinkedIn
                </a>
                <button type="button" onClick={() => setTermOpen(true)} className="hover:underline cursor-pointer">
                  Terminal (`)
                </button>
                <button type="button" onClick={() => setCmdOpen(true)} className="hover:underline cursor-pointer">
                  Ctrl+K
                </button>
              </div>
            </footer>
          </div>
        </section>
      </div>

      {/* Floating Desktop Theme Mixer (mobile trigger integrated cleanly into navbar!) */}
      <ThemeMixer
        lang={lang}
        open={mixerOpen}
        onToggleOpen={() => setMixerOpen((o) => !o)}
        themeId={themeId}
        onSelectTheme={handleSelectTheme}
        wireframeLevel={terrainDensity}
        onWireframeChange={setTerrainDensity}
        morphIntensity={motionAmp}
        onMorphChange={setMotionAmp}
      />

      {/* Slide-over Case Study Drawer (spring physics + layoutId) */}
      <CaseDrawer
        study={activeCase}
        lang={lang}
        onClose={() => setActiveCaseId(null)}
      />

      {/* Live A4 CV Print Preview Modal (spring physics) */}
      <CvPreviewModal
        open={cvModalOpen}
        lang={lang}
        onToggleLang={handleToggleLang}
        onClose={() => setCvModalOpen(false)}
      />

      {/* Instant Ctrl+K Command Palette (spring physics) */}
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        lang={lang}
        onToggleLang={handleToggleLang}
        onCycleTheme={handleCycleTheme}
        onOpenCase={(id) => setActiveCaseId(id)}
        onCopyEmail={handleCopyEmail}
        onPrintCv={handleOpenCvPreview}
        onOpenTerminal={() => setTermOpen(true)}
      />

      {/* SysAdmin Interactive Terminal Easter Egg (`) */}
      <TerminalEasterEgg
        open={termOpen}
        lang={lang}
        onClose={() => setTermOpen(false)}
        onOpenCv={handleOpenCvPreview}
        onCopyEmail={handleCopyEmail}
      />

      {/* Spring-animated Tactile Copy Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            role="status"
            aria-live="polite"
            className="toast-banner fixed bottom-5 left-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs font-medium"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--accent-primary-ink)',
              borderColor: 'var(--border-strong)',
              boxShadow: '0 10px 26px rgba(14, 17, 24, 0.18)',
            }}
          >
            <Check className="w-3.5 h-3.5" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dedicated @media print CV (hidden from screen readers on screen!) */}
      <PrintableCV lang={lang} />
    </>
  );
};
