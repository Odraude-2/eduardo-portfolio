import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HARDWARE_MODELS, type HardwareModelId } from '../lib/glbModels';
import { HardwareModelCard } from './HardwareModelCard';
import type { Lang, PastelTone } from '../data/site';

const HERO_MODELS: HardwareModelId[] = [
  'server-rack',
  'network-switch',
  'dgx-cluster',
  'split-keyboard',
];

interface HeroStage3DProps {
  lang: Lang;
  onInteract: (tone: PastelTone) => void;
}

/**
 * Frameless Hero 3D Protagonist Stage:
 * Zero boxed cards — Blender Draco .glb hardware floats freely over the architectural terrain
 * with physical swap inertia (scale + rotational impulse + terrain pulse) and hairline annotations.
 */
export const HeroStage3D: React.FC<HeroStage3DProps> = ({ lang, onInteract }) => {
  const [selected, setSelected] = useState<HardwareModelId>('server-rack');
  const [swapCount, setSwapCount] = useState(0);
  const asset = HARDWARE_MODELS[selected];

  const handleSelect = (id: HardwareModelId) => {
    if (id === selected) {
      onInteract(HARDWARE_MODELS[id].tone);
      return;
    }
    setSelected(id);
    setSwapCount((c) => c + 1);
    onInteract(HARDWARE_MODELS[id].tone);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 26, delay: 0.16 }}
      className="relative w-full max-w-[520px] flex flex-col items-center"
    >
      {/* Frameless 3D Viewport with physical swap transition */}
      <div className="relative w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selected}-${swapCount}`}
            initial={{ opacity: 0, scale: 0.88, y: 12, rotate: -1.5 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -8, rotate: 1.5 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="w-full"
          >
            <HardwareModelCard
              modelId={selected}
              lang={lang}
              onInteract={onInteract}
              frameless
              initialImpulse={swapCount > 0 ? 0.24 : 0.12}
            />
          </motion.div>
        </AnimatePresence>

        {/* Grounded elliptical studio contact shadow */}
        <div
          aria-hidden="true"
          className="mx-auto -mt-5 w-[64%] h-6 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(14, 17, 24, 0.26) 0%, transparent 72%)',
          }}
        />
      </div>

      {/* Frameless Editorial Hairline Annotations (zero boxes!) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="w-full grid grid-cols-3 gap-4 mt-4 pt-3 border-t"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          {asset.heroCallouts.map((c, idx) => (
            <div key={idx} className="text-left">
              <div
                className="font-mono-tech text-[10px] uppercase tracking-wider truncate"
                style={{ color: 'var(--ink-subtle)' }}
              >
                {c.label[lang]}
              </div>
              <div
                className="font-display font-bold text-xs sm:text-[13px] leading-snug mt-0.5 truncate"
                style={{ color: 'var(--ink-primary)' }}
              >
                {c.value}
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Spring-animated Hardware Switcher */}
      <div
        role="tablist"
        aria-label={lang === 'en' ? 'Interactive 3D hardware showcase' : 'Visor 3D de hardware'}
        className="mt-5 inline-flex items-center gap-1 p-1 rounded-full border"
        style={{
          backgroundColor: 'color-mix(in srgb, var(--surface-elevated) 76%, transparent)',
          borderColor: 'var(--border-hairline)',
          backdropFilter: 'blur(10px)',
        }}
      >
        {HERO_MODELS.map((id) => {
          const item = HARDWARE_MODELS[id];
          const active = selected === id;
          return (
            <button
              key={id}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => handleSelect(id)}
              className="relative px-3.5 py-1.5 rounded-full font-mono-tech text-[11px] font-semibold cursor-pointer min-h-[34px] z-10"
              style={{
                color: active ? 'var(--accent-primary-ink)' : 'var(--ink-secondary)',
                transition: 'color 180ms var(--ease-snap)',
              }}
            >
              {active && (
                <motion.span
                  layoutId="hero-model-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full -z-10"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
                />
              )}
              <span>{item.shortLabel[lang]}</span>
            </button>
          );
        })}
      </div>

      <div
        className="mt-2 font-mono-tech text-[11px] text-center"
        style={{ color: 'var(--ink-subtle)' }}
      >
        {lang === 'en'
          ? 'Drag 360° · Click to spin · Toggle Blueprint X-Ray'
          : 'Arrastra 360° · Clic para girar · Activa Blueprint X-Ray'}
      </div>
    </motion.div>
  );
};
