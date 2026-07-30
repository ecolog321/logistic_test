import { z } from 'zod';
import type { TradingInfo } from '@/shared/api';

export interface BetValidationConstraints {
  min?: number | null;
  max?: number | null;
  step?: number | null;
  availablePrice?: number;
}

export function createBetPriceSchema(constraints: BetValidationConstraints) {
  let schema = z
    .number({ invalid_type_error: 'Укажите цену' })
    .positive('Цена должна быть больше 0');

  if (constraints.min != null) {
    schema = schema.min(constraints.min, `Минимальная цена: ${constraints.min}`);
  }

  if (constraints.max != null) {
    schema = schema.max(constraints.max, `Максимальная цена: ${constraints.max}`);
  }

  return schema.refine(
    (value) => {
      if (constraints.step == null || constraints.step <= 0) return true;
      const base = constraints.min ?? constraints.availablePrice ?? 0;
      return Math.abs((value - base) % constraints.step) < 0.001 || Math.abs((value - base) % constraints.step - constraints.step) < 0.001;
    },
    { message: constraints.step ? `Шаг ставки: ${constraints.step}` : 'Некорректный шаг ставки' },
  );
}

export function getBetConstraintsFromTrading(trading: TradingInfo): BetValidationConstraints {
  return {
    min: trading.min_bet,
    max: trading.max_bet,
    step: trading.bet_step,
    availablePrice: trading.available_price,
  };
}

export function getBetPriceHint(constraints: BetValidationConstraints): string {
  const parts: string[] = [];

  if (constraints.availablePrice != null) {
    parts.push(`Доступная цена: ${constraints.availablePrice}`);
  }
  if (constraints.step != null) {
    parts.push(`Шаг: ${constraints.step}`);
  }
  if (constraints.min != null) {
    parts.push(`Мин: ${constraints.min}`);
  }
  if (constraints.max != null) {
    parts.push(`Макс: ${constraints.max}`);
  }

  return parts.join(' · ');
}

export function canPlaceBet(canSetBet: boolean): boolean {
  return canSetBet;
}
