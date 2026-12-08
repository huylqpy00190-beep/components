import { useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useClickOutside, useEscapeKey } from '@/hooks/useOverlayTriggers';
import { ButtonSpinner } from '@/components/buttons';
import {
  FieldWrapper,
  getControlStateClasses,
  type FormControlStatus,
} from './formShared';

export interface DateRangeValue {
  start: string;
  end: string;
}

export interface DatePickerProps {
  name?: string;
  label?: ReactNode;
  placeholder?: string;
  mode?: 'single' | 'range';
  /** Định dạng ISO 'YYYY-MM-DD' cho chế độ single */
  value?: string;
  defaultValue?: string;
  onChange?: (isoDate: string) => void;
  /** Giá trị khoảng ngày { start, end } cho chế độ range */
  rangeValue?: DateRangeValue;
  onRangeChange?: (range: DateRangeValue) => void;
  minDate?: string;
  maxDate?: string;
  showPresets?: boolean;
  clearable?: boolean;
  required?: boolean;
  disabled?: boolean;
  isLoading?: boolean;
  helperText?: ReactNode;
  errorMessage?: string;
  successMessage?: string;
  className?: string;
}

const WEEKDAYS_VI = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function formatViDate(iso: string): string {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  if (!y || !m || !d) return iso;
  return `${d}/${m}/${y}`;
}

/**
 * 8. DatePicker: Bộ chọn ngày đơn & khoảng ngày (Date Range) không phụ thuộc thư viện nặng,
 * có dải tô sáng khoảng chọn, các mốc chọn nhanh (Presets) và giới hạn minDate/maxDate.
 */
export function DatePicker({
  name,
  label,
  placeholder,
  mode = 'single',
  value: controlledSingle,
  defaultValue = '',
  onChange,
  rangeValue: controlledRange,
  onRangeChange,
  minDate,
  maxDate,
  showPresets = true,
  clearable = true,
  required = false,
  disabled = false,
  isLoading = false,
  helperText,
  errorMessage,
  successMessage,
  className,
}: DatePickerProps) {
  const triggerId = useId();
  const containerRef = useRef<HTMLDivElement>(null);

  const [internalSingle, setInternalSingle] = useState(defaultValue);
  const [internalRange, setInternalRange] = useState<DateRangeValue>({
    start: '',
    end: '',
  });
  const [hoverIso, setHoverIso] = useState<string>('');
  const [open, setOpen] = useState(false);

  const singleVal =
    controlledSingle !== undefined ? controlledSingle : internalSingle;
  const rangeVal =
    controlledRange !== undefined ? controlledRange : internalRange;

  const initialAnchor = useMemo(() => {
    const seed = mode === 'single' ? singleVal : rangeVal.start;
    if (seed) {
      const parsed = new Date(`${seed}T00:00:00`);
      if (!Number.isNaN(parsed.getTime())) return parsed;
    }
    return new Date();
  }, [mode, singleVal, rangeVal.start]);

  const [viewYear, setViewYear] = useState(initialAnchor.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialAnchor.getMonth());

  useClickOutside([containerRef], () => setOpen(false), open);
  useEscapeKey(() => setOpen(false), open);

  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    // Chuyển Sunday(0)..Saturday(6) -> Monday(0)..Sunday(6)
    const startOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

    const cells: Array<{ iso: string; dayNum: number; currentMonth: boolean }> = [];

    const prevMonthDays = new Date(viewYear, viewMonth, 0).getDate();
    for (let i = startOffset - 1; i >= 0; i--) {
      const d = new Date(viewYear, viewMonth - 1, prevMonthDays - i);
      cells.push({ iso: toIsoDate(d), dayNum: d.getDate(), currentMonth: false });
    }

    for (let dNum = 1; dNum <= daysInMonth; dNum++) {
      const d = new Date(viewYear, viewMonth, dNum);
      cells.push({ iso: toIsoDate(d), dayNum: dNum, currentMonth: true });
    }

    const remaining = (7 - (cells.length % 7)) % 7;
    for (let nextD = 1; nextD <= remaining; nextD++) {
      const d = new Date(viewYear, viewMonth + 1, nextD);
      cells.push({ iso: toIsoDate(d), dayNum: nextD, currentMonth: false });
    }

    return cells;
  }, [viewYear, viewMonth]);

  const isOutOfBounds = (iso: string): boolean => {
    if (minDate && iso < minDate) return true;
    if (maxDate && iso > maxDate) return true;
    return false;
  };

  const commitSingle = (iso: string) => {
    if (controlledSingle === undefined) setInternalSingle(iso);
    onChange?.(iso);
  };

  const commitRange = (next: DateRangeValue) => {
    if (controlledRange === undefined) setInternalRange(next);
    onRangeChange?.(next);
  };

  const handleSelectDay = (iso: string) => {
    if (isOutOfBounds(iso)) return;

    if (mode === 'single') {
      commitSingle(iso);
      setOpen(false);
      return;
    }

    // Range selection logic
    if (!rangeVal.start || (rangeVal.start && rangeVal.end)) {
      commitRange({ start: iso, end: '' });
    } else if (iso < rangeVal.start) {
      commitRange({ start: iso, end: rangeVal.start });
      setOpen(false);
    } else {
      commitRange({ start: rangeVal.start, end: iso });
      setOpen(false);
    }
  };

  const applyPreset = (daysOffset: number | 'this-month') => {
    const today = new Date();
    const todayIso = toIsoDate(today);

    if (mode === 'single') {
      commitSingle(todayIso);
      setViewYear(today.getFullYear());
      setViewMonth(today.getMonth());
      setOpen(false);
      return;
    }

    if (daysOffset === 'this-month') {
      const first = toIsoDate(new Date(today.getFullYear(), today.getMonth(), 1));
      commitRange({ start: first, end: todayIso });
    } else {
      const past = new Date(today);
      past.setDate(today.getDate() - daysOffset);
      commitRange({ start: toIsoDate(past), end: todayIso });
    }
    setOpen(false);
  };

  const shiftMonth = (delta: number) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const displayText =
    mode === 'single'
      ? formatViDate(singleVal)
      : rangeVal.start
        ? `${formatViDate(rangeVal.start)} → ${
            rangeVal.end ? formatViDate(rangeVal.end) : 'Chọn ngày cuối...'
          }`
        : '';

  const effectivePlaceholder =
    placeholder ??
    (mode === 'single' ? 'Chọn ngày (dd/mm/yyyy)' : 'Chọn khoảng thời gian');

  const effectiveStatus: FormControlStatus = errorMessage
    ? 'error'
    : isLoading
      ? 'loading'
      : successMessage
        ? 'success'
        : 'default';

  const todayIso = toIsoDate(new Date());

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
            value={
              mode === 'single'
                ? singleVal
                : rangeVal.start
                  ? `${rangeVal.start}..${rangeVal.end}`
                  : ''
            }
          />
        )}

        <div
          id={triggerId}
          role="button"
          tabIndex={disabled ? -1 : 0}
          aria-expanded={open}
          aria-haspopup="dialog"
          onClick={() => !disabled && setOpen((prev) => !prev)}
          onKeyDown={(e) => {
            if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              setOpen((prev) => !prev);
            }
          }}
          className={cn(
            'prism-focus-ring flex min-h-11 w-full items-center justify-between gap-2 rounded-[var(--ds-radius-md)] border px-3.5 transition-all duration-150 cursor-pointer select-none',
            getControlStateClasses({ status: effectiveStatus, disabled }),
          )}
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <Calendar className="h-4 w-4 shrink-0 text-brand" />
            <span
              className={cn(
                'prism-nums truncate text-base sm:text-sm',
                displayText ? 'font-medium text-fg-primary' : 'text-fg-tertiary',
              )}
            >
              {displayText || effectivePlaceholder}
            </span>
          </span>

          <span className="flex shrink-0 items-center gap-1.5">
            {clearable && displayText && !disabled && !isLoading && (
              <button
                type="button"
                aria-label="Xóa ngày đã chọn"
                onClick={(e) => {
                  e.stopPropagation();
                  if (mode === 'single') commitSingle('');
                  else commitRange({ start: '', end: '' });
                }}
                className="prism-focus-ring rounded-full p-0.5 text-fg-tertiary hover:bg-subtle hover:text-fg-primary cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            {isLoading && <ButtonSpinner size="sm" className="text-brand" />}
          </span>
        </div>

        {/* Calendar Popover */}
        {open && !disabled && (
          <div
            role="dialog"
            aria-label="Lịch chọn ngày"
            className="absolute top-full left-0 z-40 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-[16px] border border-edge-default bg-surface-2 p-4 shadow-floating"
          >
            {/* Month Header */}
            <div className="mb-3 flex items-center justify-between">
              <button
                type="button"
                aria-label="Tháng trước"
                onClick={() => shiftMonth(-1)}
                className="prism-focus-ring inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-edge-subtle bg-surface-1 text-fg-secondary hover:text-fg-primary cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <span className="prism-nums text-sm font-bold text-fg-primary">
                Tháng {viewMonth + 1}, {viewYear}
              </span>

              <button
                type="button"
                aria-label="Tháng sau"
                onClick={() => shiftMonth(1)}
                className="prism-focus-ring inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-edge-subtle bg-surface-1 text-fg-secondary hover:text-fg-primary cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Weekday Headers */}
            <div className="mb-1 grid grid-cols-7 text-center text-[11px] font-semibold text-fg-tertiary">
              {WEEKDAYS_VI.map((wd) => (
                <span key={wd} className="py-1">
                  {wd}
                </span>
              ))}
            </div>

            {/* 7-Column Days Grid */}
            <div className="grid grid-cols-7 gap-1">
              {calendarCells.map((cell) => {
                const out = isOutOfBounds(cell.iso);
                const isToday = cell.iso === todayIso;

                const previewEnd =
                  mode === 'range' && rangeVal.start && !rangeVal.end && hoverIso
                    ? hoverIso
                    : rangeVal.end;

                const rangeMin =
                  rangeVal.start && previewEnd
                    ? rangeVal.start < previewEnd
                      ? rangeVal.start
                      : previewEnd
                    : '';
                const rangeMax =
                  rangeVal.start && previewEnd
                    ? rangeVal.start > previewEnd
                      ? rangeVal.start
                      : previewEnd
                    : '';

                const isSelectedSingle = mode === 'single' && cell.iso === singleVal;
                const isRangeEdge =
                  mode === 'range' &&
                  (cell.iso === rangeVal.start || cell.iso === rangeVal.end);
                const isInRange =
                  mode === 'range' &&
                  Boolean(rangeMin && rangeMax) &&
                  cell.iso > rangeMin &&
                  cell.iso < rangeMax;

                return (
                  <button
                    key={cell.iso}
                    type="button"
                    disabled={out}
                    onMouseEnter={() => setHoverIso(cell.iso)}
                    onMouseLeave={() => setHoverIso('')}
                    onClick={() => handleSelectDay(cell.iso)}
                    className={cn(
                      'prism-focus-ring prism-nums flex h-9 w-full items-center justify-center rounded-[8px] text-xs font-medium transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed',
                      !cell.currentMonth && 'text-fg-disabled',
                      cell.currentMonth && 'text-fg-primary',
                      isToday && !isSelectedSingle && !isRangeEdge && 'ring-1 ring-brand text-brand font-bold',
                      isInRange && 'bg-brand-soft text-brand rounded-[4px]',
                      (isSelectedSingle || isRangeEdge) &&
                        'bg-brand text-on-brand font-bold shadow-2xs',
                      !isSelectedSingle && !isRangeEdge && !isInRange && 'hover:bg-subtle',
                    )}
                  >
                    {cell.dayNum}
                  </button>
                );
              })}
            </div>

            {/* Quick Presets */}
            {showPresets && (
              <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-edge-subtle pt-3">
                {mode === 'single' ? (
                  <button
                    type="button"
                    onClick={() => applyPreset(0)}
                    className="prism-focus-ring rounded-full border border-edge-subtle bg-subtle px-2.5 py-1 text-[11px] font-semibold text-brand hover:border-brand cursor-pointer"
                  >
                    Chọn hôm nay
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => applyPreset(6)}
                      className="prism-focus-ring rounded-full border border-edge-subtle bg-subtle px-2.5 py-1 text-[11px] font-medium text-fg-secondary hover:border-brand hover:text-brand cursor-pointer"
                    >
                      7 ngày qua
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPreset(29)}
                      className="prism-focus-ring rounded-full border border-edge-subtle bg-subtle px-2.5 py-1 text-[11px] font-medium text-fg-secondary hover:border-brand hover:text-brand cursor-pointer"
                    >
                      30 ngày qua
                    </button>
                    <button
                      type="button"
                      onClick={() => applyPreset('this-month')}
                      className="prism-focus-ring rounded-full border border-edge-subtle bg-subtle px-2.5 py-1 text-[11px] font-medium text-fg-secondary hover:border-brand hover:text-brand cursor-pointer"
                    >
                      Tháng này
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </FieldWrapper>
  );
}
