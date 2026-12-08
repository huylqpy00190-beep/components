import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { Clock, CornerDownLeft, Search, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useClickOutside, useEscapeKey } from '@/hooks/useOverlayTriggers';
import { ButtonSpinner } from '@/components/buttons';
import { FieldWrapper, getControlStateClasses } from './formShared';

export interface SearchSuggestionItem {
  id: string;
  label: string;
  category?: string;
  description?: string;
  icon?: ReactNode;
}

export interface SearchBarProps {
  label?: ReactNode;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (query: string) => void;
  /** Callback tìm kiếm có hỗ trợ debounce tự động để nối API */
  onSearch?: (query: string) => void;
  onSelectSuggestion?: (item: SearchSuggestionItem) => void;
  suggestions?: SearchSuggestionItem[];
  recentSearches?: string[];
  /** Tự lọc danh sách suggestions phía client nếu không tự lọc từ API */
  filterSuggestionsLocally?: boolean;
  debounceMs?: number;
  isLoading?: boolean;
  disabled?: boolean;
  shortcutHint?: string;
  /** Lắng nghe phím tắt toàn cục (⌘K hoặc Ctrl+K) để focus nhanh vào ô tìm kiếm */
  enableGlobalShortcut?: boolean;
  helperText?: ReactNode;
  errorMessage?: string;
  className?: string;
}

function HighlightMatch({ text, query }: { text: string; query: string }) {
  const trimmed = query.trim();
  if (!trimmed) return <>{text}</>;
  const lowerText = text.toLowerCase();
  const lowerQuery = trimmed.toLowerCase();
  const idx = lowerText.indexOf(lowerQuery);
  if (idx === -1) return <>{text}</>;

  return (
    <>
      {text.slice(0, idx)}
      <mark className="rounded-[3px] bg-brand-soft px-0.5 font-bold text-brand">
        {text.slice(idx, idx + trimmed.length)}
      </mark>
      {text.slice(idx + trimmed.length)}
    </>
  );
}

/**
 * 2. SearchBar: Thanh tìm kiếm hoạt động thực tế với Debounce API, lọc gợi ý tức thì,
 * tô sáng từ khóa khớp, lịch sử tìm kiếm và điều hướng bàn phím ↑ ↓ Enter Esc + ⌘K.
 */
export function SearchBar({
  label,
  placeholder = 'Nhập từ khóa tìm kiếm...',
  value: controlledValue,
  defaultValue = '',
  onChange,
  onSearch,
  onSelectSuggestion,
  suggestions = [],
  recentSearches = [],
  filterSuggestionsLocally = true,
  debounceMs = 280,
  isLoading = false,
  disabled = false,
  shortcutHint = '⌘K',
  enableGlobalShortcut = false,
  helperText,
  errorMessage,
  className,
}: SearchBarProps) {
  const inputId = useId();
  const listboxId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [internalQuery, setInternalQuery] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const query = controlledValue !== undefined ? controlledValue : internalQuery;

  useClickOutside([wrapperRef], () => setOpen(false), open);
  useEscapeKey(() => setOpen(false), open);

  // Global Cmd+K / Ctrl+K listener
  useEffect(() => {
    if (!enableGlobalShortcut || disabled) return;
    const handleGlobalKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [enableGlobalShortcut, disabled]);

  // Debounced API search callback
  useEffect(() => {
    if (!onSearch) return;
    const timer = window.setTimeout(() => {
      onSearch(query);
    }, debounceMs);
    return () => window.clearTimeout(timer);
  }, [query, debounceMs, onSearch]);

  const visibleSuggestions = useMemo(() => {
    if (!filterSuggestionsLocally || !query.trim()) return suggestions;
    const q = query.trim().toLowerCase();
    return suggestions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q),
    );
  }, [suggestions, query, filterSuggestionsLocally]);

  const updateQuery = (next: string) => {
    if (controlledValue === undefined) {
      setInternalQuery(next);
    }
    onChange?.(next);
    setActiveIndex(-1);
    setOpen(true);
  };

  const handleSelect = (item: SearchSuggestionItem) => {
    updateQuery(item.label);
    onSelectSuggestion?.(item);
    onSearch?.(item.label);
    setOpen(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setOpen(true);
      if (visibleSuggestions.length > 0) {
        setActiveIndex((prev) => (prev + 1) % visibleSuggestions.length);
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (visibleSuggestions.length > 0) {
        setActiveIndex(
          (prev) => (prev - 1 + visibleSuggestions.length) % visibleSuggestions.length,
        );
      }
    } else if (event.key === 'Enter') {
      if (open && activeIndex >= 0 && visibleSuggestions[activeIndex]) {
        event.preventDefault();
        handleSelect(visibleSuggestions[activeIndex]);
      } else {
        onSearch?.(query);
        setOpen(false);
      }
    }
  };

  const showDropdown =
    open &&
    !disabled &&
    (visibleSuggestions.length > 0 ||
      (!query.trim() && recentSearches.length > 0) ||
      (query.trim().length > 0 && !isLoading));

  return (
    <FieldWrapper
      id={inputId}
      label={label}
      disabled={disabled}
      helperText={helperText}
      errorMessage={errorMessage}
      className={className}
    >
      <div ref={wrapperRef} className="relative w-full">
        <div
          className={cn(
            'flex min-h-11 w-full items-center gap-2.5 rounded-[var(--ds-radius-md)] border px-3.5 transition-all duration-150',
            getControlStateClasses({
              status: errorMessage ? 'error' : isLoading ? 'loading' : 'default',
              disabled,
            }),
          )}
        >
          <Search className="h-4 w-4 shrink-0 text-fg-tertiary" />

          <input
            ref={inputRef}
            id={inputId}
            type="search"
            role="combobox"
            aria-expanded={showDropdown}
            aria-controls={showDropdown ? listboxId : undefined}
            aria-activedescendant={
              activeIndex >= 0 && visibleSuggestions[activeIndex]
                ? `${listboxId}-opt-${visibleSuggestions[activeIndex].id}`
                : undefined
            }
            disabled={disabled}
            value={query}
            placeholder={placeholder}
            onFocus={() => setOpen(true)}
            onChange={(e) => updateQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            className="h-full w-full min-w-0 flex-1 bg-transparent text-base sm:text-sm text-fg-primary placeholder:text-fg-tertiary focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />

          <div className="flex shrink-0 items-center gap-1.5">
            {isLoading && <ButtonSpinner size="sm" className="text-brand" />}

            {query.length > 0 && !disabled && (
              <button
                type="button"
                aria-label="Xóa từ khóa tìm kiếm"
                onClick={() => {
                  updateQuery('');
                  onSearch?.('');
                  inputRef.current?.focus();
                }}
                className="prism-focus-ring rounded-full p-0.5 text-fg-tertiary hover:bg-subtle hover:text-fg-primary cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}

            {shortcutHint && !query && (
              <kbd className="hidden sm:inline-flex items-center rounded-[5px] border border-edge-subtle bg-subtle px-1.5 py-0.5 font-mono text-[11px] text-fg-tertiary">
                {shortcutHint}
              </kbd>
            )}
          </div>
        </div>

        {/* Suggestions & Recent Searches Dropdown */}
        {showDropdown && (
          <div
            id={listboxId}
            role="listbox"
            className="absolute top-full left-0 z-40 mt-2 max-h-72 w-full overflow-y-auto rounded-[14px] border border-edge-default bg-surface-2 p-1.5 shadow-floating"
          >
            {!query.trim() && recentSearches.length > 0 && (
              <div className="mb-1 pb-1 border-b border-edge-subtle">
                <p className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-fg-tertiary">
                  Tìm kiếm gần đây
                </p>
                <div className="flex flex-wrap gap-1.5 px-2.5 py-1">
                  {recentSearches.map((recent) => (
                    <button
                      key={recent}
                      type="button"
                      onClick={() => {
                        updateQuery(recent);
                        onSearch?.(recent);
                      }}
                      className="prism-focus-ring inline-flex items-center gap-1 rounded-full border border-edge-subtle bg-subtle px-2.5 py-1 text-xs font-medium text-fg-secondary hover:border-brand hover:text-brand cursor-pointer"
                    >
                      <Clock className="h-3 w-3" />
                      <span>{recent}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {visibleSuggestions.length > 0 ? (
              visibleSuggestions.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    id={`${listboxId}-opt-${item.id}`}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => handleSelect(item)}
                    className={cn(
                      'flex w-full items-center justify-between gap-3 rounded-[9px] px-3 py-2 text-left transition-colors cursor-pointer',
                      active
                        ? 'bg-brand-soft text-brand'
                        : 'text-fg-primary hover:bg-subtle',
                    )}
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      {item.icon && (
                        <span className="shrink-0 text-brand">{item.icon}</span>
                      )}
                      <span className="min-w-0">
                        <span className="block text-xs sm:text-sm font-medium truncate">
                          <HighlightMatch text={item.label} query={query} />
                        </span>
                        {item.description && (
                          <span className="block text-[11px] text-fg-tertiary truncate">
                            <HighlightMatch text={item.description} query={query} />
                          </span>
                        )}
                      </span>
                    </span>

                    <span className="flex shrink-0 items-center gap-2">
                      {item.category && (
                        <span className="rounded bg-subtle px-1.5 py-0.5 text-[10px] font-medium text-fg-tertiary">
                          {item.category}
                        </span>
                      )}
                      {active && <CornerDownLeft className="h-3.5 w-3.5 text-brand" />}
                    </span>
                  </button>
                );
              })
            ) : (
              <div className="px-3 py-5 text-center text-xs text-fg-tertiary">
                Không tìm thấy kết quả phù hợp cho{' '}
                <strong className="text-fg-primary">"{query}"</strong>
              </div>
            )}
          </div>
        )}
      </div>
    </FieldWrapper>
  );
}
