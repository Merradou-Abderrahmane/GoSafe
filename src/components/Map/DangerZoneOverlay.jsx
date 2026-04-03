import { Polygon } from 'react-leaflet';

const ZONE_COLORS = {
  safe: { color: '#22C55E', fillColor: '#22C55E', fillOpacity: 0.15, weight: 2 },
  caution: { color: '#EAB308', fillColor: '#EAB308', fillOpacity: 0.25, weight: 2 },
  danger: { color: '#EF4444', fillColor: '#EF4444', fillOpacity: 0.35, weight: 2 },
};

export default function DangerZoneOverlay({ zones }) {
  return zones.map((zone, idx) => (
    <Polygon
      key={idx}
      positions={zone.coordinates}
      pathOptions={ZONE_COLORS[zone.level]}
    />
  ));
}
