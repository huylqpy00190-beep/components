import { useRef, type HTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export interface SpotlightEffectProps extends HTMLAttributes<HTMLDivElement> {
  spotlightColor?: string;
  radiusPx?: number;
  children: ReactNode;
}

/**
 * 5. SpotlightEffect: Cập nhật tọa độ chùm sáng trực tiếp qua biến CSS (--spot-x, --spot-y)
 * bằng requestAnimationFrame — 0 lần React re-render khi di chuột, đạt hiệu năng 120fps tuyệt đối.
 */
export function SpotlightEffect({
  spotlightColor = 'rgba(99, 102, 241, 0.18)',
  radiusPx = 260,
  className,
  children,
  ...rest
}: SpotlightEffectProps) {
  const reducedMotion = useReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const el = boxRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--spot-x', `${x.toFixed(1)}px`);
      el.style.setProperty('--spot-y', `${y.toFixed(1)}px`);
    });
  };

  return (
    <div
      ref={boxRef}
      onMouseMove={handleMouseMove}
      className={cn(
        'group/spot relative overflow-hidden rounded-[20px] border border-edge-subtle bg-surface-1 p-6 shadow-tactile transition-colors hover:border-brand/45',
        className,
      )}
      {...rest}
    >
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(${radiusPx}px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${spotlightColor}, transparent 75%)`,
        }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-250 group-hover/spot:opacity-100"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
