import { useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';
import { cn } from '@/lib/cn';

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems?: number;
  pageSize?: number;
  pageSizeOptions?: number[];
  siblingCount?: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (nextSize: number) => void;
  showFirstLast?: boolean;
  className?: string;
}

function buildPageTokens(
  current: number,
  total: number,
  siblings: number,
): Array<number | 'ellipsis-left' | 'ellipsis-right'> {
  const totalSlots = siblings * 2 + 5;
  if (total <= totalSlots) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }

  const leftSibling = Math.max(current - siblings, 1);
  const rightSibling = Math.min(current + siblings, total);

  const showLeftDots = leftSibling > 2;
  const showRightDots = rightSibling < total - 1;

  if (!showLeftDots && showRightDots) {
    const leftCount = 3 + 2 * siblings;
    const leftRange = Array.from({ length: leftCount }, (_, i) => i + 1);
    return [...leftRange, 'ellipsis-right', total];
  }

  if (showLeftDots && !showRightDots) {
    const rightCount = 3 + 2 * siblings;
    const rightRange = Array.from(
      { length: rightCount },
      (_, i) => total - rightCount + i + 1,
    );
    return [1, 'ellipsis-left', ...rightRange];
  }

  const middleRange = Array.from(
    { length: rightSibling - leftSibling + 1 },
    (_, i) => leftSibling + i,
  );
  return [1, 'ellipsis-left', ...middleRange, 'ellipsis-right', total];
}

/**
 * E2. Pagination: Điều hướng phân trang tự tính dải trang có dấu '...',
 * hỗ trợ đổi số dòng/trang và tự động thu gọn thành thanh tinh gọn trên màn hình Mobile hẹp.
 */
export function Pagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize = 10,
  pageSizeOptions,
  siblingCount = 1,
  onPageChange,
  onPageSizeChange,
  showFirstLast = false,
  className,
}: PaginationProps) {
  const safeTotal = Math.max(1, totalPages);
  const safeCurrent = Math.min(safeTotal, Math.max(1, currentPage));

  const tokens = useMemo(
    () => buildPageTokens(safeCurrent, safeTotal, siblingCount),
    [safeCurrent, safeTotal, siblingCount],
  );

  const rangeStart =
    typeof totalItems === 'number' && totalItems > 0
      ? (safeCurrent - 1) * pageSize + 1
      : 0;
  const rangeEnd =
    typeof totalItems === 'number'
      ? Math.min(totalItems, safeCurrent * pageSize)
      : 0;

  return (
    <nav
      aria-label="Phân trang dữ liệu"
      className={cn(
        'flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between',
        className,
      )}
    >
      {/* Summary & Page Size Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-fg-secondary sm:justify-start">
        {typeof totalItems === 'number' && (
          <span className="prism-nums">
            Hiển thị <strong className="text-fg-primary">{rangeStart}</strong>–
            <strong className="text-fg-primary">{rangeEnd}</strong> trên{' '}
            <strong className="text-fg-primary">{totalItems}</strong> mục
          </span>
        )}

        {onPageSizeChange && pageSizeOptions && pageSizeOptions.length > 0 && (
          <label className="inline-flex items-center gap-1.5">
            <span className="text-fg-tertiary">Số dòng:</span>
            <select
              value={pageSize}
              onChange={(e) => onPageSizeChange(Number(e.target.value))}
              className="prism-focus-ring prism-nums rounded-[7px] border border-edge-default bg-surface-1 px-2 py-1 text-xs font-semibold text-fg-primary cursor-pointer"
            >
              {pageSizeOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt} / trang
                </option>
              ))}
            </select>
          </label>
        )}
      </div>

      {/* Mobile Compact Controls (< sm) */}
      <div className="flex items-center justify-between gap-2 sm:hidden">
        <button
          type="button"
          disabled={safeCurrent <= 1}
          onClick={() => onPageChange(safeCurrent - 1)}
          className="prism-focus-ring prism-touch-target inline-flex h-9 items-center gap-1 rounded-[8px] border border-edge-default bg-surface-1 px-3 text-xs font-semibold text-fg-primary disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Trước</span>
        </button>

        <span className="prism-nums text-xs font-semibold text-fg-secondary">
          Trang <strong className="text-brand">{safeCurrent}</strong> / {safeTotal}
        </span>

        <button
          type="button"
          disabled={safeCurrent >= safeTotal}
          onClick={() => onPageChange(safeCurrent + 1)}
          className="prism-focus-ring prism-touch-target inline-flex h-9 items-center gap-1 rounded-[8px] border border-edge-default bg-surface-1 px-3 text-xs font-semibold text-fg-primary disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          <span>Sau</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Tablet & Desktop Full Numbered Controls (>= sm) */}
      <div className="hidden sm:flex items-center gap-1">
        {showFirstLast && (
          <button
            type="button"
            aria-label="Trang đầu tiên"
            disabled={safeCurrent <= 1}
            onClick={() => onPageChange(1)}
            className="prism-focus-ring inline-flex h-8.5 w-8.5 items-center justify-center rounded-[8px] border border-edge-subtle bg-surface-1 text-fg-secondary hover:border-edge-strong hover:text-fg-primary disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronsLeft className="h-4 w-4" />
          </button>
        )}

        <button
          type="button"
          aria-label="Trang trước"
          disabled={safeCurrent <= 1}
          onClick={() => onPageChange(safeCurrent - 1)}
          className="prism-focus-ring inline-flex h-8.5 items-center gap-1 rounded-[8px] border border-edge-subtle bg-surface-1 px-2.5 text-xs font-semibold text-fg-secondary hover:border-edge-strong hover:text-fg-primary disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>Trước</span>
        </button>

        {tokens.map((tk) => {
          if (tk === 'ellipsis-left' || tk === 'ellipsis-right') {
            return (
              <span
                key={tk}
                aria-hidden="true"
                className="inline-flex h-8.5 w-7 items-center justify-center text-xs text-fg-tertiary select-none"
              >
                •••
              </span>
            );
          }

          const isCurrent = tk === safeCurrent;
          return (
            <button
              key={tk}
              type="button"
              aria-current={isCurrent ? 'page' : undefined}
              onClick={() => onPageChange(tk)}
              className={cn(
                'prism-focus-ring prism-nums inline-flex h-8.5 min-w-8.5 items-center justify-center rounded-[8px] px-2.5 text-xs font-semibold transition-colors cursor-pointer',
                isCurrent
                  ? 'bg-brand text-on-brand shadow-tactile'
                  : 'border border-edge-subtle bg-surface-1 text-fg-secondary hover:border-edge-strong hover:bg-subtle hover:text-fg-primary',
              )}
            >
              {tk}
            </button>
          );
        })}

        <button
          type="button"
          aria-label="Trang sau"
          disabled={safeCurrent >= safeTotal}
          onClick={() => onPageChange(safeCurrent + 1)}
          className="prism-focus-ring inline-flex h-8.5 items-center gap-1 rounded-[8px] border border-edge-subtle bg-surface-1 px-2.5 text-xs font-semibold text-fg-secondary hover:border-edge-strong hover:text-fg-primary disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
        >
          <span>Sau</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>

        {showFirstLast && (
          <button
            type="button"
            aria-label="Trang cuối cùng"
            disabled={safeCurrent >= safeTotal}
            onClick={() => onPageChange(safeTotal)}
            className="prism-focus-ring inline-flex h-8.5 w-8.5 items-center justify-center rounded-[8px] border border-edge-subtle bg-surface-1 text-fg-secondary hover:border-edge-strong hover:text-fg-primary disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronsRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </nav>
  );
}
