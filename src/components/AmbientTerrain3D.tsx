import React, { useEffect, useRef } from 'react';
import { getThemePreset, type ThemeId } from '../data/themes';

interface AmbientTerrain3DProps {
  themeId: ThemeId;
  density: number; // 0..1
  motionAmp: number; // 0.3..1.8
  scrollProgressRef: React.MutableRefObject<number>;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(e0: number, e1: number, x: number): number {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const n = parseInt(full, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgba(hex: string, alpha: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
}

/**
 * Full-site persistent 3D perspective terrain / wireframe architecture mesh.
 * Smoothly evolves across 4 scroll chapters:
 *   0.00–0.25 (Hero): Sweeping 3D pastel topographic wave ridges
 *   0.25–0.55 (SysAdmin & Networks): Isometric 3D architectural lattice + rising rack nodes & packet pulses
 *   0.55–0.80 (On-Premise AI & Clinical IoT): Deep harmonic tensor wave field
 *   0.80–1.00 (Full-Stack, OSS & Lab): Calm horizon circuit grid with concentric cursor ripples
 */
export const AmbientTerrain3D: React.FC<AmbientTerrain3DProps> = ({
  themeId,
  density,
  motionAmp,
  scrollProgressRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(themeId);
  const densityRef = useRef(density);
  const ampRef = useRef(motionAmp);

  useEffect(() => {
    themeRef.current = themeId;
  }, [themeId]);
  useEffect(() => {
    densityRef.current = density;
  }, [density]);
  useEffect(() => {
    ampRef.current = motionAmp;
  }, [motionAmp]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: 0, y: 0 };
    const smoothPtr = { x: 0, y: 0 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      pointer.y = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let rafId = 0;
    let time = 0;
    let smoothScroll = 0;
    let last = performance.now();

    const draw = (now: number) => {
      rafId = requestAnimationFrame(draw);
      if (document.hidden) {
        last = now;
        return;
      }

      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reducedMotion) {
        time += dt * (0.48 + ampRef.current * 0.3);
      }

      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      smoothPtr.x = lerp(smoothPtr.x, pointer.x, 0.06);
      smoothPtr.y = lerp(smoothPtr.y, pointer.y, 0.06);
      smoothScroll = lerp(smoothScroll, scrollProgressRef.current, 0.07);

      const preset = getThemePreset(themeRef.current);
      const amp = ampRef.current;
      const isDark = preset.isDark;

      // Chapter morph weights (continuous across the entire scroll)
      const wInfra = smoothstep(0.14, 0.34, smoothScroll) * (1 - smoothstep(0.48, 0.64, smoothScroll));
      const wTensor = smoothstep(0.44, 0.62, smoothScroll) * (1 - smoothstep(0.76, 0.9, smoothScroll));
      const wLab = smoothstep(0.74, 0.92, smoothScroll);
      const wHero = Math.max(0, 1 - wInfra - wTensor - wLab);

      // Dynamic 3D camera rig orbiting gently with scroll + pointer parallax
      const pitch =
        lerp(0.54, 0.72, wInfra) +
        wTensor * 0.14 -
        wLab * 0.16 +
        smoothPtr.y * 0.08;
      const yaw =
        Math.sin(smoothScroll * Math.PI * 1.6) * 0.42 +
        smoothPtr.x * 0.14 +
        (wInfra * 0.28 - wTensor * 0.22);

      const cosX = Math.cos(pitch);
      const sinX = Math.sin(pitch);
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);

      const cols = Math.round(14 + densityRef.current * 10);
      const rows = Math.round(11 + densityRef.current * 7);
      const spanX = 18.5;
      const spanZ = 15.5;
      const fov = Math.min(w, h) * 0.92;
      const camZ = 12.6;
      const horizonY = h * lerp(0.62, 0.54, smoothScroll);

      // Project a 3D world point (x, y, z) to 2D viewport coordinates
      const project = (x: number, y: number, z: number) => {
        // Yaw around Y
        const x1 = x * cosY + z * sinY;
        const z1 = -x * sinY + z * cosY;
        // Pitch around X
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const depth = Math.max(1.5, camZ + z2);
        const scale = fov / depth;
        return {
          sx: w * 0.5 + x1 * scale,
          sy: horizonY - y2 * scale,
          depth,
          yVal: y,
        };
      };

      // Build 3D heightfield vertices combining all 4 chapter wave morphologies
      const grid: { sx: number; sy: number; depth: number; yVal: number; gx: number; gz: number }[][] = [];
      const cursorWX = smoothPtr.x * 6.5;
      const cursorWZ = smoothPtr.y * 5.0;

      for (let r = 0; r <= rows; r++) {
        const rowPts: { sx: number; sy: number; depth: number; yVal: number; gx: number; gz: number }[] = [];
        const vz = (r / rows - 0.5) * spanZ;

        for (let c = 0; c <= cols; c++) {
          const vx = (c / cols - 0.5) * spanX;
          const distCursor = Math.hypot(vx - cursorWX, vz - cursorWZ);
          const cursorWave = Math.exp(-(distCursor * distCursor) / 10.5) * 1.15 * amp;

          // 1. Hero sweeping topographic wave
          const hHero =
            (Math.sin(vx * 0.48 + time * 0.9) * Math.cos(vz * 0.42 - time * 0.65) * 1.15 +
              Math.sin((vx + vz) * 0.34 - time * 0.55) * 0.6) *
            amp;

          // 2. SysAdmin / Networking quantized terraced rack steps
          const rawStep = Math.sin(vx * 0.55 + time * 0.45) * Math.cos(vz * 0.55 - time * 0.35);
          const hInfra = Math.round(rawStep * 3) * 0.34 * amp;

          // 3. Tensor / On-Premise AI resonant radial interference
          const rad = Math.hypot(vx * 0.7, vz * 0.7);
          const hTensor =
            (Math.cos(rad * 1.15 - time * 1.45) * Math.exp(-rad * 0.08) * 1.55 +
              Math.sin(vx * 0.65 - vz * 0.65 + time) * 0.45) *
            amp;

          // 4. Lab / Horizon calm concentric circuit ripples
          const hLab =
            Math.sin(distCursor * 1.2 - time * 1.1) * Math.exp(-distCursor * 0.18) * 0.85 * amp +
            Math.sin(vx * 0.3 + time * 0.4) * 0.25 * amp;

          const y = hHero * wHero + hInfra * wInfra + hTensor * wTensor + hLab * wLab + cursorWave;
          const p = project(vx, y, vz);
          rowPts.push({ ...p, gx: vx, gz: vz });
        }
        grid.push(rowPts);
      }

      // Chapter pastel palette selection for ribbons & wire lines
      const primaryWash =
        wTensor > 0.35
          ? preset.three.blockColors[1]
          : wInfra > 0.35
          ? preset.three.blockColors[2]
          : wLab > 0.35
          ? preset.three.blockColors[3]
          : preset.three.blobColor;

      const secondaryWash =
        wTensor > 0.35
          ? preset.three.blockColors[0]
          : preset.three.blockColors[1];

      const wireHex = preset.three.wireColor;
      const accentHex = preset.three.accentGlow;

      // Soft translucent pastel facet wash on select bands (gives unmistakable 3D surface volume!)
      const facetAlphaBase = isDark ? 0.065 : 0.14;
      for (let r = 0; r < rows; r++) {
        const depthFade = 1 - r / (rows + 1);
        const bandColor = r % 2 === 0 ? primaryWash : secondaryWash;
        for (let c = 0; c < cols; c++) {
          const p00 = grid[r][c];
          const p10 = grid[r][c + 1];
          const p11 = grid[r + 1][c + 1];
          const p01 = grid[r + 1][c];
          const avgY = (p00.yVal + p10.yVal + p11.yVal + p01.yVal) * 0.25;
          if (avgY < -0.15) continue;
          const lift = clamp01((avgY + 0.15) / 1.9);
          ctx.beginPath();
          ctx.moveTo(p00.sx, p00.sy);
          ctx.lineTo(p10.sx, p10.sy);
          ctx.lineTo(p11.sx, p11.sy);
          ctx.lineTo(p01.sx, p01.sy);
          ctx.closePath();
          ctx.fillStyle = rgba(bandColor, facetAlphaBase * lift * (0.45 + 0.55 * depthFade));
          ctx.fill();
        }
      }

      // Draw crisp 3D perspective latitude curves (X lines)
      const lineAlpha = isDark ? 0.22 : 0.2;
      for (let r = 0; r <= rows; r++) {
        const depthFade = 0.28 + 0.72 * (r / rows);
        ctx.beginPath();
        for (let c = 0; c <= cols; c++) {
          const pt = grid[r][c];
          if (c === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        }
        ctx.strokeStyle = rgba(r % 3 === 0 ? accentHex : wireHex, lineAlpha * depthFade);
        ctx.lineWidth = r % 3 === 0 ? 1.25 : 0.85;
        ctx.stroke();
      }

      // Draw crisp 3D perspective longitude curves (Z lines)
      for (let c = 0; c <= cols; c++) {
        const centerFade = 1 - Math.abs(c / cols - 0.5) * 0.85;
        ctx.beginPath();
        for (let r = 0; r <= rows; r++) {
          const pt = grid[r][c];
          if (r === 0) ctx.moveTo(pt.sx, pt.sy);
          else ctx.lineTo(pt.sx, pt.sy);
        }
        ctx.strokeStyle = rgba(wireHex, lineAlpha * 0.72 * centerFade);
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }

      // 3D Elevation Data Pins / Signal Pulses traveling across the lattice
      const pulseCol = Math.floor(((time * 2.2) % cols + cols) % cols);
      for (let r = 1; r < rows; r += 2) {
        for (let c = 1; c < cols; c += 3) {
          const pt = grid[r][c];
          const isPulse = c === pulseCol || (c + 1) % cols === pulseCol;
          if (!isPulse && pt.yVal < 0.75) continue;

          // Subtle vertical stem during SysAdmin & Tensor phases
          if (wInfra + wTensor > 0.2 && pt.yVal > 0.35) {
            const base = project(pt.gx, pt.yVal - 0.55 * (wInfra + wTensor), pt.gz);
            ctx.beginPath();
            ctx.moveTo(base.sx, base.sy);
            ctx.lineTo(pt.sx, pt.sy);
            ctx.strokeStyle = rgba(accentHex, isDark ? 0.34 : 0.28);
            ctx.lineWidth = 1;
            ctx.stroke();
          }

          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, isPulse ? 2.6 : 1.7, 0, Math.PI * 2);
          ctx.fillStyle = rgba(isPulse ? accentHex : wireHex, isPulse ? 0.65 : 0.35);
          ctx.fill();
        }
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, [scrollProgressRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="three-stage-layer fixed inset-0 z-0 w-full h-full pointer-events-none select-none"
    />
  );
};
