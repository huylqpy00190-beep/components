import { useState, type ReactNode } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  ChevronDown,
  Copy,
  RefreshCw,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { LoadingButton, SecondaryButton } from '@/components/buttons';
import { Badge } from '@/components/data-display';

export interface ErrorStateProps {
  title?: string;
  description?: string;
  errorCode?: string;
  technicalDetails?: string;
  icon?: ReactNode;
  retryLabel?: string;
  backLabel?: string;
  isRetrying?: boolean;
  onRetry?: () => Promise<void> | void;
  onBack?: () => void;
  compact?: boolean;
  className?: string;
}

/**
 * 10. ErrorState: Giao diện khôi phục lỗi điềm tĩnh, dễ hiểu (role="alert"),
 * tích hợp nút Thử lại bất đồng bộ và ngăn chi tiết kỹ thuật thu gọn có sao chép 1 chạm.
 */
export function ErrorState({
  title = 'Đã xảy ra sự cố kết nối',
  description = 'Hệ thống tạm thời không thể phản hồi yêu cầu của bạn. Dữ liệu làm việc hiện tại vẫn được bảo toàn an toàn.',
  errorCode,
  technicalDetails,
  icon,
  retryLabel = 'Thử lại ngay',
  backLabel = 'Quay lại trang trước',
  isRetrying = false,
  onRetry,
  onBack,
  compact = false,
  className,
}: ErrorStateProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyDetails = () => {
    if (!technicalDetails) return;
    navigator.clipboard?.writeText(technicalDetails);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div
      role="alert"
      className={cn(
        'flex w-full flex-col items-center justify-center rounded-[var(--ds-radius-xl)] border border-danger-border/75 bg-surface-1 text-center shadow-tactile',
        compact ? 'p-6' : 'px-6 py-10 sm:py-12',
        className,
      )}
    >
      {/* Concentric Warning Emblem */}
      <div className="relative mb-4 flex items-center justify-center">
        <span
          aria-hidden="true"
          className={cn(
            'absolute rounded-full bg-danger-soft',
            compact ? 'h-14 w-14' : 'h-18 w-18',
          )}
        />
        <span
          className={cn(
            'relative z-10 flex items-center justify-center rounded-full border border-danger-border bg-surface-1 text-danger shadow-2xs',
            compact ? 'h-10 w-10' : 'h-12.5 w-12.5',
          )}
        >
          {icon ?? <AlertTriangle className={compact ? 'h-5 w-5' : 'h-6 w-6'} />}
        </span>
      </div>

      {errorCode && (
        <div className="mb-2">
          <Badge size="sm" intent="error" variant="soft">
            Mã sự cố: {errorCode}
          </Badge>
        </div>
      )}

      <h3
        className={cn(
          'font-bold text-fg-primary',
          compact ? 'text-base' : 'text-lg sm:text-xl',
        )}
      >
        {title}
      </h3>

      <p className="mt-1.5 max-w-md text-xs sm:text-sm text-fg-secondary leading-relaxed">
        {description}
      </p>

      {(onRetry || onBack) && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {onRetry && (
            <LoadingButton
              size="sm"
              isLoading={isRetrying}
              loadingText="Đang kết nối lại..."
              leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
              onClick={() => void onRetry()}
            >
              {retryLabel}
            </LoadingButton>
          )}
          {onBack && (
            <SecondaryButton
              size="sm"
              leftIcon={<ArrowLeft className="h-3.5 w-3.5" />}
              onClick={onBack}
            >
              {backLabel}
            </SecondaryButton>
          )}
        </div>
      )}

      {/* Collapsible Technical Trace for Support / Developers */}
      {technicalDetails && (
        <div className="mt-5 w-full max-w-md border-t border-edge-subtle pt-3 text-left">
          <button
            type="button"
            aria-expanded={detailsOpen}
            onClick={() => setDetailsOpen((prev) => !prev)}
            className="prism-focus-ring mx-auto flex items-center gap-1 text-xs font-medium text-fg-tertiary hover:text-fg-primary cursor-pointer"
          >
            <span>{detailsOpen ? 'Ẩn chi tiết kỹ thuật' : 'Xem chi tiết kỹ thuật'}</span>
            <ChevronDown
              className={cn(
                'h-3.5 w-3.5 transition-transform duration-200',
                detailsOpen && 'rotate-180',
              )}
            />
          </button>

          {detailsOpen && (
            <div className="mt-2.5 rounded-[10px] border border-edge-subtle bg-subtle p-3">
              <div className="mb-1.5 flex items-center justify-between text-[11px] text-fg-tertiary">
                <span className="font-semibold uppercase">Nhật ký chẩn đoán</span>
                <button
                  type="button"
                  onClick={handleCopyDetails}
                  className="inline-flex items-center gap-1 font-semibold text-brand hover:underline cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3" />
                      <span>Đã chép</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Sao chép</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto font-mono text-[11px] text-fg-secondary whitespace-pre-wrap break-all">
                {technicalDetails}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
