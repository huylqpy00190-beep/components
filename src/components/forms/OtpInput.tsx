import {
  Fragment,
  useId,
  useRef,
  useState,
  type ClipboardEvent,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { cn } from '@/lib/cn';
import { ButtonSpinner } from '@/components/buttons';
import { FieldWrapper } from './formShared';

export interface OtpInputProps {
  name?: string;
  label?: ReactNode;
  length?: 4 | 6;
  value?: string;
  defaultValue?: string;
  onChange?: (code: string) => void;
  /** Tự động kích hoạt ngay khi điền hoặc dán đủ tất cả các ô */
  onComplete?: (fullCode: string) => void;
  numericOnly?: boolean;
  masked?: boolean;
  disabled?: boolean;
  isLoading?: boolean;
  helperText?: ReactNode;
  errorMessage?: string;
  successMessage?: string;
  className?: string;
}

/**
 * 10. OtpInput: Chuỗi ô nhập mã xác thực 4/6 ký tự tự động nhảy ô, hỗ trợ phím Backspace/←/→
 * và cho phép Dán (Ctrl/Cmd + V) toàn bộ mã xác thực một lần.
 */
export function OtpInput({
  name,
  label = 'Mã xác thực OTP',
  length = 6,
  value: controlledValue,
  defaultValue = '',
  onChange,
  onComplete,
  numericOnly = true,
  masked = false,
  disabled = false,
  isLoading = false,
  helperText,
  errorMessage,
  successMessage,
  className,
}: OtpInputProps) {
  const groupId = useId();
  const cellRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [internalCode, setInternalCode] = useState(defaultValue.slice(0, length));

  const code = controlledValue !== undefined ? controlledValue : internalCode;
  const chars = Array.from({ length }, (_, idx) => code[idx] ?? '');
  const isDisabled = disabled || isLoading;

  const sanitize = (raw: string): string =>
    numericOnly ? raw.replace(/\D/g, '') : raw.replace(/\s+/g, '');

  const commitChars = (nextChars: string[]) => {
    const joined = nextChars.join('');
    if (controlledValue === undefined) {
      setInternalCode(joined);
    }
    onChange?.(joined);
    if (nextChars.every((ch) => ch.length === 1)) {
      onComplete?.(joined);
    }
  };

  const handleCellInput = (index: number, rawVal: string) => {
    if (isDisabled) return;
    const clean = sanitize(rawVal);
    if (!clean) return;

    // Trường hợp bàn phím di động hoặc autocomplete điền nhiều ký tự cùng lúc
    if (clean.length > 1) {
      const next = [...chars];
      let cursor = index;
      for (const ch of clean) {
        if (cursor >= length) break;
        next[cursor] = ch;
        cursor += 1;
      }
      commitChars(next);
      cellRefs.current[Math.min(cursor, length - 1)]?.focus();
      return;
    }

    const next = [...chars];
    next[index] = clean[0];
    commitChars(next);
    if (index < length - 1) {
      cellRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (isDisabled) return;

    if (event.key === 'Backspace') {
      event.preventDefault();
      const next = [...chars];
      if (next[index]) {
        next[index] = '';
        commitChars(next);
      } else if (index > 0) {
        next[index - 1] = '';
        commitChars(next);
        cellRefs.current[index - 1]?.focus();
      }
    } else if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      cellRefs.current[index - 1]?.focus();
    } else if (event.key === 'ArrowRight' && index < length - 1) {
      event.preventDefault();
      cellRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    if (isDisabled) return;
    event.preventDefault();
    const pasted = sanitize(event.clipboardData.getData('text')).slice(0, length);
    if (!pasted) return;

    const next = Array.from({ length }, (_, idx) => pasted[idx] ?? '');
    commitChars(next);
    const focusIdx = Math.min(pasted.length, length - 1);
    cellRefs.current[focusIdx]?.focus();
  };

  const midPoint = length / 2;

  return (
    <FieldWrapper
      id={`${groupId}-0`}
      label={label}
      labelHint={isLoading ? <ButtonSpinner size="sm" className="text-brand" /> : undefined}
      disabled={disabled}
      helperText={helperText}
      errorMessage={errorMessage}
      successMessage={successMessage}
      className={className}
    >
      {name && <input type="hidden" name={name} value={chars.join('')} />}

      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        {chars.map((ch, idx) => (
          <Fragment key={idx}>
            {idx === midPoint && (
              <span
                aria-hidden="true"
                className="px-0.5 font-mono text-sm font-bold text-fg-disabled select-none"
              >
                –
              </span>
            )}
            <input
              ref={(el) => {
                cellRefs.current[idx] = el;
              }}
              id={`${groupId}-${idx}`}
              type={masked ? 'password' : 'text'}
              inputMode={numericOnly ? 'numeric' : 'text'}
              autoComplete={idx === 0 ? 'one-time-code' : 'off'}
              maxLength={length}
              disabled={isDisabled}
              value={ch}
              aria-label={`Ký tự OTP thứ ${idx + 1}`}
              aria-invalid={Boolean(errorMessage) || undefined}
              onChange={(e) => handleCellInput(idx, e.target.value.slice(-1))}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              onPaste={handlePaste}
              onFocus={(e) => e.currentTarget.select()}
              className={cn(
                'prism-nums h-11 w-10 sm:h-12.5 sm:w-12 rounded-[10px] border bg-surface-1 text-center font-mono text-lg font-bold text-fg-primary shadow-2xs transition-all duration-150 focus:outline-none disabled:cursor-not-allowed disabled:opacity-55',
                errorMessage
                  ? 'border-danger focus:border-danger focus:ring-3 focus:ring-danger/20'
                  : successMessage
                    ? 'border-success bg-success-soft/30 focus:border-success focus:ring-3 focus:ring-success/20'
                    : ch
                      ? 'border-brand bg-brand-soft/25 focus:ring-3 focus:ring-brand/20'
                      : 'border-edge-default hover:border-edge-strong focus:border-brand focus:ring-3 focus:ring-brand/20',
              )}
            />
          </Fragment>
        ))}
      </div>
    </FieldWrapper>
  );
}
