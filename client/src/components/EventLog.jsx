import { useState } from "react";
import { ScrollText, Zap, AlertTriangle, CheckCircle2 } from "lucide-react";
import { formatTime } from "../utils";

const TYPE_META = {
  ACTION: { label: "Action", icon: Zap, cls: "log-action" },
  EVENT: { label: "Event", icon: AlertTriangle, cls: "log-event" },
  RESOLVED: { label: "Resolved", icon: CheckCircle2, cls: "log-resolved" },
};

export default function EventLog({ events }) {
  const [filterType, setFilterType] = useState("ALL");

  const filtered =
    filterType === "ALL" ? events : events.filter((e) => e.type === filterType);

  return (
    <section className="panel log-panel" aria-label="City Event Log">
      <div className="panel-header">
        <div className="panel-title-group">
          <ScrollText size={17} className="panel-icon" />
          <h2>Event Log</h2>
          <span className="log-count">{filtered.length}</span>
        </div>

        <div className="log-filters">
          {["ALL", "EVENT", "ACTION", "RESOLVED"].map((t) => (
            <button
              key={t}
              type="button"
              className={`log-filter-btn ${filterType === t ? "active" : ""}`}
              onClick={() => setFilterType(t)}
            >
              {t === "ALL" ? "All" : TYPE_META[t].label}
            </button>
          ))}
        </div>
      </div>

      <div className="log-list">
        {filtered.length === 0 ? (
          <div className="log-empty">No events recorded yet.</div>
        ) : (
          filtered.map((item) => {
            const meta = TYPE_META[item.type] || TYPE_META.ACTION;
            const Icon = meta.icon;
            return (
              <div key={item.id} className={`log-item ${meta.cls}`}>
                <span className="log-badge">
                  <Icon size={12} />
                  {meta.label}
                </span>
                <span className="log-message">{item.message}</span>
                <time className="log-time" dateTime={new Date(item.timestamp).toISOString()}>
                  {formatTime(item.timestamp)}
                </time>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}
