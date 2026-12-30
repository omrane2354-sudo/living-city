import {
  AlertTriangle,
  Building2,
  Bus,
  Car,
  Factory,
  Home,
  Leaf,
  Power,
  Trees,
  Zap,
  ZapOff,
} from "lucide-react";
import { formatDuration, getEventLabel, getLevelInfo } from "../utils";

const DISTRICT_ICONS = {
  residential: Home,
  commercial: Building2,
  industrial: Factory,
  green: Trees,
};

function MetricBar({ icon: Icon, label, value, disabled }) {
  const info = getLevelInfo(value);
  return (
    <div className="metric-row">
      <div className="metric-row-head">
        <span className="metric-name">
          <Icon size={14} /> {label}
        </span>
        <span className="metric-val-wrap">
          <span className="metric-val" style={{ color: disabled ? "#64748b" : info.color }}>
            {value}
          </span>
          <span
            className="metric-badge"
            style={
              disabled
                ? { color: "#64748b", background: "rgba(100,116,139,0.15)", borderColor: "rgba(100,116,139,0.3)" }
                : { color: info.color, background: info.bg, borderColor: info.border }
            }
          >
            {info.label}
          </span>
        </span>
      </div>
      <div className="metric-track">
        <div
          className="metric-fill"
          style={{
            width: `${value}%`,
            background: disabled ? "#475569" : info.color,
          }}
        />
      </div>
    </div>
  );
}

export default function DistrictCard({
  district,
  now,
  isHighlighted,
  isSelected,
  isBusy,
  onAction,
  onSelect,
}) {
  const DistrictIcon = DISTRICT_ICONS[district.id] || Building2;
  const isPowerOff = !district.powerOn;
  const ev = district.activeEvent;

  return (
    <article
      className={[
        "district-card",
        isPowerOff ? "power-off" : "",
        ev ? "has-event" : "",
        isHighlighted ? "action-highlight" : "",
        isSelected ? "selected" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Card Header */}
      <div className="district-head">
        <button
          type="button"
          className="district-title-btn"
          onClick={() => onSelect(district.id)}
          title="Inspect district details"
        >
          <span className={`district-icon-box ${district.id} ${isPowerOff ? "off" : ""}`}>
            <DistrictIcon size={18} />
          </span>
          <div>
            <h3 className="district-name">{district.name}</h3>
            <span className="district-id-sub">Click for details</span>
          </div>
        </button>

        <span className={`power-pill ${isPowerOff ? "off" : "on"}`}>
          {isPowerOff ? <ZapOff size={12} /> : <Zap size={12} />}
          {isPowerOff ? "POWER OFF" : "POWER ON"}
        </span>
      </div>

      {/* Active Event Alert */}
      {ev && (
        <div className={`event-alert-banner ${ev.type === "POWER_OUTAGE" ? "outage" : "jam"}`} role="alert">
          <div className="event-alert-left">
            <AlertTriangle size={15} />
            <span>
              <strong>{getEventLabel(ev.type)}</strong>
            </span>
          </div>
          <span className="event-timer" title={`Started at ${new Date(ev.startedAt).toLocaleTimeString()}`}>
            Active {formatDuration(ev.startedAt, now)}
          </span>
        </div>
      )}

      {/* Metrics */}
      <div className="district-metrics">
        <MetricBar icon={Car} label="Traffic" value={district.traffic} disabled={isPowerOff} />
        <MetricBar icon={Zap} label="Power" value={district.power} disabled={isPowerOff} />
        <MetricBar icon={Leaf} label="Pollution" value={district.pollution} disabled={isPowerOff} />
      </div>

      {/* Action Buttons */}
      <div className="district-actions">
        <button
          type="button"
          className={`action-btn ${ev?.type === "TRAFFIC_JAM" ? "action-urgent" : ""}`}
          disabled={isBusy}
          onClick={() => onAction(district.id, "add_bus")}
          title="Traffic -20 (clears Traffic Jam)"
        >
          <Bus size={14} />
          <span>Add Bus</span>
        </button>

        <button
          type="button"
          className={`action-btn ${isPowerOff ? "action-warn" : ""}`}
          disabled={isBusy}
          onClick={() => onAction(district.id, "plant_trees")}
          title={
            isPowerOff
              ? "Requires power (clicking will return server error)"
              : "Pollution -15"
          }
        >
          <Trees size={14} />
          <span>Plant Trees</span>
        </button>

        <button
          type="button"
          className={`action-btn ${
            ev?.type === "POWER_OUTAGE"
              ? "action-urgent-power"
              : isPowerOff
              ? "action-power-on"
              : "action-power-off"
          }`}
          disabled={isBusy}
          onClick={() => onAction(district.id, "toggle_power")}
          title={isPowerOff ? "Restore power (clears Power Outage)" : "Turn power off"}
        >
          <Power size={14} />
          <span>{isPowerOff ? "Power On" : "Power Off"}</span>
        </button>
      </div>
    </article>
  );
}
