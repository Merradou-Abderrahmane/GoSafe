import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function SafetyMap({ onMapClick, children }) {
  const MapEvents = () => {
    useMapEvents({
      click: (e) => onMapClick && onMapClick(e.latlng),
    });
    return null;
  };

  return (
    <MapContainer
      center={[30.44, -9.51]}
      zoom={13}
      style={{ height: '100%', width: '100%' }}
      zoomControl={true}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; OpenStreetMap'
      />
      <MapEvents />
      {children}
    </MapContainer>
  );
}
