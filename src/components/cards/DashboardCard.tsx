import type { HTMLAttributes, ReactNode } from 'react';
import { Inbox, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/cn';
import { IconButton } from '@/components/buttons';
import { CardPill, type CardTone } from './cardShared';

export type DashboardCardVariant = 'default' | 'elevated' | 'subtle';

export interface DashboardCardProps extends HTMLAttributes<HTMLElement> {
  title: string;
  subtitle?: string;
  badgeText?: string;
  badgeTone?: CardTone;
  icon?: ReactNode;
  /** Khu vực gắn nút hành động, bộ lọc chu kỳ hoặc menu ở góc phải Header */
  headerAction?: ReactNode;
  /** Tùy chọn nút làm mới dữ liệu API thực tế */
  onRefresh?: () => void;
  isRefreshing?: boolean;
  /** Trạng thái đang tải dữ liệu từ API */
  isLoading?: boolean;
  loadingRows?: number;
  /** Trạng thái dữ liệu rỗng từ API */
  isEmpty?: boolean;
  emptyIcon?: ReactNode;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;
  /** Chân thẻ chứa liên kết xem chi tiết hoặc thời điểm cập nhật */
  footer?: ReactNode;
  /** Bỏ đệm vùng nội dung khi nhúng bảng dữ liệu hoặc biểu đồ tràn cạnh */
  noPadding?: boolean;
  variant?: DashboardCardVariant;
}

/**
 * 4. DashboardCard: Khung chứa Bento mô-đun chuẩn hóa cho mọi dữ liệu thực tế,
 * tích hợp sẵn Header Action, Loading Skeleton chống giật bố cục và Empty State hướng dẫn.
 */
export function DashboardCard({
  title,
  subtitle,
  badgeText,
  badgeTone = 'brand',
  icon,
  headerAction,
  onRefresh,
  isRefreshing = false,
  isLoading = false,
  loadingRows = 3,
  isEmpty = false,
  emptyIcon,
  emptyTitle = 'Chưa có dữ liệu hiển thị',
  emptyDescription = 'Dữ liệu sẽ xuất hiện tại đây ngay khi có bản ghi đầu tiên.',
  emptyAction,
  footer,
  noPadding = false,
  variant = 'default',
  className,
  children,
  ...rest
}: DashboardCardProps) {
  const variantClasses: Record<DashboardCardVariant, string> = {
    default: 'border border-edge-subtle bg-surface-1 shadow-raised',
    elevated: 'border border-edge-subtle bg-surface-1 shadow-floating',
    subtle: 'border border-edge-subtle bg-subtle/65',
  };

  return (
    <section
      aria-busy={isLoading || isRefreshing || undefined}
      className={cn(
        'flex flex-col overflow-hidden rounded-[var(--ds-radius-xl)] transition-all duration-200 hover:border-edge-default',
        variantClasses[variant],
        className,
      )}
      {...rest}
    >
      {/* Header */}
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-edge-subtle bg-subtle/35 px-5 py-4">
        <div className="flex min-w-0 items-start gap-3">
          {icon && (
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-brand-border/70 bg-brand-soft text-brand shadow-2xs">
              {icon}
            </span>
          )}
          <div className="min-w-0 space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-semibold text-fg-primary truncate">{title}</h3>
              {badgeText && <CardPill tone={badgeTone}>{badgeText}</CardPill>}
            </div>
            {subtitle && (
              <p className="text-xs text-fg-secondary line-clamp-2">{subtitle}</p>
            )}
          </div>
        </div>

        {(headerAction || onRefresh) && (
          <div className="flex shrink-0 items-center gap-2">
            {headerAction}
            {onRefresh && (
              <IconButton
                size="sm"
                variant="ghost"
                shape="squircle"
                aria-label="Làm mới dữ liệu"
                tooltipLabel="Làm mới"
                onClick={onRefresh}
                disabled={isLoading || isRefreshing}
                icon={
                  <RefreshCw
                    className={cn('h-3.5 w-3.5', isRefreshing && 'animate-spin text-brand')}
                  />
                }
              />
            )}
          </div>
        )}
      </header>

      {/* Body: Loading -> Empty -> Real Content */}
      <div className={cn('flex-1 min-w-0', !noPadding && 'p-5')}>
        {isLoading ? (
          <div
            role="status"
            aria-label="Đang tải nội dung"
            className={cn('space-y-3', noPadding && 'p-5')}
          >
            <div className="h-6 w-2/5 rounded-[6px] prism-shimmer" />
            {Array.from({ length: loadingRows }).map((_, idx) => (
              <div
                key={idx}
                style={{ width: `${94 - (idx % 3) * 14}%` }}
                className="h-4 rounded-[6px] prism-shimmer"
              />
            ))}
          </div>
        ) : isEmpty ? (
          <div
            className={cn(
              'flex flex-col items-center justify-center text-center py-7 px-4',
              noPadding && 'm-4',
            )}
          >
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-edge-subtle bg-subtle text-fg-tertiary">
              {emptyIcon ?? <Inbox className="h-5 w-5" />}
            </div>
            <p className="text-sm font-semibold text-fg-primary">{emptyTitle}</p>
            {emptyDescription && (
              <p className="mt-1 max-w-xs text-xs text-fg-secondary leading-relaxed">
                {emptyDescription}
              </p>
            )}
            {emptyAction && <div className="mt-4">{emptyAction}</div>}
          </div>
        ) : (
          children
        )}
      </div>

      {/* Optional Footer */}
      {footer && (
        <footer className="border-t border-edge-subtle bg-subtle/45 px-5 py-3 text-xs text-fg-secondary">
          {footer}
        </footer>
      )}
    </section>
  );
}
