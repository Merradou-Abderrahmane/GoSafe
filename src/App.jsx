import { useApp } from './context/AppContext';
import Header, { BottomNav } from './components/UI/Header';
import SafetyMap from './components/Map/SafetyMap';
import DangerZoneOverlay from './components/Map/DangerZoneOverlay';
import ReportPin from './components/Map/ReportPin';
import ReportForm from './components/Report/ReportForm';
import ReportsFeed from './components/Report/ReportsFeed';
import RouteFinder from './components/Route/RouteFinder';
import RouteDisplay from './components/Route/RouteDisplay';
import SafetyBriefing from './components/Route/SafetyBriefing';
import EmergencyButton from './components/UI/EmergencyButton';
import { SkeletonSafetyScore } from './components/UI/Skeleton';

function MapScreen() {
  const { reports, dangerZones, selectedLocation, setSelectedLocation, currentRoute, safetyScore, routeStart, routeEnd, filterCategory, setFilterCategory } = useApp();

  return (
    <div className="h-[calc(100vh-64px)] md:h-[calc(100vh-72px)] pb-16 md:pb-0">
      <div className="h-full flex flex-col lg:flex-row">
        <div className="flex-1 relative">
          <SafetyMap onMapClick={(latlng) => setSelectedLocation(latlng)}>
            <DangerZoneOverlay zones={dangerZones} />
            {reports.map(report => (
              <ReportPin key={report.id} report={report} />
            ))}
            {currentRoute && (
              <RouteDisplay
                route={currentRoute}
                safetyScore={safetyScore}
                startPoint={routeStart}
                endPoint={routeEnd}
              />
            )}
          </SafetyMap>

          {selectedLocation && (
            <div className="absolute top-4 left-4 right-4 z-[1000] animate-fade-in">
              <div className="bg-white rounded-2xl shadow-elevated border border-gray-100 p-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-gray-800">Position sélectionnée</p>
                  <p className="text-[11px] text-gray-400 font-mono truncate">{selectedLocation.lat.toFixed(5)}, {selectedLocation.lng.toFixed(5)}</p>
                </div>
                <button
                  onClick={() => setSelectedLocation(null)}
                  className="w-7 h-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          <div className="absolute bottom-4 left-4 right-4 z-[1000] lg:hidden">
            <div className="bg-white/95 backdrop-blur-xl rounded-2xl shadow-elevated border border-gray-100 max-h-48 overflow-y-auto scrollbar-hide">
              <ReportsFeed reports={reports} filterCategory={filterCategory} onFilterChange={setFilterCategory} />
            </div>
          </div>
        </div>

        <div className="hidden lg:block w-96 border-l border-gray-100 bg-white overflow-y-auto">
          <div className="p-4">
            <ReportsFeed reports={reports} filterCategory={filterCategory} onFilterChange={setFilterCategory} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ReportScreen() {
  const { selectedLocation, setSelectedLocation, addReport, setActiveScreen } = useApp();

  const handleSubmit = async (data) => {
    await addReport(data);
    setSelectedLocation(null);
    setActiveScreen('map');
  };

  return (
    <div className="min-h-[calc(100vh-64px)] md:min-h-[calc(100vh-72px)] pb-20 md:pb-8 pt-4">
      <div className="max-w-xl mx-auto px-4">
        <div className="card p-5 md:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-extrabold text-gray-900">Signaler un danger</h2>
            <p className="text-sm text-gray-400 mt-1">Aidez votre communauté en signalant les zones dangereuses</p>
          </div>
          <ReportForm
            onSubmit={handleSubmit}
            selectedLocation={selectedLocation}
            onLocationChange={setSelectedLocation}
          />
        </div>

        <div className="mt-6 card-flat p-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
              <svg className="w-4 h-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-700">Comment ça marche ?</p>
              <p className="text-[11px] text-gray-400 leading-relaxed mt-1">
                Sélectionnez une catégorie, le moment de la journée, et cliquez sur la carte pour indiquer l'emplacement.
                Votre signalement sera visible par tous les utilisateurs et contribuera à calculer les scores de sécurité des itinéraires.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function RouteScreen() {
  const { findSafeRoute, currentRoute, safetyScore, routeBriefing, routeStart, routeEnd, loading, dangerZones, reports } = useApp();

  return (
    <div className="min-h-[calc(100vh-64px)] md:min-h-[calc(100vh-72px)] pb-20 md:pb-8 pt-4">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-5 gap-4">
          <div className="lg:col-span-3 order-2 lg:order-1 space-y-4">
            <div className="card overflow-hidden" style={{ height: '50vh', minHeight: '300px' }}>
              <SafetyMap onMapClick={() => {}}>
                <DangerZoneOverlay zones={dangerZones} />
                {reports.map(report => (
                  <ReportPin key={report.id} report={report} />
                ))}
                {currentRoute && (
                  <RouteDisplay
                    route={currentRoute}
                    safetyScore={safetyScore}
                    startPoint={routeStart}
                    endPoint={routeEnd}
                  />
                )}
              </SafetyMap>
            </div>

            {currentRoute && safetyScore !== null ? (
              <div className="space-y-4 animate-fade-in">
                <SafetyBriefing briefing={routeBriefing} loading={loading} safetyScore={safetyScore} />
              </div>
            ) : !currentRoute ? (
              <SkeletonSafetyScore />
            ) : null}
          </div>

          <div className="lg:col-span-2 order-1 lg:order-2">
            <div className="card p-5 lg:sticky lg:top-20">
              <RouteFinder onFindRoute={findSafeRoute} loading={loading} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const { activeScreen, setActiveScreen, reports, dangerZones } = useApp();

  const stats = {
    reports: reports.length,
    zones: dangerZones.length,
  };

  return (
    <div className="min-h-screen bg-[#F5F5F7]">
      <Header activeScreen={activeScreen} onScreenChange={setActiveScreen} stats={stats} />

      <main>
        {activeScreen === 'map' && <MapScreen />}
        {activeScreen === 'report' && <ReportScreen />}
        {activeScreen === 'route' && <RouteScreen />}
      </main>

      <BottomNav activeScreen={activeScreen} onScreenChange={setActiveScreen} />
      <EmergencyButton />
    </div>
  );
}
