import {
  forwardRef,
  useId,
  useMemo,
  useState,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { Check, Eye, EyeOff, KeyRound } from 'lucide-react';
import { cn } from '@/lib/cn';
import { ButtonSpinner } from '@/components/buttons';
import {
  FieldWrapper,
  getControlStateClasses,
  type FormControlStatus,
} from './formShared';

export interface PasswordInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: ReactNode;
  helperText?: ReactNode;
  errorMessage?: string;
  successMessage?: string;
  status?: FormControlStatus;
  isLoading?: boolean;
  /** Hiển thị thanh đo độ mạnh mật khẩu 4 mức và checklist tiêu chí bảo mật thực tế */
  showStrengthMeter?: boolean;
  containerClassName?: string;
}

interface StrengthRuleResult {
  id: string;
  label: string;
  passed: boolean;
}

function evaluatePasswordStrength(pwd: string): {
  score: number;
  levelLabel: string;
  barColor: string;
  rules: StrengthRuleResult[];
} {
  const rules: StrengthRuleResult[] = [
    { id: 'len', label: 'Tối thiểu 8 ký tự', passed: pwd.length >= 8 },
    {
      id: 'case',
      label: 'Chữ hoa & chữ thường',
      passed: /[a-z]/.test(pwd) && /[A-Z]/.test(pwd),
    },
    { id: 'num', label: 'Có ít nhất 1 chữ số', passed: /\d/.test(pwd) },
    {
      id: 'sym',
      label: 'Ký tự đặc biệt (!@#$...)',
      passed: /[^A-Za-z0-9]/.test(pwd),
    },
  ];

  const score = pwd.length === 0 ? 0 : rules.filter((r) => r.passed).length;

  const meta =
    score <= 1
      ? { levelLabel: 'Yếu', barColor: 'bg-danger' }
      : score === 2
        ? { levelLabel: 'Trung bình', barColor: 'bg-warning' }
        : score === 3
          ? { levelLabel: 'Khá mạnh', barColor: 'bg-info' }
          : { levelLabel: 'Rất mạnh', barColor: 'bg-success' };

  return { score, ...meta, rules };
}

/**
 * 3. PasswordInput: Ô nhập mật khẩu có nút Ẩn/Hiện thực tế, phát hiện phím Caps Lock đang bật,
 * và tùy chọn thước đo độ mạnh mật khẩu 4 mức theo thời gian thực.
 */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  (
    {
      id: providedId,
      label = 'Mật khẩu',
      placeholder = 'Nhập mật khẩu...',
      helperText,
      errorMessage,
      successMessage,
      status: explicitStatus,
      isLoading = false,
      showStrengthMeter = false,
      required,
      disabled = false,
      value,
      defaultValue,
      onChange,
      onKeyUp,
      className,
      containerClassName,
      ...rest
    },
    ref,
  ) => {
    const autoId = useId();
    const inputId = providedId ?? autoId;
    const [revealed, setRevealed] = useState(false);
    const [capsLockOn, setCapsLockOn] = useState(false);
    const [uncontrolledVal, setUncontrolledVal] = useState(
      typeof defaultValue === 'string' ? defaultValue : '',
    );

    const currentPassword =
      typeof value === 'string' ? value : uncontrolledVal;

    const strength = useMemo(
      () => evaluatePasswordStrength(currentPassword),
      [currentPassword],
    );

    const effectiveStatus: FormControlStatus = errorMessage
      ? 'error'
      : isLoading
        ? 'loading'
        : successMessage
          ? 'success'
          : (explicitStatus ?? 'default');

    const handleKeyUp = (event: KeyboardEvent<HTMLInputElement>) => {
      if (typeof event.getModifierState === 'function') {
        setCapsLockOn(event.getModifierState('CapsLock'));
      }
      onKeyUp?.(event);
    };

    return (
      <FieldWrapper
        id={inputId}
        label={label}
        labelHint={
          capsLockOn ? (
            <span className="font-semibold text-warning-fg">⇪ Caps Lock đang bật</span>
          ) : undefined
        }
        required={required}
        disabled={disabled}
        helperText={helperText}
        errorMessage={errorMessage}
        successMessage={successMessage}
        className={containerClassName}
      >
        <div
          className={cn(
            'flex min-h-11 w-full items-center gap-2.5 rounded-[var(--ds-radius-md)] border px-3.5 transition-all duration-150',
            getControlStateClasses({ status: effectiveStatus, disabled }),
          )}
        >
          <KeyRound className="h-4 w-4 shrink-0 text-fg-tertiary" />

          <input
            ref={ref}
            id={inputId}
            type={revealed ? 'text' : 'password'}
            disabled={disabled}
            required={required}
            value={value}
            defaultValue={defaultValue}
            placeholder={placeholder}
            aria-invalid={effectiveStatus === 'error' || undefined}
            aria-describedby={`${inputId}-desc`}
            onKeyUp={handleKeyUp}
            onChange={(e) => {
              if (value === undefined) {
                setUncontrolledVal(e.target.value);
              }
              onChange?.(e);
            }}
            className={cn(
              'h-full w-full min-w-0 flex-1 bg-transparent text-base sm:text-sm text-fg-primary placeholder:text-fg-tertiary focus:outline-none disabled:cursor-not-allowed',
              className,
            )}
            {...rest}
          />

          <div className="flex shrink-0 items-center gap-1.5">
            {isLoading && <ButtonSpinner size="sm" className="text-brand" />}

            <button
              type="button"
              disabled={disabled}
              aria-label={revealed ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
              aria-pressed={revealed}
              onClick={() => setRevealed((prev) => !prev)}
              className="prism-focus-ring prism-touch-target inline-flex h-7 w-7 items-center justify-center rounded-[6px] text-fg-tertiary transition-colors hover:bg-subtle hover:text-fg-primary cursor-pointer disabled:pointer-events-none"
            >
              {revealed ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Real-time Password Strength Meter & Checklist */}
        {showStrengthMeter && (
          <div className="mt-1.5 space-y-2 rounded-[10px] border border-edge-subtle bg-subtle/55 p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-fg-secondary">Độ mạnh mật khẩu:</span>
              <span className="font-semibold text-fg-primary">
                {currentPassword.length === 0 ? 'Chưa nhập' : strength.levelLabel}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
              {[1, 2, 3, 4].map((step) => (
                <span
                  key={step}
                  className={cn(
                    'h-1.5 rounded-full transition-colors duration-200',
                    currentPassword.length > 0 && strength.score >= step
                      ? strength.barColor
                      : 'bg-edge-default/60',
                  )}
                />
              ))}
            </div>

            <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2 text-[11px]">
              {strength.rules.map((rule) => (
                <li
                  key={rule.id}
                  className={cn(
                    'flex items-center gap-1.5 transition-colors',
                    rule.passed ? 'text-success-fg font-medium' : 'text-fg-tertiary',
                  )}
                >
                  <Check
                    className={cn(
                      'h-3 w-3 shrink-0',
                      rule.passed ? 'text-success opacity-100' : 'opacity-35',
                    )}
                  />
                  <span>{rule.label}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </FieldWrapper>
    );
  },
);

PasswordInput.displayName = 'PasswordInput';
