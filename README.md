# Direct Link Access Monitoring & Intrusion Detection Dashboard

Production-ready full-stack web app for tracking **direct visits only** using an embedded JavaScript snippet. No redirects, no short links.

## Highlights
- Direct-link tracking via embedded script only
- Real-time alerts with Socket.io
- Geo + device fingerprinting (UAParser + IP geolocation)
- Analytics, charts, CSV export
- Google Maps visualization with clustering + heatmap
- Suspicious activity detection

## Folder Structure
- `backend/` Express + MongoDB + Socket.io API
- `frontend/` React + Vite + Tailwind UI

## Quick Start

### 1) Backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### 2) Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Environment
See `backend/.env.example` and `frontend/.env.example`.

## Tracking Script
The script is generated per site from the dashboard. It **must** be embedded on the target website to track visits. No redirects are used or supported.

## Notes
- Geolocation is approximate and IP-based.
- Tracking only occurs when the embedded script runs on the target site.

## API Endpoints (Backend)
- `POST /api/track` — tracking endpoint (public)
- `GET /api/sites` — list sites
- `POST /api/sites` — create site
- `GET /api/sites/:id/script` — generate tracking snippet
- `POST /api/sites/:id/toggle` — enable/disable tracking
- `GET /api/visits` — list visits with filters
- `GET /api/visits/overview` — totals
- `GET /api/visits/timeseries` — line chart data
- `GET /api/visits/devices` — device breakdown
- `GET /api/visits/browsers` — browser usage
- `GET /api/visits/countries` — top countries
- `GET /api/visits/export` — CSV export
