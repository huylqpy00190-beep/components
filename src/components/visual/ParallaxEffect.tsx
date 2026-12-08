import {
  useEffect,
  useRef,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { cn } from '@/lib/cn';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export interface ParallaxEffectProps extends HTMLAttributes<HTMLDivElement> {
  mode?: 'pointer' | 'scroll';
  /** Biên độ dịch chuyển tối đa tính bằng px (giới hạn vừa phải 12-26px để không gây chóng mặt) */
  maxOffset?: number;
  backgroundLayer?: ReactNode;
  foregroundLayer?: ReactNode;
  children?: ReactNode;
}

/**
 * 6. ParallaxEffect: Chiều sâu không gian đa lớp dùng biến CSS + requestAnimationFrame (0 React re-render),
 * tự động khóa tĩnh khi hệ điều hành bật prefers-reduced-motion.
 */
export function ParallaxEffect({
  mode = 'pointer',
  maxOffset = 18,
  backgroundLayer,
  foregroundLayer,
  className,
  children,
  ...rest
}: ParallaxEffectProps) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  // Scroll parallax gated by viewport visibility
  useEffect(() => {
    if (mode !== 'scroll' || reducedMotion || typeof window === 'undefined') return;
    const el = containerRef.current;
    if (!el) return;

    let rafId: number | null = null;
    const updateScrollShift = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      if (rect.bottom < 0 || rect.top > vh) return;
      const centerRatio = (rect.top + rect.height / 2 - vh / 2) / (vh / 2);
      const clamped = Math.max(-1, Math.min(1, centerRatio));
      el.style.setProperty('--py', `${(clamped * maxOffset).toFixed(1)}px`);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScrollShift);
    };

    updateScrollShift();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [mode, maxOffset, reducedMotion]);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (mode !== 'pointer' || reducedMotion) return;
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty('--px', `${(nx * maxOffset).toFixed(1)}px`);
    el.style.setProperty('--py', `${(ny * maxOffset).toFixed(1)}px`);
  };

  const handleMouseLeave = () => {
    const el = containerRef.current;
    if (!el) return;
    el.style.setProperty('--px', '0px');
    el.style.setProperty('--py', '0px');
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'relative overflow-hidden rounded-[22px] border border-edge-subtle bg-surface-1 p-6 shadow-tactile',
        className,
      )}
      {...rest}
    >
      {backgroundLayer && (
        <div
          aria-hidden="true"
          style={{
            transform: 'translate3d(calc(var(--px, 0px) * -0.6), calc(var(--py, 0px) * -0.6), 0)',
          }}
          className="pointer-events-none absolute inset-0 transition-transform duration-200 ease-out"
        >
          {backgroundLayer}
        </div>
      )}

      <div
        style={{
          transform: 'translate3d(calc(var(--px, 0px) * 0.45), calc(var(--py, 0px) * 0.45), 0)',
        }}
        className="relative z-10 transition-transform duration-200 ease-out"
      >
        {children}
      </div>

      {foregroundLayer && (
        <div
          style={{
            transform: 'translate3d(var(--px, 0px), var(--py, 0px), 0)',
          }}
          className="relative z-20 mt-3 transition-transform duration-200 ease-out"
        >
          {foregroundLayer}
        </div>
      )}
    </div>
  );
}
