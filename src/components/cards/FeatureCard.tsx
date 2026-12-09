import type { HTMLAttributes, ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { CardPill, type CardTone } from './cardShared';

export type FeatureCardVariant = 'bento-vertical' | 'bento-horizontal' | 'accent-border';

export interface FeatureCardProps extends HTMLAttributes<HTMLElement> {
  title: string;
  description: string;
  icon?: ReactNode;
  eyebrow?: string;
  tone?: CardTone;
  variant?: FeatureCardVariant;
  /** Khung minh họa UI mini hoặc biểu đồ nhúng cho bố cục Bento */
  previewSlot?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
}

const ICON_FRAME_STYLES: Record<CardTone, string> = {
  brand: 'bg-brand-soft text-brand border-brand-border',
  success: 'bg-success-soft text-success-fg border-success-border',
  warning: 'bg-warning-soft text-warning-fg border-warning-border',
  danger: 'bg-danger-soft text-danger-fg border-danger-border',
  info: 'bg-info-soft text-info-fg border-info-border',
  neutral: 'bg-subtle text-fg-primary border-edge-default',
};

/**
 * 6. FeatureCard: Thẻ tính năng Bento đa cấu trúc (Dọc tiêu chuẩn, Ngang chia đôi có Preview,
 * hoặc Viền nhấn màu đỉnh thẻ) dành cho Landing Page và cổng tài liệu sản phẩm.
 */
export function FeatureCard({
  title,
  description,
  icon,
  eyebrow,
  tone = 'brand',
  variant = 'bento-vertical',
  previewSlot,
  actionLabel,
  onAction,
  className,
  ...rest
}: FeatureCardProps) {
  return (
    <article
      className={cn(
        'group/feat prism-card-vivid relative flex overflow-hidden rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-6 shadow-raised',
        variant === 'bento-horizontal'
          ? 'flex-col md:flex-row md:items-center justify-between gap-6'
          : 'flex-col justify-between gap-5',
        className,
      )}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-brand/8 blur-2xl transition-all duration-300 group-hover/feat:scale-125 group-hover/feat:bg-brand/16"
      />
      {/* Top Accent Bar for accent-border variant */}
      {variant === 'accent-border' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1"
          style={{ background: 'var(--ds-gradient-brand)' }}
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            {icon && (
              <span
                className={cn(
                  'flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border transition-transform duration-200 group-hover/feat:scale-106',
                  ICON_FRAME_STYLES[tone],
                )}
              >
                {icon}
              </span>
            )}
            {eyebrow && <CardPill tone={tone}>{eyebrow}</CardPill>}
          </div>

          <div className="space-y-1.5">
            <h3 className="text-base sm:text-lg font-bold tracking-tight text-fg-primary">
              {title}
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        {actionLabel && (
          <div>
            <button
              type="button"
              onClick={onAction}
              className="prism-focus-ring prism-touch-target inline-flex items-center gap-1.5 rounded-[6px] text-xs sm:text-sm font-semibold text-brand transition-colors hover:text-brand-hover cursor-pointer"
            >
              <span>{actionLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/feat:translate-x-1" />
            </button>
          </div>
        )}
      </div>

      {previewSlot && (
        <div
          className={cn(
            'min-w-0 rounded-[12px] border border-edge-subtle bg-subtle/75 p-3.5',
            variant === 'bento-horizontal' ? 'w-full md:w-64 shrink-0' : 'w-full',
          )}
        >
          {previewSlot}
        </div>
      )}
    </article>
  );
}
