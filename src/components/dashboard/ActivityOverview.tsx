import { useState } from 'react';
import { cn } from '@/lib/cn';
import { DashboardCard } from '@/components/cards';
import { Badge, EmptyState, type BadgeIntent } from '@/components/data-display';
import { ErrorState } from '@/components/feedback';

export interface HourlyActivityBucket {
  slotLabel: string;
  count: number;
}

export interface OperationalEventItem {
  id: string;
  title: string;
  time: string;
  statusText: string;
  statusIntent: BadgeIntent;
}

export interface ActivityOverviewProps {
  title?: string;
  subtitle?: string;
  liveSessions?: number;
  hourlyBuckets: HourlyActivityBucket[];
  recentEvents?: OperationalEventItem[];
  isLoading?: boolean;
  errorMessage?: string | null;
  onRetry?: () => void;
  className?: string;
}

/**
 * 6. ActivityOverview: Giám sát mật độ hoạt động theo khung giờ (kèm Chú thích & Tooltip từng cột)
 * kết hợp luồng sự kiện vận hành mới nhất.
 */
export function ActivityOverview({
  title = 'Tổng quan Nhịp độ Hoạt động',
  subtitle = 'Phân bố lưu lượng tác vụ theo khung giờ trong ngày',
  liveSessions,
  hourlyBuckets,
  recentEvents = [],
  isLoading = false,
  errorMessage = null,
  onRetry,
  className,
}: ActivityOverviewProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const maxCount = Math.max(1, ...hourlyBuckets.map((b) => b.count));

  return (
    <DashboardCard
      title={title}
      subtitle={subtitle}
      badgeText={
        typeof liveSessions === 'number' ? `${liveSessions} phiên Live` : undefined
      }
      badgeTone="success"
      isLoading={isLoading}
      loadingRows={4}
      className={className}
    >
      {errorMessage ? (
        <ErrorState
          compact
          title="Không thể tải nhịp độ hoạt động"
          description={errorMessage}
          onRetry={onRetry}
        />
      ) : hourlyBuckets.length === 0 ? (
        <EmptyState compact variant="minimal" title="Chưa có nhật ký lưu lượng" />
      ) : (
        <div className="space-y-4">
          {/* Legend + Hovered Slot Tooltip Readout */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-3 text-fg-secondary">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-brand" />
                <span>Giờ cao điểm (&ge;75%)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-brand/40" />
                <span>Bình thường</span>
              </span>
            </div>

            <span className="prism-nums font-mono font-semibold text-brand">
              {hoveredIdx !== null && hourlyBuckets[hoveredIdx]
                ? `${hourlyBuckets[hoveredIdx].slotLabel}: ${hourlyBuckets[hoveredIdx].count} tác vụ`
                : 'Di chuột cột giờ xem số lượng'}
            </span>
          </div>

          {/* Interactive Pulse Bar Strip */}
          <div
            role="img"
            aria-label={title}
            className="flex h-28 items-end gap-1.5 rounded-[12px] border border-edge-subtle bg-subtle/50 px-3 pt-4 pb-2"
          >
            {hourlyBuckets.map((bucket, idx) => {
              const ratio = bucket.count / maxCount;
              const isPeak = ratio >= 0.75;
              const isHovered = hoveredIdx === idx;

              return (
                <div
                  key={bucket.slotLabel}
                  tabIndex={0}
                  aria-label={`${bucket.slotLabel}: ${bucket.count} tác vụ`}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onFocus={() => setHoveredIdx(idx)}
                  onBlur={() => setHoveredIdx(null)}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-1 cursor-pointer focus:outline-none"
                >
                  <div
                    style={{ height: `${Math.max(12, Math.round(ratio * 100))}%` }}
                    className={cn(
                      'w-full rounded-t-[4px] transition-all duration-200',
                      isHovered
                        ? 'bg-accent scale-y-105'
                        : isPeak
                          ? 'bg-brand'
                          : 'bg-brand/40',
                    )}
                  />
                  <span className="prism-nums text-[9px] font-mono text-fg-tertiary">
                    {bucket.slotLabel}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Latest Operational Events */}
          {recentEvents.length > 0 && (
            <ul className="divide-y divide-edge-subtle border-t border-edge-subtle pt-2">
              {recentEvents.map((ev) => (
                <li
                  key={ev.id}
                  className="flex items-center justify-between gap-2 py-2 text-xs"
                >
                  <div className="min-w-0">
                    <span className="font-medium text-fg-primary truncate block">
                      {ev.title}
                    </span>
                    <span className="text-[11px] text-fg-tertiary">{ev.time}</span>
                  </div>
                  <Badge size="sm" intent={ev.statusIntent}>
                    {ev.statusText}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </DashboardCard>
  );
}
