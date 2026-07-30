import { describe, expect, it } from 'vitest';
import {
  filtersToListRequest,
  filtersToSearchParams,
  parseFiltersFromSearch,
} from '@/entities/auction/lib/filters';
import {
  filterAuctions,
  getAuctionCardAction,
  paginateAuctions,
} from '@/entities/auction/lib/auction-utils';
import type { AuctionListItem } from '@/shared/api';
import { createBetPriceSchema, getBetPriceHint } from '@/features/place-bet/lib/bet-validation';

const sampleItem: AuctionListItem = {
  uuid: '11111111-1111-1111-1111-111111111111',
  cargo_num: 'GR-2026-001',
  auc_type: 'down',
  status: 'active',
  user_trading_status: 'none',
  loading_city: 'Москва',
  unloading_city: 'Санкт-Петербург',
  loading_date: '2026-08-05T08:00:00Z',
  unloading_date: '2026-08-06T18:00:00Z',
  cargo_name: 'Бытовая техника',
  cargo_weight: 12,
  cargo_volume: 45,
  body_type: 'Тент',
  current_price: 85000,
  price_per_km: 70,
  bet_step: 500,
  has_my_bet: false,
  can_set_bet: true,
  can_view_bets: true,
};

describe('parseFiltersFromSearch', () => {
  it('parses pagination and boolean filters', () => {
    expect(
      parseFiltersFromSearch({
        page: '2',
        per_page: '20',
        is_available: 'true',
        is_bidder: 'false',
      }),
    ).toEqual({
      page: 2,
      per_page: 20,
      is_available: true,
      is_bidder: false,
    });
  });

  it('parses statuses list', () => {
    expect(parseFiltersFromSearch({ statuses: 'active,finished' }).statuses).toEqual(['active', 'finished']);
  });
});

describe('filtersToSearchParams', () => {
  it('omits default page values', () => {
    expect(filtersToSearchParams({ page: 1, per_page: 10 })).toEqual({});
    expect(filtersToSearchParams({ page: 2, cargo_num: 'GR-1' })).toEqual({
      page: '2',
      cargo_num: 'GR-1',
    });
  });
});

describe('filtersToListRequest', () => {
  it('maps undefined filters to null', () => {
    expect(filtersToListRequest({ page: 1, per_page: 10 }).cargo_num).toBeNull();
  });
});

describe('filterAuctions', () => {
  it('filters by cargo number and price range', () => {
    const result = filterAuctions([sampleItem], {
      page: 1,
      per_page: 10,
      cargo_num: 'gr-2026',
      price_from: 80000,
      price_to: 90000,
    });

    expect(result).toHaveLength(1);
  });

  it('excludes items outside loading date range', () => {
    const result = filterAuctions([sampleItem], {
      page: 1,
      per_page: 10,
      loading_date_from: '2026-09-01',
    });

    expect(result).toHaveLength(0);
  });
});

describe('paginateAuctions', () => {
  it('returns correct slice and total', () => {
    const items = [1, 2, 3, 4, 5];
    expect(paginateAuctions(items, 2, 2)).toEqual({ items: [3, 4], total: 5 });
  });
});

describe('getAuctionCardAction', () => {
  it('returns place when betting is allowed and no own bet', () => {
    expect(getAuctionCardAction(sampleItem)).toBe('place');
  });

  it('returns change when own bet exists', () => {
    expect(getAuctionCardAction({ ...sampleItem, has_my_bet: true })).toBe('change');
  });

  it('returns view when only history is available', () => {
    expect(
      getAuctionCardAction({
        ...sampleItem,
        can_set_bet: false,
        can_view_bets: true,
      }),
    ).toBe('view');
  });
});

describe('bet validation', () => {
  it('validates positive price with step', () => {
    const schema = createBetPriceSchema({ min: 80000, step: 500, availablePrice: 84000 });
    expect(schema.safeParse(84000).success).toBe(true);
    expect(schema.safeParse(0).success).toBe(false);
  });

  it('builds hint from constraints', () => {
    expect(getBetPriceHint({ availablePrice: 84000, step: 500, min: 80000 })).toContain('84000');
    expect(getBetPriceHint({ availablePrice: 84000, step: 500, min: 80000 })).toContain('Шаг: 500');
  });
});
