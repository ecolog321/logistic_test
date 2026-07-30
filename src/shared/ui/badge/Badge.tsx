import type { PropsWithChildren } from 'react';

interface BadgeProps {
  variant?: 'neutral' | 'success' | 'warning' | 'danger' | 'info';
}

const variantClass: Record<NonNullable<BadgeProps['variant']>, string> = {
  neutral: 'badge-neutral',
  success: 'badge-success',
  warning: 'badge-warning',
  danger: 'badge-danger',
  info: 'badge-info',
};

export function Badge({ variant = 'neutral', children }: PropsWithChildren<BadgeProps>) {
  return <span className={`badge ${variantClass[variant]}`}>{children}</span>;
}
