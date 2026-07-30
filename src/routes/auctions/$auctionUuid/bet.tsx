import { Link, createFileRoute } from '@tanstack/react-router';
import { useAuctionDetail } from '@/entities/auction/api/queries';
import { PlaceBetForm } from '@/features/place-bet/ui/PlaceBetForm';
import { ErrorState } from '@/shared/ui/error-state/ErrorState';
import { Skeleton } from '@/shared/ui/skeleton/Skeleton';

export const Route = createFileRoute('/auctions/$auctionUuid/bet')({
  component: PlaceBetPage,
});

function PlaceBetPage() {
  const { auctionUuid } = Route.useParams();
  const { data, isLoading, isError, error, refetch } = useAuctionDetail(auctionUuid);

  return (
    <div className="page page-bet">
      <Link search={{tab:'info'}} to="/auctions/$auctionUuid" params={{ auctionUuid }} className="back-link">
        ← Назад к аукциону
      </Link>
      <h1>Установка ставки</h1>

      {isLoading && <Skeleton className="skeleton-line w-full" />}
      {isError && <ErrorState message={error.message} onRetry={() => void refetch()} />}
      {data && <PlaceBetForm auction={data} />}
    </div>
  );
}
