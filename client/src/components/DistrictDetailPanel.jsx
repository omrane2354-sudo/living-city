import {
  AlertTriangle,
  Bus,
  Car,
  Leaf,
  Power,
  Trees,
  X,
  Zap,
  ZapOff,
} from "lucide-react";
import { formatDuration, getEventLabel, getLevelInfo } from "../utils";

const DISTRICT_DESCRIPTIONS = {
  residential: "Housing neighborhoods with steady commuter traffic and moderate power demand.",
  commercial: "High-density business core with heavy daytime transit and high electricity usage.",
  industrial: "Manufacturing hub driving city output with elevated power draw and emissions.",
  green: "Eco-parkland and renewable corridor buffering city pollution and transit load.",
};

export default function DistrictDetailPanel({
  district,
  now,
  isBusy,
  onAction,
  onClose,
}) {
  if (!district) return null;

  const isOff = !district.powerOn;
  const ev = district.activeEvent;
  const tInfo = getLevelInfo(district.traffic);
  const pInfo = getLevelInfo(district.power);
  const eInfo = getLevelInfo(district.pollution);

  return (
    <aside className="detail-panel" aria-label={`${district.name} Details`}>
      <div className="detail-header">
        <div>
          <span className="detail-eyebrow">District Inspector</span>
          <h2>{district.name}</h2>
        </div>
        <button
          type="button"
          className="detail-close-btn"
          onClick={onClose}
          aria-label="Close detail panel"
        >
          <X size={18} />
        </button>
      </div>

      <p className="detail-desc">
        {DISTRICT_DESCRIPTIONS[district.id] || "Monitored urban district."}
      </p>

      <div className="detail-status-row">
        <span className={`power-pill ${isOff ? "off" : "on"}`}>
          {isOff ? <ZapOff size={13} /> : <Zap size={13} />}
          {isOff ? "Grid Offline (Power Off)" : "Grid Online (Power On)"}
        </span>
      </div>

      {ev && (
        <div className={`event-alert-banner ${ev.type === "POWER_OUTAGE" ? "outage" : "jam"}`}>
          <div className="event-alert-left">
            <AlertTriangle size={16} />
            <div>
              <strong>{getEventLabel(ev.type)}</strong>
              <div className="detail-event-hint">
                {ev.type === "TRAFFIC_JAM"
                  ? "Use 'Add Bus' to clear this traffic jam."
                  : "Use 'Power On' to restore power and resolve outage."}
              </div>
            </div>
          </div>
          <span className="event-timer">{formatDuration(ev.startedAt, now)}</span>
        </div>
      )}

      <div className="detail-stats-grid">
        <div className="detail-stat-box">
          <span className="detail-stat-label">
            <Car size={14} /> Traffic
          </span>
          <strong style={{ color: isOff ? "#64748b" : tInfo.color }}>
            {district.traffic}/100
          </strong>
          <span className="detail-stat-level" style={{ color: tInfo.color }}>
            {tInfo.label}
          </span>
        </div>

        <div className="detail-stat-box">
          <span className="detail-stat-label">
            <Zap size={14} /> Power
          </span>
          <strong style={{ color: isOff ? "#64748b" : pInfo.color }}>
            {district.power}/100
          </strong>
          <span className="detail-stat-level" style={{ color: pInfo.color }}>
            {pInfo.label}
          </span>
        </div>

        <div className="detail-stat-box">
          <span className="detail-stat-label">
            <Leaf size={14} /> Pollution
          </span>
          <strong style={{ color: isOff ? "#64748b" : eInfo.color }}>
            {district.pollution}/100
          </strong>
          <span className="detail-stat-level" style={{ color: eInfo.color }}>
            {eInfo.label}
          </span>
        </div>
      </div>

      <div className="detail-actions">
        <h3>Dispatch Action</h3>
        <div className="detail-action-list">
          <button
            type="button"
            className="action-btn"
            disabled={isBusy}
            onClick={() => onAction(district.id, "add_bus")}
          >
            <Bus size={15} />
            <span>Add Bus (-20 Traffic)</span>
          </button>
          <button
            type="button"
            className="action-btn"
            disabled={isBusy}
            onClick={() => onAction(district.id, "plant_trees")}
          >
            <Trees size={15} />
            <span>Plant Trees (-15 Pollution)</span>
          </button>
          <button
            type="button"
            className={`action-btn ${isOff ? "action-power-on" : "action-power-off"}`}
            disabled={isBusy}
            onClick={() => onAction(district.id, "toggle_power")}
          >
            <Power size={15} />
            <span>{isOff ? "Restore Power (Power On)" : "Cut Power (Power Off)"}</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
