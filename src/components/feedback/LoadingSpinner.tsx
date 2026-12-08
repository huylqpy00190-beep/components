import { cn } from '@/lib/cn';

export type SpinnerVariant = 'ring' | 'dots' | 'orbital';
export type SpinnerSize = 'xs' | 'sm' | 'md' | 'lg';
export type SpinnerIntent = 'brand' | 'neutral' | 'success' | 'warning' | 'danger';

export interface LoadingSpinnerProps {
  variant?: SpinnerVariant;
  size?: SpinnerSize;
  intent?: SpinnerIntent;
  /** Nhãn hiển thị trực quan bên cạnh hoặc dưới vòng xoay */
  label?: string;
  /** Nhãn đọc màn hình khi không hiển thị chữ trực quan */
  srLabel?: string;
  /** Phủ lớp mờ nhẹ lên vùng chứa đang tải mà không che toàn bộ trang */
  overlay?: boolean;
  className?: string;
}

const SIZE_DIMS: Record<SpinnerSize, { box: string; dot: string; text: string }> = {
  xs: { box: 'h-3.5 w-3.5', dot: 'h-1.5 w-1.5', text: 'text-xs' },
  sm: { box: 'h-5 w-5', dot: 'h-2 w-2', text: 'text-xs' },
  md: { box: 'h-8 w-8', dot: 'h-2.5 w-2.5', text: 'text-sm' },
  lg: { box: 'h-11 w-11', dot: 'h-3 w-3', text: 'text-sm' },
};

const INTENT_TEXT: Record<SpinnerIntent, string> = {
  brand: 'text-brand',
  neutral: 'text-fg-secondary',
  success: 'text-success',
  warning: 'text-warning',
  danger: 'text-danger',
};

/**
 * 9. LoadingSpinner: Bộ chỉ báo tải bất đồng bộ 3 phong cách (Ring SVG, Rhythm Dots, Orbital Pulse),
 * chuẩn trợ năng role="status" và hỗ trợ chế độ phủ cục bộ (overlay).
 */
export function LoadingSpinner({
  variant = 'ring',
  size = 'md',
  intent = 'brand',
  label,
  srLabel = 'Đang tải dữ liệu...',
  overlay = false,
  className,
}: LoadingSpinnerProps) {
  const dims = SIZE_DIMS[size];
  const colorClass = INTENT_TEXT[intent];

  const indicator =
    variant === 'dots' ? (
      <span aria-hidden="true" className={cn('inline-flex items-center gap-1', colorClass)}>
        <span
          className={cn(
            'animate-bounce rounded-full bg-current [animation-delay:-0.26s]',
            dims.dot,
          )}
        />
        <span
          className={cn(
            'animate-bounce rounded-full bg-current [animation-delay:-0.13s]',
            dims.dot,
          )}
        />
        <span className={cn('animate-bounce rounded-full bg-current', dims.dot)} />
      </span>
    ) : variant === 'orbital' ? (
      <span
        aria-hidden="true"
        className={cn('relative inline-flex items-center justify-center', dims.box, colorClass)}
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-current opacity-28" />
        <span className="relative h-1/2 w-1/2 rounded-full bg-current" />
      </span>
    ) : (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        className={cn('animate-spin shrink-0', dims.box, colorClass)}
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.2"
          strokeWidth="2.8"
        />
        <path
          d="M21 12a9 9 0 0 0-9-9"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    );

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        'inline-flex items-center justify-center gap-2.5',
        overlay &&
          'absolute inset-0 z-20 flex flex-col rounded-[inherit] bg-surface-1/78 backdrop-blur-xs',
        className,
      )}
    >
      {indicator}
      {label ? (
        <span className={cn('font-medium text-fg-secondary', dims.text)}>{label}</span>
      ) : (
        <span className="sr-only">{srLabel}</span>
      )}
    </div>
  );
}
