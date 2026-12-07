import React, { useState } from 'react';
import type { Lang, PastelTone, SimpleDiagramNode } from '../data/site';

interface TextbookDiagramProps {
  figureCode: string;
  caption: string;
  hoverHint: string;
  nodes: SimpleDiagramNode[];
  lang: Lang;
  compact?: boolean;
}

const TONE_VARS: Record<PastelTone, { bg: string; ink: string }> = {
  sky: { bg: 'var(--pastel-sky)', ink: 'var(--pastel-sky-ink)' },
  mint: { bg: 'var(--pastel-mint)', ink: 'var(--pastel-mint-ink)' },
  peach: { bg: 'var(--pastel-peach)', ink: 'var(--pastel-peach-ink)' },
  butter: { bg: 'var(--pastel-butter)', ink: 'var(--pastel-butter-ink)' },
};

export const TextbookDiagram: React.FC<TextbookDiagramProps> = ({
  figureCode,
  caption,
  hoverHint,
  nodes,
  lang,
  compact = false,
}) => {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const activeNode = activeIdx !== null ? nodes[activeIdx] : null;
  const patternId = `hatch-${figureCode.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()}`;

  const nodeW = 128;
  const gap = 34;
  const padX = 12;
  const totalW = padX * 2 + nodes.length * nodeW + (nodes.length - 1) * gap;
  const svgH = compact ? 84 : 92;
  const boxY = compact ? 14 : 18;
  const boxH = 56;
  const midY = boxY + boxH / 2;

  return (
    <div
      className="no-orbit rounded-xl border p-3.5 sm:p-4"
      style={{
        backgroundColor: 'var(--surface-primary)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="font-mono-tech text-[11px] font-semibold px-2 py-0.5 rounded-md shrink-0"
            style={{
              backgroundColor: 'var(--pastel-butter)',
              color: 'var(--pastel-butter-ink)',
            }}
          >
            {figureCode}
          </span>
          <span className="text-xs truncate" style={{ color: 'var(--ink-secondary)' }}>
            {caption}
          </span>
        </div>
      </div>

      {/* Interactive Textbook SVG Schematic */}
      <div className="w-full overflow-x-auto pb-1">
        <svg
          viewBox={`0 0 ${totalW} ${svgH}`}
          className="w-full min-w-[460px] block"
          style={{ height: `${svgH}px` }}
          role="img"
          aria-label={`${figureCode} ${caption}`}
        >
          <defs>
            <pattern
              id={patternId}
              width="6"
              height="6"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="6"
                stroke="currentColor"
                strokeOpacity="0.12"
                strokeWidth="1"
              />
            </pattern>
            <marker
              id={`${patternId}-arrow`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 1 2 L 8 5 L 1 8 z" fill="currentColor" opacity="0.6" />
            </marker>
          </defs>

          {/* Connecting signal paths */}
          {nodes.slice(0, -1).map((_, i) => {
            const x1 = padX + i * (nodeW + gap) + nodeW;
            const x2 = x1 + gap - 2;
            const isHot = activeIdx !== null && (activeIdx === i || activeIdx === i + 1);
            return (
              <path
                key={`link-${i}`}
                d={`M ${x1} ${midY} L ${x2} ${midY}`}
                fill="none"
                stroke={isHot ? 'var(--accent-focus)' : 'var(--border-strong)'}
                strokeWidth={isHot ? 2.2 : 1.35}
                markerEnd={`url(#${patternId}-arrow)`}
                className={isHot ? 'signal-flow-active' : undefined}
                style={{
                  transition: 'stroke 200ms var(--ease-snap), stroke-width 200ms var(--ease-snap)',
                }}
              />
            );
          })}

          {/* Pastel Textbook Nodes */}
          {nodes.map((node, i) => {
            const x = padX + i * (nodeW + gap);
            const tone = TONE_VARS[node.tone];
            const isSelected = activeIdx === i;

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.label}: ${node.note[lang]}`}
                onMouseEnter={() => setActiveIdx(i)}
                onMouseLeave={() => setActiveIdx(null)}
                onFocus={() => setActiveIdx(i)}
                onBlur={() => setActiveIdx(null)}
                onClick={() => setActiveIdx((prev) => (prev === i ? null : i))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIdx((prev) => (prev === i ? null : i));
                  }
                }}
                className="cursor-pointer outline-none"
                style={{
                  transform: isSelected ? 'translateY(-2px)' : 'translateY(0px)',
                  transition: 'transform 220ms var(--ease-snap)',
                }}
              >
                <rect
                  x={x}
                  y={boxY}
                  width={nodeW}
                  height={boxH}
                  rx="8"
                  fill={tone.bg}
                  stroke={isSelected ? 'var(--accent-focus)' : 'var(--border-strong)'}
                  strokeWidth={isSelected ? 1.8 : 1.15}
                />
                {i === 0 && (
                  <rect
                    x={x}
                    y={boxY}
                    width={nodeW}
                    height={boxH}
                    rx="8"
                    fill={`url(#${patternId})`}
                    pointerEvents="none"
                  />
                )}
                <text
                  x={x + 11}
                  y={boxY + 23}
                  fontSize="12"
                  fontWeight="600"
                  fill={tone.ink}
                  className="font-mono-tech"
                >
                  {node.label}
                </text>
                <text
                  x={x + 11}
                  y={boxY + 41}
                  fontSize="11"
                  fill={tone.ink}
                  opacity="0.82"
                  className="font-mono-tech"
                >
                  {node.sub[lang]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Friendly Annotation Strip */}
      <div
        className="mt-2 min-h-[28px] px-2.5 py-1 rounded-lg text-xs flex items-center gap-2"
        style={{
          backgroundColor: activeNode ? TONE_VARS[activeNode.tone].bg : 'var(--surface-secondary)',
          color: activeNode ? TONE_VARS[activeNode.tone].ink : 'var(--ink-secondary)',
          transition: 'background-color 220ms var(--ease-snap), color 220ms var(--ease-snap)',
        }}
      >
        <span className="font-mono-tech text-[11px] font-semibold shrink-0">
          {activeNode ? `[${activeNode.label}]` : '→'}
        </span>
        <span className="leading-snug">
          {activeNode ? activeNode.note[lang] : hoverHint}
        </span>
      </div>
    </div>
  );
};
