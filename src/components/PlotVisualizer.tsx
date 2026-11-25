import { PlotPreviewSpec } from '../types/curriculum';

interface PlotVisualizerProps {
  spec: PlotPreviewSpec;
}

export function PlotVisualizer({ spec }: PlotVisualizerProps) {
  const width = 520;
  const height = 240;
  const padL = 52;
  const padR = 20;
  const padT = 20;
  const padB = 42;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const allPts = spec.series.flatMap((s) => s.points);
  const xs = allPts.map((p) => p.x);
  const ys = allPts.flatMap((p) => [p.y - (p.err ?? 0), p.y + (p.err ?? 0)]);

  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(0, ...ys);
  const maxY = Math.max(...ys);

  const spanX = maxX - minX || 1;
  const spanY = maxY - minY || 1;

  const mapX = (x: number) => padL + ((x - minX) / spanX) * plotW;
  const mapY = (y: number) => padT + plotH - ((y - minY) / spanY) * plotH;

  const yTicks = [minY, minY + spanY * 0.5, maxY];
  const xTicks = [minX, minX + spanX * 0.5, maxX];

  return (
    <div className="rounded-xl border border-[#232E42] bg-[#0E1420] p-4 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-display text-sm font-semibold text-slate-100">
          {spec.title}
        </h4>
        <span className="text-xs text-slate-400">Anteprima grafico risultante</span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto"
        role="img"
        aria-label={spec.title}
      >
        {/* Grid lines */}
        {yTicks.map((yt, i) => {
          const py = mapY(yt);
          return (
            <g key={`yt-${i}`}>
              <line
                x1={padL}
                y1={py}
                x2={width - padR}
                y2={py}
                stroke="#1E293B"
                strokeDasharray="3 3"
              />
              <text
                x={padL - 8}
                y={py + 4}
                textAnchor="end"
                fill="#94A3B8"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {yt.toFixed(1)}
              </text>
            </g>
          );
        })}

        {xTicks.map((xt, i) => {
          const px = mapX(xt);
          return (
            <text
              key={`xt-${i}`}
              x={px}
              y={height - padB + 16}
              textAnchor="middle"
              fill="#94A3B8"
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
            >
              {xt.toFixed(1)}
            </text>
          );
        })}

        {/* Axes */}
        <line x1={padL} y1={padT} x2={padL} y2={height - padB} stroke="#475569" strokeWidth={1.2} />
        <line
          x1={padL}
          y1={height - padB}
          x2={width - padR}
          y2={height - padB}
          stroke="#475569"
          strokeWidth={1.2}
        />

        {/* Axis labels */}
        <text
          x={padL + plotW / 2}
          y={height - 6}
          textAnchor="middle"
          fill="#CBD5E1"
          fontSize="11"
        >
          {spec.xLabel}
        </text>
        <text
          x={14}
          y={padT + plotH / 2}
          textAnchor="middle"
          fill="#CBD5E1"
          fontSize="11"
          transform={`rotate(-90 14 ${padT + plotH / 2})`}
        >
          {spec.yLabel}
        </text>

        {/* Data Series */}
        {spec.series.map((series, sIdx) => {
          if (series.type === 'bar') {
            const barW = Math.max(12, Math.min(34, plotW / (series.points.length * 1.4)));
            const baseZero = mapY(Math.max(0, minY));
            return (
              <g key={`ser-${sIdx}`}>
                {series.points.map((pt, pIdx) => {
                  const cx = mapX(pt.x);
                  const top = mapY(pt.y);
                  const h = Math.max(2, baseZero - top);
                  return (
                    <rect
                      key={pIdx}
                      x={cx - barW / 2}
                      y={top}
                      width={barW}
                      height={h}
                      rx={2}
                      fill={series.color}
                      fillOpacity={0.75}
                      stroke={series.color}
                    />
                  );
                })}
              </g>
            );
          }

          if (series.type === 'errorbar') {
            return (
              <g key={`ser-${sIdx}`}>
                {series.points.map((pt, pIdx) => {
                  const cx = mapX(pt.x);
                  const cy = mapY(pt.y);
                  const errTop = mapY(pt.y + (pt.err ?? 0));
                  const errBot = mapY(pt.y - (pt.err ?? 0));
                  return (
                    <g key={pIdx}>
                      <line x1={cx} y1={errTop} x2={cx} y2={errBot} stroke={series.color} strokeWidth={1.5} />
                      <line x1={cx - 4} y1={errTop} x2={cx + 4} y2={errTop} stroke={series.color} strokeWidth={1.5} />
                      <line x1={cx - 4} y1={errBot} x2={cx + 4} y2={errBot} stroke={series.color} strokeWidth={1.5} />
                      <circle cx={cx} cy={cy} r={3.5} fill={series.color} />
                    </g>
                  );
                })}
              </g>
            );
          }

          const pathD = series.points
            .map((pt, pIdx) => `${pIdx === 0 ? 'M' : 'L'} ${mapX(pt.x)} ${mapY(pt.y)}`)
            .join(' ');
          return (
            <g key={`ser-${sIdx}`}>
              {series.type === 'line' && (
                <path
                  d={pathD}
                  fill="none"
                  stroke={series.color}
                  strokeWidth={2.2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
              {series.points.map((pt, pIdx) => (
                <circle
                  key={pIdx}
                  cx={mapX(pt.x)}
                  cy={mapY(pt.y)}
                  r={3}
                  fill={series.color}
                />
              ))}
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
        {spec.series.map((s, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <span
              className="inline-block h-2.5 w-2.5 rounded-sm"
              style={{ backgroundColor: s.color }}
            />
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
