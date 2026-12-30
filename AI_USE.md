# AI Use Disclosure

AI coding assistance (Google Antigravity) was used during the development of this project:

- **Architecture & Scaffolding:** Used to scaffold the React + Vite frontend structure inside `client/` and design the component breakdown (`CitySummary`, `IllustratedMap`, `DistrictCard`, `DistrictDetailPanel`, `HistoryChart`, `EventLog`).
- **UI & SVG Illustrations:** Used to generate the custom SVG district illustrations, CSS animations (traffic flow, smoke puffs, power-off dimming, action highlight), and responsive dark-theme styling in `client/src/index.css`.
- **API Integration & State Handling:** Used to implement the 2-second polling loop, incremental `/api/events?since=` fetching, offline connection-lost banner with automatic retry, and request-in-progress button locking in `client/src/App.jsx` and `client/src/api.js`.
- **Documentation:** Used to draft `README.md` and this `AI_USE.md` file.

All generated code was reviewed and verified against the unmodified `server/index.js` API contract.
