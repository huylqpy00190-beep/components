import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type BorderBeamPreset = 'brand-cyan' | 'sunset-gold' | 'emerald-sky';

export interface AnimatedBorderProps extends HTMLAttributes<HTMLDivElement> {
  preset?: BorderBeamPreset;
  speed?: 'slow' | 'normal' | 'fast';
  borderWidth?: 1 | 1.5 | 2;
  /** Chỉ kích hoạt tia sáng chạy quanh viền khi người dùng di chuột hoặc focus vào trong */
  hoverOnly?: boolean;
  roundedClassName?: string;
  innerClassName?: string;
  children: ReactNode;
}

const CONIC_GRADIENTS: Record<BorderBeamPreset, string> = {
  'brand-cyan':
    'conic-gradient(from 90deg at 50% 50%, transparent 0%, #6366F1 42%, #06B6D4 56%, transparent 100%)',
  'sunset-gold':
    'conic-gradient(from 90deg at 50% 50%, transparent 0%, #F97316 40%, #EC4899 58%, transparent 100%)',
  'emerald-sky':
    'conic-gradient(from 90deg at 50% 50%, transparent 0%, #10B981 42%, #38BDF8 56%, transparent 100%)',
};

const SPEED_DURATIONS = {
  slow: '5.2s',
  normal: '3.2s',
  fast: '1.8s',
};

/**
 * 2. AnimatedBorder: Khung viền tia sáng xoay bằng GPU transform:rotate (0% layout reflow),
 * tự động dừng trong chế độ prefers-reduced-motion.
 */
export function AnimatedBorder({
  preset = 'brand-cyan',
  speed = 'normal',
  borderWidth = 1.5,
  hoverOnly = false,
  roundedClassName = 'rounded-[20px]',
  innerClassName,
  className,
  children,
  ...rest
}: AnimatedBorderProps) {
  return (
    <div
      style={{ padding: `${borderWidth}px` }}
      className={cn(
        'group/aborder relative overflow-hidden bg-edge-subtle',
        roundedClassName,
        className,
      )}
      {...rest}
    >
      <span
        aria-hidden="true"
        style={{
          backgroundImage: CONIC_GRADIENTS[preset],
          animationDuration: SPEED_DURATIONS[speed],
        }}
        className={cn(
          'prism-beam-spin pointer-events-none absolute inset-[-120%] transition-opacity duration-200',
          hoverOnly
            ? 'opacity-0 group-hover/aborder:opacity-100 group-focus-within/aborder:opacity-100'
            : 'opacity-100',
        )}
      />

      <div
        className={cn(
          'relative z-10 h-full w-full bg-surface-1 rounded-[calc(20px-1.5px)] p-5',
          innerClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
