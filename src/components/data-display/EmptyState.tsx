import type { ReactNode } from 'react';
import { FolderSearch } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  primaryAction?: ReactNode;
  secondaryAction?: ReactNode;
  variant?: 'bordered' | 'dashed' | 'minimal';
  compact?: boolean;
  className?: string;
}

/**
 * E10. EmptyState: Giao diện hướng dẫn thân thiện khi bảng biểu, bộ lọc hoặc danh sách chưa có dữ liệu,
 * sử dụng khung đồng tâm tinh tế và định hướng rõ hành động tiếp theo cho người dùng.
 */
export function EmptyState({
  title,
  description,
  icon,
  primaryAction,
  secondaryAction,
  variant = 'dashed',
  compact = false,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex w-full flex-col items-center justify-center text-center',
        compact ? 'py-7 px-4' : 'py-12 px-6',
        variant === 'bordered' &&
          'rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 shadow-tactile',
        variant === 'dashed' &&
          'rounded-[var(--ds-radius-xl)] border-2 border-dashed border-edge-default bg-subtle/40',
        className,
      )}
    >
      {/* Concentric Layered Icon Aura */}
      <div className="relative mb-4 flex items-center justify-center">
        <span
          aria-hidden="true"
          className={cn(
            'absolute rounded-full bg-brand-soft/65',
            compact ? 'h-14 w-14' : 'h-18 w-18',
          )}
        />
        <span
          className={cn(
            'relative z-10 flex items-center justify-center rounded-full border border-brand-border bg-surface-1 text-brand shadow-tactile',
            compact ? 'h-10 w-10' : 'h-12.5 w-12.5',
          )}
        >
          {icon ?? <FolderSearch className={compact ? 'h-4.5 w-4.5' : 'h-5.5 w-5.5'} />}
        </span>
      </div>

      <h3
        className={cn(
          'font-bold text-fg-primary',
          compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg',
        )}
      >
        {title}
      </h3>

      {description && (
        <p className="mt-1.5 max-w-md text-xs sm:text-sm text-fg-secondary leading-relaxed">
          {description}
        </p>
      )}

      {(primaryAction || secondaryAction) && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {primaryAction}
          {secondaryAction}
        </div>
      )}
    </div>
  );
}
