import { Link, createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { useAuctionBets, useAuctionDetail } from '@/entities/auction/api/queries';
import { AUCTION_STATUS_LABELS } from '@/shared/config/constants';
import { formatDateTime, formatPrice, formatVolume, formatWeight } from '@/shared/lib/format';
import { getAuctionTypeLabel, getTradingStatusVariant, getUserTradingStatusLabel } from '@/entities/auction/lib/labels';
import { ROUTE_POINT_TYPE_LABELS } from '@/shared/config/constants';
import { Badge } from '@/shared/ui/badge/Badge';
import { Button } from '@/shared/ui/button/Button';
import { ErrorState } from '@/shared/ui/error-state/ErrorState';
import { Skeleton } from '@/shared/ui/skeleton/Skeleton';
import { BetsList } from '@/widgets/bets-list/ui/BetsList';

type DetailTab = 'info' | 'bets';

export const Route = createFileRoute('/auctions/$auctionUuid/')({
  validateSearch: (search: Record<string, unknown>) => ({
    tab: (search.tab === 'bets' ? 'bets' : 'info') as DetailTab,
  }),
  component: AuctionDetailPage,
});

function AuctionDetailPage() {
  const { auctionUuid } = Route.useParams();
  const { tab } = Route.useSearch();
  const [activeTab, setActiveTab] = useState<DetailTab>(tab);

  const detailQuery = useAuctionDetail(auctionUuid);
  const betsQuery = useAuctionBets(auctionUuid);

  if (detailQuery.isLoading) {
    return (
      <div className="page page-detail">
        <Skeleton className="skeleton-line w-1/3" />
        <Skeleton className="skeleton-line w-full" />
        <Skeleton className="skeleton-line w-2/3" />
      </div>
    );
  }

  if (detailQuery.isError || !detailQuery.data) {
    return (
      <ErrorState
        message={detailQuery.error?.message ?? 'Аукцион не найден'}
        onRetry={() => void detailQuery.refetch()}
      />
    );
  }

  const auction = detailQuery.data;
  const hideContacts = auction.restrictions.hide_points_address_and_contacts;

  return (
    <div className="page page-detail">
      <div className="detail-header">
        <div>
          <Link to="/" className="back-link">
            ← К списку
          </Link>
          <h1>{auction.cargo_num}</h1>
          <div className="detail-badges">
            <Badge variant="info">{getAuctionTypeLabel(auction.auc_type)}</Badge>
            <Badge variant="neutral">{AUCTION_STATUS_LABELS[auction.status]}</Badge>
            <Badge variant={getTradingStatusVariant(auction.user_trading_status)}>
              {getUserTradingStatusLabel(auction.user_trading_status)}
            </Badge>
          </div>
        </div>
        <div className="detail-price-block">
          <span>Текущая цена</span>
          <strong>{formatPrice(auction.trading.current_price)}</strong>
          <span>Доступная: {formatPrice(auction.trading.available_price)}</span>
          {auction.trading.can_set_bet && auction.restrictions.can_set_bet && (
            <Link to="/auctions/$auctionUuid/bet" params={{ auctionUuid }}>
              <Button>{auction.my_bet ? 'Изменить ставку' : 'Сделать ставку'}</Button>
            </Link>
          )}
        </div>
      </div>

      <div className="detail-tabs">
        <button
          type="button"
          className={activeTab === 'info' ? 'tab-active' : ''}
          onClick={() => setActiveTab('info')}
        >
          Информация
        </button>
        <button
          type="button"
          className={activeTab === 'bets' ? 'tab-active' : ''}
          onClick={() => setActiveTab('bets')}
        >
          Ставки
        </button>
      </div>

      {activeTab === 'info' && (
        <div className="detail-grid">
          <section className="detail-section">
            <h2>Организатор</h2>
            <p>{auction.organizer.name}</p>
            {auction.organizer.inn && <p>ИНН: {auction.organizer.inn}</p>}
          </section>

          {!hideContacts && auction.contacts && auction.contacts.length > 0 && (
            <section className="detail-section">
              <h2>Контакты</h2>
              {auction.contacts.map((contact, index) => (
                <div key={`${contact.name}-${index}`}>
                  <strong>{contact.name}</strong>
                  {contact.phone && <p>{contact.phone}</p>}
                  {contact.email && <p>{contact.email}</p>}
                </div>
              ))}
            </section>
          )}

          <section className="detail-section detail-section-wide">
            <h2>Маршрут</h2>
            <ol className="route-list">
              {auction.route_points.map((point, index) => (
                <li key={`${point.city}-${index}`}>
                  <Badge variant="neutral">{ROUTE_POINT_TYPE_LABELS[point.type]}</Badge>
                  <strong>{point.city}</strong>
                  {!hideContacts && point.address && <span>{point.address}</span>}
                  <span>{formatDateTime(point.date)}</span>
                  {!hideContacts && point.contact_name && (
                    <small>
                      {point.contact_name}
                      {point.contact_phone ? ` · ${point.contact_phone}` : ''}
                    </small>
                  )}
                </li>
              ))}
            </ol>
          </section>

          <section className="detail-section">
            <h2>Груз</h2>
            <p>
              <strong>{auction.cargo.name}</strong>
            </p>
            <p>
              {formatWeight(auction.cargo.weight)} · {formatVolume(auction.cargo.volume)} · {auction.cargo.body_type}
            </p>
            {auction.cargo.description && <p>{auction.cargo.description}</p>}
            {!auction.restrictions.no_view_cargo_price && auction.cargo.price != null && (
              <p>Цена груза: {formatPrice(auction.cargo.price)}</p>
            )}
          </section>

          <section className="detail-section">
            <h2>Требования к ТС</h2>
            {auction.vehicle_requirements.body_type && <p>Кузов: {auction.vehicle_requirements.body_type}</p>}
            {auction.vehicle_requirements.loading_type && (
              <p>Погрузка: {auction.vehicle_requirements.loading_type}</p>
            )}
            {auction.vehicle_requirements.temperature && (
              <p>Температура: {auction.vehicle_requirements.temperature}</p>
            )}
            {auction.vehicle_requirements.adr != null && <p>ADR: {auction.vehicle_requirements.adr ? 'Да' : 'Нет'}</p>}
          </section>

          <section className="detail-section">
            <h2>Оплата</h2>
            <p>{auction.payment_terms.type}</p>
            {auction.payment_terms.days != null && <p>Срок: {auction.payment_terms.days} дн.</p>}
            {auction.payment_terms.description && <p>{auction.payment_terms.description}</p>}
          </section>

          <section className="detail-section">
            <h2>Торги</h2>
            <p>Шаг: {auction.trading.bet_step != null ? formatPrice(auction.trading.bet_step) : '—'}</p>
            <p>Мин: {auction.trading.min_bet != null ? formatPrice(auction.trading.min_bet) : '—'}</p>
            <p>Макс: {auction.trading.max_bet != null ? formatPrice(auction.trading.max_bet) : '—'}</p>
            {auction.trading.ends_at && <p>Окончание: {formatDateTime(auction.trading.ends_at)}</p>}
          </section>

          {auction.my_bet && (
            <section className="detail-section">
              <h2>Моя ставка</h2>
              <p>{formatPrice(auction.my_bet.price)}</p>
              <p>Место: {auction.my_bet.rank ?? '—'}</p>
              <p>Дата: {formatDateTime(auction.my_bet.created_at)}</p>
            </section>
          )}
        </div>
      )}

      {activeTab === 'bets' && (
        <>
          {betsQuery.isLoading && <Skeleton className="skeleton-line w-full" />}
          {betsQuery.isError && (
            <ErrorState message={betsQuery.error.message} onRetry={() => void betsQuery.refetch()} />
          )}
          {betsQuery.data && (
            <BetsList
              items={betsQuery.data.items}
              participantsCount={betsQuery.data.participants_count}
              hideHistory={betsQuery.data.hide_bets_history}
            />
          )}
        </>
      )}
    </div>
  );
}
