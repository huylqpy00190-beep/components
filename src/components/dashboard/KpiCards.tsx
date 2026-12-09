import type { ReactNode } from 'react';
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react';
import { cn } from '@/lib/cn';
import { MiniSparkline } from '@/components/cards';
import { Badge, EmptyState, ProgressBar } from '@/components/data-display';
import { ErrorState, Skeleton } from '@/components/feedback';

export type KpiCategory = 'revenue' | 'orders' | 'customers' | 'growth';

export interface KpiMetricItem {
  id: string;
  category?: KpiCategory;
  title: string;
  value: string | number;
  changePercent: string | number;
  trend: 'up' | 'down' | 'neutral';
  comparisonText?: string;
  /** Tiến độ hoàn thành mục tiêu kỳ này (0 - 100) */
  targetProgress?: number;
  targetLabel?: string;
  sparklineData?: number[];
  icon?: ReactNode;
}

export interface KpiCardsProps {
  /** Danh sách 4 chỉ số cốt lõi: Tổng doanh thu, Tổng đơn hàng, Khách hàng, Tỷ lệ tăng trưởng */
  items: KpiMetricItem[];
  isLoading?: boolean;
  errorMessage?: string | null;
  onRetry?: () => void;
  className?: string;
}

const CATEGORY_ACCENT: Record<
  KpiCategory,
  { iconBox: string; stroke: string; progressIntent: 'brand' | 'info' | 'success' | 'warning' }
> = {
  revenue: {
    iconBox: 'bg-brand-soft text-brand border-brand-border',
    stroke: 'var(--ds-primary)',
    progressIntent: 'brand',
  },
  orders: {
    iconBox: 'bg-info-soft text-info-fg border-info-border',
    stroke: 'var(--ds-info)',
    progressIntent: 'info',
  },
  customers: {
    iconBox: 'bg-success-soft text-success-fg border-success-border',
    stroke: 'var(--ds-success)',
    progressIntent: 'success',
  },
  growth: {
    iconBox: 'bg-accent-violet-soft text-accent-violet border-brand-border',
    stroke: 'var(--ds-accent-violet)',
    progressIntent: 'brand',
  },
};

/**
 * 9. KpiCards: Dải thẻ chỉ số điều hành cốt lõi (Tổng doanh thu, Tổng đơn hàng, Khách hàng, Tỷ lệ tăng trưởng),
 * tích hợp so sánh % tăng trưởng, Sparkline xu hướng và thanh hoàn thành mục tiêu.
 */
export function KpiCards({
  items,
  isLoading = false,
  errorMessage = null,
  onRetry,
  className,
}: KpiCardsProps) {
  if (errorMessage) {
    return (
      <ErrorState
        compact
        title="Không thể tải chỉ số KPI"
        description={errorMessage}
        onRetry={onRetry}
        className={className}
      />
    );
  }

  if (isLoading) {
    return (
      <div className={cn('grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4', className)}>
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="space-y-3 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5"
          >
            <Skeleton shape="text" width="55%" height={14} />
            <Skeleton shape="text" width="75%" height={28} />
            <Skeleton shape="rounded" height={8} />
          </div>
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState
        compact
        title="Chưa có dữ liệu KPI cho giai đoạn này"
        description="Hãy chọn khoảng thời gian khác trên thanh Bộ lọc."
        className={className}
      />
    );
  }

  return (
    <section
      aria-label="Chỉ số hiệu suất KPI"
      className={cn('grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4', className)}
    >
      {items.map((kpi) => {
        const cat = kpi.category ?? 'revenue';
        const cfg = CATEGORY_ACCENT[cat];
        const formattedDelta =
          typeof kpi.changePercent === 'number'
            ? `${kpi.changePercent > 0 ? '+' : ''}${kpi.changePercent}%`
            : kpi.changePercent;

        const trendIntent =
          kpi.trend === 'up' ? 'success' : kpi.trend === 'down' ? 'error' : 'neutral';

        return (
          <article
            key={kpi.id}
            className="group/stat prism-card-vivid relative flex flex-col justify-between gap-3.5 overflow-hidden rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 shadow-raised"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand/8 blur-2xl transition-opacity duration-300 group-hover/stat:bg-brand/16"
            />
            {/* Header */}
            <div className="flex items-start justify-between gap-2.5">
              <span className="text-xs sm:text-sm font-semibold text-fg-secondary truncate">
                {kpi.title}
              </span>
              {kpi.icon && (
                <span
                  className={cn(
                    'flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border',
                    cfg.iconBox,
                  )}
                >
                  {kpi.icon}
                </span>
              )}
            </div>

            {/* Primary Full-Width KPI Value */}
            <div className="min-w-0">
              <div className="prism-nums text-xl sm:text-2xl font-bold tracking-tight text-fg-primary break-words">
                {kpi.value}
              </div>
            </div>

            {/* Trend, Sparkline & Target Progress */}
            <div className="space-y-2.5">
              <div className="flex items-end justify-between gap-2">
                <div className="min-w-0 space-y-1 text-xs">
                  <Badge
                    size="sm"
                    intent={trendIntent}
                    icon={
                      kpi.trend === 'up' ? (
                        <ArrowUpRight className="h-3 w-3" />
                      ) : kpi.trend === 'down' ? (
                        <ArrowDownRight className="h-3 w-3" />
                      ) : (
                        <Minus className="h-3 w-3" />
                      )
                    }
                  >
                    {formattedDelta}
                  </Badge>
                  {kpi.comparisonText && (
                    <p className="text-fg-tertiary truncate">{kpi.comparisonText}</p>
                  )}
                </div>

                {kpi.sparklineData && kpi.sparklineData.length > 1 && (
                  <MiniSparkline
                    data={kpi.sparklineData}
                    strokeColor={cfg.stroke}
                    height={34}
                    className="h-8 w-20 shrink-0"
                  />
                )}
              </div>

              {typeof kpi.targetProgress === 'number' && (
                <ProgressBar
                  size="sm"
                  value={kpi.targetProgress}
                  intent={cfg.progressIntent}
                  label={
                    <span className="text-[11px] text-fg-tertiary">
                      {kpi.targetLabel ?? 'Mục tiêu kỳ'}
                    </span>
                  }
                />
              )}
            </div>
          </article>
        );
      })}
    </section>
  );
}
