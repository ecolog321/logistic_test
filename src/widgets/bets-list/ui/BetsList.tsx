import type { BetItem } from '@/shared/api';
import { formatDateTime, formatPrice } from '@/shared/lib/format';
import { Badge } from '@/shared/ui/badge/Badge';
import { EmptyState } from '@/shared/ui/empty-state/EmptyState';

interface BetsListProps {
  items: BetItem[];
  participantsCount: number;
  hideHistory: boolean;
}

export function BetsList({ items, participantsCount, hideHistory }: BetsListProps) {
  if (hideHistory) {
    return (
      <EmptyState
        title="История ставок скрыта"
        description="Организатор ограничил просмотр истории ставок для этого аукциона."
      />
    );
  }

  if (!items.length) {
    return <EmptyState title="Ставок пока нет" description="Будьте первым, кто сделает ставку." />;
  }

  return (
    <div className="bets-list">
      <p className="bets-participants">Участников: {participantsCount}</p>
      <div className="bets-table-wrap">
        <table className="bets-table">
          <thead>
            <tr>
              <th>Место</th>
              <th>Перевозчик</th>
              <th>Цена</th>
              <th>Без НДС</th>
              <th>С НДС</th>
              <th>Дата</th>
              <th>Статус</th>
            </tr>
          </thead>
          <tbody>
            {items.map((bet) => (
              <tr key={bet.uuid} className={bet.is_mine ? 'bet-row-mine' : ''}>
                <td>{bet.rank}</td>
                <td>
                  {bet.carrier_name}
                  {bet.is_mine && <Badge variant="info">Я</Badge>}
                </td>
                <td>{formatPrice(bet.price)}</td>
                <td>{formatPrice(bet.price_without_vat)}</td>
                <td>{formatPrice(bet.price_with_vat)}</td>
                <td>{formatDateTime(bet.created_at)}</td>
                <td>
                  {bet.is_winner && <Badge variant="success">Победитель</Badge>}
                  {bet.is_cancelled && (
                    <Badge variant="danger">
                      Отменена
                    </Badge>
                  )}
                  {!bet.is_winner && !bet.is_cancelled && <Badge variant="neutral">Активна</Badge>}
                  {bet.cancel_reason && <small className="cancel-reason">{bet.cancel_reason}</small>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
