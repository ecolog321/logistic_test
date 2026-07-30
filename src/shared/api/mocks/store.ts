import type {
  AuctionDetail,
  AuctionListItem,
  BetItem,
  UserTradingStatus,
} from '@/shared/api';

const CURRENT_USER_CARRIER = 'ООО «Моя компания»';

function createBet(
  price: number,
  rank: number,
  isMine = false,
  overrides: Partial<BetItem> = {},
): BetItem {
  const vatRate = 0.2;
  const priceWithoutVat = Math.round(price / (1 + vatRate));
  return {
    uuid: crypto.randomUUID(),
    carrier_name: isMine ? CURRENT_USER_CARRIER : `Перевозчик ${rank}`,
    price,
    price_with_vat: price,
    price_without_vat: priceWithoutVat,
    rank,
    is_winner: false,
    is_cancelled: false,
    cancel_reason: null,
    created_at: new Date().toISOString(),
    is_mine: isMine,
    ...overrides,
  };
}

function createListItem(detail: AuctionDetail, listOverrides: Partial<AuctionListItem> = {}): AuctionListItem {
  const loading = detail.route_points.find((p) => p.type === 'loading');
  const unloading = detail.route_points.find((p) => p.type === 'unloading');

  return {
    uuid: detail.uuid,
    cargo_num: detail.cargo_num,
    auc_type: detail.auc_type,
    status: detail.status,
    user_trading_status: detail.user_trading_status,
    loading_city: loading?.city ?? '',
    unloading_city: unloading?.city ?? '',
    loading_date: loading?.date ?? '',
    unloading_date: unloading?.date ?? '',
    cargo_name: detail.cargo.name,
    cargo_weight: detail.cargo.weight,
    cargo_volume: detail.cargo.volume,
    body_type: detail.cargo.body_type,
    current_price: detail.trading.current_price,
    price_per_km: detail.trading.current_price / 1200,
    bet_step: detail.trading.bet_step ?? null,
    has_my_bet: detail.my_bet != null,
    can_set_bet: detail.restrictions.can_set_bet && detail.trading.can_set_bet,
    can_view_bets: !detail.restrictions.hide_bets_history,
    ...listOverrides,
  };
}

const auction1Uuid = '11111111-1111-1111-1111-111111111111';
const auction2Uuid = '22222222-2222-2222-2222-222222222222';
const auction3Uuid = '33333333-3333-3333-3333-333333333333';
const auction4Uuid = '44444444-4444-4444-4444-444444444444';

const details: Record<string, AuctionDetail> = {
  [auction1Uuid]: {
    uuid: auction1Uuid,
    cargo_num: 'GR-2026-001',
    auc_type: 'down',
    status: 'active',
    user_trading_status: 'none',
    organizer: { name: 'ООО «Логистик Плюс»', inn: '7701234567' },
    contacts: [{ name: 'Иван Петров', phone: '+7 (999) 123-45-67', email: 'ivan@logistic.ru' }],
    route_points: [
      {
        type: 'loading',
        city: 'Москва',
        address: 'ул. Складская, 10',
        date: '2026-08-05T08:00:00Z',
        contact_name: 'Сергей',
        contact_phone: '+7 (999) 111-22-33',
      },
      {
        type: 'unloading',
        city: 'Санкт-Петербург',
        address: 'пр. Невский, 100',
        date: '2026-08-06T18:00:00Z',
      },
    ],
    cargo: {
      name: 'Бытовая техника',
      weight: 12,
      volume: 45,
      body_type: 'Тент',
      description: 'Хрупкий груз',
      price: 850000,
    },
    vehicle_requirements: {
      body_type: 'Тент',
      loading_type: 'Задняя',
      temperature: null,
      adr: false,
    },
    payment_terms: { type: 'Безнал', days: 14, description: 'Оплата в течение 14 дней' },
    trading: {
      current_price: 85000,
      available_price: 84000,
      bet_step: 500,
      min_bet: 80000,
      max_bet: 90000,
      can_set_bet: true,
      ends_at: '2026-08-04T20:00:00Z',
    },
    restrictions: {
      can_set_bet: true,
      hide_bets_history: false,
      hide_points_address_and_contacts: false,
      no_view_cargo_price: false,
    },
    my_bet: null,
  },
  [auction2Uuid]: {
    uuid: auction2Uuid,
    cargo_num: 'GR-2026-002',
    auc_type: 'up',
    status: 'active',
    user_trading_status: 'leading',
    organizer: { name: 'АО «ТрансСервис»' },
    contacts: [{ name: 'Мария Сидорова', phone: '+7 (999) 555-66-77' }],
    route_points: [
      { type: 'loading', city: 'Казань', date: '2026-08-10T06:00:00Z' },
      { type: 'transit', city: 'Нижний Новгород', date: '2026-08-10T14:00:00Z' },
      { type: 'unloading', city: 'Екатеринбург', date: '2026-08-11T12:00:00Z' },
    ],
    cargo: { name: 'Стройматериалы', weight: 20, volume: 60, body_type: 'Открытый' },
    vehicle_requirements: { body_type: 'Открытый', loading_type: 'Верхняя' },
    payment_terms: { type: 'Наличные' },
    trading: {
      current_price: 120000,
      available_price: 121000,
      bet_step: 1000,
      min_bet: 100000,
      can_set_bet: true,
    },
    restrictions: {
      can_set_bet: true,
      hide_bets_history: false,
      hide_points_address_and_contacts: false,
      no_view_cargo_price: false,
    },
    my_bet: { price: 120000, created_at: '2026-07-29T10:00:00Z', rank: 1 },
  },
  [auction3Uuid]: {
    uuid: auction3Uuid,
    cargo_num: 'GR-2026-003',
    auc_type: 'fixprice',
    status: 'active',
    user_trading_status: 'losing',
    organizer: { name: 'ИП Козлов' },
    contacts: null,
    route_points: [
      { type: 'loading', city: 'Новосибирск', date: '2026-08-15T09:00:00Z' },
      { type: 'unloading', city: 'Красноярск', date: '2026-08-16T09:00:00Z' },
    ],
    cargo: { name: 'Продукты', weight: 8, volume: 30, body_type: 'Рефрижератор' },
    vehicle_requirements: { body_type: 'Рефрижератор', temperature: '+2…+6°C' },
    payment_terms: { type: 'Безнал', days: 7 },
    trading: {
      current_price: 45000,
      available_price: 45000,
      can_set_bet: false,
    },
    restrictions: {
      can_set_bet: false,
      hide_bets_history: true,
      hide_points_address_and_contacts: true,
      no_view_cargo_price: true,
    },
    my_bet: { price: 46000, created_at: '2026-07-28T15:00:00Z', rank: 3 },
  },
  [auction4Uuid]: {
    uuid: auction4Uuid,
    cargo_num: 'GR-2026-004',
    auc_type: 'request',
    status: 'finished',
    user_trading_status: 'winner',
    organizer: { name: 'ООО «СеверТранс»', inn: '7809876543' },
    contacts: [{ name: 'Алексей', email: 'alex@sever.ru' }],
    route_points: [
      { type: 'loading', city: 'Владивосток', date: '2026-07-01T08:00:00Z' },
      { type: 'unloading', city: 'Хабаровск', date: '2026-07-02T20:00:00Z' },
    ],
    cargo: { name: 'Оборудование', weight: 15, volume: 55, body_type: 'Платформа' },
    vehicle_requirements: { body_type: 'Платформа', adr: true },
    payment_terms: { type: 'Безнал', days: 30 },
    trading: {
      current_price: 200000,
      available_price: 200000,
      can_set_bet: false,
      ends_at: '2026-06-30T23:59:59Z',
    },
    restrictions: {
      can_set_bet: false,
      hide_bets_history: false,
      hide_points_address_and_contacts: false,
      no_view_cargo_price: false,
    },
    my_bet: { price: 200000, created_at: '2026-06-28T12:00:00Z', rank: 1 },
  },
};

const bets: Record<string, BetItem[]> = {
  [auction1Uuid]: [
    createBet(86000, 1),
    createBet(85500, 2),
    createBet(85000, 3),
  ],
  [auction2Uuid]: [
    createBet(120000, 1, true),
    createBet(118000, 2),
    createBet(115000, 3),
  ],
  [auction3Uuid]: [
    createBet(44000, 1),
    createBet(44500, 2),
    createBet(46000, 3, true),
  ],
  [auction4Uuid]: [
    createBet(200000, 1, true, { is_winner: true }),
    createBet(195000, 2, false, { is_cancelled: true, cancel_reason: 'Не подтверждена' }),
  ],
};

function recalculateRanks(auctionUuid: string, aucType: AuctionDetail['auc_type']): void {
  const list = bets[auctionUuid];
  if (!list) return;

  const active = list.filter((b) => !b.is_cancelled);
  active.sort((a, b) => (aucType === 'up' ? b.price - a.price : a.price - b.price));
  active.forEach((bet, index) => {
    bet.rank = index + 1;
  });
}

function computeUserStatus(auctionUuid: string, aucType: AuctionDetail['auc_type']): UserTradingStatus {
  const detail = details[auctionUuid];
  if (!detail?.my_bet) return 'none';

  const active = (bets[auctionUuid] ?? []).filter((b) => !b.is_cancelled);
  if (!active.length) return 'waiting';

  const sorted = [...active].sort((a, b) => (aucType === 'up' ? b.price - a.price : a.price - b.price));
  const myBet = sorted.find((b) => b.is_mine);
  if (!myBet) return 'none';

  if (detail.status === 'finished' && myBet.rank === 1) return 'winner';
  if (myBet.rank === 1) return 'leading';
  return 'losing';
}

function syncListItem(auctionUuid: string): void {
  const detail = details[auctionUuid];
  if (!detail) return;

  detail.user_trading_status = computeUserStatus(auctionUuid, detail.auc_type);
  detail.my_bet = (bets[auctionUuid] ?? []).find((b) => b.is_mine && !b.is_cancelled)
    ? {
        price: detail.my_bet?.price ?? (bets[auctionUuid]?.find((b) => b.is_mine)?.price ?? 0),
        created_at: bets[auctionUuid]?.find((b) => b.is_mine)?.created_at ?? new Date().toISOString(),
        rank: bets[auctionUuid]?.find((b) => b.is_mine)?.rank ?? null,
      }
    : null;

  const myActiveBet = (bets[auctionUuid] ?? []).find((b) => b.is_mine && !b.is_cancelled);
  if (myActiveBet) {
    detail.my_bet = {
      price: myActiveBet.price,
      created_at: myActiveBet.created_at,
      rank: myActiveBet.rank,
    };
  } else {
    detail.my_bet = null;
  }
}

Object.keys(details).forEach((uuid) => {
  recalculateRanks(uuid, details[uuid].auc_type);
  syncListItem(uuid);
});

export const auctionStore = {
  getDetails(): AuctionDetail[] {
    return Object.values(details);
  },

  getDetail(uuid: string): AuctionDetail | undefined {
    return details[uuid];
  },

  getListItems(): AuctionListItem[] {
    return Object.values(details).map((d) => createListItem(d));
  },

  getBets(uuid: string): BetItem[] {
    return bets[uuid] ?? [];
  },

  placeBet(uuid: string, price: number): { bet: BetItem; validationError?: Record<string, string[]> } {
    const detail = details[uuid];
    if (!detail) return { bet: createBet(price, 0), validationError: { auction: ['Аукцион не найден'] } };

    const errors: Record<string, string[]> = {};
    if (price <= 0) errors.price = ['Цена должна быть больше 0'];
    if (detail.trading.min_bet != null && price < detail.trading.min_bet) {
      errors.price = [`Минимальная цена: ${detail.trading.min_bet}`];
    }
    if (detail.trading.max_bet != null && price > detail.trading.max_bet) {
      errors.price = [`Максимальная цена: ${detail.trading.max_bet}`];
    }
    if (!detail.trading.can_set_bet || !detail.restrictions.can_set_bet) {
      errors.price = ['Ставки недоступны'];
    }
    if (detail.auc_type === 'down' && price >= detail.trading.current_price) {
      errors.price = ['Ставка должна быть ниже текущей цены'];
    }
    if (detail.auc_type === 'up' && price <= detail.trading.current_price) {
      errors.price = ['Ставка должна быть выше текущей цены'];
    }
    if (detail.trading.bet_step) {
      const base = detail.trading.available_price;
      const diff = Math.abs(price - base);
      if (diff % detail.trading.bet_step > 0.001 && diff % detail.trading.bet_step < detail.trading.bet_step - 0.001) {
        errors.price = [`Шаг ставки: ${detail.trading.bet_step}`];
      }
    }

    if (Object.keys(errors).length) {
      return { bet: createBet(price, 0), validationError: errors };
    }

    if (!bets[uuid]) bets[uuid] = [];

    const existingMine = bets[uuid].find((b) => b.is_mine && !b.is_cancelled);
    if (existingMine) {
      existingMine.price = price;
      existingMine.price_with_vat = price;
      existingMine.price_without_vat = Math.round(price / 1.2);
      existingMine.created_at = new Date().toISOString();
    } else {
      bets[uuid].push(createBet(price, bets[uuid].length + 1, true));
    }

    if (detail.auc_type === 'down' || detail.auc_type === 'up') {
      detail.trading.current_price = price;
      detail.trading.available_price =
        detail.auc_type === 'down' ? price - (detail.trading.bet_step ?? 500) : price + (detail.trading.bet_step ?? 500);
    }

    recalculateRanks(uuid, detail.auc_type);
    syncListItem(uuid);

    const bet = bets[uuid].find((b) => b.is_mine && !b.is_cancelled)!;
    return { bet };
  },
};
