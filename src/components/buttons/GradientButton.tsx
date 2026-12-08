import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import {
  BUTTON_COMMON_CLASSES,
  BUTTON_SIZE_CLASSES,
  ButtonSpinner,
  type SharedButtonContentProps,
} from './buttonShared';

export type GradientPreset = 'brand' | 'sunset' | 'ocean' | 'aurora';
export type GradientShape = 'pill' | 'squircle';

export interface GradientButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    SharedButtonContentProps {
  preset?: GradientPreset;
  shape?: GradientShape;
  shineOnHover?: boolean;
}

const GRADIENT_PRESETS: Record<GradientPreset, { bg: string; glow: string }> = {
  brand: {
    bg: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 52%, #06B6D4 100%)',
    glow: 'hover:shadow-[0_10px_26px_-6px_rgba(99,102,241,0.58)]',
  },
  sunset: {
    bg: 'linear-gradient(135deg, #EA580C 0%, #E11D48 52%, #9333EA 100%)',
    glow: 'hover:shadow-[0_10px_26px_-6px_rgba(225,29,72,0.52)]',
  },
  ocean: {
    bg: 'linear-gradient(135deg, #0284C7 0%, #0891B2 50%, #059669 100%)',
    glow: 'hover:shadow-[0_10px_26px_-6px_rgba(8,145,178,0.52)]',
  },
  aurora: {
    bg: 'linear-gradient(135deg, #0F172A 0%, #312E81 42%, #0D9488 100%)',
    glow: 'hover:shadow-[0_10px_26px_-6px_rgba(13,148,136,0.5)]',
  },
};

/**
 * 5. GradientButton: Hình dáng Capsule/Squircle năng lượng cao,
 * có viền kính phản quang 1px bên trong, dải ánh sáng quét chéo khi hover và hào quang đồng màu.
 */
export const GradientButton = forwardRef<HTMLButtonElement, GradientButtonProps>(
  (
    {
      preset = 'brand',
      shape = 'pill',
      shineOnHover = true,
      size = 'md',
      leftIcon,
      rightIcon,
      isLoading = false,
      loadingText,
      fullWidth = false,
      disabled,
      className,
      children,
      style,
      type = 'button',
      ...rest
    },
    ref,
  ) => {
    const isDisabled = disabled || isLoading;
    const config = GRADIENT_PRESETS[preset];

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={isLoading || undefined}
        style={{ backgroundImage: config.bg, ...style }}
        className={cn(
          BUTTON_COMMON_CLASSES,
          BUTTON_SIZE_CLASSES[size],
          'group/grad overflow-hidden text-white ring-1 ring-inset ring-white/30 shadow-raised duration-200',
          'hover:-translate-y-[1px] hover:brightness-108 active:translate-y-0 active:scale-[0.98]',
          shape === 'pill' ? 'rounded-full px-5' : 'rounded-[14px]',
          config.glow,
          fullWidth && 'w-full',
          className,
        )}
        {...rest}
      >
        {shineOnHover && (
          <span
            aria-hidden="true"
            className="prism-shine-sweep pointer-events-none absolute inset-0 -translate-x-[130%] skew-x-[-22deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover/grad:translate-x-[130%]"
          />
        )}

        <span className="relative z-10 inline-flex items-center justify-center gap-[inherit] drop-shadow-[0_1px_1px_rgba(0,0,0,0.18)]">
          {isLoading ? <ButtonSpinner size={size} /> : leftIcon}
          <span>{isLoading && loadingText ? loadingText : children}</span>
          {!isLoading && rightIcon && (
            <span className="inline-flex transition-transform duration-200 group-hover/grad:translate-x-0.5">
              {rightIcon}
            </span>
          )}
        </span>
      </button>
    );
  },
);

GradientButton.displayName = 'GradientButton';
