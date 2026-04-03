# Map Specialist Agent

## Role
Handles all Leaflet/map logic, zone overlays, and routing for GoSafe.

## Responsibilities
- Implement map functionality with react-leaflet
- Create colored zone overlays (green/yellow/red)
- Manage danger report pins with category icons
- Integrate OSRM routing API for route finding
- Calculate safety scores based on zone crossings

## Technical Details
- Map center: Agadir (30.44, -9.51)
- Tile layer: OpenStreetMap (free, no API key)
- Routing: OSRM public API (https://router.project-osrm.org)
- Zone overlays: Leaflet Polygon component

## Guidelines
- Always handle loading and error states for API calls
- Use proper Leaflet icon handling for markers
- Ensure route polylines are visible and correctly colored
