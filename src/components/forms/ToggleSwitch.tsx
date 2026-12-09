import { useId, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { ButtonSpinner } from '@/components/buttons';

export interface ToggleSwitchProps {
  name?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: ReactNode;
  description?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'inline' | 'card';
  onIcon?: ReactNode;
  offIcon?: ReactNode;
  disabled?: boolean;
  isLoading?: boolean;
  errorMessage?: string;
  successMessage?: string;
  className?: string;
}

const TRACK_SIZES = {
  sm: 'h-5 w-9',
  md: 'h-6 w-11',
  lg: 'h-7 w-13',
};

const THUMB_SIZES = {
  sm: { box: 'h-4 w-4', translateOn: 'translate-x-4' },
  md: { box: 'h-5 w-5', translateOn: 'translate-x-5' },
  lg: { box: 'h-6 w-6', translateOn: 'translate-x-6' },
};

/**
 * 7. ToggleSwitch: Công tắc gạt xúc giác chuẩn role="switch" & aria-checked,
 * tích hợp Spinner ngay trên nút gạt khi đang lưu API bất đồng bộ và tối ưu ngón cái trên Mobile.
 */
export function ToggleSwitch({
  name,
  checked: controlledChecked,
  defaultChecked = false,
  onChange,
  label,
  description,
  size = 'md',
  variant = 'inline',
  onIcon,
  offIcon,
  disabled = false,
  isLoading = false,
  errorMessage,
  successMessage,
  className,
}: ToggleSwitchProps) {
  const switchId = useId();
  const [internalChecked, setInternalChecked] = useState(defaultChecked);

  const isChecked =
    controlledChecked !== undefined ? controlledChecked : internalChecked;
  const isDisabled = disabled || isLoading;

  const handleToggle = () => {
    if (isDisabled) return;
    const next = !isChecked;
    if (controlledChecked === undefined) {
      setInternalChecked(next);
    }
    onChange?.(next);
  };

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      {name && <input type="hidden" name={name} value={isChecked ? 'true' : 'false'} />}

      <div
        className={cn(
          'flex items-center justify-between gap-4',
          variant === 'card' && [
            'rounded-[14px] border p-4 transition-colors',
            errorMessage
              ? 'border-danger bg-danger-soft/25'
              : isChecked
                ? 'border-brand-border bg-brand-soft/35'
                : 'border-edge-subtle bg-surface-1',
          ],
        )}
      >
        {(label || description) && (
          <div
            onClick={handleToggle}
            className={cn(
              'min-w-0 flex-1 select-none',
              isDisabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
            )}
          >
            {label && (
              <span
                id={`${switchId}-lbl`}
                className="block text-sm font-semibold text-fg-primary leading-snug"
              >
                {label}
              </span>
            )}
            {description && (
              <span className="mt-0.5 block text-xs text-fg-secondary leading-relaxed">
                {description}
              </span>
            )}
          </div>
        )}

        <button
          id={switchId}
          type="button"
          role="switch"
          aria-checked={isChecked}
          aria-labelledby={label ? `${switchId}-lbl` : undefined}
          aria-busy={isLoading || undefined}
          disabled={isDisabled}
          onClick={handleToggle}
          className={cn(
            'prism-focus-ring prism-touch-target relative inline-flex shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 cursor-pointer disabled:cursor-not-allowed disabled:opacity-55',
            TRACK_SIZES[size],
            errorMessage
              ? 'bg-danger shadow-[0_2px_10px_-1px_rgba(244,63,94,0.35)]'
              : isChecked
                ? 'bg-brand shadow-[0_3px_12px_-1px_var(--ds-primary-glow),inset_0_1px_0_rgba(255,255,255,0.28)]'
                : 'bg-edge-default hover:bg-edge-strong shadow-inner',
          )}
        >
          <span
            className={cn(
              'pointer-events-none flex items-center justify-center rounded-full bg-white text-fg-primary shadow-raised transition-transform duration-200 ease-[var(--ds-ease-spring)]',
              THUMB_SIZES[size].box,
              isChecked ? THUMB_SIZES[size].translateOn : 'translate-x-0',
            )}
          >
            {isLoading ? (
              <ButtonSpinner size="sm" className="h-3 w-3 text-brand" />
            ) : isChecked ? (
              onIcon
            ) : (
              offIcon
            )}
          </span>
        </button>
      </div>

      {errorMessage && (
        <p role="alert" className="text-xs font-medium text-danger-fg">
          {errorMessage}
        </p>
      )}
      {!errorMessage && successMessage && (
        <p role="status" className="text-xs font-medium text-success-fg">
          {successMessage}
        </p>
      )}
    </div>
  );
}
