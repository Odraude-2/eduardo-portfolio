import React, { useRef } from 'react';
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
import type { PastelTone } from '../data/site';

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

const ICON_MAP: Record<TechBrandId, { icon: SimpleIcon; short: string }> = {
  proxmox: { icon: siProxmox, short: 'Proxmox VE' },
  vmware: { icon: siVmware, short: 'VMware ESXi' },
  linux: { icon: siLinux, short: 'Linux' },
  debian: { icon: siDebian, short: 'Debian' },
  arch: { icon: siArchlinux, short: 'Arch Linux' },
  nixos: { icon: siNixos, short: 'NixOS' },
  cisco: { icon: siCisco, short: 'Cisco' },
  mikrotik: { icon: siMikrotik, short: 'MikroTik' },
  opnsense: { icon: siOpnsense, short: 'OPNsense' },
  wireguard: { icon: siWireguard, short: 'WireGuard' },
  nvidia: { icon: siNvidia, short: 'NVIDIA DGX' },
  docker: { icon: siDocker, short: 'Docker' },
  kubernetes: { icon: siKubernetes, short: 'Kubernetes' },
  prometheus: { icon: siPrometheus, short: 'Prometheus' },
  grafana: { icon: siGrafana, short: 'Grafana' },
  cypress: { icon: siCypress, short: 'Cypress' },
  vue: { icon: siVuedotjs, short: 'Vue.js' },
  node: { icon: siNodedotjs, short: 'Node.js' },
  postgres: { icon: siPostgresql, short: 'PostgreSQL' },
  rust: { icon: siRust, short: 'Rust' },
  go: { icon: siGo, short: 'Go' },
  python: { icon: siPython, short: 'Python' },
  postman: { icon: siPostman, short: 'Postman' },
  tailscale: { icon: siTailscale, short: 'Tailscale' },
  cloudflare: { icon: siCloudflare, short: 'Cloudflare' },
  alpine: { icon: siAlpinelinux, short: 'Alpine' },
  mqtt: { icon: siMqtt, short: 'MQTT' },
  github: { icon: siGithub, short: 'GitHub' },
};

interface FeaturedTech3DProps {
  brand: TechBrandId;
  tone: PastelTone;
  rotateDir?: 1 | -1;
  size?: 'lg' | 'md';
}

/**
 * True multi-layered CSS 3D extruded emblem (preserve-3d depth slices + specular bevel + floor shadow).
 * Selected flagship logos perform sculptural 3D rotateY/rotateX motion driven by GSAP ScrollTrigger,
 * plus live physical 3D tilt on pointer hover.
 */
export const FeaturedTech3D: React.FC<FeaturedTech3DProps> = ({
  brand,
  tone,
  rotateDir = 1,
  size = 'lg',
}) => {
  const entry = ICON_MAP[brand];
  const tiltRef = useRef<HTMLDivElement | null>(null);

  const dims =
    size === 'lg'
      ? { wrap: 'w-[104px] h-[104px] sm:w-[118px] sm:h-[118px]', icon: 'w-11 h-11 sm:w-12 sm:h-12' }
      : { wrap: 'w-[86px] h-[86px] sm:w-[96px] sm:h-[96px]', icon: 'w-9 h-9 sm:w-10 sm:h-10' };

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `rotateY(${(nx * 26).toFixed(1)}deg) rotateX(${(-ny * 26).toFixed(1)}deg)`;
  };

  const handleLeave = () => {
    if (tiltRef.current) {
      tiltRef.current.style.transform = 'rotateY(0deg) rotateX(0deg)';
    }
  };

  // 5 depth extrusion slices give genuine 3D solid plaque thickness when rotated in Y/X
  const depthSlices = [-2, -4, -6, -8, -10];

  return (
    <div
      className="flex flex-col items-center gap-3 select-none"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      <div
        className={`relative ${dims.wrap}`}
        style={{ perspective: '760px', perspectiveOrigin: '50% 50%' }}
      >
        {/* Interactive hover tilt wrapper */}
        <div
          ref={tiltRef}
          className="w-full h-full"
          style={{
            transformStyle: 'preserve-3d',
            transition: 'transform 260ms var(--ease-snap)',
          }}
        >
          {/* Scroll-driven 3D turning plaque (targeted by GSAP ScrollTrigger) */}
          <div
            data-rot-3d={String(rotateDir)}
            className="scroll-rot-3d relative w-full h-full will-change-transform"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Extruded 3D thickness layers */}
            {depthSlices.map((z, idx) => (
              <div
                key={z}
                aria-hidden="true"
                className="absolute inset-0 rounded-[24px] border"
                style={{
                  transform: `translateZ(${z}px)`,
                  backgroundColor: `var(--pastel-${tone}-ink)`,
                  opacity: idx === depthSlices.length - 1 ? 0.34 : 0.2,
                  borderColor: 'var(--border-strong)',
                }}
              />
            ))}

            {/* Back face (visible if rotated past 90deg) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[24px] border flex items-center justify-center"
              style={{
                transform: 'translateZ(-11px) rotateY(180deg)',
                backgroundColor: `var(--pastel-${tone})`,
                borderColor: 'var(--border-strong)',
                color: `var(--pastel-${tone}-ink)`,
                backfaceVisibility: 'hidden',
              }}
            >
              <svg viewBox="0 0 24 24" className={`${dims.icon} fill-current opacity-85`}>
                <path d={entry.icon.path} />
              </svg>
            </div>

            {/* Front sculpted face with soft clay bevel highlight */}
            <div
              className="absolute inset-0 rounded-[24px] border flex items-center justify-center overflow-hidden"
              style={{
                transform: 'translateZ(1px)',
                backgroundColor: `var(--pastel-${tone})`,
                borderColor: 'var(--border-strong)',
                color: `var(--pastel-${tone}-ink)`,
                boxShadow: 'inset 0 2px 3px rgba(255,255,255,0.55), inset 0 -4px 8px rgba(14,17,24,0.08)',
                backfaceVisibility: 'hidden',
              }}
            >
              {/* Subtle angled specular sheen */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(255,255,255,0.44) 0%, rgba(255,255,255,0.06) 46%, rgba(14,17,24,0.06) 100%)',
                }}
              />
              {/* Floating raised brand SVG popped forward in Z */}
              <svg
                viewBox="0 0 24 24"
                role="img"
                aria-label={entry.short}
                className={`relative z-10 ${dims.icon} fill-current`}
                style={{
                  transform: 'translateZ(8px)',
                  filter: 'drop-shadow(0 4px 6px rgba(14, 17, 24, 0.14))',
                }}
              >
                <path d={entry.icon.path} />
              </svg>
            </div>
          </div>
        </div>

        {/* Grounded contact shadow beneath the 3D plaque */}
        <div
          aria-hidden="true"
          className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-[72%] h-3 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(14,17,24,0.20) 0%, transparent 72%)',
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
}

/**
 * Calm, grounded supporting technology chip (does NOT spin — creates visual hierarchy
 * so the featured 3D emblems clearly stand out).
 */
export const SupportingTechBadge: React.FC<SupportingTechBadgeProps> = ({ brand, tone }) => {
  const entry = ICON_MAP[brand];
  return (
    <div
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border"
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
    </div>
  );
};
