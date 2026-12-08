import { useRef, useState, type ReactNode } from 'react';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useClickOutside, useEscapeKey } from '@/hooks/useOverlayTriggers';
import {
  handleSafeNavigation,
  type NavBaseItem,
  type NavigateHandler,
} from './navShared';

export interface SidebarNavItem extends NavBaseItem {
  children?: NavBaseItem[];
}

export interface SidebarSection {
  id: string;
  title?: string;
  items: SidebarNavItem[];
}

export interface SidebarProps {
  sections: SidebarSection[];
  activeKey?: string;
  onNavigate?: NavigateHandler<NavBaseItem>;
  headerSlot?: ReactNode;
  footerSlot?: ReactNode;
  /** Chế độ thu gọn thành thanh Icon Rail 72px (được điều khiển trực tiếp bởi CollapsibleSidebar) */
  collapsed?: boolean;
  ariaLabel?: string;
  className?: string;
}

/**
 * 2. Sidebar (Shared Core Tree Engine): Điều hướng dọc phân nhóm sâu với nhánh con đóng mở mượt,
 * vạch chỉ báo trang hiện tại sắc nét và hỗ trợ chế độ Rail 72px cho CollapsibleSidebar.
 */
export function Sidebar({
  sections,
  activeKey,
  onNavigate,
  headerSlot,
  footerSlot,
  collapsed = false,
  ariaLabel = 'Điều hướng thanh bên',
  className,
}: SidebarProps) {
  // Tự mở sẵn nhánh cha nào đang chứa trang activeKey
  const [expandedKeys, setExpandedKeys] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const sec of sections) {
      for (const item of sec.items) {
        if (item.children?.some((c) => c.key === activeKey)) {
          initial[item.key] = true;
        }
      }
    }
    return initial;
  });

  // Popover flyout cho mục có nhánh con khi đang ở chế độ collapsed
  const [flyoutKey, setFlyoutKey] = useState<string | null>(null);
  const sidebarRef = useRef<HTMLElement>(null);

  useClickOutside([sidebarRef], () => setFlyoutKey(null), Boolean(flyoutKey));
  useEscapeKey(() => setFlyoutKey(null), Boolean(flyoutKey));

  const toggleExpand = (key: string) => {
    setExpandedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <aside
      ref={sidebarRef}
      aria-label={ariaLabel}
      className={cn(
        'flex flex-col justify-between border-r border-edge-subtle bg-surface-1 transition-[width] duration-300 ease-[var(--ds-ease-out-expo)]',
        collapsed ? 'w-[72px]' : 'w-64',
        className,
      )}
    >
      <div className="flex-1 space-y-5 p-3">
        {headerSlot && (
          <div
            className={cn(
              'border-b border-edge-subtle pb-3',
              collapsed && 'flex justify-center',
            )}
          >
            {headerSlot}
          </div>
        )}

        <nav aria-label={ariaLabel} className="space-y-5">
          {sections.map((section) => (
            <div key={section.id} className="space-y-1">
              {section.title && !collapsed && (
                <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-fg-tertiary truncate">
                  {section.title}
                </p>
              )}
              {section.title && collapsed && (
                <div aria-hidden="true" className="mx-auto my-1 h-px w-6 bg-edge-subtle" />
              )}

              {section.items.map((item) => {
                const hasChildren = Boolean(item.children && item.children.length > 0);
                const hasActiveChild = Boolean(
                  item.children?.some((child) => child.key === activeKey),
                );
                const isDirectActive = item.key === activeKey;
                const isHighlighted = isDirectActive || hasActiveChild;
                const isExpanded = Boolean(expandedKeys[item.key]);
                const isFlyoutOpen = collapsed && flyoutKey === item.key;

                if (hasChildren) {
                  return (
                    <div key={item.key} className="relative">
                      <button
                        type="button"
                        disabled={item.disabled}
                        aria-expanded={collapsed ? isFlyoutOpen : isExpanded}
                        aria-label={collapsed ? item.label : undefined}
                        onClick={() => {
                          if (collapsed) {
                            setFlyoutKey((prev) => (prev === item.key ? null : item.key));
                          } else {
                            toggleExpand(item.key);
                          }
                        }}
                        className={cn(
                          'group/sitem prism-focus-ring prism-touch-target relative flex w-full items-center rounded-[10px] py-2.5 text-sm font-medium transition-colors cursor-pointer disabled:opacity-45',
                          collapsed ? 'justify-center px-2' : 'justify-between px-3',
                          isHighlighted
                            ? 'bg-brand-soft text-brand font-semibold'
                            : 'text-fg-secondary hover:bg-subtle hover:text-fg-primary',
                        )}
                      >
                        {isHighlighted && (
                          <span
                            aria-hidden="true"
                            className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-brand"
                          />
                        )}

                        <span className="flex min-w-0 items-center gap-2.5">
                          {item.icon && <span className="shrink-0">{item.icon}</span>}
                          {!collapsed && <span className="truncate">{item.label}</span>}
                        </span>

                        {!collapsed && (
                          <ChevronRight
                            className={cn(
                              'h-4 w-4 shrink-0 text-fg-tertiary transition-transform duration-200',
                              isExpanded && 'rotate-90 text-brand',
                            )}
                          />
                        )}

                        {/* Hover Tooltip when collapsed and flyout closed */}
                        {collapsed && !isFlyoutOpen && (
                          <span
                            role="tooltip"
                            className="pointer-events-none invisible absolute left-full z-40 ml-2.5 rounded-[7px] bg-fg-primary px-2.5 py-1 text-xs font-medium whitespace-nowrap text-canvas opacity-0 shadow-floating transition-opacity duration-150 group-hover/sitem:visible group-hover/sitem:opacity-100"
                          >
                            {item.label}
                          </span>
                        )}
                      </button>

                      {/* Expanded Nested Branch (Normal Mode) */}
                      {!collapsed && isExpanded && (
                        <div className="mt-1 ml-5 space-y-1 border-l border-edge-default pl-3">
                          {item.children!.map((child) => {
                            const childActive = child.key === activeKey;
                            return (
                              <a
                                key={child.key}
                                href={child.href ?? `#${child.key}`}
                                aria-current={childActive ? 'page' : undefined}
                                onClick={(e) => handleSafeNavigation(e, child, onNavigate)}
                                className={cn(
                                  'prism-focus-ring flex items-center justify-between rounded-[8px] px-2.5 py-1.5 text-xs sm:text-sm transition-colors',
                                  childActive
                                    ? 'bg-brand-soft/80 text-brand font-semibold'
                                    : 'text-fg-secondary hover:bg-subtle hover:text-fg-primary',
                                )}
                              >
                                <span className="truncate">{child.label}</span>
                                {child.badge !== undefined && (
                                  <span className="prism-nums rounded-full bg-subtle px-1.5 py-0.5 text-[10px] font-mono text-fg-tertiary">
                                    {child.badge}
                                  </span>
                                )}
                              </a>
                            );
                          })}
                        </div>
                      )}

                      {/* Floating Submenu Popover (Collapsed Rail Mode) */}
                      {isFlyoutOpen && (
                        <div
                          role="menu"
                          aria-label={item.label}
                          className="absolute top-0 left-full z-40 ml-2.5 w-52 rounded-[12px] border border-edge-default bg-surface-2 p-1.5 shadow-floating"
                        >
                          <p className="border-b border-edge-subtle px-2.5 py-1.5 text-xs font-bold text-fg-primary">
                            {item.label}
                          </p>
                          <div className="mt-1 space-y-0.5">
                            {item.children!.map((child) => {
                              const childActive = child.key === activeKey;
                              return (
                                <a
                                  key={child.key}
                                  role="menuitem"
                                  href={child.href ?? `#${child.key}`}
                                  aria-current={childActive ? 'page' : undefined}
                                  onClick={(e) => {
                                    handleSafeNavigation(e, child, onNavigate);
                                    setFlyoutKey(null);
                                  }}
                                  className={cn(
                                    'prism-focus-ring flex items-center justify-between rounded-[8px] px-2.5 py-2 text-xs font-medium transition-colors',
                                    childActive
                                      ? 'bg-brand-soft text-brand font-semibold'
                                      : 'text-fg-secondary hover:bg-subtle hover:text-fg-primary',
                                  )}
                                >
                                  <span className="truncate">{child.label}</span>
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                // Direct Leaf Item
                return (
                  <a
                    key={item.key}
                    href={item.href ?? `#${item.key}`}
                    aria-current={isDirectActive ? 'page' : undefined}
                    aria-label={collapsed ? item.label : undefined}
                    aria-disabled={item.disabled || undefined}
                    onClick={(e) => {
                      handleSafeNavigation(e, item, onNavigate);
                      setFlyoutKey(null);
                    }}
                    className={cn(
                      'group/sitem prism-focus-ring prism-touch-target relative flex items-center rounded-[10px] py-2.5 text-sm transition-colors',
                      collapsed ? 'justify-center px-2' : 'justify-between px-3',
                      item.disabled && 'opacity-45 pointer-events-none',
                      isDirectActive
                        ? 'bg-brand-soft text-brand font-semibold'
                        : 'text-fg-secondary hover:bg-subtle hover:text-fg-primary font-medium',
                    )}
                  >
                    {isDirectActive && (
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-brand"
                      />
                    )}

                    <span className="flex min-w-0 items-center gap-2.5">
                      {item.icon && <span className="shrink-0">{item.icon}</span>}
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </span>

                    {!collapsed && item.badge !== undefined && (
                      <span
                        className={cn(
                          'prism-nums ml-2 rounded-full px-2 py-0.5 text-[11px] font-mono leading-none',
                          isDirectActive
                            ? 'bg-brand text-on-brand font-bold'
                            : 'bg-subtle text-fg-tertiary',
                        )}
                      >
                        {item.badge}
                      </span>
                    )}

                    {collapsed && item.badge !== undefined && (
                      <span
                        aria-hidden="true"
                        className="absolute right-2 top-2 h-2 w-2 rounded-full bg-brand ring-2 ring-surface-1"
                      />
                    )}

                    {collapsed && (
                      <span
                        role="tooltip"
                        className="pointer-events-none invisible absolute left-full z-40 ml-2.5 rounded-[7px] bg-fg-primary px-2.5 py-1 text-xs font-medium whitespace-nowrap text-canvas opacity-0 shadow-floating transition-opacity duration-150 group-hover/sitem:visible group-hover/sitem:opacity-100 group-focus-visible/sitem:visible group-focus-visible/sitem:opacity-100"
                      >
                        {item.label}
                        {item.badge !== undefined ? ` (${item.badge})` : ''}
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      {footerSlot && (
        <div
          className={cn(
            'border-t border-edge-subtle p-3',
            collapsed && 'flex justify-center',
          )}
        >
          {footerSlot}
        </div>
      )}
    </aside>
  );
}
