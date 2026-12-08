import { cn } from '@/lib/cn';
import {
  handleSafeNavigation,
  type NavBaseItem,
  type NavigateHandler,
} from './navShared';

export interface BottomNavItem extends NavBaseItem {
  /** Làm nổi bật mục trung tâm thành nút hành động tròn nâng cao (vd: Tạo mới / Quét mã) */
  isPrimaryAction?: boolean;
}

export interface BottomNavigationProps {
  items: BottomNavItem[];
  activeKey?: string;
  onNavigate?: NavigateHandler<BottomNavItem>;
  /** Chế độ định vị: 'fixed' cho toàn trang Mobile, 'sticky' hoặc 'relative' cho khung chứa */
  positioning?: 'fixed' | 'sticky' | 'relative';
  /** Tự động chèn vùng đệm chiều cao tương ứng để thanh cố định không che khuất nội dung cuối trang */
  withSpacer?: boolean;
  ariaLabel?: string;
  className?: string;
}

/**
 * 4. BottomNavigation: Thanh điều hướng đáy chuyên biệt cho thao tác ngón cái trên Mobile,
 * hỗ trợ vùng an toàn env(safe-area-inset-bottom) và tự động tạo khoảng đệm chống che khuất nội dung.
 */
export function BottomNavigation({
  items,
  activeKey,
  onNavigate,
  positioning = 'relative',
  withSpacer = true,
  ariaLabel = 'Điều hướng di động dưới đáy',
  className,
}: BottomNavigationProps) {
  const positionClasses =
    positioning === 'fixed'
      ? 'fixed inset-x-0 bottom-0 z-40 md:hidden'
      : positioning === 'sticky'
        ? 'sticky bottom-0 z-30'
        : 'relative w-full';

  return (
    <>
      {positioning === 'fixed' && withSpacer && (
        <div
          aria-hidden="true"
          className="h-[calc(4.25rem+env(safe-area-inset-bottom))] w-full shrink-0 md:hidden"
        />
      )}

      <nav
        aria-label={ariaLabel}
        className={cn(
          'border-t border-edge-subtle bg-surface-1/92 backdrop-blur-lg pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_20px_-6px_rgba(15,23,42,0.08)]',
          positionClasses,
          className,
        )}
      >
        <ul className="mx-auto flex h-16 max-w-md items-center justify-around px-2">
          {items.map((item) => {
            const isActive = item.key === activeKey;

            if (item.isPrimaryAction) {
              return (
                <li key={item.key} className="flex flex-1 justify-center">
                  <a
                    href={item.href ?? `#${item.key}`}
                    aria-label={item.label}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleSafeNavigation(e, item, onNavigate)}
                    className="prism-focus-ring prism-touch-target -mt-5 flex h-12.5 w-12.5 items-center justify-center rounded-full bg-brand text-on-brand shadow-[0_10px_22px_-4px_rgba(79,70,229,0.55)] ring-4 ring-surface-1 transition-transform duration-150 active:scale-95"
                  >
                    {item.icon}
                  </a>
                </li>
              );
            }

            return (
              <li key={item.key} className="flex flex-1">
                <a
                  href={item.href ?? `#${item.key}`}
                  aria-current={isActive ? 'page' : undefined}
                  aria-disabled={item.disabled || undefined}
                  onClick={(e) => handleSafeNavigation(e, item, onNavigate)}
                  className={cn(
                    'prism-focus-ring prism-touch-target relative flex min-h-[48px] w-full flex-col items-center justify-center gap-0.5 rounded-[12px] px-1 py-1.5 transition-colors select-none active:scale-96',
                    item.disabled && 'opacity-40 pointer-events-none',
                    isActive
                      ? 'text-brand'
                      : 'text-fg-tertiary hover:text-fg-primary',
                  )}
                >
                  {/* Active Pill Capsule around Icon */}
                  <span
                    className={cn(
                      'relative flex h-7 w-12 items-center justify-center rounded-full transition-all duration-200 ease-[var(--ds-ease-spring)]',
                      isActive ? 'bg-brand-soft scale-105' : 'bg-transparent',
                    )}
                  >
                    {item.icon}

                    {item.badge !== undefined && (
                      <span
                        aria-hidden="true"
                        className="prism-nums absolute -top-1 right-1 inline-flex min-w-[16px] items-center justify-center rounded-full bg-danger px-1 py-0.2 text-[9px] font-bold leading-tight text-white ring-2 ring-surface-1"
                      >
                        {item.badge}
                      </span>
                    )}
                  </span>

                  <span
                    className={cn(
                      'max-w-full truncate text-[11px] leading-tight',
                      isActive ? 'font-bold' : 'font-medium',
                    )}
                  >
                    {item.label}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
