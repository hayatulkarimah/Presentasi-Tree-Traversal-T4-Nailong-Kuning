import React from 'react';
import {
  Child65Side,
  DEGREE_1_NODES,
  DEGREE_2_NODES,
  HEIGHT_PATH_NODES,
  INTERNAL_NODES,
  LEAF_NODES,
  SVG_VIEWBOX,
  getNodePositions,
  getTreeEdges,
  getTreeNodes,
} from '../data/treeT4';

export type ConceptHighlight =
  | 'none'
  | 'root'
  | 'leaf'
  | 'internal'
  | 'degree1'
  | 'degree2'
  | 'height'
  | 'bst';

interface TreeCanvasProps {
  child65Side: Child65Side;
  selectedNodeId?: number | null;
  onSelectNode?: (id: number) => void;
  conceptHighlight?: ConceptHighlight;
  // Traversal simulation state (optional)
  activeNodeId?: number | null;
  activeStepType?: 'call' | 'visit' | 'return';
  stackIds?: number[];
  visitedOrder?: number[];
  activeEdge?: { from: number; to: number } | null;
  compact?: boolean;
  showChild65Badge?: boolean;
  isDark?: boolean;
}

const BST_VIOLATION_NODES = [1, 3, 110, 12, 10];
const BST_VIOLATION_EDGES = new Set(['1-3', '110-12', '12-10']);

function isEdgeInHeightPath(from: number, to: number): boolean {
  for (let i = 0; i < HEIGHT_PATH_NODES.length - 1; i++) {
    if (HEIGHT_PATH_NODES[i] === from && HEIGHT_PATH_NODES[i + 1] === to) {
      return true;
    }
  }
  return false;
}

export const TreeCanvas: React.FC<TreeCanvasProps> = ({
  child65Side,
  selectedNodeId = null,
  onSelectNode,
  conceptHighlight = 'none',
  activeNodeId = null,
  activeStepType,
  stackIds = [],
  visitedOrder = [],
  activeEdge = null,
  compact = false,
  showChild65Badge = true,
  isDark = false,
}) => {
  const nodes = getTreeNodes(child65Side);
  const positions = getNodePositions(child65Side);
  const edges = getTreeEdges(child65Side);

  const visitedMap = new Map<number, number>();
  visitedOrder.forEach((id, idx) => visitedMap.set(id, idx + 1));
  const stackSet = new Set(stackIds);

  const nodeHighlightedByConcept = (id: number): boolean => {
    switch (conceptHighlight) {
      case 'root':
        return id === 1;
      case 'leaf':
        return LEAF_NODES.includes(id);
      case 'internal':
        return INTERNAL_NODES.includes(id);
      case 'degree1':
        return DEGREE_1_NODES.includes(id);
      case 'degree2':
        return DEGREE_2_NODES.includes(id);
      case 'height':
        return HEIGHT_PATH_NODES.includes(id);
      case 'bst':
        return BST_VIOLATION_NODES.includes(id);
      default:
        return false;
    }
  };

  const radius = compact ? 22 : 24;

  // Color tokens tuned for high projector contrast (never white on bright yellow!)
  const baseEdgeColor = isDark ? '#695137' : '#C89B42';
  const activeEdgeColor = '#F59E0B';
  const heightEdgeColor = '#D97706';
  const bstEdgeColor = '#DC2626';

  return (
    <div className="relative w-full h-full flex items-center justify-center select-none">
      <svg
        viewBox={`0 0 ${SVG_VIEWBOX.width} ${SVG_VIEWBOX.height}`}
        className="w-full h-auto max-h-full"
        role="img"
        aria-label="Diagram Pohon Biner T4 interaktif dengan 16 simpul dan 15 sisi"
      >
        <defs>
          <filter id="nodeShadowWarm" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#784B0E" floodOpacity="0.18" />
          </filter>
          <filter id="nodeGlowAmber" x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="0" dy="0" stdDeviation="5" floodColor="#F59E0B" floodOpacity="0.55" />
          </filter>
        </defs>

        {/* Subtle level guide lines (Depth 0..5) */}
        {[50, 124, 198, 272, 346, 420].map((y, level) => (
          <g key={level} opacity={conceptHighlight === 'height' ? 0.85 : 0.42}>
            <line
              x1="28"
              y1={y}
              x2="796"
              y2={y}
              stroke={isDark ? '#543F2A' : '#E7D59C'}
              strokeWidth="1"
              strokeDasharray="4 6"
            />
            <text
              x="12"
              y={y + 4}
              fontSize="11"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
              fill={isDark ? '#C9B28B' : '#8A6A3B'}
            >
              L{level}
            </text>
          </g>
        ))}

        {/* Edges */}
        {edges.map((edge) => {
          const from = positions[edge.from];
          const to = positions[edge.to];
          const edgeKey = `${edge.from}-${edge.to}`;
          const isCurrentActive = activeEdge?.from === edge.from && activeEdge?.to === edge.to;
          const isHeightHighlight = conceptHighlight === 'height' && isEdgeInHeightPath(edge.from, edge.to);
          const isBstHighlight = conceptHighlight === 'bst' && BST_VIOLATION_EDGES.has(edgeKey);
          const isChild65Edge = edge.from === 70 && edge.to === 65;

          const strokeColor = isBstHighlight
            ? bstEdgeColor
            : isCurrentActive || isHeightHighlight
              ? isHeightHighlight
                ? heightEdgeColor
                : activeEdgeColor
              : isChild65Edge
                ? isDark
                  ? '#FACC15'
                  : '#D97706'
                : baseEdgeColor;

          const strokeWidth = isCurrentActive || isHeightHighlight || isBstHighlight ? 4.5 : isChild65Edge ? 3.2 : 2.6;
          const midX = (from.x + to.x) / 2;
          const midY = (from.y + to.y) / 2;

          return (
            <g key={edgeKey}>
              <line
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeDasharray={isChild65Edge ? '6 4' : undefined}
                opacity={
                  conceptHighlight === 'height' && !isHeightHighlight
                    ? 0.25
                    : conceptHighlight === 'bst' && !isBstHighlight
                      ? 0.25
                      : 1
                }
                style={{ transition: 'all 260ms cubic-bezier(0.16, 1, 0.3, 1)' }}
              />
              {/* Label Kiri/Kanan kecil untuk cabang ambigu 70 -> 65 */}
              {showChild65Badge && isChild65Edge && (
                <g transform={`translate(${child65Side === 'left' ? midX - 24 : midX + 24}, ${midY})`}>
                  <rect
                    x="-22"
                    y="-10"
                    width="44"
                    height="20"
                    rx="10"
                    fill={isDark ? '#3F2A14' : '#FEF3C7'}
                    stroke="#F59E0B"
                    strokeWidth="1.5"
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    fill={isDark ? '#FDE68A' : '#92400E'}
                  >
                    {child65Side === 'left' ? 'KIRI' : 'KANAN'}
                  </text>
                </g>
              )}
              {/* Label pelanggaran BST */}
              {isBstHighlight && (
                <g transform={`translate(${midX}, ${midY - 6})`}>
                  <rect
                    x="-26"
                    y="-10"
                    width="52"
                    height="20"
                    rx="10"
                    fill="#FEE2E2"
                    stroke="#DC2626"
                    strokeWidth="1.5"
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#991B1B"
                  >
                    {edgeKey === '1-3' ? '3 > 1!' : edgeKey === '110-12' ? '12<110' : '10<12!'}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {Object.keys(nodes).map((key) => {
          const id = Number(key);
          const pos = positions[id];
          const orderNum = visitedMap.get(id);
          const isVisited = orderNum !== undefined;
          const isActive = activeNodeId === id;
          const isInStack = stackSet.has(id);
          const isSelected = selectedNodeId === id;
          const isConceptMatch = conceptHighlight !== 'none' && nodeHighlightedByConcept(id);
          const isDimmedByConcept = conceptHighlight !== 'none' && !isConceptMatch;

          let fill = isDark ? '#3A2C1D' : '#FFFFFF';
          let stroke = isDark ? '#8C6D46' : '#E3B84F';
          let textColor = isDark ? '#FEF7DC' : '#3F2A14';
          let strokeWidth = 2.6;

          if (isConceptMatch) {
            if (conceptHighlight === 'bst') {
              fill = '#FEE2E2';
              stroke = '#DC2626';
              textColor = '#7F1D1D';
              strokeWidth = 3.5;
            } else {
              fill = '#FFD43B';
              stroke = '#B45309';
              textColor = '#3F2A14';
              strokeWidth = 3.5;
            }
          } else if (isActive && activeStepType === 'visit') {
            fill = '#FACC15';
            stroke = '#92400E';
            textColor = '#2F1C09';
            strokeWidth = 4;
          } else if (isActive && activeStepType === 'call') {
            fill = '#FEF08A';
            stroke = '#D97706';
            textColor = '#3F2A14';
            strokeWidth = 3.8;
          } else if (isActive && activeStepType === 'return') {
            fill = '#FDE68A';
            stroke = '#B45309';
            textColor = '#3F2A14';
            strokeWidth = 3.2;
          } else if (isVisited) {
            fill = isDark ? '#FACC15' : '#FFD43B';
            stroke = isDark ? '#B45309' : '#B45309';
            textColor = '#3F2A14';
            strokeWidth = 2.8;
          } else if (isInStack) {
            fill = isDark ? '#4F391D' : '#FEF3C7';
            stroke = '#F59E0B';
            textColor = isDark ? '#FEF3C7' : '#3F2A14';
            strokeWidth = 3;
          }

          if (isSelected && !isActive) {
            stroke = isDark ? '#FDE047' : '#92400E';
            strokeWidth = 4;
          }

          const isClickable = Boolean(onSelectNode);

          return (
            <g
              key={id}
              transform={`translate(${pos.x}, ${pos.y})`}
              onClick={onSelectNode ? () => onSelectNode(id) : undefined}
              style={{
                cursor: isClickable ? 'pointer' : 'default',
                opacity: isDimmedByConcept ? 0.34 : 1,
                transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1), opacity 220ms ease',
              }}
              role={isClickable ? 'button' : undefined}
              tabIndex={isClickable ? 0 : undefined}
              aria-label={`Simpul ${id}${orderNum ? `, urutan kunjungan ke ${orderNum}` : ''}`}
              onKeyDown={
                onSelectNode
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectNode(id);
                      }
                    }
                  : undefined
              }
            >
              {/* Animated pulse ring on active node */}
              {isActive && (
                <circle
                  r={radius + 3}
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="3.5"
                  className="animate-node-ring"
                />
              )}

              {/* Selection dashed halo */}
              {(isSelected || (isInStack && !isActive)) && (
                <circle
                  r={radius + 5}
                  fill="none"
                  stroke={isDark ? '#FACC15' : '#D97706'}
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  opacity={0.85}
                />
              )}

              {/* Main node circle */}
              <circle
                r={radius}
                fill={fill}
                stroke={stroke}
                strokeWidth={strokeWidth}
                filter={isActive ? 'url(#nodeGlowAmber)' : 'url(#nodeShadowWarm)'}
                style={{ transition: 'fill 200ms ease, stroke 200ms ease' }}
              />

              {/* Node numeric label */}
              <text
                y="6"
                textAnchor="middle"
                fontFamily="JetBrains Mono, monospace"
                fontSize={id >= 100 ? '14' : '16'}
                fontWeight="700"
                fill={textColor}
              >
                {id}
              </text>

              {/* Visit order badge (#1 .. #16) */}
              {orderNum !== undefined && (
                <g transform={`translate(${radius - 2}, ${-radius + 2})`}>
                  <rect
                    x="-11"
                    y="-10"
                    width="22"
                    height="20"
                    rx="10"
                    fill="#3F2A14"
                    stroke={isDark ? '#FACC15' : '#FFFDF2'}
                    strokeWidth="1.8"
                  />
                  <text
                    y="4"
                    textAnchor="middle"
                    fontFamily="JetBrains Mono, monospace"
                    fontSize="10.5"
                    fontWeight="700"
                    fill="#FFD43B"
                  >
                    {orderNum}
                  </text>
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
