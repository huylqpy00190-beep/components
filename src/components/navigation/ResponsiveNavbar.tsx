import { useRef, useState, type ReactNode } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useClickOutside, useEscapeKey } from '@/hooks/useOverlayTriggers';
import {
  handleSafeNavigation,
  type NavBaseItem,
  type NavigateHandler,
} from './navShared';

export interface NavbarItem extends NavBaseItem {
  children?: NavBaseItem[];
}

export interface ResponsiveNavbarProps {
  brand: ReactNode;
  items: NavbarItem[];
  activeKey?: string;
  onNavigate?: NavigateHandler<NavBaseItem>;
  /** Khu vực gắn Search, Theme, Avatar hoặc nút CTA bên phải */
  actionsSlot?: ReactNode;
  /** Ghim thanh điều hướng ở đỉnh khung chứa mà vẫn chiếm chiều cao thực (không đè che nội dung) */
  sticky?: boolean;
  variant?: 'surface' | 'glass';
  className?: string;
}

/**
 * 1. ResponsiveNavbar: Thanh điều hướng đỉnh thích ứng Desktop & Mobile,
 * tích hợp Dropdown thực tế cho mục có menu con và ngăn Mobile Menu đóng mở mượt mà.
 */
export function ResponsiveNavbar({
  brand,
  items,
  activeKey,
  onNavigate,
  actionsSlot,
  sticky = false,
  variant = 'surface',
  className,
}: ResponsiveNavbarProps) {
  const [openDropdownKey, setOpenDropdownKey] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpandedKey, setMobileExpandedKey] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useClickOutside(
    [navRef],
    () => {
      setOpenDropdownKey(null);
      setMobileOpen(false);
    },
    Boolean(openDropdownKey) || mobileOpen,
  );

  useEscapeKey(() => {
    setOpenDropdownKey(null);
    setMobileOpen(false);
  }, Boolean(openDropdownKey) || mobileOpen);

  const isParentActive = (item: NavbarItem): boolean =>
    item.key === activeKey || Boolean(item.children?.some((child) => child.key === activeKey));

  return (
    <header
      ref={navRef}
      className={cn(
        'relative w-full border-b border-edge-subtle transition-colors',
        sticky && 'sticky top-0 z-30',
        variant === 'glass' ? 'prism-glass' : 'bg-surface-1',
        className,
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand */}
        <div className="flex shrink-0 items-center">{brand}</div>

        {/* Desktop Primary Navigation */}
        <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center gap-1">
          {items.map((item) => {
            const active = isParentActive(item);
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const dropdownOpen = openDropdownKey === item.key;

            if (hasChildren) {
              return (
                <div key={item.key} className="relative">
                  <button
                    type="button"
                    disabled={item.disabled}
                    aria-haspopup="menu"
                    aria-expanded={dropdownOpen}
                    onClick={() =>
                      setOpenDropdownKey((prev) => (prev === item.key ? null : item.key))
                    }
                    className={cn(
                      'prism-focus-ring inline-flex items-center gap-1.5 rounded-[9px] px-3.5 py-2 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-45',
                      active
                        ? 'bg-brand-soft text-brand'
                        : 'text-fg-secondary hover:bg-subtle hover:text-fg-primary',
                    )}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                    <ChevronDown
                      className={cn(
                        'h-3.5 w-3.5 transition-transform duration-200',
                        dropdownOpen && 'rotate-180',
                      )}
                    />
                  </button>

                  {dropdownOpen && (
                    <div
                      role="menu"
                      className="absolute top-full left-0 z-40 mt-2 w-60 rounded-[14px] border border-edge-default bg-surface-2 p-1.5 shadow-floating"
                    >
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
                              setOpenDropdownKey(null);
                            }}
                            className={cn(
                              'prism-focus-ring flex items-start gap-2.5 rounded-[9px] px-3 py-2 text-xs sm:text-sm transition-colors',
                              childActive
                                ? 'bg-brand-soft text-brand font-semibold'
                                : 'text-fg-primary hover:bg-subtle font-medium',
                            )}
                          >
                            {child.icon && (
                              <span className="mt-0.5 shrink-0 text-brand">{child.icon}</span>
                            )}
                            <span className="min-w-0 flex-1">
                              <span className="block truncate">{child.label}</span>
                              {child.description && (
                                <span className="block text-[11px] font-normal text-fg-tertiary line-clamp-1">
                                  {child.description}
                                </span>
                              )}
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={item.key}
                href={item.href ?? `#${item.key}`}
                aria-current={active ? 'page' : undefined}
                aria-disabled={item.disabled || undefined}
                onClick={(e) => {
                  handleSafeNavigation(e, item, onNavigate);
                  setOpenDropdownKey(null);
                }}
                className={cn(
                  'prism-focus-ring relative inline-flex items-center gap-1.5 rounded-[9px] px-3.5 py-2 text-sm font-semibold transition-colors',
                  item.disabled && 'opacity-45 pointer-events-none',
                  active
                    ? 'bg-brand-soft text-brand'
                    : 'text-fg-secondary hover:bg-subtle hover:text-fg-primary',
                )}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span className="prism-nums rounded-full bg-brand px-1.5 py-0.5 text-[10px] font-bold leading-none text-on-brand">
                    {item.badge}
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Utility Actions + Mobile Menu Button */}
        <div className="flex items-center gap-2">
          {actionsSlot && <div className="hidden sm:flex items-center gap-2">{actionsSlot}</div>}

          <button
            type="button"
            aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="prism-focus-ring prism-touch-target inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-edge-default bg-surface-1 text-fg-primary transition-colors hover:bg-subtle lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Panel */}
      {mobileOpen && (
        <nav
          aria-label="Menu điều hướng di động"
          className="border-t border-edge-subtle bg-surface-1 px-4 py-3 shadow-raised lg:hidden space-y-1"
        >
          {items.map((item) => {
            const active = isParentActive(item);
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const expanded = mobileExpandedKey === item.key;

            if (hasChildren) {
              return (
                <div key={item.key} className="space-y-1">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() =>
                      setMobileExpandedKey((prev) => (prev === item.key ? null : item.key))
                    }
                    className={cn(
                      'prism-focus-ring flex w-full items-center justify-between rounded-[10px] px-3.5 py-2.5 text-left text-sm font-semibold transition-colors cursor-pointer',
                      active ? 'bg-brand-soft text-brand' : 'text-fg-primary hover:bg-subtle',
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.icon}
                      <span>{item.label}</span>
                    </span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 transition-transform duration-200',
                        expanded && 'rotate-180',
                      )}
                    />
                  </button>

                  {expanded && (
                    <div className="ml-4 space-y-1 border-l-2 border-edge-subtle pl-3">
                      {item.children!.map((child) => {
                        const childActive = child.key === activeKey;
                        return (
                          <a
                            key={child.key}
                            href={child.href ?? `#${child.key}`}
                            aria-current={childActive ? 'page' : undefined}
                            onClick={(e) => {
                              handleSafeNavigation(e, child, onNavigate);
                              setMobileOpen(false);
                            }}
                            className={cn(
                              'prism-focus-ring flex items-center gap-2 rounded-[8px] px-3 py-2 text-sm transition-colors',
                              childActive
                                ? 'bg-brand-soft text-brand font-semibold'
                                : 'text-fg-secondary hover:bg-subtle hover:text-fg-primary',
                            )}
                          >
                            {child.icon}
                            <span>{child.label}</span>
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={item.key}
                href={item.href ?? `#${item.key}`}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => {
                  handleSafeNavigation(e, item, onNavigate);
                  setMobileOpen(false);
                }}
                className={cn(
                  'prism-focus-ring flex items-center justify-between rounded-[10px] px-3.5 py-2.5 text-sm font-semibold transition-colors',
                  active
                    ? 'bg-brand-soft text-brand'
                    : 'text-fg-secondary hover:bg-subtle hover:text-fg-primary',
                )}
              >
                <span className="flex items-center gap-2.5">
                  {item.icon}
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && (
                  <span className="prism-nums rounded-full bg-brand-soft px-2 py-0.5 text-xs font-bold text-brand">
                    {item.badge}
                  </span>
                )}
              </a>
            );
          })}

          {actionsSlot && (
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-edge-subtle pt-3 sm:hidden">
              {actionsSlot}
            </div>
          )}
        </nav>
      )}
    </header>
  );
}
