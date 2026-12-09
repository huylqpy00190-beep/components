import {
  forwardRef,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { cn } from '@/lib/cn';
import {
  BUTTON_COMMON_CLASSES,
  BUTTON_SIZE_CLASSES,
  ButtonSpinner,
  type ButtonIntent,
  type ButtonSize,
} from './buttonShared';

export interface ToggleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Trạng thái bật/tắt có kiểm soát */
  pressed?: boolean;
  /** Trạng thái khởi tạo không kiểm soát */
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  size?: ButtonSize;
  intent?: ButtonIntent;
  icon?: ReactNode;
  /** Biểu tượng thay thế khi đang ở trạng thái bật */
  activeIcon?: ReactNode;
  /** Nhãn chữ thay thế khi đang ở trạng thái bật (vd: 'Lưu' -> 'Đã lưu') */
  activeLabel?: string;
  /** Bộ đếm đi kèm (vd: Star 128 -> 129) */
  count?: number;
  isLoading?: boolean;
  fullWidth?: boolean;
}

/**
 * 11A. ToggleButton: Nút chuyển đổi trạng thái đơn lẻ chuẩn aria-pressed,
 * có chấm chỉ báo trạng thái đang bật, nảy icon đàn hồi và bộ đếm số liệu trực tiếp.
 */
export const ToggleButton = forwardRef<HTMLButtonElement, ToggleButtonProps>(
  (
    {
      pressed: controlledPressed,
      defaultPressed = false,
      onPressedChange,
      size = 'md',
      intent = 'brand',
      icon,
      activeIcon,
      activeLabel,
      count,
      isLoading = false,
      fullWidth = false,
      disabled,
      onClick,
      className,
      children,
      type = 'button',
      ...rest
    },
    ref,
  ) => {
    const [uncontrolledPressed, setUncontrolledPressed] = useState(defaultPressed);
    const isControlled = typeof controlledPressed === 'boolean';
    const isPressed = isControlled ? controlledPressed : uncontrolledPressed;
    const isDisabled = disabled || isLoading;

    const activeIntentStyles: Record<ButtonIntent, string> = {
      brand: 'border-brand bg-brand-soft text-brand shadow-[inset_0_1px_2px_rgba(79,70,229,0.14)]',
      danger: 'border-danger bg-danger-soft text-danger-fg',
      success: 'border-success bg-success-soft text-success-fg',
      neutral: 'border-fg-primary bg-fg-primary text-canvas',
    };

    const handleToggle: ButtonHTMLAttributes<HTMLButtonElement>['onClick'] = (event) => {
      onClick?.(event);
      if (isDisabled) return;
      const next = !isPressed;
      if (!isControlled) {
        setUncontrolledPressed(next);
      }
      onPressedChange?.(next);
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-pressed={isPressed}
        aria-busy={isLoading || undefined}
        onClick={handleToggle}
        className={cn(
          BUTTON_COMMON_CLASSES,
          BUTTON_SIZE_CLASSES[size],
          'rounded-[10px] border duration-150 active:scale-[0.98]',
          isPressed
            ? activeIntentStyles[intent]
            : 'border-edge-default bg-surface-1 text-fg-secondary shadow-tactile hover:border-edge-strong hover:bg-surface-3 hover:text-fg-primary',
          fullWidth && 'w-full',
          className,
        )}
        {...rest}
      >
        {/* Active Indicator Dot */}
        <span
          aria-hidden="true"
          className={cn(
            'h-1.5 w-1.5 rounded-full transition-all duration-200',
            isPressed
              ? intent === 'neutral'
                ? 'bg-accent scale-100'
                : 'bg-current scale-100'
              : 'bg-edge-strong scale-75 opacity-60',
          )}
        />

        {isLoading ? (
          <ButtonSpinner size={size} />
        ) : (
          (icon || activeIcon) && (
            <span
              className={cn(
                'inline-flex items-center transition-transform duration-200 ease-[var(--ds-ease-spring)]',
                isPressed && 'scale-112',
              )}
            >
              {isPressed && activeIcon ? activeIcon : icon}
            </span>
          )
        )}

        <span>{isPressed && activeLabel ? activeLabel : children}</span>

        {typeof count === 'number' && (
          <span
            className={cn(
              'prism-nums ml-0.5 rounded-full px-2 py-0.5 text-[11px] font-mono leading-none transition-colors',
              isPressed
                ? 'bg-current/15 font-bold'
                : 'bg-subtle text-fg-tertiary',
            )}
          >
            {count}
          </span>
        )}
      </button>
    );
  },
);

ToggleButton.displayName = 'ToggleButton';

export interface ToggleGroupOption {
  value: string;
  label?: string;
  icon?: ReactNode;
  ariaLabel?: string;
  disabled?: boolean;
}

export interface ToggleButtonGroupProps {
  options: ToggleGroupOption[];
  selectionMode?: 'single' | 'multiple';
  value?: string | string[];
  defaultValue?: string | string[];
  onChange?: (nextValue: string | string[]) => void;
  size?: ButtonSize;
  fullWidth?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
}

/**
 * 11B. ToggleButtonGroup: Thanh điều khiển phân đoạn (Segmented Toolbar)
 * hỗ trợ cả chọn đơn (View Switcher) và chọn nhiều (Text Formatting Bold/Italic/Underline) kèm phím mũi tên.
 */
export function ToggleButtonGroup({
  options,
  selectionMode = 'single',
  value: controlledValue,
  defaultValue,
  onChange,
  size = 'md',
  fullWidth = false,
  disabled = false,
  ariaLabel = 'Nhóm nút chuyển đổi',
  className,
}: ToggleButtonGroupProps) {
  const [internalValue, setInternalValue] = useState<string | string[]>(
    () => defaultValue ?? (selectionMode === 'multiple' ? [] : options[0]?.value ?? ''),
  );
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const currentValue = controlledValue !== undefined ? controlledValue : internalValue;

  const isSelected = (optVal: string): boolean => {
    if (Array.isArray(currentValue)) {
      return currentValue.includes(optVal);
    }
    return currentValue === optVal;
  };

  const handleSelect = (optVal: string) => {
    if (disabled) return;
    let next: string | string[];
    if (selectionMode === 'multiple') {
      const arr = Array.isArray(currentValue) ? currentValue : [];
      next = arr.includes(optVal) ? arr.filter((v) => v !== optVal) : [...arr, optVal];
    } else {
      next = optVal;
    }
    if (controlledValue === undefined) {
      setInternalValue(next);
    }
    onChange?.(next);
  };

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const dir = event.key === 'ArrowRight' ? 1 : -1;
    const len = options.length;
    for (let step = 1; step <= len; step++) {
      const nextIdx = (index + dir * step + len) % len;
      if (!options[nextIdx]?.disabled) {
        buttonRefs.current[nextIdx]?.focus();
        break;
      }
    }
  };

  const itemSizeClasses: Record<ButtonSize, string> = {
    sm: 'h-7.5 px-2.5 text-xs gap-1.5',
    md: 'h-9 px-3.5 text-xs sm:text-sm gap-1.5',
    lg: 'h-11 px-4.5 text-sm gap-2',
  };

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(
        'inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-[12px] border border-edge-subtle bg-subtle p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        fullWidth && 'flex w-full',
        disabled && 'opacity-50 pointer-events-none',
        className,
      )}
    >
      {options.map((opt, idx) => {
        const active = isSelected(opt.value);
        const itemDisabled = disabled || opt.disabled;

        return (
          <button
            key={opt.value}
            ref={(el) => {
              buttonRefs.current[idx] = el;
            }}
            type="button"
            disabled={itemDisabled}
            aria-pressed={active}
            aria-label={opt.ariaLabel ?? opt.label}
            onClick={() => handleSelect(opt.value)}
            onKeyDown={(e) => handleKeyDown(idx, e)}
            className={cn(
              'prism-focus-ring prism-touch-target inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-[8px] font-semibold transition-all duration-150 select-none cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed',
              itemSizeClasses[size],
              fullWidth && 'flex-1',
              active
                ? 'bg-surface-1 text-brand shadow-tactile ring-1 ring-edge-subtle'
                : 'text-fg-secondary hover:text-fg-primary hover:bg-surface-1/50',
            )}
          >
            {opt.icon}
            {opt.label && <span>{opt.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
