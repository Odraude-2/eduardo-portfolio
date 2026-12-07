import React, { useEffect, useId, useRef, useState } from 'react';
import { Move3d } from 'lucide-react';
import { HARDWARE_MODELS, type HardwareModelId } from '../lib/glbModels';
import { emblemRegistry } from '../lib/emblemRegistry';
import type { Lang, PastelTone } from '../data/site';

interface HardwareModelCardProps {
  modelId: HardwareModelId;
  lang: Lang;
  onInteract?: (tone: PastelTone) => void;
}

/**
 * Interactive 3D Hardware Showcase Window:
 * - On GPU WebGL browsers: renders the live Blender 5.3 Draco-compressed .glb model in Three.js PBR
 *   with 360° drag-to-orbit inertia, scroll rotation, and live Theme Mixer material synchronization!
 * - On non-WebGL browsers (or while .glb decodes): displays the exact Cycles-rendered studio PNG
 *   with smooth 3D hover parallax so it looks museum-grade everywhere!
 */
export const HardwareModelCard: React.FC<HardwareModelCardProps> = ({
  modelId,
  lang,
  onInteract,
}) => {
  const reactId = useId();
  const asset = HARDWARE_MODELS[modelId];
  const slotRef = useRef<HTMLDivElement | null>(null);
  const fallbackImgRef = useRef<HTMLImageElement | null>(null);

  const [webglActive, setWebglActive] = useState(() => emblemRegistry.isWebGLActive());
  const [glbReady, setGlbReady] = useState(false);

  const physicsRef = useRef({
    dragX: 0,
    dragY: 0,
    velX: 0,
    velY: 0,
    hoverBoost: 0,
    isDragging: false,
    movedDist: 0,
    lastX: 0,
    lastY: 0,
  });

  useEffect(() => {
    return emblemRegistry.subscribeWebGL(setWebglActive);
  }, []);

  useEffect(() => {
    const el = slotRef.current;
    if (!el) return;

    const reg = {
      id: `glb-${reactId}`,
      el,
      modelId,
      tone: asset.tone,
      rotX: asset.initialRotX,
      rotY: asset.initialRotY,
      hoverBoost: 0,
      onLoaded: () => setGlbReady(true),
    };
    emblemRegistry.registerModel(reg);

    let rafId = 0;
    let ambient = 0;
    let lastNow = performance.now();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (document.hidden) {
        lastNow = now;
        return;
      }
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      if (!reduced) ambient += dt * 0.22;

      const p = physicsRef.current;
      const scrollRad = ((parseFloat(el.dataset.scrollModelRy || '0') || 0) * Math.PI) / 180;

      if (!p.isDragging) {
        p.velX *= 0.92;
        p.velY *= 0.92;
        p.dragX = Math.max(-0.85, Math.min(0.85, p.dragX + p.velX));
        p.dragY += p.velY;
      }

      reg.rotX = asset.initialRotX + p.dragX;
      reg.rotY = asset.initialRotY + p.dragY + scrollRad + (p.isDragging ? 0 : Math.sin(ambient) * 0.16);
      reg.hoverBoost = p.hoverBoost;
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      emblemRegistry.unregisterModel(`glb-${reactId}`);
    };
  }, [reactId, modelId, asset]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    p.isDragging = true;
    p.movedDist = 0;
    p.lastX = e.clientX;
    p.lastY = e.clientY;
    p.hoverBoost = 1;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;

    if (fallbackImgRef.current && !(webglActive && glbReady)) {
      fallbackImgRef.current.style.transform = `perspective(700px) rotateY(${(nx * 16).toFixed(1)}deg) rotateX(${(-ny * 12).toFixed(1)}deg) scale(1.03)`;
    }

    if (p.isDragging) {
      const dx = e.clientX - p.lastX;
      const dy = e.clientY - p.lastY;
      p.lastX = e.clientX;
      p.lastY = e.clientY;
      p.movedDist += Math.hypot(dx, dy);
      p.velY = dx * 0.011;
      p.velX = dy * 0.008;
      p.dragY += p.velY;
      p.dragX = Math.max(-0.85, Math.min(0.85, p.dragX + p.velX));
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    if (!p.isDragging) return;
    p.isDragging = false;
    p.hoverBoost = 0;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (p.movedDist < 6) {
      p.velY = 0.24;
      onInteract?.(asset.tone);
    }
  };

  const handlePointerLeave = () => {
    physicsRef.current.hoverBoost = 0;
    if (fallbackImgRef.current) {
      fallbackImgRef.current.style.transform = 'perspective(700px) rotateY(0deg) rotateX(0deg) scale(1)';
    }
  };

  const showLiveWebGL = webglActive && glbReady;

  return (
    <div
      className="rounded-2xl border overflow-hidden"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--surface-primary) 72%, transparent)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      {/* Interactive 3D Viewport Window */}
      <div
        ref={slotRef}
        role="button"
        tabIndex={0}
        aria-label={`${asset.label[lang]} 3D model — drag to rotate`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            physicsRef.current.velY = 0.24;
            onInteract?.(asset.tone);
          }
        }}
        className="scroll-model-3d drafting-surface relative w-full h-[210px] sm:h-[235px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none outline-none"
        style={{ touchAction: 'pan-y' }}
      >
        {/* Blender Cycles Studio PNG (renders immediately and stays visible on non-WebGL browsers!) */}
        <img
          ref={fallbackImgRef}
          src={asset.previewPngUrl}
          alt={asset.label[lang]}
          loading="lazy"
          draggable={false}
          className="w-[88%] h-[88%] object-contain pointer-events-none"
          style={{
            opacity: showLiveWebGL ? 0 : 1,
            transition: 'opacity 320ms var(--ease-snap), transform 260ms var(--ease-snap)',
            filter: 'drop-shadow(0 12px 18px rgba(14, 17, 24, 0.14))',
          }}
        />

        {/* Quiet Corner 3D Drag Hint */}
        <span
          className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-mono-tech text-[10px] pointer-events-none"
          style={{
            backgroundColor: 'var(--surface-glass)',
            borderColor: 'var(--border-hairline)',
            color: 'var(--ink-subtle)',
          }}
        >
          <Move3d className="w-3 h-3" />
          <span>{showLiveWebGL ? '3D GLB' : '3D'}</span>
        </span>
      </div>

      {/* Caption Bar */}
      <div
        className="px-4 py-2.5 border-t flex flex-wrap items-center justify-between gap-2"
        style={{
          backgroundColor: 'var(--surface-elevated)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <span className="font-display font-bold text-xs" style={{ color: 'var(--ink-primary)' }}>
          {asset.label[lang]}
        </span>
        <span className="font-mono-tech text-[11px]" style={{ color: 'var(--ink-subtle)' }}>
          {asset.caption[lang]}
        </span>
      </div>
    </div>
  );
};
