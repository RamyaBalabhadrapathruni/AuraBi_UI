# TransEnergy Dashboard

Lightweight Vite + React frontend prototype for the TransEnergy analytics dashboard.

Quick start (Windows PowerShell):

```powershell
npm install
npm run dev
```

The app uses mock data by default; set `VITE_WEBHOOK_URL` to point at a real webhook endpoint and remove `useMock:true` calls in `fetchInsights` to test live fetches.
# TransEnergy Analytics Dashboard (Prototype)

Problem Statement
-----------------
TransEnergy Ltd operates a global logistics network for energy commodities. The company needs an actionable analytics dashboard that surfaces shipping inefficiencies, vendor performance gaps, financial anomalies, and predictive alerts so operations, procurement, and finance teams can make fast, data-driven decisions.

This repository contains a lightweight Vite + React prototype that demonstrates a design and implementation approach for a secure, dark-themed analytics dashboard tailored to TransEnergy's needs.

Product Requirements (PRD)
-------------------------
- Purpose: Provide an executive and operational view into shipments, vendors, costs, and predicted risks with clear, prioritized recommendations and workflow actions.
- Users: Operations Managers, Vendor Managers, Finance Analysts, Risk & Compliance.
- Key Features:
	- Shipping Insights: High-level KPIs, route-level duration and reliability metrics.
	- Geographic Patterns: Map-driven view of high-traffic corridors and risk zones.
	- Performance Analytics: Time-series charts, vendor ranking, duration intelligence.
	- Vendor Intelligence: Vendor profiles, reliability scores, and recommended actions.
	- Cost Intelligence: Estimated vs actual cost analysis, anomalies, and optimization opportunities.
	- Predictive Alerts: ML-style rules that flag shipments at risk for delay, disruption, or cost overrun.
	- Recommendations Panel: Consolidated, deduplicated, actionable next steps with deep-links, priority picker (persisted to `localStorage`), send-to-mail, and Mark Done history.
	- Workflows: Deep-links to dashboard sections, vendor detail rows, and mailto flows for quick stakeholder outreach.

Design Principles
-----------------
- Actionable by default: recommendations are first-class objects with priority, deep-links, and history.
- Lightweight & composable: minimal dependencies so the UI can be embedded or extended into larger platforms.
- Privacy-aware: mock data used by default; webhook integration is optional and controlled through environment variables.
- Extensible data model: JSON-backed insights allow easy augmentation with more telemetry or ML outputs.

Architecture Overview
---------------------
- Framework: Vite + React 18 with functional components and hooks.
- Routing: Client-side routing to pages like `Dashboard`, `Vendors`, `Costs`, `Alerts`, `Analytics`.
- Visualization: Recharts for charts and React-Leaflet for map visualizations.
- Data: `src/data/insights.json` (mock dataset) and `src/services/api.js` with a `fetchInsights` helper.
- State: Local component state + `localStorage` for persisted recommendation priorities and completed history.
- Components:
	- `src/pages/Dashboard.jsx`: Main hub with anchors and sections for insights and recommendations.
	- `src/widgets/PerformanceChart.jsx`: Time-series visualization and KPIs.
	- `src/widgets/MapView.jsx`: Risk and volume map overlays.
	- `src/widgets/AlertsPanel.jsx`: Predictive alerts and recommended actions.
	- `src/widgets/RecommendationsPanel.jsx`: Priority picker, deep-links, mail flow, mark-done and history.

Repository Layout
-----------------
`src/` - Application source files

- `src/main.jsx` - App entry and router
- `src/App.jsx` - Layout and top-level navigation
- `src/pages/` - Page-level views (Dashboard, Vendors, Costs, Alerts, Analytics)
- `src/widgets/` - UI components and visualizations
- `src/services/api.js` - Data access layer (mock + webhook fetch)
- `src/data/insights.json` - Sample merged insights JSON (used by default)

Run Locally (Windows PowerShell)
-------------------------------
Open PowerShell and run:

```powershell
cd "c:/Users/stalreja/source/repos/Agent RAG";
npm install;
npm run dev;
```

Environment & Configuration
---------------------------
- By default the app reads local mock data. To enable live webhook fetches, set the environment variable `VITE_WEBHOOK_URL` to your endpoint and update the call in `src/services/api.js` to disable the `useMock` flag.
- To run against a local JSON file, ensure `src/data/insights.json` is present and contains valid JSON.

Developer Notes
---------------
- Local persistence: Recommendations priorities and completion history are stored in `localStorage` under keys `recommendations:priorities` and `recommendations:history`.
- Deep-links: Each recommendation includes an anchor (`#section-id`) or vendor row link (`/vendors#vendor-LogiTrans`) to jump directly to context.
- Send-to-mail: The UI composes `mailto:` links with a suggested subject and body. For automated emailing, integrate a backend worker that accepts selected recommendations and sends messages via SMTP or an email API.

Why This Approach Wins
----------------------
- Rapid iteration: Vite + React provide immediate feedback during development and make it easy to prototype UI/UX-driven analytics features.
- Actionability-first: Recommendations are curated, prioritized, and actionable with click-to-email and deep-links, turning analysis into operational tasks.
- Portable data model: The JSON-based insights export can be produced by any analytics pipeline or ML model and dropped into the UI with minimal transformation.

Next Steps
----------
- Hook the frontend to a backend that emits `insights.json` over a webhook or API.
- Add user authentication and role-based views for secure access control.
- Implement server-side email queuing and audit logging for the send-to-mail workflow.
- Add unit tests for critical components and a lightweight E2E test harness for the main flows.

Credits & License
-----------------
This prototype was generated to demonstrate product direction and implementation. Integrate into your internal codebase and adjust licensing as required.

