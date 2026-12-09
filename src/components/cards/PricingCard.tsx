import type { HTMLAttributes } from 'react';
import { Check, Sparkles, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { GradientButton, OutlineButton, PrimaryButton } from '@/components/buttons';
import { CardPill } from './cardShared';

export interface PricingFeatureItem {
  label: string;
  included: boolean;
  highlight?: boolean;
}

export type PricingTierVariant = 'standard' | 'popular' | 'enterprise';

export interface PricingCardProps extends HTMLAttributes<HTMLElement> {
  planName: string;
  description: string;
  price: string | number;
  originalPrice?: string | number;
  billingPeriod?: string;
  badgeText?: string;
  tierVariant?: PricingTierVariant;
  features: PricingFeatureItem[];
  ctaLabel?: string;
  isCurrentPlan?: boolean;
  isLoading?: boolean;
  footnote?: string;
  onSelectPlan?: () => void;
}

/**
 * 5. PricingCard: Phân tầng thị giác rõ rệt giữa gói Standard, gói Popular nổi bật
 * và gói Enterprise nền tương phản sâu; hỗ trợ đổi giá động Tháng/Năm mượt mà.
 */
export function PricingCard({
  planName,
  description,
  price,
  originalPrice,
  billingPeriod = '/ tháng',
  badgeText,
  tierVariant = 'standard',
  features,
  ctaLabel = 'Chọn gói này',
  isCurrentPlan = false,
  isLoading = false,
  footnote,
  onSelectPlan,
  className,
  ...rest
}: PricingCardProps) {
  const isPopular = tierVariant === 'popular';
  const isEnterprise = tierVariant === 'enterprise';

  return (
    <article
      className={cn(
        'prism-card-vivid relative flex flex-col justify-between overflow-hidden rounded-[22px] p-6',
        isPopular &&
          'border-2 border-brand bg-surface-1 shadow-glow lg:-translate-y-1.5',
        isEnterprise &&
          'border border-slate-700/80 bg-slate-950 text-slate-50 shadow-floating',
        tierVariant === 'standard' &&
          'border border-edge-subtle bg-surface-1 shadow-raised',
        className,
      )}
      {...rest}
    >
      {/* Top Popular Accent Ribbon & Soft Ambient Aura */}
      {isPopular && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1.5"
            style={{ background: 'var(--ds-gradient-brand)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-brand/12 blur-2xl"
          />
        </>
      )}

      <div className="space-y-5">
        {/* Plan Title & Badge */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h3
              className={cn(
                'text-lg font-bold tracking-tight',
                isEnterprise ? 'text-white' : 'text-fg-primary',
              )}
            >
              {planName}
            </h3>
            {badgeText && (
              <CardPill
                tone={isPopular ? 'brand' : 'info'}
                className={cn(
                  isEnterprise && 'border-cyan-400/30 bg-cyan-400/15 text-cyan-300',
                )}
              >
                {isPopular && <Sparkles className="h-3 w-3" />}
                {badgeText}
              </CardPill>
            )}
          </div>
          <p
            className={cn(
              'text-xs sm:text-sm leading-relaxed',
              isEnterprise ? 'text-slate-300' : 'text-fg-secondary',
            )}
          >
            {description}
          </p>
        </div>

        {/* Price Hierarchy */}
        <div className="border-y border-current/10 py-4">
          {originalPrice !== undefined && (
            <span
              className={cn(
                'prism-nums block text-xs line-through',
                isEnterprise ? 'text-slate-400' : 'text-fg-tertiary',
              )}
            >
              {originalPrice}
            </span>
          )}
          <div className="flex items-baseline gap-1.5">
            <span
              className={cn(
                'prism-nums text-3xl sm:text-4xl font-bold tracking-tight',
                isEnterprise ? 'text-white' : 'text-fg-primary',
              )}
            >
              {price}
            </span>
            {billingPeriod && (
              <span
                className={cn(
                  'text-xs font-medium',
                  isEnterprise ? 'text-slate-400' : 'text-fg-tertiary',
                )}
              >
                {billingPeriod}
              </span>
            )}
          </div>
        </div>

        {/* Feature Checklist */}
        <ul className="space-y-2.5 text-xs sm:text-sm">
          {features.map((feat) => (
            <li
              key={feat.label}
              className={cn(
                'flex items-start gap-2.5',
                !feat.included && (isEnterprise ? 'text-slate-500' : 'text-fg-disabled'),
              )}
            >
              {feat.included ? (
                <span
                  className={cn(
                    'mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full',
                    isEnterprise
                      ? 'bg-emerald-400/20 text-emerald-300'
                      : 'bg-success-soft text-success',
                  )}
                >
                  <Check className="h-3 w-3" />
                </span>
              ) : (
                <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-current/10">
                  <X className="h-3 w-3 opacity-60" />
                </span>
              )}
              <span
                className={cn(
                  'leading-snug',
                  feat.included
                    ? isEnterprise
                      ? 'text-slate-200'
                      : 'text-fg-primary'
                    : 'line-through',
                  feat.highlight && 'font-semibold',
                )}
              >
                {feat.label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* CTA Action */}
      <div className="mt-6 space-y-2.5">
        {isCurrentPlan ? (
          <OutlineButton size="md" fullWidth disabled>
            Gói đang sử dụng
          </OutlineButton>
        ) : isPopular ? (
          <GradientButton
            preset="brand"
            shape="squircle"
            size="md"
            fullWidth
            isLoading={isLoading}
            onClick={onSelectPlan}
          >
            {ctaLabel}
          </GradientButton>
        ) : isEnterprise ? (
          <PrimaryButton
            size="md"
            fullWidth
            isLoading={isLoading}
            onClick={onSelectPlan}
            className="bg-white text-slate-950 hover:bg-slate-100"
          >
            {ctaLabel}
          </PrimaryButton>
        ) : (
          <OutlineButton
            size="md"
            intent="brand"
            fullWidth
            isLoading={isLoading}
            onClick={onSelectPlan}
          >
            {ctaLabel}
          </OutlineButton>
        )}

        {footnote && (
          <p
            className={cn(
              'text-center text-[11px]',
              isEnterprise ? 'text-slate-400' : 'text-fg-tertiary',
            )}
          >
            {footnote}
          </p>
        )}
      </div>
    </article>
  );
}
