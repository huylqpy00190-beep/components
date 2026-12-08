import { useId, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useEscapeKey } from '@/hooks/useOverlayTriggers';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps {
  content: ReactNode;
  shortcut?: string;
  placement?: TooltipPlacement;
  delayMs?: number;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}

const PLACEMENT_CLASSES: Record<TooltipPlacement, string> = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2',
};

const ARROW_CLASSES: Record<TooltipPlacement, string> = {
  top: 'top-full left-1/2 -translate-x-1/2 -mt-1 border-t-fg-primary border-x-transparent border-b-transparent',
  bottom: 'bottom-full left-1/2 -translate-x-1/2 -mb-1 border-b-fg-primary border-x-transparent border-t-transparent',
  left: 'left-full top-1/2 -translate-y-1/2 -ml-1 border-l-fg-primary border-y-transparent border-r-transparent',
  right: 'right-full top-1/2 -translate-y-1/2 -mr-1 border-r-fg-primary border-y-transparent border-l-transparent',
};

/**
 * 6. Tooltip: Gợi ý vi mô không chặn thao tác chuột (pointer-events-none),
 * hỗ trợ độ trễ chống nháy (delayMs), phím tắt đính kèm, focus bàn phím và tắt nhanh bằng phím Esc.
 */
export function Tooltip({
  content,
  shortcut,
  placement = 'top',
  delayMs = 180,
  disabled = false,
  className,
  children,
}: TooltipProps) {
  const tooltipId = useId();
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<number | null>(null);

  const show = () => {
    if (disabled) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setVisible(true), delayMs);
  };

  const hide = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setVisible(false);
  };

  useEscapeKey(hide, visible);

  return (
    <span
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
      aria-describedby={visible ? tooltipId : undefined}
      className={cn('relative inline-flex', className)}
    >
      {children}

      {visible && !disabled && (
        <span
          id={tooltipId}
          role="tooltip"
          className={cn(
            'pointer-events-none absolute z-40 inline-flex max-w-xs items-center gap-1.5 rounded-[8px] bg-fg-primary px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-canvas shadow-floating',
            PLACEMENT_CLASSES[placement],
          )}
        >
          <span>{content}</span>
          {shortcut && (
            <kbd className="rounded bg-white/20 px-1.5 py-0.2 font-mono text-[10px] font-semibold">
              {shortcut}
            </kbd>
          )}
          <span
            aria-hidden="true"
            className={cn('absolute h-0 w-0 border-4', ARROW_CLASSES[placement])}
          />
        </span>
      )}
    </span>
  );
}
