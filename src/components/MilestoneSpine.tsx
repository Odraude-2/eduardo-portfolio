import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, Palette } from 'lucide-react';
import {
  MILESTONES,
  UI_COPY,
  type Lang,
  type PastelTone,
  type Perspective,
} from '../data/site';
import { FeaturedTech3D, SupportingTechBadge } from './TechLogo';
import { HardwareModelCard } from './HardwareModelCard';
import { HospitalPlaneSimulator, FullStackSchemaProbe } from './MilestoneVisualizers';
import type { SceneChapter } from './AmbientTerrain3D';

gsap.registerPlugin(ScrollTrigger);

const MILESTONE_TO_CHAPTER: Record<string, SceneChapter> = {
  'sysadmin-virtualization': 'sysadmin',
  'core-networking-security': 'network',
  'on-premise-ai-cluster': 'ai',
  'clinical-interop-iot': 'iot',
  'fullstack-production': 'fullstack',
  'oss-homelab-maker': 'lab',
};

interface MilestoneSpineProps {
  lang: Lang;
  perspective: Perspective;
  hideNonMatching?: boolean;
  motionAmp: number;
  onOpenCase: (caseId: string) => void;
  onOpenMixer: () => void;
  onActiveToneChange: (tone: PastelTone | null) => void;
  onActiveChapterChange: (chapter: SceneChapter) => void;
  onTriggerPulse: (tone: PastelTone) => void;
}

export const MilestoneSpine: React.FC<MilestoneSpineProps> = ({
  lang,
  perspective,
  hideNonMatching = false,
  motionAmp,
  onOpenCase,
  onOpenMixer,
  onActiveToneChange,
  onActiveChapterChange,
  onTriggerPulse,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeRailRef = useRef<HTMLDivElement | null>(null);
  const motionAmpRef = useRef(motionAmp);
  const [pulsedIds, setPulsedIds] = useState<Record<string, number>>({});

  useEffect(() => {
    motionAmpRef.current = motionAmp;
  }, [motionAmp]);

  const fireNodePulse = (id: string, tone: PastelTone) => {
    setPulsedIds((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    onTriggerPulse(tone);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      // 1. Live vertical milestone spine drawn dynamically with scroll
      if (activeRailRef.current) {
        gsap.fromTo(
          activeRailRef.current,
          { scaleY: 0.02 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: container,
              start: 'top 65%',
              end: 'bottom 70%',
              scrub: 0.35,
            },
          }
        );
      }

      if (reduced) return;

      // 2. Alternating Left / Right entrances + Spine Node Ripple + 3D Scroll Rotation Feed
      const rows = gsap.utils.toArray<HTMLElement>('.milestone-row');
      rows.forEach((row) => {
        const side = row.dataset.side === 'right' ? 'right' : 'left';
        const rowId = row.dataset.milestoneId || '';
        const rowTone = (row.dataset.tone as PastelTone) || 'sky';
        const card = row.querySelector<HTMLElement>('.milestone-card');
        const cluster = row.querySelector<HTMLElement>('.milestone-logos');
        const dot = row.querySelector<HTMLElement>('.milestone-node-dot');

        if (card) {
          gsap.fromTo(
            card,
            { opacity: 0, x: side === 'left' ? -44 : 44 },
            {
              opacity: 1,
              x: 0,
              duration: 0.72,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 84%',
                once: true,
              },
            }
          );
        }

        if (cluster) {
          gsap.fromTo(
            cluster,
            { opacity: 0, x: side === 'left' ? 36 : -36, scale: 0.95 },
            {
              opacity: 1,
              x: 0,
              scale: 1,
              duration: 0.72,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 84%',
                once: true,
              },
            }
          );
        }

        if (dot) {
          const mappedChapter = MILESTONE_TO_CHAPTER[rowId] ?? 'sysadmin';
          ScrollTrigger.create({
            trigger: row,
            start: 'top 62%',
            end: 'bottom 42%',
            onEnter: () => {
              gsap.to(dot, { scale: 1.18, opacity: 1, duration: 0.42, ease: 'back.out(2)' });
              if (rowId) fireNodePulse(rowId, rowTone);
              onActiveToneChange(rowTone);
              onActiveChapterChange(mappedChapter);
            },
            onEnterBack: () => {
              onActiveToneChange(rowTone);
              onActiveChapterChange(mappedChapter);
            },
            onLeaveBack: () => {
              gsap.to(dot, { scale: 0.75, opacity: 0.55, duration: 0.3, ease: 'power2.out' });
            },
          });
        }

        // 3. Drive scroll rotation angles via motionAmpRef (dragging slider NEVER resets ScrollTriggers!)
        const emblems = row.querySelectorAll<HTMLElement>('.scroll-rot-3d');
        emblems.forEach((emblemEl, idx) => {
          const dir = emblemEl.dataset.rot3d === '-1' ? -1 : 1;
          const pitchStart = idx % 2 === 0 ? 14 : -10;
          const pitchEnd = idx % 2 === 0 ? -12 : 14;
          const rollStart = -dir * 4;
          const rollEnd = dir * 5;

          ScrollTrigger.create({
            trigger: row,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            onUpdate: (self) => {
              const amp = Math.max(0.45, motionAmpRef.current);
              const yawStart = -dir * 34 * amp;
              const yawEnd = dir * 48 * amp;
              const p = self.progress;
              emblemEl.dataset.scrollRy = (yawStart + (yawEnd - yawStart) * p).toFixed(2);
              emblemEl.dataset.scrollRx = (pitchStart + (pitchEnd - pitchStart) * p).toFixed(2);
              emblemEl.dataset.scrollRz = (rollStart + (rollEnd - rollStart) * p).toFixed(2);
            },
          });
        });

        // 4. Gently orbit the real Blender .glb hardware model as you scroll past its milestone
        const modelEl = row.querySelector<HTMLElement>('.scroll-model-3d');
        if (modelEl) {
          ScrollTrigger.create({
            trigger: row,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
            onUpdate: (self) => {
              const amp = Math.max(0.45, motionAmpRef.current);
              const deg = (-22 + 44 * self.progress) * amp;
              modelEl.dataset.scrollModelRy = deg.toFixed(2);
            },
          });
        }
      });
    }, container);

    return () => ctx.revert();
  }, [onActiveToneChange, onActiveChapterChange, onTriggerPulse]);

  return (
    <div ref={containerRef} className="relative py-4">
      {/* Continuous Vertical Milestone Spine */}
      <div
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-5 lg:left-1/2 lg:-translate-x-1/2 w-[2px]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, var(--border-strong) 0px, var(--border-strong) 6px, transparent 6px, transparent 13px)',
          opacity: 0.55,
        }}
      />
      <div
        ref={activeRailRef}
        aria-hidden="true"
        className="absolute top-0 bottom-0 left-5 lg:left-1/2 lg:-translate-x-1/2 w-[3px] origin-top rounded-full"
        style={{
          backgroundColor: 'var(--accent-focus)',
          transform: 'scaleY(0.02)',
        }}
      />

      {/* Alternating Left / Right Milestones */}
      <div className="space-y-16 lg:space-y-24">
        {MILESTONES.map((item, idx) => {
          const isRight = item.side === 'right';
          const emphasized =
            perspective === 'overview' || item.perspective.includes(perspective);
          if (hideNonMatching && !emphasized) return null;
          const pulseKey = pulsedIds[item.id] ?? 0;

          const cardBlock = (
            <article
              onMouseEnter={() => onActiveToneChange(item.tone)}
              onMouseLeave={() => onActiveToneChange(null)}
              className="milestone-card card-interactive rounded-2xl border p-6 sm:p-7 space-y-4"
              style={{
                backgroundColor: 'var(--surface-elevated)',
                borderColor: emphasized ? 'var(--border-strong)' : 'var(--border-hairline)',
                boxShadow: '0 14px 36px rgba(14, 17, 24, 0.06)',
                opacity: emphasized ? 1 : 0.48,
                transition: 'opacity 260ms var(--ease-snap), border-color 240ms var(--ease-snap), transform 280ms var(--ease-snap)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="font-mono-tech text-xs font-semibold px-2.5 py-1 rounded-lg"
                  style={{
                    backgroundColor: `var(--pastel-${item.tone})`,
                    color: `var(--pastel-${item.tone}-ink)`,
                  }}
                >
                  {item.tag[lang]}
                </span>
                <span
                  className="font-mono-tech text-[11px]"
                  style={{ color: 'var(--ink-subtle)' }}
                >
                  {item.periodOrScope[lang]}
                </span>
              </div>

              <h3
                className="font-display font-bold text-2xl sm:text-[26px] tracking-[-0.02em] leading-tight"
                style={{ color: 'var(--ink-primary)' }}
              >
                {item.title[lang]}
              </h3>

              <p className="text-[15px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                {item.summary[lang]}
              </p>

              <ul className="space-y-2.5 pt-1">
                {item.specs[lang].map((spec, sIdx) => (
                  <li
                    key={sIdx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    <CheckCircle2
                      className="w-4 h-4 mt-0.5 shrink-0"
                      style={{ color: `var(--pastel-${item.tone}-ink)` }}
                    />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>

              <div
                className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div className="flex flex-wrap gap-1.5">
                  {item.stackTags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-tech text-[11px] px-2.5 py-1 rounded-md border"
                      style={{
                        backgroundColor: 'var(--surface-primary)',
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {item.caseStudyId && (
                  <button
                    type="button"
                    onClick={() => onOpenCase(item.caseStudyId!)}
                    className="btn-tactile inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold cursor-pointer shrink-0 min-h-[38px]"
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--accent-primary-ink)',
                    }}
                  >
                    <span>{UI_COPY.milestones.openArchitecture[lang]}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}

                {item.opensThemeMixer && (
                  <button
                    type="button"
                    onClick={onOpenMixer}
                    className="btn-tactile inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold cursor-pointer shrink-0 min-h-[38px]"
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--accent-primary-ink)',
                    }}
                  >
                    <Palette className="w-3.5 h-3.5" />
                    <span>{UI_COPY.milestones.openMixer[lang]}</span>
                  </button>
                )}
              </div>
            </article>
          );

          const logoStage = (
            <div
              onMouseEnter={() => onActiveToneChange(item.tone)}
              onMouseLeave={() => onActiveToneChange(null)}
              className={`milestone-logos flex flex-col justify-center ${
                isRight ? 'lg:items-end' : 'lg:items-start'
              }`}
              style={{
                opacity: emphasized ? 1 : 0.45,
                transition: 'opacity 260ms var(--ease-snap)',
              }}
            >
              {/* Frameless 3D & Interactive Stage — floats directly on the architectural canvas! */}
              <div className="w-full max-w-[460px] space-y-6">
                {/* Real Industrial-Design Blender 5.3 Draco .glb Hardware Model (Interactive 360°!) */}
                {item.hardwareModel && (
                  <HardwareModelCard
                    modelId={item.hardwareModel}
                    lang={lang}
                    onInteract={(t) => fireNodePulse(item.id, t)}
                  />
                )}

                {/* Interactive Simulators balancing visual weight on Milestones 4 & 5 */}
                {!item.hardwareModel && item.id === 'clinical-interop-iot' && (
                  <HospitalPlaneSimulator
                    lang={lang}
                    onPulse={(t) => fireNodePulse(item.id, t)}
                  />
                )}
                {!item.hardwareModel && item.id === 'fullstack-production' && (
                  <FullStackSchemaProbe
                    lang={lang}
                    onPulse={(t) => fireNodePulse(item.id, t)}
                  />
                )}

                {/* 2 Featured True 3D Sculptural Emblems floating freely */}
                <div className="flex items-center justify-center gap-10 sm:gap-12 pt-1">
                  {item.featuredBrands.map((brand, bIdx) => (
                    <FeaturedTech3D
                      key={brand}
                      brand={brand}
                      tone={item.tone}
                      size="md"
                      rotateDir={(bIdx + idx) % 2 === 0 ? 1 : -1}
                      onInteract={(t) => fireNodePulse(item.id, t)}
                    />
                  ))}
                </div>

                {/* Hairline-separated Supporting Technologies with Engineering Tooltips */}
                <div
                  className="pt-4 border-t flex flex-wrap items-center justify-center gap-2"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  {item.supportingBrands.map((brand) => (
                    <SupportingTechBadge key={brand} brand={brand} tone={item.tone} lang={lang} />
                  ))}
                </div>
              </div>
            </div>
          );

          return (
            <div
              key={item.id}
              id={`milestone-${item.id}`}
              data-milestone-id={item.id}
              data-tone={item.tone}
              data-side={item.side}
              className="milestone-row relative pl-12 lg:pl-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center"
            >
              {/* Expanding pastel pulse ring on spine activation */}
              {pulseKey > 0 && (
                <span
                  key={`${item.id}-pulse-${pulseKey}`}
                  aria-hidden="true"
                  className="milestone-pulse-ring absolute left-5 top-8 lg:top-1/2 lg:left-1/2 z-0 w-7 h-7 rounded-full border-2 pointer-events-none"
                  style={{
                    borderColor: `var(--pastel-${item.tone}-ink)`,
                    backgroundColor: `var(--pastel-${item.tone})`,
                  }}
                />
              )}

              {/* Anchor Junction Node on the Spine */}
              <div
                aria-hidden="true"
                className="milestone-node-dot absolute left-5 top-8 lg:top-1/2 lg:left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-5 h-5 rounded-full border-2 flex items-center justify-center"
                style={{
                  backgroundColor: `var(--pastel-${item.tone})`,
                  borderColor: 'var(--accent-focus)',
                }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: `var(--pastel-${item.tone}-ink)` }}
                />
              </div>

              {/* Horizontal connector tick */}
              <div
                aria-hidden="true"
                className={`hidden lg:block absolute top-1/2 -translate-y-1/2 h-[2px] w-7 ${
                  isRight ? 'left-1/2 ml-2.5' : 'right-1/2 mr-2.5'
                }`}
                style={{ backgroundColor: 'var(--border-strong)' }}
              />

              {/* Left Column */}
              <div className="lg:col-span-6 lg:pr-6">
                {isRight ? <div className="hidden lg:block">{logoStage}</div> : cardBlock}
              </div>

              {/* Right Column */}
              <div className="lg:col-span-6 lg:pl-6">
                {isRight ? cardBlock : logoStage}
                {isRight && <div className="mt-5 lg:hidden">{logoStage}</div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
