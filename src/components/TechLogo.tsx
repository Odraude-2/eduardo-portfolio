import React, { useEffect, useId, useRef, useState } from 'react';
import {
  siProxmox,
  siVmware,
  siLinux,
  siDebian,
  siArchlinux,
  siNixos,
  siCisco,
  siMikrotik,
  siOpnsense,
  siWireguard,
  siNvidia,
  siDocker,
  siKubernetes,
  siPrometheus,
  siGrafana,
  siCypress,
  siVuedotjs,
  siNodedotjs,
  siPostgresql,
  siRust,
  siGo,
  siPython,
  siPostman,
  siTailscale,
  siCloudflare,
  siAlpinelinux,
  siMqtt,
  siGithub,
  type SimpleIcon,
} from 'simple-icons';
import type { Lang, PastelTone } from '../data/site';
import { emblemRegistry, type EmblemPhysics, type EmblemShape } from '../lib/emblemRegistry';

export type TechBrandId =
  | 'proxmox'
  | 'vmware'
  | 'linux'
  | 'debian'
  | 'arch'
  | 'nixos'
  | 'cisco'
  | 'mikrotik'
  | 'opnsense'
  | 'wireguard'
  | 'nvidia'
  | 'docker'
  | 'kubernetes'
  | 'prometheus'
  | 'grafana'
  | 'cypress'
  | 'vue'
  | 'node'
  | 'postgres'
  | 'rust'
  | 'go'
  | 'python'
  | 'postman'
  | 'tailscale'
  | 'cloudflare'
  | 'alpine'
  | 'mqtt'
  | 'github';

const ICON_MAP: Record<
  TechBrandId,
  { icon: SimpleIcon; short: string; defaultShape: EmblemShape; note: { en: string; es: string } }
> = {
  proxmox: { icon: siProxmox, short: 'Proxmox VE', defaultShape: 'rack', note: { en: 'HA virtualization, PBS & PDM multi-site backups', es: 'Virtualización HA y respaldos PBS/PDM' } },
  vmware: { icon: siVmware, short: 'VMware ESXi', defaultShape: 'rack', note: { en: 'Enterprise hypervisor administration & migrations', es: 'Hipervisores empresariales y migraciones' } },
  linux: { icon: siLinux, short: 'Linux', defaultShape: 'tile', note: { en: 'Production Debian, Ubuntu, Arch & NixOS servers', es: 'Servidores Linux en producción y homelab' } },
  debian: { icon: siDebian, short: 'Debian', defaultShape: 'tile', note: { en: 'Rock-solid hospital production Linux servers', es: 'Servidores hospitalarios estables en producción' } },
  arch: { icon: siArchlinux, short: 'Arch Linux', defaultShape: 'tile', note: { en: 'Daily workstation & rolling kernel tuning', es: 'Estación de trabajo diaria y tuning Linux' } },
  nixos: { icon: siNixos, short: 'NixOS', defaultShape: 'tile', note: { en: 'Declarative reproducible infrastructure & dotfiles', es: 'Configuración declarativa y reproducible' } },
  cisco: { icon: siCisco, short: 'Cisco', defaultShape: 'shield', note: { en: 'Enterprise L2/L3 switching & VLAN trunking', es: 'Switching empresarial L2/L3 y troncales VLAN' } },
  mikrotik: { icon: siMikrotik, short: 'MikroTik', defaultShape: 'shield', note: { en: 'Routing tables, multi-WAN & branch tunnels', es: 'Enrutamiento, multi-WAN y túneles entre sedes' } },
  opnsense: { icon: siOpnsense, short: 'OPNsense', defaultShape: 'shield', note: { en: 'Hardened perimeter firewall & inter-VLAN policies', es: 'Firewall perimetral endurecido y políticas VLAN' } },
  wireguard: { icon: siWireguard, short: 'WireGuard', defaultShape: 'shield', note: { en: 'Fast kernel-space encrypted VPN tunnels', es: 'Túneles VPN cifrados de baja latencia' } },
  nvidia: { icon: siNvidia, short: 'NVIDIA DGX', defaultShape: 'chip', note: { en: '6× DGX Spark 100GbE local LLM cluster', es: 'Clúster de 6× DGX Spark 100GbE para IA local' } },
  docker: { icon: siDocker, short: 'Docker', defaultShape: 'chip', note: { en: 'Containerized hospital & self-hosted services', es: 'Servicios hospitalarios y homelab en contenedores' } },
  kubernetes: { icon: siKubernetes, short: 'Kubernetes', defaultShape: 'hex', note: { en: 'Declarative orchestration & inference scaling', es: 'Orquestación declarativa de contenedores' } },
  prometheus: { icon: siPrometheus, short: 'Prometheus', defaultShape: 'hex', note: { en: 'Time-series metrics fed by Telegraf & SNMP', es: 'Series de tiempo desde Telegraf, SNMP y APIs' } },
  grafana: { icon: siGrafana, short: 'Grafana', defaultShape: 'hex', note: { en: 'Unified SLA, power & infrastructure dashboards', es: 'Tableros unificados de SLA, red y energía' } },
  cypress: { icon: siCypress, short: 'Cypress', defaultShape: 'tile', note: { en: 'Automated browser E2E verification suites', es: 'Pruebas automatizadas E2E antes de producción' } },
  vue: { icon: siVuedotjs, short: 'Vue.js', defaultShape: 'tile', note: { en: 'Production UIs (Hacienda Las Mestizas & CRM)', es: 'Interfaces en producción (Ganadero y CRM)' } },
  node: { icon: siNodedotjs, short: 'Node.js', defaultShape: 'tile', note: { en: 'REST APIs & domain rule services', es: 'Servicios REST y reglas de negocio' } },
  postgres: { icon: siPostgresql, short: 'PostgreSQL', defaultShape: 'tile', note: { en: 'Normalized relational data modeling & tuning', es: 'Modelado relacional normalizado e integridad' } },
  rust: { icon: siRust, short: 'Rust', defaultShape: 'tile', note: { en: 'High-performance telemetry & systems tooling', es: 'Herramientas de sistemas y telemetría rápida' } },
  go: { icon: siGo, short: 'Go', defaultShape: 'tile', note: { en: 'Concurrent infrastructure CLIs & collectors', es: 'CLIs de infraestructura y colectores concurrentes' } },
  python: { icon: siPython, short: 'Python', defaultShape: 'tile', note: { en: 'Automation scripts, RAG pipelines & benchmarks', es: 'Automatización, pipelines RAG y benchmarks' } },
  postman: { icon: siPostman, short: 'Postman', defaultShape: 'tile', note: { en: 'Structured API contract & QA test suites', es: 'Baterías estructuradas de pruebas de API' } },
  tailscale: { icon: siTailscale, short: 'Tailscale', defaultShape: 'keycap', note: { en: 'Zero-port mesh networking across lab & servers', es: 'Malla privada sin puertos expuestos' } },
  cloudflare: { icon: siCloudflare, short: 'Cloudflare', defaultShape: 'shield', note: { en: 'Zero-trust tunnels & DNS edge protection', es: 'Túneles zero-trust y protección DNS' } },
  alpine: { icon: siAlpinelinux, short: 'Alpine', defaultShape: 'tile', note: { en: 'Minimal encrypted Kopia backup appliances', es: 'Contenedores ligeros de respaldo cifrado Kopia' } },
  mqtt: { icon: siMqtt, short: 'MQTT', defaultShape: 'hex', note: { en: 'Isolated building BMS automation (lights/HVAC)', es: 'Automatización edilicia BMS (luces y aires)' } },
  github: { icon: siGithub, short: 'GitHub', defaultShape: 'keycap', note: { en: 'Open-source Theme Picker & Linux contributions', es: 'Repositorios open-source y dotfile automation' } },
};

export function getBrandSvgPath(brand: TechBrandId): string {
  return ICON_MAP[brand].icon.path;
}

const SHAPE_CLIP: Record<EmblemShape, string | undefined> = {
  rack: undefined,
  tile: undefined,
  chip: undefined,
  keycap: undefined,
  shield: 'polygon(29% 2%, 71% 2%, 98% 29%, 98% 71%, 71% 98%, 29% 98%, 2% 71%, 2% 29%)',
  hex: 'polygon(50% 1%, 94% 25%, 94% 75%, 50% 99%, 6% 75%, 6% 25%)',
};

const SHAPE_RADIUS: Record<EmblemShape, string> = {
  rack: '18px',
  tile: '22px',
  chip: '12px',
  keycap: '28px',
  shield: '0px',
  hex: '0px',
};

interface FeaturedTech3DProps {
  brand: TechBrandId;
  tone: PastelTone;
  shape?: EmblemShape;
  rotateDir?: 1 | -1;
  size?: 'lg' | 'md';
  onInteract?: (tone: PastelTone) => void;
}

/**
 * Interactive 3D Sculptural Brand Emblem:
 * - Uses ONE shared consolidated rAF physics scheduler inside emblemRegistry (zero per-card loops!).
 * - Uses opaque --plaque-{tone} surfaces in CSS fallback so Obsidian dark mode stays razor-sharp!
 */
export const FeaturedTech3D: React.FC<FeaturedTech3DProps> = ({
  brand,
  tone,
  shape,
  rotateDir = 1,
  size = 'lg',
  onInteract,
}) => {
  const reactId = useId();
  const entry = ICON_MAP[brand];
  const resolvedShape: EmblemShape = shape ?? entry.defaultShape;

  const slotRef = useRef<HTMLDivElement | null>(null);
  const plaqueRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const [webglActive, setWebglActive] = useState(() => emblemRegistry.isWebGLActive());

  const physicsRef = useRef<EmblemPhysics>({
    dragX: 0,
    dragY: 0,
    velX: 0,
    velY: 0,
    hoverX: 0,
    hoverY: 0,
    hoverBoost: 0,
    isDragging: false,
    movedDist: 0,
    lastClientX: 0,
    lastClientY: 0,
  });

  useEffect(() => {
    return emblemRegistry.subscribeWebGL(setWebglActive);
  }, []);

  useEffect(() => {
    const el = slotRef.current;
    if (!el) return;

    emblemRegistry.register({
      id: reactId,
      el,
      plaqueEl: plaqueRef.current,
      brand,
      tone,
      shape: resolvedShape,
      physics: physicsRef.current,
      rotX: 0,
      rotY: 0,
      rotZ: 0,
      hoverBoost: 0,
      visible: true,
    });

    return () => {
      emblemRegistry.unregister(reactId);
    };
  }, [reactId, brand, tone, resolvedShape]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    p.isDragging = true;
    p.movedDist = 0;
    p.lastClientX = e.clientX;
    p.lastClientY = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height);

    if (sheenRef.current) {
      sheenRef.current.style.background = `radial-gradient(circle at ${(nx * 100).toFixed(1)}% ${(
        ny * 100
      ).toFixed(1)}%, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0.06) 42%, rgba(14,17,24,0.12) 100%)`;
    }

    if (p.isDragging) {
      const dx = e.clientX - p.lastClientX;
      const dy = e.clientY - p.lastClientY;
      p.lastClientX = e.clientX;
      p.lastClientY = e.clientY;
      p.movedDist += Math.hypot(dx, dy);
      p.velY = dx * 0.85;
      p.velX = -dy * 0.65;
      p.dragY += p.velY;
      p.dragX = Math.max(-55, Math.min(55, p.dragX + p.velX));
    } else {
      p.hoverY = (nx - 0.5) * 28;
      p.hoverX = -(ny - 0.5) * 24;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    if (!p.isDragging) return;
    p.isDragging = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (p.movedDist < 6) {
      p.velY = rotateDir * 29;
      onInteract?.(tone);
    }
  };

  const handlePointerLeave = () => {
    const p = physicsRef.current;
    p.hoverX = 0;
    p.hoverY = 0;
    if (sheenRef.current) {
      sheenRef.current.style.background =
        'linear-gradient(135deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.04) 48%, rgba(14,17,24,0.12) 100%)';
    }
  };

  const dims =
    size === 'lg'
      ? { wrap: 'w-[108px] h-[108px] sm:w-[122px] sm:h-[122px]', icon: 'w-11 h-11 sm:w-12 sm:h-12' }
      : { wrap: 'w-[90px] h-[90px] sm:w-[100px] sm:h-[100px]', icon: 'w-9 h-9 sm:w-10 sm:h-10' };

  const depthSlices = [-1.5, -3.0, -4.5, -6.0, -7.5, -9.0, -10.5, -12.0];
  const clipPath = SHAPE_CLIP[resolvedShape];
  const borderRadius = SHAPE_RADIUS[resolvedShape];

  return (
    <div className="flex flex-col items-center gap-3 select-none">
      <div
        ref={slotRef}
        data-rot-3d={String(rotateDir)}
        role="button"
        tabIndex={0}
        title={`${entry.short} — drag to orbit or click to spin`}
        aria-label={`${entry.short} 3D emblem — click to spin`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            physicsRef.current.velY = rotateDir * 29;
            onInteract?.(tone);
          }
        }}
        className={`scroll-rot-3d relative ${dims.wrap} cursor-grab active:cursor-grabbing outline-none`}
        style={{ perspective: '760px', perspectiveOrigin: '50% 50%', touchAction: 'pan-y' }}
      >
        {/* Sculpted CSS/SVG 3D plaque (uses opaque --plaque-{tone} so Obsidian dark mode stays crisp!) */}
        <div
          ref={plaqueRef}
          className="relative w-full h-full will-change-transform"
          style={{
            transformStyle: 'preserve-3d',
            opacity: webglActive ? 0 : 1,
            transition: 'opacity 220ms var(--ease-snap)',
          }}
        >
          {/* Solid extruded thickness slices */}
          {depthSlices.map((z) => (
            <div
              key={z}
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                transform: `translateZ(${z}px)`,
                borderRadius,
                clipPath,
                backgroundColor: `var(--plaque-${tone})`,
                filter: 'brightness(0.76)',
              }}
            />
          ))}

          {/* Back sculpted face */}
          <div
            aria-hidden="true"
            className="absolute inset-0 border flex items-center justify-center"
            style={{
              transform: 'translateZ(-12.5px) rotateY(180deg)',
              borderRadius,
              clipPath,
              backgroundColor: `var(--plaque-${tone})`,
              borderColor: 'var(--border-strong)',
              color: `var(--pastel-${tone}-ink)`,
              backfaceVisibility: 'hidden',
            }}
          >
            <svg viewBox="0 0 24 24" className={`${dims.icon} fill-current opacity-85`}>
              <path d={entry.icon.path} />
            </svg>
          </div>

          {/* Front sculpted domain-shaped face */}
          <div
            className="absolute inset-0 border flex items-center justify-center overflow-hidden"
            style={{
              transform: 'translateZ(1px)',
              borderRadius,
              clipPath,
              backgroundColor: `var(--plaque-${tone})`,
              borderColor: 'var(--border-strong)',
              color: `var(--pastel-${tone}-ink)`,
              boxShadow:
                'inset 0 2px 4px rgba(255,255,255,0.28), inset 0 -5px 10px rgba(14,17,24,0.18)',
              backfaceVisibility: 'hidden',
            }}
          >
            <div
              ref={sheenRef}
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(135deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.04) 48%, rgba(14,17,24,0.12) 100%)',
              }}
            />

            {resolvedShape === 'rack' && (
              <>
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 left-3 right-8 h-[2px] rounded-full opacity-35"
                  style={{ backgroundColor: 'currentColor' }}
                />
                <span
                  aria-hidden="true"
                  className="absolute top-2 right-3 w-2 h-2 rounded-full opacity-70"
                  style={{ backgroundColor: 'currentColor' }}
                />
              </>
            )}

            {resolvedShape === 'chip' && (
              <>
                <span
                  aria-hidden="true"
                  className="absolute inset-2 rounded-lg border opacity-30 pointer-events-none"
                  style={{ borderColor: 'currentColor' }}
                />
                <span aria-hidden="true" className="absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full opacity-50" style={{ backgroundColor: 'currentColor' }} />
                <span aria-hidden="true" className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full opacity-50" style={{ backgroundColor: 'currentColor' }} />
                <span aria-hidden="true" className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 rounded-full opacity-50" style={{ backgroundColor: 'currentColor' }} />
                <span aria-hidden="true" className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 rounded-full opacity-50" style={{ backgroundColor: 'currentColor' }} />
              </>
            )}

            {resolvedShape === 'keycap' && (
              <span
                aria-hidden="true"
                className="absolute inset-2.5 rounded-[18px] border opacity-30 pointer-events-none"
                style={{
                  borderColor: 'currentColor',
                  boxShadow: 'inset 0 3px 6px rgba(14,17,24,0.12)',
                }}
              />
            )}

            <svg
              viewBox="0 0 24 24"
              role="img"
              aria-label={entry.short}
              className={`relative z-10 ${dims.icon} fill-current`}
              style={{
                transform: 'translateZ(10px)',
                filter: 'drop-shadow(0 4px 6px rgba(14, 17, 24, 0.22))',
              }}
            >
              <path d={entry.icon.path} />
            </svg>
          </div>
        </div>

        {/* Grounded contact shadow beneath the 3D object */}
        <div
          aria-hidden="true"
          className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-[74%] h-3.5 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(14,17,24,0.26) 0%, transparent 72%)',
          }}
        />
      </div>

      <span
        className="font-mono-tech text-xs font-semibold tracking-tight"
        style={{ color: 'var(--ink-primary)' }}
      >
        {entry.short}
      </span>
    </div>
  );
};

interface SupportingTechBadgeProps {
  brand: TechBrandId;
  tone: PastelTone;
  lang?: Lang;
}

/**
 * Interactive supporting technology chip with subtle lift + contextual engineering tooltip.
 */
export const SupportingTechBadge: React.FC<SupportingTechBadgeProps> = ({
  brand,
  tone,
  lang = 'en',
}) => {
  const entry = ICON_MAP[brand];
  const note = entry.note[lang];
  return (
    <div
      title={`${entry.short} — ${note}`}
      className="group relative inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border btn-tactile cursor-default"
      style={{
        backgroundColor: 'var(--surface-elevated)',
        borderColor: 'var(--border-hairline)',
        color: 'var(--ink-primary)',
      }}
    >
      <span
        className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
        style={{
          backgroundColor: `var(--pastel-${tone})`,
          color: `var(--pastel-${tone}-ink)`,
        }}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="w-3.5 h-3.5 fill-current">
          <path d={entry.icon.path} />
        </svg>
      </span>
      <span className="font-mono-tech text-[11px] font-medium">{entry.short}</span>

      {/* Quiet contextual tooltip on hover */}
      <span
        role="tooltip"
        className="pointer-events-none opacity-0 group-hover:opacity-100 absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 rounded-lg border text-[11px] leading-snug whitespace-nowrap z-30 shadow-md"
        style={{
          backgroundColor: 'var(--accent-primary)',
          color: 'var(--accent-primary-ink)',
          borderColor: 'var(--border-strong)',
          transition: 'opacity 180ms var(--ease-snap)',
        }}
      >
        {note}
      </span>
    </div>
  );
};
