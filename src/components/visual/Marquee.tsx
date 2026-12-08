import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export interface MarqueeProps {
  items: ReactNode[];
  direction?: 'left' | 'right';
  /** Thời gian hoàn thành 1 chu kỳ tính bằng giây (số càng lớn trôi càng êm) */
  speedSeconds?: number;
  pauseOnHover?: boolean;
  fadeEdges?: boolean;
  className?: string;
}

/**
 * 7. Marquee: Băng chuyền vô tận chạy bằng CSS translate3d thuần túy,
 * hai biên mờ dần tự nhiên, tạm dừng khi di chuột đọc và chuyển sang thanh vuốt ngang khi bật Reduced Motion.
 */
export function Marquee({
  items,
  direction = 'left',
  speedSeconds = 26,
  pauseOnHover = true,
  fadeEdges = true,
  className,
}: MarqueeProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <div
        className={cn(
          'flex w-full items-center gap-4 overflow-x-auto py-2',
          className,
        )}
      >
        {items.map((item, idx) => (
          <div key={idx} className="shrink-0">
            {item}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      style={
        fadeEdges
          ? {
              maskImage:
                'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
            }
          : undefined
      }
      className={cn('group/marquee relative w-full overflow-hidden py-2', className)}
    >
      <div
        style={{
          animationName:
            direction === 'right' ? 'prism-marquee-right' : 'prism-marquee-left',
          animationDuration: `${speedSeconds}s`,
          animationTimingFunction: 'linear',
          animationIterationCount: 'infinite',
        }}
        className={cn(
          'prism-marquee-track flex w-max items-center',
          pauseOnHover &&
            'group-hover/marquee:[animation-play-state:paused] group-focus-within/marquee:[animation-play-state:paused]',
        )}
      >
        {[0, 1].map((copyIndex) => (
          <div
            key={copyIndex}
            aria-hidden={copyIndex === 1 || undefined}
            className="flex shrink-0 items-center gap-4 pr-4"
          >
            {items.map((item, idx) => (
              <div key={`${copyIndex}-${idx}`} className="shrink-0">
                {item}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
