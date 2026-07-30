import type { AuctionListItem, AuctionListRequest } from '@/shared/api';

export function filterAuctions(items: AuctionListItem[], filters: AuctionListRequest): AuctionListItem[] {
  return items.filter((item) => {
    if (filters.cargo_num && !item.cargo_num.toLowerCase().includes(filters.cargo_num.toLowerCase())) {
      return false;
    }
    if (filters.status && item.status !== filters.status) return false;
    if (filters.statuses?.length && !filters.statuses.includes(item.status)) return false;
    if (filters.auc_type && item.auc_type !== filters.auc_type) return false;
    if (filters.is_available === true && !item.can_set_bet) return false;
    if (filters.is_bidder === true && !item.has_my_bet) return false;
    if (filters.price_from != null && item.current_price < filters.price_from) return false;
    if (filters.price_to != null && item.current_price > filters.price_to) return false;
    if (filters.loading_date_from && item.loading_date.slice(0, 10) < filters.loading_date_from) return false;
    if (filters.loading_date_to && item.loading_date.slice(0, 10) > filters.loading_date_to) return false;
    return true;
  });
}

export function paginateAuctions<T>(items: T[], page: number, perPage: number): { items: T[]; total: number } {
  const total = items.length;
  const start = (page - 1) * perPage;
  return { items: items.slice(start, start + perPage), total };
}

export function getAuctionCardAction(item: AuctionListItem): 'place' | 'change' | 'view' | 'disabled' {
  if (!item.can_set_bet && !item.can_view_bets) return 'disabled';
  if (item.can_set_bet && !item.has_my_bet) return 'place';
  if (item.can_set_bet && item.has_my_bet) return 'change';
  if (item.can_view_bets) return 'view';
  return 'disabled';
}
