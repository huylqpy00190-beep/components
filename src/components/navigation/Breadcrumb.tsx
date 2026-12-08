import { useRef, useState, type ReactNode } from 'react';
import { ChevronRight, Home, MoreHorizontal, Slash } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useClickOutside, useEscapeKey } from '@/hooks/useOverlayTriggers';
import {
  handleSafeNavigation,
  type NavBaseItem,
  type NavigateHandler,
} from './navShared';

export type BreadcrumbSeparator = 'chevron' | 'slash' | 'dot';

export interface BreadcrumbProps {
  items: NavBaseItem[];
  activeKey?: string;
  separator?: BreadcrumbSeparator;
  showHomeIcon?: boolean;
  /** Số mục tối đa hiển thị trước khi tự gom các cấp giữa vào menu '...' (tránh tràn Mobile) */
  maxItems?: number;
  onNavigate?: NavigateHandler<NavBaseItem>;
  className?: string;
}

/**
 * 5. Breadcrumb: Định vị phân cấp trang chuẩn WAI-ARIA (<nav aria-label="Breadcrumb">),
 * thể hiện rõ trang hiện tại (aria-current="page") và tự động gom các cấp giữa thành menu thả xuống khi đường dẫn dài.
 */
export function Breadcrumb({
  items,
  activeKey,
  separator = 'chevron',
  showHomeIcon = true,
  maxItems = 4,
  onNavigate,
  className,
}: BreadcrumbProps) {
  const [overflowOpen, setOverflowOpen] = useState(false);
  const overflowRef = useRef<HTMLLIElement>(null);

  useClickOutside([overflowRef], () => setOverflowOpen(false), overflowOpen);
  useEscapeKey(() => setOverflowOpen(false), overflowOpen);

  if (!items.length) return null;

  const shouldCollapse = maxItems >= 3 && items.length > maxItems;
  const firstItem = items[0];
  const hiddenItems = shouldCollapse ? items.slice(1, items.length - (maxItems - 2)) : [];
  const trailingItems = shouldCollapse ? items.slice(items.length - (maxItems - 2)) : items.slice(1);

  const renderSeparator = () => {
    if (separator === 'slash') {
      return <Slash aria-hidden="true" className="h-3.5 w-3.5 -rotate-12 text-fg-disabled shrink-0" />;
    }
    if (separator === 'dot') {
      return <span aria-hidden="true" className="text-fg-disabled px-0.5 select-none">•</span>;
    }
    return <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-fg-disabled shrink-0" />;
  };

  const renderCrumbItem = (item: NavBaseItem, isLast: boolean, isFirst: boolean): ReactNode => {
    const isCurrent = activeKey ? item.key === activeKey : isLast;

    if (isCurrent) {
      return (
        <span
          aria-current="page"
          className="inline-flex items-center gap-1.5 rounded-[6px] bg-brand-soft/75 px-2 py-1 text-xs sm:text-sm font-semibold text-brand max-w-[180px] sm:max-w-[240px]"
        >
          {isFirst && showHomeIcon && !item.icon ? (
            <Home className="h-3.5 w-3.5 shrink-0" />
          ) : (
            item.icon
          )}
          <span className="truncate">{item.label}</span>
        </span>
      );
    }

    return (
      <a
        href={item.href ?? `#${item.key}`}
        aria-disabled={item.disabled || undefined}
        onClick={(e) => handleSafeNavigation(e, item, onNavigate)}
        className={cn(
          'prism-focus-ring prism-touch-target inline-flex items-center gap-1.5 rounded-[6px] px-1.5 py-1 text-xs sm:text-sm font-medium text-fg-secondary transition-colors hover:bg-subtle hover:text-fg-primary max-w-[140px] sm:max-w-[200px]',
          item.disabled && 'opacity-50 pointer-events-none',
        )}
      >
        {isFirst && showHomeIcon && !item.icon ? (
          <Home className="h-3.5 w-3.5 shrink-0 text-fg-tertiary" />
        ) : (
          item.icon
        )}
        <span className="truncate">{item.label}</span>
      </a>
    );
  };

  return (
    <nav aria-label="Breadcrumb" className={cn('w-full overflow-x-visible', className)}>
      <ol className="flex flex-wrap items-center gap-1">
        <li className="inline-flex items-center">
          {renderCrumbItem(firstItem, items.length === 1, true)}
        </li>

        {/* Collapsed Middle Items Dropdown */}
        {shouldCollapse && hiddenItems.length > 0 && (
          <li ref={overflowRef} className="relative inline-flex items-center gap-1">
            {renderSeparator()}
            <button
              type="button"
              aria-label={`Xem ${hiddenItems.length} cấp đường dẫn trung gian`}
              aria-expanded={overflowOpen}
              aria-haspopup="menu"
              onClick={() => setOverflowOpen((prev) => !prev)}
              className="prism-focus-ring prism-touch-target inline-flex h-7 w-7 items-center justify-center rounded-[6px] border border-edge-subtle bg-surface-1 text-fg-secondary transition-colors hover:border-edge-strong hover:text-fg-primary cursor-pointer"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>

            {overflowOpen && (
              <div
                role="menu"
                className="absolute top-full left-2 z-40 mt-1.5 min-w-[180px] rounded-[12px] border border-edge-default bg-surface-2 p-1.5 shadow-floating"
              >
                {hiddenItems.map((hidden) => (
                  <a
                    key={hidden.key}
                    role="menuitem"
                    href={hidden.href ?? `#${hidden.key}`}
                    onClick={(e) => {
                      handleSafeNavigation(e, hidden, onNavigate);
                      setOverflowOpen(false);
                    }}
                    className="prism-focus-ring flex items-center gap-2 rounded-[8px] px-3 py-2 text-xs font-medium text-fg-secondary transition-colors hover:bg-subtle hover:text-fg-primary"
                  >
                    {hidden.icon}
                    <span className="truncate">{hidden.label}</span>
                  </a>
                ))}
              </div>
            )}
          </li>
        )}

        {trailingItems.map((item, idx) => {
          const isLast = idx === trailingItems.length - 1;
          return (
            <li key={item.key} className="inline-flex items-center gap-1 min-w-0">
              {renderSeparator()}
              {renderCrumbItem(item, isLast, false)}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
