import { useId, useState } from 'react';
import { ToggleButtonGroup } from '@/components/buttons';
import { DashboardCard } from '@/components/cards';
import { Badge, EmptyState } from '@/components/data-display';
import { ErrorState } from '@/components/feedback';

export interface RevenueDataPoint {
  label: string;
  actual: number;
  target?: number;
}

export interface RevenueSubMetric {
  label: string;
  value: string;
}

export interface RevenueOverviewProps {
  title?: string;
  subtitle?: string;
  totalRevenueLabel?: string;
  growthBadge?: string;
  data: RevenueDataPoint[];
  periods?: Array<{ value: string; label: string }>;
  activePeriod?: string;
  onPeriodChange?: (period: string) => void;
  subMetrics?: RevenueSubMetric[];
  formatValue?: (val: number) => string;
  isLoading?: boolean;
  errorMessage?: string | null;
  onRetry?: () => void;
  className?: string;
}

const defaultFormatCompactVnd = (val: number) => {
  if (val >= 1_000_000_000) return `${(val / 1_000_000_000).toFixed(2)} tỷ ₫`;
  if (val >= 1_000_000) return `${Math.round(val / 1_000_000)} tr ₫`;
  return `${new Intl.NumberFormat('vi-VN').format(val)} ₫`;
};

/**
 * 1. RevenueOverview: Khối biểu đồ vùng tổng quan doanh thu so sánh Thực tế vs Mục tiêu,
 * đầy đủ Tiêu đề, Chú thích (Legend), Crosshair Tooltip tương tác và trạng thái Loading / Empty / Error.
 */
export function RevenueOverview({
  title = 'Tổng quan Doanh thu',
  subtitle = 'Đối chiếu doanh thu thực tế với kế hoạch mục tiêu theo kỳ',
  totalRevenueLabel,
  growthBadge,
  data,
  periods,
  activePeriod,
  onPeriodChange,
  subMetrics,
  formatValue = defaultFormatCompactVnd,
  isLoading = false,
  errorMessage = null,
  onRetry,
  className,
}: RevenueOverviewProps) {
  const areaGradId = useId();
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const hasTargets = data.some((d) => typeof d.target === 'number');
  const maxVal = Math.max(
    1,
    ...data.flatMap((d) => [d.actual, d.target ?? 0]),
  );

  const svgW = 640;
  const svgH = 220;
  const padL = 14;
  const padR = 14;
  const padT = 18;
  const padB = 30;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const getCoords = (idx: number, val: number) => {
    const x =
      data.length <= 1
        ? padL + plotW / 2
        : padL + (idx / (data.length - 1)) * plotW;
    const y = padT + plotH - (val / (maxVal * 1.1)) * plotH;
    return { x, y };
  };

  const actualCoords = data.map((pt, i) => getCoords(i, pt.actual));
  const targetCoords = data.map((pt, i) => getCoords(i, pt.target ?? 0));

  const actualLine = actualCoords
    .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');

  const actualArea =
    actualCoords.length > 1
      ? `${actualLine} L ${actualCoords[actualCoords.length - 1].x.toFixed(1)} ${
          padT + plotH
        } L ${actualCoords[0].x.toFixed(1)} ${padT + plotH} Z`
      : '';

  const targetLine = targetCoords
    .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');

  const hoveredPoint = hoverIdx !== null ? data[hoverIdx] : null;
  const hoveredCoord = hoverIdx !== null ? actualCoords[hoverIdx] : null;

  return (
    <DashboardCard
      title={title}
      subtitle={subtitle}
      isLoading={isLoading}
      loadingRows={5}
      headerAction={
        periods && periods.length > 0 ? (
          <ToggleButtonGroup
            size="sm"
            ariaLabel="Chọn chu kỳ doanh thu"
            value={activePeriod}
            onChange={(val) => onPeriodChange?.(val as string)}
            options={periods}
          />
        ) : undefined
      }
      className={className}
    >
      {errorMessage ? (
        <ErrorState
          compact
          title="Không thể tải biểu đồ doanh thu"
          description={errorMessage}
          onRetry={onRetry}
        />
      ) : data.length === 0 ? (
        <EmptyState
          compact
          variant="minimal"
          title="Chưa có dữ liệu doanh thu"
          description="Chưa ghi nhận phát sinh doanh thu trong chu kỳ đã chọn."
        />
      ) : (
        <div className="space-y-4">
          {/* Summary Headline + Chart Legend */}
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {totalRevenueLabel && (
                <span className="prism-nums text-2xl sm:text-3xl font-bold tracking-tight text-fg-primary">
                  {totalRevenueLabel}
                </span>
              )}
              {growthBadge && (
                <Badge size="sm" intent="success">
                  {growthBadge}
                </Badge>
              )}
            </div>

            {/* Chart Legend */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-fg-secondary">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-brand" />
                <span>Thực tế</span>
              </span>
              {hasTargets && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-0.5 w-4 border-t-2 border-dashed border-accent" />
                  <span>Mục tiêu kế hoạch</span>
                </span>
              )}
            </div>
          </div>

          {/* Interactive SVG Area Chart with Floating Tooltip */}
          <div className="relative w-full">
            {hoveredPoint && hoveredCoord && (
              <div
                role="tooltip"
                style={{
                  left: `${Math.min(82, Math.max(18, (hoveredCoord.x / svgW) * 100))}%`,
                }}
                className="pointer-events-none absolute top-1 z-20 -translate-x-1/2 rounded-[10px] border border-edge-default bg-surface-2 px-3 py-2 text-xs shadow-floating whitespace-nowrap"
              >
                <p className="font-bold text-fg-primary">{hoveredPoint.label}</p>
                <p className="prism-nums text-brand font-semibold">
                  Thực tế: {formatValue(hoveredPoint.actual)}
                </p>
                {typeof hoveredPoint.target === 'number' && (
                  <p className="prism-nums text-fg-secondary">
                    Mục tiêu: {formatValue(hoveredPoint.target)}
                  </p>
                )}
              </div>
            )}

            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="w-full h-52 sm:h-60 overflow-visible select-none"
              role="img"
              aria-label={title}
            >
              <defs>
                <linearGradient id={areaGradId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--ds-primary)" stopOpacity="0.36" />
                  <stop offset="65%" stopColor="var(--ds-primary)" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="var(--ds-primary)" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Horizontal Grid Lines */}
              {[0.25, 0.5, 0.75, 1].map((ratio) => {
                const gy = padT + plotH * ratio;
                return (
                  <line
                    key={ratio}
                    x1={padL}
                    x2={svgW - padR}
                    y1={gy}
                    y2={gy}
                    stroke="var(--ds-border-subtle)"
                    strokeDasharray="4 4"
                  />
                );
              })}

              {/* Area & Lines */}
              {actualArea && <path d={actualArea} fill={`url(#${areaGradId})`} />}

              {hasTargets && (
                <path
                  d={targetLine}
                  fill="none"
                  stroke="var(--ds-accent)"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
              )}

              <path
                d={actualLine}
                fill="none"
                stroke="var(--ds-primary)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ filter: 'drop-shadow(0 4px 10px var(--ds-primary-glow))' }}
              />

              {/* Hover Crosshair */}
              {hoveredCoord && (
                <line
                  x1={hoveredCoord.x}
                  x2={hoveredCoord.x}
                  y1={padT}
                  y2={padT + plotH}
                  stroke="var(--ds-primary)"
                  strokeOpacity="0.45"
                  strokeDasharray="3 3"
                />
              )}

              {/* Interactive Hit Columns & Data Nodes */}
              {actualCoords.map((coord, idx) => {
                const active = hoverIdx === idx;
                const sliceW = plotW / Math.max(1, data.length);
                return (
                  <g
                    key={data[idx].label}
                    tabIndex={0}
                    aria-label={`${data[idx].label}: ${formatValue(data[idx].actual)}`}
                    onMouseEnter={() => setHoverIdx(idx)}
                    onMouseLeave={() => setHoverIdx(null)}
                    onFocus={() => setHoverIdx(idx)}
                    onBlur={() => setHoverIdx(null)}
                    className="cursor-pointer focus:outline-none"
                  >
                    <rect
                      x={coord.x - sliceW / 2}
                      y={padT}
                      width={sliceW}
                      height={plotH + 22}
                      fill="transparent"
                    />
                    <circle
                      cx={coord.x}
                      cy={coord.y}
                      r={active ? 5.5 : 3.5}
                      fill="var(--ds-surface-1)"
                      stroke="var(--ds-primary)"
                      strokeWidth={active ? 3 : 2}
                    />
                    <text
                      x={coord.x}
                      y={svgH - 6}
                      textAnchor="middle"
                      fill={
                        active
                          ? 'var(--ds-primary)'
                          : 'var(--ds-text-tertiary)'
                      }
                      fontSize="11"
                      fontWeight={active ? '700' : '500'}
                    >
                      {data[idx].label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Sub-metrics Footer Strip */}
          {subMetrics && subMetrics.length > 0 && (
            <div className="grid grid-cols-1 gap-3 border-t border-edge-subtle pt-4 sm:grid-cols-3">
              {subMetrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-[12px] border border-edge-subtle bg-subtle/50 px-3.5 py-2.5"
                >
                  <span className="block text-[11px] text-fg-tertiary">{m.label}</span>
                  <span className="prism-nums mt-0.5 block text-sm sm:text-base font-bold text-fg-primary">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </DashboardCard>
  );
}
