import React, { useEffect, useRef } from 'react';
import { getThemePreset, type ThemeId } from '../data/themes';
import type { PastelTone } from '../data/site';

export type SceneChapter =
  | 'hero'
  | 'sysadmin'
  | 'network'
  | 'ai'
  | 'iot'
  | 'fullstack'
  | 'lab';

export interface TerrainPulse {
  time: number;
  tone: PastelTone;
}

interface AmbientTerrain3DProps {
  themeId: ThemeId;
  density: number; // 0..1
  motionAmp: number; // 0.3..1.8
  activeChapter: SceneChapter;
  activeTone: PastelTone | null;
  scrollProgressRef: React.MutableRefObject<number>;
  pulseRef: React.MutableRefObject<TerrainPulse | null>;
}

const CHAPTER_LIST: SceneChapter[] = [
  'hero',
  'sysadmin',
  'network',
  'ai',
  'iot',
  'fullstack',
  'lab',
];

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

function mixRgb(a: [number, number, number], b: [number, number, number], t: number): [number, number, number] {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

function shadeRgb(rgb: [number, number, number], mult: number, alpha: number): string {
  const r = Math.max(0, Math.min(255, Math.round(rgb[0] * mult)));
  const g = Math.max(0, Math.min(255, Math.round(rgb[1] * mult)));
  const b = Math.max(0, Math.min(255, Math.round(rgb[2] * mult)));
  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
}

const TONE_HEX_LIGHT: Record<PastelTone, string> = {
  sky: '#B8D6FA',
  mint: '#B3E3C8',
  peach: '#F5C4AB',
  butter: '#F2DE96',
};

const TONE_HEX_DARK: Record<PastelTone, string> = {
  sky: '#6EA8E8',
  mint: '#66C79B',
  peach: '#E59B78',
  butter: '#DFC56E',
};

const CHAPTER_TONE: Record<SceneChapter, PastelTone> = {
  hero: 'sky',
  sysadmin: 'sky',
  network: 'peach',
  ai: 'mint',
  iot: 'butter',
  fullstack: 'sky',
  lab: 'peach',
};

/**
 * Pure, clean 3D perspective architectural terrain (Camino B base):
 * - True 3D directional facet normal lighting coupled to the live cursor light
 * - Smooth horizon depth fog receding into the paper surface
 * - Scroll-choreographed camera flights & wave morphology shifts per chapter
 * - Luminous packet pulses & radial ripples on milestone activation
 * - ZERO distracting amorphous primitive boxes behind cards (clean stage ready for real .glb models)
 */
export const AmbientTerrain3D: React.FC<AmbientTerrain3DProps> = ({
  themeId,
  density,
  motionAmp,
  activeChapter,
  activeTone,
  scrollProgressRef,
  pulseRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(themeId);
  const densityRef = useRef(density);
  const ampRef = useRef(motionAmp);
  const chapterRef = useRef<SceneChapter>(activeChapter);
  const toneRef = useRef<PastelTone | null>(activeTone);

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
    chapterRef.current = activeChapter;
  }, [activeChapter]);
  useEffect(() => {
    toneRef.current = activeTone;
  }, [activeTone]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: 0, y: 0 };
    const smoothPtr = { x: 0, y: 0 };

    const chapterWeights: Record<SceneChapter, number> = {
      hero: 1,
      sysadmin: 0,
      network: 0,
      ai: 0,
      iot: 0,
      fullstack: 0,
      lab: 0,
    };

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
    let smoothTintRgb: [number, number, number] = hexToRgb(TONE_HEX_LIGHT.sky);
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
        time += dt * (0.5 + ampRef.current * 0.34);
      }

      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      smoothPtr.x = lerp(smoothPtr.x, pointer.x, 0.065);
      smoothPtr.y = lerp(smoothPtr.y, pointer.y, 0.065);
      smoothScroll = lerp(smoothScroll, scrollProgressRef.current, 0.065);

      const activeCh = chapterRef.current;
      for (const ch of CHAPTER_LIST) {
        chapterWeights[ch] = lerp(chapterWeights[ch], ch === activeCh ? 1 : 0, 0.07);
      }

      const preset = getThemePreset(themeRef.current);
      const amp = ampRef.current;
      const isDark = preset.isDark;

      const paletteTable = isDark ? TONE_HEX_DARK : TONE_HEX_LIGHT;
      const desiredTone = toneRef.current ?? CHAPTER_TONE[activeCh];
      smoothTintRgb = mixRgb(smoothTintRgb, hexToRgb(paletteTable[desiredTone]), 0.06);

      const wireRgb = hexToRgb(preset.three.wireColor);
      const accentRgb = hexToRgb(preset.three.accentGlow);

      // Soft cursor-coupled ambient studio glow
      const glowX = w * (0.5 + smoothPtr.x * 0.25);
      const glowY = h * (0.46 + smoothPtr.y * 0.2);
      const atmosGrad = ctx.createRadialGradient(glowX, glowY, 12, glowX, glowY, Math.max(w, h) * 0.65);
      atmosGrad.addColorStop(0, shadeRgb(smoothTintRgb, 1.0, isDark ? 0.11 : 0.16));
      atmosGrad.addColorStop(0.55, shadeRgb(smoothTintRgb, 1.0, isDark ? 0.03 : 0.05));
      atmosGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = atmosGrad;
      ctx.fillRect(0, 0, w, h);

      // Smooth 3D Camera Flight across chapters
      const wHero = chapterWeights.hero;
      const wSys = chapterWeights.sysadmin + chapterWeights.network;
      const wAi = chapterWeights.ai + chapterWeights.iot;
      const wDev = chapterWeights.fullstack + chapterWeights.lab;

      const pitch =
        wHero * 0.56 +
        wSys * 0.72 +
        wAi * 0.45 +
        wDev * 0.76 +
        smoothPtr.y * 0.08;
      const yaw =
        wHero * -0.14 +
        chapterWeights.sysadmin * 0.42 +
        chapterWeights.network * -0.36 +
        chapterWeights.ai * 0.26 +
        chapterWeights.iot * -0.24 +
        chapterWeights.fullstack * 0.3 +
        chapterWeights.lab * -0.14 +
        Math.sin(smoothScroll * Math.PI * 2) * 0.1 +
        smoothPtr.x * 0.16;
      const camZ =
        wHero * 12.2 +
        wSys * 11.4 +
        wAi * 10.4 +
        wDev * 12.2;
      const horizonY = h * (wHero * 0.62 + wSys * 0.58 + wAi * 0.58 + wDev * 0.55);

      const cosX = Math.cos(pitch);
      const sinX = Math.sin(pitch);
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);

      // Unified Cursor Light Direction Vector
      let lx = smoothPtr.x * 0.8 + 0.35;
      let ly = 0.85;
      let lz = -smoothPtr.y * 0.7 + 0.45;
      const lLen = Math.hypot(lx, ly, lz) || 1;
      lx /= lLen;
      ly /= lLen;
      lz /= lLen;

      // Radial wave pulse on milestone crossing or 3D emblem spin
      const pulse = pulseRef.current;
      const pulseAge = pulse ? (now - pulse.time) / 1000 : 99;
      const pulseRadius = pulseAge * 7.8;
      const pulseStrength = pulseAge < 2.2 ? Math.exp(-pulseAge * 1.4) : 0;

      const cols = Math.round(16 + densityRef.current * 10);
      const rows = Math.round(12 + densityRef.current * 8);
      const spanX = 20.5;
      const spanZ = 16.5;
      const fov = Math.min(w, h) * 0.98;

      const project = (x: number, y: number, z: number) => {
        const x1 = x * cosY + z * sinY;
        const z1 = -x * sinY + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const depth = Math.max(1.5, camZ + z2);
        const scale = fov / depth;
        return {
          sx: w * 0.5 + x1 * scale,
          sy: horizonY - y2 * scale,
          wx: x,
          wy: y,
          wz: z,
        };
      };

      const cursorWX = smoothPtr.x * 7.0;
      const cursorWZ = smoothPtr.y * 5.2;

      type Vertex = { sx: number; sy: number; wx: number; wy: number; wz: number };
      const grid: Vertex[][] = [];

      for (let r = 0; r <= rows; r++) {
        const rowPts: Vertex[] = [];
        const vz = (r / rows - 0.5) * spanZ;
        for (let c = 0; c <= cols; c++) {
          const vx = (c / cols - 0.5) * spanX;
          const distCursor = Math.hypot(vx - cursorWX, vz - cursorWZ);
          const cursorLift = Math.exp(-(distCursor * distCursor) / 11.5) * 1.25 * amp;

          const distOrigin = Math.hypot(vx, vz);
          const ringDelta = distOrigin - pulseRadius;
          const pulseWave =
            pulseStrength > 0.01
              ? Math.exp(-(ringDelta * ringDelta) / 2.2) * 1.45 * pulseStrength * amp
              : 0;

          const hHero =
            (Math.sin(vx * 0.45 + time * 0.85) * Math.cos(vz * 0.4 - time * 0.6) * 1.3 +
              Math.sin((vx + vz) * 0.32 - time * 0.5) * 0.68) *
            amp;
          const stepRaw = Math.sin(vx * 0.5 + time * 0.4) * Math.cos(vz * 0.5 - time * 0.3);
          const hSys = Math.round(stepRaw * 3) * 0.34 * amp;
          const rad = Math.hypot(vx * 0.65, vz * 0.65);
          const hAi =
            (Math.cos(rad * 1.2 - time * 1.55) * Math.exp(-rad * 0.065) * 1.75 +
              Math.sin(vx * 0.6 - vz * 0.6 + time) * 0.45) *
            amp;
          const hDev =
            Math.sin(distCursor * 1.25 - time * 1.1) * Math.exp(-distCursor * 0.17) * 0.9 * amp +
            Math.sin(vx * 0.28 + time * 0.35) * 0.22 * amp;

          const y = hHero * wHero + hSys * wSys + hAi * wAi + hDev * wDev + cursorLift + pulseWave - 0.65;
          rowPts.push(project(vx, y, vz));
        }
        grid.push(rowPts);
      }

      // Directionally lit 3D terrain quads with smooth 4-edge viewport fade (zero hard polygon seams!)
      const baseAlpha = isDark ? 0.24 : 0.32;
      for (let r = 0; r < rows; r++) {
        const vNorm = (r + 0.5) / rows;
        const edgeZ = smoothstep(0.0, 0.28, vNorm) * smoothstep(0.0, 0.26, 1 - vNorm);
        if (edgeZ < 0.02) continue;

        for (let c = 0; c < cols; c++) {
          const uNorm = (c + 0.5) / cols;
          const edgeX = smoothstep(0.0, 0.22, uNorm) * smoothstep(0.0, 0.22, 1 - uNorm);
          const fog = edgeZ * edgeX;
          if (fog < 0.02) continue;
          const p00 = grid[r][c];
          const p10 = grid[r][c + 1];
          const p11 = grid[r + 1][c + 1];
          const p01 = grid[r + 1][c];

          const ux = p10.wx - p00.wx;
          const uy = p10.wy - p00.wy;
          const uz = p10.wz - p00.wz;
          const vx = p01.wx - p00.wx;
          const vy = p01.wy - p00.wy;
          const vz = p01.wz - p00.wz;

          let nx = uy * vz - uz * vy;
          let ny = uz * vx - ux * vz;
          let nz = ux * vy - uy * vx;
          const nLen = Math.hypot(nx, ny, nz) || 1;
          nx /= nLen;
          ny /= nLen;
          nz /= nLen;
          if (ny < 0) {
            nx = -nx;
            ny = -ny;
            nz = -nz;
          }

          const ndotl = clamp01(nx * lx + ny * ly + nz * lz);
          const avgY = (p00.wy + p10.wy + p11.wy + p01.wy) * 0.25;
          const heightFactor = clamp01((avgY + 1.8) / 3.0);

          ctx.beginPath();
          ctx.moveTo(p00.sx, p00.sy);
          ctx.lineTo(p10.sx, p10.sy);
          ctx.lineTo(p11.sx, p11.sy);
          ctx.lineTo(p01.sx, p01.sy);
          ctx.closePath();

          const shadeMult = isDark ? 0.55 + ndotl * 0.72 : 0.85 + ndotl * 0.26;
          ctx.fillStyle = shadeRgb(smoothTintRgb, shadeMult, baseAlpha * fog * (0.36 + 0.64 * heightFactor));
          ctx.fill();
          ctx.strokeStyle = shadeRgb(wireRgb, 1, (isDark ? 0.22 : 0.16) * fog);
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }

      // Luminous packet pulses gliding cleanly along orthogonal terrain lanes
      const packetPhase = (time * 0.42) % 1;
      for (let lane = 2; lane < rows; lane += 3) {
        const fog = smoothstep(0.0, 0.3, lane / rows);
        const colFloat = ((packetPhase + lane * 0.23) % 1) * (cols - 1);
        const c0 = Math.floor(colFloat);
        const f = colFloat - c0;
        const aPt = grid[lane][c0];
        const bPt = grid[lane][Math.min(cols, c0 + 1)];
        const px = lerp(aPt.sx, bPt.sx, f);
        const py = lerp(aPt.sy, bPt.sy, f);

        ctx.beginPath();
        ctx.arc(px, py, 2.8, 0, Math.PI * 2);
        ctx.fillStyle = shadeRgb(accentRgb, 1.0, 0.72 * fog);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(px, py, 7.0, 0, Math.PI * 2);
        ctx.fillStyle = shadeRgb(accentRgb, 1.0, 0.14 * fog);
        ctx.fill();
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
    };
  }, [scrollProgressRef, pulseRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="three-stage-layer fixed inset-0 z-0 w-full h-full pointer-events-none select-none"
      style={{
        maskImage: 'radial-gradient(ellipse 86% 80% at 50% 54%, black 52%, transparent 98%)',
        WebkitMaskImage: 'radial-gradient(ellipse 86% 80% at 50% 54%, black 52%, transparent 98%)',
      }}
    />
  );
};
