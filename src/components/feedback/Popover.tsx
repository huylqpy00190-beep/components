import { useId, useRef, useState, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';
import {
  useAnimatedMount,
  useClickOutside,
  useEscapeKey,
} from '@/hooks/useOverlayTriggers';

export interface PopoverProps {
  trigger: ReactNode;
  title?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: 'bottom' | 'top';
  align?: 'start' | 'center' | 'end';
  showCloseButton?: boolean;
  widthClassName?: string;
  className?: string;
  children: ReactNode;
}

/**
 * 7. Popover: Khung nổi tương tác chứa bộ điều chỉnh nhanh hoặc biểu mẫu mini,
 * tự giới hạn chiều rộng trong màn hình Mobile (max-w-[calc(100vw-2rem)]) và đóng an toàn bằng Esc / Click ngoài.
 */
export function Popover({
  trigger,
  title,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  placement = 'bottom',
  align = 'start',
  showCloseButton = false,
  widthClassName = 'w-72',
  className,
  children,
}: PopoverProps) {
  const popoverId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);

  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const { shouldRender, isVisible } = useAnimatedMount(isOpen, 170);

  const setOpen = (next: boolean) => {
    if (controlledOpen === undefined) {
      setInternalOpen(next);
    }
    onOpenChange?.(next);
  };

  useClickOutside([wrapperRef], () => setOpen(false), isOpen);
  useEscapeKey(() => setOpen(false), isOpen);

  const alignClass =
    align === 'end'
      ? 'right-0'
      : align === 'center'
        ? 'left-1/2 -translate-x-1/2'
        : 'left-0';

  const placementClass =
    placement === 'top' ? 'bottom-full mb-2.5' : 'top-full mt-2.5';

  return (
    <div ref={wrapperRef} className={cn('relative inline-block', className)}>
      <div
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-controls={isOpen ? popoverId : undefined}
        onClick={() => setOpen(!isOpen)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen(!isOpen);
          }
        }}
        className="prism-focus-ring inline-flex rounded-[10px] cursor-pointer"
      >
        {trigger}
      </div>

      {shouldRender && (
        <div
          id={popoverId}
          role="dialog"
          aria-label={typeof title === 'string' ? title : 'Khung tùy chọn nhanh'}
          className={cn(
            'absolute z-40 max-w-[calc(100vw-2rem)] rounded-[16px] border border-edge-default bg-surface-2 p-4 shadow-floating transition-all duration-170 ease-[var(--ds-ease-out-expo)]',
            widthClassName,
            placementClass,
            alignClass,
            isVisible ? 'scale-100 opacity-100' : 'scale-96 opacity-0',
          )}
        >
          {(title || showCloseButton) && (
            <div className="mb-3 flex items-center justify-between gap-2 border-b border-edge-subtle pb-2.5">
              {title ? (
                <h4 className="text-xs sm:text-sm font-bold text-fg-primary">{title}</h4>
              ) : (
                <span />
              )}
              {showCloseButton && (
                <button
                  type="button"
                  aria-label="Đóng khung nổi"
                  onClick={() => setOpen(false)}
                  className="prism-focus-ring inline-flex h-6 w-6 items-center justify-center rounded-[6px] text-fg-tertiary hover:bg-subtle hover:text-fg-primary cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          )}

          <div className="text-xs sm:text-sm text-fg-primary">{children}</div>
        </div>
      )}
    </div>
  );
}
