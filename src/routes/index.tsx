import { createFileRoute } from '@tanstack/react-router';
import { observer } from 'mobx-react-lite';
import { filtersToListRequest, parseFiltersFromSearch } from '@/entities/auction/lib/filters';
import { useAuctionList } from '@/entities/auction/api/queries';
import { AuctionCard } from '@/widgets/auction-card/ui/AuctionCard';
import { AuctionFilters } from '@/widgets/auction-filters/ui/AuctionFilters';
import { Pagination } from '@/widgets/pagination/ui/Pagination';
import { AuctionListSkeleton } from '@/shared/ui/skeleton/Skeleton';
import { EmptyState } from '@/shared/ui/empty-state/EmptyState';
import { ErrorState } from '@/shared/ui/error-state/ErrorState';
import { Button } from '@/shared/ui/button/Button';
import { uiStore } from '@/shared/model/ui-store';

export const Route = createFileRoute('/')({
  validateSearch: (search) => parseFiltersFromSearch(search as Record<string, unknown>),
  component: observer(AuctionListPage),
});

function AuctionListPage() {
  const filters = Route.useSearch();
  const listRequest = filtersToListRequest(filters);
  const { data, isLoading, isError, error, refetch } = useAuctionList(listRequest);

  return (
    <div className="page page-list">
      <div className="page-list-toolbar">
        <h1>Аукционы</h1>
        <Button className="filters-toggle-mobile" variant="secondary" onClick={() => uiStore.toggleMobileFilters()}>
          Фильтры
        </Button>
      </div>

      <div className="page-list-layout">
        <AuctionFilters filters={filters} />

        <section className="page-list-content">
          {isLoading && <AuctionListSkeleton />}
          {isError && <ErrorState message={error.message} onRetry={() => void refetch()} />}
          {!isLoading && !isError && data?.items.length === 0 && (
            <EmptyState title="Аукционы не найдены" description="Попробуйте изменить фильтры." />
          )}
          {!isLoading && !isError && data && data.items.length > 0 && (
            <>
              <div className="auction-list">
                {data.items.map((auction) => (
                  <AuctionCard key={auction.uuid} auction={auction} />
                ))}
              </div>
              <Pagination page={data.page} perPage={data.per_page} total={data.total} />
            </>
          )}
        </section>
      </div>
    </div>
  );
}
