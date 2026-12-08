import { useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useClickOutside, useEscapeKey } from '@/hooks/useOverlayTriggers';
import {
  handleSafeNavigation,
  type NavBaseItem,
  type NavigateHandler,
} from './navShared';

export interface MegaMenuColumn {
  id: string;
  heading: string;
  items: NavBaseItem[];
}

export interface MegaMenuHighlight {
  eyebrow?: string;
  title: string;
  description: string;
  ctaLabel: string;
  targetKey: string;
  href?: string;
}

export interface MegaMenuSection extends NavBaseItem {
  columns?: MegaMenuColumn[];
  highlight?: MegaMenuHighlight;
}

export interface MegaMenuProps {
  sections: MegaMenuSection[];
  activeKey?: string;
  onNavigate?: NavigateHandler<NavBaseItem>;
  className?: string;
}

/**
 * 7. MegaMenu: Điều hướng danh mục đa cột giàu ngữ cảnh (Icon + Tiêu đề + Mô tả + Thẻ Spotlight),
 * tự động chuyển thành danh mục xếp chồng dễ bấm trên màn hình Mobile hẹp.
 */
export function MegaMenu({
  sections,
  activeKey,
  onNavigate,
  className,
}: MegaMenuProps) {
  const [openSectionKey, setOpenSectionKey] = useState<string | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useClickOutside([wrapperRef], () => setOpenSectionKey(null), Boolean(openSectionKey));
  useEscapeKey(() => setOpenSectionKey(null), Boolean(openSectionKey));

  const activeSection = sections.find((s) => s.key === openSectionKey);

  const isSectionContainingActive = (sec: MegaMenuSection): boolean => {
    if (sec.key === activeKey) return true;
    if (sec.highlight?.targetKey === activeKey) return true;
    return Boolean(
      sec.columns?.some((col) => col.items.some((it) => it.key === activeKey)),
    );
  };

  return (
    <div ref={wrapperRef} className={cn('relative w-full', className)}>
      {/* Top Trigger Bar */}
      <nav
        aria-label="Mega Menu"
        className="flex flex-wrap items-center gap-1.5 rounded-[14px] border border-edge-subtle bg-surface-1 p-1.5 shadow-tactile"
      >
        {sections.map((sec) => {
          const hasMega = Boolean(sec.columns && sec.columns.length > 0);
          const isOpen = openSectionKey === sec.key;
          const hasActiveChild = isSectionContainingActive(sec);

          if (!hasMega) {
            return (
              <a
                key={sec.key}
                href={sec.href ?? `#${sec.key}`}
                aria-current={sec.key === activeKey ? 'page' : undefined}
                onClick={(e) => {
                  handleSafeNavigation(e, sec, onNavigate);
                  setOpenSectionKey(null);
                }}
                className={cn(
                  'prism-focus-ring prism-touch-target inline-flex items-center gap-1.5 rounded-[10px] px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors',
                  sec.key === activeKey
                    ? 'bg-brand-soft text-brand'
                    : 'text-fg-secondary hover:bg-subtle hover:text-fg-primary',
                )}
              >
                {sec.icon}
                <span>{sec.label}</span>
              </a>
            );
          }

          return (
            <button
              key={sec.key}
              type="button"
              aria-expanded={isOpen}
              aria-haspopup="true"
              onClick={() =>
                setOpenSectionKey((prev) => (prev === sec.key ? null : sec.key))
              }
              className={cn(
                'prism-focus-ring prism-touch-target inline-flex items-center gap-1.5 rounded-[10px] px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer',
                isOpen || hasActiveChild
                  ? 'bg-brand-soft text-brand'
                  : 'text-fg-secondary hover:bg-subtle hover:text-fg-primary',
              )}
            >
              {sec.icon}
              <span>{sec.label}</span>
              <ChevronDown
                className={cn(
                  'h-3.5 w-3.5 transition-transform duration-200',
                  isOpen && 'rotate-180',
                )}
              />
            </button>
          );
        })}
      </nav>

      {/* Multi-Column Floating Directory Panel */}
      {activeSection && activeSection.columns && (
        <div
          role="region"
          aria-label={`Danh mục ${activeSection.label}`}
          className="mt-2 w-full rounded-[18px] border border-edge-default bg-surface-2 p-4 sm:p-6 shadow-floating lg:absolute lg:top-full lg:left-0 lg:z-40"
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
            {/* Directory Columns */}
            <div
              className={cn(
                'grid grid-cols-1 gap-5 sm:grid-cols-2',
                activeSection.highlight ? 'lg:col-span-8' : 'lg:col-span-12 sm:grid-cols-3',
              )}
            >
              {activeSection.columns.map((col) => (
                <div key={col.id} className="space-y-2.5">
                  <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-fg-tertiary">
                    {col.heading}
                  </p>
                  <ul className="space-y-1">
                    {col.items.map((item) => {
                      const isCurrent = item.key === activeKey;
                      return (
                        <li key={item.key}>
                          <a
                            href={item.href ?? `#${item.key}`}
                            aria-current={isCurrent ? 'page' : undefined}
                            onClick={(e) => {
                              handleSafeNavigation(e, item, onNavigate);
                              setOpenSectionKey(null);
                            }}
                            className={cn(
                              'prism-focus-ring group/mega flex items-start gap-3 rounded-[12px] p-2.5 transition-colors',
                              isCurrent
                                ? 'bg-brand-soft text-brand'
                                : 'hover:bg-subtle text-fg-primary',
                            )}
                          >
                            {item.icon && (
                              <span
                                className={cn(
                                  'mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border transition-colors',
                                  isCurrent
                                    ? 'border-brand bg-brand text-on-brand'
                                    : 'border-edge-subtle bg-surface-1 text-brand group-hover/mega:border-brand/50',
                                )}
                              >
                                {item.icon}
                              </span>
                            )}
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold truncate">
                                  {item.label}
                                </span>
                                {item.badge !== undefined && (
                                  <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-bold text-brand">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              {item.description && (
                                <p className="mt-0.5 text-xs text-fg-secondary line-clamp-2">
                                  {item.description}
                                </p>
                              )}
                            </div>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            {/* Featured Editorial Promo Column */}
            {activeSection.highlight && (
              <div className="flex flex-col justify-between rounded-[14px] border border-brand-border bg-brand-soft/65 p-5 lg:col-span-4">
                <div className="space-y-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-brand">
                    <Sparkles className="h-3.5 w-3.5" />
                    {activeSection.highlight.eyebrow ?? 'Nổi bật'}
                  </span>
                  <h4 className="text-base font-bold text-fg-primary">
                    {activeSection.highlight.title}
                  </h4>
                  <p className="text-xs text-fg-secondary leading-relaxed">
                    {activeSection.highlight.description}
                  </p>
                </div>

                <a
                  href={activeSection.highlight.href ?? `#${activeSection.highlight.targetKey}`}
                  onClick={(e) => {
                    handleSafeNavigation(
                      e,
                      {
                        key: activeSection.highlight!.targetKey,
                        label: activeSection.highlight!.title,
                        href: activeSection.highlight!.href,
                      },
                      onNavigate,
                    );
                    setOpenSectionKey(null);
                  }}
                  className="prism-focus-ring mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:underline"
                >
                  <span>{activeSection.highlight.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
