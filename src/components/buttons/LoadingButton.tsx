import {
  forwardRef,
  useState,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { Check, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/cn';
import {
  BUTTON_COMMON_CLASSES,
  BUTTON_SIZE_CLASSES,
  ButtonSpinner,
  ICON_SIZE_CLASSES,
  type ButtonIntent,
  type ButtonSize,
} from './buttonShared';

export type AsyncButtonStatus = 'idle' | 'loading' | 'success' | 'error';
export type LoadingVisualMode = 'inline-spinner' | 'progress-bar' | 'overlay-dots';

export interface LoadingButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: ButtonSize;
  intent?: ButtonIntent;
  /** Trạng thái điều khiển từ bên ngoài */
  status?: AsyncButtonStatus;
  /** Rút gọn tương đương status='loading' */
  isLoading?: boolean;
  loadingMode?: LoadingVisualMode;
  loadingText?: string;
  successText?: string;
  errorText?: string;
  /** Tiến độ 0 - 100 khi dùng loadingMode='progress-bar' */
  progress?: number;
  leftIcon?: ReactNode;
  fullWidth?: boolean;
  /** Hàm async tùy chọn: tự động chuyển loading -> success/error -> idle */
  onAsyncClick?: () => Promise<void>;
}

/**
 * 8. LoadingButton: Nút máy trạng thái bất đồng bộ chuyên sâu (Idle -> Loading -> Success/Error),
 * giữ cố định kích thước chống nhảy layout và hỗ trợ thanh tiến độ nhúng trực tiếp dưới chân nút.
 */
export const LoadingButton = forwardRef<HTMLButtonElement, LoadingButtonProps>(
  (
    {
      size = 'md',
      intent = 'brand',
      status: controlledStatus,
      isLoading = false,
      loadingMode = 'inline-spinner',
      loadingText = 'Đang xử lý...',
      successText = 'Hoàn tất!',
      errorText = 'Thử lại',
      progress,
      leftIcon,
      fullWidth = false,
      disabled,
      onAsyncClick,
      onClick,
      className,
      children,
      type = 'button',
      ...rest
    },
    ref,
  ) => {
    const [internalStatus, setInternalStatus] = useState<AsyncButtonStatus>('idle');

    const effectiveStatus: AsyncButtonStatus = isLoading
      ? 'loading'
      : (controlledStatus ?? internalStatus);

    const isBusy = effectiveStatus === 'loading';
    const isDisabled = disabled || isBusy;

    const handleClick = async (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (!onAsyncClick || isBusy) return;
      try {
        setInternalStatus('loading');
        await onAsyncClick();
        setInternalStatus('success');
        window.setTimeout(() => setInternalStatus('idle'), 1800);
      } catch {
        setInternalStatus('error');
        window.setTimeout(() => setInternalStatus('idle'), 2200);
      }
    };

    const statusSurfaceClasses =
      effectiveStatus === 'success'
        ? 'bg-success text-white shadow-raised'
        : effectiveStatus === 'error'
          ? 'bg-danger text-white shadow-raised'
          : intent === 'danger'
            ? 'bg-danger text-white hover:opacity-95 shadow-tactile'
            : intent === 'neutral'
              ? 'border border-edge-default bg-surface-1 text-fg-primary hover:bg-surface-3 shadow-tactile'
              : 'bg-brand text-on-brand hover:bg-brand-hover prism-btn-vivid';

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={isBusy || undefined}
        aria-live="polite"
        onClick={handleClick}
        className={cn(
          BUTTON_COMMON_CLASSES,
          BUTTON_SIZE_CLASSES[size],
          'overflow-hidden rounded-[10px] duration-200 active:scale-[0.985]',
          statusSurfaceClasses,
          isBusy && 'disabled:opacity-90 cursor-wait',
          fullWidth && 'w-full',
          className,
        )}
        {...rest}
      >
        {/* Chế độ Overlay Dots: phủ mờ trên nhãn gốc để chiều rộng nút cố định 100% */}
        {loadingMode === 'overlay-dots' ? (
          <>
            <span
              className={cn(
                'inline-flex items-center gap-[inherit] transition-opacity duration-150',
                isBusy && 'opacity-0',
              )}
            >
              {effectiveStatus === 'success' ? (
                <Check className={ICON_SIZE_CLASSES[size]} />
              ) : effectiveStatus === 'error' ? (
                <AlertCircle className={ICON_SIZE_CLASSES[size]} />
              ) : (
                leftIcon
              )}
              <span>
                {effectiveStatus === 'success'
                  ? successText
                  : effectiveStatus === 'error'
                    ? errorText
                    : children}
              </span>
            </span>

            {isBusy && (
              <span className="absolute inset-0 inline-flex items-center justify-center gap-1.5">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.24s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.12s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current" />
              </span>
            )}
          </>
        ) : (
          <span className="relative z-10 inline-flex items-center justify-center gap-[inherit]">
            {isBusy ? (
              <ButtonSpinner size={size} />
            ) : effectiveStatus === 'success' ? (
              <Check className={ICON_SIZE_CLASSES[size]} />
            ) : effectiveStatus === 'error' ? (
              <AlertCircle className={ICON_SIZE_CLASSES[size]} />
            ) : (
              leftIcon
            )}

            <span className="prism-nums">
              {isBusy
                ? typeof progress === 'number'
                  ? `${loadingText} (${Math.round(progress)}%)`
                  : loadingText
                : effectiveStatus === 'success'
                  ? successText
                  : effectiveStatus === 'error'
                    ? errorText
                    : children}
            </span>
          </span>
        )}

        {/* Thanh tiến độ nhúng dưới đáy khi dùng loadingMode='progress-bar' */}
        {loadingMode === 'progress-bar' && isBusy && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-black/20"
          >
            <span
              style={{
                width: typeof progress === 'number' ? `${Math.min(100, Math.max(5, progress))}%` : '45%',
              }}
              className={cn(
                'block h-full bg-current opacity-85 transition-all duration-200',
                typeof progress !== 'number' && 'animate-pulse w-2/3',
              )}
            />
          </span>
        )}
      </button>
    );
  },
);

LoadingButton.displayName = 'LoadingButton';
