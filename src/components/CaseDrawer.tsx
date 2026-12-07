import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, Cpu, Layers } from 'lucide-react';
import { UI_COPY, type CaseStudy, type Lang } from '../data/site';
import { TextbookDiagram } from './TextbookDiagram';

interface CaseDrawerProps {
  study: CaseStudy | null;
  lang: Lang;
  onClose: () => void;
}

export const CaseDrawer: React.FC<CaseDrawerProps> = ({ study, lang, onClose }) => {
  const [clusterMode, setClusterMode] = useState<'single' | 'cluster'>('cluster');

  useEffect(() => {
    if (!study) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [study, onClose]);

  if (!study) return null;

  const labels = UI_COPY.projects.drawerLabels;

  // Illustrative relative capability scaling (clearly labeled in UI!)
  const metrics =
    clusterMode === 'single'
      ? [
          {
            label: lang === 'en' ? 'Usable Unified Memory' : 'Memoria Unificada Disponible',
            value: '128 GB',
            pct: 17,
          },
          {
            label: lang === 'en' ? 'Max Local Model Capacity' : 'Capacidad Máx. de Modelo Local',
            value: '~70B–120B (Q4)',
            pct: 28,
          },
          {
            label: lang === 'en' ? 'Inter-Node Bandwidth' : 'Ancho de Banda Entre Nodos',
            value: 'Local bus only',
            pct: 22,
          },
        ]
      : [
          {
            label: lang === 'en' ? 'Usable Unified Memory' : 'Memoria Unificada Disponible',
            value: '768 GB (6× 128 GB)',
            pct: 100,
          },
          {
            label: lang === 'en' ? 'Max Local Model Capacity' : 'Capacidad Máx. de Modelo Local',
            value: '400B+ / Multi-RAG',
            pct: 94,
          },
          {
            label: lang === 'en' ? 'Inter-Node Bandwidth' : 'Ancho de Banda Entre Nodos',
            value: '100GbE QSFP28 Fabric',
            pct: 92,
          },
        ];

  return (
    <div
      className="case-drawer-overlay no-orbit fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0"
        onClick={onClose}
        style={{
          backgroundColor: 'rgba(14, 17, 24, 0.42)',
          backdropFilter: 'blur(3px)',
        }}
      />

      {/* Slide-over Reading Sheet */}
      <div
        className="relative z-10 w-full max-w-2xl h-full overflow-y-auto border-l p-6 sm:p-8 flex flex-col gap-6"
        style={{
          backgroundColor: 'var(--surface-elevated)',
          borderColor: 'var(--border-strong)',
          boxShadow: '-16px 0 42px rgba(14, 17, 24, 0.16)',
        }}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
          <div>
            <span
              className="font-mono-tech text-xs font-semibold px-2.5 py-0.5 rounded-md inline-block mb-2"
              style={{
                backgroundColor: `var(--pastel-${study.tone})`,
                color: `var(--pastel-${study.tone}-ink)`,
              }}
            >
              {study.figureCode}
            </span>
            <h3
              id="drawer-title"
              className="font-display font-bold text-2xl sm:text-3xl leading-tight tracking-[-0.02em]"
              style={{ color: 'var(--ink-primary)' }}
            >
              {study.title[lang]}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={labels.close[lang]}
            className="btn-tactile shrink-0 p-2 rounded-xl border cursor-pointer"
            style={{
              borderColor: 'var(--border-strong)',
              color: 'var(--ink-primary)',
              backgroundColor: 'var(--surface-primary)',
            }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Accurate Multi-Lane Architectural Schematic */}
        <TextbookDiagram
          figureCode={study.figureCode}
          caption={study.diagramCaption[lang]}
          hoverHint={UI_COPY.projects.hoverHint[lang]}
          tracks={study.tracks}
          lang={lang}
        />

        {/* Narrative: Context -> Architecture -> Outcome */}
        <div className="space-y-5">
          <div>
            <h4 className="font-display font-bold text-base mb-1.5" style={{ color: 'var(--ink-primary)' }}>
              {labels.context[lang]}
            </h4>
            <p className="text-[15px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {study.drawer.context[lang]}
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-base mb-1.5" style={{ color: 'var(--ink-primary)' }}>
              {labels.architecture[lang]}
            </h4>
            <p className="text-[15px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {study.drawer.architecture[lang]}
            </p>
          </div>

          {/* Interactive Cluster Comparator (DGX Case Only) */}
          {study.drawer.hasClusterComparator && (
            <div
              className="rounded-xl border p-4 space-y-4"
              style={{
                backgroundColor: 'var(--surface-primary)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-display font-bold text-sm" style={{ color: 'var(--ink-primary)' }}>
                  <Cpu className="w-4 h-4" />
                  <span>{labels.comparatorTitle[lang]}</span>
                </div>
                <div
                  className="inline-flex rounded-full p-0.5 border"
                  style={{
                    backgroundColor: 'var(--surface-secondary)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setClusterMode('single')}
                    className="btn-tactile px-3 py-1 rounded-full text-xs font-medium cursor-pointer"
                    style={{
                      backgroundColor: clusterMode === 'single' ? 'var(--accent-primary)' : 'transparent',
                      color: clusterMode === 'single' ? 'var(--accent-primary-ink)' : 'var(--ink-secondary)',
                    }}
                  >
                    {labels.singleNode[lang]}
                  </button>
                  <button
                    type="button"
                    onClick={() => setClusterMode('cluster')}
                    className="btn-tactile px-3 py-1 rounded-full text-xs font-medium cursor-pointer"
                    style={{
                      backgroundColor: clusterMode === 'cluster' ? 'var(--accent-primary)' : 'transparent',
                      color: clusterMode === 'cluster' ? 'var(--accent-primary-ink)' : 'var(--ink-secondary)',
                    }}
                  >
                    {labels.fullCluster[lang]}
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {metrics.map((m) => (
                  <div key={m.label}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span style={{ color: 'var(--ink-secondary)' }}>{m.label}</span>
                      <span className="font-mono-tech font-semibold" style={{ color: 'var(--ink-primary)' }}>
                        {m.value}
                      </span>
                    </div>
                    <div
                      className="h-2.5 rounded-full overflow-hidden"
                      style={{ backgroundColor: 'var(--surface-secondary)' }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: '100%',
                          transformOrigin: 'left center',
                          transform: `scaleX(${m.pct / 100})`,
                          backgroundColor: clusterMode === 'cluster' ? 'var(--pastel-mint-ink)' : 'var(--pastel-sky-ink)',
                          transition: 'transform 520ms var(--spring-smooth), background-color 240ms var(--ease-snap)',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-subtle)' }}>
                {labels.comparatorNote[lang]}
              </p>
            </div>
          )}

          <div>
            <h4 className="font-display font-bold text-base mb-1.5" style={{ color: 'var(--ink-primary)' }}>
              {labels.outcome[lang]}
            </h4>
            <p className="text-[15px] leading-relaxed mb-3" style={{ color: 'var(--ink-secondary)' }}>
              {study.drawer.outcome[lang]}
            </p>
            <ul className="space-y-2">
              {study.drawer.highlights[lang].map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--ink-primary)' }}>
                  <CheckCircle2
                    className="w-4 h-4 mt-0.5 shrink-0"
                    style={{ color: `var(--pastel-${study.tone}-ink)` }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Stack Tags */}
        <div className="pt-4 mt-auto border-t flex flex-wrap items-center gap-2" style={{ borderColor: 'var(--border-hairline)' }}>
          <Layers className="w-4 h-4 mr-1" style={{ color: 'var(--ink-subtle)' }} />
          {study.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono-tech text-xs px-2.5 py-1 rounded-full border"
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
      </div>
    </div>
  );
};
