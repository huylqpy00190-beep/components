import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Badge, type BadgeIntent } from './Badge';

export interface StatisticEntry {
  id: string;
  label: string;
  /** Giá trị số thực để chạy hiệu ứng đếm tăng dần (Count-up) hoặc chuỗi định dạng sẵn */
  value: number | string;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  caption?: string;
  badgeText?: string;
  badgeIntent?: BadgeIntent;
  icon?: ReactNode;
}

export interface StatisticsGridProps {
  items: StatisticEntry[];
  variant?: 'divided-band' | 'bento-tiles';
  columns?: 2 | 3 | 4;
  animateCount?: boolean;
  className?: string;
}

function CountUpValue({
  target,
  decimals = 0,
  enabled,
}: {
  target: number;
  decimals?: number;
  enabled: boolean;
}) {
  const reducedMotion = useReducedMotion();
  const [displayNum, setDisplayNum] = useState<number>(
    enabled && !reducedMotion ? 0 : target,
  );
  const spanRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!enabled || reducedMotion) {
      setDisplayNum(target);
      return;
    }

    const runAnimation = () => {
      const duration = 750;
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayNum(target * eased);
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          setDisplayNum(target);
        }
      };
      requestAnimationFrame(tick);
    };

    const el = spanRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      runAnimation();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, enabled, reducedMotion]);

  const formatted = new Intl.NumberFormat('vi-VN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(displayNum);

  return <span ref={spanRef}>{formatted}</span>;
}

/**
 * E5. StatisticsGrid: Khối tổng hợp nhiều chỉ số quy mô lớn theo 2 phong cách:
 * - 'divided-band': Dải ngang tối giản kiểu Editorial có đường kẻ mảnh ngăn cách
 * - 'bento-tiles': Lưới ô Bento sắc nét kèm nhãn trạng thái và hiệu ứng Count-Up tôn trọng Reduced Motion.
 */
export function StatisticsGrid({
  items,
  variant = 'divided-band',
  columns = 4,
  animateCount = true,
  className,
}: StatisticsGridProps) {
  const colGridClasses =
    columns === 2
      ? 'sm:grid-cols-2'
      : columns === 3
        ? 'sm:grid-cols-3'
        : 'sm:grid-cols-2 lg:grid-cols-4';

  if (variant === 'divided-band') {
    return (
      <section
        className={cn(
          'grid grid-cols-1 gap-px overflow-hidden rounded-[var(--ds-radius-2xl)] border border-edge-subtle bg-edge-subtle shadow-tactile',
          colGridClasses,
          className,
        )}
      >
        {items.map((item) => (
          <div key={item.id} className="flex flex-col justify-between gap-2 bg-surface-1 p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-fg-tertiary leading-snug">
                {item.label}
              </span>
              {item.badgeText && (
                <Badge size="sm" intent={item.badgeIntent ?? 'brand'}>
                  {item.badgeText}
                </Badge>
              )}
            </div>

            <div className="prism-nums text-3xl sm:text-4xl font-bold tracking-tight text-fg-primary">
              {item.prefix}
              {typeof item.value === 'number' ? (
                <CountUpValue
                  target={item.value}
                  decimals={item.decimals}
                  enabled={animateCount}
                />
              ) : (
                item.value
              )}
              {item.suffix && (
                <span className="ml-0.5 text-xl sm:text-2xl font-semibold text-brand">
                  {item.suffix}
                </span>
              )}
            </div>

            {item.caption && (
              <p className="text-xs text-fg-secondary leading-relaxed">{item.caption}</p>
            )}
          </div>
        ))}
      </section>
    );
  }

  // 'bento-tiles'
  return (
    <section className={cn('grid grid-cols-1 gap-4', colGridClasses, className)}>
      {items.map((item) => (
        <article
          key={item.id}
          className="flex flex-col justify-between gap-3 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 shadow-tactile transition-all duration-150 hover:border-edge-strong hover:shadow-raised"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs sm:text-sm font-medium text-fg-secondary truncate">
              {item.label}
            </span>
            {item.icon ? (
              <span className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-[9px] bg-brand-soft text-brand">
                {item.icon}
              </span>
            ) : (
              item.badgeText && (
                <Badge size="sm" intent={item.badgeIntent ?? 'brand'}>
                  {item.badgeText}
                </Badge>
              )
            )}
          </div>

          <div className="prism-nums text-2xl sm:text-3xl font-bold tracking-tight text-fg-primary">
            {item.prefix}
            {typeof item.value === 'number' ? (
              <CountUpValue
                target={item.value}
                decimals={item.decimals}
                enabled={animateCount}
              />
            ) : (
              item.value
            )}
            {item.suffix}
          </div>

          {(item.caption || (item.icon && item.badgeText)) && (
            <div className="flex items-center justify-between gap-2 text-xs text-fg-tertiary">
              {item.caption && <span className="truncate">{item.caption}</span>}
              {item.icon && item.badgeText && (
                <Badge size="sm" intent={item.badgeIntent ?? 'success'}>
                  {item.badgeText}
                </Badge>
              )}
            </div>
          )}
        </article>
      ))}
    </section>
  );
}
