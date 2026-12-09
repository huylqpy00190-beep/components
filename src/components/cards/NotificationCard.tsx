import type { HTMLAttributes, ReactNode } from 'react';
import {
  AlertTriangle,
  Bell,
  Check,
  CheckCircle2,
  MessageSquare,
  Package,
  X,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { IconButton, PrimaryButton, SecondaryButton } from '@/components/buttons';
import { CardAvatar } from './cardShared';

export type NotificationCategory = 'mention' | 'order' | 'security' | 'system' | 'success';

export interface NotificationCardProps extends HTMLAttributes<HTMLElement> {
  title: string;
  message: string;
  timestamp: string;
  unread?: boolean;
  category?: NotificationCategory;
  senderName?: string;
  senderAvatarUrl?: string;
  icon?: ReactNode;
  attachmentLabel?: string;
  primaryActionLabel?: string;
  secondaryActionLabel?: string;
  onPrimaryAction?: () => void;
  onSecondaryAction?: () => void;
  onToggleRead?: () => void;
  onDismiss?: () => void;
}

const CATEGORY_ICON_CONFIG: Record<
  NotificationCategory,
  { icon: ReactNode; boxClass: string; barClass: string }
> = {
  mention: {
    icon: <MessageSquare className="h-4 w-4" />,
    boxClass: 'bg-brand-soft text-brand border-brand-border',
    barClass: 'bg-brand',
  },
  order: {
    icon: <Package className="h-4 w-4" />,
    boxClass: 'bg-info-soft text-info-fg border-info-border',
    barClass: 'bg-info',
  },
  security: {
    icon: <AlertTriangle className="h-4 w-4" />,
    boxClass: 'bg-warning-soft text-warning-fg border-warning-border',
    barClass: 'bg-warning',
  },
  success: {
    icon: <CheckCircle2 className="h-4 w-4" />,
    boxClass: 'bg-success-soft text-success-fg border-success-border',
    barClass: 'bg-success',
  },
  system: {
    icon: <Bell className="h-4 w-4" />,
    boxClass: 'bg-subtle text-fg-secondary border-edge-default',
    barClass: 'bg-brand',
  },
};

/**
 * 10. NotificationCard: Thẻ luồng thông báo phân biệt rõ trạng thái Chưa đọc (vạch màu cạnh trái + chấm sáng)
 * và Đã đọc, tích hợp cụm nút phản hồi nội tuyến và thao tác đánh dấu đã đọc / gỡ bỏ.
 */
export function NotificationCard({
  title,
  message,
  timestamp,
  unread = false,
  category = 'system',
  senderName,
  senderAvatarUrl,
  icon,
  attachmentLabel,
  primaryActionLabel,
  secondaryActionLabel,
  onPrimaryAction,
  onSecondaryAction,
  onToggleRead,
  onDismiss,
  className,
  ...rest
}: NotificationCardProps) {
  const catConfig = CATEGORY_ICON_CONFIG[category];

  return (
    <article
      className={cn(
        'prism-card-vivid relative flex items-start gap-3.5 overflow-hidden rounded-[16px] border p-4',
        unread
          ? 'border-brand-border bg-gradient-to-r from-brand-soft/45 via-surface-1 to-surface-1 shadow-raised'
          : 'border-edge-subtle bg-surface-1/85 hover:bg-surface-1 shadow-tactile',
        className,
      )}
      {...rest}
    >
      {/* Left Accent Indicator when Unread */}
      {unread && (
        <span
          aria-hidden="true"
          className={cn('absolute inset-y-0 left-0 w-1', catConfig.barClass)}
        />
      )}

      {/* Leading Avatar or Semantic Category Icon */}
      {senderName ? (
        <CardAvatar src={senderAvatarUrl} name={senderName} size="md" />
      ) : (
        <span
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-full border',
            catConfig.boxClass,
          )}
        >
          {icon ?? catConfig.icon}
        </span>
      )}

      {/* Main Notification Body */}
      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              {unread && (
                <span
                  aria-label="Chưa đọc"
                  className="h-2 w-2 shrink-0 rounded-full bg-brand"
                />
              )}
              <h3
                className={cn(
                  'text-sm leading-snug truncate',
                  unread ? 'font-bold text-fg-primary' : 'font-semibold text-fg-secondary',
                )}
              >
                {title}
              </h3>
            </div>
            <span className="block text-[11px] text-fg-tertiary">{timestamp}</span>
          </div>

          {/* Utility Buttons: Mark Read / Dismiss */}
          <div className="flex shrink-0 items-center gap-1">
            {onToggleRead && (
              <IconButton
                size="sm"
                variant="ghost"
                shape="circle"
                aria-label={unread ? 'Đánh dấu đã đọc' : 'Đánh dấu chưa đọc'}
                tooltipLabel={unread ? 'Đánh dấu đã đọc' : 'Đánh dấu chưa đọc'}
                onClick={onToggleRead}
                icon={
                  <Check
                    className={cn('h-3.5 w-3.5', unread ? 'text-brand' : 'text-fg-tertiary')}
                  />
                }
              />
            )}
            {onDismiss && (
              <IconButton
                size="sm"
                variant="ghost"
                shape="circle"
                aria-label="Ẩn thông báo"
                tooltipLabel="Ẩn"
                onClick={onDismiss}
                icon={<X className="h-3.5 w-3.5" />}
              />
            )}
          </div>
        </div>

        <p className="text-xs sm:text-sm text-fg-secondary leading-relaxed break-words">
          {message}
        </p>

        {attachmentLabel && (
          <div className="inline-flex max-w-full items-center gap-1.5 rounded-[8px] border border-edge-subtle bg-subtle px-2.5 py-1 text-xs font-mono text-fg-secondary">
            <span className="truncate">{attachmentLabel}</span>
          </div>
        )}

        {(primaryActionLabel || secondaryActionLabel) && (
          <div className="flex flex-wrap items-center gap-2 pt-1.5">
            {primaryActionLabel && (
              <PrimaryButton size="sm" onClick={onPrimaryAction}>
                {primaryActionLabel}
              </PrimaryButton>
            )}
            {secondaryActionLabel && (
              <SecondaryButton size="sm" onClick={onSecondaryAction}>
                {secondaryActionLabel}
              </SecondaryButton>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
