import { useId, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type CardTone = 'brand' | 'success' | 'warning' | 'danger' | 'info' | 'neutral';

const TONE_BADGE_CLASSES: Record<CardTone, string> = {
  brand: 'bg-brand-soft text-brand border-brand-border',
  success: 'bg-success-soft text-success-fg border-success-border',
  warning: 'bg-warning-soft text-warning-fg border-warning-border',
  danger: 'bg-danger-soft text-danger-fg border-danger-border',
  info: 'bg-info-soft text-info-fg border-info-border',
  neutral: 'bg-subtle text-fg-secondary border-edge-subtle',
};

export function CardPill({
  tone = 'neutral',
  dot = false,
  className,
  children,
}: {
  tone?: CardTone;
  dot?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold leading-tight whitespace-nowrap shrink-0',
        TONE_BADGE_CLASSES[tone],
        className,
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function CardAvatar({
  src,
  name,
  size = 'md',
  status,
  className,
}: {
  src?: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
  status?: 'online' | 'busy' | 'offline';
  className?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  const dims =
    size === 'sm'
      ? 'h-9 w-9 text-xs'
      : size === 'lg'
        ? 'h-16 w-16 text-lg'
        : 'h-11 w-11 text-sm';

  const statusColor =
    status === 'online'
      ? 'bg-success'
      : status === 'busy'
        ? 'bg-warning'
        : 'bg-fg-disabled';

  return (
    <div className={cn('relative inline-flex shrink-0', className)}>
      {src && !imgFailed ? (
        <img
          src={src}
          alt={name}
          onError={() => setImgFailed(true)}
          className={cn(
            'rounded-full object-cover ring-2 ring-surface-1 bg-subtle',
            dims,
          )}
        />
      ) : (
        <div
          aria-label={name}
          className={cn(
            'inline-flex items-center justify-center rounded-full bg-brand-soft font-bold text-brand ring-2 ring-surface-1 select-none',
            dims,
          )}
        >
          {getInitials(name)}
        </div>
      )}

      {status && (
        <span
          aria-hidden="true"
          className={cn(
            'absolute right-0 bottom-0 rounded-full ring-2 ring-surface-1',
            size === 'lg' ? 'h-3.5 w-3.5' : 'h-2.5 w-2.5',
            statusColor,
          )}
        />
      )}
    </div>
  );
}

export function MiniSparkline({
  data,
  strokeColor = 'var(--ds-primary)',
  height = 42,
  className,
}: {
  data: number[];
  strokeColor?: string;
  height?: number;
  className?: string;
}) {
  const gradId = useId();
  if (!data || data.length < 2) return null;

  const width = 128;
  const pad = 4;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data.map((val, idx) => {
    const x = pad + (idx / (data.length - 1)) * (width - pad * 2);
    const y = height - pad - ((val - min) / range) * (height - pad * 2);
    return { x, y };
  });

  const linePath = points
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${height} L ${points[0].x.toFixed(1)} ${height} Z`;
  const lastPoint = points[points.length - 1];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      fill="none"
      aria-hidden="true"
      className={cn('overflow-visible', className)}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity="0.28" />
          <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} />
      <path
        d={linePath}
        stroke={strokeColor}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={lastPoint.x}
        cy={lastPoint.y}
        r="3"
        fill={strokeColor}
        className="transition-transform duration-200 group-hover/stat:scale-125"
      />
    </svg>
  );
}
