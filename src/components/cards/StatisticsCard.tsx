import type { HTMLAttributes, ReactNode } from 'react';
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import { cn } from '@/lib/cn';
import { MiniSparkline } from './cardShared';

export type TrendDirection = 'up' | 'down' | 'neutral';
export type StatAccent = 'brand' | 'success' | 'warning' | 'danger' | 'cyan';

export interface StatisticsCardProps extends HTMLAttributes<HTMLElement> {
  title: string;
  value: string | number;
  /** Phần trăm tăng/giảm, ví dụ: '+14.8%' hoặc 14.8 */
  changePercent?: string | number;
  trend?: TrendDirection;
  /** Khi chiều giảm là tích cực (ví dụ: Tỷ lệ lỗi giảm -12% là Tốt) */
  invertTrendSentiment?: boolean;
  comparisonLabel?: string;
  icon?: ReactNode;
  /** Mảng dữ liệu số thực tế để vẽ biểu đồ xu hướng nhỏ (Sparkline) */
  sparklineData?: number[];
  accent?: StatAccent;
  isLoading?: boolean;
}

const ACCENT_ICON_STYLES: Record<StatAccent, { box: string; stroke: string }> = {
  brand: { box: 'bg-brand-soft text-brand border-brand-border', stroke: 'var(--ds-primary)' },
  success: { box: 'bg-success-soft text-success-fg border-success-border', stroke: 'var(--ds-success)' },
  warning: { box: 'bg-warning-soft text-warning-fg border-warning-border', stroke: 'var(--ds-warning)' },
  danger: { box: 'bg-danger-soft text-danger-fg border-danger-border', stroke: 'var(--ds-error)' },
  cyan: { box: 'bg-accent-soft text-info-fg border-info-border', stroke: 'var(--ds-accent)' },
};

/**
 * 3. StatisticsCard: Thẻ chỉ số phân tích chuẩn chữ số thẳng cột (prism-nums),
 * kết hợp huy hiệu % tăng giảm ngữ nghĩa và biểu đồ SVG Sparkline tương tác.
 */
export function StatisticsCard({
  title,
  value,
  changePercent,
  trend = 'neutral',
  invertTrendSentiment = false,
  comparisonLabel,
  icon,
  sparklineData,
  accent = 'brand',
  isLoading = false,
  onClick,
  className,
  ...rest
}: StatisticsCardProps) {
  const isPositive =
    trend === 'neutral'
      ? null
      : invertTrendSentiment
        ? trend === 'down'
        : trend === 'up';

  const trendBadgeClasses =
    isPositive === null
      ? 'bg-subtle text-fg-secondary border-edge-subtle'
      : isPositive
        ? 'bg-success-soft text-success-fg border-success-border'
        : 'bg-danger-soft text-danger-fg border-danger-border';

  const formattedChange =
    typeof changePercent === 'number'
      ? `${changePercent > 0 ? '+' : ''}${changePercent}%`
      : changePercent;

  const accentConfig = ACCENT_ICON_STYLES[accent];
  const sparkStroke =
    isPositive === false
      ? 'var(--ds-error)'
      : isPositive === true
        ? 'var(--ds-success)'
        : accentConfig.stroke;

  return (
    <article
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick(e as unknown as React.MouseEvent<HTMLElement>);
              }
            }
          : undefined
      }
      className={cn(
        'group/stat prism-focus-ring prism-card-vivid relative flex flex-col justify-between gap-4 overflow-hidden rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 shadow-raised',
        onClick && 'cursor-pointer',
        className,
      )}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand/8 blur-2xl transition-opacity duration-300 group-hover/stat:bg-brand/16"
      />
      {isLoading ? (
        <div className="space-y-3" role="status" aria-label="Đang tải chỉ số">
          <div className="flex items-center justify-between">
            <div className="h-4 w-28 rounded prism-shimmer" />
            <div className="h-9 w-9 rounded-[10px] prism-shimmer" />
          </div>
          <div className="h-8 w-36 rounded prism-shimmer" />
          <div className="h-4 w-32 rounded prism-shimmer" />
        </div>
      ) : (
        <>
          {/* Top Row: Title + Themed Icon */}
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm font-medium text-fg-secondary line-clamp-1">{title}</p>
            {icon && (
              <span
                className={cn(
                  'flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-[10px] border transition-transform duration-200 group-hover/stat:scale-105',
                  accentConfig.box,
                )}
              >
                {icon}
              </span>
            )}
          </div>

          {/* Middle Row: Full-width Big Metric Value */}
          <div className="min-w-0">
            <div className="prism-nums text-xl sm:text-2xl font-bold tracking-tight text-fg-primary break-words">
              {value}
            </div>
          </div>

          {/* Bottom Row: Change Percent + Comparison Context + Optional Sparkline */}
          {(formattedChange || comparisonLabel || (sparklineData && sparklineData.length > 1)) && (
            <div className="flex items-end justify-between gap-2.5">
              <div className="min-w-0 space-y-1 text-xs">
                {formattedChange && (
                  <span
                    className={cn(
                      'prism-nums inline-flex items-center gap-0.5 rounded-full border px-2 py-0.5 font-semibold',
                      trendBadgeClasses,
                    )}
                  >
                    {trend === 'up' && <ArrowUpRight className="h-3.5 w-3.5" />}
                    {trend === 'down' && <ArrowDownRight className="h-3.5 w-3.5" />}
                    {trend === 'neutral' && <Minus className="h-3 w-3" />}
                    {formattedChange}
                  </span>
                )}
                {comparisonLabel && (
                  <p className="text-fg-tertiary truncate">{comparisonLabel}</p>
                )}
              </div>

              {sparklineData && sparklineData.length > 1 && (
                <MiniSparkline
                  data={sparklineData}
                  strokeColor={sparkStroke}
                  height={36}
                  className="h-8.5 w-22 shrink-0"
                />
              )}
            </div>
          )}
        </>
      )}
    </article>
  );
}
