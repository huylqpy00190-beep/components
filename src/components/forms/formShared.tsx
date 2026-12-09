import type { ReactNode } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/cn';

export type FormControlStatus = 'default' | 'loading' | 'success' | 'error';

export interface FieldWrapperProps {
  id?: string;
  label?: ReactNode;
  labelHint?: ReactNode;
  required?: boolean;
  disabled?: boolean;
  helperText?: ReactNode;
  errorMessage?: string;
  successMessage?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Resolve surface & border classes consistently across Input, Select, DatePicker, OTP, etc.
 */
export function getControlStateClasses({
  status = 'default',
  disabled = false,
  variant = 'outlined',
}: {
  status?: FormControlStatus;
  disabled?: boolean;
  variant?: 'outlined' | 'filled';
}): string {
  if (disabled) {
    return 'border-edge-subtle bg-subtle text-fg-disabled cursor-not-allowed opacity-65';
  }

  const baseBg =
    variant === 'filled'
      ? 'bg-subtle/80 focus-within:bg-surface-1'
      : 'bg-surface-1';

  if (status === 'error') {
    return cn(
      baseBg,
      'border-danger text-fg-primary focus-within:border-danger focus-within:ring-3 focus-within:ring-danger/18',
    );
  }

  if (status === 'success') {
    return cn(
      baseBg,
      'border-success text-fg-primary focus-within:border-success focus-within:ring-3 focus-within:ring-success/18',
    );
  }

  return cn(
    baseBg,
    'border-edge-default text-fg-primary shadow-tactile transition-all duration-200 hover:border-brand/50 focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/16',
  );
}

/**
 * FieldWrapper: Quản lý thống nhất Label, dấu bắt buộc (*), HelperText, ErrorMessage (role="alert")
 * và SuccessMessage cho toàn bộ các thành phần Nhóm D (Chống lặp code).
 */
export function FieldWrapper({
  id,
  label,
  labelHint,
  required = false,
  disabled = false,
  helperText,
  errorMessage,
  successMessage,
  className,
  children,
}: FieldWrapperProps) {
  const descriptionId = id ? `${id}-desc` : undefined;

  return (
    <div className={cn('flex w-full flex-col gap-1.5', className)}>
      {(label || labelHint) && (
        <div className="flex items-baseline justify-between gap-2">
          {label ? (
            <label
              htmlFor={id}
              className={cn(
                'text-sm font-medium text-fg-primary select-none',
                disabled && 'text-fg-disabled',
              )}
            >
              {label}
              {required && (
                <span aria-hidden="true" className="ml-1 font-bold text-danger">
                  *
                </span>
              )}
            </label>
          ) : (
            <span />
          )}

          {labelHint && (
            <span className="prism-nums text-xs text-fg-tertiary">{labelHint}</span>
          )}
        </div>
      )}

      {children}

      {errorMessage ? (
        <p
          id={descriptionId}
          role="alert"
          className="inline-flex items-start gap-1.5 text-xs font-medium text-danger-fg"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-danger" />
          <span>{errorMessage}</span>
        </p>
      ) : successMessage ? (
        <p
          id={descriptionId}
          role="status"
          className="inline-flex items-start gap-1.5 text-xs font-medium text-success-fg"
        >
          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
          <span>{successMessage}</span>
        </p>
      ) : helperText ? (
        <p id={descriptionId} className="text-xs text-fg-tertiary leading-relaxed">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
