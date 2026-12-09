import { useId, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import type { ProgressIntent } from './ProgressBar';

export interface CircularProgressProps {
  value: number;
  max?: number;
  /** Đường kính vòng tròn tính bằng px (48 -> 160) */
  size?: number;
  strokeWidth?: number;
  intent?: ProgressIntent;
  /** Tự động chuyển màu Đỏ -> Vàng -> Xanh lá dựa theo tỷ lệ đạt được */
  autoColorByScore?: boolean;
  useGradient?: boolean;
  centerLabel?: ReactNode;
  subLabel?: ReactNode;
  ariaLabel?: string;
  className?: string;
}

const STROKE_VARS: Record<ProgressIntent, string> = {
  brand: 'var(--ds-primary)',
  success: 'var(--ds-success)',
  warning: 'var(--ds-warning)',
  danger: 'var(--ds-error)',
  info: 'var(--ds-info)',
};

/**
 * E4. CircularProgress: Đồng hồ vòng cung SVG kép sắc nét trên mọi mật độ màn hình,
 * hỗ trợ chuyển sắc gradient hoặc tự động đổi màu theo ngưỡng điểm sức khỏe hệ thống.
 */
export function CircularProgress({
  value,
  max = 100,
  size = 108,
  strokeWidth = 9,
  intent = 'brand',
  autoColorByScore = false,
  useGradient = false,
  centerLabel,
  subLabel,
  ariaLabel = 'Tiến độ vòng tròn',
  className,
}: CircularProgressProps) {
  const gradId = useId();
  const safeMax = max > 0 ? max : 100;
  const clamped = Math.min(safeMax, Math.max(0, value));
  const pct = Math.round((clamped / safeMax) * 100);

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (pct / 100) * circumference;

  const resolvedIntent: ProgressIntent = autoColorByScore
    ? pct >= 80
      ? 'success'
      : pct >= 50
        ? 'warning'
        : 'danger'
    : intent;

  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={clamped}
      className={cn('inline-flex flex-col items-center gap-1.5', className)}
    >
      <div style={{ width: size, height: size }} className="relative inline-flex items-center justify-center">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90 transform"
          aria-hidden="true"
        >
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--ds-primary)" />
                <stop offset="60%" stopColor="var(--ds-accent-violet)" />
                <stop offset="100%" stopColor="var(--ds-accent)" />
              </linearGradient>
            </defs>

          {/* Background Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--ds-border-subtle)"
            strokeWidth={strokeWidth}
          />

          {/* Progress Arc */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={useGradient ? `url(#${gradId})` : STROKE_VARS[resolvedIntent]}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
            style={{ filter: 'drop-shadow(0 2px 6px var(--ds-primary-glow))' }}
            className="transition-[stroke-dashoffset,stroke] duration-500 ease-[var(--ds-ease-out-expo)]"
          />
        </svg>

        {/* Center Readout */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-2 text-center">
          <span
            className={cn(
              'prism-nums font-bold text-fg-primary leading-none',
              size < 72 ? 'text-xs' : size < 110 ? 'text-lg' : 'text-2xl',
            )}
          >
            {centerLabel ?? `${pct}%`}
          </span>
          {subLabel && size >= 88 && (
            <span className="mt-1 text-[10px] font-medium text-fg-tertiary truncate max-w-full">
              {subLabel}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
