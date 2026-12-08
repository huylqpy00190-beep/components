import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type HoverAnimationPreset =
  | 'lift'
  | 'scale'
  | 'shine'
  | 'glow-border'
  | 'nudge-right';

export interface HoverAnimationProps extends HTMLAttributes<HTMLDivElement> {
  preset?: HoverAnimationPreset;
  disabled?: boolean;
  children: ReactNode;
}

const PRESET_CLASSES: Record<HoverAnimationPreset, string> = {
  lift: 'hover:-translate-y-1.5 hover:shadow-floating active:translate-y-0',
  scale: 'hover:scale-[1.025] active:scale-[0.99]',
  shine: 'group/hshine overflow-hidden',
  'glow-border': 'hover:ring-2 hover:ring-brand/55 hover:shadow-glow',
  'nudge-right': 'hover:translate-x-1.5',
};

/**
 * 11. HoverAnimation: Bộ Wrapper vi tương tác di chuột chạy hoàn toàn bằng CSS GPU (transform / opacity),
 * có thể bọc lên bất kỳ thẻ, hình ảnh hoặc ô chức năng nào và an toàn trên cảm ứng Mobile.
 */
export function HoverAnimation({
  preset = 'lift',
  disabled = false,
  className,
  children,
  ...rest
}: HoverAnimationProps) {
  return (
    <div
      className={cn(
        'relative rounded-[var(--ds-radius-xl)] transition-all duration-200 ease-[var(--ds-ease-out-expo)]',
        !disabled && PRESET_CLASSES[preset],
        className,
      )}
      {...rest}
    >
      {preset === 'shine' && !disabled && (
        <span
          aria-hidden="true"
          className="prism-shine-sweep pointer-events-none absolute inset-0 z-20 -translate-x-[130%] skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover/hshine:translate-x-[130%]"
        />
      )}
      {children}
    </div>
  );
}
