interface SkeletonProps {
  className?: string;
}

export function WeatherCardSkeleton() {
  return (
    <div className="glass-card animate-pulse">
      <div className="skeleton h-4 w-24 mb-4" />
      <div className="skeleton h-8 w-32 mb-2" />
      <div className="skeleton h-4 w-20 mb-4" />
      <div className="space-y-2">
        <div className="skeleton h-3 w-full" />
        <div className="skeleton h-3 w-3/4" />
        <div className="skeleton h-3 w-1/2" />
      </div>
    </div>
  );
}

export function CurrentWeatherSkeleton() {
  return (
    <div className="glass-card animate-pulse">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="skeleton h-6 w-40 mb-2" />
          <div className="skeleton h-4 w-24" />
        </div>
        <div className="skeleton h-20 w-20 rounded-full" />
      </div>
      <div className="skeleton h-16 w-32 mb-4" />
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {[...Array(6)].map((_, i) => (
          <div key={i}>
            <div className="skeleton h-3 w-16 mb-2" />
            <div className="skeleton h-5 w-20" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ForecastSkeleton() {
  return (
    <div className="glass-card animate-pulse">
      <div className="skeleton h-5 w-32 mb-4" />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="text-center">
            <div className="skeleton h-4 w-16 mx-auto mb-3" />
            <div className="skeleton h-12 w-12 rounded-full mx-auto mb-3" />
            <div className="skeleton h-6 w-16 mx-auto mb-2" />
            <div className="skeleton h-3 w-12 mx-auto" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function HourlySkeleton() {
  return (
    <div className="glass-card animate-pulse">
      <div className="skeleton h-5 w-32 mb-4" />
      <div className="flex gap-4 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="flex-shrink-0 text-center w-20">
            <div className="skeleton h-4 w-12 mx-auto mb-3" />
            <div className="skeleton h-8 w-8 rounded-full mx-auto mb-3" />
            <div className="skeleton h-5 w-12 mx-auto" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function StatCardSkeleton() {
  return (
    <div className="glass-card animate-pulse">
      <div className="skeleton h-4 w-20 mb-3" />
      <div className="skeleton h-7 w-16 mb-1" />
      <div className="skeleton h-3 w-24" />
    </div>
  );
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return <div className={`skeleton ${className}`} />;
}