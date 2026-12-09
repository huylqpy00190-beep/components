import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface TabItem {
  key: string;
  label: string;
  icon?: ReactNode;
  badge?: string | number;
  disabled?: boolean;
  content?: ReactNode;
}

export type TabsVariant = 'underline' | 'pills' | 'lifted';

export interface TabsProps {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (key: string) => void;
  variant?: TabsVariant;
  fullWidth?: boolean;
  ariaLabel?: string;
  className?: string;
  panelClassName?: string;
}

/**
 * 6. Tabs: Điều hướng chuyển khung nội dung chuẩn WAI-ARIA (tablist / tab / tabpanel),
 * hỗ trợ 3 ngôn ngữ thiết kế (Underline, Segmented Pills, Lifted Cards) và đầy đủ phím ← → Home End.
 */
export function Tabs({
  items,
  value: controlledValue,
  defaultValue,
  onChange,
  variant = 'underline',
  fullWidth = false,
  ariaLabel = 'Các thẻ nội dung',
  className,
  panelClassName,
}: TabsProps) {
  const baseId = useId();
  const firstEnabled = items.find((t) => !t.disabled)?.key ?? items[0]?.key ?? '';
  const [internalKey, setInternalKey] = useState<string>(defaultValue ?? firstEnabled);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeKey = controlledValue !== undefined ? controlledValue : internalKey;
  const activeTab = items.find((t) => t.key === activeKey) ?? items[0];

  const selectTab = (key: string) => {
    if (controlledValue === undefined) {
      setInternalKey(key);
    }
    onChange?.(key);
  };

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLButtonElement>) => {
    const enabledIndices = items
      .map((item, idx) => (item.disabled ? -1 : idx))
      .filter((idx) => idx !== -1);
    if (!enabledIndices.length) return;

    const pos = enabledIndices.indexOf(index);
    let targetIdx: number | null = null;

    if (event.key === 'ArrowRight') {
      targetIdx = enabledIndices[(pos + 1) % enabledIndices.length];
    } else if (event.key === 'ArrowLeft') {
      targetIdx = enabledIndices[(pos - 1 + enabledIndices.length) % enabledIndices.length];
    } else if (event.key === 'Home') {
      targetIdx = enabledIndices[0];
    } else if (event.key === 'End') {
      targetIdx = enabledIndices[enabledIndices.length - 1];
    }

    if (targetIdx !== null) {
      event.preventDefault();
      const targetItem = items[targetIdx];
      tabRefs.current[targetIdx]?.focus();
      selectTab(targetItem.key);
    }
  };

  return (
    <div className={cn('w-full min-w-0 max-w-full space-y-4', className)}>
      {/* Scrollable Tablist Wrapper for narrow Mobile screens */}
      <div className="w-full max-w-full overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div
          role="tablist"
          aria-label={ariaLabel}
          className={cn(
            'inline-flex min-w-max items-center',
            fullWidth && 'flex w-full',
            variant === 'underline' && 'w-full border-b border-edge-subtle gap-1 sm:gap-2',
            variant === 'pills' &&
              'rounded-[12px] border border-edge-subtle bg-subtle p-1 gap-1',
            variant === 'lifted' && 'w-full border-b border-edge-default gap-1.5 px-1',
          )}
        >
          {items.map((item, idx) => {
            const isActive = item.key === activeKey;
            const tabId = `${baseId}-tab-${item.key}`;
            const panelId = `${baseId}-panel-${item.key}`;

            return (
              <button
                key={item.key}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={tabId}
                role="tab"
                type="button"
                tabIndex={isActive ? 0 : -1}
                aria-selected={isActive}
                aria-controls={item.content ? panelId : undefined}
                disabled={item.disabled}
                onClick={() => selectTab(item.key)}
                onKeyDown={(e) => handleKeyDown(idx, e)}
                className={cn(
                  'prism-focus-ring prism-touch-target relative inline-flex items-center justify-center gap-2 whitespace-nowrap text-xs sm:text-sm font-semibold transition-all duration-150 select-none cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed',
                  fullWidth && 'flex-1',
                  variant === 'underline' && [
                    'px-3.5 py-2.5 -mb-px border-b-2',
                    isActive
                      ? 'border-brand text-brand'
                      : 'border-transparent text-fg-secondary hover:text-fg-primary hover:border-edge-strong',
                  ],
                  variant === 'pills' && [
                    'rounded-[8px] px-3.5 py-2',
                    isActive
                      ? 'bg-surface-1 text-brand shadow-tactile ring-1 ring-edge-subtle'
                      : 'text-fg-secondary hover:text-fg-primary hover:bg-surface-1/50',
                  ],
                  variant === 'lifted' && [
                    'rounded-t-[10px] px-4 py-2.5 -mb-px border',
                    isActive
                      ? 'border-edge-default border-b-surface-1 bg-surface-1 text-brand'
                      : 'border-transparent bg-subtle/60 text-fg-secondary hover:bg-subtle hover:text-fg-primary',
                  ],
                )}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span
                    className={cn(
                      'prism-nums rounded-full px-2 py-0.5 text-[11px] font-mono leading-none',
                      isActive
                        ? 'bg-brand-soft text-brand font-bold'
                        : 'bg-subtle text-fg-tertiary',
                    )}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Associated TabPanel when content is supplied */}
      {activeTab?.content !== undefined && (
        <div
          key={activeTab.key}
          id={`${baseId}-panel-${activeTab.key}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeTab.key}`}
          tabIndex={0}
          className={cn(
            'prism-focus-ring prism-pop-enter rounded-[var(--ds-radius-lg)]',
            panelClassName,
          )}
        >
          {activeTab.content}
        </div>
      )}
    </div>
  );
}
