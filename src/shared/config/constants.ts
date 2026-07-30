export const AUCTION_TYPE_LABELS = {
  request: 'Запрос',
  up: 'Аукцион вверх',
  down: 'Аукцион вниз',
  fixprice: 'Фикс. цена',
} as const;

export const AUCTION_STATUS_LABELS = {
  draft: 'Черновик',
  active: 'Активен',
  finished: 'Завершён',
  cancelled: 'Отменён',
} as const;

export const USER_TRADING_STATUS_LABELS = {
  none: 'Не участвую',
  leading: 'Лидирую',
  losing: 'Проигрываю',
  winner: 'Победитель',
  outbid: 'Перебит',
  waiting: 'Ожидание',
} as const;

export const ROUTE_POINT_TYPE_LABELS = {
  loading: 'Погрузка',
  unloading: 'Выгрузка',
  transit: 'Транзит',
} as const;

export const DEFAULT_PAGE_SIZE = 10;
