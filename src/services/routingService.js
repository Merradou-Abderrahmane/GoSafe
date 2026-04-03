// routingService - OSRM routing API integration
// Finds routes between points and calculates safety scores

const OSRM_URL = 'https://router.project-osrm.org/route/v1/driving';

export async function findRoute(start, end) {
  const url = `${OSRM_URL}/${start.lng},${start.lat};${end.lng},${end.lat}?overview=full&geometries=geojson`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Routing failed');
    
    const data = await response.json();
    
    if (data.code !== 'Ok' || !data.routes?.[0]) {
      throw new Error('No route found');
    }

    const route = data.routes[0];
    return {
      geometry: route.geometry.coordinates.map(([lng, lat]) => [lat, lng]),
      distance: (route.distance / 1000).toFixed(1) + ' km',
      duration: Math.round(route.duration / 60) + ' min',
      raw: route
    };
  } catch (err) {
    console.error('OSRM error:', err);
    return null;
  }
}

export function calculateSafetyScore(route, dangerZones) {
  if (!route || !dangerZones) return 100;

  let penalty = 0;
  const routePoints = route.geometry;

  for (const zone of dangerZones) {
    const zoneCenter = getZoneCenter(zone.coordinates);
    const zoneRadius = getZoneRadius(zone.coordinates);

    for (const point of routePoints) {
      const distance = getDistance(point, zoneCenter);
      if (distance < zoneRadius) {
        if (zone.level === 'danger') penalty += 30;
        else if (zone.level === 'caution') penalty += 10;
      }
    }
  }

  return Math.max(0, Math.min(100, 100 - penalty));
}

function getZoneCenter(coordinates) {
  const lats = coordinates.map(c => c[0]);
  const lngs = coordinates.map(c => c[1]);
  return [
    (Math.min(...lats) + Math.max(...lats)) / 2,
    (Math.min(...lngs) + Math.max(...lngs)) / 2
  ];
}

function getZoneRadius(coordinates) {
  const center = getZoneCenter(coordinates);
  const distances = coordinates.map(c => getDistance(c, center));
  return Math.max(...distances) * 1.5;
}

function getDistance(point1, point2) {
  const lat1 = point1[0], lng1 = point1[1];
  const lat2 = point2[0], lng2 = point2[1];
  return Math.sqrt(Math.pow(lat2 - lat1, 2) + Math.pow(lng2 - lng1, 2));
}
