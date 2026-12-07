import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Keyboard, Volume2, VolumeX } from 'lucide-react';
import { UI_COPY, type Lang } from '../data/site';

interface SplitKeyboardLabProps {
  lang: Lang;
}

type LayerName = 'BASE' | 'SYM' | 'NAV';

const LEFT_LAYERS: Record<LayerName, string[][]> = {
  BASE: [
    ['Q', 'W', 'E', 'R', 'T'],
    ['A', 'S', 'D', 'F', 'G'],
    ['Z', 'X', 'C', 'V', 'B'],
  ],
  SYM: [
    ['!', '@', '#', '$', '%'],
    ['(', '{', '[', '=', '-'],
    ['`', '~', '\\', '|', '_'],
  ],
  NAV: [
    ['ESC', 'TAB', '↑', 'BK', 'DEL'],
    ['CTL', '←', '↓', '→', 'ENT'],
    ['SFT', 'HOM', 'PGU', 'PGD', 'END'],
  ],
};

const RIGHT_LAYERS: Record<LayerName, string[][]> = {
  BASE: [
    ['Y', 'U', 'I', 'O', 'P'],
    ['H', 'J', 'K', 'L', ';'],
    ['N', 'M', ',', '.', '/'],
  ],
  SYM: [
    ['^', '&', '*', '+', '?'],
    [':', ']', '}', ')', '"'],
    ['<', '>', '/', '=', ';'],
  ],
  NAV: [
    ['F1', 'F2', 'F3', 'F4', 'F5'],
    ['F6', 'F7', 'F8', 'F9', 'F10'],
    ['VOL-', 'VOL+', 'MUTE', 'RGB', 'RST'],
  ],
};

/**
 * Interactive Hand-Soldered RP2040 / QMK Split Keyboard Lab:
 * - Live monochrome 128×32 OLED display showing typed text, active layer, and WPM
 * - Optional synthesized tactile mechanical switch sound via Web Audio API (zero MP3s!)
 * - motion/react layoutId spring tab indicator & distinct accessible names (fixes duplicate "SYM")
 */
export const SplitKeyboardLab: React.FC<SplitKeyboardLabProps> = ({ lang }) => {
  const [layer, setLayer] = useState<LayerName>('BASE');
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const [lastKey, setLastKey] = useState<string>('RP2040');
  const [oledBuffer, setOledBuffer] = useState<string>('eduardo@qmk');
  const [wpm, setWpm] = useState<number>(0);
  const [soundOn, setSoundOn] = useState<boolean>(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const keystrokeTimesRef = useRef<number[]>([]);

  const playMechanicalClick = useCallback(() => {
    if (!soundOn || typeof window === 'undefined') return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      const now = ctx.currentTime;
      // Subtle tactile thock: short filtered body + crisp switch click transient
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(210 + Math.random() * 45, now);
      osc.frequency.exponentialRampToValueAtTime(68, now + 0.042);

      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } catch {
      // ignore Web Audio block
    }
  }, [soundOn]);

  const recordKeystroke = useCallback(
    (k: string) => {
      playMechanicalClick();
      setLastKey(k);
      const now = performance.now();
      const recent = [...keystrokeTimesRef.current.filter((t) => now - t < 6000), now];
      keystrokeTimesRef.current = recent;
      if (recent.length >= 2) {
        const spanMin = Math.max(0.04, (now - recent[0]) / 60000);
        setWpm(Math.min(180, Math.round((recent.length / 5) / spanMin)));
      }

      setOledBuffer((prev) => {
        if (k === 'BK' || k === 'DEL') return prev.slice(0, -1) || '_';
        if (k === 'SPC') return `${prev} `.slice(-18);
        if (k === 'ENT') return 'OK >_';
        if (k.length === 1) {
          const clean = prev === 'eduardo@qmk' || prev === 'OK >_' || prev === '_' ? '' : prev;
          return `${clean}${k.toLowerCase()}`.slice(-18);
        }
        return prev;
      });
    },
    [playMechanicalClick]
  );

  useEffect(() => {
    const normalize = (e: KeyboardEvent): string => {
      if (e.key === ' ') return 'SPC';
      if (e.key === 'Enter') return 'ENT';
      if (e.key === 'Backspace') return 'BK';
      if (e.key === 'Escape') return 'ESC';
      if (e.key === 'ArrowUp') return '↑';
      if (e.key === 'ArrowDown') return '↓';
      if (e.key === 'ArrowLeft') return '←';
      if (e.key === 'ArrowRight') return '→';
      return e.key.length === 1 ? e.key.toUpperCase() : e.key.toUpperCase().slice(0, 3);
    };

    const onDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.key === '`') return;
      const k = normalize(e);
      recordKeystroke(k);
      setPressedKeys((prev) => {
        const next = new Set(prev);
        next.add(k);
        return next;
      });
    };

    const onUp = (e: KeyboardEvent) => {
      const k = normalize(e);
      setPressedKeys((prev) => {
        const next = new Set(prev);
        next.delete(k);
        return next;
      });
    };

    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, [recordKeystroke]);

  const tapKey = (label: string) => {
    recordKeystroke(label);
    setPressedKeys((prev) => new Set(prev).add(label));
    window.setTimeout(() => {
      setPressedKeys((prev) => {
        const next = new Set(prev);
        next.delete(label);
        return next;
      });
    }, 180);
  };

  const renderHalf = (rows: string[][], side: 'left' | 'right') => (
    <div
      className="rounded-xl border p-2.5 sm:p-3 space-y-1.5"
      style={{
        backgroundColor: 'var(--surface-primary)',
        borderColor: 'var(--border-hairline)',
        transform: side === 'left' ? 'rotate(-1.5deg)' : 'rotate(1.5deg)',
      }}
    >
      {rows.map((row, rIdx) => (
        <div key={rIdx} className="grid grid-cols-5 gap-1.5">
          {row.map((keyLabel) => {
            const active = pressedKeys.has(keyLabel);
            return (
              <button
                key={`${side}-${rIdx}-${keyLabel}`}
                type="button"
                aria-label={`Key ${keyLabel}`}
                onClick={() => tapKey(keyLabel)}
                className="font-mono-tech text-[11px] font-semibold h-8 sm:h-9 rounded-lg border flex items-center justify-center cursor-pointer select-none"
                style={{
                  backgroundColor: active
                    ? side === 'left'
                      ? 'var(--pastel-mint)'
                      : 'var(--pastel-sky)'
                    : 'var(--surface-elevated)',
                  color: active
                    ? side === 'left'
                      ? 'var(--pastel-mint-ink)'
                      : 'var(--pastel-sky-ink)'
                    : 'var(--ink-primary)',
                  borderColor: active ? 'var(--accent-focus)' : 'var(--border-hairline)',
                  transform: active ? 'translateY(1px) scale(0.95)' : 'translateY(0) scale(1)',
                  transition: 'transform 130ms var(--ease-snap), background-color 140ms var(--ease-snap), border-color 140ms var(--ease-snap)',
                }}
              >
                {keyLabel}
              </button>
            );
          })}
        </div>
      ))}
      {/* Ergonomic Thumb Cluster (distinct aria-labels from layer tabs!) */}
      <div className={`flex gap-1.5 pt-1 ${side === 'left' ? 'justify-end' : 'justify-start'}`}>
        {(side === 'left' ? ['GUI', 'SPC'] : ['ENT', 'SYM']).map((tk) => {
          const active = pressedKeys.has(tk) || (tk === 'SYM' && layer === 'SYM');
          return (
            <button
              key={tk}
              type="button"
              aria-label={`Thumb key ${tk}`}
              onClick={() => {
                if (tk === 'SYM') {
                  playMechanicalClick();
                  setLayer((l) => (l === 'SYM' ? 'BASE' : 'SYM'));
                } else {
                  tapKey(tk);
                }
              }}
              className="font-mono-tech text-[10px] font-semibold px-3 h-7 rounded-lg border cursor-pointer"
              style={{
                backgroundColor: active ? 'var(--pastel-peach)' : 'var(--surface-secondary)',
                color: active ? 'var(--pastel-peach-ink)' : 'var(--ink-secondary)',
                borderColor: active ? 'var(--accent-focus)' : 'var(--border-hairline)',
                transition: 'transform 130ms var(--ease-snap), background-color 140ms var(--ease-snap)',
              }}
            >
              {tk}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div
      className="no-orbit rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-4"
      style={{
        backgroundColor: 'var(--surface-elevated)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 font-display font-bold text-lg" style={{ color: 'var(--ink-primary)' }}>
            <Keyboard className="w-5 h-5" style={{ color: 'var(--pastel-peach-ink)' }} />
            <h3>{UI_COPY.lab.qmkTitle[lang]}</h3>
          </div>
          <p className="text-sm mt-1" style={{ color: 'var(--ink-secondary)' }}>
            {UI_COPY.lab.qmkHint[lang]}
          </p>
        </div>

        {/* Layer Switcher (layoutId spring) + Tactile Sound Toggle */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="tablist"
            aria-label={lang === 'en' ? 'QMK Keyboard Layers' : 'Capas del Teclado QMK'}
            className="inline-flex rounded-full p-0.5 border"
            style={{
              backgroundColor: 'var(--surface-secondary)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {(['BASE', 'SYM', 'NAV'] as LayerName[]).map((l) => {
              const active = layer === l;
              return (
                <button
                  key={l}
                  role="tab"
                  aria-selected={active}
                  aria-label={`QMK layer ${l}`}
                  type="button"
                  onClick={() => {
                    playMechanicalClick();
                    setLayer(l);
                  }}
                  className="relative font-mono-tech text-[11px] font-semibold px-2.5 py-1 rounded-full cursor-pointer z-10"
                  style={{
                    color: active ? 'var(--accent-primary-ink)' : 'var(--ink-secondary)',
                    transition: 'color 180ms var(--ease-snap)',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="qmk-layer-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full -z-10"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                    />
                  )}
                  <span>{l}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            aria-pressed={soundOn}
            aria-label={lang === 'en' ? 'Toggle mechanical switch audio' : 'Activar sonido mecánico'}
            title={lang === 'en' ? 'Synthesized tactile switch click' : 'Sonido táctil sintetizado'}
            className="btn-tactile inline-flex items-center gap-1 px-2.5 py-1 rounded-full border font-mono-tech text-[11px] cursor-pointer"
            style={{
              backgroundColor: soundOn ? 'var(--pastel-mint)' : 'var(--surface-primary)',
              color: soundOn ? 'var(--pastel-mint-ink)' : 'var(--ink-secondary)',
              borderColor: soundOn ? 'var(--pastel-mint-ink)' : 'var(--border-hairline)',
            }}
          >
            {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{soundOn ? 'SFX' : 'Mute'}</span>
          </button>
        </div>
      </div>

      {/* Simulated 128×32 Monochrome RP2040 OLED Screen */}
      <div
        className="rounded-xl border px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 font-mono-tech text-xs"
        style={{
          backgroundColor: '#10161D',
          borderColor: 'var(--border-strong)',
          color: '#A8E6CF',
          boxShadow: 'inset 0 2px 10px rgba(0, 0, 0, 0.45)',
        }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-[#CBE0FA]">
            OLED 128×32
          </span>
          <span className="truncate tracking-wide">
            &gt; {oledBuffer}
            <span className="opacity-70">_</span>
          </span>
        </div>
        <div className="flex items-center gap-3 text-[11px] shrink-0 text-[#CBE0FA]">
          <span>
            LYR: <strong className="text-[#A8E6CF]">{layer}</strong>
          </span>
          <span>
            KEY: <strong className="text-[#F7D4C0]">{lastKey}</strong>
          </span>
          <span>
            WPM: <strong className="text-[#F5E6AF]">{wpm}</strong>
          </span>
        </div>
      </div>

      {/* Split PCB Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-center py-1">
        {renderHalf(LEFT_LAYERS[layer], 'left')}
        {renderHalf(RIGHT_LAYERS[layer], 'right')}
      </div>
    </div>
  );
};
