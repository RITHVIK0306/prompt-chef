'use client';

export default function RecipeCardSkeleton() {
  return (
    <div className="glass-card rounded-2xl overflow-hidden p-6 space-y-4 animate-pulse">
      {/* Title area */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 space-y-2">
          <div className="shimmer h-4 w-20 rounded-full" />
          <div className="shimmer h-6 w-3/4 rounded-lg" />
          <div className="shimmer h-4 w-full rounded" />
          <div className="shimmer h-4 w-2/3 rounded" />
        </div>
        <div className="flex flex-col gap-2">
          <div className="shimmer w-9 h-9 rounded-xl" />
          <div className="shimmer w-9 h-9 rounded-xl" />
        </div>
      </div>

      {/* Meta row */}
      <div className="flex gap-4">
        <div className="shimmer h-4 w-20 rounded" />
        <div className="shimmer h-4 w-20 rounded" />
        <div className="shimmer h-4 w-20 rounded" />
      </div>

      {/* Tags */}
      <div className="flex gap-2">
        <div className="shimmer h-5 w-14 rounded-full" />
        <div className="shimmer h-5 w-16 rounded-full" />
        <div className="shimmer h-5 w-12 rounded-full" />
      </div>

      {/* Divider */}
      <div className="h-px bg-slate-700/50" />

      {/* Ingredients */}
      <div className="space-y-2">
        <div className="shimmer h-3 w-24 rounded" />
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="shimmer w-1.5 h-1.5 rounded-full shrink-0" />
            <div className={`shimmer h-3 rounded ${i % 2 === 0 ? 'w-3/4' : 'w-1/2'}`} />
          </div>
        ))}
      </div>

      {/* Button */}
      <div className="shimmer h-10 w-full rounded-xl" />
    </div>
  );
}
