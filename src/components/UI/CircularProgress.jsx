export default function CircularProgress({ score, size = 120, strokeWidth = 8 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (score / 100) * circumference;

  const getColor = (s) => {
    if (s >= 80) return { stroke: '#22C55E', bg: '#F0FDF4', text: 'text-safe-600', label: 'Sûr' };
    if (s >= 50) return { stroke: '#EAB308', bg: '#FEFCE8', text: 'text-caution-600', label: 'Modéré' };
    return { stroke: '#EF4444', bg: '#FEF2F2', text: 'text-danger-600', label: 'Risqué' };
  };

  const colors = getColor(score);

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#F3F4F6"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colors.stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-3xl font-extrabold ${colors.text}`}>
          {score}
        </span>
        <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mt-0.5">
          {colors.label}
        </span>
      </div>
    </div>
  );
}
