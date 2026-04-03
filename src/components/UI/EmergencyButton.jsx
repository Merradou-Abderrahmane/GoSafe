import { useState } from 'react';

export default function EmergencyButton() {
  const [showMenu, setShowMenu] = useState(false);

  const numbers = [
    { label: 'Police', number: '19', color: 'bg-blue-500' },
    { label: 'Gendarmerie', number: '177', color: 'bg-green-600' },
    { label: 'SAMU', number: '141', color: 'bg-red-500' },
    { label: 'Protection civile', number: '15', color: 'bg-orange-500' },
  ];

  return (
    <>
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-[1000] w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-danger-500 to-danger-600 text-white shadow-elevated flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-glow-coral"
        aria-label="Urgence"
      >
        <svg className="w-6 h-6 md:w-7 md:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-white rounded-full">
          <span className="absolute inset-0 bg-danger-400 rounded-full animate-ping opacity-75" />
        </span>
      </button>

      {showMenu && (
        <>
          <div className="fixed inset-0 z-[999] bg-black/20 backdrop-blur-sm" onClick={() => setShowMenu(false)} />
          <div className="fixed bottom-36 md:bottom-24 right-4 md:right-6 z-[1001] w-72 animate-scale-in">
            <div className="bg-white rounded-3xl shadow-elevated border border-gray-100 overflow-hidden">
              <div className="p-4 pb-3 border-b border-gray-50">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-danger-500 animate-pulse" />
                  <h4 className="font-bold text-gray-900 text-sm">Numéros d'urgence</h4>
                </div>
                <p className="text-xs text-gray-500 mt-1">Appuyez pour appeler directement</p>
              </div>
              <div className="p-2 space-y-1">
                {numbers.map(({ label, number, color }) => (
                  <a
                    key={number}
                    href={`tel:${number}`}
                    className="flex items-center gap-3 p-3 rounded-2xl hover:bg-gray-50 active:bg-gray-100 transition-colors group"
                  >
                    <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center text-white font-bold text-sm shadow-sm`}>
                      {number.substring(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 group-hover:text-danger-600 transition-colors">{label}</p>
                      <p className="text-xs text-gray-400 font-mono">{number}</p>
                    </div>
                    <svg className="w-5 h-5 text-gray-300 group-hover:text-danger-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </a>
                ))}
              </div>
              <div className="p-3 border-t border-gray-50">
                <button
                  onClick={() => setShowMenu(false)}
                  className="w-full py-2.5 text-sm font-medium text-gray-500 hover:text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
