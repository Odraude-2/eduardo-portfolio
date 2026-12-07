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
import type { PastelTone } from '../data/site';
import { emblemRegistry, type EmblemShape } from '../lib/emblemRegistry';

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

const ICON_MAP: Record<TechBrandId, { icon: SimpleIcon; short: string; defaultShape: EmblemShape }> = {
  proxmox: { icon: siProxmox, short: 'Proxmox VE', defaultShape: 'rack' },
  vmware: { icon: siVmware, short: 'VMware ESXi', defaultShape: 'rack' },
  linux: { icon: siLinux, short: 'Linux', defaultShape: 'tile' },
  debian: { icon: siDebian, short: 'Debian', defaultShape: 'tile' },
  arch: { icon: siArchlinux, short: 'Arch Linux', defaultShape: 'tile' },
  nixos: { icon: siNixos, short: 'NixOS', defaultShape: 'tile' },
  cisco: { icon: siCisco, short: 'Cisco', defaultShape: 'shield' },
  mikrotik: { icon: siMikrotik, short: 'MikroTik', defaultShape: 'shield' },
  opnsense: { icon: siOpnsense, short: 'OPNsense', defaultShape: 'shield' },
  wireguard: { icon: siWireguard, short: 'WireGuard', defaultShape: 'shield' },
  nvidia: { icon: siNvidia, short: 'NVIDIA DGX', defaultShape: 'chip' },
  docker: { icon: siDocker, short: 'Docker', defaultShape: 'chip' },
  kubernetes: { icon: siKubernetes, short: 'Kubernetes', defaultShape: 'hex' },
  prometheus: { icon: siPrometheus, short: 'Prometheus', defaultShape: 'hex' },
  grafana: { icon: siGrafana, short: 'Grafana', defaultShape: 'hex' },
  cypress: { icon: siCypress, short: 'Cypress', defaultShape: 'tile' },
  vue: { icon: siVuedotjs, short: 'Vue.js', defaultShape: 'tile' },
  node: { icon: siNodedotjs, short: 'Node.js', defaultShape: 'tile' },
  postgres: { icon: siPostgresql, short: 'PostgreSQL', defaultShape: 'tile' },
  rust: { icon: siRust, short: 'Rust', defaultShape: 'tile' },
  go: { icon: siGo, short: 'Go', defaultShape: 'tile' },
  python: { icon: siPython, short: 'Python', defaultShape: 'tile' },
  postman: { icon: siPostman, short: 'Postman', defaultShape: 'tile' },
  tailscale: { icon: siTailscale, short: 'Tailscale', defaultShape: 'keycap' },
  cloudflare: { icon: siCloudflare, short: 'Cloudflare', defaultShape: 'shield' },
  alpine: { icon: siAlpinelinux, short: 'Alpine', defaultShape: 'tile' },
  mqtt: { icon: siMqtt, short: 'MQTT', defaultShape: 'hex' },
  github: { icon: siGithub, short: 'GitHub', defaultShape: 'keycap' },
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
 * - On GPU WebGL browsers: renders a real beveled Three.js ExtrudeGeometry sculpture via WebGLLogoLayer.
 * - On non-WebGL browsers: renders a 10-layer domain-shaped 3D plaque with live cursor specular light.
 * - On BOTH engines: supports drag-to-orbit 360° with spring inertia, click-to-spin 360°,
 *   hover tilt, and GSAP scroll-driven 3D rotation!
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

  // Physics state (shared smoothly between CSS 3D fallback & Three.js WebGL scissor layer!)
  const physicsRef = useRef({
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

    const reg = {
      id: reactId,
      el,
      brand,
      tone,
      shape: resolvedShape,
      rotX: 0,
      rotY: 0,
      rotZ: 0,
      hoverBoost: 0,
    };
    emblemRegistry.register(reg);

    let rafId = 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      if (document.hidden) return;

      const p = physicsRef.current;
      // Read GSAP scroll-driven target rotation written via CSS custom props (--scroll-ry, --scroll-rx, --scroll-rz)
      const sry = parseFloat(el.dataset.scrollRy || '0') || 0;
      const srx = parseFloat(el.dataset.scrollRx || '0') || 0;
      const srz = parseFloat(el.dataset.scrollRz || '0') || 0;

      if (!p.isDragging) {
        p.velX *= 0.92;
        p.velY *= 0.92;
        p.dragX += p.velX;
        p.dragY += p.velY;
        // Gently damp X tilt back toward neutral so plaque stays upright after release
        p.dragX *= 0.94;
      }

      const targetBoost = p.isDragging || Math.abs(p.hoverX) > 0.1 || Math.abs(p.hoverY) > 0.1 ? 1 : 0;
      p.hoverBoost += (targetBoost - p.hoverBoost) * 0.12;

      const totalYDeg = reduced ? 0 : sry + p.dragY + p.hoverY;
      const totalXDeg = reduced ? 0 : srx + p.dragX + p.hoverX;
      const totalZDeg = reduced ? 0 : srz;

      // Sync radians into WebGL scissor registry
      reg.rotY = (totalYDeg * Math.PI) / 180;
      reg.rotX = (-totalXDeg * Math.PI) / 180;
      reg.rotZ = (totalZDeg * Math.PI) / 180;
      reg.hoverBoost = p.hoverBoost;

      // Sync CSS 3D fallback plaque transform directly on GPU
      if (plaqueRef.current) {
        plaqueRef.current.style.transform = `rotateY(${totalYDeg.toFixed(2)}deg) rotateX(${totalXDeg.toFixed(
          2
        )}deg) rotateZ(${totalZDeg.toFixed(2)}deg)`;
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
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

    // Dynamic Apple-Card cursor specular highlight
    if (sheenRef.current) {
      sheenRef.current.style.background = `radial-gradient(circle at ${(nx * 100).toFixed(1)}% ${(
        ny * 100
      ).toFixed(1)}%, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0.12) 38%, rgba(14,17,24,0.08) 100%)`;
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
    // Crisp click (< 6px drag) gives a tactile 360° spring spin & fires terrain pulse!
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
        'linear-gradient(135deg, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0.06) 48%, rgba(14,17,24,0.08) 100%)';
    }
  };

  const dims =
    size === 'lg'
      ? { wrap: 'w-[108px] h-[108px] sm:w-[122px] sm:h-[122px]', icon: 'w-11 h-11 sm:w-12 sm:h-12' }
      : { wrap: 'w-[90px] h-[90px] sm:w-[100px] sm:h-[100px]', icon: 'w-9 h-9 sm:w-10 sm:h-10' };

  // 10 dense extruded thickness slices (1.2px apart) remove visible stepping on non-WebGL fallback
  const depthSlices = [-1.2, -2.4, -3.6, -4.8, -6.0, -7.2, -8.4, -9.6, -10.8, -12.0];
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
        {/* Sculpted CSS/SVG 3D plaque (automatically hidden when real Three.js WebGL sculpture is active!) */}
        <div
          ref={plaqueRef}
          className="relative w-full h-full will-change-transform"
          style={{
            transformStyle: 'preserve-3d',
            opacity: webglActive ? 0 : 1,
            transition: 'opacity 220ms var(--ease-snap)',
          }}
        >
          {/* Smooth 10-slice extruded rim */}
          {depthSlices.map((z, idx) => (
            <div
              key={z}
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                transform: `translateZ(${z}px)`,
                borderRadius,
                clipPath,
                backgroundColor: `var(--pastel-${tone}-ink)`,
                opacity: 0.14 + (idx / depthSlices.length) * 0.22,
              }}
            />
          ))}

          {/* Back sculpted face (visible during 360° drag/spin) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 border flex items-center justify-center"
            style={{
              transform: 'translateZ(-12.5px) rotateY(180deg)',
              borderRadius,
              clipPath,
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

          {/* Front sculpted domain-shaped face */}
          <div
            className="absolute inset-0 border flex items-center justify-center overflow-hidden"
            style={{
              transform: 'translateZ(1px)',
              borderRadius,
              clipPath,
              backgroundColor: `var(--pastel-${tone})`,
              borderColor: 'var(--border-strong)',
              color: `var(--pastel-${tone}-ink)`,
              boxShadow:
                'inset 0 2px 4px rgba(255,255,255,0.6), inset 0 -5px 10px rgba(14,17,24,0.10)',
              backfaceVisibility: 'hidden',
            }}
          >
            {/* Dynamic cursor specular light glaze */}
            <div
              ref={sheenRef}
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(135deg, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0.06) 48%, rgba(14,17,24,0.08) 100%)',
              }}
            />

            {/* Domain-specific hardware details (rack vents, chip pins, keycap dish) */}
            {resolvedShape === 'rack' && (
              <>
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 left-3 right-8 h-[2px] rounded-full opacity-30"
                  style={{ backgroundColor: 'currentColor' }}
                />
                <span
                  aria-hidden="true"
                  className="absolute top-2 right-3 w-2 h-2 rounded-full opacity-65"
                  style={{ backgroundColor: 'currentColor' }}
                />
              </>
            )}

            {resolvedShape === 'chip' && (
              <>
                <span
                  aria-hidden="true"
                  className="absolute inset-2 rounded-lg border opacity-25 pointer-events-none"
                  style={{ borderColor: 'currentColor' }}
                />
                <span aria-hidden="true" className="absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full opacity-45" style={{ backgroundColor: 'currentColor' }} />
                <span aria-hidden="true" className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full opacity-45" style={{ backgroundColor: 'currentColor' }} />
                <span aria-hidden="true" className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 rounded-full opacity-45" style={{ backgroundColor: 'currentColor' }} />
                <span aria-hidden="true" className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 rounded-full opacity-45" style={{ backgroundColor: 'currentColor' }} />
              </>
            )}

            {resolvedShape === 'keycap' && (
              <span
                aria-hidden="true"
                className="absolute inset-2.5 rounded-[18px] border opacity-25 pointer-events-none"
                style={{
                  borderColor: 'currentColor',
                  boxShadow: 'inset 0 3px 6px rgba(14,17,24,0.10)',
                }}
              />
            )}

            {/* Raised extruded brand glyph */}
            <svg
              viewBox="0 0 24 24"
              role="img"
              aria-label={entry.short}
              className={`relative z-10 ${dims.icon} fill-current`}
              style={{
                transform: 'translateZ(10px)',
                filter: 'drop-shadow(0 5px 7px rgba(14, 17, 24, 0.16))',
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
            background: 'radial-gradient(ellipse at center, rgba(14,17,24,0.22) 0%, transparent 72%)',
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
 * Calm, grounded supporting technology chip (stays still so the featured 3D objects stand out).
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
