# GoSafe — AI-Powered Women's Safety Platform for Morocco

## Project Overview

GoSafe is a hackathon demo app that helps women in Moroccan cities navigate safely using crowdsourced danger reports and real-time route safety scoring. The demo focuses on Agadir and showcases three screens: Safety Map, Report a Danger, and Safe Route Finder.

## Tech Stack

- **Frontend**: React 18 + Vite 5 + TailwindCSS 3
- **Map**: Leaflet.js + react-leaflet + OpenStreetMap tiles
- **Routing**: OSRM public API (https://router.project-osrm.org)
- **AI**: Opencode API for safety tips and route briefings
- **State**: React useState/useContext (no Redux)
- **Language**: French UI for Moroccan jury

## How to Run

```bash
npm install
npm run dev
```

## Environment Setup

Create a `.env` file in the root directory:

```
VITE_OPENCODE_API_KEY=your_opencode_api_key_here
```

The API key is loaded via `import.meta.env.VITE_OPENCODE_API_KEY` — never hardcode it.

## Folder Structure

```
src/
├── components/
│   ├── Map/
│   │   ├── SafetyMap.jsx          # Main map with zone overlays
│   │   ├── DangerZoneOverlay.jsx  # Colored zone rendering
│   │   └── ReportPin.jsx           # Individual danger pin
│   ├── Report/
│   │   ├── ReportForm.jsx          # Danger report submission form
│   │   └── ReportsFeed.jsx         # Last 5 reports sidebar
│   ├── Route/
│   │   ├── RouteFinder.jsx         # Start/end point inputs
│   │   ├── RouteDisplay.jsx        # Route drawing + safety score
│   │   └── SafetyBriefing.jsx      # AI-generated route advice
│   └── UI/
│       ├── Badge.jsx               # "Powered by AI" badge
│       └── Header.jsx              # App header
├── data/
│   └── seedReports.js              # 15 hardcoded danger reports
├── services/
│   ├── opencodeApi.js              # Opencode AI API calls
│   └── routingService.js           # OSRM routing API
├── context/
│   └── AppContext.jsx              # Global state (reports, route)
├── hooks/
│   └── useAppState.js              # Custom state hook
├── App.jsx                         # Main app with 3-screen nav
├── main.jsx                        # Entry point
└── index.css                       # Tailwind + custom styles
```

## Naming Conventions

- **Components**: PascalCase (e.g., `SafetyMap.jsx`)
- **Functions**: camelCase (e.g., `generateSafetyTip`)
- **Files**: camelCase for JS/JSX files, lowercase with dashes for styles
- **Constants**: UPPER_SNAKE_CASE (e.g., `DANGER_ZONES`)

## Component Map

| Screen | Component | Responsibility |
|--------|-----------|----------------|
| Map | `SafetyMap` | Leaflet map, zone overlays, click handling |
| Map | `DangerZoneOverlay` | Renders colored polygon zones |
| Map | `ReportPin` | Icon markers for danger reports |
| Report | `ReportForm` | Form with category, location, description |
| Report | `ReportsFeed` | Live-updating list of last 5 reports |
| Route | `RouteFinder` | Start/end inputs |
| Route | `RouteDisplay` | Draws route, shows safety score |
| Route | `SafetyBriefing` | AI-generated French/Darija advice |

## Color Palette

- **Primary**: Deep Purple `#4A1B8A`
- **Accent**: Coral `#FF6B6B`
- **Background**: White `#FFFFFF`
- **Safe Zone**: Green `#22C55E`
- **Caution Zone**: Yellow `#EAB308`
- **Danger Zone**: Red `#EF4444`
- **Text**: Dark Gray `#1F2937`

## API Integrations

### Opencode AI API
- Endpoint: `https://opencode.ai/api/v1/chat/completions`
- Used for: Safety tips on new reports, route briefings
- Prompt strategy: French-first, brief Darija phrases, safety-focused

### OSRM Routing API
- Endpoint: `https://router.project-osrm.org/route/v1/driving/{lng},{lat};{lng},{lat}`
- Used for: Actual road routing within Agadir
- Returns: GeoJSON route geometry, distance, duration

## Seed Data

15 danger reports across Agadir neighborhoods:
- Talborjt, Hay Mohammadi, Bensergao, Centre Ville
- Categories: harassment, poor_lighting, unsafe_area, suspicious_person
- Realistic coordinates around Agadir (30.42°N to 30.47°N, -9.60°W to -9.48°W)

## Demo Checklist

- [ ] Map loads centered on Agadir with zone overlays
- [ ] Click to drop report pin
- [ ] AI generates safety tip on submit
- [ ] Route finder draws path between 2 points
- [ ] Route shows safety score + AI briefing
- [ ] Mobile responsive
- [ ] No crashes during 2-minute demo
