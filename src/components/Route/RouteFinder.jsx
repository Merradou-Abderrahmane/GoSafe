import { useState } from 'react';

export default function RouteFinder({ onFindRoute, loading }) {
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [errors, setErrors] = useState({});

  const presets = [
    { label: 'Ma position', icon: '📍', coords: '30.4275, -9.5647', target: 'start' },
    { label: 'Université', icon: '🎓', coords: '30.4289, -9.5634', target: 'end' },
    { label: 'Centre Ville', icon: '🏛️', coords: '30.4180, -9.5700', target: 'start' },
    { label: 'Plage', icon: '🏖️', coords: '30.4200, -9.5500', target: 'end' },
    { label: 'Marjane', icon: '🛒', coords: '30.4312, -9.5489', target: 'end' },
    { label: 'Fac Droit', icon: '📚', coords: '30.4256, -9.5543', target: 'start' },
  ];

  const validate = () => {
    const e = {};
    if (!start.trim()) e.start = 'Requis';
    if (!end.trim()) e.end = 'Requis';
    const re = /^-?\d+\.?\d*,-?\d+\.?\d*$/;
    if (start && !re.test(start.trim())) e.start = 'Format: lat, lng';
    if (end && !re.test(end.trim())) e.end = 'Format: lat, lng';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const [sLat, sLng] = start.split(',').map(Number);
    const [eLat, eLng] = end.split(',').map(Number);
    await onFindRoute({ lat: sLat, lng: sLng }, { lat: eLat, lng: eLng });
  };

  const swap = () => {
    setStart(end);
    setEnd(start);
  };

  return (
    <div className="space-y-5">
      <div className="text-center">
        <h2 className="text-lg font-extrabold text-gray-900">Itinéraire sûr</h2>
        <p className="text-xs text-gray-400 mt-0.5">Trouvez le chemin le plus sécurisé</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="relative">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-safe-500 flex items-center justify-center text-white font-bold text-xs z-10 shadow-sm">
            A
          </div>
          <input
            type="text"
            value={start}
            onChange={e => setStart(e.target.value)}
            placeholder="Point de départ (lat, lng)"
            className={`input-field pl-12 ${errors.start ? 'input-field-error' : ''}`}
          />
          {errors.start && <p className="text-[11px] text-danger-500 mt-1">{errors.start}</p>}
        </div>

        <div className="flex justify-center -my-1">
          <button
            type="button"
            onClick={swap}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
            </svg>
          </button>
        </div>

        <div className="relative">
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-danger-500 flex items-center justify-center text-white font-bold text-xs z-10 shadow-sm">
            B
          </div>
          <input
            type="text"
            value={end}
            onChange={e => setEnd(e.target.value)}
            placeholder="Destination (lat, lng)"
            className={`input-field pl-12 ${errors.end ? 'input-field-error' : ''}`}
          />
          {errors.end && <p className="text-[11px] text-danger-500 mt-1">{errors.end}</p>}
        </div>

        <button type="submit" disabled={loading} className="btn-secondary btn-shine py-3.5">
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Recherche...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Trouver un itinéraire sûr
            </span>
          )}
        </button>
      </form>

      <div>
        <p className="text-[11px] text-gray-400 font-medium mb-2">Raccourcis</p>
        <div className="grid grid-cols-3 gap-2">
          {presets.map(preset => (
            <button
              key={preset.label}
              type="button"
              onClick={() => preset.target === 'start' ? setStart(preset.coords) : setEnd(preset.coords)}
              className="flex flex-col items-center gap-1 p-2.5 rounded-2xl bg-gray-50 hover:bg-primary-50 border border-transparent hover:border-primary-100 transition-all duration-200 group"
            >
              <span className="text-base">{preset.icon}</span>
              <span className="text-[10px] font-semibold text-gray-500 group-hover:text-primary-600 transition-colors">{preset.label}</span>
            </button>
          ))}
        </div>
      </div>

      <p className="text-[10px] text-center text-gray-300">
        Format attendu : latitude, longitude (ex: 30.44, -9.51)
      </p>
    </div>
  );
}
