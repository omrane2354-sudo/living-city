export const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000";

async function parseJsonSafe(res) {
  const text = await res.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return { error: `Unexpected response (${res.status})` };
  }
}

export async function fetchCity(signal) {
  const res = await fetch(`${API_BASE}/api/city`, { signal });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(data.error || `Failed to fetch city (${res.status})`);
  }
  return data;
}

export async function fetchCityHistory(limit = 30, signal) {
  const res = await fetch(`${API_BASE}/api/city/history?limit=${limit}`, { signal });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(data.error || `Failed to fetch history (${res.status})`);
  }
  return data;
}

export async function fetchEvents(since = null, signal) {
  const url =
    since !== null
      ? `${API_BASE}/api/events?since=${encodeURIComponent(since)}`
      : `${API_BASE}/api/events`;
  const res = await fetch(url, { signal });
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(data.error || `Failed to fetch events (${res.status})`);
  }
  return data;
}

export async function postDistrictAction(districtId, action) {
  const res = await fetch(
    `${API_BASE}/api/districts/${encodeURIComponent(districtId)}/action`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action }),
    }
  );
  const data = await parseJsonSafe(res);
  if (!res.ok) {
    throw new Error(data.error || `Action failed (${res.status})`);
  }
  return data;
}
