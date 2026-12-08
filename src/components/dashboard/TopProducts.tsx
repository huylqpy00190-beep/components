import { useMemo, useState, type ReactNode } from 'react';
import { Package } from 'lucide-react';
import { cn } from '@/lib/cn';
import { ToggleButtonGroup } from '@/components/buttons';
import { DashboardCard } from '@/components/cards';
import { Badge, EmptyState, ProgressBar } from '@/components/data-display';
import { ErrorState } from '@/components/feedback';

export interface TopProductItem {
  id: string;
  name: string;
  category: string;
  unitsSold: number;
  revenue: number;
  inStock?: boolean;
  icon?: ReactNode;
}

export interface TopProductsProps {
  title?: string;
  subtitle?: string;
  products: TopProductItem[];
  formatRevenue?: (amount: number) => string;
  isLoading?: boolean;
  errorMessage?: string | null;
  onRetry?: () => void;
  className?: string;
}

const defaultFormatVnd = (val: number) =>
  val >= 1_000_000
    ? `${(val / 1_000_000).toFixed(0)} tr ₫`
    : `${new Intl.NumberFormat('vi-VN').format(val)} ₫`;

/**
 * 5. TopProducts: Bảng xếp hạng sản phẩm chủ lực hỗ trợ chuyển tiêu chí xếp hạng
 * trực tiếp giữa Doanh thu và Sản lượng bán kèm thanh tỷ trọng trực quan.
 */
export function TopProducts({
  title = 'Sản phẩm Bán chạy Nhất',
  subtitle = 'Xếp hạng hiệu quả đóng góp doanh thu & sản lượng',
  products,
  formatRevenue = defaultFormatVnd,
  isLoading = false,
  errorMessage = null,
  onRetry,
  className,
}: TopProductsProps) {
  const [sortBy, setSortBy] = useState<'revenue' | 'units'>('revenue');

  const ranked = useMemo(() => {
    return [...products].sort((a, b) =>
      sortBy === 'revenue' ? b.revenue - a.revenue : b.unitsSold - a.unitsSold,
    );
  }, [products, sortBy]);

  const topMetric = useMemo(() => {
    if (!ranked.length) return 1;
    return sortBy === 'revenue' ? ranked[0].revenue : ranked[0].unitsSold;
  }, [ranked, sortBy]);

  return (
    <DashboardCard
      title={title}
      subtitle={subtitle}
      isLoading={isLoading}
      loadingRows={4}
      headerAction={
        <ToggleButtonGroup
          size="sm"
          ariaLabel="Tiêu chí xếp hạng sản phẩm"
          value={sortBy}
          onChange={(v) => setSortBy(v as 'revenue' | 'units')}
          options={[
            { value: 'revenue', label: 'Doanh thu' },
            { value: 'units', label: 'Số lượng' },
          ]}
        />
      }
      className={className}
    >
      {errorMessage ? (
        <ErrorState
          compact
          title="Không thể tải danh sách sản phẩm"
          description={errorMessage}
          onRetry={onRetry}
        />
      ) : ranked.length === 0 ? (
        <EmptyState compact variant="minimal" title="Chưa có dữ liệu sản phẩm" />
      ) : (
        <ol className="space-y-3.5">
          {ranked.map((prod, idx) => {
            const metricVal = sortBy === 'revenue' ? prod.revenue : prod.unitsSold;
            const sharePct = Math.round((metricVal / Math.max(1, topMetric)) * 100);

            return (
              <li
                key={prod.id}
                className="flex items-center gap-3 rounded-[12px] border border-edge-subtle bg-subtle/40 p-3 transition-colors hover:bg-subtle/75"
              >
                {/* Rank Emblem */}
                <span
                  className={cn(
                    'prism-nums flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                    idx === 0
                      ? 'bg-brand text-on-brand'
                      : idx === 1
                        ? 'bg-brand-soft text-brand'
                        : 'bg-surface-1 text-fg-tertiary border border-edge-subtle',
                  )}
                >
                  #{idx + 1}
                </span>

                <span className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-[9px] border border-edge-subtle bg-surface-1 text-brand">
                  {prod.icon ?? <Package className="h-4 w-4" />}
                </span>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-fg-primary truncate">
                        {prod.name}
                      </p>
                      <span className="text-[11px] text-fg-tertiary">{prod.category}</span>
                    </div>

                    <div className="prism-nums shrink-0 text-right">
                      <span className="block text-xs sm:text-sm font-bold text-fg-primary">
                        {formatRevenue(prod.revenue)}
                      </span>
                      <span className="block text-[11px] text-fg-tertiary">
                        {prod.unitsSold} đã bán
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex-1">
                      <ProgressBar
                        size="sm"
                        value={sharePct}
                        showPercentage={false}
                        intent={idx === 0 ? 'brand' : 'info'}
                      />
                    </div>
                    {prod.inStock === false && (
                      <Badge size="sm" intent="warning">
                        Sắp hết
                      </Badge>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </DashboardCard>
  );
}
