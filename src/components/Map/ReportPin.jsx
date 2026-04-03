import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

const CATEGORY_CONFIG = {
  harassment: { color: '#EF4444', bg: '#FEF2F2', label: 'Harcèlement', emoji: '🚫' },
  poor_lighting: { color: '#F59E0B', bg: '#FFFBEB', label: 'Éclairage', emoji: '💡' },
  unsafe_area: { color: '#DC2626', bg: '#FEF2F2', label: 'Zone dangereuse', emoji: '⚠️' },
  suspicious_person: { color: '#8B5CF6', bg: '#F5F3FF', label: 'Personne suspecte', emoji: '👤' },
};

function createCustomIcon(category) {
  const config = CATEGORY_CONFIG[category] || CATEGORY_CONFIG.unsafe_area;
  const html = `
    <div style="
      position: relative;
      width: 36px;
      height: 44px;
      filter: drop-shadow(0 3px 6px rgba(0,0,0,0.2));
    ">
      <svg viewBox="0 0 36 44" width="36" height="44">
        <path d="M18 0C8.06 0 0 8.06 0 18c0 12.6 18 26 18 26s18-13.4 18-26C36 8.06 27.94 0 18 0z" fill="${config.color}" />
        <circle cx="18" cy="16" r="10" fill="${config.bg}" />
      </svg>
      <div style="
        position: absolute;
        top: 8px;
        left: 50%;
        transform: translateX(-50%);
        font-size: 14px;
        line-height: 1;
      ">${config.emoji}</div>
    </div>
  `;

  return L.divIcon({
    html,
    className: 'custom-marker-icon',
    iconSize: [36, 44],
    iconAnchor: [18, 44],
    popupAnchor: [0, -44],
  });
}

export default function ReportPin({ report }) {
  const config = CATEGORY_CONFIG[report.category] || CATEGORY_CONFIG.unsafe_area;

  return (
    <Marker
      position={[report.lat, report.lng]}
      icon={createCustomIcon(report.category)}
    >
      <Popup>
        <div className="min-w-[200px] p-3">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-base">{config.emoji}</span>
            <div>
              <h3 className="font-bold text-gray-900 text-xs">{config.label}</h3>
              <span className="text-[10px] text-gray-400">{report.timeOfDay}</span>
            </div>
          </div>
          <p className="text-xs text-gray-600 leading-relaxed mb-2">{report.description}</p>
          {report.address && (
            <p className="text-[10px] text-gray-400 flex items-center gap-1 mb-2">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              {report.address}
            </p>
          )}
          {report.safetyTip && (
            <div className="p-2 bg-primary-50 rounded-lg border border-primary-100">
              <p className="text-[10px] text-primary-700 leading-relaxed">
                <span className="font-bold">Conseil: </span>{report.safetyTip}
              </p>
            </div>
          )}
        </div>
      </Popup>
    </Marker>
  );
}
