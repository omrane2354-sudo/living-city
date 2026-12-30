import { useState } from "react";
import { TrendingUp } from "lucide-react";
import { formatTime } from "../utils";

const METRICS = [
  { key: "happiness", label: "Happiness", color: "#22c55e" },
  { key: "avgPollution", label: "Pollution", color: "#ef4444" },
  { key: "avgTraffic", label: "Traffic", color: "#eab308" },
  { key: "avgPower", label: "Power", color: "#38bdf8" },
];

export default function HistoryChart({ history }) {
  const [selectedMetric, setSelectedMetric] = useState("happiness");
  const [hoverIdx, setHoverIdx] = useState(null);

  const metric = METRICS.find((m) => m.key === selectedMetric) || METRICS[0];
  const data = history && history.length > 0 ? history : [];

  const width = 560;
  const height = 180;
  const padL = 34;
  const padR = 14;
  const padT = 14;
  const padB = 26;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  const points = data.map((item, idx) => {
    const x =
      data.length === 1
        ? padL + innerW / 2
        : padL + (idx / (data.length - 1)) * innerW;
    const val = Math.max(0, Math.min(100, Number(item[metric.key] ?? 0)));
    const y = padT + innerH - (val / 100) * innerH;
    return { x, y, val, ts: item.timestamp };
  });

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPoints =
    points.length > 0
      ? `${points[0].x},${padT + innerH} ${polylinePoints} ${points[points.length - 1].x},${padT + innerH}`
      : "";

  const hovered = hoverIdx !== null && points[hoverIdx] ? points[hoverIdx] : null;
  const latest = points.length > 0 ? points[points.length - 1] : null;

  return (
    <section className="panel chart-panel" aria-label="City History Chart">
      <div className="panel-header">
        <div className="panel-title-group">
          <TrendingUp size={17} className="panel-icon" />
          <h2>City Trends</h2>
          {latest && (
            <span className="chart-current-val" style={{ color: metric.color }}>
              {hovered ? `${hovered.val}/100 (${formatTime(hovered.ts)})` : `Now: ${latest.val}/100`}
            </span>
          )}
        </div>
        <div className="metric-tabs" role="tablist">
          {METRICS.map((m) => (
            <button
              key={m.key}
              type="button"
              role="tab"
              aria-selected={selectedMetric === m.key}
              className={`metric-tab ${selectedMetric === m.key ? "active" : ""}`}
              style={
                selectedMetric === m.key
                  ? { borderColor: m.color, color: m.color, background: `${m.color}1a` }
                  : undefined
              }
              onClick={() => setSelectedMetric(m.key)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {data.length === 0 ? (
        <div className="chart-empty">Collecting city telemetry...</div>
      ) : (
        <div className="chart-svg-wrap">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="chart-svg"
            onMouseLeave={() => setHoverIdx(null)}
          >
            <defs>
              <linearGradient id={`grad-${metric.key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={metric.color} stopOpacity="0.32" />
                <stop offset="100%" stopColor={metric.color} stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Horizontal grid lines */}
            {[0, 25, 50, 75, 100].map((tick) => {
              const y = padT + innerH - (tick / 100) * innerH;
              return (
                <g key={tick}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={width - padR}
                    y2={y}
                    stroke="rgba(255,255,255,0.07)"
                    strokeDasharray={tick === 0 ? undefined : "3 3"}
                  />
                  <text
                    x={padL - 6}
                    y={y + 3}
                    textAnchor="end"
                    fill="#64748b"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {/* Area & Line */}
            {points.length > 1 && (
              <>
                <polygon points={areaPoints} fill={`url(#grad-${metric.key})`} />
                <polyline
                  fill="none"
                  stroke={metric.color}
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  points={polylinePoints}
                />
              </>
            )}

            {/* Hover vertical guide */}
            {hovered && (
              <line
                x1={hovered.x}
                y1={padT}
                x2={hovered.x}
                y2={padT + innerH}
                stroke="rgba(255,255,255,0.22)"
                strokeDasharray="3 3"
              />
            )}

            {/* Interactive hit targets & dots */}
            {points.map((p, idx) => (
              <g key={p.ts + "-" + idx}>
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={hoverIdx === idx ? 5 : idx === points.length - 1 ? 4 : 2.2}
                  fill={metric.color}
                  stroke="#0f172a"
                  strokeWidth="1.5"
                  style={{ transition: "r 0.15s ease" }}
                />
                <rect
                  x={p.x - innerW / Math.max(points.length, 1) / 2}
                  y={padT}
                  width={Math.max(10, innerW / Math.max(points.length, 1))}
                  height={innerH}
                  fill="transparent"
                  onMouseEnter={() => setHoverIdx(idx)}
                  style={{ cursor: "crosshair" }}
                />
              </g>
            ))}

            {/* X-axis timestamps */}
            {points.length > 0 && (
              <>
                <text
                  x={padL}
                  y={height - 6}
                  fill="#64748b"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {formatTime(points[0].ts)}
                </text>
                {points.length > 2 && (
                  <text
                    x={padL + innerW / 2}
                    y={height - 6}
                    textAnchor="middle"
                    fill="#64748b"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {formatTime(points[Math.floor(points.length / 2)].ts)}
                  </text>
                )}
                <text
                  x={width - padR}
                  y={height - 6}
                  textAnchor="end"
                  fill="#64748b"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {formatTime(points[points.length - 1].ts)}
                </text>
              </>
            )}
          </svg>
        </div>
      )}
    </section>
  );
}
