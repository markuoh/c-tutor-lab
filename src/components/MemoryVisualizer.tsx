import { MemoryDiagramSpec, MemoryNode } from '../types/curriculum';

interface MemoryVisualizerProps {
  diagram: MemoryDiagramSpec;
}

export function MemoryVisualizer({ diagram }: MemoryVisualizerProps) {
  const stackNodes = diagram.nodes.filter((n) => n.zone === 'stack');
  const heapNodes = diagram.nodes.filter((n) => n.zone === 'heap');

  const nodeHeight = 74;
  const nodeGap = 14;
  const maxRows = Math.max(stackNodes.length, heapNodes.length, 1);
  const svgHeight = Math.max(150, 36 + maxRows * (nodeHeight + nodeGap));

  const positions = new Map<string, { x: number; y: number; w: number; h: number }>();

  const hasHeap = heapNodes.length > 0;
  const stackX = 20;
  const stackW = hasHeap ? 210 : 220;
  const heapX = 330;
  const heapW = 210;

  stackNodes.forEach((n, idx) => {
    positions.set(n.id, {
      x: stackX,
      y: 34 + idx * (nodeHeight + nodeGap),
      w: stackW,
      h: nodeHeight,
    });
  });

  heapNodes.forEach((n, idx) => {
    positions.set(n.id, {
      x: heapX,
      y: 34 + idx * (nodeHeight + nodeGap),
      w: heapW,
      h: nodeHeight,
    });
  });

  // If single column (stack only) and pointers point to other stack vars, route arrows cleanly on the right
  const svgWidth = hasHeap ? 560 : 480;

  const renderNodeBox = (node: MemoryNode, pos: { x: number; y: number; w: number; h: number }) => {
    const borderColor = node.isFreed
      ? '#F43F5E'
      : node.isUninitialized
      ? '#F59E0B'
      : node.pointsToId !== undefined
      ? '#38BDF8'
      : '#334155';

    const fillColor = node.isFreed ? '#1E131B' : '#151D2B';

    return (
      <g key={node.id}>
        <rect
          x={pos.x}
          y={pos.y}
          width={pos.w}
          height={pos.h}
          rx={8}
          fill={fillColor}
          stroke={borderColor}
          strokeWidth={1.5}
          strokeDasharray={node.isFreed ? '5 3' : undefined}
        />
        {/* Header strip inside memory cell: name + type | address */}
        <text
          x={pos.x + 12}
          y={pos.y + 21}
          fill="#E2E8F0"
          fontSize="12"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          {node.name}
          <tspan fill="#64748B" fontWeight="400">
            {' '}
            ({node.type})
          </tspan>
        </text>
        <text
          x={pos.x + pos.w - 12}
          y={pos.y + 21}
          textAnchor="end"
          fill="#94A3B8"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          {node.address}
        </text>
        <line
          x1={pos.x + 10}
          y1={pos.y + 30}
          x2={pos.x + pos.w - 10}
          y2={pos.y + 30}
          stroke="#232E42"
          strokeWidth={1}
        />
        {/* Value */}
        <text
          x={pos.x + 12}
          y={pos.y + 54}
          fill={
            node.isFreed
              ? '#FB7185'
              : node.isUninitialized
              ? '#FBBF24'
              : node.pointsToId !== undefined
              ? '#38BDF8'
              : '#34D399'
          }
          fontSize="14"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          {node.isFreed ? `${node.value} (liberato)` : node.value}
        </text>
      </g>
    );
  };

  return (
    <div className="rounded-xl border border-[#232E42] bg-[#0E1420] p-4 space-y-2.5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="font-display text-sm font-semibold text-slate-100">
          {diagram.title}
        </h4>
        <span className="text-xs text-slate-400">Mappa concettuale RAM</span>
      </div>
      <p className="text-xs text-slate-400 leading-relaxed">{diagram.caption}</p>

      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full min-w-[340px] h-auto"
          role="img"
          aria-label={diagram.title}
        >
          <defs>
            <marker
              id="ptr-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 9 5 L 0 9 z" fill="#38BDF8" />
            </marker>
          </defs>

          <text
            x={stackX}
            y={18}
            fill="#94A3B8"
            fontSize="11"
            fontWeight="600"
            fontFamily="Public Sans, sans-serif"
          >
            STACK (variabili locali)
          </text>
          {hasHeap && (
            <text
              x={heapX}
              y={18}
              fill="#94A3B8"
              fontSize="11"
              fontWeight="600"
              fontFamily="Public Sans, sans-serif"
            >
              HEAP (malloc / calloc)
            </text>
          )}

          {stackNodes.map((n) => renderNodeBox(n, positions.get(n.id)!))}
          {heapNodes.map((n) => renderNodeBox(n, positions.get(n.id)!))}

          {/* Arrows from pointers to target memory cells */}
          {diagram.nodes.map((node, idx) => {
            if (!node.pointsToId) return null;
            const from = positions.get(node.id);
            const to = positions.get(node.pointsToId);
            if (!from || !to) return null;

            const startX = from.x + from.w;
            const startY = from.y + from.h * 0.65;

            if (hasHeap && node.zone === 'stack') {
              const endX = to.x - 4;
              const endY = to.y + to.h * 0.5;
              const midX = (startX + endX) / 2;
              return (
                <path
                  key={`arrow-${node.id}`}
                  d={`M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`}
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth={2}
                  markerEnd="url(#ptr-arrow)"
                />
              );
            }

            // Same-column curved pointer arrow on the right margin
            const laneOffset = 46 + (idx % 3) * 26;
            const ctrlX = Math.max(startX, to.x + to.w) + laneOffset;
            const endX = to.x + to.w + 4;
            const endY = to.y + to.h * 0.5;
            return (
              <path
                key={`arrow-${node.id}`}
                d={`M ${startX} ${startY} C ${ctrlX} ${startY}, ${ctrlX} ${endY}, ${endX} ${endY}`}
                fill="none"
                stroke="#38BDF8"
                strokeWidth={2}
                markerEnd="url(#ptr-arrow)"
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
}
