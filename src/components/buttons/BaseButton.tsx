import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import {
  BUTTON_COMMON_CLASSES,
  BUTTON_SIZE_CLASSES,
  ButtonSpinner,
  type ButtonIntent,
  type SharedButtonContentProps,
} from './buttonShared';

export type BaseButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';

export interface BaseButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    SharedButtonContentProps {
  variant?: BaseButtonVariant;
  intent?: ButtonIntent;
  /** Phím tắt gợi ý hiển thị gọn ở cạnh phải (ví dụ: '⌘S', 'Enter') */
  shortcut?: string;
}

const PRIMARY_INTENT_STYLES: Record<ButtonIntent, string> = {
  brand:
    'bg-brand text-on-brand hover:bg-brand-hover active:bg-brand-active prism-btn-vivid',
  danger:
    'bg-danger text-white hover:bg-danger/92 active:bg-danger/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_6px_16px_-4px_rgba(244,63,94,0.4)] hover:-translate-y-[1px]',
  success:
    'bg-success text-white hover:bg-success/92 active:bg-success/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_6px_16px_-4px_rgba(16,185,129,0.4)] hover:-translate-y-[1px]',
  neutral:
    'bg-fg-primary text-canvas hover:opacity-92 active:opacity-85 shadow-raised hover:-translate-y-[1px]',
};

const OUTLINE_INTENT_STYLES: Record<ButtonIntent, string> = {
  brand:
    'border-brand/65 text-brand hover:bg-brand-soft/75 hover:border-brand after:bg-brand',
  danger:
    'border-danger/65 text-danger hover:bg-danger-soft hover:border-danger after:bg-danger',
  success:
    'border-success/65 text-success hover:bg-success-soft hover:border-success after:bg-success',
  neutral:
    'border-edge-strong text-fg-primary hover:bg-subtle hover:border-fg-primary after:bg-fg-primary',
};

const GHOST_INTENT_STYLES: Record<ButtonIntent, string> = {
  brand: 'text-brand before:bg-brand-soft',
  danger: 'text-danger before:bg-danger-soft',
  success: 'text-success before:bg-success-soft',
  neutral: 'text-fg-secondary hover:text-fg-primary before:bg-subtle',
};

/**
 * BaseButton: Cung cấp 4 biến thể nền tảng (Primary, Secondary, Outline, Ghost),
 * mỗi biến thể mang cấu trúc hình học, độ nổi và vi tương tác riêng biệt.
 */
export const BaseButton = forwardRef<HTMLButtonElement, BaseButtonProps>(
  (
    {
      variant = 'primary',
      intent = 'brand',
      size = 'md',
      leftIcon,
      rightIcon,
      shortcut,
      isLoading = false,
      loadingText,
      fullWidth = false,
      disabled,
      className,
      children,
      type = 'button',
      ...rest
    },
    ref,
  ) => {
    const isDisabled = disabled || isLoading;

    const variantClasses: Record<BaseButtonVariant, string> = {
      // 1. Primary: Tactile Luminous CTA (vát sáng nổi 3D, tia sáng lướt nhẹ khi hover, lún đàn hồi khi nhấn)
      primary: cn(
        'group/btn overflow-hidden rounded-[11px] duration-200 active:translate-y-[1px] active:scale-[0.975]',
        'before:pointer-events-none before:absolute before:inset-y-0 before:-left-2/3 before:w-1/2 before:-skew-x-20 before:bg-gradient-to-r before:from-transparent before:via-white/22 before:to-transparent before:transition-transform before:duration-500 hover:before:translate-x-[360%]',
        PRIMARY_INTENT_STYLES[intent],
      ),
      // 2. Secondary: Elevated Tactile Surface (nền nổi viền sáng mảnh, nâng nhẹ kèm viền màu khi hover)
      secondary: cn(
        'group/btn rounded-[11px] border border-edge-default bg-surface-1 text-fg-primary shadow-tactile duration-200',
        'hover:-translate-y-[1px] hover:border-brand/45 hover:bg-brand-soft/35 hover:shadow-raised',
        'active:translate-y-0 active:scale-[0.975] active:shadow-none',
      ),
      // 3. Outline: Editorial Architectural Frame (bo góc sắc 8px, viền 1.5px + thanh chỉ báo đáy quét mở rộng khi hover)
      outline: cn(
        'group/btn overflow-hidden rounded-[8px] border-[1.5px] bg-transparent duration-150 active:scale-[0.985]',
        'after:pointer-events-none after:absolute after:bottom-0 after:left-1/2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:transition-all after:duration-200 hover:after:w-full',
        OUTLINE_INTENT_STYLES[intent],
      ),
      // 4. Ghost: Zero-Chrome Inline Action (không viền, lớp nền nhung bung mở từ tâm khi di chuột vào)
      ghost: cn(
        'group/btn rounded-[8px] bg-transparent duration-150 active:scale-[0.98]',
        'before:pointer-events-none before:absolute before:inset-0 before:scale-90 before:rounded-[8px] before:opacity-0 before:transition-all before:duration-150',
        'hover:before:scale-100 hover:before:opacity-100',
        GHOST_INTENT_STYLES[intent],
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
          BUTTON_SIZE_CLASSES[size],
          variantClasses[variant],
          fullWidth && 'w-full',
          className,
        )}
        {...rest}
      >
        <span className="relative z-10 inline-flex items-center justify-center gap-[inherit]">
          {isLoading ? (
            <ButtonSpinner size={size} />
          ) : (
            leftIcon && (
              <span
                className={cn(
                  'inline-flex shrink-0 items-center justify-center transition-transform duration-150',
                  variant === 'secondary' &&
                    'rounded-[6px] bg-surface-1 p-1 shadow-2xs border border-edge-subtle -ml-1',
                )}
              >
                {leftIcon}
              </span>
            )
          )}

          <span>{isLoading && loadingText ? loadingText : children}</span>

          {!isLoading && rightIcon && (
            <span className="inline-flex shrink-0 items-center transition-transform duration-150 group-hover/btn:translate-x-0.5">
              {rightIcon}
            </span>
          )}

          {!isLoading && shortcut && (
            <kbd
              className={cn(
                'ml-1 hidden sm:inline-flex items-center rounded-[4px] px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none',
                variant === 'primary'
                  ? intent === 'brand' || intent === 'neutral'
                    ? 'bg-on-brand/15 text-on-brand'
                    : 'bg-white/20 text-white'
                  : 'border border-edge-default bg-surface-1 text-fg-tertiary',
              )}
            >
              {shortcut}
            </kbd>
          )}
        </span>
      </button>
    );
  },
);

BaseButton.displayName = 'BaseButton';

export type VariantButtonProps = Omit<BaseButtonProps, 'variant'>;

export const PrimaryButton = forwardRef<HTMLButtonElement, VariantButtonProps>((props, ref) => (
  <BaseButton ref={ref} variant="primary" {...props} />
));
PrimaryButton.displayName = 'PrimaryButton';

export const SecondaryButton = forwardRef<HTMLButtonElement, VariantButtonProps>((props, ref) => (
  <BaseButton ref={ref} variant="secondary" {...props} />
));
SecondaryButton.displayName = 'SecondaryButton';

export const OutlineButton = forwardRef<HTMLButtonElement, VariantButtonProps>((props, ref) => (
  <BaseButton ref={ref} variant="outline" {...props} />
));
OutlineButton.displayName = 'OutlineButton';

export const GhostButton = forwardRef<HTMLButtonElement, VariantButtonProps>((props, ref) => (
  <BaseButton ref={ref} variant="ghost" {...props} />
));
GhostButton.displayName = 'GhostButton';
