import { useState, type ReactNode } from 'react';
import { AlertTriangle, Check, ChevronDown, CircleDot, Clock } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Badge, type BadgeIntent } from './Badge';

export type TimelineStepStatus = 'completed' | 'current' | 'upcoming' | 'warning';

export interface TimelineItem {
  id: string;
  title: string;
  timestamp: string;
  description?: string;
  status?: TimelineStepStatus;
  tag?: string;
  tagIntent?: BadgeIntent;
  icon?: ReactNode;
  /** Nội dung chi tiết có thể bấm mở rộng / thu gọn */
  details?: ReactNode;
}

export interface TimelineProps {
  items: TimelineItem[];
  /** 'left': 1 trục chuẩn; 'alternating': So le trái-phải trên Desktop, tự thu về 1 trục trên Mobile */
  layout?: 'left' | 'alternating';
  className?: string;
}

const NODE_STYLES: Record<
  TimelineStepStatus,
  { ring: string; icon: ReactNode; pulse?: boolean }
> = {
  completed: {
    ring: 'bg-success text-white border-success',
    icon: <Check className="h-3.5 w-3.5 stroke-[2.5]" />,
  },
  current: {
    ring: 'bg-brand text-on-brand border-brand ring-4 ring-brand-soft',
    icon: <CircleDot className="h-3.5 w-3.5" />,
    pulse: true,
  },
  warning: {
    ring: 'bg-warning text-white border-warning',
    icon: <AlertTriangle className="h-3.5 w-3.5" />,
  },
  upcoming: {
    ring: 'bg-surface-1 text-fg-tertiary border-edge-strong',
    icon: <Clock className="h-3.5 w-3.5" />,
  },
};

/**
 * E6. Timeline: Trục lộ trình thời gian hỗ trợ cả bố cục 1 bên và so le trái-phải (Alternating),
 * tự động chuyển về 1 trục gọn gàng trên Mobile và hỗ trợ đóng/mở chi tiết từng mốc.
 */
export function Timeline({
  items,
  layout = 'left',
  className,
}: TimelineProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleDetails = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <ol
      className={cn(
        'relative space-y-6',
        layout === 'left'
          ? 'before:absolute before:top-2 before:bottom-2 before:left-4 before:w-0.5 before:bg-edge-subtle'
          : 'before:absolute before:top-2 before:bottom-2 before:left-4 md:before:left-1/2 md:before:-translate-x-1/2 before:w-0.5 before:bg-edge-subtle',
        className,
      )}
    >
      {items.map((item, idx) => {
        const status = item.status ?? 'upcoming';
        const nodeCfg = NODE_STYLES[status];
        const isRightOnDesktop = layout === 'alternating' && idx % 2 === 1;
        const expanded = Boolean(expandedIds[item.id]);

        return (
          <li
            key={item.id}
            className={cn(
              'relative flex items-start',
              layout === 'left'
                ? 'pl-12'
                : cn(
                    'pl-12 md:pl-0',
                    isRightOnDesktop ? 'md:justify-end' : 'md:justify-start',
                  ),
            )}
          >
            {/* Status Node Marker */}
            <span
              aria-hidden="true"
              className={cn(
                'absolute left-0 top-1 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-transform',
                layout === 'alternating' && 'md:left-1/2 md:-translate-x-1/2',
                nodeCfg.ring,
              )}
            >
              {nodeCfg.pulse && (
                <span className="absolute inset-0 animate-ping rounded-full bg-brand opacity-35" />
              )}
              <span className="relative z-10">{item.icon ?? nodeCfg.icon}</span>
            </span>

            {/* Milestone Card */}
            <div
              className={cn(
                'w-full rounded-[16px] border border-edge-subtle bg-surface-1 p-4 shadow-tactile transition-colors hover:border-edge-strong',
                layout === 'alternating' && 'md:w-[calc(50%-2rem)]',
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="prism-nums font-mono text-xs font-medium text-fg-tertiary">
                  {item.timestamp}
                </span>
                {item.tag && (
                  <Badge size="sm" intent={item.tagIntent ?? 'brand'}>
                    {item.tag}
                  </Badge>
                )}
              </div>

              <h4 className="mt-1.5 text-sm sm:text-base font-bold text-fg-primary">
                {item.title}
              </h4>

              {item.description && (
                <p className="mt-1 text-xs sm:text-sm text-fg-secondary leading-relaxed">
                  {item.description}
                </p>
              )}

              {item.details && (
                <div className="mt-3 border-t border-edge-subtle pt-2.5">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => toggleDetails(item.id)}
                    className="prism-focus-ring inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline cursor-pointer"
                  >
                    <span>{expanded ? 'Thu gọn chi tiết' : 'Xem chi tiết mốc này'}</span>
                    <ChevronDown
                      className={cn(
                        'h-3.5 w-3.5 transition-transform duration-200',
                        expanded && 'rotate-180',
                      )}
                    />
                  </button>

                  {expanded && (
                    <div className="mt-2.5 rounded-[10px] bg-subtle/75 p-3 text-xs text-fg-secondary">
                      {item.details}
                    </div>
                  )}
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
