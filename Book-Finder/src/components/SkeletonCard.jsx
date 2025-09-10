export function SkeletonCard() {
  return (
    <div className="animate-pulse bg-white/60 rounded-lg p-3">
      <div className="bg-lime-200 h-64 rounded mb-3"></div>
      <div className="h-4 bg-lime-200 rounded w-3/4 mb-2"></div>
      <div className="h-3 bg-emerald-400 rounded w-1/2"></div>
    </div>
  );
}
