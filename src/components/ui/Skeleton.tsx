import React from 'react';

export const Skeleton: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`skeleton-shimmer rounded-[var(--radius-sm)] ${className}`}
    aria-hidden="true"
  />
);

export const ItinerarySkeleton: React.FC<{ rows?: number }> = ({ rows = 3 }) => (
  <div className="space-y-3" aria-label="Loading itinerary" aria-busy="true">
    {Array.from({ length: rows }).map((_, idx) => (
      <div
        key={idx}
        className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-4 rounded-[var(--radius-md)] border border-border bg-surface"
      >
        <div className="md:col-span-2 space-y-2">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-3.5 w-24" />
        </div>
        <div className="md:col-span-4">
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="md:col-span-2">
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="md:col-span-2">
          <Skeleton className="h-10 w-full" />
        </div>
        <div className="md:col-span-2 flex justify-end">
          <Skeleton className="h-6 w-20" />
        </div>
      </div>
    ))}
  </div>
);

export const ChartSkeleton: React.FC = () => (
  <div
    className="p-5 rounded-[var(--radius-md)] border border-border bg-surface space-y-4"
    aria-label="Loading chart"
    aria-busy="true"
  >
    <div className="flex items-center justify-between">
      <Skeleton className="h-5 w-40" />
      <Skeleton className="h-4 w-24" />
    </div>
    <div className="h-52 flex items-end gap-3 pt-4">
      <Skeleton className="flex-1 h-28" />
      <Skeleton className="flex-1 h-40" />
      <Skeleton className="flex-1 h-32" />
      <Skeleton className="flex-1 h-44" />
      <Skeleton className="flex-1 h-36" />
    </div>
  </div>
);
