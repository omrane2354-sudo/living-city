import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertOctagon,
  CheckCircle2,
  Filter,
  LayoutGrid,
  Map as MapIcon,
  RefreshCw,
  WifiOff,
  X,
} from "lucide-react";
import {
  fetchCity,
  fetchCityHistory,
  fetchEvents,
  postDistrictAction,
} from "./api";
import CitySummary from "./components/CitySummary";
import DistrictCard from "./components/DistrictCard";
import DistrictDetailPanel from "./components/DistrictDetailPanel";
import EventLog from "./components/EventLog";
import HistoryChart from "./components/HistoryChart";
import IllustratedMap from "./components/IllustratedMap";

export default function App() {
  const [cityData, setCityData] = useState(null);
  const [history, setHistory] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOffline, setIsOffline] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);

  const [now, setNow] = useState(() => Date.now());
  const [busyMap, setBusyMap] = useState({});
  const [highlightedId, setHighlightedId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [feedback, setFeedback] = useState(null); // { type: 'success'|'error', message }

  // Bonus: view mode, filter & sort
  const [viewMode, setViewMode] = useState("both"); // 'both' | 'map' | 'cards'
  const [filterBy, setFilterBy] = useState("all"); // 'all' | 'events' | 'power_off'
  const [sortBy, setSortBy] = useState("default"); // 'default' | 'traffic' | 'pollution' | 'power' | 'name'

  const lastEventTsRef = useRef(null);
  const highlightTimerRef = useRef(null);
  const feedbackTimerRef = useRef(null);

  const showFeedback = useCallback((type, message) => {
    setFeedback({ type, message });
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    feedbackTimerRef.current = setTimeout(() => {
      setFeedback(null);
    }, 4500);
  }, []);

  const pollAll = useCallback(async () => {
    try {
      const [cityRes, historyRes, eventsRes] = await Promise.all([
        fetchCity(),
        fetchCityHistory(30),
        fetchEvents(lastEventTsRef.current),
      ]);

      setCityData(cityRes);
      setHistory(Array.isArray(historyRes) ? historyRes : []);

      if (Array.isArray(eventsRes) && eventsRes.length > 0) {
        const maxTs = eventsRes[eventsRes.length - 1].timestamp;
        lastEventTsRef.current = maxTs;
        // Newest first in UI
        const incomingNewestFirst = [...eventsRes].reverse();
        setEvents((prev) => {
          const existingIds = new Set(prev.map((e) => e.id));
          const uniqueNew = incomingNewestFirst.filter((e) => !existingIds.has(e.id));
          return [...uniqueNew, ...prev].slice(0, 100);
        });
      }

      setIsOffline(false);
      setLastUpdated(Date.now());
      setLoading(false);
    } catch {
      setIsOffline(true);
      setLoading(false);
    }
  }, []);

  // Poll every 2 seconds
  useEffect(() => {
    pollAll();
    const id = setInterval(pollAll, 2000);
    return () => clearInterval(id);
  }, [pollAll]);

  // 1-second clock for live event duration timers
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const handleAction = async (districtId, action) => {
    setBusyMap((prev) => ({ ...prev, [districtId]: true }));
    try {
      const res = await postDistrictAction(districtId, action);
      showFeedback("success", res.message || "Action completed");

      // Briefly highlight that district
      setHighlightedId(districtId);
      if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
      highlightTimerRef.current = setTimeout(() => {
        setHighlightedId(null);
      }, 1400);

      // Immediately refresh state
      await pollAll();
    } catch (err) {
      showFeedback("error", err.message || "Action failed");
    } finally {
      setBusyMap((prev) => ({ ...prev, [districtId]: false }));
    }
  };

  const districts = cityData?.districts || [];

  const activeEventCount = useMemo(
    () => districts.filter((d) => Boolean(d.activeEvent)).length,
    [districts]
  );

  const visibleDistricts = useMemo(() => {
    let list = [...districts];
    if (filterBy === "events") {
      list = list.filter((d) => Boolean(d.activeEvent));
    } else if (filterBy === "power_off") {
      list = list.filter((d) => !d.powerOn);
    }

    if (sortBy === "traffic") {
      list.sort((a, b) => b.traffic - a.traffic);
    } else if (sortBy === "pollution") {
      list.sort((a, b) => b.pollution - a.pollution);
    } else if (sortBy === "power") {
      list.sort((a, b) => b.power - a.power);
    } else if (sortBy === "name") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }
    return list;
  }, [districts, filterBy, sortBy]);

  const selectedDistrict = useMemo(
    () => districts.find((d) => d.id === selectedId) || null,
    [districts, selectedId]
  );

  return (
    <div className="app-shell">
      {/* Connection Lost Banner */}
      {isOffline && (
        <div className="connection-banner" role="status" aria-live="polite">
          <div className="connection-banner-inner">
            <WifiOff size={18} />
            <span>
              <strong>Connection lost</strong> — Unable to reach city server. Keeping last known
              data and retrying automatically...
            </span>
            <RefreshCw size={15} className="spin" />
          </div>
        </div>
      )}

      {/* Top Header */}
      <header className="top-header">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            🏙️
          </div>
          <div>
            <h1>The Living City</h1>
            <p>Real-Time Urban Operations &amp; Grid Monitor</p>
          </div>
        </div>

        <div className="header-controls">
          <div className="view-switcher" role="group" aria-label="View mode">
            <button
              type="button"
              className={`view-btn ${viewMode === "both" ? "active" : ""}`}
              onClick={() => setViewMode("both")}
            >
              Split View
            </button>
            <button
              type="button"
              className={`view-btn ${viewMode === "map" ? "active" : ""}`}
              onClick={() => setViewMode("map")}
            >
              <MapIcon size={14} /> Map
            </button>
            <button
              type="button"
              className={`view-btn ${viewMode === "cards" ? "active" : ""}`}
              onClick={() => setViewMode("cards")}
            >
              <LayoutGrid size={14} /> Cards
            </button>
          </div>
        </div>
      </header>

      {/* Server Action Toast */}
      {feedback && (
        <div className={`toast ${feedback.type}`} role="alert">
          {feedback.type === "success" ? (
            <CheckCircle2 size={17} />
          ) : (
            <AlertOctagon size={17} />
          )}
          <span>{feedback.message}</span>
          <button
            type="button"
            className="toast-close"
            onClick={() => setFeedback(null)}
            aria-label="Dismiss message"
          >
            <X size={15} />
          </button>
        </div>
      )}

      {/* First-Load Loading State */}
      {loading ? (
        <main className="loading-state">
          <div className="loader-ring" />
          <h2>Connecting to Living City Simulation...</h2>
          <p>Fetching district telemetry, power grid status, and event logs.</p>
        </main>
      ) : !cityData ? (
        <main className="loading-state">
          <WifiOff size={36} className="offline-icon" />
          <h2>City Server Unreachable</h2>
          <p>Make sure the server is running on http://localhost:4000. Retrying automatically...</p>
        </main>
      ) : (
        <main className="dashboard-main">
          {/* City Summary HUD */}
          <CitySummary
            summary={cityData.summary}
            activeEventCount={activeEventCount}
            lastUpdated={lastUpdated}
            isOffline={isOffline}
          />

          {/* Filter & Sort Toolbar */}
          <div className="toolbar">
            <div className="toolbar-group">
              <span className="toolbar-label">
                <Filter size={14} /> Filter:
              </span>
              {[
                { key: "all", label: `All (${districts.length})` },
                { key: "events", label: `Active Events (${activeEventCount})` },
                {
                  key: "power_off",
                  label: `Power Off (${districts.filter((d) => !d.powerOn).length})`,
                },
              ].map((f) => (
                <button
                  key={f.key}
                  type="button"
                  className={`filter-chip ${filterBy === f.key ? "active" : ""}`}
                  onClick={() => setFilterBy(f.key)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="toolbar-group">
              <label htmlFor="sort-select" className="toolbar-label">
                Sort by:
              </label>
              <select
                id="sort-select"
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Default Order</option>
                <option value="traffic">Traffic (High → Low)</option>
                <option value="pollution">Pollution (High → Low)</option>
                <option value="power">Power (High → Low)</option>
                <option value="name">Name (A → Z)</option>
              </select>
            </div>
          </div>

          {/* Main Workspace: Districts + Optional Detail Inspector */}
          <div className={`workspace-grid ${selectedDistrict ? "with-detail" : ""}`}>
            <div className="workspace-primary">
              {visibleDistricts.length === 0 ? (
                <div className="empty-filter-state">
                  <p>No districts match the selected filter.</p>
                  <button
                    type="button"
                    className="filter-chip active"
                    onClick={() => setFilterBy("all")}
                  >
                    Show All Districts
                  </button>
                </div>
              ) : (
                <>
                  {(viewMode === "both" || viewMode === "map") && (
                    <IllustratedMap
                      districts={visibleDistricts}
                      now={now}
                      selectedId={selectedId}
                      highlightedId={highlightedId}
                      onSelect={(id) => setSelectedId((prev) => (prev === id ? null : id))}
                    />
                  )}

                  {(viewMode === "both" || viewMode === "cards") && (
                    <section className="districts-grid" aria-label="Districts">
                      {visibleDistricts.map((d) => (
                        <DistrictCard
                          key={d.id}
                          district={d}
                          now={now}
                          isHighlighted={highlightedId === d.id}
                          isSelected={selectedId === d.id}
                          isBusy={Boolean(busyMap[d.id])}
                          onAction={handleAction}
                          onSelect={(id) => setSelectedId((prev) => (prev === id ? null : id))}
                        />
                      ))}
                    </section>
                  )}
                </>
              )}
            </div>

            {selectedDistrict && (
              <DistrictDetailPanel
                district={selectedDistrict}
                now={now}
                isBusy={Boolean(busyMap[selectedDistrict.id])}
                onAction={handleAction}
                onClose={() => setSelectedId(null)}
              />
            )}
          </div>

          {/* Bottom Analytics & Event Log */}
          <div className="bottom-grid">
            <HistoryChart history={history} />
            <EventLog events={events} />
          </div>
        </main>
      )}
    </div>
  );
}
