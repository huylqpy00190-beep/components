import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
} from 'lucide-react';
import { cn } from '@/lib/cn';

export type ToastIntent = 'success' | 'error' | 'warning' | 'info';
export type ToastPlacement =
  | 'bottom-right'
  | 'top-right'
  | 'bottom-center'
  | 'top-center';

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastInput {
  id?: string;
  intent?: ToastIntent;
  title: string;
  description?: string;
  durationMs?: number;
  action?: ToastAction;
}

export interface ToastRecord extends Required<Pick<ToastInput, 'id' | 'intent' | 'title'>> {
  description?: string;
  durationMs: number;
  action?: ToastAction;
}

interface ToastContextValue {
  toasts: ToastRecord[];
  placement: ToastPlacement;
  setPlacement: (placement: ToastPlacement) => void;
  pushToast: (input: ToastInput) => string;
  dismissToast: (id: string) => void;
  clearToasts: () => void;
  success: (title: string, description?: string, action?: ToastAction) => string;
  error: (title: string, description?: string, action?: ToastAction) => string;
  warning: (title: string, description?: string, action?: ToastAction) => string;
  info: (title: string, description?: string, action?: ToastAction) => string;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const TOAST_ICON_CONFIG: Record<
  ToastIntent,
  { icon: ReactNode; iconBox: string; bar: string }
> = {
  success: {
    icon: <CheckCircle2 className="h-4.5 w-4.5" />,
    iconBox: 'bg-success-soft text-success border-success-border',
    bar: 'bg-success',
  },
  error: {
    icon: <AlertCircle className="h-4.5 w-4.5" />,
    iconBox: 'bg-danger-soft text-danger border-danger-border',
    bar: 'bg-danger',
  },
  warning: {
    icon: <AlertTriangle className="h-4.5 w-4.5" />,
    iconBox: 'bg-warning-soft text-warning border-warning-border',
    bar: 'bg-warning',
  },
  info: {
    icon: <Info className="h-4.5 w-4.5" />,
    iconBox: 'bg-info-soft text-info border-info-border',
    bar: 'bg-info',
  },
};

export interface ToastCardProps {
  toast: ToastRecord;
  onDismiss: (id: string) => void;
}

/**
 * Thẻ Toast đơn lẻ có hiệu ứng trượt mượt, tự động tạm dừng đếm ngược khi người dùng
 * di chuột hoặc focus vào thẻ để không bị biến mất giữa lúc đang đọc.
 */
export function ToastCard({ toast, onDismiss }: ToastCardProps) {
  const [entered, setEntered] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [paused, setPaused] = useState(false);
  const remainingMs = useRef(toast.durationMs);
  const startedAt = useRef(Date.now());

  useEffect(() => {
    const raf = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  const triggerClose = useCallback(() => {
    setLeaving(true);
    window.setTimeout(() => onDismiss(toast.id), 190);
  }, [onDismiss, toast.id]);

  useEffect(() => {
    if (toast.durationMs <= 0 || paused || leaving) return;
    startedAt.current = Date.now();
    const timer = window.setTimeout(triggerClose, remainingMs.current);
    return () => {
      window.clearTimeout(timer);
      const elapsed = Date.now() - startedAt.current;
      remainingMs.current = Math.max(400, remainingMs.current - elapsed);
    };
  }, [paused, leaving, toast.durationMs, triggerClose]);

  const cfg = TOAST_ICON_CONFIG[toast.intent];

  return (
    <div
      role={toast.intent === 'error' ? 'alert' : 'status'}
      aria-live={toast.intent === 'error' ? 'assertive' : 'polite'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={cn(
        'pointer-events-auto relative flex w-full items-start gap-3 overflow-hidden rounded-[14px] border border-edge-default bg-surface-2 p-3.5 shadow-overlay transition-all duration-200 ease-[var(--ds-ease-out-expo)]',
        entered && !leaving
          ? 'translate-y-0 scale-100 opacity-100'
          : 'translate-y-3 scale-96 opacity-0',
      )}
    >
      <span
        aria-hidden="true"
        className={cn('absolute inset-y-0 left-0 w-1', cfg.bar)}
      />

      <span
        className={cn(
          'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] border',
          cfg.iconBox,
        )}
      >
        {cfg.icon}
      </span>

      <div className="min-w-0 flex-1 space-y-1">
        <p className="text-xs sm:text-sm font-bold text-fg-primary leading-snug">
          {toast.title}
        </p>
        {toast.description && (
          <p className="text-xs text-fg-secondary leading-relaxed">
            {toast.description}
          </p>
        )}
        {toast.action && (
          <button
            type="button"
            onClick={() => {
              toast.action?.onClick();
              triggerClose();
            }}
            className="prism-focus-ring mt-1 inline-flex rounded-[6px] bg-subtle px-2.5 py-1 text-xs font-semibold text-brand transition-colors hover:bg-brand-soft cursor-pointer"
          >
            {toast.action.label}
          </button>
        )}
      </div>

      <button
        type="button"
        aria-label="Đóng thông báo"
        onClick={triggerClose}
        className="prism-focus-ring prism-touch-target -mt-0.5 -mr-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] text-fg-tertiary transition-colors hover:bg-subtle hover:text-fg-primary cursor-pointer"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

const VIEWPORT_PLACEMENT_CLASSES: Record<ToastPlacement, string> = {
  'bottom-right':
    'bottom-[max(1rem,env(safe-area-inset-bottom))] inset-x-3 sm:left-auto sm:right-5 sm:w-96',
  'top-right': 'top-4 inset-x-3 sm:left-auto sm:right-5 sm:w-96',
  'bottom-center':
    'bottom-[max(1rem,env(safe-area-inset-bottom))] inset-x-3 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-96',
  'top-center':
    'top-4 inset-x-3 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-96',
};

/**
 * 1. ToastProvider & useToast: Hệ thống thông báo xếp chồng giới hạn số lượng hiển thị (maxVisible)
 * giúp không che khuất nội dung trang, hỗ trợ đầy đủ 4 loại: Success, Error, Warning, Info.
 */
export function ToastProvider({
  defaultPlacement = 'bottom-right',
  maxVisible = 4,
  children,
}: {
  defaultPlacement?: ToastPlacement;
  maxVisible?: number;
  children: ReactNode;
}) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const [placement, setPlacement] = useState<ToastPlacement>(defaultPlacement);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const clearToasts = useCallback(() => {
    setToasts([]);
  }, []);

  const pushToast = useCallback(
    (input: ToastInput): string => {
      const id =
        input.id ?? `toast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const record: ToastRecord = {
        id,
        intent: input.intent ?? 'info',
        title: input.title,
        description: input.description,
        durationMs: input.durationMs ?? 4200,
        action: input.action,
      };
      setToasts((prev) => [...prev.slice(-(maxVisible - 1)), record]);
      return id;
    },
    [maxVisible],
  );

  const value = useMemo<ToastContextValue>(
    () => ({
      toasts,
      placement,
      setPlacement,
      pushToast,
      dismissToast,
      clearToasts,
      success: (title, description, action) =>
        pushToast({ intent: 'success', title, description, action }),
      error: (title, description, action) =>
        pushToast({ intent: 'error', title, description, action }),
      warning: (title, description, action) =>
        pushToast({ intent: 'warning', title, description, action }),
      info: (title, description, action) =>
        pushToast({ intent: 'info', title, description, action }),
    }),
    [toasts, placement, pushToast, dismissToast, clearToasts],
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      {typeof document !== 'undefined' &&
        toasts.length > 0 &&
        createPortal(
          <section
            aria-label="Thông báo hệ thống"
            className={cn(
              'pointer-events-none fixed z-50 flex flex-col gap-2.5',
              VIEWPORT_PLACEMENT_CLASSES[placement],
            )}
          >
            {toasts.map((t) => (
              <ToastCard key={t.id} toast={t} onDismiss={dismissToast} />
            ))}
          </section>,
          document.body,
        )}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return ctx;
}
