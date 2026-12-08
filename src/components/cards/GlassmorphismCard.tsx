import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type GlassTint = 'adaptive' | 'obsidian' | 'aurora';

export interface GlassmorphismCardProps extends HTMLAttributes<HTMLElement> {
  title: string;
  subtitle?: string;
  badge?: string;
  icon?: ReactNode;
  metricValue?: string | number;
  metricCaption?: string;
  tint?: GlassTint;
  blurStrength?: 'md' | 'xl';
  footer?: ReactNode;
}

/**
 * 7. GlassmorphismCard: Bề mặt kính mờ đa lớp (backdrop-blur + saturate + viền phản quang chéo 1px),
 * tự cân bằng độ đục để văn bản luôn đạt chuẩn dễ đọc trên cả nền chuyển sắc lẫn nền thường.
 */
export function GlassmorphismCard({
  title,
  subtitle,
  badge,
  icon,
  metricValue,
  metricCaption,
  tint = 'obsidian',
  blurStrength = 'xl',
  footer,
  className,
  children,
  ...rest
}: GlassmorphismCardProps) {
  const isDarkTint = tint === 'obsidian' || tint === 'aurora';

  const tintClasses: Record<GlassTint, string> = {
    adaptive:
      'prism-glass text-fg-primary shadow-raised',
    obsidian:
      'bg-slate-950/62 text-white border border-white/18 ring-1 ring-inset ring-white/10 shadow-[0_20px_40px_-14px_rgba(2,6,23,0.65)]',
    aurora:
      'bg-indigo-950/55 text-white border border-indigo-200/25 ring-1 ring-inset ring-cyan-300/15 shadow-[0_20px_40px_-14px_rgba(49,46,129,0.6)]',
  };

  return (
    <article
      className={cn(
        'group/glass relative flex flex-col justify-between gap-4 overflow-hidden rounded-[22px] p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5',
        blurStrength === 'xl' ? 'backdrop-blur-xl backdrop-saturate-150' : 'backdrop-blur-md backdrop-saturate-125',
        tintClasses[tint],
        className,
      )}
      {...rest}
    >
      {/* Subtle Top-Left Specular Sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 h-44 w-44 rounded-full bg-white/14 blur-2xl transition-opacity duration-300 group-hover/glass:opacity-90 opacity-60"
      />

      <div className="relative z-10 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            {icon && (
              <span
                className={cn(
                  'flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border',
                  isDarkTint
                    ? 'border-white/20 bg-white/12 text-cyan-200'
                    : 'border-brand-border bg-brand-soft text-brand',
                )}
              >
                {icon}
              </span>
            )}
            <div className="min-w-0">
              <h3 className="text-base font-bold tracking-tight truncate">{title}</h3>
              {subtitle && (
                <p
                  className={cn(
                    'text-xs truncate',
                    isDarkTint ? 'text-slate-300' : 'text-fg-secondary',
                  )}
                >
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          {badge && (
            <span
              className={cn(
                'shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold',
                isDarkTint
                  ? 'border-white/20 bg-white/12 text-white'
                  : 'border-brand-border bg-brand-soft text-brand',
              )}
            >
              {badge}
            </span>
          )}
        </div>

        {metricValue !== undefined && (
          <div className="pt-1">
            <div className="prism-nums text-2xl sm:text-3xl font-bold tracking-tight">
              {metricValue}
            </div>
            {metricCaption && (
              <p
                className={cn(
                  'mt-0.5 text-xs',
                  isDarkTint ? 'text-slate-300' : 'text-fg-secondary',
                )}
              >
                {metricCaption}
              </p>
            )}
          </div>
        )}

        {children && <div className="text-xs sm:text-sm leading-relaxed">{children}</div>}
      </div>

      {footer && (
        <div
          className={cn(
            'relative z-10 border-t pt-3 text-xs',
            isDarkTint ? 'border-white/14 text-slate-300' : 'border-edge-subtle text-fg-secondary',
          )}
        >
          {footer}
        </div>
      )}
    </article>
  );
}
