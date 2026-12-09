import { useMemo, useState } from 'react';
import { cn } from '@/lib/cn';
import { ToggleButtonGroup } from '@/components/buttons';
import { DashboardCard } from '@/components/cards';
import { EmptyState } from '@/components/data-display';
import { ErrorState } from '@/components/feedback';

export type SalesChartMode = 'bar' | 'stacked' | 'line';

export interface SalesSeries {
  id: string;
  name: string;
  color: string;
  values: number[];
}

export interface SalesChartProps {
  title?: string;
  subtitle?: string;
  labels: string[];
  series: SalesSeries[];
  defaultMode?: SalesChartMode;
  allowModeSwitch?: boolean;
  formatValue?: (val: number) => string;
  isLoading?: boolean;
  errorMessage?: string | null;
  onRetry?: () => void;
  className?: string;
}

/**
 * 2. SalesChart: Biểu đồ doanh số đa chế độ (Cột ghép / Cột chồng / Đường xu hướng),
 * cho phép bấm vào Chú thích (Legend) để ẩn/hiện từng chuỗi dữ liệu và hiện Tooltip chi tiết khi hover.
 */
export function SalesChart({
  title = 'Biểu đồ Doanh số theo Kênh',
  subtitle = 'Bấm vào nhãn chú thích màu để ẩn/hiện chuỗi dữ liệu trực tiếp',
  labels,
  series,
  defaultMode = 'bar',
  allowModeSwitch = true,
  formatValue = (v) => `${v} triệu`,
  isLoading = false,
  errorMessage = null,
  onRetry,
  className,
}: SalesChartProps) {
  const [mode, setMode] = useState<SalesChartMode>(defaultMode);
  const [hiddenSeriesIds, setHiddenSeriesIds] = useState<string[]>([]);
  const [hoverBucket, setHoverBucket] = useState<number | null>(null);

  const visibleSeries = useMemo(
    () => series.filter((s) => !hiddenSeriesIds.includes(s.id)),
    [series, hiddenSeriesIds],
  );

  const toggleSeries = (id: string) => {
    setHiddenSeriesIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      // Giữ lại ít nhất 1 chuỗi hiển thị
      if (prev.length >= series.length - 1) return prev;
      return [...prev, id];
    });
  };

  const maxY = useMemo(() => {
    if (labels.length === 0 || visibleSeries.length === 0) return 100;
    if (mode === 'stacked') {
      return Math.max(
        1,
        ...labels.map((_, idx) =>
          visibleSeries.reduce((sum, s) => sum + (s.values[idx] ?? 0), 0),
        ),
      );
    }
    return Math.max(
      1,
      ...visibleSeries.flatMap((s) => s.values.map((v) => v ?? 0)),
    );
  }, [labels, visibleSeries, mode]);

  const svgW = 580;
  const svgH = 220;
  const padX = 18;
  const padT = 18;
  const padB = 30;
  const plotW = svgW - padX * 2;
  const plotH = svgH - padT - padB;
  const bucketW = plotW / Math.max(1, labels.length);

  return (
    <DashboardCard
      title={title}
      subtitle={subtitle}
      isLoading={isLoading}
      loadingRows={5}
      headerAction={
        allowModeSwitch ? (
          <ToggleButtonGroup
            size="sm"
            ariaLabel="Đổi kiểu biểu đồ doanh số"
            value={mode}
            onChange={(val) => setMode(val as SalesChartMode)}
            options={[
              { value: 'bar', label: 'Cột' },
              { value: 'stacked', label: 'Chồng' },
              { value: 'line', label: 'Đường' },
            ]}
          />
        ) : undefined
      }
      className={className}
    >
      {errorMessage ? (
        <ErrorState
          compact
          title="Lỗi tải biểu đồ doanh số"
          description={errorMessage}
          onRetry={onRetry}
        />
      ) : labels.length === 0 || series.length === 0 ? (
        <EmptyState
          compact
          variant="minimal"
          title="Chưa có số liệu bán hàng"
          description="Dữ liệu biểu đồ sẽ hiển thị khi có giao dịch được ghi nhận."
        />
      ) : (
        <div className="space-y-4">
          {/* Interactive Legend */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Chú thích chuỗi dữ liệu">
            {series.map((s) => {
              const hidden = hiddenSeriesIds.includes(s.id);
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={!hidden}
                  onClick={() => toggleSeries(s.id)}
                  className={cn(
                    'prism-focus-ring inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-opacity cursor-pointer',
                    hidden
                      ? 'border-edge-subtle bg-subtle text-fg-disabled opacity-55 line-through'
                      : 'border-edge-default bg-surface-1 text-fg-primary shadow-2xs',
                  )}
                >
                  <span
                    style={{ backgroundColor: s.color }}
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                  />
                  <span>{s.name}</span>
                </button>
              );
            })}
          </div>

          {/* Chart Canvas + Tooltip */}
          <div className="relative w-full">
            {hoverBucket !== null && labels[hoverBucket] && (
              <div
                role="tooltip"
                style={{
                  left: `${Math.min(82, Math.max(18, ((hoverBucket + 0.5) / labels.length) * 100))}%`,
                }}
                className="pointer-events-none absolute top-0 z-20 -translate-x-1/2 rounded-[10px] border border-edge-default bg-surface-2 px-3 py-2 text-xs shadow-floating whitespace-nowrap"
              >
                <p className="mb-1 font-bold text-fg-primary">{labels[hoverBucket]}</p>
                {visibleSeries.map((s) => (
                  <div key={s.id} className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-fg-secondary">
                      <span
                        style={{ backgroundColor: s.color }}
                        className="h-2 w-2 rounded-full"
                      />
                      {s.name}:
                    </span>
                    <strong className="prism-nums text-fg-primary">
                      {formatValue(s.values[hoverBucket] ?? 0)}
                    </strong>
                  </div>
                ))}
              </div>
            )}

            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="w-full h-52 sm:h-56 overflow-visible select-none"
              role="img"
              aria-label={title}
            >
              {[0.25, 0.5, 0.75, 1].map((r) => (
                <line
                  key={r}
                  x1={padX}
                  x2={svgW - padX}
                  y1={padT + plotH * r}
                  y2={padT + plotH * r}
                  stroke="var(--ds-border-subtle)"
                  strokeDasharray="4 4"
                />
              ))}

              {/* Line Mode */}
              {mode === 'line' &&
                visibleSeries.map((s) => {
                  const pts = labels.map((_, idx) => {
                    const x = padX + idx * bucketW + bucketW / 2;
                    const y = padT + plotH - ((s.values[idx] ?? 0) / (maxY * 1.1)) * plotH;
                    return { x, y };
                  });
                  const pathD = pts
                    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
                    .join(' ');
                  return (
                    <g key={s.id}>
                      <path
                        d={pathD}
                        fill="none"
                        stroke={s.color}
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        style={{ filter: 'drop-shadow(0 3px 6px rgba(15, 23, 42, 0.16))' }}
                      />
                      {pts.map((p, idx) => (
                        <circle
                          key={idx}
                          cx={p.x}
                          cy={p.y}
                          r={hoverBucket === idx ? 5 : 3.2}
                          fill="var(--ds-surface-1)"
                          stroke={s.color}
                          strokeWidth="2.2"
                        />
                      ))}
                    </g>
                  );
                })}

              {/* Grouped / Stacked Bars + Hover Zones */}
              {labels.map((lbl, idx) => {
                const xStart = padX + idx * bucketW;
                const centerX = xStart + bucketW / 2;
                const active = hoverBucket === idx;
                let cumulativeH = 0;

                return (
                  <g
                    key={lbl}
                    tabIndex={0}
                    onMouseEnter={() => setHoverBucket(idx)}
                    onMouseLeave={() => setHoverBucket(null)}
                    onFocus={() => setHoverBucket(idx)}
                    onBlur={() => setHoverBucket(null)}
                    className="cursor-pointer focus:outline-none"
                  >
                    <rect
                      x={xStart}
                      y={padT}
                      width={bucketW}
                      height={plotH + 22}
                      fill={active ? 'var(--ds-bg-subtle)' : 'transparent'}
                      opacity={active ? 0.55 : 0}
                      rx="6"
                    />

                    {mode === 'bar' &&
                      visibleSeries.map((s, sIdx) => {
                        const groupInnerW = Math.min(48, bucketW * 0.68);
                        const singleW = groupInnerW / Math.max(1, visibleSeries.length) - 2;
                        const val = s.values[idx] ?? 0;
                        const barH = (val / (maxY * 1.1)) * plotH;
                        const bx =
                          centerX -
                          groupInnerW / 2 +
                          sIdx * (singleW + 2);
                        const by = padT + plotH - barH;

                        return (
                          <rect
                            key={`${mode}-${s.id}`}
                            x={bx}
                            y={by}
                            width={Math.max(4, singleW)}
                            height={Math.max(2, barH)}
                            rx="4"
                            fill={s.color}
                            style={{ animationDelay: `${idx * 45}ms` }}
                            className="prism-bar-enter"
                          />
                        );
                      })}

                    {mode === 'stacked' &&
                      visibleSeries.map((s) => {
                        const barW = Math.min(34, bucketW * 0.52);
                        const val = s.values[idx] ?? 0;
                        const barH = (val / (maxY * 1.1)) * plotH;
                        const by = padT + plotH - cumulativeH - barH;
                        cumulativeH += barH;

                        return (
                          <rect
                            key={`${mode}-${s.id}`}
                            x={centerX - barW / 2}
                            y={by}
                            width={barW}
                            height={Math.max(0, barH)}
                            rx="3"
                            fill={s.color}
                            style={{ animationDelay: `${idx * 45}ms` }}
                            className="prism-bar-enter"
                          />
                        );
                      })}

                    <text
                      x={centerX}
                      y={svgH - 6}
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight={active ? '700' : '500'}
                      fill={active ? 'var(--ds-primary)' : 'var(--ds-text-tertiary)'}
                    >
                      {lbl}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}
    </DashboardCard>
  );
}
