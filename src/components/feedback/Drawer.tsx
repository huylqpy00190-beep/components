import { useId, useRef, type ReactNode } from 'react';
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

export type DrawerPlacement = 'right' | 'left' | 'bottom' | 'top';
export type DrawerSize = 'sm' | 'md' | 'lg';

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  placement?: DrawerPlacement;
  size?: DrawerSize;
  footer?: ReactNode;
  closeOnBackdropClick?: boolean;
  className?: string;
  children: ReactNode;
}

const HORIZONTAL_SIZES: Record<DrawerSize, string> = {
  sm: 'w-80 max-w-[88vw]',
  md: 'w-[420px] max-w-[92vw]',
  lg: 'w-[560px] max-w-[94vw]',
};

const VERTICAL_SIZES: Record<DrawerSize, string> = {
  sm: 'max-h-[45vh]',
  md: 'max-h-[68vh]',
  lg: 'max-h-[86vh]',
};

/**
 * 5. Drawer: Ngăn trượt cạnh màn hình 4 hướng (Right, Left, Bottom, Top) bằng GPU translate3d,
 * tích hợp Focus Trap, phím Esc, thanh nắm thẩm mỹ ở chế độ Bottom Sheet Mobile.
 */
export function Drawer({
  isOpen,
  onClose,
  title,
  description,
  placement = 'right',
  size = 'md',
  footer,
  closeOnBackdropClick = true,
  className,
  children,
}: DrawerProps) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const { shouldRender, isVisible } = useAnimatedMount(isOpen, 240);

  useFocusTrap(panelRef, isOpen);
  useEscapeKey(onClose, isOpen);
  useScrollLock(isOpen);

  if (!shouldRender || typeof document === 'undefined') return null;

  const isHorizontal = placement === 'right' || placement === 'left';

  const placementContainerClass: Record<DrawerPlacement, string> = {
    right: 'inset-y-0 right-0 h-full border-l',
    left: 'inset-y-0 left-0 h-full border-r',
    bottom: 'inset-x-0 bottom-0 w-full rounded-t-[22px] border-t',
    top: 'inset-x-0 top-0 w-full rounded-b-[22px] border-b',
  };

  const hiddenTransform: Record<DrawerPlacement, string> = {
    right: 'translate-x-full',
    left: '-translate-x-full',
    bottom: 'translate-y-full',
    top: '-translate-y-full',
  };

  return createPortal(
    <div className="fixed inset-0 z-50" role="presentation">
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => {
          if (closeOnBackdropClick) onClose();
        }}
        className={cn(
          'fixed inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity duration-240',
          isVisible ? 'opacity-100' : 'opacity-0',
        )}
      />

      {/* Sliding Sheet */}
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cn(
          'fixed z-10 flex flex-col border-edge-default bg-surface-1 shadow-modal transition-transform duration-240 ease-[var(--ds-ease-out-expo)] focus:outline-none',
          placementContainerClass[placement],
          isHorizontal ? HORIZONTAL_SIZES[size] : VERTICAL_SIZES[size],
          isVisible ? 'translate-x-0 translate-y-0' : hiddenTransform[placement],
          className,
        )}
      >
        {placement === 'bottom' && (
          <div className="flex justify-center pt-2.5" aria-hidden="true">
            <span className="h-1.5 w-11 rounded-full bg-edge-default" />
          </div>
        )}

        <header className="flex items-start justify-between gap-3 border-b border-edge-subtle px-5 py-4">
          <div className="min-w-0 space-y-0.5">
            <h3 id={titleId} className="text-base sm:text-lg font-bold text-fg-primary">
              {title}
            </h3>
            {description && (
              <p className="text-xs sm:text-sm text-fg-secondary">{description}</p>
            )}
          </div>

          <IconButton
            size="sm"
            variant="ghost"
            shape="circle"
            aria-label="Đóng ngăn trượt"
            onClick={onClose}
            icon={<X className="h-4 w-4" />}
          />
        </header>

        <div className="flex-1 overflow-y-auto p-5 text-sm text-fg-primary">
          {children}
        </div>

        {footer && (
          <footer className="flex flex-wrap items-center justify-end gap-2.5 border-t border-edge-subtle bg-subtle/45 px-5 py-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))]">
            {footer}
          </footer>
        )}
      </aside>
    </div>,
    document.body,
  );
}
