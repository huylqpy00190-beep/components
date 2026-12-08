import { useId, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { ButtonSpinner } from '@/components/buttons';
import { FieldWrapper } from './formShared';

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  meta?: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps {
  name?: string;
  label?: ReactNode;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (nextValue: string) => void;
  variant?: 'list' | 'card';
  orientation?: 'vertical' | 'horizontal';
  required?: boolean;
  disabled?: boolean;
  isLoading?: boolean;
  helperText?: ReactNode;
  errorMessage?: string;
  successMessage?: string;
  className?: string;
}

/**
 * 6. RadioGroup: Nhóm chọn đơn chuẩn role="radiogroup" với điều hướng phím mũi tên tự nhiên,
 * hỗ trợ cả kiểu danh sách gọn và lưới thẻ chọn tương tác (Radio Card Grid).
 */
export function RadioGroup({
  name,
  label,
  options,
  value: controlledValue,
  defaultValue = '',
  onChange,
  variant = 'list',
  orientation = 'vertical',
  required = false,
  disabled = false,
  isLoading = false,
  helperText,
  errorMessage,
  successMessage,
  className,
}: RadioGroupProps) {
  const groupId = useId();
  const groupName = name ?? groupId;
  const [internalVal, setInternalVal] = useState(defaultValue);

  const selectedValue = controlledValue !== undefined ? controlledValue : internalVal;

  const handleSelect = (val: string) => {
    if (disabled || isLoading) return;
    if (controlledValue === undefined) {
      setInternalVal(val);
    }
    onChange?.(val);
  };

  return (
    <FieldWrapper
      id={groupId}
      label={label}
      labelHint={isLoading ? <ButtonSpinner size="sm" className="text-brand" /> : undefined}
      required={required}
      disabled={disabled}
      helperText={helperText}
      errorMessage={errorMessage}
      successMessage={successMessage}
      className={className}
    >
      <div
        role="radiogroup"
        aria-invalid={Boolean(errorMessage) || undefined}
        className={cn(
          variant === 'card'
            ? cn(
                'grid gap-3',
                orientation === 'horizontal'
                  ? 'grid-cols-1 sm:grid-cols-2'
                  : 'grid-cols-1',
              )
            : cn(
                'flex gap-3',
                orientation === 'horizontal' ? 'flex-wrap items-center gap-5' : 'flex-col',
              ),
        )}
      >
        {options.map((opt) => {
          const isChecked = selectedValue === opt.value;
          const isItemDisabled = disabled || isLoading || Boolean(opt.disabled);
          const optId = `${groupId}-${opt.value}`;

          return (
            <label
              key={opt.value}
              htmlFor={optId}
              className={cn(
                'group/rad relative flex items-start gap-3 select-none transition-all duration-150',
                isItemDisabled ? 'cursor-not-allowed opacity-55' : 'cursor-pointer',
                variant === 'card' && [
                  'rounded-[14px] border p-4 shadow-2xs',
                  errorMessage
                    ? 'border-danger bg-danger-soft/25'
                    : isChecked
                      ? 'border-brand bg-brand-soft/50 ring-1 ring-brand'
                      : 'border-edge-subtle bg-surface-1 hover:border-edge-strong',
                ],
              )}
            >
              <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                <input
                  id={optId}
                  type="radio"
                  name={groupName}
                  value={opt.value}
                  checked={isChecked}
                  disabled={isItemDisabled}
                  onChange={() => handleSelect(opt.value)}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex h-5 w-5 items-center justify-center rounded-full border-[1.5px] bg-surface-1 transition-colors duration-150',
                    'peer-focus-visible:ring-2 peer-focus-visible:ring-brand peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface-1',
                    errorMessage
                      ? 'border-danger'
                      : isChecked
                        ? 'border-brand'
                        : 'border-edge-strong group-hover/rad:border-brand',
                  )}
                >
                  <span
                    className={cn(
                      'h-2.5 w-2.5 rounded-full transition-transform duration-150 ease-[var(--ds-ease-spring)]',
                      errorMessage ? 'bg-danger' : 'bg-brand',
                      isChecked ? 'scale-100' : 'scale-0',
                    )}
                  />
                </span>
              </span>

              <span className="flex min-w-0 flex-1 items-start justify-between gap-2">
                <span className="flex min-w-0 items-start gap-2.5">
                  {opt.icon && (
                    <span className="mt-0.5 shrink-0 text-brand">{opt.icon}</span>
                  )}
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-fg-primary leading-snug">
                      {opt.label}
                    </span>
                    {opt.description && (
                      <span className="mt-0.5 block text-xs text-fg-secondary leading-relaxed">
                        {opt.description}
                      </span>
                    )}
                  </span>
                </span>

                {opt.meta && (
                  <span className="prism-nums shrink-0 text-xs font-bold text-brand">
                    {opt.meta}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>
    </FieldWrapper>
  );
}
