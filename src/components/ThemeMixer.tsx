import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Palette, X, SlidersHorizontal } from 'lucide-react';
import { THEME_PRESETS, type ThemeId } from '../data/themes';
import { UI_COPY, type Lang } from '../data/site';

interface ThemeMixerProps {
  lang: Lang;
  open: boolean;
  onToggleOpen: () => void;
  themeId: ThemeId;
  onSelectTheme: (id: ThemeId) => void;
  wireframeLevel: number;
  onWireframeChange: (val: number) => void;
  morphIntensity: number;
  onMorphChange: (val: number) => void;
}

export const ThemeMixer: React.FC<ThemeMixerProps> = ({
  lang,
  open,
  onToggleOpen,
  themeId,
  onSelectTheme,
  wireframeLevel,
  onWireframeChange,
  morphIntensity,
  onMorphChange,
}) => {
  const activePreset = THEME_PRESETS.find((t) => t.id === themeId) ?? THEME_PRESETS[0];

  return (
    <div className="theme-mixer-widget no-orbit fixed top-[72px] right-4 sm:top-auto sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-2.5 pointer-events-none">
      <AnimatePresence>
        {open && (
          <motion.div
            key="theme-mixer-panel"
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 8 }}
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            role="region"
            aria-label="Theme Mixer"
            className="pointer-events-auto w-[300px] sm:w-[324px] rounded-2xl border p-4 shadow-lg"
            style={{
              backgroundColor: 'var(--surface-elevated)',
              borderColor: 'var(--border-strong)',
              boxShadow: '0 18px 44px rgba(14, 17, 24, 0.18)',
              transformOrigin: 'bottom right',
            }}
          >
            <div className="flex items-start justify-between gap-2 pb-3 mb-3 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
              <div>
                <div className="flex items-center gap-2 font-display font-bold text-sm" style={{ color: 'var(--ink-primary)' }}>
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>{UI_COPY.mixer.buttonLabel[lang]}</span>
                </div>
                <p className="text-xs mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                  {UI_COPY.mixer.subtitle[lang]}
                </p>
              </div>
              <button
                type="button"
                onClick={onToggleOpen}
                aria-label={UI_COPY.projects.drawerLabels.close[lang]}
                className="btn-tactile p-1.5 rounded-lg border cursor-pointer"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Curated Pastel + Matte Dark Palettes */}
            <div className="mb-4">
              <div className="font-mono-tech text-[11px] uppercase tracking-wider mb-2" style={{ color: 'var(--ink-subtle)' }}>
                {UI_COPY.mixer.paletteLabel[lang]}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {THEME_PRESETS.map((preset) => {
                  const selected = preset.id === themeId;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => onSelectTheme(preset.id)}
                      className="btn-tactile text-left rounded-xl p-2.5 border cursor-pointer"
                      style={{
                        backgroundColor: selected ? 'var(--surface-secondary)' : 'transparent',
                        borderColor: selected ? 'var(--accent-focus)' : 'var(--border-hairline)',
                      }}
                    >
                      <div className="flex items-center gap-1 mb-1.5">
                        {preset.swatches.map((hex, i) => (
                          <span
                            key={i}
                            className="w-3.5 h-3.5 rounded-full border"
                            style={{
                              backgroundColor: hex,
                              borderColor: 'var(--border-hairline)',
                            }}
                          />
                        ))}
                      </div>
                      <div className="text-xs font-semibold leading-tight" style={{ color: 'var(--ink-primary)' }}>
                        {preset.name[lang]}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3D Terrain Contour & Motion Sliders */}
            <div className="space-y-3 pt-2 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
              <label className="block">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span style={{ color: 'var(--ink-secondary)' }}>{UI_COPY.mixer.wireframeLabel[lang]}</span>
                  <span className="font-mono-tech text-[11px]" style={{ color: 'var(--ink-subtle)' }}>
                    {Math.round(wireframeLevel * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={wireframeLevel}
                  onChange={(e) => onWireframeChange(parseFloat(e.target.value))}
                  className="w-full cursor-pointer"
                  style={{ accentColor: 'var(--accent-focus)' }}
                />
              </label>

              <label className="block">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span style={{ color: 'var(--ink-secondary)' }}>{UI_COPY.mixer.motionLabel[lang]}</span>
                  <span className="font-mono-tech text-[11px]" style={{ color: 'var(--ink-subtle)' }}>
                    {morphIntensity.toFixed(1)}×
                  </span>
                </div>
                <input
                  type="range"
                  min={0.3}
                  max={1.8}
                  step={0.1}
                  value={morphIntensity}
                  onChange={(e) => onMorphChange(parseFloat(e.target.value))}
                  className="w-full cursor-pointer"
                  style={{ accentColor: 'var(--accent-focus)' }}
                />
              </label>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Floating Pill Trigger (on < sm mobile, moved cleanly into the sticky navbar!) */}
      <button
        type="button"
        onClick={onToggleOpen}
        aria-expanded={open}
        aria-label={UI_COPY.mixer.buttonLabel[lang]}
        className="pointer-events-auto hidden sm:flex btn-tactile items-center gap-2 px-3.5 py-2 rounded-full border cursor-pointer"
        style={{
          backgroundColor: 'var(--surface-elevated)',
          borderColor: 'var(--border-strong)',
          color: 'var(--ink-primary)',
          boxShadow: '0 8px 24px rgba(14, 17, 24, 0.10)',
        }}
      >
        <span className="flex items-center -space-x-1">
          {activePreset.swatches.map((hex, i) => (
            <span
              key={i}
              className="w-3 h-3 rounded-full border"
              style={{ backgroundColor: hex, borderColor: 'var(--border-hairline)' }}
            />
          ))}
        </span>
        <Palette className="w-3.5 h-3.5" style={{ color: 'var(--ink-secondary)' }} />
        <span className="text-xs font-medium">{UI_COPY.mixer.buttonLabel[lang]}</span>
      </button>
    </div>
  );
};
