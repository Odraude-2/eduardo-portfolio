import React, { useEffect, useState } from 'react';
import { Keyboard } from 'lucide-react';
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

export const SplitKeyboardLab: React.FC<SplitKeyboardLabProps> = ({ lang }) => {
  const [layer, setLayer] = useState<LayerName>('BASE');
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const [lastKey, setLastKey] = useState<string>('RP2040');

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
      if (e.metaKey || e.ctrlKey) return;
      const k = normalize(e);
      setLastKey(k);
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
  }, []);

  const tapKey = (label: string) => {
    setLastKey(label);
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
      {/* Ergonomic Thumb Cluster */}
      <div className={`flex gap-1.5 pt-1 ${side === 'left' ? 'justify-end' : 'justify-start'}`}>
        {(side === 'left' ? ['GUI', 'SPC'] : ['ENT', 'SYM']).map((tk) => {
          const active = pressedKeys.has(tk) || (tk === 'SYM' && layer === 'SYM');
          return (
            <button
              key={tk}
              type="button"
              onClick={() => {
                if (tk === 'SYM') {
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

        {/* Layer Switcher + Live Key Readout */}
        <div className="flex items-center gap-2">
          <div
            className="inline-flex rounded-full p-0.5 border"
            style={{
              backgroundColor: 'var(--surface-secondary)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {(['BASE', 'SYM', 'NAV'] as LayerName[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLayer(l)}
                className="font-mono-tech text-[11px] font-semibold px-2.5 py-1 rounded-full cursor-pointer"
                style={{
                  backgroundColor: layer === l ? 'var(--accent-primary)' : 'transparent',
                  color: layer === l ? 'var(--accent-primary-ink)' : 'var(--ink-secondary)',
                  transition: 'background-color 180ms var(--ease-snap), color 180ms var(--ease-snap)',
                }}
              >
                {l}
              </button>
            ))}
          </div>
          <span
            className="font-mono-tech text-xs px-2.5 py-1 rounded-full border"
            style={{
              backgroundColor: 'var(--pastel-butter)',
              color: 'var(--pastel-butter-ink)',
              borderColor: 'var(--border-hairline)',
            }}
          >
            {UI_COPY.lab.qmkLastKey[lang]}: <strong>{lastKey}</strong>
          </span>
        </div>
      </div>

      {/* Split PCB Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 items-center py-2">
        {renderHalf(LEFT_LAYERS[layer], 'left')}
        {renderHalf(RIGHT_LAYERS[layer], 'right')}
      </div>
    </div>
  );
};
