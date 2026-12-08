import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export type ScrollRevealVariant =
  | 'fade-up'
  | 'fade-down'
  | 'fade-left'
  | 'fade-right'
  | 'zoom-in';

export interface ScrollAnimationProps extends HTMLAttributes<HTMLDivElement> {
  variant?: ScrollRevealVariant;
  delayMs?: number;
  durationMs?: number;
  threshold?: number;
  once?: boolean;
  /** Đổi giá trị này để chạy lại hiệu ứng trong môi trường thử nghiệm Showcase */
  replayToken?: number;
  children: ReactNode;
}

const HIDDEN_TRANSFORM: Record<ScrollRevealVariant, string> = {
  'fade-up': 'translate-y-5 opacity-0',
  'fade-down': '-translate-y-5 opacity-0',
  'fade-left': 'translate-x-5 opacity-0',
  'fade-right': '-translate-x-5 opacity-0',
  'zoom-in': 'scale-95 opacity-0',
};

/**
 * 12. ScrollAnimation: Hoạt cảnh xuất hiện theo nhịp cuộn dùng IntersectionObserver nhẹ,
 * mặc định chỉ chạy 1 lần (once=true) để không gây rối khi cuộn ngược, và tự hiển thị ngay nếu thiếu Observer.
 */
export function ScrollAnimation({
  variant = 'fade-up',
  delayMs = 0,
  durationMs = 480,
  threshold = 0.15,
  once = true,
  replayToken = 0,
  className,
  style,
  children,
  ...rest
}: ScrollAnimationProps) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setInView(true);
      return;
    }

    setInView(false);
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, threshold, reducedMotion, replayToken]);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: reducedMotion ? '0ms' : `${delayMs}ms`,
        transitionDuration: reducedMotion ? '0ms' : `${durationMs}ms`,
        ...style,
      }}
      className={cn(
        'transition-all ease-[var(--ds-ease-out-expo)]',
        inView ? 'translate-x-0 translate-y-0 scale-100 opacity-100' : HIDDEN_TRANSFORM[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
