import type { AuctionListRequest, AuctionStatus, AuctionType } from '@/shared/api';

export interface AuctionFiltersSearch {
  page?: number;
  per_page?: number;
  cargo_num?: string;
  status?: AuctionStatus;
  statuses?: AuctionStatus[];
  auc_type?: AuctionType;
  is_available?: boolean;
  is_bidder?: boolean;
  price_from?: number;
  price_to?: number;
  loading_date_from?: string;
  loading_date_to?: string;
}

function parseNumber(value: unknown): number | undefined {
  if (value === undefined || value === null || value === '') return undefined;
  const num = Number(value);
  return Number.isFinite(num) ? num : undefined;
}

function parseBoolean(value: unknown): boolean | undefined {
  if (value === 'true') return true;
  if (value === 'false') return false;
  return undefined;
}

function parseStatuses(value: unknown): AuctionStatus[] | undefined {
  if (typeof value !== 'string' || !value.trim()) return undefined;
  return value.split(',').filter(Boolean) as AuctionStatus[];
}

export function parseFiltersFromSearch(search: Record<string, unknown>): AuctionFiltersSearch {
  return {
    page: parseNumber(search.page) ?? 1,
    per_page: parseNumber(search.per_page) ?? 10,
    cargo_num: typeof search.cargo_num === 'string' ? search.cargo_num : undefined,
    status: typeof search.status === 'string' ? (search.status as AuctionStatus) : undefined,
    statuses: parseStatuses(search.statuses),
    auc_type: typeof search.auc_type === 'string' ? (search.auc_type as AuctionType) : undefined,
    is_available: parseBoolean(search.is_available),
    is_bidder: parseBoolean(search.is_bidder),
    price_from: parseNumber(search.price_from),
    price_to: parseNumber(search.price_to),
    loading_date_from: typeof search.loading_date_from === 'string' ? search.loading_date_from : undefined,
    loading_date_to: typeof search.loading_date_to === 'string' ? search.loading_date_to : undefined,
  };
}

export function filtersToSearchParams(filters: AuctionFiltersSearch): Record<string, string> {
  const params: Record<string, string> = {};

  if (filters.page && filters.page !== 1) params.page = String(filters.page);
  if (filters.per_page && filters.per_page !== 10) params.per_page = String(filters.per_page);
  if (filters.cargo_num) params.cargo_num = filters.cargo_num;
  if (filters.status) params.status = filters.status;
  if (filters.statuses?.length) params.statuses = filters.statuses.join(',');
  if (filters.auc_type) params.auc_type = filters.auc_type;
  if (filters.is_available !== undefined) params.is_available = String(filters.is_available);
  if (filters.is_bidder !== undefined) params.is_bidder = String(filters.is_bidder);
  if (filters.price_from !== undefined) params.price_from = String(filters.price_from);
  if (filters.price_to !== undefined) params.price_to = String(filters.price_to);
  if (filters.loading_date_from) params.loading_date_from = filters.loading_date_from;
  if (filters.loading_date_to) params.loading_date_to = filters.loading_date_to;

  return params;
}

export function filtersToListRequest(filters: AuctionFiltersSearch): AuctionListRequest {
  return {
    page: filters.page ?? 1,
    per_page: filters.per_page ?? 10,
    cargo_num: filters.cargo_num ?? null,
    status: filters.status ?? null,
    statuses: filters.statuses ?? null,
    auc_type: filters.auc_type ?? null,
    is_available: filters.is_available ?? null,
    is_bidder: filters.is_bidder ?? null,
    price_from: filters.price_from ?? null,
    price_to: filters.price_to ?? null,
    loading_date_from: filters.loading_date_from ?? null,
    loading_date_to: filters.loading_date_to ?? null,
  };
}
