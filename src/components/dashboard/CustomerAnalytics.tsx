import { useState } from 'react';
import { cn } from '@/lib/cn';
import { DashboardCard } from '@/components/cards';
import { Badge, EmptyState } from '@/components/data-display';
import { ErrorState } from '@/components/feedback';

export interface CustomerSegmentItem {
  id: string;
  label: string;
  count: number;
  color: string;
  trendText?: string;
}

export interface CustomerAnalyticsProps {
  title?: string;
  subtitle?: string;
  segments: CustomerSegmentItem[];
  retentionRate?: string;
  isLoading?: boolean;
  errorMessage?: string | null;
  onRetry?: () => void;
  className?: string;
}

/**
 * 3. CustomerAnalytics: Biểu đồ vòng Donut SVG đồng bộ hai chiều với danh sách phân khúc khách hàng,
 * hiển thị Tooltip số lượng & tỷ trọng tức thì khi di chuột vào cung biểu đồ hoặc dòng chú thích.
 */
export function CustomerAnalytics({
  title = 'Phân tích Cơ cấu Khách hàng',
  subtitle = 'Nguồn thu hút và tỷ trọng phân khúc người dùng',
  segments,
  retentionRate,
  isLoading = false,
  errorMessage = null,
  onRetry,
  className,
}: CustomerAnalyticsProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  const total = segments.reduce((sum, s) => sum + s.count, 0);
  const activeSeg = segments.find((s) => s.id === activeId) ?? null;

  const size = 164;
  const strokeW = 22;
  const radius = (size - strokeW) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativeOffset = 0;

  return (
    <DashboardCard
      title={title}
      subtitle={subtitle}
      badgeText={retentionRate ? `Giữ chân: ${retentionRate}` : undefined}
      badgeTone="success"
      isLoading={isLoading}
      loadingRows={4}
      className={className}
    >
      {errorMessage ? (
        <ErrorState
          compact
          title="Không thể tải phân tích khách hàng"
          description={errorMessage}
          onRetry={onRetry}
        />
      ) : segments.length === 0 || total === 0 ? (
        <EmptyState
          compact
          variant="minimal"
          title="Chưa có dữ liệu phân khúc khách hàng"
        />
      ) : (
        <div className="flex flex-col items-center gap-6 sm:flex-row">
          {/* Interactive SVG Donut Chart */}
          <div className="relative flex shrink-0 items-center justify-center">
            <svg
              width={size}
              height={size}
              viewBox={`0 0 ${size} ${size}`}
              className="-rotate-90 transform overflow-visible"
              role="img"
              aria-label={title}
            >
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke="var(--ds-border-subtle)"
                strokeWidth={strokeW}
              />

              {segments.map((seg) => {
                const ratio = seg.count / total;
                const arcLen = Math.max(0, ratio * circumference - 2.5);
                const dashArray = `${arcLen} ${circumference - arcLen}`;
                const dashOffset = -cumulativeOffset;
                cumulativeOffset += ratio * circumference;
                const isFocused = activeId === seg.id;

                return (
                  <circle
                    key={seg.id}
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={seg.color}
                    strokeWidth={isFocused ? strokeW + 4 : strokeW}
                    strokeDasharray={dashArray}
                    strokeDashoffset={dashOffset}
                    tabIndex={0}
                    aria-label={`${seg.label}: ${seg.count} (${Math.round(ratio * 100)}%)`}
                    onMouseEnter={() => setActiveId(seg.id)}
                    onMouseLeave={() => setActiveId(null)}
                    onFocus={() => setActiveId(seg.id)}
                    onBlur={() => setActiveId(null)}
                    className="cursor-pointer transition-all duration-200 focus:outline-none"
                  />
                );
              })}
            </svg>

            {/* Center Readout Tooltip */}
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
              <span className="prism-nums text-xl font-bold text-fg-primary">
                {activeSeg
                  ? `${Math.round((activeSeg.count / total) * 100)}%`
                  : new Intl.NumberFormat('vi-VN').format(total)}
              </span>
              <span className="mt-0.5 max-w-[96px] truncate text-[11px] font-medium text-fg-tertiary">
                {activeSeg ? activeSeg.label : 'Tổng khách hàng'}
              </span>
            </div>
          </div>

          {/* Synchronized Legend & Breakdown List */}
          <ul className="w-full flex-1 space-y-2.5">
            {segments.map((seg) => {
              const pct = Math.round((seg.count / total) * 100);
              const isFocused = activeId === seg.id;

              return (
                <li
                  key={seg.id}
                  onMouseEnter={() => setActiveId(seg.id)}
                  onMouseLeave={() => setActiveId(null)}
                  className={cn(
                    'rounded-[10px] border p-2.5 transition-colors cursor-pointer',
                    isFocused
                      ? 'border-brand bg-brand-soft/45'
                      : 'border-edge-subtle bg-subtle/40 hover:bg-subtle',
                  )}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-2 font-semibold text-fg-primary truncate">
                      <span
                        style={{ backgroundColor: seg.color }}
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                      />
                      <span className="truncate">{seg.label}</span>
                    </span>

                    <span className="prism-nums flex shrink-0 items-center gap-2">
                      <strong className="text-fg-primary">
                        {new Intl.NumberFormat('vi-VN').format(seg.count)}
                      </strong>
                      <span className="font-mono text-fg-tertiary">({pct}%)</span>
                      {seg.trendText && (
                        <Badge size="sm" intent="success">
                          {seg.trendText}
                        </Badge>
                      )}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </DashboardCard>
  );
}
