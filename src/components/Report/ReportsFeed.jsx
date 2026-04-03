import { useState } from 'react';

const CATEGORY_CONFIG = {
  harassment: { icon: '🚫', color: 'rose', label: 'Harcèlement' },
  poor_lighting: { icon: '💡', color: 'amber', label: 'Éclairage' },
  unsafe_area: { icon: '⚠️', color: 'red', label: 'Zone dangereuse' },
  suspicious_person: { icon: '👤', color: 'violet', label: 'Personne suspecte' },
};

const FILTER_OPTIONS = [
  { value: 'all', label: 'Tous' },
  { value: 'harassment', label: 'Harcèlement' },
  { value: 'poor_lighting', label: 'Éclairage' },
  { value: 'unsafe_area', label: 'Zone' },
  { value: 'suspicious_person', label: 'Suspect' },
];

const colorClasses = {
  rose: { bg: 'bg-rose-50', dot: 'bg-rose-500', text: 'text-rose-600' },
  amber: { bg: 'bg-amber-50', dot: 'bg-amber-500', text: 'text-amber-600' },
  red: { bg: 'bg-red-50', dot: 'bg-red-500', text: 'text-red-600' },
  violet: { bg: 'bg-violet-50', dot: 'bg-violet-500', text: 'text-violet-600' },
};

export default function ReportsFeed({ reports, filterCategory, onFilterChange }) {
  const filtered = filterCategory === 'all'
    ? reports
    : reports.filter(r => r.category === filterCategory);
  const recent = filtered.slice(-8).reverse();

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
          Signalements
        </h3>
        <span className="text-[11px] font-semibold text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
          {filtered.length}
        </span>
      </div>

      <div className="flex gap-1.5 overflow-x-auto scrollbar-hide pb-1">
        {FILTER_OPTIONS.map(opt => (
          <button
            key={opt.value}
            onClick={() => onFilterChange(opt.value)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all duration-200 ${
              filterCategory === opt.value
                ? 'bg-primary-600 text-white shadow-sm'
                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {recent.length === 0 ? (
        <div className="py-12 text-center">
          <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-gray-100 flex items-center justify-center">
            <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="text-sm font-medium text-gray-500">Aucun signalement</p>
          <p className="text-xs text-gray-400 mt-1">Aucun rapport ne correspond au filtre</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {recent.map((report, idx) => (
            <ReportCard key={report.id} report={report} index={idx} />
          ))}
        </div>
      )}
    </div>
  );
}

function ReportCard({ report, index }) {
  const [expanded, setExpanded] = useState(false);
  const config = CATEGORY_CONFIG[report.category] || CATEGORY_CONFIG.unsafe_area;
  const colors = colorClasses[config.color];

  return (
    <div
      className="animate-fade-in"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full text-left p-3.5 rounded-2xl bg-white border border-gray-100 hover:border-gray-200 hover:shadow-soft transition-all duration-200"
      >
        <div className="flex items-start gap-3">
          <div className={`w-9 h-9 rounded-xl ${colors.bg} flex items-center justify-center flex-shrink-0`}>
            <span className="text-base">{config.icon}</span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-0.5">
              <span className={`text-xs font-bold ${colors.text}`}>{config.label}</span>
              <span className="text-[10px] text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">{report.timeOfDay}</span>
            </div>
            <p className={`text-sm text-gray-700 leading-snug ${expanded ? '' : 'line-clamp-2'}`}>
              {report.description}
            </p>
            {report.address && (
              <p className="text-[11px] text-gray-400 mt-1.5 flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                {report.address}
              </p>
            )}
            {expanded && report.safetyTip && (
              <div className="mt-2.5 p-2.5 bg-primary-50 rounded-xl border border-primary-100">
                <p className="text-[11px] text-primary-700 leading-relaxed">
                  <span className="font-bold">Conseil IA : </span>{report.safetyTip}
                </p>
              </div>
            )}
          </div>
        </div>
      </button>
    </div>
  );
}
