import { Polyline, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useEffect, useState } from 'react';

const createMarkerIcon = (type) => {
  const isStart = type === 'start';
  const html = `
    <div style="
      width: 34px; height: 34px;
      background: ${isStart ? '#22C55E' : '#EF4444'};
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 4px 12px rgba(0,0,0,0.25);
      display: flex; align-items: center; justify-content: center;
      color: white; font-weight: 800; font-size: 13px;
      font-family: 'Plus Jakarta Sans', sans-serif;
    ">${isStart ? 'A' : 'B'}</div>
  `;
  return L.divIcon({ html, className: '', iconSize: [34, 34], iconAnchor: [17, 17] });
};

export default function RouteDisplay({ route, safetyScore, startPoint, endPoint }) {
  const map = useMap();
  const [animatedRoute, setAnimatedRoute] = useState([]);
  const [showFull, setShowFull] = useState(false);

  useEffect(() => {
    if (route && route.length > 0) {
      const bounds = L.latLngBounds(route.map(([lat, lng]) => [lat, lng]));
      map.fitBounds(bounds, { padding: [50, 50] });

      if (!showFull) {
        let idx = 0;
        const interval = setInterval(() => {
          idx += Math.ceil(route.length / 50);
          if (idx >= route.length) {
            setAnimatedRoute(route);
            setShowFull(true);
            clearInterval(interval);
          } else {
            setAnimatedRoute(route.slice(0, idx));
          }
        }, 20);
        return () => clearInterval(interval);
      }
    }
  }, [route, map, showFull]);

  useEffect(() => {
    setAnimatedRoute([]);
    setShowFull(false);
  }, [route]);

  if (!route || route.length === 0) return null;

  const color = safetyScore >= 80 ? '#22C55E' : safetyScore >= 50 ? '#EAB308' : '#EF4444';

  return (
    <>
      <Polyline
        positions={animatedRoute.length > 0 ? animatedRoute : route}
        pathOptions={{ color, weight: 6, opacity: 0.85, lineCap: 'round', lineJoin: 'round', dashArray: showFull ? null : '10, 10' }}
      />
      {showFull && startPoint && (
        <Marker position={[startPoint.lat, startPoint.lng]} icon={createMarkerIcon('start')} />
      )}
      {showFull && endPoint && (
        <Marker position={[endPoint.lat, endPoint.lng]} icon={createMarkerIcon('end')} />
      )}
    </>
  );
}
