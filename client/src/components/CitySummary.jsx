import { Activity, Car, Heart, Leaf, Zap, AlertTriangle } from "lucide-react";
import { getHappinessColor, getLevelInfo, formatTime } from "../utils";

export default function CitySummary({ summary, activeEventCount, lastUpdated, isOffline }) {
  if (!summary) return null;

  const happinessColor = getHappinessColor(summary.happiness);
  const trafficInfo = getLevelInfo(summary.avgTraffic);
  const powerInfo = getLevelInfo(summary.avgPower);
  const pollutionInfo = getLevelInfo(summary.avgPollution);

  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (summary.happiness / 100) * circumference;

  return (
    <section className="summary-grid" aria-label="City Summary">
      {/* Happiness Hero Card */}
      <div className="summary-card happiness-card">
        <div className="happiness-ring-wrap">
          <svg className="happiness-ring" width="80" height="80" viewBox="0 0 80 80">
            <circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="7"
            />
            <circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke={happinessColor}
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 40 40)"
              style={{ transition: "stroke-dashoffset 0.5s ease, stroke 0.4s ease" }}
            />
          </svg>
          <div className="happiness-value" style={{ color: happinessColor }}>
            {summary.happiness}
          </div>
        </div>
        <div className="summary-meta">
          <div className="summary-label">
            <Heart size={15} style={{ color: happinessColor }} />
            <span>City Happiness</span>
          </div>
          <div className="summary-sub">
            {summary.happiness >= 70
              ? "Citizens are thriving"
              : summary.happiness >= 40
              ? "Moderate satisfaction"
              : "Citizens need attention"}
          </div>
          <div className="summary-sync">
            <span className={`sync-dot ${isOffline ? "offline" : "online"}`} />
            <span>
              {isOffline
                ? "Stale data"
                : lastUpdated
                ? `Updated ${formatTime(lastUpdated)}`
                : "Live"}
            </span>
          </div>
        </div>
      </div>

      {/* Avg Traffic */}
      <div className="summary-card">
        <div className="summary-card-top">
          <span className="summary-label">
            <Car size={15} /> Avg Traffic
          </span>
          <span
            className="level-pill"
            style={{ color: trafficInfo.color, background: trafficInfo.bg, borderColor: trafficInfo.border }}
          >
            {trafficInfo.label}
          </span>
        </div>
        <div className="summary-big-num" style={{ color: trafficInfo.color }}>
          {summary.avgTraffic}
          <span className="unit">/100</span>
        </div>
        <div className="mini-bar-track">
          <div
            className="mini-bar-fill"
            style={{ width: `${summary.avgTraffic}%`, background: trafficInfo.color }}
          />
        </div>
      </div>

      {/* Avg Power */}
      <div className="summary-card">
        <div className="summary-card-top">
          <span className="summary-label">
            <Zap size={15} /> Avg Power
          </span>
          <span
            className="level-pill"
            style={{ color: powerInfo.color, background: powerInfo.bg, borderColor: powerInfo.border }}
          >
            {powerInfo.label}
          </span>
        </div>
        <div className="summary-big-num" style={{ color: powerInfo.color }}>
          {summary.avgPower}
          <span className="unit">/100</span>
        </div>
        <div className="mini-bar-track">
          <div
            className="mini-bar-fill"
            style={{ width: `${summary.avgPower}%`, background: powerInfo.color }}
          />
        </div>
      </div>

      {/* Avg Pollution */}
      <div className="summary-card">
        <div className="summary-card-top">
          <span className="summary-label">
            <Leaf size={15} /> Avg Pollution
          </span>
          <span
            className="level-pill"
            style={{
              color: pollutionInfo.color,
              background: pollutionInfo.bg,
              borderColor: pollutionInfo.border,
            }}
          >
            {pollutionInfo.label}
          </span>
        </div>
        <div className="summary-big-num" style={{ color: pollutionInfo.color }}>
          {summary.avgPollution}
          <span className="unit">/100</span>
        </div>
        <div className="mini-bar-track">
          <div
            className="mini-bar-fill"
            style={{ width: `${summary.avgPollution}%`, background: pollutionInfo.color }}
          />
        </div>
      </div>

      {/* Active Alerts */}
      <div className={`summary-card ${activeEventCount > 0 ? "has-alerts" : ""}`}>
        <div className="summary-card-top">
          <span className="summary-label">
            <Activity size={15} /> Grid Status
          </span>
          {activeEventCount > 0 ? (
            <span className="alert-count-badge">
              <AlertTriangle size={12} /> {activeEventCount} Active
            </span>
          ) : (
            <span className="level-pill level-ok">Nominal</span>
          )}
        </div>
        <div className="summary-big-num" style={{ color: activeEventCount > 0 ? "#f97316" : "#22c55e" }}>
          {activeEventCount === 0 ? "All Clear" : `${activeEventCount} Alert${activeEventCount > 1 ? "s" : ""}`}
        </div>
        <div className="summary-sub">
          {activeEventCount > 0
            ? "Resolve incidents on affected districts"
            : "No active city emergencies"}
        </div>
      </div>
    </section>
  );
}
