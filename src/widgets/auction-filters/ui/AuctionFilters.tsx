import { observer } from 'mobx-react-lite';
import { useNavigate } from '@tanstack/react-router';
import type { AuctionFiltersSearch } from '@/entities/auction/lib/filters';
import type { AuctionStatus, AuctionType } from '@/shared/api';
import { filtersToSearchParams } from '@/entities/auction/lib/filters';
import { AUCTION_STATUS_LABELS, AUCTION_TYPE_LABELS } from '@/shared/config/constants';
import { Input } from '@/shared/ui/input/Input';
import { Select } from '@/shared/ui/select/Select';
import { Button } from '@/shared/ui/button/Button';
import { uiStore } from '@/shared/model/ui-store';

interface AuctionFiltersProps {
  filters: AuctionFiltersSearch;
}

function AuctionFiltersComponent({ filters }: AuctionFiltersProps) {
  const navigate = useNavigate({ from: '/' });

  const updateFilter = (patch: Partial<AuctionFiltersSearch>) => {
    const next = { ...filters, ...patch, page: 1 };
    void navigate({ search: filtersToSearchParams(next) });
  };

  const resetFilters = () => {
    void navigate({ search: {} });
    uiStore.closeMobileFilters();
  };

  const content = (
    <div className="filters-grid">
      <Input
        label="Номер заявки"
        value={filters.cargo_num ?? ''}
        onChange={(e) => updateFilter({ cargo_num: e.target.value || undefined })}
      />
      <Select
        label="Статус"
        value={filters.status ?? ''}
        onChange={(e) => updateFilter({ status: (e.target.value as AuctionStatus) || undefined })}
        options={Object.entries(AUCTION_STATUS_LABELS).map(([value, label]) => ({ value, label }))}
      />
      <Select
        label="Тип аукциона"
        value={filters.auc_type ?? ''}
        onChange={(e) => updateFilter({ auc_type: (e.target.value as AuctionType) || undefined })}
        options={Object.entries(AUCTION_TYPE_LABELS).map(([value, label]) => ({ value, label }))}
      />
      <Select
        label="Доступен для ставки"
        value={filters.is_available === undefined ? '' : String(filters.is_available)}
        onChange={(e) =>
          updateFilter({
            is_available: e.target.value === '' ? undefined : e.target.value === 'true',
          })
        }
        options={[
          { value: 'true', label: 'Да' },
          { value: 'false', label: 'Нет' },
        ]}
      />
      <Select
        label="Мои ставки"
        value={filters.is_bidder === undefined ? '' : String(filters.is_bidder)}
        onChange={(e) =>
          updateFilter({
            is_bidder: e.target.value === '' ? undefined : e.target.value === 'true',
          })
        }
        options={[
          { value: 'true', label: 'Да' },
          { value: 'false', label: 'Нет' },
        ]}
      />
      <Input
        label="Цена от"
        type="number"
        value={filters.price_from ?? ''}
        onChange={(e) => updateFilter({ price_from: e.target.value ? Number(e.target.value) : undefined })}
      />
      <Input
        label="Цена до"
        type="number"
        value={filters.price_to ?? ''}
        onChange={(e) => updateFilter({ price_to: e.target.value ? Number(e.target.value) : undefined })}
      />
      <Input
        label="Погрузка от"
        type="date"
        value={filters.loading_date_from ?? ''}
        onChange={(e) => updateFilter({ loading_date_from: e.target.value || undefined })}
      />
      <Input
        label="Погрузка до"
        type="date"
        value={filters.loading_date_to ?? ''}
        onChange={(e) => updateFilter({ loading_date_to: e.target.value || undefined })}
      />
      <div className="filters-actions">
        <Button variant="ghost" onClick={resetFilters}>
          Сбросить
        </Button>
      </div>
    </div>
  );

  return (
    <aside className={`filters-panel ${uiStore.mobileFiltersOpen ? 'filters-panel-open' : ''}`}>
      <div className="filters-panel-header">
        <h2>Фильтры</h2>
        <button type="button" className="filters-close-mobile" onClick={() => uiStore.closeMobileFilters()}>
          ✕
        </button>
      </div>
      {content}
    </aside>
  );
}

export const AuctionFilters = observer(AuctionFiltersComponent);
