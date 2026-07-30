import { Link } from '@tanstack/react-router';
import type { AuctionListItem } from '@/shared/api';
import { AUCTION_STATUS_LABELS } from '@/shared/config/constants';
import { formatDate, formatPrice, formatVolume, formatWeight } from '@/shared/lib/format';
import { getAuctionCardAction } from '@/entities/auction/lib/auction-utils';
import { getAuctionTypeLabel, getTradingStatusVariant, getUserTradingStatusLabel } from '@/entities/auction/lib/labels';
import { Badge } from '@/shared/ui/badge/Badge';
import { Button } from '@/shared/ui/button/Button';
import { prefetchAuctionDetail } from '@/entities/auction/api/queries';
import { useQueryClient } from '@tanstack/react-query';

interface AuctionCardProps {
  auction: AuctionListItem;
}

export function AuctionCard({ auction }: AuctionCardProps) {
  const queryClient = useQueryClient();
  const action = getAuctionCardAction(auction);

  const handlePrefetch = () => {
    void prefetchAuctionDetail(queryClient, auction.uuid);
  };

  const actionButton = (() => {
    switch (action) {
      case 'place':
        return (
          <Link to="/auctions/$auctionUuid/bet" params={{ auctionUuid: auction.uuid }}>
            <Button size="sm">Сделать ставку</Button>
          </Link>
        );
      case 'change':
        return (
          <Link to="/auctions/$auctionUuid/bet" params={{ auctionUuid: auction.uuid }}>
            <Button size="sm" variant="secondary">
              Изменить ставку
            </Button>
          </Link>
        );
      case 'view':
        return (
          <Link to="/auctions/$auctionUuid" params={{ auctionUuid: auction.uuid }} search={{ tab: 'bets' }}>
            <Button size="sm" variant="ghost">
              Смотреть ставки
            </Button>
          </Link>
        );
      default:
        return (
          <Button size="sm" disabled>
            Недоступно
          </Button>
        );
    }
  })();

  return (
    <article
      className="auction-card"
      onMouseEnter={handlePrefetch}
      onFocus={handlePrefetch}
    >
      <header className="auction-card-header">
        <div>
          <Link
            search={{tab:'info'}}
            to="/auctions/$auctionUuid"
            params={{ auctionUuid: auction.uuid }}
            className="auction-card-title"
          >
            {auction.cargo_num}
          </Link>
          <div className="auction-card-badges">
            <Badge variant="info">{getAuctionTypeLabel(auction.auc_type)}</Badge>
            <Badge variant="neutral">{AUCTION_STATUS_LABELS[auction.status]}</Badge>
            <Badge variant={getTradingStatusVariant(auction.user_trading_status)}>
              {getUserTradingStatusLabel(auction.user_trading_status)}
            </Badge>
            {auction.has_my_bet && <Badge variant="success">Моя ставка</Badge>}
          </div>
        </div>
        <div className="auction-card-price">
          <span className="price-label">Текущая цена</span>
          <strong>{formatPrice(auction.current_price)}</strong>
        </div>
      </header>

      <div className="auction-card-route">
        {auction.loading_city} → {auction.unloading_city}
      </div>

      <div className="auction-card-dates">
        <span>Погрузка: {formatDate(auction.loading_date)}</span>
        <span>Выгрузка: {formatDate(auction.unloading_date)}</span>
      </div>

      <div className="auction-card-cargo">
        <strong>{auction.cargo_name}</strong>
        <span>
          {formatWeight(auction.cargo_weight)} · {formatVolume(auction.cargo_volume)} · {auction.body_type}
        </span>
      </div>

      <footer className="auction-card-footer">
        <div className="auction-card-meta">
          {auction.price_per_km != null && <span>{formatPrice(auction.price_per_km)}/км</span>}
          {auction.bet_step != null && <span>Шаг: {formatPrice(auction.bet_step)}</span>}
        </div>
        <div className="auction-card-actions">{actionButton}</div>
      </footer>
    </article>
  );
}
