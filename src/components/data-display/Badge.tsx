import type { HTMLAttributes, ReactNode } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';

export type BadgeVariant = 'soft' | 'solid' | 'outline' | 'dot';
export type BadgeIntent =
  | 'success'
  | 'warning'
  | 'error'
  | 'danger'
  | 'info'
  | 'pending'
  | 'active'
  | 'inactive'
  | 'brand'
  | 'neutral';
export type BadgeSize = 'sm' | 'md' | 'lg';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  intent?: BadgeIntent;
  size?: BadgeSize;
  icon?: ReactNode;
  /** Hiệu ứng nhịp sáng cho chấm trạng thái đang trực tuyến / đang xử lý */
  pulseDot?: boolean;
  /** Biến Badge thành Tag có thể bấm nút × để gỡ bỏ */
  onRemove?: () => void;
  removeLabel?: string;
}

const SOFT_STYLES: Record<BadgeIntent, string> = {
  success: 'bg-success-soft text-success-fg border border-success-border',
  warning: 'bg-warning-soft text-warning-fg border border-warning-border',
  error: 'bg-danger-soft text-danger-fg border border-danger-border',
  danger: 'bg-danger-soft text-danger-fg border border-danger-border',
  info: 'bg-info-soft text-info-fg border border-info-border',
  pending: 'bg-accent-violet-soft text-accent-violet border border-brand-border',
  active: 'bg-success-soft text-success-fg border border-success-border',
  inactive: 'bg-subtle text-fg-tertiary border border-edge-subtle',
  brand: 'bg-brand-soft text-brand border border-brand-border',
  neutral: 'bg-subtle text-fg-secondary border border-edge-subtle',
};

const SOLID_STYLES: Record<BadgeIntent, string> = {
  success: 'bg-success text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_2px_8px_-2px_rgba(16,185,129,0.4)]',
  warning: 'bg-warning text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_2px_8px_-2px_rgba(245,158,11,0.4)]',
  error: 'bg-danger text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_2px_8px_-2px_rgba(244,63,94,0.4)]',
  danger: 'bg-danger text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_2px_8px_-2px_rgba(244,63,94,0.4)]',
  info: 'bg-info text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_2px_8px_-2px_rgba(14,165,233,0.4)]',
  pending: 'bg-accent-violet text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]',
  active: 'bg-brand text-on-brand shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_2px_10px_-2px_var(--ds-primary-glow)]',
  inactive: 'bg-muted text-fg-secondary',
  brand: 'bg-brand text-on-brand shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_2px_10px_-2px_var(--ds-primary-glow)]',
  neutral: 'bg-fg-primary text-canvas',
};

const OUTLINE_STYLES: Record<BadgeIntent, string> = {
  success: 'border border-success/65 text-success-fg bg-transparent',
  warning: 'border border-warning/65 text-warning-fg bg-transparent',
  error: 'border border-danger/65 text-danger-fg bg-transparent',
  danger: 'border border-danger/65 text-danger-fg bg-transparent',
  info: 'border border-info/65 text-info-fg bg-transparent',
  pending: 'border border-accent-violet/65 text-accent-violet bg-transparent',
  active: 'border border-success/65 text-success-fg bg-transparent',
  inactive: 'border border-edge-default text-fg-tertiary bg-transparent',
  brand: 'border border-brand/65 text-brand bg-transparent',
  neutral: 'border border-edge-default text-fg-secondary bg-transparent',
};

const DOT_COLORS: Record<BadgeIntent, string> = {
  success: 'bg-success',
  warning: 'bg-warning',
  error: 'bg-danger',
  danger: 'bg-danger',
  info: 'bg-info',
  pending: 'bg-accent-violet',
  active: 'bg-success',
  inactive: 'bg-fg-disabled',
  brand: 'bg-brand',
  neutral: 'bg-fg-tertiary',
};

const SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-[11px] gap-1',
  md: 'px-2.5 py-1 text-xs gap-1.5',
  lg: 'px-3 py-1.5 text-xs sm:text-sm gap-1.5',
};

/**
 * E9. Badge / Status Indicator: Hỗ trợ đầy đủ 7 trạng thái nghiệp vụ chuẩn:
 * Success, Warning, Error, Info, Pending, Active, Inactive (+ Brand/Neutral),
 * kèm 4 biến thể thị giác (Soft, Solid, Outline, Dot), nhịp sáng trực tuyến và nút gỡ Tag.
 */
export function Badge({
  variant = 'soft',
  intent = 'neutral',
  size = 'md',
  icon,
  pulseDot,
  onRemove,
  removeLabel = 'Gỡ nhãn',
  className,
  children,
  ...rest
}: BadgeProps) {
  const shouldPulse =
    pulseDot !== undefined
      ? pulseDot
      : intent === 'active' || (variant === 'dot' && intent === 'pending');

  const showDot =
    variant === 'dot' ||
    shouldPulse ||
    intent === 'active' ||
    intent === 'inactive' ||
    intent === 'pending';

  const variantClasses =
    variant === 'solid'
      ? SOLID_STYLES[intent]
      : variant === 'outline'
        ? OUTLINE_STYLES[intent]
        : variant === 'dot'
          ? 'border border-edge-subtle bg-surface-1 text-fg-primary shadow-2xs'
          : SOFT_STYLES[intent];

  return (
    <span
      className={cn(
        'prism-nums inline-flex items-center rounded-full font-semibold leading-none whitespace-nowrap shrink-0 select-none',
        SIZE_CLASSES[size],
        variantClasses,
        className,
      )}
      {...rest}
    >
      {showDot && (
        <span className="relative flex h-2 w-2 shrink-0">
          {shouldPulse && (
            <span
              aria-hidden="true"
              className={cn(
                'absolute inline-flex h-full w-full animate-ping rounded-full opacity-75',
                DOT_COLORS[intent],
              )}
            />
          )}
          <span
            aria-hidden="true"
            className={cn(
              'relative inline-flex h-2 w-2 rounded-full',
              variant === 'solid' ? 'bg-current opacity-90' : DOT_COLORS[intent],
            )}
          />
        </span>
      )}

      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>

      {onRemove && (
        <button
          type="button"
          aria-label={removeLabel}
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="prism-focus-ring -mr-1 ml-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full opacity-75 transition-opacity hover:bg-black/10 hover:opacity-100 cursor-pointer"
        >
          <X className="h-2.5 w-2.5" />
        </button>
      )}
    </span>
  );
}
