import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import {
  handleSafeNavigation,
  type NavBaseItem,
  type NavigateHandler,
} from './navShared';

export interface FloatingNavigationProps {
  items: NavBaseItem[];
  activeKey?: string;
  onNavigate?: NavigateHandler<NavBaseItem>;
  brandSlot?: ReactNode;
  ctaSlot?: ReactNode;
  /** Định vị thanh nổi: 'fixed' cho toàn trang, 'sticky' hoặc 'inline' cho khu vực chứa */
  positioning?: 'fixed' | 'sticky' | 'inline';
  placement?: 'top' | 'bottom';
  /** Tự động ẩn thanh nổi khi cuộn nhanh xuống để không che nội dung, hiện lại ngay khi cuộn lên */
  autoHideOnScroll?: boolean;
  /** Thu gọn chữ thành Icon trên Mobile nhỏ để vừa khít khung ngang */
  compactOnMobile?: boolean;
  ariaLabel?: string;
  className?: string;
}

/**
 * 9. FloatingNavigation: Thanh điều hướng viên thuốc lơ lửng phong cách Atmospheric Glass Dock,
 * tự thích ứng nhãn trên Mobile và hỗ trợ tự ẩn thông minh theo chiều cuộn để tối đa vùng đọc.
 */
export function FloatingNavigation({
  items,
  activeKey,
  onNavigate,
  brandSlot,
  ctaSlot,
  positioning = 'inline',
  placement = 'top',
  autoHideOnScroll = false,
  compactOnMobile = true,
  ariaLabel = 'Điều hướng nổi',
  className,
}: FloatingNavigationProps) {
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    if (!autoHideOnScroll || typeof window === 'undefined') return;

    const onScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 80 && currentY > lastScrollY.current + 8) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 6 || currentY <= 40) {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [autoHideOnScroll]);

  const wrapperPositionClasses =
    positioning === 'fixed'
      ? cn(
          'fixed inset-x-0 z-40 flex justify-center px-4 pointer-events-none',
          placement === 'top'
            ? 'top-4'
            : 'bottom-[max(1rem,env(safe-area-inset-bottom))]',
        )
      : positioning === 'sticky'
        ? cn(
            'sticky z-30 flex justify-center py-2 pointer-events-none',
            placement === 'top' ? 'top-3' : 'bottom-3',
          )
        : 'relative flex justify-center';

  return (
    <div className={wrapperPositionClasses}>
      <nav
        aria-label={ariaLabel}
        className={cn(
          'pointer-events-auto prism-glass inline-flex max-w-full items-center gap-1.5 rounded-full p-1.5 shadow-overlay transition-transform duration-300 ease-[var(--ds-ease-out-expo)]',
          hidden && (placement === 'top' ? '-translate-y-24' : 'translate-y-24'),
          className,
        )}
      >
        {brandSlot && (
          <div className="flex shrink-0 items-center pl-2.5 pr-1">{brandSlot}</div>
        )}

        <ul className="flex items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((item) => {
            const isActive = item.key === activeKey;

            return (
              <li key={item.key} className="shrink-0">
                <a
                  href={item.href ?? `#${item.key}`}
                  aria-current={isActive ? 'page' : undefined}
                  aria-label={compactOnMobile ? item.label : undefined}
                  aria-disabled={item.disabled || undefined}
                  onClick={(e) => handleSafeNavigation(e, item, onNavigate)}
                  className={cn(
                    'prism-focus-ring prism-touch-target inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap',
                    item.disabled && 'opacity-45 pointer-events-none',
                    isActive
                      ? 'bg-brand text-on-brand shadow-tactile'
                      : 'text-fg-secondary hover:bg-surface-1/80 hover:text-fg-primary',
                  )}
                >
                  {item.icon}
                  <span
                    className={cn(
                      compactOnMobile && Boolean(item.icon) && !isActive && 'hidden sm:inline',
                    )}
                  >
                    {item.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        {ctaSlot && <div className="shrink-0 pl-1">{ctaSlot}</div>}
      </nav>
    </div>
  );
}
