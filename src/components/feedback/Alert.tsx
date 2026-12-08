import { useState, type ReactNode } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
} from 'lucide-react';
import { cn } from '@/lib/cn';

export type AlertIntent = 'info' | 'success' | 'warning' | 'error';
export type AlertVariant = 'subtle' | 'left-accent' | 'outline';

export interface AlertProps {
  intent?: AlertIntent;
  variant?: AlertVariant;
  title?: ReactNode;
  icon?: ReactNode;
  actions?: ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
  children?: ReactNode;
}

const ALERT_ICONS: Record<AlertIntent, ReactNode> = {
  info: <Info className="h-4.5 w-4.5" />,
  success: <CheckCircle2 className="h-4.5 w-4.5" />,
  warning: <AlertTriangle className="h-4.5 w-4.5" />,
  error: <AlertCircle className="h-4.5 w-4.5" />,
};

const SUBTLE_STYLES: Record<AlertIntent, string> = {
  info: 'border-info-border bg-info-soft text-info-fg',
  success: 'border-success-border bg-success-soft text-success-fg',
  warning: 'border-warning-border bg-warning-soft text-warning-fg',
  error: 'border-danger-border bg-danger-soft text-danger-fg',
};

const LEFT_ACCENT_STYLES: Record<AlertIntent, string> = {
  info: 'border-edge-subtle border-l-4 border-l-info bg-surface-1 text-fg-primary shadow-2xs',
  success: 'border-edge-subtle border-l-4 border-l-success bg-surface-1 text-fg-primary shadow-2xs',
  warning: 'border-edge-subtle border-l-4 border-l-warning bg-surface-1 text-fg-primary shadow-2xs',
  error: 'border-edge-subtle border-l-4 border-l-danger bg-surface-1 text-fg-primary shadow-2xs',
};

const OUTLINE_STYLES: Record<AlertIntent, string> = {
  info: 'border-info/60 bg-surface-1 text-fg-primary',
  success: 'border-success/60 bg-surface-1 text-fg-primary',
  warning: 'border-warning/60 bg-surface-1 text-fg-primary',
  error: 'border-danger/60 bg-surface-1 text-fg-primary',
};

const ICON_COLOR: Record<AlertIntent, string> = {
  info: 'text-info',
  success: 'text-success',
  warning: 'text-warning',
  error: 'text-danger',
};

/**
 * 2. Alert: Khung thông báo ngữ cảnh nội tuyến 4 mức độ (Info, Success, Warning, Error),
 * hỗ trợ 3 phong cách (Subtle, Left Accent, Outline) và hiệu ứng đóng mượt mà.
 */
export function Alert({
  intent = 'info',
  variant = 'subtle',
  title,
  icon,
  actions,
  dismissible = false,
  onDismiss,
  className,
  children,
}: AlertProps) {
  const [closing, setClosing] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const handleClose = () => {
    setClosing(true);
    window.setTimeout(() => {
      setDismissed(true);
      onDismiss?.();
    }, 180);
  };

  const styleClass =
    variant === 'left-accent'
      ? LEFT_ACCENT_STYLES[intent]
      : variant === 'outline'
        ? OUTLINE_STYLES[intent]
        : SUBTLE_STYLES[intent];

  const ariaRole = intent === 'error' || intent === 'warning' ? 'alert' : 'status';

  return (
    <div
      role={ariaRole}
      className={cn(
        'relative flex items-start gap-3 rounded-[14px] border p-4 transition-all duration-180',
        styleClass,
        closing ? 'scale-98 opacity-0' : 'scale-100 opacity-100',
        className,
      )}
    >
      <span className={cn('mt-0.5 shrink-0', ICON_COLOR[intent])}>
        {icon ?? ALERT_ICONS[intent]}
      </span>

      <div className="min-w-0 flex-1 space-y-1">
        {title && (
          <h4 className="text-sm font-bold leading-snug">{title}</h4>
        )}
        {children && (
          <div
            className={cn(
              'text-xs sm:text-sm leading-relaxed',
              variant !== 'subtle' ? 'text-fg-secondary' : 'opacity-92',
            )}
          >
            {children}
          </div>
        )}
        {actions && <div className="pt-2 flex flex-wrap items-center gap-2">{actions}</div>}
      </div>

      {dismissible && (
        <button
          type="button"
          aria-label="Đóng thông báo"
          onClick={handleClose}
          className="prism-focus-ring prism-touch-target -mt-1 -mr-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] opacity-70 transition-opacity hover:bg-black/5 hover:opacity-100 cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
