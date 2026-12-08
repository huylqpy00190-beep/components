import {
  forwardRef,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type ReactNode,
} from 'react';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useClickOutside, useEscapeKey } from '@/hooks/useOverlayTriggers';
import {
  BUTTON_COMMON_CLASSES,
  ButtonSpinner,
  type ButtonIntent,
  type ButtonSize,
} from './buttonShared';

export interface FabSpeedDialAction {
  id: string;
  label: string;
  icon: ReactNode;
  onClick?: () => void;
}

export interface FloatingActionButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: ReactNode;
  /** Khi truyền label, FAB chuyển thành Extended FAB dạng viên thuốc nổi */
  label?: string;
  size?: ButtonSize;
  intent?: ButtonIntent;
  isLoading?: boolean;
  /** Danh sách hành động con bung mở theo trục dọc (Speed Dial) */
  actions?: FabSpeedDialAction[];
  /** Chế độ định vị: 'fixed' cho toàn trang (hỗ trợ safe-area Mobile), 'absolute' trong khung, 'relative' nội tuyến */
  positioning?: 'fixed' | 'absolute' | 'relative';
  placement?: 'bottom-right' | 'bottom-left';
  'aria-label': string;
}

const FAB_CIRCLE_SIZES: Record<ButtonSize, string> = {
  sm: 'h-11 w-11 text-xs',
  md: 'h-14 w-14 text-sm',
  lg: 'h-16 w-16 text-base',
};

const FAB_EXTENDED_SIZES: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-xs gap-1.5',
  md: 'h-13 px-5 text-sm gap-2',
  lg: 'h-15 px-6 text-[15px] gap-2.5',
};

/**
 * 9. FloatingActionButton (FAB): Nút hành động nổi tầng cao (z-40),
 * hỗ trợ cả nút tròn đồng tâm, Extended FAB có nhãn và menu Speed Dial bung mở đa tác vụ.
 */
export const FloatingActionButton = forwardRef<
  HTMLButtonElement,
  FloatingActionButtonProps
>(
  (
    {
      icon,
      label,
      size = 'md',
      intent = 'brand',
      isLoading = false,
      actions,
      positioning = 'relative',
      placement = 'bottom-right',
      disabled,
      onClick,
      className,
      type = 'button',
      ...rest
    },
    ref,
  ) => {
    const [dialOpen, setDialOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const hasSpeedDial = Boolean(actions && actions.length > 0);
    const isDisabled = disabled || isLoading;

    useClickOutside([containerRef], () => setDialOpen(false), dialOpen);
    useEscapeKey(() => setDialOpen(false), dialOpen);

    const intentClasses: Record<ButtonIntent, string> = {
      brand:
        'bg-brand text-on-brand hover:bg-brand-hover shadow-[0_14px_28px_-6px_rgba(79,70,229,0.52),inset_0_1px_0_rgba(255,255,255,0.28)]',
      danger:
        'bg-danger text-white hover:opacity-95 shadow-[0_14px_28px_-6px_rgba(220,38,38,0.48),inset_0_1px_0_rgba(255,255,255,0.25)]',
      success:
        'bg-success text-white hover:opacity-95 shadow-[0_14px_28px_-6px_rgba(5,150,105,0.48),inset_0_1px_0_rgba(255,255,255,0.25)]',
      neutral:
        'bg-fg-primary text-canvas hover:opacity-92 shadow-overlay',
    };

    const positionClasses =
      positioning === 'fixed'
        ? cn(
            'fixed z-40 bottom-[max(1.25rem,env(safe-area-inset-bottom))]',
            placement === 'bottom-right' ? 'right-5' : 'left-5',
          )
        : positioning === 'absolute'
          ? cn(
              'absolute z-30 bottom-4',
              placement === 'bottom-right' ? 'right-4' : 'left-4',
            )
          : 'relative inline-flex';

    return (
      <div
        ref={containerRef}
        className={cn(
          'flex flex-col gap-2.5',
          placement === 'bottom-right' ? 'items-end' : 'items-start',
          positionClasses,
        )}
      >
        {/* Speed Dial Sub-Actions */}
        {hasSpeedDial && dialOpen && (
          <div
            role="menu"
            aria-label="Menu thao tác nhanh"
            className={cn(
              'mb-1 flex flex-col gap-2',
              placement === 'bottom-right' ? 'items-end' : 'items-start',
            )}
          >
            {actions!.map((action) => (
              <button
                key={action.id}
                type="button"
                role="menuitem"
                onClick={() => {
                  action.onClick?.();
                  setDialOpen(false);
                }}
                className="prism-focus-ring prism-touch-target group/dial inline-flex items-center gap-2.5 rounded-full border border-edge-default bg-surface-2 py-2 pr-2.5 pl-3.5 text-xs font-semibold text-fg-primary shadow-floating transition-all duration-150 hover:-translate-y-0.5 hover:border-brand hover:text-brand active:scale-95"
              >
                <span>{action.label}</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-soft text-brand transition-colors group-hover/dial:bg-brand group-hover/dial:text-on-brand">
                  {action.icon}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Primary Floating Button */}
        <button
          ref={ref}
          type={type}
          disabled={isDisabled}
          aria-busy={isLoading || undefined}
          aria-expanded={hasSpeedDial ? dialOpen : undefined}
          aria-haspopup={hasSpeedDial ? 'menu' : undefined}
          onClick={(e) => {
            if (hasSpeedDial) {
              setDialOpen((prev) => !prev);
            }
            onClick?.(e);
          }}
          className={cn(
            BUTTON_COMMON_CLASSES,
            'rounded-full duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95',
            label ? FAB_EXTENDED_SIZES[size] : FAB_CIRCLE_SIZES[size],
            intentClasses[intent],
            className,
          )}
          {...rest}
        >
          {isLoading ? (
            <ButtonSpinner size={size} />
          ) : (
            <span
              className={cn(
                'inline-flex items-center justify-center transition-transform duration-250 ease-[var(--ds-ease-spring)]',
                hasSpeedDial && dialOpen && 'rotate-45',
              )}
            >
              {icon ?? <Plus className="h-5 w-5" />}
            </span>
          )}
          {label && <span>{label}</span>}
        </button>
      </div>
    );
  },
);

FloatingActionButton.displayName = 'FloatingActionButton';
