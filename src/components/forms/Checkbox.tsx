import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { Check, Minus } from 'lucide-react';
import { cn } from '@/lib/cn';
import { ButtonSpinner } from '@/components/buttons';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: ReactNode;
  description?: ReactNode;
  /** Trạng thái chọn một phần (dùng cho ô "Chọn tất cả" ở bảng/nhóm) */
  indeterminate?: boolean;
  variant?: 'inline' | 'card';
  isLoading?: boolean;
  errorMessage?: string;
  successMessage?: string;
}

/**
 * 5. Checkbox: Hỗ trợ cả hộp kiểm dòng tiêu chuẩn và Rich Selection Card,
 * đồng bộ thuộc tính DOM indeterminate thực tế và đầy đủ trạng thái Loading/Error/Success.
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      id: providedId,
      label,
      description,
      indeterminate = false,
      variant = 'inline',
      isLoading = false,
      errorMessage,
      successMessage,
      checked,
      defaultChecked,
      disabled = false,
      className,
      ...rest
    },
    forwardedRef,
  ) => {
    const autoId = useId();
    const inputId = providedId ?? autoId;
    const internalRef = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
      if (internalRef.current) {
        internalRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    const setRefs = (node: HTMLInputElement | null) => {
      internalRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    };

    const isDisabled = disabled || isLoading;

    return (
      <div className={cn('flex flex-col gap-1', className)}>
        <label
          htmlFor={inputId}
          className={cn(
            'group/chk relative flex items-start gap-3 select-none transition-all duration-150',
            isDisabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
            variant === 'card' && [
              'rounded-[12px] border p-3.5 shadow-2xs',
              errorMessage
                ? 'border-danger bg-danger-soft/30'
                : checked || indeterminate
                  ? 'border-brand bg-brand-soft/45'
                  : 'border-edge-subtle bg-surface-1 hover:border-edge-strong',
            ],
          )}
        >
          <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
            <input
              ref={setRefs}
              id={inputId}
              type="checkbox"
              checked={checked}
              defaultChecked={defaultChecked}
              disabled={isDisabled}
              aria-invalid={Boolean(errorMessage) || undefined}
              className="peer sr-only"
              {...rest}
            />

            <span
              aria-hidden="true"
              className={cn(
                'flex h-5 w-5 items-center justify-center rounded-[6px] border-[1.5px] bg-surface-1 transition-all duration-150',
                'peer-focus-visible:ring-2 peer-focus-visible:ring-brand peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface-1',
                errorMessage
                  ? 'border-danger peer-checked:border-danger peer-checked:bg-danger'
                  : successMessage
                    ? 'border-success peer-checked:border-success peer-checked:bg-success'
                    : 'border-edge-strong group-hover/chk:border-brand peer-checked:border-brand peer-checked:bg-brand peer-checked:shadow-[0_2px_10px_-1px_var(--ds-primary-glow)]',
                indeterminate && 'border-brand bg-brand text-on-brand',
                'text-transparent peer-checked:text-on-brand',
              )}
            >
              {isLoading ? (
                <ButtonSpinner size="sm" className="h-3 w-3 text-brand peer-checked:text-on-brand" />
              ) : indeterminate ? (
                <Minus className="h-3.5 w-3.5 stroke-[3] text-on-brand" />
              ) : (
                <Check className="h-3.5 w-3.5 stroke-[3] transition-transform duration-150 ease-[var(--ds-ease-spring)]" />
              )}
            </span>
          </span>

          {(label || description) && (
            <span className="min-w-0 flex-1">
              {label && (
                <span className="block text-sm font-medium text-fg-primary leading-snug">
                  {label}
                </span>
              )}
              {description && (
                <span className="mt-0.5 block text-xs text-fg-secondary leading-relaxed">
                  {description}
                </span>
              )}
            </span>
          )}
        </label>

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
  },
);

Checkbox.displayName = 'Checkbox';
