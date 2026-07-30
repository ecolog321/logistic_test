# Грузовые аукционы — тестовый frontend-проект

SPA для работы с грузовыми аукционами по OpenAPI-схеме `openapi.auctions.v0.json`.

## Стек

- React 19 + TypeScript + Vite
- TanStack Router + TanStack Query
- React Hook Form + Zod
- MSW (stateful mocks)
- MobX (клиентский UI state)
- FSD-архитектура
- Vitest

## Возможности

- Список аукционов с фильтрами в URL, пагинацией, skeleton/empty/error states
- Prefetch детальной страницы по hover/focus
- Детальная карточка аукциона с маршрутом, грузом, торгами и ограничениями
- Вкладка «Ставки» с empty/hidden states
- Отдельная страница установки ставки по ссылке `/auctions/:uuid/bet`
- MSW-моки обновляют цену, статус пользователя и историю ставок после POST

## Запуск

```bash
npm install
npm run dev
```

## Тесты

```bash
npm test
```

## Структура (FSD)

```
src/
  app/          — entrypoint, providers, styles
  pages/        — (route components в src/routes)
  widgets/      — auction-card, filters, bets-list, pagination
  features/     — place-bet form
  entities/     — auction queries, filters, utils
  shared/       — api, ui, lib, mocks
```

## API (mock)

- `POST /api/auctions/list`
- `GET /api/auctions/{auctionUuid}`
- `GET /api/auctions/{auctionUuid}/bets`
- `POST /api/auctions/{auctionUuid}/bets`
