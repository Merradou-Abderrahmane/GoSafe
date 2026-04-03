import { createContext, useContext, useState, useCallback } from 'react';
import { SEED_REPORTS, DANGER_ZONES } from '../data/seedReports';
import { generateSafetyTip, generateRouteBriefing } from '../services/aiService';
import { findRoute, calculateSafetyScore } from '../services/routingService';
import { showToast } from '../components/UI/Toast';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [reports, setReports] = useState(SEED_REPORTS);
  const [activeScreen, setActiveScreen] = useState('map');
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [currentRoute, setCurrentRoute] = useState(null);
  const [routeBriefing, setRouteBriefing] = useState(null);
  const [safetyScore, setSafetyScore] = useState(null);
  const [routeStart, setRouteStart] = useState(null);
  const [routeEnd, setRouteEnd] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filterCategory, setFilterCategory] = useState('all');

  const addReport = useCallback(async (reportData) => {
    setLoading(true);
    try {
      const safetyTip = await generateSafetyTip(reportData);
      const newReport = {
        ...reportData,
        id: Date.now(),
        safetyTip,
        timestamp: new Date().toISOString(),
      };
      setReports(prev => [...prev, newReport]);
      showToast('Signalement ajouté avec succès!', 'success');
      return newReport;
    } catch (err) {
      showToast("Erreur lors de l'envoi du signalement", 'error');
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const findSafeRoute = useCallback(async (start, end) => {
    setLoading(true);
    setCurrentRoute(null);
    setRouteBriefing(null);
    setSafetyScore(null);

    try {
      const route = await findRoute(start, end);
      if (!route) {
        showToast('Aucun itinéraire trouvé entre ces points', 'warning');
        return;
      }

      const score = calculateSafetyScore(route, DANGER_ZONES);
      setCurrentRoute(route.geometry);
      setSafetyScore(score);
      setRouteStart(start);
      setRouteEnd(end);

      const briefing = await generateRouteBriefing({
        start,
        end,
        distance: route.distance,
        duration: route.duration,
        safetyScore: score,
      });
      setRouteBriefing(briefing);
      showToast('Itinéraire trouvé!', 'success');
    } catch (err) {
      console.error('Route error:', err);
      showToast("Erreur lors de la recherche d'itinéraire", 'error');
      setCurrentRoute(null);
      setSafetyScore(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearRoute = useCallback(() => {
    setCurrentRoute(null);
    setRouteBriefing(null);
    setSafetyScore(null);
    setRouteStart(null);
    setRouteEnd(null);
  }, []);

  const value = {
    reports,
    activeScreen,
    setActiveScreen,
    selectedLocation,
    setSelectedLocation,
    currentRoute,
    routeBriefing,
    safetyScore,
    routeStart,
    routeEnd,
    loading,
    dangerZones: DANGER_ZONES,
    filterCategory,
    setFilterCategory,
    addReport,
    findSafeRoute,
    clearRoute,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}

export { ToastProvider } from '../components/UI/Toast';
