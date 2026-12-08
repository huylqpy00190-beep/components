import {
  forwardRef,
  useState,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import {
  BUTTON_COMMON_CLASSES,
  BUTTON_SIZE_CLASSES,
  ButtonSpinner,
  ICON_SIZE_CLASSES,
  type ButtonSize,
} from './buttonShared';

export type AnimatedButtonMode =
  | 'slide-reveal'
  | 'expand-capsule'
  | 'border-beam'
  | 'click-ripple';

export interface AnimatedButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  animation?: AnimatedButtonMode;
  size?: ButtonSize;
  /** Nhãn thứ hai trượt lên thay thế khi hover ở chế độ 'slide-reveal' */
  hoverLabel?: string;
  icon?: ReactNode;
  isLoading?: boolean;
  fullWidth?: boolean;
}

interface RipplePoint {
  id: number;
  x: number;
  y: number;
}

/**
 * 7. AnimatedButton: 4 kiến trúc chuyển động tương tác khác biệt:
 * - slide-reveal: Trượt đổi trục dọc giữa nhãn nghỉ và nhãn hành động
 * - expand-capsule: Viên nang icon bung tràn toàn bộ thân nút
 * - border-beam: Tia sáng laser chạy quanh chu vi viền
 * - click-ripple: Sóng xung kích lan tỏa từ đúng điểm chạm/nhấp chuột
 */
export const AnimatedButton = forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  (
    {
      animation = 'slide-reveal',
      size = 'md',
      hoverLabel,
      icon,
      isLoading = false,
      fullWidth = false,
      disabled,
      onClick,
      className,
      children,
      type = 'button',
      ...rest
    },
    ref,
  ) => {
    const [ripples, setRipples] = useState<RipplePoint[]>([]);
    const isDisabled = disabled || isLoading;
    const actionIcon = icon ?? <ArrowRight className={ICON_SIZE_CLASSES[size]} />;

    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
      if (animation === 'click-ripple' && !isDisabled) {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = event.clientX ? event.clientX - rect.left : rect.width / 2;
        const y = event.clientY ? event.clientY - rect.top : rect.height / 2;
        const id = Date.now() + Math.random();
        setRipples((prev) => [...prev.slice(-3), { id, x, y }]);
        window.setTimeout(() => {
          setRipples((prev) => prev.filter((item) => item.id !== id));
        }, 550);
      }
      onClick?.(event);
    };

    if (animation === 'border-beam') {
      return (
        <button
          ref={ref}
          type={type}
          disabled={isDisabled}
          aria-busy={isLoading || undefined}
          onClick={handleClick}
          className={cn(
            BUTTON_COMMON_CLASSES,
            'group/anim overflow-hidden rounded-full p-[1.5px] shadow-raised active:scale-[0.98]',
            fullWidth && 'w-full',
            className,
          )}
          {...rest}
        >
          <span
            aria-hidden="true"
            className="prism-beam-spin pointer-events-none absolute inset-[-120%] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,#6366F1_45%,#06B6D4_55%,transparent_100%)]"
          />
          <span
            className={cn(
              'relative z-10 inline-flex w-full items-center justify-center rounded-full bg-surface-1 text-fg-primary transition-colors group-hover/anim:bg-surface-2',
              BUTTON_SIZE_CLASSES[size],
            )}
          >
            {isLoading ? <ButtonSpinner size={size} /> : null}
            <span>{children}</span>
            {!isLoading && (
              <span className="text-brand transition-transform duration-200 group-hover/anim:translate-x-1">
                {actionIcon}
              </span>
            )}
          </span>
        </button>
      );
    }

    if (animation === 'expand-capsule') {
      const capsuleInset = size === 'sm' ? 'w-7 left-1' : size === 'lg' ? 'w-10.5 left-1' : 'w-8.5 left-1';
      const leftPad = size === 'sm' ? 'pl-10 pr-3.5' : size === 'lg' ? 'pl-14 pr-6' : 'pl-11.5 pr-4.5';

      return (
        <button
          ref={ref}
          type={type}
          disabled={isDisabled}
          aria-busy={isLoading || undefined}
          onClick={handleClick}
          className={cn(
            BUTTON_COMMON_CLASSES,
            BUTTON_SIZE_CLASSES[size],
            leftPad,
            'group/expand overflow-hidden rounded-full border border-edge-default bg-surface-1 text-fg-primary shadow-tactile active:scale-[0.98]',
            fullWidth && 'w-full',
            className,
          )}
          {...rest}
        >
          <span
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute top-1 bottom-1 flex items-center justify-center rounded-full bg-brand text-on-brand transition-all duration-300 ease-[var(--ds-ease-out-expo)] group-hover/expand:w-[calc(100%-8px)]',
              capsuleInset,
            )}
          >
            {isLoading ? (
              <ButtonSpinner size={size} />
            ) : (
              <span className="transition-transform duration-300 group-hover/expand:translate-x-1">
                {actionIcon}
              </span>
            )}
          </span>
          <span className="relative z-10 transition-colors duration-200 group-hover/expand:text-on-brand">
            {children}
          </span>
        </button>
      );
    }

    if (animation === 'click-ripple') {
      return (
        <button
          ref={ref}
          type={type}
          disabled={isDisabled}
          aria-busy={isLoading || undefined}
          onClick={handleClick}
          className={cn(
            BUTTON_COMMON_CLASSES,
            BUTTON_SIZE_CLASSES[size],
            'overflow-hidden rounded-[12px] bg-brand text-on-brand shadow-raised hover:bg-brand-hover active:scale-[0.985]',
            fullWidth && 'w-full',
            className,
          )}
          {...rest}
        >
          {ripples.map((rp) => (
            <span
              key={rp.id}
              aria-hidden="true"
              style={{ left: rp.x, top: rp.y }}
              className="prism-ripple-ring pointer-events-none absolute h-16 w-16 rounded-full bg-white/45"
            />
          ))}
          <span className="relative z-10 inline-flex items-center gap-[inherit]">
            {isLoading ? <ButtonSpinner size={size} /> : null}
            <span>{children}</span>
            {!isLoading && actionIcon}
          </span>
        </button>
      );
    }

    // Default: 'slide-reveal'
    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={isLoading || undefined}
        onClick={handleClick}
        className={cn(
          BUTTON_COMMON_CLASSES,
          BUTTON_SIZE_CLASSES[size],
          'group/slide overflow-hidden rounded-[11px] bg-fg-primary text-canvas shadow-raised active:scale-[0.98]',
          fullWidth && 'w-full',
          className,
        )}
        {...rest}
      >
        {isLoading ? (
          <span className="inline-flex items-center gap-2">
            <ButtonSpinner size={size} />
            <span>{children}</span>
          </span>
        ) : (
          <span className="relative inline-flex overflow-hidden">
            <span className="inline-flex items-center gap-2 transition-transform duration-250 ease-[var(--ds-ease-out-expo)] group-hover/slide:-translate-y-[140%]">
              <span>{children}</span>
              {actionIcon}
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-0 inline-flex translate-y-[140%] items-center justify-center gap-2 text-accent transition-transform duration-250 ease-[var(--ds-ease-out-expo)] group-hover/slide:translate-y-0"
            >
              <span>{hoverLabel ?? children}</span>
              {actionIcon}
            </span>
          </span>
        )}
      </button>
    );
  },
);

AnimatedButton.displayName = 'AnimatedButton';
