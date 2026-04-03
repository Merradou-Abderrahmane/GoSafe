# GoSafe Build Tasks

## Phase 1: Project Setup

- [x] Initialize Vite + React project
- [x] Install dependencies: react-leaflet, leaflet, tailwindcss, postcss, autoprefixer
- [x] Configure TailwindCSS with custom colors (purple, coral)
- [x] Set up folder structure per OPENCODE.md
- [x] Create `.env` template file
- [x] Add favicon and basic HTML template

## Phase 2: Core Components

### 2.1 App Shell
- [x] Create `AppContext.jsx` with global state (reports, route, activeScreen)
- [x] Create `App.jsx` with 3-screen navigation (Map, Report, Route)
- [x] Create `Header.jsx` with app title and navigation tabs
- [x] Style header with purple background, white text

### 2.2 Map Components
- [x] Create `SafetyMap.jsx` with Leaflet initialized on Agadir (30.44, -9.51)
- [x] Add OpenStreetMap tile layer
- [x] Create `DangerZoneOverlay.jsx` for colored zone polygons
- [x] Create `ReportPin.jsx` for danger marker icons
- [x] Add click handler on map to set report location
- [x] Display 15 seed reports as pins on load

### 2.3 Seed Data
- [x] Create `seedReports.js` with 15 realistic danger reports
- [x] Include: Talborjt, Hay Mohammadi, Bensergao, Centre Ville locations
- [x] Include categories: harassment, poor_lighting, unsafe_area, suspicious_person
- [x] Include realistic coordinates within Agadir area

## Phase 3: Report Screen

### 3.1 Report Form
- [x] Create `ReportForm.jsx` with fields:
  - Location (auto-filled from map click, or address input)
  - Category (dropdown: harassment, poor_lighting, unsafe_area, suspicious_person)
  - Time of day (morning, afternoon, evening, night)
  - Description (text area)
- [x] On submit: add report to context, show pin on map
- [x] Call AI for safety tip after submit
- [x] Reset form after successful submit

### 3.2 Reports Feed
- [x] Create `ReportsFeed.jsx` showing last 5 reports
- [x] Each item shows: category icon, time, truncated description
- [x] Live-update when new report submitted
- [x] Empty state message when no reports

## Phase 4: AI Integration

### 4.1 Opencode API Service
- [x] Create `opencodeApi.js` service
- [x] Implement `generateSafetyTip(report)` - returns French safety advice
- [x] Implement `generateRouteBriefing(route)` - returns French/Darija briefing
- [x] Handle API errors gracefully (fallback messages)
- [x] Use proper error handling for missing API key

### 4.2 AI Prompts
- [x] Safety tip prompt: short, actionable French advice based on report category
- [x] Route briefing prompt: brief route summary in French with Darija phrases

## Phase 5: Route Finder Screen

### 5.1 Route Finder Form
- [x] Create `RouteFinder.jsx` with Start and End inputs
- [x] Use Leaflet's geocoder or simple coordinate inputs
- [x] "Find Safe Route" button triggers routing

### 5.2 OSRM Routing
- [x] Create `routingService.js` for OSRM API calls
- [x] Implement `findRoute(start, end)` returning GeoJSON
- [x] Calculate safety score based on zones crossed (red=-30, yellow=-10, green=0)
- [x] Exclude red zones from route if possible

### 5.3 Route Display
- [x] Create `RouteDisplay.jsx` drawing route polyline on map
- [x] Show safety score badge (e.g., "87% safe")
- [x] Color route line: green (safe), yellow (caution)

### 5.4 Safety Briefing
- [x] Create `SafetyBriefing.jsx` component
- [x] Display AI-generated route advice
- [x] Show "Powered by AI" badge
- [x] French text with Darija phrases

## Phase 6: UI/UX Polish (Professional)

- [x] Apply purple (#4A1B8A) + coral (#FF6B6B) theme throughout
- [x] Ensure mobile responsiveness (flex, grid layouts)
- [x] Add loading states for AI calls
- [x] Add smooth transitions between screens
- [x] Test on mobile viewport (375px width)
- [x] Add skeleton loaders for all loading states
- [x] Implement toast notification system
- [x] Create circular safety score component
- [x] Improve map markers with custom SVGs
- [x] Add animated route drawing
- [x] Create professional empty states
- [x] Add hover/focus micro-interactions
- [x] Emergency action button with quick dial

## Phase 7: Testing & Verification

- [x] Verify map loads centered on Agadir
- [x] Verify 15 seed pins appear on map
- [x] Verify clicking map sets location in report form
- [x] Verify report submission adds pin and updates feed
- [x] Verify AI safety tip appears after report
- [x] Verify route finder draws between 2 points
- [x] Verify safety score displays correctly
- [x] Verify AI briefing appears for route
- [x] No console errors during 2-minute demo walkthrough

## Definition of Done

All checkboxes above must be checked. The app must run for 2 minutes without crashes on mobile viewport.
