import { useState } from 'react';

const CATEGORIES = [
  { value: 'harassment', label: 'Harcèlement', icon: '🚫', color: 'rose' },
  { value: 'poor_lighting', label: 'Éclairage', icon: '💡', color: 'amber' },
  { value: 'unsafe_area', label: 'Zone dangereuse', icon: '⚠️', color: 'red' },
  { value: 'suspicious_person', label: 'Personne suspecte', icon: '👤', color: 'violet' },
];

const TIMES_OF_DAY = [
  { value: 'morning', label: 'Matin', range: '6h-12h', icon: '☀️' },
  { value: 'afternoon', label: 'Après-midi', range: '12h-18h', icon: '🌤' },
  { value: 'evening', label: 'Soir', range: '18h-22h', icon: '🌅' },
  { value: 'night', label: 'Nuit', range: '22h-6h', icon: '🌙' },
];

const colorMap = {
  rose: { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-600', active: 'bg-rose-500' },
  amber: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-600', active: 'bg-amber-500' },
  red: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-600', active: 'bg-red-500' },
  violet: { bg: 'bg-violet-50', border: 'border-violet-200', text: 'text-violet-600', active: 'bg-violet-500' },
};

export default function ReportForm({ onSubmit, selectedLocation, onLocationChange }) {
  const [category, setCategory] = useState('');
  const [timeOfDay, setTimeOfDay] = useState('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!category) e.category = 'Sélectionnez une catégorie';
    if (!timeOfDay) e.timeOfDay = 'Sélectionnez un moment';
    if (!description.trim()) e.description = 'Décrivez le danger';
    if (!selectedLocation && !address.trim()) e.location = 'Cliquez sur la carte ou entrez une adresse';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await onSubmit({
        category,
        timeOfDay,
        description,
        address: address || `${selectedLocation.lat.toFixed(4)}, ${selectedLocation.lng.toFixed(4)}`,
        lat: selectedLocation?.lat || 30.44,
        lng: selectedLocation?.lng || -9.51,
      });
      setCategory('');
      setTimeOfDay('');
      setDescription('');
      setAddress('');
      setErrors({});
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-3">
        <label className="text-sm font-semibold text-gray-700">Catégorie du danger</label>
        <div className="grid grid-cols-2 gap-2.5">
          {CATEGORIES.map(cat => {
            const c = colorMap[cat.color];
            const selected = category === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => setCategory(cat.value)}
                className={`relative flex items-center gap-3 p-3.5 rounded-2xl border-2 transition-all duration-200 ${
                  selected
                    ? `${c.bg} ${c.border} shadow-sm`
                    : 'bg-white border-gray-100 hover:border-gray-200 hover:bg-gray-50'
                }`}
              >
                <span className="text-xl flex-shrink-0">{cat.icon}</span>
                <span className={`text-xs font-semibold leading-tight ${selected ? c.text : 'text-gray-600'}`}>
                  {cat.label}
                </span>
                {selected && (
                  <div className={`absolute top-2 right-2 w-4 h-4 ${c.active} rounded-full flex items-center justify-center`}>
                    <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>
        {errors.category && <p className="text-xs text-danger-500 mt-1">{errors.category}</p>}
      </div>

      <div className="space-y-3">
        <label className="text-sm font-semibold text-gray-700">Moment de la journée</label>
        <div className="grid grid-cols-4 gap-2">
          {TIMES_OF_DAY.map(time => (
            <button
              key={time.value}
              type="button"
              onClick={() => setTimeOfDay(time.value)}
              className={`flex flex-col items-center gap-1 p-3 rounded-2xl border-2 transition-all duration-200 ${
                timeOfDay === time.value
                  ? 'bg-primary-50 border-primary-200 text-primary-700 shadow-sm'
                  : 'bg-white border-gray-100 hover:border-gray-200 text-gray-500'
              }`}
            >
              <span className="text-lg">{time.icon}</span>
              <span className="text-[11px] font-semibold">{time.label}</span>
              <span className="text-[9px] text-gray-400">{time.range}</span>
            </button>
          ))}
        </div>
        {errors.timeOfDay && <p className="text-xs text-danger-500 mt-1">{errors.timeOfDay}</p>}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-700">Adresse ou emplacement</label>
        <div className="relative">
          <input
            type="text"
            value={address}
            onChange={e => setAddress(e.target.value)}
            placeholder="Ex: Avenue Mohammed V, Agadir"
            className={`input-field pl-11 ${errors.location ? 'input-field-error' : ''}`}
          />
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          </svg>
        </div>
        <p className="text-[11px] text-gray-400">Ou cliquez directement sur la carte pour choisir un emplacement</p>
        {errors.location && <p className="text-xs text-danger-500">{errors.location}</p>}
      </div>

      {selectedLocation && (
        <div className="flex items-center gap-3 p-3 bg-primary-50 rounded-2xl border border-primary-100">
          <div className="w-9 h-9 rounded-xl bg-primary-100 flex items-center justify-center flex-shrink-0">
            <svg className="w-4 h-4 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-primary-700">Position sélectionnée</p>
            <p className="text-[11px] text-primary-500 font-mono truncate">{selectedLocation.lat.toFixed(5)}, {selectedLocation.lng.toFixed(5)}</p>
          </div>
          <button type="button" onClick={() => onLocationChange(null)} className="w-7 h-7 rounded-lg hover:bg-primary-100 flex items-center justify-center text-primary-400 hover:text-primary-600 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-700">Description du danger</label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Décrivez ce que vous avez observé..."
          rows={4}
          maxLength={200}
          className={`input-field resize-none ${errors.description ? 'input-field-error' : ''}`}
        />
        <div className="flex justify-between items-center">
          {errors.description && <p className="text-xs text-danger-500">{errors.description}</p>}
          <span className="text-[11px] text-gray-400 ml-auto">{description.length}/200</span>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-primary btn-shine py-4"
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Envoi en cours...
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
            Signaler ce danger
          </span>
        )}
      </button>
    </form>
  );
}
