import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { DashboardCard } from '@/components/cards';
import { HoverAnimation } from '@/components/visual';

export type QuickActionTone = 'brand' | 'success' | 'info' | 'warning';

export interface QuickActionItem {
  id: string;
  label: string;
  description?: string;
  icon: ReactNode;
  shortcut?: string;
  tone?: QuickActionTone;
  disabled?: boolean;
  onClick: () => void;
}

export interface QuickActionsProps {
  title?: string;
  subtitle?: string;
  actions: QuickActionItem[];
  columns?: 2 | 4;
  className?: string;
}

const TONE_ICON_STYLES: Record<QuickActionTone, string> = {
  brand: 'bg-brand-soft text-brand border-brand-border',
  success: 'bg-success-soft text-success-fg border-success-border',
  info: 'bg-info-soft text-info-fg border-info-border',
  warning: 'bg-warning-soft text-warning-fg border-warning-border',
};

/**
 * 8. QuickActions: Bảng phím tắt nghiệp vụ xúc giác (Tactile Command Tiles),
 * kết hợp HoverAnimation và phím tắt gợi ý giúp kích hoạt tác vụ thường xuyên bằng 1 cú nhấp.
 */
export function QuickActions({
  title = 'Thao tác Nhanh',
  subtitle = 'Kích hoạt nhanh các nghiệp vụ vận hành thường dùng',
  actions,
  columns = 2,
  className,
}: QuickActionsProps) {
  return (
    <DashboardCard title={title} subtitle={subtitle} className={className}>
      <div
        className={cn(
          'grid gap-3',
          columns === 4 ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2',
        )}
      >
        {actions.map((act) => {
          const tone = act.tone ?? 'brand';
          return (
            <HoverAnimation key={act.id} preset="lift" disabled={act.disabled}>
              <button
                type="button"
                disabled={act.disabled}
                onClick={act.onClick}
                className="prism-focus-ring prism-touch-target flex h-full w-full flex-col justify-between gap-2.5 rounded-[14px] border border-edge-subtle bg-subtle/45 p-3.5 text-left transition-colors hover:border-brand/55 hover:bg-surface-1 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    className={cn(
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border',
                      TONE_ICON_STYLES[tone],
                    )}
                  >
                    {act.icon}
                  </span>
                  {act.shortcut && (
                    <kbd className="rounded border border-edge-subtle bg-surface-1 px-1.5 py-0.5 font-mono text-[10px] font-medium text-fg-tertiary">
                      {act.shortcut}
                    </kbd>
                  )}
                </div>

                <div className="min-w-0">
                  <span className="block text-xs sm:text-sm font-bold text-fg-primary truncate">
                    {act.label}
                  </span>
                  {act.description && (
                    <span className="mt-0.5 block text-[11px] text-fg-secondary line-clamp-1">
                      {act.description}
                    </span>
                  )}
                </div>
              </button>
            </HoverAnimation>
          );
        })}
      </div>
    </DashboardCard>
  );
}
