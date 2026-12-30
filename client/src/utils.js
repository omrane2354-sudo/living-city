/**
 * Level color rules:
 * 0–39: low (green)
 * 40–69: medium (yellow)
 * 70–100: high (red)
 */
export function getLevelInfo(value) {
  if (value <= 39) {
    return {
      level: "low",
      label: "Low",
      color: "#22c55e",
      bg: "rgba(34, 197, 94, 0.14)",
      border: "rgba(34, 197, 94, 0.35)",
      textClass: "level-low",
    };
  }
  if (value <= 69) {
    return {
      level: "medium",
      label: "Medium",
      color: "#eab308",
      bg: "rgba(234, 179, 8, 0.14)",
      border: "rgba(234, 179, 8, 0.35)",
      textClass: "level-medium",
    };
  }
  return {
    level: "high",
    label: "High",
    color: "#ef4444",
    bg: "rgba(239, 68, 68, 0.16)",
    border: "rgba(239, 68, 68, 0.4)",
    textClass: "level-high",
  };
}

/**
 * Happiness is inverted: high happiness is good (green), low is bad (red).
 */
export function getHappinessColor(value) {
  if (value >= 70) return "#22c55e";
  if (value >= 40) return "#eab308";
  return "#ef4444";
}

export function formatDuration(startedAt, now = Date.now()) {
  const diffSec = Math.max(0, Math.floor((now - startedAt) / 1000));
  const hrs = Math.floor(diffSec / 3600);
  const mins = Math.floor((diffSec % 3600) / 60);
  const secs = diffSec % 60;
  if (hrs > 0) return `${hrs}h ${mins}m ${secs}s`;
  if (mins > 0) return `${mins}m ${String(secs).padStart(2, "0")}s`;
  return `${secs}s`;
}

export function formatTime(ts) {
  return new Date(ts).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export function getEventLabel(type) {
  if (type === "TRAFFIC_JAM") return "Traffic Jam";
  if (type === "POWER_OUTAGE") return "Power Outage";
  return type;
}
