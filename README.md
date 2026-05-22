# Hintro Dashboard

A responsive mock dashboard for Hintro, built with React + Vite. Integrates all mock APIs, handles both empty and active user states, and includes a feedback system with localStorage persistence.

---

## Setup & Run

```bash
git clone https://github.com/yourusername/hintro-dashboard
cd hintro-dashboard
npm install
npm run dev
```

Open `http://localhost:5173`

To build for production:
```bash
npm run build
npm run preview
```

---

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI framework |
| Vite | Build tool & dev server |
| React Router v6 | Client-side routing |
| Recharts | Data visualization |
| Lucide React | Icon library |
| CSS Modules + Custom Properties | Styling & theming |

No UI component library used — all components are custom-built.

---

## Features

- **Two user states** — Toggle between `u1` (empty/new user) and `u2` (active user with data) via the sidebar switcher
- **Live API integration** — All data fetched from `https://mock-backend-hintro.vercel.app/` using the `x-user-id` header
- **Empty states** — Every section handles zero-data gracefully with contextual empty state UI
- **Loading skeletons** — Shimmer placeholders while API calls are in progress
- **Feedback system** — Sidebar feedback modal with category, star rating, and message; stored in `localStorage` under key `hintro_feedback`
- **Call history** — Expandable rows with full session details, search, and pagination
- **Responsive** — Works on mobile, tablet, and desktop
- **Consistent theming** — All colors via CSS custom properties; zero hardcoded values

---

## Project Structure

```
src/
├── components/
│   ├── Sidebar/
│   │   ├── Sidebar.jsx         # Navigation + user toggle
│   │   ├── FeedbackModal.jsx   # Feedback with localStorage
│   │   └── *.css
│   ├── Dashboard/
│   │   ├── Dashboard.jsx       # Stats, usage, recent sessions
│   │   └── Dashboard.css
│   └── CallHistory/
│       ├── CallHistory.jsx     # Paginated + searchable call list
│       └── CallHistory.css
├── context/
│   └── UserContext.jsx         # Global user ID state (u1/u2)
├── hooks/
│   └── useFetch.js             # Generic async data hook
├── utils/
│   ├── api.js                  # API service layer
│   └── format.js               # Duration, date, time formatters
├── App.jsx
├── App.css
├── main.jsx
└── index.css                   # Design tokens + global styles
```

---

## API Integration

Base URL: `https://mock-backend-hintro.vercel.app`

| Endpoint | Used in |
|---|---|
| `GET /api/auth/profile` | Dashboard header (name, initials) |
| `GET /api/auth/dashboard` | Usage stats, subscription info |
| `GET /api/call-sessions/stats` | Stat cards, recent sessions |
| `GET /api/call-sessions?limit=N` | Call History page |

All requests pass `x-user-id: u1` or `x-user-id: u2` based on the active toggle.

---

## Assumptions & Notes

- The Figma design link in the PDF was not accessible, so the UI was designed based on the API schema, assignment requirements, and standard dashboard conventions. The structure and data mapping exactly follows the spec.
- `averageDuration` from the API is in seconds — displayed as `Xh Ym` or `Xm Ys` format.
- The feedback modal is triggered from the sidebar. Submissions are stored in `localStorage` as a JSON array under the key `hintro_feedback`.
- Knowledge Base, Notes, and Settings pages show a "coming soon" placeholder — the assignment only required Dashboard and the data endpoints provided.
- The user toggle in the sidebar simulates switching between accounts (u1 = empty new user, u2 = active user with randomized data).

---

## License

MIT
