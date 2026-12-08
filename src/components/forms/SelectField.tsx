import {
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useClickOutside, useEscapeKey } from '@/hooks/useOverlayTriggers';
import { ButtonSpinner } from '@/components/buttons';
import {
  FieldWrapper,
  getControlStateClasses,
  type FormControlStatus,
} from './formShared';

export interface SelectOption {
  value: string;
  label: string;
  description?: string;
  group?: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface SelectFieldProps {
  name?: string;
  label?: ReactNode;
  placeholder?: string;
  options: SelectOption[];
  multiple?: boolean;
  value?: string | string[];
  defaultValue?: string | string[];
  onChange?: (nextValue: string | string[]) => void;
  onBlur?: () => void;
  searchable?: boolean;
  searchPlaceholder?: string;
  clearable?: boolean;
  maxVisibleTags?: number;
  required?: boolean;
  disabled?: boolean;
  isLoading?: boolean;
  helperText?: ReactNode;
  errorMessage?: string;
  successMessage?: string;
  className?: string;
}

/**
 * 4. SelectField: Hỗ trợ cả Select đơn và Multi-Select dạng Tag trong cùng một kiến trúc,
 * tích hợp ô lọc tìm kiếm nhanh, chọn tất cả, xóa từng Tag và điều hướng bàn phím chuẩn.
 */
export function SelectField({
  name,
  label,
  placeholder = 'Chọn một mục...',
  options,
  multiple = false,
  value: controlledValue,
  defaultValue,
  onChange,
  onBlur,
  searchable = true,
  searchPlaceholder = 'Lọc nhanh danh sách...',
  clearable = true,
  maxVisibleTags = 3,
  required = false,
  disabled = false,
  isLoading = false,
  helperText,
  errorMessage,
  successMessage,
  className,
}: SelectFieldProps) {
  const triggerId = useId();
  const listboxId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [internalVal, setInternalVal] = useState<string | string[]>(
    () => defaultValue ?? (multiple ? [] : ''),
  );
  const [open, setOpen] = useState(false);
  const [filterQuery, setFilterQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const currentVal = controlledValue !== undefined ? controlledValue : internalVal;

  const selectedArray: string[] = useMemo(() => {
    if (Array.isArray(currentVal)) return currentVal;
    return currentVal ? [currentVal] : [];
  }, [currentVal]);

  const closeDropdown = () => {
    if (open) {
      setOpen(false);
      setFilterQuery('');
      onBlur?.();
    }
  };

  useClickOutside([containerRef], closeDropdown, open);
  useEscapeKey(() => {
    closeDropdown();
    triggerRef.current?.focus();
  }, open);

  const filteredOptions = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        opt.description?.toLowerCase().includes(q) ||
        opt.group?.toLowerCase().includes(q),
    );
  }, [options, filterQuery]);

  const commitChange = (next: string | string[]) => {
    if (controlledValue === undefined) {
      setInternalVal(next);
    }
    onChange?.(next);
  };

  const toggleOption = (opt: SelectOption) => {
    if (opt.disabled || disabled) return;
    if (multiple) {
      const exists = selectedArray.includes(opt.value);
      const next = exists
        ? selectedArray.filter((v) => v !== opt.value)
        : [...selectedArray, opt.value];
      commitChange(next);
    } else {
      commitChange(opt.value);
      closeDropdown();
      triggerRef.current?.focus();
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (disabled) return;

    if (!open) {
      if (
        event.key === 'Enter' ||
        event.key === ' ' ||
        event.key === 'ArrowDown'
      ) {
        event.preventDefault();
        setOpen(true);
        setActiveIndex(0);
        window.setTimeout(() => searchInputRef.current?.focus(), 15);
      }
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (filteredOptions.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filteredOptions.length);
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (filteredOptions.length > 0) {
        setActiveIndex(
          (prev) => (prev - 1 + filteredOptions.length) % filteredOptions.length,
        );
      }
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = filteredOptions[activeIndex];
      if (target && !target.disabled) {
        toggleOption(target);
      }
    }
  };

  const effectiveStatus: FormControlStatus = errorMessage
    ? 'error'
    : isLoading
      ? 'loading'
      : successMessage
        ? 'success'
        : 'default';

  const selectedOptions = useMemo(
    () =>
      selectedArray
        .map((val) => options.find((o) => o.value === val))
        .filter((o): o is SelectOption => Boolean(o)),
    [selectedArray, options],
  );

  const enabledOptions = options.filter((o) => !o.disabled);

  return (
    <FieldWrapper
      id={triggerId}
      label={label}
      required={required}
      disabled={disabled}
      helperText={helperText}
      errorMessage={errorMessage}
      successMessage={successMessage}
      className={className}
    >
      <div ref={containerRef} className="relative w-full">
        {name && (
          <input
            type="hidden"
            name={name}
            value={multiple ? selectedArray.join(',') : (selectedArray[0] ?? '')}
          />
        )}

        {/* Combobox Trigger Surface */}
        <div
          ref={triggerRef}
          id={triggerId}
          role="combobox"
          tabIndex={disabled ? -1 : 0}
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-controls={open ? listboxId : undefined}
          aria-invalid={effectiveStatus === 'error' || undefined}
          onClick={() => {
            if (disabled) return;
            const nextOpen = !open;
            setOpen(nextOpen);
            if (nextOpen) {
              window.setTimeout(() => searchInputRef.current?.focus(), 15);
            }
          }}
          onKeyDown={handleKeyDown}
          className={cn(
            'prism-focus-ring flex min-h-11 w-full items-center justify-between gap-2 rounded-[var(--ds-radius-md)] border px-3 py-1.5 transition-all duration-150 cursor-pointer select-none',
            getControlStateClasses({ status: effectiveStatus, disabled }),
          )}
        >
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
            {selectedOptions.length === 0 ? (
              <span className="text-base sm:text-sm text-fg-tertiary truncate">
                {placeholder}
              </span>
            ) : multiple ? (
              <>
                {selectedOptions.slice(0, maxVisibleTags).map((opt) => (
                  <span
                    key={opt.value}
                    className="inline-flex max-w-[180px] items-center gap-1 rounded-[6px] border border-brand-border bg-brand-soft px-2 py-0.5 text-xs font-semibold text-brand"
                  >
                    <span className="truncate">{opt.label}</span>
                    {!disabled && (
                      <button
                        type="button"
                        aria-label={`Bỏ chọn ${opt.label}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleOption(opt);
                        }}
                        className="rounded-full p-0.5 hover:bg-brand/15 cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                  </span>
                ))}
                {selectedOptions.length > maxVisibleTags && (
                  <span className="prism-nums rounded-[6px] bg-subtle px-2 py-0.5 text-xs font-semibold text-fg-secondary">
                    +{selectedOptions.length - maxVisibleTags} mục
                  </span>
                )}
              </>
            ) : (
              <span className="flex min-w-0 items-center gap-2 text-base sm:text-sm font-medium text-fg-primary">
                {selectedOptions[0].icon && (
                  <span className="shrink-0 text-brand">{selectedOptions[0].icon}</span>
                )}
                <span className="truncate">{selectedOptions[0].label}</span>
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {clearable && selectedOptions.length > 0 && !disabled && !isLoading && (
              <button
                type="button"
                aria-label="Xóa toàn bộ lựa chọn"
                onClick={(e) => {
                  e.stopPropagation();
                  commitChange(multiple ? [] : '');
                }}
                className="prism-focus-ring rounded-full p-0.5 text-fg-tertiary hover:bg-subtle hover:text-fg-primary cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}

            {isLoading ? (
              <ButtonSpinner size="sm" className="text-brand" />
            ) : (
              <ChevronDown
                className={cn(
                  'h-4 w-4 text-fg-tertiary transition-transform duration-200',
                  open && 'rotate-180 text-brand',
                )}
              />
            )}
          </div>
        </div>

        {/* Floating Options Listbox */}
        {open && !disabled && (
          <div className="absolute top-full left-0 z-40 mt-2 w-full overflow-hidden rounded-[14px] border border-edge-default bg-surface-2 shadow-floating">
            {searchable && (
              <div className="flex items-center gap-2 border-b border-edge-subtle px-3 py-2">
                <Search className="h-3.5 w-3.5 shrink-0 text-fg-tertiary" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={filterQuery}
                  placeholder={searchPlaceholder}
                  onChange={(e) => {
                    setFilterQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={handleKeyDown}
                  className="w-full bg-transparent text-base sm:text-xs text-fg-primary placeholder:text-fg-tertiary focus:outline-none"
                />
              </div>
            )}

            {multiple && enabledOptions.length > 0 && (
              <div className="flex items-center justify-between border-b border-edge-subtle bg-subtle/45 px-3 py-1.5 text-[11px]">
                <span className="prism-nums text-fg-tertiary">
                  Đã chọn {selectedArray.length}/{enabledOptions.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => commitChange(enabledOptions.map((o) => o.value))}
                    className="font-semibold text-brand hover:underline cursor-pointer"
                  >
                    Chọn tất cả
                  </button>
                  {selectedArray.length > 0 && (
                    <button
                      type="button"
                      onClick={() => commitChange([])}
                      className="font-medium text-fg-tertiary hover:text-fg-primary cursor-pointer"
                    >
                      Bỏ hết
                    </button>
                  )}
                </div>
              </div>
            )}

            <ul
              id={listboxId}
              role="listbox"
              aria-multiselectable={multiple || undefined}
              className="max-h-60 overflow-y-auto p-1.5 space-y-0.5"
            >
              {filteredOptions.length > 0 ? (
                filteredOptions.map((opt, idx) => {
                  const isSelected = selectedArray.includes(opt.value);
                  const isHighlighted = idx === activeIndex;

                  return (
                    <li
                      key={opt.value}
                      role="option"
                      aria-selected={isSelected}
                      aria-disabled={opt.disabled || undefined}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => toggleOption(opt)}
                      className={cn(
                        'flex items-center justify-between gap-3 rounded-[9px] px-3 py-2 text-xs sm:text-sm transition-colors cursor-pointer select-none',
                        opt.disabled && 'opacity-40 pointer-events-none',
                        isSelected
                          ? 'bg-brand-soft/80 text-brand font-semibold'
                          : isHighlighted
                            ? 'bg-subtle text-fg-primary'
                            : 'text-fg-primary hover:bg-subtle',
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        {opt.icon && (
                          <span className="shrink-0 text-brand">{opt.icon}</span>
                        )}
                        <span className="min-w-0">
                          <span className="block truncate">{opt.label}</span>
                          {opt.description && (
                            <span className="block text-[11px] font-normal text-fg-tertiary truncate">
                              {opt.description}
                            </span>
                          )}
                        </span>
                      </span>

                      {isSelected && (
                        <Check className="h-4 w-4 shrink-0 text-brand" />
                      )}
                    </li>
                  );
                })
              ) : (
                <li className="px-3 py-5 text-center text-xs text-fg-tertiary">
                  Không có lựa chọn khớp từ khóa
                </li>
              )}
            </ul>
          </div>
        )}
      </div>
    </FieldWrapper>
  );
}
