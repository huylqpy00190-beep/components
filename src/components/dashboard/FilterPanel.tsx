import { useState } from 'react';
import { Filter, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/cn';
import { PrimaryButton, SecondaryButton } from '@/components/buttons';
import { Badge } from '@/components/data-display';
import { Drawer } from '@/components/feedback';
import {
  DatePicker,
  InputField,
  SelectField,
  type DateRangeValue,
  type SelectOption,
} from '@/components/forms';

export interface DashboardFilterValues {
  search: string;
  status: string;
  dateRange: DateRangeValue;
}

export interface FilterPanelProps {
  values: DashboardFilterValues;
  statusOptions: SelectOption[];
  onApply: (appliedValues: DashboardFilterValues) => void;
  onReset: () => void;
  className?: string;
}

/**
 * 10. FilterPanel: Bộ lọc điều hành đa tiêu chí gồm Khoảng thời gian, Trạng thái, Tìm kiếm,
 * Nút Áp dụng và Đặt lại bộ lọc; tự động gom thành nút mở Drawer trên màn hình Mobile hẹp.
 */
export function FilterPanel({
  values,
  statusOptions,
  onApply,
  onReset,
  className,
}: FilterPanelProps) {
  const [draft, setDraft] = useState<DashboardFilterValues>(values);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const activeFilterCount =
    (values.search.trim() ? 1 : 0) +
    (values.status && values.status !== 'all' ? 1 : 0) +
    (values.dateRange.start ? 1 : 0);

  const handleApply = () => {
    onApply(draft);
    setMobileDrawerOpen(false);
  };

  const handleReset = () => {
    const empty: DashboardFilterValues = {
      search: '',
      status: 'all',
      dateRange: { start: '', end: '' },
    };
    setDraft(empty);
    onReset();
    setMobileDrawerOpen(false);
  };

  const selectedStatusLabel = statusOptions.find(
    (opt) => opt.value === values.status,
  )?.label;

  const renderFilterControls = () => (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-12 2xl:items-end">
      <div className="min-w-0 sm:col-span-2 lg:col-span-1 2xl:col-span-3">
        <InputField
          size="sm"
          label="Tìm kiếm"
          clearable
          value={draft.search}
          onChange={(e) => setDraft((prev) => ({ ...prev, search: e.target.value }))}
          onClear={() => setDraft((prev) => ({ ...prev, search: '' }))}
          placeholder="Mã đơn, tên khách hàng..."
          leftIcon={<Search className="h-3.5 w-3.5" />}
        />
      </div>

      <div className="min-w-0 sm:col-span-1 lg:col-span-1 2xl:col-span-3">
        <SelectField
          label="Trạng thái"
          searchable={false}
          clearable={false}
          options={statusOptions}
          value={draft.status}
          onChange={(val) =>
            setDraft((prev) => ({ ...prev, status: (val as string) || 'all' }))
          }
        />
      </div>

      <div className="min-w-0 sm:col-span-1 lg:col-span-1 2xl:col-span-3">
        <DatePicker
          mode="range"
          label="Khoảng thời gian"
          rangeValue={draft.dateRange}
          onRangeChange={(range) =>
            setDraft((prev) => ({ ...prev, dateRange: range }))
          }
        />
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2 sm:col-span-2 lg:col-span-3 2xl:col-span-3">
        <PrimaryButton
          size="sm"
          className="flex-1 sm:flex-initial"
          leftIcon={<Filter className="h-3.5 w-3.5" />}
          onClick={handleApply}
        >
          Áp dụng
        </PrimaryButton>
        <SecondaryButton
          size="sm"
          className="flex-1 sm:flex-initial"
          aria-label="Đặt lại bộ lọc"
          onClick={handleReset}
          leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
        >
          Đặt lại
        </SecondaryButton>
      </div>
    </div>
  );

  return (
    <section
      aria-label="Bộ lọc dữ liệu Dashboard"
      className={cn(
        'rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-4 sm:p-5 shadow-tactile space-y-3',
        className,
      )}
    >
      {/* Mobile Compact Trigger Bar */}
      <div className="flex items-center justify-between gap-2 md:hidden">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-brand" />
          <span className="text-sm font-bold text-fg-primary">Bộ lọc dữ liệu</span>
          {activeFilterCount > 0 && (
            <Badge size="sm" intent="brand" variant="solid">
              {activeFilterCount}
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          {activeFilterCount > 0 && (
            <SecondaryButton size="sm" onClick={handleReset}>
              Đặt lại
            </SecondaryButton>
          )}
          <PrimaryButton size="sm" onClick={() => setMobileDrawerOpen(true)}>
            Tùy chỉnh lọc
          </PrimaryButton>
        </div>
      </div>

      {/* Desktop & Tablet Inline Faceted Filter Bar */}
      <div className="hidden md:block">{renderFilterControls()}</div>

      {/* Active Filter Chips Summary */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap items-center gap-2 border-t border-edge-subtle pt-3 text-xs">
          <span className="font-medium text-fg-tertiary">Đang lọc theo:</span>

          {values.search.trim() && (
            <Badge
              size="sm"
              intent="brand"
              onRemove={() => {
                const next = { ...draft, search: '' };
                setDraft(next);
                onApply(next);
              }}
            >
              Từ khóa: "{values.search.trim()}"
            </Badge>
          )}

          {values.status !== 'all' && selectedStatusLabel && (
            <Badge
              size="sm"
              intent="info"
              onRemove={() => {
                const next = { ...draft, status: 'all' };
                setDraft(next);
                onApply(next);
              }}
            >
              Trạng thái: {selectedStatusLabel}
            </Badge>
          )}

          {values.dateRange.start && (
            <Badge
              size="sm"
              intent="pending"
              onRemove={() => {
                const next = { ...draft, dateRange: { start: '', end: '' } };
                setDraft(next);
                onApply(next);
              }}
            >
              Thời gian: {values.dateRange.start}
              {values.dateRange.end ? ` → ${values.dateRange.end}` : ''}
            </Badge>
          )}
        </div>
      )}

      {/* Mobile Filter Drawer */}
      <Drawer
        isOpen={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        placement="bottom"
        title="Bộ lọc dữ liệu Dashboard"
        description="Chọn tiêu chí lọc rồi nhấn Áp dụng để cập nhật bảng và biểu đồ."
      >
        {renderFilterControls()}
      </Drawer>
    </section>
  );
}
