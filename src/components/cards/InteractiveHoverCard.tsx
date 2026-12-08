import { useState, type HTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { ChevronUp, Layers } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { PrimaryButton } from '@/components/buttons';
import { CardPill, type CardTone } from './cardShared';

export interface HoverDetailSpec {
  label: string;
  value: string;
}

export type InteractiveCardMode = 'tilt-spotlight' | 'slide-drawer';

export interface InteractiveHoverCardProps extends HTMLAttributes<HTMLElement> {
  title: string;
  subtitle?: string;
  description: string;
  badgeText?: string;
  badgeTone?: CardTone;
  icon?: ReactNode;
  specs?: HoverDetailSpec[];
  mode?: InteractiveCardMode;
  actionLabel?: string;
  onAction?: () => void;
}

/**
 * 9. InteractiveHoverCard:
 * - 'tilt-spotlight': Nghiêng chiều sâu 3D theo góc con trỏ + chùm sáng Spotlight bám chuột
 * - 'slide-drawer': Trượt mở ngăn thông số chi tiết khi di chuột (Desktop) hoặc bấm nút mở (Mobile cảm ứng)
 */
export function InteractiveHoverCard({
  title,
  subtitle,
  description,
  badgeText,
  badgeTone = 'brand',
  icon,
  specs,
  mode = 'tilt-spotlight',
  actionLabel,
  onAction,
  className,
  ...rest
}: InteractiveHoverCardProps) {
  const reducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50, active: false });
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (mode !== 'tilt-spotlight' || reducedMotion) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 11;
    const rx = (0.5 - py) * 11;
    setTilt({ rx, ry, sx: px * 100, sy: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    if (mode === 'tilt-spotlight') {
      setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
    }
  };

  if (mode === 'slide-drawer') {
    return (
      <article
        onMouseEnter={() => {
          if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
            setDrawerOpen(true);
          }
        }}
        onMouseLeave={() => {
          if (typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches) {
            setDrawerOpen(false);
          }
        }}
        className={cn(
          'relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 shadow-tactile transition-shadow duration-200 hover:border-edge-strong hover:shadow-raised',
          className,
        )}
        {...rest}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-brand-border bg-brand-soft text-brand">
              {icon ?? <Layers className="h-5 w-5" />}
            </span>
            {badgeText && <CardPill tone={badgeTone}>{badgeText}</CardPill>}
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-bold text-fg-primary">{title}</h3>
            {subtitle && <p className="text-xs text-fg-tertiary">{subtitle}</p>}
          </div>
          <p className="text-xs sm:text-sm text-fg-secondary leading-relaxed line-clamp-3">
            {description}
          </p>
        </div>

        {/* Mobile-friendly Tap Trigger + Hint */}
        <div className="mt-4 flex items-center justify-between border-t border-edge-subtle pt-3">
          <span className="text-xs text-fg-tertiary">
            {specs?.length ?? 0} thông số chi tiết
          </span>
          <button
            type="button"
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((prev) => !prev)}
            className="prism-focus-ring prism-touch-target inline-flex items-center gap-1 rounded-[6px] text-xs font-semibold text-brand cursor-pointer"
          >
            <span>{drawerOpen ? 'Thu gọn' : 'Xem thông số'}</span>
            <ChevronUp
              className={cn(
                'h-3.5 w-3.5 transition-transform duration-200',
                drawerOpen && 'rotate-180',
              )}
            />
          </button>
        </div>

        {/* Sliding Detail Sheet */}
        <div
          className={cn(
            'absolute inset-x-0 bottom-0 z-20 flex flex-col justify-between gap-3 rounded-t-[18px] border-t border-edge-default bg-surface-2/96 p-5 backdrop-blur-md shadow-floating transition-transform duration-300 ease-[var(--ds-ease-out-expo)]',
            drawerOpen ? 'translate-y-0' : 'translate-y-[104%]',
          )}
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-brand">
              Thông số kỹ thuật
            </span>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="prism-focus-ring text-xs font-medium text-fg-tertiary hover:text-fg-primary cursor-pointer"
            >
              Đóng
            </button>
          </div>

          {specs && specs.length > 0 && (
            <dl className="grid grid-cols-2 gap-2.5 text-xs">
              {specs.map((sp) => (
                <div
                  key={sp.label}
                  className="rounded-[8px] border border-edge-subtle bg-subtle/75 px-2.5 py-2"
                >
                  <dt className="text-[11px] text-fg-tertiary truncate">{sp.label}</dt>
                  <dd className="prism-nums mt-0.5 font-semibold text-fg-primary truncate">
                    {sp.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {actionLabel && (
            <PrimaryButton size="sm" fullWidth onClick={onAction}>
              {actionLabel}
            </PrimaryButton>
          )}
        </div>
      </article>
    );
  }

  // Default: 'tilt-spotlight'
  return (
    <article
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: tilt.active
          ? `perspective(900px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`
          : 'perspective(900px) rotateX(0deg) rotateY(0deg)',
        transition: tilt.active
          ? 'transform 90ms linear'
          : 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={cn(
        'relative flex min-h-[250px] flex-col justify-between overflow-hidden rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 shadow-tactile hover:border-brand/50 hover:shadow-floating',
        className,
      )}
      {...rest}
    >
      {/* Dynamic Radial Spotlight Following Pointer */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(240px circle at ${tilt.sx}% ${tilt.sy}%, rgba(99, 102, 241, 0.16), transparent 72%)`,
        }}
        className={cn(
          'pointer-events-none absolute inset-0 transition-opacity duration-200',
          tilt.active ? 'opacity-100' : 'opacity-0',
        )}
      />

      <div className="relative z-10 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-[10px] border border-brand-border bg-brand-soft text-brand shadow-2xs">
            {icon ?? <Layers className="h-5 w-5" />}
          </span>
          {badgeText && <CardPill tone={badgeTone}>{badgeText}</CardPill>}
        </div>

        <div>
          <h3 className="text-base sm:text-lg font-bold text-fg-primary">{title}</h3>
          {subtitle && <p className="text-xs text-fg-tertiary">{subtitle}</p>}
        </div>

        <p className="text-xs sm:text-sm text-fg-secondary leading-relaxed">
          {description}
        </p>
      </div>

      <div className="relative z-10 mt-4 space-y-3">
        {specs && specs.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {specs.map((sp) => (
              <span
                key={sp.label}
                className="rounded-[8px] border border-edge-subtle bg-subtle/80 px-2.5 py-1 text-xs"
              >
                <span className="text-fg-tertiary">{sp.label}: </span>
                <strong className="prism-nums text-fg-primary">{sp.value}</strong>
              </span>
            ))}
          </div>
        )}

        {actionLabel && (
          <PrimaryButton size="sm" onClick={onAction}>
            {actionLabel}
          </PrimaryButton>
        )}
      </div>
    </article>
  );
}
