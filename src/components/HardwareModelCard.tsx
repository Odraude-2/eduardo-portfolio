import React, { useEffect, useId, useRef, useState } from 'react';
import { Move3d, Box, Crosshair, RotateCcw } from 'lucide-react';
import { HARDWARE_MODELS, type HardwareModelId } from '../lib/glbModels';
import { emblemRegistry, type ModelPhysics, type ModelRegistration } from '../lib/emblemRegistry';
import type { Lang, PastelTone } from '../data/site';

interface HardwareModelCardProps {
  modelId: HardwareModelId;
  lang: Lang;
  onInteract?: (tone: PastelTone) => void;
  frameless?: boolean;
  initialImpulse?: number;
}

/**
 * Interactive 3D Hardware Showcase Stage:
 * - Frameless studio aesthetic (no heavy outer box!)
 * - Centralized rAF physics via emblemRegistry + RoomEnvironment IBL + Blueprint X-Ray
 * - Interactive Inspection Hotspots with smooth camera focus lerp & real engineering specs
 * - Precision dark-lab spotlight halo & exposure calibration in Obsidian mode
 */
export const HardwareModelCard: React.FC<HardwareModelCardProps> = ({
  modelId,
  lang,
  onInteract,
  frameless = false,
  initialImpulse = 0,
}) => {
  const reactId = useId();
  const asset = HARDWARE_MODELS[modelId];
  const slotRef = useRef<HTMLDivElement | null>(null);
  const fallbackImgRef = useRef<HTMLImageElement | null>(null);
  const regRef = useRef<ModelRegistration | null>(null);

  const [webglActive, setWebglActive] = useState(() => emblemRegistry.isWebGLActive());
  const [glbReady, setGlbReady] = useState(false);
  const [wireframe, setWireframe] = useState(false);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);

  const physicsRef = useRef<ModelPhysics>({
    dragX: 0,
    dragY: 0,
    velX: 0,
    velY: initialImpulse,
    hoverBoost: 0,
    isDragging: false,
    movedDist: 0,
    lastX: 0,
    lastY: 0,
    ambient: 0,
    currentZoom: 1,
    targetRotX: null,
    targetRotY: null,
    targetZoom: 1,
  });

  // Reset hotspot & wireframe smoothly if modelId changes (e.g. Hero switcher)
  useEffect(() => {
    setGlbReady(false);
    setActiveHotspotId(null);
    setWireframe(false);
    const p = physicsRef.current;
    p.dragX = 0;
    p.dragY = 0;
    p.velX = 0;
    p.velY = initialImpulse;
    p.targetRotX = null;
    p.targetRotY = null;
    p.targetZoom = 1;
    p.currentZoom = 1;
  }, [modelId, initialImpulse]);

  useEffect(() => {
    return emblemRegistry.subscribeWebGL(setWebglActive);
  }, []);

  useEffect(() => {
    const el = slotRef.current;
    if (!el) return;

    const reg: ModelRegistration = {
      id: `glb-${reactId}-${modelId}`,
      el,
      modelId,
      tone: asset.tone,
      initialRotX: asset.initialRotX,
      initialRotY: asset.initialRotY,
      physics: physicsRef.current,
      rotX: asset.initialRotX,
      rotY: asset.initialRotY,
      zoom: 1,
      hoverBoost: 0,
      wireframe,
      frameless,
      visible: true,
      onLoaded: () => setGlbReady(true),
    };
    regRef.current = reg;
    emblemRegistry.registerModel(reg);

    return () => {
      emblemRegistry.unregisterModel(reg.id);
      regRef.current = null;
    };
  }, [reactId, modelId, asset, frameless]);

  // Sync wireframe toggle directly into active registration
  useEffect(() => {
    if (regRef.current) regRef.current.wireframe = wireframe;
  }, [wireframe]);

  const handleSelectHotspot = (hotspotId: string) => {
    const p = physicsRef.current;
    if (activeHotspotId === hotspotId) {
      setActiveHotspotId(null);
      p.targetRotX = null;
      p.targetRotY = null;
      p.targetZoom = 1;
      return;
    }
    const hs = asset.hotspots.find((h) => h.id === hotspotId);
    if (!hs) return;
    setActiveHotspotId(hotspotId);
    p.targetRotX = hs.rotX;
    p.targetRotY = hs.rotY;
    p.targetZoom = hs.zoom;
    onInteract?.(asset.tone);
  };

  const handleResetView = () => {
    setActiveHotspotId(null);
    setWireframe(false);
    const p = physicsRef.current;
    p.targetRotX = null;
    p.targetRotY = null;
    p.targetZoom = 1;
    p.dragX = 0;
    p.dragY = 0;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    p.isDragging = true;
    p.movedDist = 0;
    p.lastX = e.clientX;
    p.lastY = e.clientY;
    p.hoverBoost = 1;
    // Release hotspot lock on manual drag
    p.targetRotX = null;
    p.targetRotY = null;
    p.targetZoom = 1;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const p = physicsRef.current;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;

    if (fallbackImgRef.current && !(webglActive && glbReady)) {
      const scale = activeHotspotId ? 1.07 : 1.03;
      fallbackImgRef.current.style.transform = `perspective(700px) rotateY(${(nx * 16).toFixed(1)}deg) rotateX(${(-ny * 12).toFixed(1)}deg) scale(${scale})`;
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
      fallbackImgRef.current.style.transform = activeHotspotId
        ? 'perspective(700px) scale(1.05)'
        : 'perspective(700px) rotateY(0deg) rotateX(0deg) scale(1)';
    }
  };

  const showLiveWebGL = webglActive && glbReady;
  const activeHotspot = asset.hotspots.find((h) => h.id === activeHotspotId) ?? null;

  return (
    <div className="relative w-full">
      {/* Interactive Frameless 3D Viewport floating directly over the studio canvas */}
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
        className={`scroll-model-3d relative w-full flex items-center justify-center cursor-grab active:cursor-grabbing select-none outline-none ${
          frameless ? 'h-[310px] sm:h-[375px]' : 'h-[235px] sm:h-[265px]'
        }`}
        style={{
          touchAction: 'pan-y',
          backgroundImage: 'var(--hardware-halo)',
        }}
      >
        {/* Blender Cycles Studio PNG (calibrated seamlessly for both Paper and Obsidian dark lab!) */}
        <img
          ref={fallbackImgRef}
          src={asset.previewPngUrl}
          alt={asset.label[lang]}
          loading={frameless ? 'eager' : 'lazy'}
          draggable={false}
          className={`${frameless ? 'w-[94%] h-[94%]' : 'w-[90%] h-[90%]'} object-contain pointer-events-none relative z-10`}
          style={{
            opacity: showLiveWebGL ? 0 : 1,
            transition: 'opacity 320ms var(--ease-snap), transform 260ms var(--ease-snap), filter 260ms var(--ease-snap)',
            filter: wireframe
              ? 'contrast(1.38) saturate(0.22) sepia(0.2) hue-rotate(178deg) drop-shadow(0 0 14px rgba(100, 175, 255, 0.42))'
              : 'var(--hardware-img-filter)',
          }}
        />

        {/* Top-Right Compact Controls: Blueprint X-Ray toggle + 3D badge */}
        <div
          className="absolute top-2 right-2 z-20 flex items-center gap-1.5"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={() => setWireframe((w) => !w)}
            aria-pressed={wireframe}
            title={lang === 'en' ? 'Toggle Blueprint / Wireframe mode' : 'Alternar vista Blueprint / X-Ray'}
            className="btn-tactile inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-mono-tech text-[10px] font-medium cursor-pointer"
            style={{
              backgroundColor: wireframe ? 'var(--accent-primary)' : 'var(--surface-glass)',
              borderColor: wireframe ? 'var(--accent-primary)' : 'var(--border-hairline)',
              color: wireframe ? 'var(--accent-primary-ink)' : 'var(--ink-secondary)',
            }}
          >
            <Box className="w-3 h-3" />
            <span>{wireframe ? 'X-Ray' : 'Blueprint'}</span>
          </button>

          {(activeHotspotId || wireframe) && (
            <button
              type="button"
              onClick={handleResetView}
              aria-label={lang === 'en' ? 'Reset 3D view' : 'Restablecer vista 3D'}
              className="btn-tactile p-1 rounded-full border cursor-pointer"
              style={{
                backgroundColor: 'var(--surface-glass)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--ink-secondary)',
              }}
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          )}

          <span
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-mono-tech text-[10px] pointer-events-none"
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
      </div>

      {/* Frameless Hairline Inspection Hotspots + Live Spec Readout (no outer card box!) */}
      {!frameless && (
        <div
          className="pt-3 mt-1 border-t space-y-2"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-display font-bold text-xs" style={{ color: 'var(--ink-primary)' }}>
              {asset.label[lang]}
            </span>
            <div className="flex flex-wrap items-center gap-1">
              {asset.hotspots.map((hs) => {
                const isSelected = activeHotspotId === hs.id;
                return (
                  <button
                    key={hs.id}
                    type="button"
                    onClick={() => handleSelectHotspot(hs.id)}
                    className="btn-tactile inline-flex items-center gap-1 px-2 py-0.5 rounded-full border font-mono-tech text-[10px] font-medium cursor-pointer"
                    style={{
                      backgroundColor: isSelected ? `var(--pastel-${asset.tone})` : 'var(--surface-glass)',
                      borderColor: isSelected ? `var(--pastel-${asset.tone}-ink)` : 'var(--border-hairline)',
                      color: isSelected ? `var(--pastel-${asset.tone}-ink)` : 'var(--ink-secondary)',
                    }}
                  >
                    <Crosshair className="w-2.5 h-2.5" />
                    <span>{hs.label[lang]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className="font-mono-tech text-[11px] leading-snug"
            style={{ color: activeHotspot ? 'var(--ink-primary)' : 'var(--ink-subtle)' }}
          >
            {activeHotspot ? activeHotspot.spec[lang] : asset.caption[lang]}
          </div>
        </div>
      )}
    </div>
  );
};
