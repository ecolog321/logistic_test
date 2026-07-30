import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { Link, useNavigate } from '@tanstack/react-router';
import type { AuctionDetail } from '@/shared/api';
import { isValidationError } from '@/shared/api';
import { usePlaceBet } from '@/entities/auction/api/queries';
import {
  canPlaceBet,
  createBetPriceSchema,
  getBetConstraintsFromTrading,
  getBetPriceHint,
} from '@/features/place-bet/lib/bet-validation';
import { formatPrice } from '@/shared/lib/format';
import { Button } from '@/shared/ui/button/Button';
import { Input } from '@/shared/ui/input/Input';
import { ErrorState } from '@/shared/ui/error-state/ErrorState';

interface PlaceBetFormProps {
  auction: AuctionDetail;
}

export function PlaceBetForm({ auction }: PlaceBetFormProps) {
  const navigate = useNavigate();
  const mutation = usePlaceBet(auction.uuid);
  const constraints = getBetConstraintsFromTrading(auction.trading);
  const allowed = canPlaceBet(auction.trading.can_set_bet && auction.restrictions.can_set_bet);

  const schema = z.object({
    price: createBetPriceSchema(constraints),
  });

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      price: auction.trading.available_price,
    },
  });

  if (!allowed) {
    return (
      <ErrorState
        message="Установка ставки недоступна для этого аукциона"
        onRetry={() => void navigate({
          search:{tab:'info'},
          to: '/auctions/$auctionUuid', 
          params: { auctionUuid: auction.uuid } })}
      />
    );
  }

  const onSubmit = handleSubmit(async (values) => {
    try {
      await mutation.mutateAsync({ price: values.price });
      toast.success('Ставка успешно установлена');
      void navigate({
        search:{tab:'info'},
        to: '/auctions/$auctionUuid',
        params: { auctionUuid: auction.uuid } });
    } catch (error) {
      if (isValidationError(error) && error.validationErrors) {
        Object.entries(error.validationErrors).forEach(([field, messages]) => {
          if (field === 'price') {
            setError('price', { message: messages[0] });
          }
        });
        toast.error(error.message);
        return;
      }
      toast.error(error instanceof Error ? error.message : 'Не удалось установить ставку');
    }
  });

  return (
    <form className="bet-form" onSubmit={onSubmit}>
      <div className="bet-form-summary">
        <p>
          Заявка <strong>{auction.cargo_num}</strong>
        </p>
        <p>Текущая цена: {formatPrice(auction.trading.current_price)}</p>
        <p className="bet-form-hint">{getBetPriceHint(constraints)}</p>
      </div>

      <Input
        label="Ваша ставка"
        type="number"
        step={auction.trading.bet_step ?? 1}
        error={errors.price?.message}
        {...register('price', { valueAsNumber: true })}
      />

      <div className="bet-form-actions">
        <Button type="submit" disabled={isSubmitting || mutation.isPending}>
          {auction.my_bet ? 'Изменить ставку' : 'Сделать ставку'}
        </Button>
        <Link search={{tab:'info'}} to="/auctions/$auctionUuid" params={{ auctionUuid: auction.uuid }}>
          <Button type="button" variant="ghost">
            Отмена
          </Button>
        </Link>
      </div>
    </form>
  );
}
