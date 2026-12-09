import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type ProgressIntent = 'brand' | 'success' | 'warning' | 'danger' | 'info';

export interface ProgressSegment {
  id: string;
  label: string;
  value: number;
  intent?: ProgressIntent;
}

export interface ProgressBarProps {
  value?: number;
  max?: number;
  label?: ReactNode;
  valueText?: ReactNode;
  showPercentage?: boolean;
  size?: 'sm' | 'md' | 'lg';
  intent?: ProgressIntent;
  useGradient?: boolean;
  indeterminate?: boolean;
  /** Hỗ trợ biểu diễn thanh tiến độ đa phân đoạn (vd: Phân bổ dung lượng lưu trữ) */
  segments?: ProgressSegment[];
  className?: string;
}

const FILL_COLORS: Record<ProgressIntent, string> = {
  brand: 'bg-brand',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-danger',
  info: 'bg-info',
};

const TRACK_HEIGHTS = {
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-4',
};

/**
 * E3. ProgressBar: Thanh tiến độ tuyến tính chuẩn ARIA (progressbar),
 * hỗ trợ đơn giá trị, chuyển sắc, trạng thái chạy vô định và thanh xếp chồng đa phân đoạn (Multi-segment).
 */
export function ProgressBar({
  value = 0,
  max = 100,
  label,
  valueText,
  showPercentage = true,
  size = 'md',
  intent = 'brand',
  useGradient = false,
  indeterminate = false,
  segments,
  className,
}: ProgressBarProps) {
  const safeMax = max > 0 ? max : 100;
  const clampedVal = Math.min(safeMax, Math.max(0, value));
  const percent = Math.round((clampedVal / safeMax) * 100);

  return (
    <div className={cn('w-full space-y-2', className)}>
      {(label || showPercentage || valueText) && (
        <div className="flex items-baseline justify-between gap-2 text-xs sm:text-sm">
          {label ? (
            <span className="font-medium text-fg-primary truncate">{label}</span>
          ) : (
            <span />
          )}
          <span className="prism-nums shrink-0 font-mono text-xs font-semibold text-fg-secondary">
            {valueText ?? (indeterminate ? 'Đang xử lý...' : `${percent}%`)}
          </span>
        </div>
      )}

      {/* Multi-segment or Single Track */}
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={indeterminate ? undefined : clampedVal}
        aria-label={typeof label === 'string' ? label : 'Tiến độ'}
        className={cn(
          'relative w-full overflow-hidden rounded-full bg-subtle border border-edge-subtle/60',
          TRACK_HEIGHTS[size],
        )}
      >
        {segments && segments.length > 0 ? (
          <div className="flex h-full w-full gap-0.5">
            {segments.map((seg) => {
              const segPct = Math.min(100, Math.max(0, (seg.value / safeMax) * 100));
              return (
                <div
                  key={seg.id}
                  title={`${seg.label}: ${Math.round(segPct)}%`}
                  style={{ width: `${segPct}%` }}
                  className={cn(
                    'h-full first:rounded-l-full last:rounded-r-full transition-all duration-300',
                    FILL_COLORS[seg.intent ?? 'brand'],
                  )}
                />
              );
            })}
          </div>
        ) : indeterminate ? (
          <div className="h-full w-2/5 animate-pulse rounded-full bg-brand mx-auto" />
        ) : (
          <div
            style={{
              width: `${percent}%`,
              backgroundImage: useGradient ? 'var(--ds-gradient-brand)' : undefined,
            }}
            className={cn(
              'prism-progress-live h-full rounded-full transition-all duration-400 ease-[var(--ds-ease-out-expo)]',
              !useGradient && FILL_COLORS[intent],
            )}
          />
        )}
      </div>

      {/* Multi-segment Legend */}
      {segments && segments.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-fg-secondary">
          {segments.map((seg) => (
            <span key={seg.id} className="inline-flex items-center gap-1.5">
              <span
                className={cn(
                  'h-2 w-2 rounded-full',
                  FILL_COLORS[seg.intent ?? 'brand'],
                )}
              />
              <span>{seg.label}</span>
              <strong className="prism-nums text-fg-primary">
                {Math.round((seg.value / safeMax) * 100)}%
              </strong>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
