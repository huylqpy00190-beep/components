import {
  forwardRef,
  useState,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { cn } from '@/lib/cn';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import {
  BUTTON_COMMON_CLASSES,
  BUTTON_SIZE_CLASSES,
  ButtonSpinner,
  type ButtonSize,
} from './buttonShared';

export type MagneticSurfaceVariant = 'obsidian' | 'glass' | 'brand';

export interface MagneticButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: ButtonSize;
  variant?: MagneticSurfaceVariant;
  /** Hệ số lực hút từ tính con trỏ (0.15 -> 0.45), mặc định 0.3 */
  strength?: number;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  isLoading?: boolean;
  fullWidth?: boolean;
}

/**
 * 10. MagneticButton: Nút tương tác lực hút vật lý 2 lớp lệch pha (Outer Shell + Inner Content Parallax)
 * kèm chùm sáng Spotlight bám theo tọa độ con trỏ; tự động chuyển về chế độ cảm ứng an toàn trên Mobile.
 */
export const MagneticButton = forwardRef<HTMLButtonElement, MagneticButtonProps>(
  (
    {
      size = 'md',
      variant = 'obsidian',
      strength = 0.3,
      leftIcon,
      rightIcon,
      isLoading = false,
      fullWidth = false,
      disabled,
      onMouseMove,
      onMouseLeave,
      className,
      children,
      style,
      type = 'button',
      ...rest
    },
    ref,
  ) => {
    const reducedMotion = useReducedMotion();
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

    const isDisabled = disabled || isLoading;

    const handlePointerMove = (event: MouseEvent<HTMLButtonElement>) => {
      onMouseMove?.(event);
      if (isDisabled || reducedMotion) return;
      if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) {
        return;
      }

      const rect = event.currentTarget.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = (event.clientX - centerX) * strength;
      const dy = (event.clientY - centerY) * strength;

      const pctX = ((event.clientX - rect.left) / rect.width) * 100;
      const pctY = ((event.clientY - rect.top) / rect.height) * 100;

      setOffset({ x: dx, y: dy });
      setSpot({ x: pctX, y: pctY, active: true });
    };

    const handlePointerLeave = (event: MouseEvent<HTMLButtonElement>) => {
      onMouseLeave?.(event);
      setOffset({ x: 0, y: 0 });
      setSpot((prev) => ({ ...prev, active: false }));
    };

    const variantClasses: Record<MagneticSurfaceVariant, string> = {
      obsidian:
        'bg-slate-950 text-white border border-white/15 shadow-[0_10px_28px_-8px_rgba(15,23,42,0.6)]',
      glass:
        'prism-glass text-fg-primary shadow-raised hover:border-brand/50',
      brand:
        'bg-brand text-on-brand border border-white/25 shadow-glow',
    };

    const isPulling = offset.x !== 0 || offset.y !== 0;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={isLoading || undefined}
        onMouseMove={handlePointerMove}
        onMouseLeave={handlePointerLeave}
        style={{
          transform: `translate3d(${offset.x.toFixed(2)}px, ${offset.y.toFixed(2)}px, 0)`,
          transition: isPulling
            ? 'transform 80ms linear, box-shadow 200ms ease'
            : 'transform 420ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 200ms ease',
          ...style,
        }}
        className={cn(
          BUTTON_COMMON_CLASSES,
          BUTTON_SIZE_CLASSES[size],
          'overflow-hidden rounded-full px-5 active:scale-96',
          variantClasses[variant],
          fullWidth && 'w-full',
          className,
        )}
        {...rest}
      >
        {/* Dynamic Cursor Spotlight Aura */}
        <span
          aria-hidden="true"
          style={{
            background: `radial-gradient(110px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.26), transparent 70%)`,
          }}
          className={cn(
            'pointer-events-none absolute inset-0 transition-opacity duration-200',
            spot.active ? 'opacity-100' : 'opacity-0',
          )}
        />

        {/* Inner Layer Parallax (1.35x offset depth) */}
        <span
          style={{
            transform: `translate3d(${(offset.x * 0.35).toFixed(2)}px, ${(offset.y * 0.35).toFixed(2)}px, 0)`,
            transition: isPulling
              ? 'transform 80ms linear'
              : 'transform 420ms cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
          className="relative z-10 inline-flex items-center justify-center gap-[inherit]"
        >
          {isLoading ? <ButtonSpinner size={size} /> : leftIcon}
          <span>{children}</span>
          {!isLoading && rightIcon}
        </span>
      </button>
    );
  },
);

MagneticButton.displayName = 'MagneticButton';
