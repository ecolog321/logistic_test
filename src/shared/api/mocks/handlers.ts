import { http, HttpResponse } from 'msw';
import type { AuctionListRequest } from '@/shared/api';
import { auctionStore } from './store';
import { filterAuctions, paginateAuctions } from '@/entities/auction/lib/auction-utils';

export const handlers = [
  http.post('/api/auctions/list', async ({ request }) => {
    const body = (await request.json()) as AuctionListRequest;
    const filtered = filterAuctions(auctionStore.getListItems(), body);
    const { items, total } = paginateAuctions(filtered, body.page, body.per_page);

    return HttpResponse.json({
      items,
      total,
      page: body.page,
      per_page: body.per_page,
    });
  }),

  http.get('/api/auctions/:auctionUuid', ({ params }) => {
    const detail = auctionStore.getDetail(params.auctionUuid as string);
    if (!detail) {
      return HttpResponse.json({ message: 'Аукцион не найден', code: 'NOT_FOUND' }, { status: 404 });
    }
    return HttpResponse.json(detail);
  }),

  http.get('/api/auctions/:auctionUuid/bets', ({ params }) => {
    const uuid = params.auctionUuid as string;
    const detail = auctionStore.getDetail(uuid);
    if (!detail) {
      return HttpResponse.json({ message: 'Аукцион не найден', code: 'NOT_FOUND' }, { status: 404 });
    }

    return HttpResponse.json({
      items: auctionStore.getBets(uuid),
      participants_count: new Set(auctionStore.getBets(uuid).map((b) => b.carrier_name)).size,
      hide_bets_history: detail.restrictions.hide_bets_history,
    });
  }),

  http.post('/api/auctions/:auctionUuid/bets', async ({ params, request }) => {
    const uuid = params.auctionUuid as string;
    const detail = auctionStore.getDetail(uuid);
    if (!detail) {
      return HttpResponse.json({ message: 'Аукцион не найден', code: 'NOT_FOUND' }, { status: 404 });
    }

    const body = (await request.json()) as { price: number };
    const result = auctionStore.placeBet(uuid, body.price);

    if (result.validationError) {
      return HttpResponse.json(
        { message: 'Ошибка валидации', errors: result.validationError },
        { status: 422 },
      );
    }

    const updated = auctionStore.getDetail(uuid)!;
    return HttpResponse.json({
      bet: result.bet,
      auction: {
        current_price: updated.trading.current_price,
        user_trading_status: updated.user_trading_status,
        has_my_bet: updated.my_bet != null,
      },
    });
  }),
];
