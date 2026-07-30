export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`skeleton ${className}`.trim()} aria-hidden />;
}

export function AuctionCardSkeleton() {
  return (
    <article className="auction-card skeleton-card">
      <Skeleton className="skeleton-line w-40" />
      <Skeleton className="skeleton-line w-full" />
      <Skeleton className="skeleton-line w-3/4" />
      <Skeleton className="skeleton-line w-1/2" />
    </article>
  );
}

export function AuctionListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="auction-list">
      {Array.from({ length: count }).map((_, i) => (
        <AuctionCardSkeleton key={i} />
      ))}
    </div>
  );
}
