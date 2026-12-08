import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useClickOutside, useEscapeKey } from '@/hooks/useOverlayTriggers';
import {
  handleSafeNavigation,
  type NavBaseItem,
  type NavigateHandler,
} from './navShared';

export interface DropdownNavItem extends NavBaseItem {
  shortcut?: string;
  danger?: boolean;
}

export interface DropdownNavGroup {
  id: string;
  title?: string;
  items: DropdownNavItem[];
}

export interface DropdownNavigationProps {
  label?: string;
  icon?: ReactNode;
  /** Phần tử kích hoạt tùy chỉnh (ví dụ Avatar người dùng); nếu không truyền sẽ dùng nút chuẩn */
  trigger?: ReactNode;
  groups: DropdownNavGroup[];
  activeKey?: string;
  align?: 'start' | 'center' | 'end';
  onNavigate?: NavigateHandler<DropdownNavItem>;
  className?: string;
}

/**
 * 8. DropdownNavigation: Menu thả xuống phân nhóm hoạt động thực tế,
 * hiển thị dấu tick cho trang hiện tại (aria-current="page"), hỗ trợ đầy đủ phím ↑ ↓ Home End Esc.
 */
export function DropdownNavigation({
  label = 'Điều hướng',
  icon,
  trigger,
  groups,
  activeKey,
  align = 'start',
  onNavigate,
  className,
}: DropdownNavigationProps) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerBtnRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  useClickOutside([containerRef], () => setOpen(false), open);
  useEscapeKey(() => {
    setOpen(false);
    triggerBtnRef.current?.focus();
  }, open);

  const flatItems = groups.flatMap((g) => g.items);

  const focusItemAt = (targetIdx: number) => {
    const el = itemRefs.current[targetIdx];
    el?.focus();
  };

  const handleMenuKeyDown = (index: number, event: KeyboardEvent<HTMLAnchorElement>) => {
    const enabled = flatItems
      .map((it, idx) => (it.disabled ? -1 : idx))
      .filter((idx) => idx !== -1);
    if (!enabled.length) return;

    const currentPos = enabled.indexOf(index);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      focusItemAt(enabled[(currentPos + 1) % enabled.length]);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      focusItemAt(enabled[(currentPos - 1 + enabled.length) % enabled.length]);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusItemAt(enabled[0]);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusItemAt(enabled[enabled.length - 1]);
    }
  };

  const handleTriggerKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setOpen(true);
      window.setTimeout(() => {
        const firstEnabled = flatItems.findIndex((it) => !it.disabled);
        if (firstEnabled >= 0) focusItemAt(firstEnabled);
      }, 10);
    }
  };

  const alignClasses =
    align === 'end'
      ? 'right-0'
      : align === 'center'
        ? 'left-1/2 -translate-x-1/2'
        : 'left-0';

  let runningIndex = -1;

  return (
    <div ref={containerRef} className={cn('relative inline-block text-left', className)}>
      <button
        ref={triggerBtnRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
        className={cn(
          'prism-focus-ring prism-touch-target inline-flex items-center gap-2 rounded-[10px] transition-all duration-150 cursor-pointer',
          trigger
            ? 'p-0.5'
            : cn(
                'h-10 border px-3.5 text-sm font-semibold shadow-tactile',
                open
                  ? 'border-brand bg-brand-soft/60 text-brand'
                  : 'border-edge-default bg-surface-1 text-fg-primary hover:border-edge-strong hover:bg-surface-3',
              ),
        )}
      >
        {trigger ?? (
          <>
            {icon}
            <span>{label}</span>
            <ChevronDown
              className={cn(
                'h-4 w-4 text-fg-tertiary transition-transform duration-200',
                open && 'rotate-180 text-brand',
              )}
            />
          </>
        )}
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label={label}
          className={cn(
            'absolute top-full z-40 mt-2 w-64 max-w-[calc(100vw-2rem)] divide-y divide-edge-subtle rounded-[14px] border border-edge-default bg-surface-2 p-1.5 shadow-floating',
            alignClasses,
          )}
        >
          {groups.map((group) => (
            <div key={group.id} className="py-1 first:pt-0 last:pb-0">
              {group.title && (
                <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-fg-tertiary">
                  {group.title}
                </p>
              )}
              {group.items.map((item) => {
                runningIndex += 1;
                const currentIdx = runningIndex;
                const isActive = activeKey === item.key;

                return (
                  <a
                    key={item.key}
                    ref={(el) => {
                      itemRefs.current[currentIdx] = el;
                    }}
                    role="menuitem"
                    href={item.href ?? `#${item.key}`}
                    tabIndex={item.disabled ? -1 : 0}
                    aria-disabled={item.disabled || undefined}
                    aria-current={isActive ? 'page' : undefined}
                    onKeyDown={(e) => handleMenuKeyDown(currentIdx, e)}
                    onClick={(e) => {
                      handleSafeNavigation(e, item, onNavigate);
                      if (!item.disabled) setOpen(false);
                    }}
                    className={cn(
                      'prism-focus-ring flex items-center justify-between gap-2 rounded-[9px] px-3 py-2 text-xs sm:text-sm transition-colors',
                      item.disabled && 'opacity-45 pointer-events-none',
                      item.danger
                        ? 'text-danger hover:bg-danger-soft font-medium'
                        : isActive
                          ? 'bg-brand-soft text-brand font-semibold'
                          : 'text-fg-primary hover:bg-subtle font-medium',
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      {item.icon && (
                        <span
                          className={cn(
                            'shrink-0',
                            item.danger
                              ? 'text-danger'
                              : isActive
                                ? 'text-brand'
                                : 'text-fg-tertiary',
                          )}
                        >
                          {item.icon}
                        </span>
                      )}
                      <span className="min-w-0">
                        <span className="block truncate">{item.label}</span>
                        {item.description && (
                          <span className="block text-[11px] font-normal text-fg-tertiary truncate">
                            {item.description}
                          </span>
                        )}
                      </span>
                    </span>

                    <span className="flex shrink-0 items-center gap-1.5">
                      {item.badge !== undefined && (
                        <span className="prism-nums rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-bold text-brand">
                          {item.badge}
                        </span>
                      )}
                      {item.shortcut && (
                        <kbd className="rounded border border-edge-subtle bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-fg-tertiary">
                          {item.shortcut}
                        </kbd>
                      )}
                      {isActive && <Check className="h-3.5 w-3.5 text-brand" />}
                    </span>
                  </a>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
