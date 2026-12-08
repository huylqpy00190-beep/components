import { useState, type ReactNode } from 'react';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Sidebar, type SidebarProps } from './Sidebar';

export interface CollapsibleSidebarProps extends Omit<SidebarProps, 'collapsed'> {
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Render header tùy biến theo trạng thái đang mở rộng hay thu gọn */
  renderHeader?: (collapsed: boolean) => ReactNode;
  /** Render footer tùy biến theo trạng thái đang mở rộng hay thu gọn */
  renderFooter?: (collapsed: boolean) => ReactNode;
}

/**
 * 3. CollapsibleSidebar: Mở rộng trực tiếp từ lõi Sidebar (không trùng lặp logic),
 * bổ sung cơ chế chuyển đổi mượt giữa Thanh đầy đủ (256px) và Icon Rail (72px) kèm Tooltip/Flyout tự động.
 */
export function CollapsibleSidebar({
  collapsed: controlledCollapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  renderHeader,
  renderFooter,
  headerSlot,
  footerSlot,
  className,
  ...sidebarProps
}: CollapsibleSidebarProps) {
  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);
  const isControlled = typeof controlledCollapsed === 'boolean';
  const isCollapsed = isControlled ? controlledCollapsed : internalCollapsed;

  const toggleCollapsed = () => {
    const next = !isCollapsed;
    if (!isControlled) {
      setInternalCollapsed(next);
    }
    onCollapsedChange?.(next);
  };

  const composedHeader = (
    <div
      className={cn(
        'flex w-full items-center',
        isCollapsed ? 'flex-col gap-2' : 'justify-between gap-2',
      )}
    >
      <div className="min-w-0 flex-1">
        {renderHeader ? renderHeader(isCollapsed) : headerSlot}
      </div>
      <button
        type="button"
        aria-expanded={!isCollapsed}
        aria-label={isCollapsed ? 'Mở rộng thanh điều hướng bên' : 'Thu gọn thanh điều hướng bên'}
        title={isCollapsed ? 'Mở rộng Sidebar' : 'Thu gọn thành Rail'}
        onClick={toggleCollapsed}
        className="prism-focus-ring prism-touch-target inline-flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-[8px] border border-edge-subtle bg-subtle/75 text-fg-secondary transition-colors hover:border-edge-strong hover:bg-surface-1 hover:text-fg-primary cursor-pointer"
      >
        {isCollapsed ? (
          <PanelLeftOpen className="h-4 w-4" />
        ) : (
          <PanelLeftClose className="h-4 w-4" />
        )}
      </button>
    </div>
  );

  return (
    <Sidebar
      {...sidebarProps}
      collapsed={isCollapsed}
      headerSlot={composedHeader}
      footerSlot={renderFooter ? renderFooter(isCollapsed) : footerSlot}
      className={className}
    />
  );
}
