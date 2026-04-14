export default function LoadingShimmer({ className = 'h-48 w-full' }) {
  return (
    <div
      className={`rounded-2xl ${className}`}
      style={{
        background: 'linear-gradient(90deg, #1a1a24 25%, #22222e 50%, #1a1a24 75%)',
        backgroundSize: '200% 100%',
        animation: 'shimmer 1.5s infinite',
      }}
    />
  );
}

export function WorkoutCardSkeleton() {
  return (
    <div className="bg-dark-700 border border-dark-500 rounded-2xl p-5 space-y-3">
      <LoadingShimmer className="h-5 w-3/4" />
      <LoadingShimmer className="h-4 w-1/2" />
      <div className="flex gap-2">
        <LoadingShimmer className="h-6 w-16" />
        <LoadingShimmer className="h-6 w-16" />
      </div>
      <LoadingShimmer className="h-10 w-full" />
    </div>
  );
}
