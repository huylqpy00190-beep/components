import { useId, useRef, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';
import {
  useAnimatedMount,
  useEscapeKey,
  useFocusTrap,
  useScrollLock,
} from '@/hooks/useOverlayTriggers';
import { IconButton } from '@/components/buttons';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  headerIcon?: ReactNode;
  size?: ModalSize;
  footer?: ReactNode;
  hideCloseButton?: boolean;
  closeOnBackdropClick?: boolean;
  closeOnEsc?: boolean;
  initialFocusRef?: RefObject<HTMLElement | null>;
  className?: string;
  children: ReactNode;
}

const MODAL_MAX_WIDTHS: Record<ModalSize, string> = {
  sm: 'sm:max-w-md',
  md: 'sm:max-w-lg',
  lg: 'sm:max-w-2xl',
  xl: 'sm:max-w-4xl',
};

/**
 * 3. Modal: Hộp thoại lớp phủ chuẩn WAI-ARIA (role="dialog", aria-modal="true"),
 * quản lý chặt Focus Trap, phím Esc, khóa cuộn nền, hiệu ứng đóng/mở mượt và thích ứng Bottom-Sheet trên Mobile.
 */
export function Modal({
  isOpen,
  onClose,
  title,
  description,
  headerIcon,
  size = 'md',
  footer,
  hideCloseButton = false,
  closeOnBackdropClick = true,
  closeOnEsc = true,
  initialFocusRef,
  className,
  children,
}: ModalProps) {
  const titleId = useId();
  const descId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const { shouldRender, isVisible } = useAnimatedMount(isOpen, 200);

  useFocusTrap(panelRef, isOpen, initialFocusRef);
  useEscapeKey(onClose, isOpen && closeOnEsc);
  useScrollLock(isOpen);

  if (!shouldRender || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
      role="presentation"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => {
          if (closeOnBackdropClick) onClose();
        }}
        className={cn(
          'fixed inset-0 bg-black/52 backdrop-blur-[2px] transition-opacity duration-200',
          isVisible ? 'opacity-100' : 'opacity-0',
        )}
      />

      {/* Dialog Surface */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
        className={cn(
          'relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-t-[22px] sm:rounded-[20px] border border-edge-default bg-surface-1 shadow-modal transition-all duration-200 ease-[var(--ds-ease-out-expo)] focus:outline-none',
          MODAL_MAX_WIDTHS[size],
          isVisible
            ? 'translate-y-0 sm:scale-100 opacity-100'
            : 'translate-y-6 sm:translate-y-2 sm:scale-96 opacity-0',
          className,
        )}
      >
        {/* Header */}
        <header className="flex items-start justify-between gap-3 border-b border-edge-subtle px-5 py-4 sm:px-6">
          <div className="flex min-w-0 items-start gap-3">
            {headerIcon && <div className="mt-0.5 shrink-0">{headerIcon}</div>}
            <div className="min-w-0 space-y-0.5">
              <h3 id={titleId} className="text-base sm:text-lg font-bold text-fg-primary">
                {title}
              </h3>
              {description && (
                <p id={descId} className="text-xs sm:text-sm text-fg-secondary">
                  {description}
                </p>
              )}
            </div>
          </div>

          {!hideCloseButton && (
            <IconButton
              size="sm"
              variant="ghost"
              shape="circle"
              aria-label="Đóng hộp thoại"
              onClick={onClose}
              icon={<X className="h-4 w-4" />}
            />
          )}
        </header>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6 sm:py-5 text-sm text-fg-primary">
          {children}
        </div>

        {/* Action Footer */}
        {footer && (
          <footer className="flex flex-col-reverse gap-2 border-t border-edge-subtle bg-subtle/45 px-5 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-end sm:px-6 sm:pb-3.5">
            {footer}
          </footer>
        )}
      </div>
    </div>,
    document.body,
  );
}
