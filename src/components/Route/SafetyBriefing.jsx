import Badge from '../UI/Badge';
import CircularProgress from '../UI/CircularProgress';

export default function SafetyBriefing({ briefing, loading, safetyScore }) {
  if (loading) {
    return (
      <div className="card-flat p-5 animate-pulse">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-gray-100" />
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-100 rounded-lg w-32" />
            <div className="h-3 bg-gray-50 rounded-lg w-48" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-3.5 bg-gray-100 rounded-lg w-full" />
          <div className="h-3.5 bg-gray-50 rounded-lg w-3/4" />
        </div>
      </div>
    );
  }

  if (!briefing) return null;

  return (
    <div className="card-flat overflow-hidden">
      <div className="bg-gradient-to-r from-primary-600 to-primary-500 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-white text-sm">Briefing sécurité</h3>
                <Badge />
              </div>
              <p className="text-[11px] text-white/60">Recommandations IA</p>
            </div>
          </div>
          {safetyScore !== null && (
            <CircularProgress score={safetyScore} size={60} strokeWidth={5} />
          )}
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start gap-3">
          <div className="w-7 h-7 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0 mt-0.5">
            <svg className="w-3.5 h-3.5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">{briefing}</p>
        </div>

        <div className="mt-4 flex items-center gap-1.5 text-[11px] text-gray-400">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Généré par IA — ne remplace pas les services d'urgence</span>
        </div>
      </div>
    </div>
  );
}
