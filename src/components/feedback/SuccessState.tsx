import { useState, type ReactNode } from 'react';
import { Check, CheckCircle2, Copy } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface SuccessSummaryItem {
  label: string;
  value: string;
  copyable?: boolean;
}

export interface SuccessStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  /** Bảng tóm tắt mã tham chiếu / biên lai kết quả sau khi hoàn tất quy trình */
  summaryItems?: SuccessSummaryItem[];
  primaryAction?: ReactNode;
  secondaryAction?: ReactNode;
  compact?: boolean;
  className?: string;
}

/**
 * 11. SuccessState: Khung xác nhận hoàn tất quy trình quan trọng (role="status"),
 * kèm bảng tóm tắt thông tin tham chiếu sao chép nhanh và cụm nút định hướng bước tiếp theo.
 */
export function SuccessState({
  title,
  description,
  icon,
  summaryItems,
  primaryAction,
  secondaryAction,
  compact = false,
  className,
}: SuccessStateProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (label: string, val: string) => {
    navigator.clipboard?.writeText(val);
    setCopiedKey(label);
    window.setTimeout(() => {
      setCopiedKey((curr) => (curr === label ? null : curr));
    }, 1500);
  };

  return (
    <div
      role="status"
      className={cn(
        'flex w-full flex-col items-center justify-center rounded-[var(--ds-radius-xl)] border border-success-border/80 bg-surface-1 text-center shadow-tactile',
        compact ? 'p-6' : 'px-6 py-10 sm:py-12',
        className,
      )}
    >
      {/* Concentric Emerald Checkmark Emblem */}
      <div className="relative mb-4 flex items-center justify-center">
        <span
          aria-hidden="true"
          className={cn(
            'absolute rounded-full bg-success-soft',
            compact ? 'h-14 w-14' : 'h-19 w-19',
          )}
        />
        <span
          className={cn(
            'relative z-10 flex items-center justify-center rounded-full bg-success text-white shadow-raised',
            compact ? 'h-10 w-10' : 'h-13 w-13',
          )}
        >
          {icon ?? <CheckCircle2 className={compact ? 'h-5 w-5' : 'h-6.5 w-6.5'} />}
        </span>
      </div>

      <h3
        className={cn(
          'font-bold text-fg-primary',
          compact ? 'text-base' : 'text-lg sm:text-xl',
        )}
      >
        {title}
      </h3>

      {description && (
        <p className="mt-1.5 max-w-md text-xs sm:text-sm text-fg-secondary leading-relaxed">
          {description}
        </p>
      )}

      {/* Optional Reference Summary Table */}
      {summaryItems && summaryItems.length > 0 && (
        <dl className="mt-5 w-full max-w-md divide-y divide-edge-subtle rounded-[12px] border border-edge-subtle bg-subtle/55 px-4 py-1 text-xs">
          {summaryItems.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-3 py-2.5"
            >
              <dt className="text-fg-tertiary">{item.label}</dt>
              <dd className="prism-nums flex items-center gap-1.5 font-mono font-semibold text-fg-primary">
                <span>{item.value}</span>
                {item.copyable && (
                  <button
                    type="button"
                    aria-label={`Sao chép ${item.label}`}
                    onClick={() => handleCopy(item.label, item.value)}
                    className="prism-focus-ring rounded p-0.5 text-brand hover:bg-brand-soft cursor-pointer"
                  >
                    {copiedKey === item.label ? (
                      <Check className="h-3.5 w-3.5 text-success" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                )}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {(primaryAction || secondaryAction) && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          {primaryAction}
          {secondaryAction}
        </div>
      )}
    </div>
  );
}
