import { useMemo, useState, type ReactNode } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  Filter,
  RefreshCw,
  Search,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { PrimaryButton, SecondaryButton, ToggleButtonGroup } from '@/components/buttons';
import { Checkbox, InputField } from '@/components/forms';
import { EmptyState } from './EmptyState';
import { Pagination } from './Pagination';

export type SortDirection = 'asc' | 'desc' | null;

export interface DataTableColumn<TRow> {
  key: string;
  header: string;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
  /** Cố định cột đầu tiên khi cuộn ngang trên màn hình hẹp */
  stickyLeft?: boolean;
  /** Hàm lấy giá trị nguyên thủy để Sort & Search */
  accessor?: (row: TRow) => string | number;
  /** Render ô hiển thị tùy chỉnh */
  renderCell: (row: TRow) => ReactNode;
}

export interface DataTableFilterOption {
  value: string;
  label: string;
}

export interface DataTableProps<TRow> {
  columns: DataTableColumn<TRow>[];
  data: TRow[];
  getRowId: (row: TRow) => string;
  searchable?: boolean;
  searchPlaceholder?: string;
  /** Tùy chọn bộ lọc trạng thái / danh mục tích hợp sẵn trên thanh công cụ */
  filterOptions?: DataTableFilterOption[];
  filterAccessor?: (row: TRow) => string;
  filterAllLabel?: string;
  selectable?: boolean;
  selectedRowIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  /** Thanh công cụ thao tác hàng loạt khi có dòng được chọn */
  renderBulkActions?: (selectedIds: string[], clearSelection: () => void) => ReactNode;
  toolbarRightSlot?: ReactNode;
  defaultPageSize?: number;
  pageSizeOptions?: number[];
  /** Chế độ thích ứng Mobile: cuộn ngang có Sticky Column hoặc chuyển thành thẻ xếp chồng */
  mobileLayout?: 'scroll-sticky' | 'stacked-cards';
  allowDensityToggle?: boolean;
  isLoading?: boolean;
  /** Trạng thái lỗi tải API thực tế kèm nút khôi phục onRetry */
  errorMessage?: string | null;
  onRetry?: () => void;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}

/**
 * E1. DataTable: Bảng dữ liệu doanh nghiệp có Sắp xếp cột thực tế (aria-sort), Lọc tức thì,
 * Chọn hàng loạt (Checkbox indeterminate), Đổi mật độ dòng, Phân trang và Thẻ Mobile xếp chồng.
 */
export function DataTable<TRow>({
  columns,
  data,
  getRowId,
  searchable = true,
  searchPlaceholder = 'Lọc nhanh dữ liệu trong bảng...',
  filterOptions,
  filterAccessor,
  filterAllLabel = 'Tất cả trạng thái',
  selectable = false,
  selectedRowIds: controlledSelected,
  onSelectionChange,
  renderBulkActions,
  toolbarRightSlot,
  defaultPageSize = 5,
  pageSizeOptions = [5, 10, 20],
  mobileLayout = 'scroll-sticky',
  allowDensityToggle = false,
  isLoading = false,
  errorMessage = null,
  onRetry,
  emptyTitle = 'Không tìm thấy bản ghi phù hợp',
  emptyDescription = 'Hãy thử thay đổi từ khóa tìm kiếm hoặc đặt lại bộ lọc hiện tại.',
  className,
}: DataTableProps<TRow>) {
  const [query, setQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<SortDirection>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(defaultPageSize);
  const [density, setDensity] = useState<'comfortable' | 'compact'>('comfortable');
  const [internalSelected, setInternalSelected] = useState<string[]>([]);

  const selectedIds =
    controlledSelected !== undefined ? controlledSelected : internalSelected;

  const updateSelection = (next: string[]) => {
    if (controlledSelected === undefined) {
      setInternalSelected(next);
    }
    onSelectionChange?.(next);
  };

  // 1. Search & Status Filtering
  const filteredRows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.filter((row) => {
      if (
        selectedFilter !== 'all' &&
        filterAccessor &&
        filterAccessor(row) !== selectedFilter
      ) {
        return false;
      }
      if (!q) return true;
      return columns.some((col) => {
        if (!col.accessor) return false;
        return String(col.accessor(row)).toLowerCase().includes(q);
      });
    });
  }, [data, columns, query, selectedFilter, filterAccessor]);

  // 2. Column Sorting
  const sortedRows = useMemo(() => {
    if (!sortKey || !sortDir) return filteredRows;
    const col = columns.find((c) => c.key === sortKey);
    if (!col?.accessor) return filteredRows;

    const getVal = col.accessor;
    return [...filteredRows].sort((a, b) => {
      const va = getVal(a);
      const vb = getVal(b);
      if (typeof va === 'number' && typeof vb === 'number') {
        return sortDir === 'asc' ? va - vb : vb - va;
      }
      return sortDir === 'asc'
        ? String(va).localeCompare(String(vb), 'vi')
        : String(vb).localeCompare(String(va), 'vi');
    });
  }, [filteredRows, columns, sortKey, sortDir]);

  // 3. Pagination Slicing
  const totalPages = Math.max(1, Math.ceil(sortedRows.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pagedRows = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return sortedRows.slice(start, start + pageSize);
  }, [sortedRows, safePage, pageSize]);

  const currentPageIds = pagedRows.map((r) => getRowId(r));
  const allCurrentSelected =
    currentPageIds.length > 0 &&
    currentPageIds.every((id) => selectedIds.includes(id));
  const someCurrentSelected =
    currentPageIds.some((id) => selectedIds.includes(id)) && !allCurrentSelected;

  const toggleSort = (key: string) => {
    if (sortKey !== key) {
      setSortKey(key);
      setSortDir('asc');
    } else if (sortDir === 'asc') {
      setSortDir('desc');
    } else {
      setSortKey(null);
      setSortDir(null);
    }
  };

  const toggleAllCurrentPage = (checked: boolean) => {
    if (checked) {
      const merged = Array.from(new Set([...selectedIds, ...currentPageIds]));
      updateSelection(merged);
    } else {
      updateSelection(selectedIds.filter((id) => !currentPageIds.includes(id)));
    }
  };

  const toggleOneRow = (id: string) => {
    if (selectedIds.includes(id)) {
      updateSelection(selectedIds.filter((item) => item !== id));
    } else {
      updateSelection([...selectedIds, id]);
    }
  };

  const cellPad = density === 'compact' ? 'px-4 py-2.5' : 'px-4 py-3.5';

  return (
    <div
      className={cn(
        'overflow-hidden rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 shadow-tactile',
        className,
      )}
    >
      {/* Top Toolbar */}
      {(searchable || (filterOptions && filterOptions.length > 0) || allowDensityToggle || toolbarRightSlot) && (
        <div className="flex flex-col gap-3 border-b border-edge-subtle p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-2.5">
            {searchable && (
              <div className="w-full sm:max-w-xs">
                <InputField
                  size="sm"
                  clearable
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  onClear={() => {
                    setQuery('');
                    setPage(1);
                  }}
                  placeholder={searchPlaceholder}
                  leftIcon={<Search className="h-3.5 w-3.5" />}
                />
              </div>
            )}

            {filterOptions && filterOptions.length > 0 && filterAccessor && (
              <label className="inline-flex h-9 items-center gap-1.5 rounded-[var(--ds-radius-md)] border border-edge-default bg-surface-1 px-2.5 text-xs text-fg-secondary">
                <Filter className="h-3.5 w-3.5 text-fg-tertiary shrink-0" />
                <select
                  aria-label="Lọc theo trạng thái"
                  value={selectedFilter}
                  onChange={(e) => {
                    setSelectedFilter(e.target.value);
                    setPage(1);
                  }}
                  className="bg-transparent font-medium text-fg-primary focus:outline-none cursor-pointer"
                >
                  <option value="all">{filterAllLabel}</option>
                  {filterOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {toolbarRightSlot}
            {allowDensityToggle && (
              <ToggleButtonGroup
                size="sm"
                ariaLabel="Mật độ dòng bảng"
                value={density}
                onChange={(val) => setDensity(val as 'comfortable' | 'compact')}
                options={[
                  { value: 'comfortable', label: 'Thoáng' },
                  { value: 'compact', label: 'Gọn' },
                ]}
              />
            )}
          </div>
        </div>
      )}

      {/* Bulk Selection Action Bar */}
      {selectable && selectedIds.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand-border bg-brand-soft/75 px-4 py-2.5 text-xs">
          <span className="prism-nums font-semibold text-brand">
            Đã chọn {selectedIds.length} bản ghi
          </span>
          <div className="flex items-center gap-2">
            {renderBulkActions?.(selectedIds, () => updateSelection([]))}
            <button
              type="button"
              onClick={() => updateSelection([])}
              className="font-semibold text-fg-secondary hover:text-fg-primary underline cursor-pointer"
            >
              Bỏ chọn tất cả
            </button>
          </div>
        </div>
      )}

      {/* Error / Loading / Empty / Data Views */}
      {errorMessage ? (
        <div
          role="alert"
          className="flex flex-col items-center justify-center gap-3 px-6 py-10 text-center"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-danger-border bg-danger-soft text-danger">
            <AlertTriangle className="h-5.5 w-5.5" />
          </span>
          <div className="max-w-md space-y-1">
            <h4 className="text-sm sm:text-base font-bold text-fg-primary">
              Không thể tải dữ liệu bảng
            </h4>
            <p className="text-xs sm:text-sm text-fg-secondary leading-relaxed">
              {errorMessage}
            </p>
          </div>
          {onRetry && (
            <PrimaryButton
              size="sm"
              leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
              onClick={onRetry}
            >
              Thử lại kết nối
            </PrimaryButton>
          )}
        </div>
      ) : isLoading ? (
        <div className="space-y-3 p-5" role="status" aria-label="Đang tải bảng dữ liệu">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="h-10 w-full rounded-[8px] prism-shimmer" />
          ))}
        </div>
      ) : sortedRows.length === 0 ? (
        <div className="p-4">
          <EmptyState
            compact
            variant="minimal"
            title={emptyTitle}
            description={emptyDescription}
            primaryAction={
              query || selectedFilter !== 'all' ? (
                <SecondaryButton
                  size="sm"
                  onClick={() => {
                    setQuery('');
                    setSelectedFilter('all');
                    setPage(1);
                  }}
                >
                  Đặt lại tìm kiếm &amp; bộ lọc
                </SecondaryButton>
              ) : undefined
            }
          />
        </div>
      ) : (
        <>
          {/* Mobile Stacked Cards Mode (< md when mobileLayout === 'stacked-cards') */}
          {mobileLayout === 'stacked-cards' && (
            <div className="divide-y divide-edge-subtle md:hidden">
              {pagedRows.map((row) => {
                const rowId = getRowId(row);
                const isSelected = selectedIds.includes(rowId);
                return (
                  <div
                    key={rowId}
                    className={cn(
                      'space-y-2.5 p-4 transition-colors',
                      isSelected && 'bg-brand-soft/35',
                    )}
                  >
                    {selectable && (
                      <div className="flex items-center justify-between pb-1 border-b border-edge-subtle/60">
                        <Checkbox
                          checked={isSelected}
                          onChange={() => toggleOneRow(rowId)}
                          label="Chọn bản ghi"
                        />
                      </div>
                    )}
                    {columns.map((col) => (
                      <div
                        key={col.key}
                        className="flex items-center justify-between gap-3 text-xs"
                      >
                        <span className="font-semibold text-fg-tertiary shrink-0">
                          {col.header}
                        </span>
                        <div className="min-w-0 text-right text-fg-primary">
                          {col.renderCell(row)}
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          )}

          {/* Standard & Sticky-Scroll Table */}
          <div
            className={cn(
              'w-full overflow-x-auto',
              mobileLayout === 'stacked-cards' && 'hidden md:block',
            )}
          >
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-edge-subtle bg-subtle/75 text-[11px] font-bold uppercase tracking-wider text-fg-tertiary">
                  {selectable && (
                    <th scope="col" className="w-11 px-4 py-3">
                      <Checkbox
                        aria-label="Chọn tất cả dòng trên trang này"
                        checked={allCurrentSelected}
                        indeterminate={someCurrentSelected}
                        onChange={(e) => toggleAllCurrentPage(e.target.checked)}
                      />
                    </th>
                  )}

                  {columns.map((col) => {
                    const isSorted = sortKey === col.key && Boolean(sortDir);
                    const ariaSort = !col.sortable
                      ? undefined
                      : isSorted
                        ? sortDir === 'asc'
                          ? 'ascending'
                          : 'descending'
                        : 'none';

                    return (
                      <th
                        key={col.key}
                        scope="col"
                        aria-sort={ariaSort}
                        className={cn(
                          'px-4 py-3 whitespace-nowrap',
                          col.align === 'right' && 'text-right',
                          col.align === 'center' && 'text-center',
                          col.stickyLeft && 'sticky left-0 z-10 bg-subtle',
                        )}
                      >
                        {col.sortable ? (
                          <button
                            type="button"
                            onClick={() => toggleSort(col.key)}
                            className={cn(
                              'prism-focus-ring inline-flex items-center gap-1.5 rounded font-bold uppercase tracking-wider transition-colors hover:text-fg-primary cursor-pointer',
                              isSorted && 'text-brand',
                            )}
                          >
                            <span>{col.header}</span>
                            {isSorted ? (
                              sortDir === 'asc' ? (
                                <ArrowUp className="h-3.5 w-3.5 text-brand" />
                              ) : (
                                <ArrowDown className="h-3.5 w-3.5 text-brand" />
                              )
                            ) : (
                              <ArrowUpDown className="h-3.5 w-3.5 opacity-45" />
                            )}
                          </button>
                        ) : (
                          col.header
                        )}
                      </th>
                    );
                  })}
                </tr>
              </thead>

              <tbody className="divide-y divide-edge-subtle">
                {pagedRows.map((row) => {
                  const rowId = getRowId(row);
                  const isSelected = selectedIds.includes(rowId);

                  return (
                    <tr
                      key={rowId}
                      className={cn(
                        'transition-colors',
                        isSelected
                          ? 'bg-brand-soft/40 hover:bg-brand-soft/55'
                          : 'hover:bg-surface-3',
                      )}
                    >
                      {selectable && (
                        <td className="w-11 px-4 py-3">
                          <Checkbox
                            aria-label={`Chọn dòng ${rowId}`}
                            checked={isSelected}
                            onChange={() => toggleOneRow(rowId)}
                          />
                        </td>
                      )}

                      {columns.map((col) => (
                        <td
                          key={col.key}
                          className={cn(
                            cellPad,
                            'whitespace-nowrap text-fg-primary',
                            col.align === 'right' && 'text-right',
                            col.align === 'center' && 'text-center',
                            col.stickyLeft && 'sticky left-0 z-10 bg-surface-1 font-medium',
                          )}
                        >
                          {col.renderCell(row)}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Footer Pagination */}
          <div className="border-t border-edge-subtle bg-subtle/30 px-4 py-3">
            <Pagination
              currentPage={safePage}
              totalPages={totalPages}
              totalItems={sortedRows.length}
              pageSize={pageSize}
              pageSizeOptions={pageSizeOptions}
              onPageChange={setPage}
              onPageSizeChange={(nextSize) => {
                setPageSize(nextSize);
                setPage(1);
              }}
            />
          </div>
        </>
      )}
    </div>
  );
}
