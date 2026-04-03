import { useState } from 'react';

const screens = [
  { id: 'map', label: 'Carte' },
  { id: 'report', label: 'Signaler' },
  { id: 'route', label: 'Itinéraire' },
];

const icons = {
  map: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
    </svg>
  ),
  report: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  route: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
};

export default function Header({ activeScreen, onScreenChange, stats }) {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-500 flex items-center justify-center shadow-sm">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-gray-900 leading-none tracking-tight">GoSafe</h1>
              <p className="text-[11px] text-gray-400 font-medium">Agadir, Maroc</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1 bg-gray-50 rounded-2xl p-1">
            {screens.map((screen) => (
              <button
                key={screen.id}
                onClick={() => onScreenChange(screen.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  activeScreen === screen.id
                    ? 'bg-white text-primary-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {icons[screen.id]}
                <span>{screen.label}</span>
              </button>
            ))}
          </nav>

          {stats && (
            <div className="hidden lg:flex items-center gap-3">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary-50 border border-primary-100">
                <svg className="w-3.5 h-3.5 text-primary-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <span className="text-xs font-bold text-primary-700">{stats.reports}</span>
                <span className="text-[10px] text-primary-500 font-medium">rapports</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-caution-50 border border-caution-100">
                <svg className="w-3.5 h-3.5 text-caution-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <span className="text-xs font-bold text-caution-700">{stats.zones}</span>
                <span className="text-[10px] text-caution-600 font-medium">zones</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export function BottomNav({ activeScreen, onScreenChange }) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-t border-gray-100 safe-area-bottom">
      <div className="flex items-center justify-around px-2 py-2">
        {screens.map((screen) => (
          <button
            key={screen.id}
            onClick={() => onScreenChange(screen.id)}
            className={`flex flex-col items-center gap-1 px-4 py-2 rounded-2xl transition-all duration-200 ${
              activeScreen === screen.id
                ? 'text-primary-600'
                : 'text-gray-400'
            }`}
          >
            <div className={`p-1.5 rounded-xl transition-all duration-200 ${
              activeScreen === screen.id ? 'bg-primary-50' : ''
            }`}>
              {icons[screen.id]}
            </div>
            <span className={`text-[10px] font-semibold ${
              activeScreen === screen.id ? 'text-primary-600' : 'text-gray-400'
            }`}>
              {screen.label}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
}
