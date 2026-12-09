import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import {
  BUTTON_COMMON_CLASSES,
  ButtonSpinner,
  type ButtonIntent,
  type ButtonSize,
} from './buttonShared';

export type IconButtonShape = 'circle' | 'squircle' | 'sharp';
export type IconButtonVariant = 'surface' | 'solid' | 'outline' | 'ghost';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  /** Bắt buộc cho trợ năng trình đọc màn hình vì nút không có nhãn chữ trực tiếp */
  'aria-label': string;
  size?: ButtonSize;
  shape?: IconButtonShape;
  variant?: IconButtonVariant;
  intent?: ButtonIntent;
  isLoading?: boolean;
  /** Số đếm thông báo nhỏ ở góc trên bên phải */
  badgeCount?: number;
  /** Chấm trạng thái hoạt động góc trên bên phải */
  statusDot?: boolean;
  /** Nhãn gợi ý vi mô hiện khi di chuột hoặc focus bằng bàn phím */
  tooltipLabel?: string;
}

const ICON_BTN_DIMENSIONS: Record<ButtonSize, string> = {
  sm: 'h-8.5 w-8.5 text-xs',
  md: 'h-10.5 w-10.5 text-sm',
  lg: 'h-12.5 w-12.5 text-base',
};

const SHAPE_CLASSES: Record<IconButtonShape, string> = {
  circle: 'rounded-full',
  squircle: 'rounded-[12px]',
  sharp: 'rounded-[7px]',
};

/**
 * 6. IconButton: Điều khiển biểu tượng đồng tâm đa hình học (Circle / Squircle / Sharp),
 * tích hợp sẵn Badge thông báo góc, gợi ý Tooltip vi mô và vùng chạm >= 44px trên Mobile.
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      icon,
      size = 'md',
      shape = 'squircle',
      variant = 'surface',
      intent = 'neutral',
      isLoading = false,
      badgeCount,
      statusDot = false,
      tooltipLabel,
      disabled,
      className,
      type = 'button',
      ...rest
    },
    ref,
  ) => {
    const isDisabled = disabled || isLoading;

    const variantStyles: Record<IconButtonVariant, string> = {
      surface:
        'border border-edge-default bg-surface-1 text-fg-secondary shadow-tactile hover:border-edge-strong hover:bg-surface-3 hover:text-fg-primary hover:-translate-y-[1px]',
      solid: cn(
        'shadow-tactile hover:opacity-92',
        intent === 'brand' && 'bg-brand text-on-brand',
        intent === 'danger' && 'bg-danger text-white',
        intent === 'success' && 'bg-success text-white',
        intent === 'neutral' && 'bg-fg-primary text-canvas',
      ),
      outline: cn(
        'border-[1.5px] bg-transparent',
        intent === 'brand' && 'border-brand/60 text-brand hover:bg-brand-soft',
        intent === 'danger' && 'border-danger/60 text-danger hover:bg-danger-soft',
        intent === 'success' && 'border-success/60 text-success hover:bg-success-soft',
        intent === 'neutral' && 'border-edge-default text-fg-secondary hover:border-edge-strong hover:text-fg-primary hover:bg-subtle',
      ),
      ghost: cn(
        'bg-transparent',
        intent === 'brand' && 'text-brand hover:bg-brand-soft',
        intent === 'danger' && 'text-danger hover:bg-danger-soft',
        intent === 'success' && 'text-success hover:bg-success-soft',
        intent === 'neutral' && 'text-fg-secondary hover:bg-subtle hover:text-fg-primary',
      ),
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={isLoading || undefined}
        className={cn(
          BUTTON_COMMON_CLASSES,
          'group/iconbtn shrink-0 active:scale-95 duration-150',
          ICON_BTN_DIMENSIONS[size],
          SHAPE_CLASSES[shape],
          variantStyles[variant],
          className,
        )}
        {...rest}
      >
        <span className="inline-flex items-center justify-center transition-transform duration-150 group-hover/iconbtn:scale-108">
          {isLoading ? <ButtonSpinner size={size} /> : icon}
        </span>

        {!isLoading && typeof badgeCount === 'number' && badgeCount > 0 && (
          <span
            aria-hidden="true"
            className="prism-nums pointer-events-none absolute -right-1.5 -top-1.5 inline-flex min-w-[18px] items-center justify-center rounded-full bg-danger px-1 py-0.5 text-[10px] font-bold leading-none text-white ring-2 ring-surface-1"
          >
            {badgeCount > 99 ? '99+' : badgeCount}
          </span>
        )}

        {!isLoading && statusDot && !badgeCount && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0.5 top-0.5 h-2.5 w-2.5 rounded-full bg-brand ring-2 ring-surface-1"
          />
        )}

        {tooltipLabel && !isDisabled && (
          <span
            role="tooltip"
            className="pointer-events-none invisible absolute -top-9 left-1/2 z-40 -translate-x-1/2 translate-y-1 rounded-[6px] bg-fg-primary px-2 py-1 text-[11px] font-medium whitespace-nowrap text-canvas opacity-0 shadow-floating transition-all duration-150 group-hover/iconbtn:visible group-hover/iconbtn:translate-y-0 group-hover/iconbtn:opacity-100 group-focus-visible/iconbtn:visible group-focus-visible/iconbtn:translate-y-0 group-focus-visible/iconbtn:opacity-100"
          >
            {tooltipLabel}
          </span>
        )}
      </button>
    );
  },
);

IconButton.displayName = 'IconButton';
