# The Living City — Urban Operations Dashboard

A real-time city monitoring and management dashboard built with **React + Vite**, paired with the Living City Node.js simulation server.

---

## Features

### Core Dashboard
- **Real-Time City Polling:** Polls `GET /api/city` every 2 seconds to display live **Traffic**, **Power**, and **Pollution** across all 4 districts (`Residential`, `Commercial`, `Industrial`, and `Green Zone`).
- **Color-Coded Level Indicators:**
  - **0–39 (Low):** Green
  - **40–69 (Medium):** Yellow
  - **70–100 (High):** Red
- **Power-Off State:** Districts with `powerOn: false` transition to a dark, desaturated, disabled visual state with a clear `POWER OFF` indicator.
- **City Summary HUD:** Displays City Happiness (with a dynamic radial gauge), Average Traffic, Average Power, Average Pollution, and active alert count.
- **District Actions & Feedback:** Every district includes **Add Bus** (`add_bus`), **Plant Trees** (`plant_trees`), and **Power On / Power Off** (`toggle_power`). Buttons are disabled while a request is in flight, server success/error messages appear as toast notifications, and the affected district flashes with a highlight ring on success.
- **Active Event Alerts & Live Timers:** Districts experiencing a `TRAFFIC_JAM` or `POWER_OUTAGE` display a prominent alert banner with a live elapsed timer computed from `startedAt`.
- **Event Log:** Polls `GET /api/events?since=<timestamp>` and renders entries newest-first with timestamps and distinct visual styling for `ACTION`, `EVENT`, and `RESOLVED` types, plus type filters.
- **Connection Loss Recovery:** Displays a sticky **"Connection lost"** banner when the server is unreachable, preserves the last known city state on screen, and automatically retries every 2 seconds until connectivity is restored.

### Bonus Features
- **Interactive Illustrated & Animated City Map:** Custom SVG/CSS city map with animated vehicles (slowing/flashing during traffic jams), rising industrial smoke, spinning wind turbines, lit/dark building windows based on power state, and a central grid hub.
- **City Trends Chart:** Interactive SVG area/line chart powered by `GET /api/city/history?limit=30` with metric tabs (`Happiness`, `Pollution`, `Traffic`, `Power`) and hover tooltips.
- **District Inspector Panel:** Click any district on the map or card header to open a dedicated detail panel with stats, incident resolution hints, and quick actions.
- **Filter & Sort Controls:** Filter districts by `All`, `Active Events`, or `Power Off`, and sort by Traffic, Pollution, Power, or Name.
- **Responsive Layout:** Adapts cleanly across desktop, tablet, and mobile viewports.

---

## Setup & Running Locally

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or newer

### 1. Start the Simulation Server
```bash
cd server
npm install
npm start
```
The API server runs at **http://localhost:4000**.

To test error handling in chaos mode (~10% random `500` responses):
```bash
npm run start:chaos
```

### 2. Start the Frontend Client
In a new terminal:
```bash
cd client
npm install
npm run dev
```
Open the URL printed by Vite (typically **http://localhost:5173**) in your browser.

---

## Project Structure

```text
living-city/
├── server/                 # Unmodified simulation API server (port 4000)
└── client/                 # React + Vite frontend dashboard
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── api.js          # API client (API_BASE = http://localhost:4000)
        ├── utils.js        # Level colors, duration & timestamp formatters
        ├── App.jsx         # Polling, state management, connection handling
        ├── index.css       # Dark control-room theme, animations, responsive grid
        └── components/
            ├── CitySummary.jsx
            ├── DistrictCard.jsx
            ├── DistrictDetailPanel.jsx
            ├── EventLog.jsx
            ├── HistoryChart.jsx
            └── IllustratedMap.jsx
```

---

## Screenshots

> Add screenshots of your running dashboard here before submitting (e.g., `docs/dashboard.png`).
