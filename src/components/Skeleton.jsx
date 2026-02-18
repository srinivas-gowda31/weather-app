/**
 * Skeleton loader for cards and text lines
 */

export function SkeletonLine({ className = '' }) {
  return (
    <div
      className={`h-4 bg-white/20 rounded animate-pulse ${className}`}
      aria-hidden
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-3xl glass-card p-8 overflow-hidden">
      <div className="h-8 bg-white/15 rounded-xl w-1/3 mb-6 mx-auto skeleton-shine" />
      <div className="h-4 bg-white/15 rounded-lg w-full mb-2 skeleton-shine" />
      <div className="h-4 bg-white/15 rounded-lg w-4/5 mb-2 skeleton-shine" />
      <div className="h-4 bg-white/15 rounded-lg w-2/3 skeleton-shine" />
    </div>
  );
}

export default function Skeleton({ type = 'card', count = 1 }) {
  if (type === 'line') {
    return <SkeletonLine />;
  }
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
