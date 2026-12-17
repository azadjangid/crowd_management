# Crowd Management System

A responsive single-page dashboard for monitoring live crowd occupancy, footfall, dwell time, demographics and visitor entry/exit records across multiple sites — built for the Kloudspot Frontend Software Engineer technical assessment.

**Live demo:** _add your deployed URL here_
**API:** [Kloudspot staging backend](https://hiring-dev.internal.kloudspot.com) (Swagger docs at `/api-docs/`)

## Features

- **Authentication** — email/password login against `POST /api/auth/login`, JWT stored client-side, auto-logout on expiry, 401 responses redirect to login.
- **Overview dashboard**
  - Live Occupancy, Today's Footfall and Average Dwell Time summary cards (with selectable time range: 1h / 6h / 24h / 7d).
  - Occupancy time-series area chart (`/api/analytics/occupancy`).
  - Demographics (male vs female) time-series line chart (`/api/analytics/demographics`).
  - Live Alerts feed fed by Socket.IO `alert` events, and the Live Occupancy card updates in real time from `live_occupancy` events — no polling needed for either.
- **Crowd Entries page** — paginated, site-scoped visit log (`/api/analytics/entry-exit`) with visitor name, gender, zone, severity, entry/exit time and dwell time.
- **Multi-site support** — a site selector (from `/api/sites`) drives every screen; each site exposes high/medium/low security zones.
- Responsive layout (desktop → mobile), dark theme, loading/empty/error states throughout.

## Tech stack

- [Vite](https://vite.dev/) + React 19 + TypeScript
- React Router for client-side routing and route protection
- Tailwind CSS for styling
- [Recharts](https://recharts.org/) for the time-series charts
- [socket.io-client](https://socket.io/) for real-time alerts/occupancy
- Axios for REST calls, with a request interceptor that attaches the JWT and a response interceptor that handles 401s

## Project structure

```
src/
  api/            axios client + typed endpoint functions
  components/     Layout, StatCard, charts, AlertFeed, ProtectedRoute
  context/         AuthContext (session), SiteContext (selected site)
  hooks/           useAnalytics (polled REST data), useLiveFeed (Socket.IO)
  pages/           LoginPage, DashboardPage, EntriesPage
  types/           shared API/domain types
```

## Getting started

```bash
npm install
cp .env.example .env   # already pointed at the staging API by default
npm run dev
```

Open http://localhost:5173 and sign in with one of the staging accounts:

| Email | Password |
|---|---|
| test@test.com | 1234567890 |
| dummy@example.com | 1234567890 |

### Environment variables

| Variable | Description |
|---|---|
| `VITE_API_BASE_URL` | Base URL of the REST API (also used for Swagger-documented endpoints) |
| `VITE_SOCKET_URL` | Base URL for the Socket.IO connection (same host as the API) |

### Build

```bash
npm run build     # type-checks then builds to dist/
npm run preview   # serve the production build locally
```

## API integration notes

All data comes from the backend; the UI performs no local computation beyond chart formatting. Endpoints used:

- `POST /api/auth/login`
- `GET /api/sites`
- `POST /api/analytics/footfall`
- `POST /api/analytics/dwell`
- `POST /api/analytics/occupancy`
- `POST /api/analytics/demographics`
- `POST /api/analytics/entry-exit` (paginated)

Real-time updates arrive over Socket.IO (connected with the JWT as `auth.token`):

- `alert` — fired on each zone entry/exit (`direction`, `severity`, `zoneName`, `siteId`, …), rendered in the Live Alerts panel.
- `live_occupancy` — per-site/zone occupancy + gender counts, used to keep the Live Occupancy stat current without polling.

## Deployment

The app is a static SPA (no server-side rendering), so it can be deployed to any static host:

```bash
npm run build
```

Deploy the `dist/` folder to Vercel, Netlify, GitHub Pages, Render (static site) or similar. Set `VITE_API_BASE_URL` and `VITE_SOCKET_URL` as build-time environment variables on the host if you point it at a different backend.
