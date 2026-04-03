export function Skeleton({ className = '', variant = 'text' }) {
  const base = 'animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]';
  const variants = {
    text: 'h-4 rounded-lg',
    title: 'h-5 rounded-lg',
    avatar: 'rounded-full',
    card: 'rounded-2xl',
    button: 'h-12 rounded-2xl',
  };

  return <div className={`${base} ${variants[variant]} ${className}`} />;
}

export function SkeletonSafetyScore() {
  return (
    <div className="card-flat p-5">
      <div className="flex items-center justify-between">
        <div className="flex-1 space-y-2">
          <Skeleton className="w-32 h-5" />
          <Skeleton className="w-48 h-3.5" />
        </div>
        <Skeleton variant="avatar" className="w-16 h-16" />
      </div>
    </div>
  );
}
