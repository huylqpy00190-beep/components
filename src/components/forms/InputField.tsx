import {
  forwardRef,
  useId,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { ButtonSpinner } from '@/components/buttons';
import {
  FieldWrapper,
  getControlStateClasses,
  type FormControlStatus,
} from './formShared';

type NativeInputBase = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'prefix'
>;

export interface InputFieldProps extends NativeInputBase {
  label?: ReactNode;
  helperText?: ReactNode;
  errorMessage?: string;
  successMessage?: string;
  status?: FormControlStatus;
  isLoading?: boolean;
  variant?: 'outlined' | 'filled';
  size?: 'sm' | 'md' | 'lg';
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  prefixAddon?: ReactNode;
  clearable?: boolean;
  onClear?: () => void;
  showCount?: boolean;
  multiline?: boolean;
  rows?: number;
  containerClassName?: string;
}

const SIZE_HEIGHTS = {
  sm: 'min-h-9 text-base sm:text-xs px-3',
  md: 'min-h-11 text-base sm:text-sm px-3.5',
  lg: 'min-h-12.5 text-base px-4',
};

/**
 * 1. InputField: Ô nhập liệu đơn dòng / đa dòng chuẩn 16px Mobile (chống iOS auto-zoom),
 * hỗ trợ đầy đủ trạng thái Focus, Disabled, Loading, Success, Error, nút xóa nhanh và bộ đếm ký tự.
 */
export const InputField = forwardRef<
  HTMLInputElement | HTMLTextAreaElement,
  InputFieldProps
>(
  (
    {
      id: providedId,
      label,
      helperText,
      errorMessage,
      successMessage,
      status: explicitStatus,
      isLoading = false,
      variant = 'outlined',
      size = 'md',
      leftIcon,
      rightIcon,
      prefixAddon,
      clearable = false,
      onClear,
      showCount = false,
      maxLength,
      multiline = false,
      rows = 3,
      required,
      disabled = false,
      value,
      defaultValue,
      onChange,
      className,
      containerClassName,
      ...rest
    },
    ref,
  ) => {
    const autoId = useId();
    const inputId = providedId ?? autoId;

    const effectiveStatus: FormControlStatus = errorMessage
      ? 'error'
      : isLoading
        ? 'loading'
        : successMessage
          ? 'success'
          : (explicitStatus ?? 'default');

    const strVal =
      typeof value === 'string' || typeof value === 'number' ? String(value) : '';
    const hasValue = strVal.length > 0;
    const hasDesc = Boolean(errorMessage || successMessage || helperText);

    const countHint =
      showCount && maxLength
        ? `${strVal.length}/${maxLength}`
        : showCount && typeof value === 'string'
          ? `${strVal.length} ký tự`
          : undefined;

    return (
      <FieldWrapper
        id={inputId}
        label={label}
        labelHint={countHint}
        required={required}
        disabled={disabled}
        helperText={helperText}
        errorMessage={errorMessage}
        successMessage={successMessage}
        className={containerClassName}
      >
        <div
          className={cn(
            'relative flex w-full items-center overflow-hidden rounded-[var(--ds-radius-md)] border transition-all duration-150',
            getControlStateClasses({ status: effectiveStatus, disabled, variant }),
            multiline && 'items-start py-2.5',
            !multiline && SIZE_HEIGHTS[size],
            prefixAddon && 'pl-0',
          )}
        >
          {prefixAddon && !multiline && (
            <span className="mr-2.5 flex h-full items-center border-r border-edge-subtle bg-subtle px-3 text-xs sm:text-sm font-medium text-fg-tertiary select-none">
              {prefixAddon}
            </span>
          )}

          {leftIcon && (
            <span
              className={cn(
                'mr-2.5 shrink-0 text-fg-tertiary',
                multiline && 'mt-0.5 ml-3.5',
              )}
            >
              {leftIcon}
            </span>
          )}

          {multiline ? (
            <textarea
              ref={ref as React.Ref<HTMLTextAreaElement>}
              id={inputId}
              rows={rows}
              disabled={disabled}
              required={required}
              maxLength={maxLength}
              value={value as string | undefined}
              defaultValue={defaultValue as string | undefined}
              aria-invalid={effectiveStatus === 'error' || undefined}
              aria-describedby={hasDesc ? `${inputId}-desc` : undefined}
              onChange={
                onChange as unknown as TextareaHTMLAttributes<HTMLTextAreaElement>['onChange']
              }
              className={cn(
                'w-full resize-y bg-transparent px-3.5 text-base sm:text-sm text-fg-primary placeholder:text-fg-tertiary focus:outline-none disabled:cursor-not-allowed',
                leftIcon && 'pl-0',
                className,
              )}
              {...(rest as unknown as TextareaHTMLAttributes<HTMLTextAreaElement>)}
            />
          ) : (
            <input
              ref={ref as React.Ref<HTMLInputElement>}
              id={inputId}
              disabled={disabled}
              required={required}
              maxLength={maxLength}
              value={value}
              defaultValue={defaultValue}
              aria-invalid={effectiveStatus === 'error' || undefined}
              aria-describedby={hasDesc ? `${inputId}-desc` : undefined}
              onChange={onChange}
              className={cn(
                'h-full w-full min-w-0 flex-1 bg-transparent text-fg-primary placeholder:text-fg-tertiary focus:outline-none disabled:cursor-not-allowed',
                className,
              )}
              {...rest}
            />
          )}

          {/* Trailing Interactive / Status Indicators */}
          <div
            className={cn(
              'ml-2 flex shrink-0 items-center gap-1.5',
              multiline && 'mr-3 mt-0.5',
            )}
          >
            {clearable && hasValue && !disabled && !isLoading && (
              <button
                type="button"
                aria-label="Xóa nội dung"
                onClick={() => {
                  onClear?.();
                  if (!onClear && onChange) {
                    const synthetic = {
                      target: { value: '' },
                      currentTarget: { value: '' },
                    } as ChangeEvent<HTMLInputElement>;
                    onChange(synthetic);
                  }
                }}
                className="prism-focus-ring rounded-full p-0.5 text-fg-tertiary transition-colors hover:bg-subtle hover:text-fg-primary cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}

            {isLoading ? (
              <ButtonSpinner size="sm" className="text-brand" />
            ) : effectiveStatus === 'error' && !rightIcon ? (
              <AlertCircle aria-hidden="true" className="h-4 w-4 text-danger" />
            ) : effectiveStatus === 'success' && !rightIcon ? (
              <CheckCircle2 aria-hidden="true" className="h-4 w-4 text-success" />
            ) : (
              rightIcon && <span className="text-fg-tertiary">{rightIcon}</span>
            )}
          </div>
        </div>
      </FieldWrapper>
    );
  },
);

InputField.displayName = 'InputField';
