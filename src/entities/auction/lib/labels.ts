import type { AuctionType, UserTradingStatus } from '@/shared/api';
import { AUCTION_TYPE_LABELS, USER_TRADING_STATUS_LABELS } from '@/shared/config/constants';

export function getAuctionTypeLabel(type: AuctionType): string {
  return AUCTION_TYPE_LABELS[type];
}

export function getUserTradingStatusLabel(status: UserTradingStatus): string {
  return USER_TRADING_STATUS_LABELS[status];
}

export function getTradingStatusVariant(status: UserTradingStatus): 'success' | 'warning' | 'danger' | 'neutral' {
  switch (status) {
    case 'leading':
    case 'winner':
      return 'success';
    case 'losing':
    case 'outbid':
      return 'danger';
    case 'waiting':
      return 'warning';
    default:
      return 'neutral';
  }
}
