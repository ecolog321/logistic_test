import { useNavigate } from '@tanstack/react-router';
import type { AuctionFiltersSearch } from '@/entities/auction/lib/filters';
import { Button } from '@/shared/ui/button/Button';

interface PaginationProps {
  page: number;
  perPage: number;
  total: number;
}

export function Pagination({ page, perPage, total }: PaginationProps) {
  const navigate = useNavigate({ from: '/' });
  const totalPages = Math.max(1, Math.ceil(total / perPage));

  if (totalPages <= 1) return null;

  const goToPage = (nextPage: number) => {
    void navigate({
      search: (prev: AuctionFiltersSearch) => ({ ...prev, page: nextPage }),
    });
  };

  return (
    <div className="pagination">
      <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => goToPage(page - 1)}>
        Назад
      </Button>
      <span>
        Страница {page} из {totalPages}
      </span>
      <Button variant="secondary" size="sm" disabled={page >= totalPages} onClick={() => goToPage(page + 1)}>
        Вперёд
      </Button>
    </div>
  );
}
