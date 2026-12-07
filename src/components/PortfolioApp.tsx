import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDownRight,
  Check,
  Command,
  Copy,
  Download,
  ExternalLink,
  GitBranch,
  Github,
  Linkedin,
  Mail,
  Palette,
  Printer,
  Radio,
  Server,
  Sparkles,
} from 'lucide-react';
import {
  CASE_STUDIES,
  EXPERIENCE,
  OPEN_SOURCE,
  SITE_CONFIG,
  UI_COPY,
  type Lang,
  type PastelTone,
  type Perspective,
} from '../data/site';
import { DEFAULT_THEME_ID, THEME_PRESETS, type ThemeId } from '../data/themes';
import { AmbientTerrain3D, type SceneChapter, type TerrainPulse } from './AmbientTerrain3D';
import { MilestoneSpine } from './MilestoneSpine';
import { FeaturedTech3D, SupportingTechBadge } from './TechLogo';
import { CaseDrawer } from './CaseDrawer';
import { CvPreviewModal } from './CvPreviewModal';
import { SplitKeyboardLab } from './SplitKeyboardLab';
import { CommandPalette } from './CommandPalette';
import { ThemeMixer } from './ThemeMixer';
import { PrintableCV } from './PrintableCV';

gsap.registerPlugin(ScrollTrigger);

// Lazy-load Three.js + SVGLoader strictly on GPU-capable clients (cuts initial JS bundle by ~65%!)
const LazyWebGLLogoLayer = lazy(() =>
  import('./WebGLLogoLayer').then((m) => ({ default: m.WebGLLogoLayer }))
);

function detectHardwareWebGL(): boolean {
  try {
    const c = document.createElement('canvas');
    const gl =
      c.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) ||
      c.getContext('webgl', { failIfMajorPerformanceCaveat: true });
    if (!gl) return false;
    const ext = gl.getExtension('WEBGL_lose_context');
    if (ext) ext.loseContext();
    return true;
  } catch {
    return false;
  }
}

export const PortfolioApp: React.FC = () => {
  const [lang, setLang] = useState<Lang>('en');
  const [themeId, setThemeId] = useState<ThemeId>(DEFAULT_THEME_ID);
  const [perspective, setPerspective] = useState<Perspective>('overview');
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);
  const [activeTone, setActiveTone] = useState<PastelTone | null>(null);
  const [activeChapter, setActiveChapter] = useState<SceneChapter>('hero');
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [mixerOpen, setMixerOpen] = useState(false);
  const [terrainDensity, setTerrainDensity] = useState(0.65);
  const [motionAmp, setMotionAmp] = useState(1.0);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [canUseWebGL, setCanUseWebGL] = useState(false);

  const mainRef = useRef<HTMLDivElement | null>(null);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const scrollProgressRef = useRef<number>(0);
  const pulseRef = useRef<TerrainPulse | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const triggerTerrainPulse = useCallback((tone: PastelTone) => {
    pulseRef.current = { time: performance.now(), tone };
  }, []);

  // Client boot: auto-detect language, restore theme, probe GPU WebGL for lazy Three.js mount
  useEffect(() => {
    setCanUseWebGL(detectHardwareWebGL());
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

  // Global Ctrl+K / Cmd+K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Global scroll progress + Hero 3D emblem angles + reveals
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
          if (self.progress < 0.08) {
            setActiveChapter('hero');
          }
        },
      });

      const labEl = document.getElementById('lab');
      if (labEl) {
        ScrollTrigger.create({
          trigger: labEl,
          start: 'top 65%',
          onEnter: () => setActiveChapter('lab'),
          onEnterBack: () => setActiveChapter('lab'),
        });
      }

      if (reduced) return;

      if (heroSectionRef.current) {
        const heroEmblems = heroSectionRef.current.querySelectorAll<HTMLElement>('.scroll-rot-3d');
        heroEmblems.forEach((el, i) => {
          const dir = i % 2 === 0 ? 1 : -1;
          const ry0 = -dir * 16;
          const ry1 = dir * 44;
          const rx0 = 10;
          const rx1 = -14;
          el.dataset.scrollRy = String(ry0);
          el.dataset.scrollRx = String(rx0);

          ScrollTrigger.create({
            trigger: heroSectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            onUpdate: (self) => {
              const p = self.progress;
              el.dataset.scrollRy = (ry0 + (ry1 - ry0) * p).toFixed(2);
              el.dataset.scrollRx = (rx0 + (rx1 - rx0) * p).toFixed(2);
            },
          });
        });
      }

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
    }, mainRef);

    return () => ctx.revert();
  }, []);

  const activeCase = useMemo(
    () => CASE_STUDIES.find((c) => c.id === activeCaseId) ?? null,
    [activeCaseId]
  );

  const webglSuspended = cmdOpen || Boolean(activeCase) || cvModalOpen;

  return (
    <>
      {/* Pure, Directionally Lit 3D Perspective Architectural Terrain */}
      <AmbientTerrain3D
        themeId={themeId}
        density={terrainDensity}
        motionAmp={motionAmp}
        activeChapter={activeChapter}
        activeTone={activeTone}
        scrollProgressRef={scrollProgressRef}
        pulseRef={pulseRef}
      />

      {/* Lazy-Loaded Three.js ExtrudeGeometry Scissor Layer (only downloads on GPU WebGL browsers!) */}
      {canUseWebGL && (
        <Suspense fallback={null}>
          <LazyWebGLLogoLayer themeId={themeId} suspended={webglSuspended} />
        </Suspense>
      )}

      <div ref={mainRef} className="screen-only-site relative z-10 min-h-screen">
        {/* Minimal Sticky Top Navigation */}
        <header
          className="sticky top-0 z-30 border-b"
          style={{
            backgroundColor: 'var(--surface-glass)',
            borderColor: 'var(--border-hairline)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
            <a
              href="#top"
              className="flex items-center gap-2.5 font-display font-bold text-lg tracking-[-0.02em]"
              style={{ color: 'var(--ink-primary)' }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: 'var(--pastel-mint-ink)' }}
              />
              <span>{SITE_CONFIG.brand}</span>
            </a>

            <nav aria-label="Primary" className="hidden md:flex items-center gap-6 text-sm font-medium">
              {[
                { href: '#milestones', label: UI_COPY.nav.milestones[lang] },
                { href: '#experience', label: UI_COPY.nav.experience[lang] },
                { href: '#opensource', label: UI_COPY.nav.opensource[lang] },
                { href: '#lab', label: UI_COPY.nav.lab[lang] },
                { href: '#contact', label: UI_COPY.nav.contact[lang] },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:underline"
                  style={{
                    color: 'var(--ink-secondary)',
                    transition: 'color 180ms var(--ease-snap)',
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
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
        </header>

        {/* =================================================================
            SECTION 1: HERO (Clean mobile pb-24 clearance so Theme Mixer never overlaps)
            ================================================================= */}
        <section
          id="top"
          ref={heroSectionRef}
          className="relative min-h-[calc(100dvh-4rem)] flex items-center py-12 pb-24 sm:py-16"
        >
          <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h1
                className="font-display font-extrabold tracking-[-0.03em] leading-[0.94] text-balance"
                style={{
                  fontSize: 'clamp(3.25rem, 8.2vw, 5.75rem)',
                  color: 'var(--ink-primary)',
                }}
              >
                {UI_COPY.hero.headline[lang]}
              </h1>

              <p
                className="font-display font-semibold text-xl sm:text-2xl leading-snug max-w-[36ch]"
                style={{ color: 'var(--ink-primary)' }}
              >
                {UI_COPY.hero.roleLine[lang]}
              </p>

              <p
                className="text-base sm:text-lg leading-relaxed max-w-[56ch]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {UI_COPY.hero.subtitle[lang]}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#milestones"
                  className="btn-tactile inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold min-h-[44px]"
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
                  className="btn-tactile inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border min-h-[44px] cursor-pointer"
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
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center">
              <div
                className="rounded-2xl border p-6 sm:p-7 w-full max-w-[400px] space-y-6"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--surface-elevated) 88%, transparent)',
                  borderColor: 'var(--border-hairline)',
                  backdropFilter: 'blur(8px)',
                  boxShadow: '0 16px 40px rgba(14, 17, 24, 0.08)',
                }}
              >
                <div className="flex items-center justify-center gap-8 pt-1">
                  <FeaturedTech3D
                    brand="proxmox"
                    tone="sky"
                    size="md"
                    rotateDir={1}
                    onInteract={triggerTerrainPulse}
                  />
                  <FeaturedTech3D
                    brand="nvidia"
                    tone="mint"
                    size="md"
                    rotateDir={-1}
                    onInteract={triggerTerrainPulse}
                  />
                </div>

                <div
                  className="pt-4 border-t flex flex-wrap items-center justify-center gap-2"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <SupportingTechBadge brand="vmware" tone="butter" />
                  <SupportingTechBadge brand="linux" tone="mint" />
                  <SupportingTechBadge brand="opnsense" tone="peach" />
                  <SupportingTechBadge brand="vue" tone="sky" />
                </div>

                <div
                  className="text-center font-mono-tech text-[11px]"
                  style={{ color: 'var(--ink-subtle)' }}
                >
                  {UI_COPY.hero.orbitHint[lang]}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 2: MILESTONE SPINE
            ================================================================= */}
        <section
          id="milestones"
          className="relative py-20 lg:py-28 border-t"
          style={{
            backgroundColor: 'transparent',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
            <div
              className="reveal-block rounded-2xl border p-6 sm:p-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
              style={{
                backgroundColor: 'color-mix(in srgb, var(--surface-elevated) 88%, transparent)',
                borderColor: 'var(--border-hairline)',
                backdropFilter: 'blur(8px)',
              }}
            >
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

              <div className="shrink-0">
                <div
                  className="font-mono-tech text-[11px] uppercase tracking-wider mb-2"
                  style={{ color: 'var(--ink-subtle)' }}
                >
                  {UI_COPY.milestones.perspectiveLabel[lang]}
                </div>
                <div
                  role="tablist"
                  aria-label={UI_COPY.milestones.perspectiveLabel[lang]}
                  className="inline-flex flex-wrap gap-1 p-1 rounded-full border"
                  style={{
                    backgroundColor: 'var(--surface-primary)',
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
                        className="btn-tactile px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer min-h-[36px]"
                        style={{
                          backgroundColor: active ? 'var(--accent-primary)' : 'transparent',
                          color: active ? 'var(--accent-primary-ink)' : 'var(--ink-secondary)',
                        }}
                      >
                        {UI_COPY.milestones.perspectives[p][lang]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <MilestoneSpine
              lang={lang}
              perspective={perspective}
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
            SECTION 3: EXPERIENCE, CREDENTIALS & OPEN SOURCE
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
            <div className="reveal-block grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 space-y-5">
                <h2
                  className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.025em] leading-tight"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {UI_COPY.profile.experienceHeading[lang]}
                </h2>

                <div className="space-y-4">
                  {EXPERIENCE.map((exp) => (
                    <article
                      key={exp.id}
                      className="rounded-2xl border p-5 sm:p-6 space-y-3"
                      style={{
                        backgroundColor: 'var(--surface-elevated)',
                        borderColor: 'var(--border-hairline)',
                        boxShadow: '0 10px 28px rgba(14, 17, 24, 0.05)',
                      }}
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
                  className="rounded-2xl border p-6 space-y-5"
                  style={{
                    backgroundColor: 'var(--surface-elevated)',
                    borderColor: 'var(--border-hairline)',
                    boxShadow: '0 10px 28px rgba(14, 17, 24, 0.05)',
                  }}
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

                      {item.isInteractiveThemePicker ? (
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
                      ) : (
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
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 4: PERSONAL LAB, HARDWARE BENCH & CONTACT CLOSING
            ================================================================= */}
        <section
          id="lab"
          className="relative py-20 pb-28 lg:py-24 lg:pb-24 border-t"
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
                  className="rounded-2xl border p-6 flex-1 flex flex-col justify-between gap-4"
                  style={{
                    backgroundColor: 'var(--surface-elevated)',
                    borderColor: 'var(--border-hairline)',
                    boxShadow: '0 10px 28px rgba(14, 17, 24, 0.05)',
                  }}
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

            {/* Minimal Editorial Footer */}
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
                <button type="button" onClick={() => setCmdOpen(true)} className="hover:underline cursor-pointer">
                  Ctrl+K
                </button>
              </div>
            </footer>
          </div>
        </section>
      </div>

      {/* Floating Theme Mixer */}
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

      {/* Slide-over Case Study Drawer */}
      <CaseDrawer
        study={activeCase}
        lang={lang}
        onClose={() => setActiveCaseId(null)}
      />

      {/* Live A4 CV Print Preview Modal */}
      <CvPreviewModal
        open={cvModalOpen}
        lang={lang}
        onToggleLang={handleToggleLang}
        onClose={() => setCvModalOpen(false)}
      />

      {/* Instant Ctrl+K Command Palette */}
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        lang={lang}
        onToggleLang={handleToggleLang}
        onCycleTheme={handleCycleTheme}
        onOpenCase={(id) => setActiveCaseId(id)}
        onCopyEmail={handleCopyEmail}
        onPrintCv={handleOpenCvPreview}
      />

      {/* Tactile Copy Toast */}
      {toastMsg && (
        <div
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
        </div>
      )}

      {/* Dedicated @media print CV (exact same spotless sheet) */}
      <PrintableCV lang={lang} />
    </>
  );
};
