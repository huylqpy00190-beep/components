import { DashboardCard } from '@/components/cards';
import {
  Avatar,
  Badge,
  EmptyState,
  type BadgeIntent,
} from '@/components/data-display';
import { ErrorState } from '@/components/feedback';

export type OrderStatusType = 'paid' | 'pending' | 'shipping' | 'cancelled';

export interface RecentOrderRecord {
  id: string;
  /** 1. Mã đơn */
  orderCode: string;
  /** 2. Khách hàng */
  customerName: string;
  customerEmail?: string;
  customerAvatarUrl?: string;
  /** 3. Thời gian */
  timestamp: string;
  /** 4. Tổng tiền */
  totalAmount: string | number;
  /** 5. Trạng thái */
  status: OrderStatusType;
  statusLabel?: string;
}

export interface RecentOrdersProps {
  title?: string;
  subtitle?: string;
  orders: RecentOrderRecord[];
  formatAmount?: (amount: string | number) => string;
  onSelectOrder?: (order: RecentOrderRecord) => void;
  isLoading?: boolean;
  errorMessage?: string | null;
  onRetry?: () => void;
  className?: string;
}

const ORDER_STATUS_CONFIG: Record<
  OrderStatusType,
  { defaultLabel: string; intent: BadgeIntent }
> = {
  paid: { defaultLabel: 'Đã thanh toán', intent: 'success' },
  shipping: { defaultLabel: 'Đang giao', intent: 'active' },
  pending: { defaultLabel: 'Chờ xử lý', intent: 'pending' },
  cancelled: { defaultLabel: 'Đã hủy', intent: 'error' },
};

const defaultFormatAmount = (amt: string | number) =>
  typeof amt === 'number'
    ? `${new Intl.NumberFormat('vi-VN').format(amt)} ₫`
    : amt;

/**
 * 4. RecentOrders: Bảng theo dõi đơn hàng mới nhất hiển thị đầy đủ 5 trường chuẩn:
 * Mã đơn, Khách hàng, Thời gian, Tổng tiền, Trạng thái; tự chuyển sang Thẻ 2 tầng trên Mobile.
 */
export function RecentOrders({
  title = 'Đơn hàng Gần đây',
  subtitle = 'Cập nhật theo bộ lọc thời gian và trạng thái hiện tại',
  orders,
  formatAmount = defaultFormatAmount,
  onSelectOrder,
  isLoading = false,
  errorMessage = null,
  onRetry,
  className,
}: RecentOrdersProps) {
  return (
    <DashboardCard
      title={title}
      subtitle={subtitle}
      badgeText={`${orders.length} đơn`}
      badgeTone="neutral"
      noPadding
      isLoading={isLoading}
      loadingRows={4}
      className={className}
    >
      {errorMessage ? (
        <div className="p-5">
          <ErrorState
            compact
            title="Không thể tải danh sách đơn hàng"
            description={errorMessage}
            onRetry={onRetry}
          />
        </div>
      ) : orders.length === 0 ? (
        <div className="p-5">
          <EmptyState
            compact
            variant="minimal"
            title="Không có đơn hàng nào khớp điều kiện"
            description="Hãy thử đặt lại bộ lọc trạng thái hoặc từ khóa tìm kiếm."
          />
        </div>
      ) : (
        <>
          {/* Mobile 2-Row Summary Cards (< md) */}
          <div className="divide-y divide-edge-subtle md:hidden">
            {orders.map((ord) => {
              const st = ORDER_STATUS_CONFIG[ord.status];
              return (
                <div
                  key={ord.id}
                  onClick={() => onSelectOrder?.(ord)}
                  className="space-y-2 p-4 transition-colors hover:bg-surface-3 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <code className="font-mono text-xs font-bold text-brand">
                      {ord.orderCode}
                    </code>
                    <Badge size="sm" intent={st.intent}>
                      {ord.statusLabel ?? st.defaultLabel}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex min-w-0 items-center gap-2 font-semibold text-fg-primary">
                      <Avatar name={ord.customerName} src={ord.customerAvatarUrl} size="xs" />
                      <span className="truncate">{ord.customerName}</span>
                    </span>
                    <strong className="prism-nums shrink-0 text-sm text-fg-primary">
                      {formatAmount(ord.totalAmount)}
                    </strong>
                  </div>
                  <p className="text-[11px] text-fg-tertiary">{ord.timestamp}</p>
                </div>
              );
            })}
          </div>

          {/* Tablet & Desktop Table (>= md) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-edge-subtle bg-subtle/70 text-[11px] font-bold uppercase tracking-wider text-fg-tertiary">
                  <th className="px-5 py-3">Mã đơn</th>
                  <th className="px-4 py-3">Khách hàng</th>
                  <th className="px-4 py-3">Thời gian</th>
                  <th className="px-4 py-3 text-right">Tổng tiền</th>
                  <th className="px-5 py-3 text-right">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-edge-subtle">
                {orders.map((ord) => {
                  const st = ORDER_STATUS_CONFIG[ord.status];
                  return (
                    <tr
                      key={ord.id}
                      onClick={() => onSelectOrder?.(ord)}
                      className="transition-colors hover:bg-surface-3 cursor-pointer"
                    >
                      <td className="px-5 py-3.5 whitespace-nowrap">
                        <code className="font-mono text-xs font-bold text-brand">
                          {ord.orderCode}
                        </code>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <Avatar
                            name={ord.customerName}
                            src={ord.customerAvatarUrl}
                            size="xs"
                          />
                          <div className="min-w-0">
                            <span className="block font-semibold text-fg-primary truncate">
                              {ord.customerName}
                            </span>
                            {ord.customerEmail && (
                              <span className="block text-[11px] text-fg-tertiary truncate">
                                {ord.customerEmail}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap text-xs text-fg-secondary">
                        {ord.timestamp}
                      </td>
                      <td className="prism-nums px-4 py-3.5 text-right font-bold text-fg-primary whitespace-nowrap">
                        {formatAmount(ord.totalAmount)}
                      </td>
                      <td className="px-5 py-3.5 text-right whitespace-nowrap">
                        <Badge size="sm" intent={st.intent}>
                          {ord.statusLabel ?? st.defaultLabel}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </DashboardCard>
  );
}
