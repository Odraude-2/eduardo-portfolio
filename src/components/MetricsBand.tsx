import React, { useEffect, useRef, useState } from 'react';
import type { Lang } from '../data/site';

interface MetricItem {
  target: number;
  suffix: string;
  staticDisplay?: string;
  label: { en: string; es: string };
  sub: { en: string; es: string };
}

const METRICS: MetricItem[] = [
  {
    target: 24,
    suffix: '/7',
    label: { en: 'Critical Health IT Ops', es: 'Operación Health IT' },
    sub: { en: 'Hospital HA · Proxmox · ESXi · AD', es: 'Hospital HA · Proxmox · ESXi · AD' },
  },
  {
    target: 4,
    suffix: '',
    label: { en: 'IT Engineers Led', es: 'Equipo Técnico a Cargo' },
    sub: { en: 'SysAdmin · SLAs · Incident Ops', es: 'SysAdmin · SLAs · Incidencias' },
  },
  {
    target: 3,
    suffix: '',
    label: { en: 'Isolated Hospital Planes', es: 'Planos Hospitalarios Aislados' },
    sub: { en: 'HL7 RIS/PACS · BMS IoT · Grafana', es: 'HL7 RIS/PACS · BMS IoT · Grafana' },
  },
  {
    target: 768,
    suffix: ' GB',
    label: { en: 'On-Premise AI & Lab', es: 'IA Local y Laboratorio' },
    sub: { en: '6× DGX Spark · 100GbE · Full-Stack', es: '6× DGX Spark · 100GbE · Full-Stack' },
  },
];

interface MetricsBandProps {
  lang: Lang;
}

/**
 * Editorial hairline metrics strip with scroll-triggered numeric count-up (tabular-nums).
 */
export const MetricsBand: React.FC<MetricsBandProps> = ({ lang }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [counts, setCounts] = useState<number[]>(() => METRICS.map((m) => m.target));
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || animatedRef.current) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || animatedRef.current) return;
        animatedRef.current = true;
        obs.disconnect();

        const start = performance.now();
        const duration = 900;
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setCounts(METRICS.map((m) => Math.max(1, Math.round(m.target * eased))));
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="w-full max-w-6xl mx-auto px-5 sm:px-8 pt-8 pb-2"
    >
      <div
        className="grid grid-cols-2 lg:grid-cols-4 border-y divide-y lg:divide-y-0 lg:divide-x"
        style={{
          borderColor: 'var(--border-hairline)',
          backgroundColor: 'color-mix(in srgb, var(--surface-elevated) 62%, transparent)',
          backdropFilter: 'blur(6px)',
        }}
      >
        {METRICS.map((m, idx) => (
          <div
            key={m.label.en}
            className="px-4 sm:px-6 py-4 flex flex-col justify-between gap-1"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <div
              className="font-display font-extrabold text-2xl sm:text-3xl tracking-[-0.03em] font-mono-tech"
              style={{ color: 'var(--ink-primary)' }}
            >
              {counts[idx]}
              <span style={{ color: 'var(--accent-focus)' }}>{m.suffix}</span>
            </div>
            <div className="text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
              {m.label[lang]}
            </div>
            <div className="font-mono-tech text-[10px]" style={{ color: 'var(--ink-subtle)' }}>
              {m.sub[lang]}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
