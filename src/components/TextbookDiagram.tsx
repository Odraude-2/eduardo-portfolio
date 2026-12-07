import React, { useState } from 'react';
import type { DiagramTrack, Lang, PastelTone, SimpleDiagramNode } from '../data/site';

interface TextbookDiagramProps {
  figureCode: string;
  caption: string;
  hoverHint: string;
  tracks: DiagramTrack[];
  lang: Lang;
  compact?: boolean;
}

const TONE_VARS: Record<PastelTone, { bg: string; ink: string }> = {
  sky: { bg: 'var(--pastel-sky)', ink: 'var(--pastel-sky-ink)' },
  mint: { bg: 'var(--pastel-mint)', ink: 'var(--pastel-mint-ink)' },
  peach: { bg: 'var(--pastel-peach)', ink: 'var(--pastel-peach-ink)' },
  butter: { bg: 'var(--pastel-butter)', ink: 'var(--pastel-butter-ink)' },
};

/**
 * Accurate Engineering Textbook Schematic:
 * Renders one or more strictly separated architectural tracks/planes (e.g. Clinical HL7 vs.
 * isolated BMS IoT vs. read-only Telegraf/SNMP Observability) so unrelated domains NEVER
 * share misleading arrows. Hover/focus any node to inspect its real role.
 */
export const TextbookDiagram: React.FC<TextbookDiagramProps> = ({
  figureCode,
  caption,
  hoverHint,
  tracks,
  lang,
  compact = false,
}) => {
  const [selected, setSelected] = useState<{ trackIdx: number; nodeIdx: number } | null>(null);
  const activeNode: SimpleDiagramNode | null =
    selected ? tracks[selected.trackIdx]?.nodes[selected.nodeIdx] ?? null : null;

  const baseId = `diag-${figureCode.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()}`;

  return (
    <div
      className="no-orbit rounded-xl border p-3.5 sm:p-4 space-y-3"
      style={{
        backgroundColor: 'var(--surface-primary)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      {/* Figure Header */}
      <div className="flex flex-wrap items-center gap-2">
        <span
          className="font-mono-tech text-[11px] font-semibold px-2 py-0.5 rounded-md shrink-0"
          style={{
            backgroundColor: 'var(--pastel-butter)',
            color: 'var(--pastel-butter-ink)',
          }}
        >
          {figureCode}
        </span>
        <span className="text-xs leading-snug" style={{ color: 'var(--ink-secondary)' }}>
          {caption}
        </span>
      </div>

      {/* Separated Architectural Planes / Tracks */}
      <div className="space-y-2.5">
        {tracks.map((track, tIdx) => {
          const nodes = track.nodes;
          const nodeW = 148;
          const gap = 38;
          const padX = 10;
          const totalW = padX * 2 + nodes.length * nodeW + Math.max(0, nodes.length - 1) * gap;
          const boxH = compact ? 50 : 54;
          const boxY = 8;
          const svgH = boxH + 16;
          const midY = boxY + boxH / 2;
          const arrowId = `${baseId}-arr-${tIdx}`;
          const patternId = `${baseId}-hat-${tIdx}`;

          return (
            <div
              key={track.id}
              className="rounded-lg border px-3 py-2.5"
              style={{
                backgroundColor: 'var(--surface-elevated)',
                borderColor: 'var(--border-hairline)',
              }}
            >
              {/* Track / Plane Label */}
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span
                  className="font-mono-tech text-[10px] font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--ink-subtle)' }}
                >
                  {track.label[lang]}
                </span>
                {track.isolationNote && (
                  <span
                    className="font-mono-tech text-[10px] px-1.5 py-0.5 rounded"
                    style={{
                      backgroundColor: 'var(--surface-secondary)',
                      color: 'var(--ink-subtle)',
                    }}
                  >
                    {track.isolationNote[lang]}
                  </span>
                )}
              </div>

              <div className="w-full overflow-x-auto">
                <svg
                  viewBox={`0 0 ${totalW} ${svgH}`}
                  className="w-full min-w-[400px] block"
                  style={{ height: `${svgH}px` }}
                  role="img"
                  aria-label={`${track.label[lang]}`}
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
                        strokeOpacity="0.11"
                        strokeWidth="1"
                      />
                    </pattern>
                    <marker
                      id={arrowId}
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="5.5"
                      markerHeight="5.5"
                      orient="auto-start-reverse"
                    >
                      <path d="M 1 2 L 8 5 L 1 8 z" fill="currentColor" opacity="0.65" />
                    </marker>
                  </defs>

                  {/* Connectors within this isolated track only */}
                  {nodes.slice(0, -1).map((_, nIdx) => {
                    const x1 = padX + nIdx * (nodeW + gap) + nodeW;
                    const x2 = x1 + gap - 2;
                    const isHot =
                      selected !== null &&
                      selected.trackIdx === tIdx &&
                      (selected.nodeIdx === nIdx || selected.nodeIdx === nIdx + 1);
                    const isBidirectional = track.bidirectional;

                    return (
                      <path
                        key={`link-${nIdx}`}
                        d={`M ${x1 + (isBidirectional ? 2 : 0)} ${midY} L ${x2} ${midY}`}
                        fill="none"
                        stroke={isHot ? 'var(--accent-focus)' : 'var(--border-strong)'}
                        strokeWidth={isHot ? 2.1 : 1.3}
                        markerStart={isBidirectional ? `url(#${arrowId})` : undefined}
                        markerEnd={`url(#${arrowId})`}
                        className={isHot ? 'signal-flow-active' : undefined}
                        style={{
                          transition:
                            'stroke 200ms var(--ease-snap), stroke-width 200ms var(--ease-snap)',
                        }}
                      />
                    );
                  })}

                  {/* Nodes */}
                  {nodes.map((node, nIdx) => {
                    const x = padX + nIdx * (nodeW + gap);
                    const tone = TONE_VARS[node.tone];
                    const isSelected =
                      selected?.trackIdx === tIdx && selected?.nodeIdx === nIdx;

                    return (
                      <g
                        key={node.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`${node.label}: ${node.note[lang]}`}
                        onMouseEnter={() => setSelected({ trackIdx: tIdx, nodeIdx: nIdx })}
                        onMouseLeave={() => setSelected(null)}
                        onFocus={() => setSelected({ trackIdx: tIdx, nodeIdx: nIdx })}
                        onBlur={() => setSelected(null)}
                        onClick={() =>
                          setSelected((prev) =>
                            prev?.trackIdx === tIdx && prev?.nodeIdx === nIdx
                              ? null
                              : { trackIdx: tIdx, nodeIdx: nIdx }
                          )
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelected((prev) =>
                              prev?.trackIdx === tIdx && prev?.nodeIdx === nIdx
                                ? null
                                : { trackIdx: tIdx, nodeIdx: nIdx }
                            );
                          }
                        }}
                        className="cursor-pointer outline-none"
                        style={{
                          transform: isSelected ? 'translateY(-1.5px)' : 'translateY(0px)',
                          transition: 'transform 200ms var(--ease-snap)',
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
                          strokeWidth={isSelected ? 1.8 : 1.1}
                        />
                        {nIdx === 0 && (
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
                          y={boxY + 21}
                          fontSize="11.5"
                          fontWeight="600"
                          fill={tone.ink}
                          className="font-mono-tech"
                        >
                          {node.label}
                        </text>
                        <text
                          x={x + 11}
                          y={boxY + 38}
                          fontSize="10.5"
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
            </div>
          );
        })}
      </div>

      {/* Live Node Explanation Strip */}
      <div
        className="min-h-[30px] px-2.5 py-1.5 rounded-lg text-xs flex items-center gap-2"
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
