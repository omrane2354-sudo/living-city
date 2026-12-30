import { AlertTriangle, Car, Leaf, Zap, ZapOff } from "lucide-react";
import { formatDuration, getEventLabel, getLevelInfo } from "../utils";

function DistrictIllustration({ id, powerOn, pollution, traffic, activeEvent }) {
  const isJam = activeEvent?.type === "TRAFFIC_JAM";
  const litWindow = powerOn ? "#fde047" : "#1e293b";
  const litAccent = powerOn ? "#38bdf8" : "#1e293b";
  const smokeOpacity = Math.min(0.85, Math.max(0.15, pollution / 100));

  if (id === "residential") {
    return (
      <svg viewBox="0 0 220 110" className="map-svg" aria-hidden="true">
        {/* Ground */}
        <rect x="0" y="84" width="220" height="26" rx="4" fill={powerOn ? "#1e293b" : "#0f172a"} />
        {/* Houses */}
        <g>
          <polygon points="22,52 42,36 62,52" fill={powerOn ? "#f97316" : "#334155"} />
          <rect x="26" y="52" width="32" height="32" fill={powerOn ? "#334155" : "#1e293b"} />
          <rect x="32" y="58" width="8" height="8" rx="1" fill={litWindow} />
          <rect x="44" y="58" width="8" height="8" rx="1" fill={litWindow} />
          <rect x="38" y="70" width="8" height="14" fill="#0f172a" />
        </g>
        <g>
          <rect x="74" y="40" width="36" height="44" rx="2" fill={powerOn ? "#475569" : "#1e293b"} />
          <rect x="80" y="46" width="8" height="8" rx="1" fill={litWindow} />
          <rect x="96" y="46" width="8" height="8" rx="1" fill={litAccent} />
          <rect x="80" y="60" width="8" height="8" rx="1" fill={litAccent} />
          <rect x="96" y="60" width="8" height="8" rx="1" fill={litWindow} />
        </g>
        <g>
          <polygon points="122,56 140,42 158,56" fill={powerOn ? "#ef4444" : "#334155"} />
          <rect x="125" y="56" width="30" height="28" fill={powerOn ? "#334155" : "#1e293b"} />
          <rect x="131" y="62" width="7" height="7" rx="1" fill={litWindow} />
          <rect x="142" y="62" width="7" height="7" rx="1" fill={litWindow} />
        </g>
        {/* Trees */}
        <circle cx="182" cy="68" r="12" fill={powerOn ? "#16a34a" : "#14532d"} />
        <rect x="180" y="76" width="4" height="8" fill="#451a03" />
        {/* Animated road cars */}
        <rect
          x="10"
          y="92"
          width="14"
          height="6"
          rx="2"
          fill={isJam ? "#ef4444" : "#38bdf8"}
          className={isJam ? "car-jam" : "car-drive"}
          style={{ animationDuration: `${Math.max(1.8, 6 - traffic / 20)}s` }}
        />
        <rect
          x="100"
          y="92"
          width="14"
          height="6"
          rx="2"
          fill={isJam ? "#f97316" : "#facc15"}
          className={isJam ? "car-jam" : "car-drive-delay"}
          style={{ animationDuration: `${Math.max(2.2, 7 - traffic / 20)}s` }}
        />
      </svg>
    );
  }

  if (id === "commercial") {
    return (
      <svg viewBox="0 0 220 110" className="map-svg" aria-hidden="true">
        <rect x="0" y="84" width="220" height="26" rx="4" fill={powerOn ? "#1e293b" : "#0f172a"} />
        {/* Skyscrapers */}
        <rect x="24" y="30" width="28" height="54" rx="2" fill={powerOn ? "#334155" : "#1e293b"} />
        <rect x="60" y="14" width="34" height="70" rx="2" fill={powerOn ? "#475569" : "#1e293b"} />
        <rect x="75" y="6" width="4" height="8" fill={powerOn ? "#ef4444" : "#334155"} />
        <rect x="102" y="24" width="30" height="60" rx="2" fill={powerOn ? "#334155" : "#1e293b"} />
        <rect x="140" y="38" width="36" height="46" rx="2" fill={powerOn ? "#475569" : "#1e293b"} />
        {/* Lit grid windows */}
        {[36, 48, 60].map((y) => (
          <g key={y}>
            <rect x="29" y={y} width="6" height="6" fill={litAccent} />
            <rect x="40" y={y} width="6" height="6" fill={litWindow} />
          </g>
        ))}
        {[22, 34, 46, 58].map((y) => (
          <g key={y}>
            <rect x="66" y={y} width="8" height="6" fill={litWindow} />
            <rect x="80" y={y} width="8" height="6" fill={litAccent} />
          </g>
        ))}
        {[32, 44, 56].map((y) => (
          <g key={y}>
            <rect x="108" y={y} width="7" height="6" fill={litWindow} />
            <rect x="119" y={y} width="7" height="6" fill={litAccent} />
          </g>
        ))}
        {[46, 58].map((y) => (
          <g key={y}>
            <rect x="146" y={y} width="8" height="6" fill={litAccent} />
            <rect x="160" y={y} width="8" height="6" fill={litWindow} />
          </g>
        ))}
        {/* Traffic */}
        <rect
          x="16"
          y="92"
          width="16"
          height="6"
          rx="2"
          fill={isJam ? "#ef4444" : "#22c55e"}
          className={isJam ? "car-jam" : "car-drive"}
        />
        <rect
          x="120"
          y="92"
          width="16"
          height="6"
          rx="2"
          fill={isJam ? "#ef4444" : "#38bdf8"}
          className={isJam ? "car-jam" : "car-drive-delay"}
        />
      </svg>
    );
  }

  if (id === "industrial") {
    return (
      <svg viewBox="0 0 220 110" className="map-svg" aria-hidden="true">
        <rect x="0" y="84" width="220" height="26" rx="4" fill={powerOn ? "#1e293b" : "#0f172a"} />
        {/* Smokestacks */}
        <rect x="38" y="24" width="10" height="40" fill={powerOn ? "#475569" : "#1e293b"} />
        <rect x="64" y="18" width="12" height="46" fill={powerOn ? "#475569" : "#1e293b"} />
        <rect x="134" y="28" width="10" height="36" fill={powerOn ? "#475569" : "#1e293b"} />
        {/* Smoke puffs */}
        {powerOn && (
          <g opacity={smokeOpacity}>
            <circle cx="43" cy="18" r="6" fill="#94a3b8" className="smoke-puff" />
            <circle cx="70" cy="12" r="8" fill="#cbd5e1" className="smoke-puff-delay" />
            <circle cx="139" cy="20" r="6" fill="#94a3b8" className="smoke-puff" />
          </g>
        )}
        {/* Factory body */}
        <polygon points="24,60 54,44 54,60 84,44 84,60 114,44 114,84 24,84" fill={powerOn ? "#334155" : "#1e293b"} />
        <rect x="120" y="54" width="66" height="30" fill={powerOn ? "#3f3f46" : "#1e293b"} />
        <rect x="34" y="66" width="12" height="8" fill={litWindow} />
        <rect x="64" y="66" width="12" height="8" fill={litWindow} />
        <rect x="134" y="64" width="16" height="8" fill={litAccent} />
        <rect x="158" y="64" width="16" height="8" fill={litWindow} />
        {/* Heavy truck */}
        <rect
          x="20"
          y="91"
          width="22"
          height="7"
          rx="2"
          fill={isJam ? "#ef4444" : "#f59e0b"}
          className={isJam ? "car-jam" : "car-drive"}
        />
      </svg>
    );
  }

  // Green Zone
  return (
    <svg viewBox="0 0 220 110" className="map-svg" aria-hidden="true">
      <rect x="0" y="84" width="220" height="26" rx="4" fill={powerOn ? "#14532d" : "#0f172a"} />
      {/* Rolling hills */}
      <ellipse cx="70" cy="84" rx="65" ry="18" fill={powerOn ? "#166534" : "#1e293b"} />
      <ellipse cx="160" cy="84" rx="55" ry="14" fill={powerOn ? "#15803d" : "#1e293b"} />
      {/* Wind turbine */}
      <rect x="158" y="34" width="4" height="46" fill="#cbd5e1" />
      <g className={powerOn ? "turbine-spin" : ""} style={{ transformOrigin: "160px 34px" }}>
        <line x1="160" y1="34" x2="160" y2="14" stroke="#e2e8f0" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="160" y1="34" x2="177" y2="44" stroke="#e2e8f0" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="160" y1="34" x2="143" y2="44" stroke="#e2e8f0" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <circle cx="160" cy="34" r="3" fill="#38bdf8" />
      {/* Trees */}
      <g className="tree-sway">
        <rect x="34" y="64" width="5" height="16" fill="#451a03" />
        <circle cx="36.5" cy="54" r="14" fill={powerOn ? "#22c55e" : "#14532d"} />
        <rect x="64" y="58" width="5" height="20" fill="#451a03" />
        <circle cx="66.5" cy="46" r="16" fill={powerOn ? "#16a34a" : "#14532d"} />
        <rect x="98" y="66" width="5" height="14" fill="#451a03" />
        <circle cx="100.5" cy="56" r="12" fill={powerOn ? "#4ade80" : "#14532d"} />
      </g>
      {/* Eco bus */}
      <rect
        x="30"
        y="92"
        width="18"
        height="6"
        rx="2"
        fill={isJam ? "#ef4444" : "#4ade80"}
        className={isJam ? "car-jam" : "car-drive"}
      />
    </svg>
  );
}

export default function IllustratedMap({
  districts,
  now,
  selectedId,
  highlightedId,
  onSelect,
}) {
  return (
    <section className="city-map-shell" aria-label="Interactive Illustrated City Map">
      <div className="map-grid">
        {/* Central Power & Transit Hub */}
        <div className="map-hub" aria-hidden="true">
          <Zap size={16} />
          <span>GRID</span>
        </div>

        {districts.map((d) => {
          const tInfo = getLevelInfo(d.traffic);
          const pInfo = getLevelInfo(d.power);
          const eInfo = getLevelInfo(d.pollution);
          const ev = d.activeEvent;
          const isOff = !d.powerOn;

          return (
            <button
              key={d.id}
              type="button"
              onClick={() => onSelect(d.id)}
              className={[
                "map-tile",
                isOff ? "power-off" : "",
                ev ? "has-event" : "",
                selectedId === d.id ? "selected" : "",
                highlightedId === d.id ? "action-highlight" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <div className="map-tile-top">
                <span className="map-tile-name">{d.name}</span>
                <span className={`power-pill ${isOff ? "off" : "on"}`}>
                  {isOff ? <ZapOff size={11} /> : <Zap size={11} />}
                  {isOff ? "OFF" : "ON"}
                </span>
              </div>

              <DistrictIllustration
                id={d.id}
                powerOn={d.powerOn}
                pollution={d.pollution}
                traffic={d.traffic}
                activeEvent={ev}
              />

              {ev && (
                <div className="map-event-pill">
                  <AlertTriangle size={12} />
                  <span>{getEventLabel(ev.type)}</span>
                  <span className="map-event-time">{formatDuration(ev.startedAt, now)}</span>
                </div>
              )}

              <div className="map-mini-metrics">
                <span style={{ color: isOff ? "#64748b" : tInfo.color }}>
                  <Car size={12} /> {d.traffic}
                </span>
                <span style={{ color: isOff ? "#64748b" : pInfo.color }}>
                  <Zap size={12} /> {d.power}
                </span>
                <span style={{ color: isOff ? "#64748b" : eInfo.color }}>
                  <Leaf size={12} /> {d.pollution}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
