import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, Plus } from 'lucide-react';
import { cn } from '@/lib/cn';
import { IconButton } from '@/components/buttons';
import { DashboardCard } from '@/components/cards';
import {
  AvatarGroup,
  Badge,
  type AvatarUserItem,
  type BadgeIntent,
} from '@/components/data-display';

export interface CalendarScheduleEvent {
  id: string;
  /** Ngày định dạng ISO 'YYYY-MM-DD' */
  date: string;
  timeRange: string;
  title: string;
  tag?: string;
  tagIntent?: BadgeIntent;
  attendees?: AvatarUserItem[];
}

export interface CalendarWidgetProps {
  title?: string;
  events: CalendarScheduleEvent[];
  initialSelectedDate?: string;
  onAddEvent?: (selectedDate: string) => void;
  className?: string;
}

const WEEKDAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

function toIso(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/**
 * 7. CalendarWidget: Lịch công tác tháng thu gọn đánh dấu chấm sự kiện,
 * đồng bộ tức thì danh sách cuộc họp / hạn chót (Deadlines) của ngày đang chọn bên dưới.
 */
export function CalendarWidget({
  title = 'Lịch trình & Sự kiện',
  events,
  initialSelectedDate,
  onAddEvent,
  className,
}: CalendarWidgetProps) {
  const todayIso = toIso(new Date());
  const [selectedIso, setSelectedIso] = useState<string>(
    initialSelectedDate ?? events[0]?.date ?? todayIso,
  );

  const seedDate = useMemo(() => {
    const parsed = new Date(`${selectedIso}T00:00:00`);
    return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
  }, [selectedIso]);

  const [year, setYear] = useState(seedDate.getFullYear());
  const [month, setMonth] = useState(seedDate.getMonth());

  const eventCountByDate = useMemo(() => {
    const map: Record<string, number> = {};
    for (const ev of events) {
      map[ev.date] = (map[ev.date] ?? 0) + 1;
    }
    return map;
  }, [events]);

  const cells = useMemo(() => {
    const first = new Date(year, month, 1);
    const startOffset = (first.getDay() + 6) % 7;
    const totalDays = new Date(year, month + 1, 0).getDate();
    const list: Array<{ iso: string; day: number; inMonth: boolean }> = [];

    const prevDays = new Date(year, month, 0).getDate();
    for (let i = startOffset - 1; i >= 0; i--) {
      const d = new Date(year, month - 1, prevDays - i);
      list.push({ iso: toIso(d), day: d.getDate(), inMonth: false });
    }
    for (let day = 1; day <= totalDays; day++) {
      const d = new Date(year, month, day);
      list.push({ iso: toIso(d), day, inMonth: true });
    }
    return list;
  }, [year, month]);

  const dayEvents = useMemo(
    () => events.filter((ev) => ev.date === selectedIso),
    [events, selectedIso],
  );

  const shiftMonth = (delta: number) => {
    const next = new Date(year, month + delta, 1);
    setYear(next.getFullYear());
    setMonth(next.getMonth());
  };

  return (
    <DashboardCard
      title={title}
      subtitle={`Tháng ${month + 1}, ${year}`}
      headerAction={
        <div className="flex items-center gap-1">
          <IconButton
            size="sm"
            variant="ghost"
            aria-label="Tháng trước"
            onClick={() => shiftMonth(-1)}
            icon={<ChevronLeft className="h-4 w-4" />}
          />
          <IconButton
            size="sm"
            variant="ghost"
            aria-label="Tháng sau"
            onClick={() => shiftMonth(1)}
            icon={<ChevronRight className="h-4 w-4" />}
          />
          {onAddEvent && (
            <IconButton
              size="sm"
              variant="solid"
              intent="brand"
              shape="circle"
              aria-label="Thêm lịch hẹn"
              tooltipLabel="Thêm sự kiện"
              onClick={() => onAddEvent(selectedIso)}
              icon={<Plus className="h-3.5 w-3.5" />}
            />
          )}
        </div>
      }
      className={className}
    >
      <div className="space-y-4">
        {/* Compact Calendar Grid */}
        <div>
          <div className="mb-1 grid grid-cols-7 text-center text-[11px] font-semibold text-fg-tertiary">
            {WEEKDAYS.map((w) => (
              <span key={w} className="py-1">
                {w}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {cells.map((cell) => {
              const isSelected = cell.iso === selectedIso;
              const isToday = cell.iso === todayIso;
              const hasEvent = Boolean(eventCountByDate[cell.iso]);

              return (
                <button
                  key={cell.iso}
                  type="button"
                  onClick={() => setSelectedIso(cell.iso)}
                  className={cn(
                    'prism-focus-ring prism-nums relative flex h-9 flex-col items-center justify-center rounded-[8px] text-xs font-medium transition-colors cursor-pointer',
                    !cell.inMonth && 'text-fg-disabled',
                    cell.inMonth && 'text-fg-primary',
                    isToday && !isSelected && 'ring-1 ring-brand text-brand font-bold',
                    isSelected
                      ? 'bg-brand text-on-brand font-bold shadow-2xs'
                      : 'hover:bg-subtle',
                  )}
                >
                  <span>{cell.day}</span>
                  {hasEvent && (
                    <span
                      aria-hidden="true"
                      className={cn(
                        'mt-0.5 h-1 w-1 rounded-full',
                        isSelected ? 'bg-on-brand' : 'bg-brand',
                      )}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Date Schedule Agenda */}
        <div className="space-y-2 border-t border-edge-subtle pt-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-fg-primary">
              Lịch ngày {selectedIso.split('-').reverse().join('/')}
            </span>
            <span className="prism-nums text-fg-tertiary">
              {dayEvents.length} sự kiện
            </span>
          </div>

          {dayEvents.length === 0 ? (
            <p className="rounded-[10px] bg-subtle/60 px-3 py-4 text-center text-xs text-fg-tertiary">
              Không có lịch họp trong ngày này. Bấm sang ngày có chấm tròn để xem sự kiện.
            </p>
          ) : (
            <ul className="space-y-2">
              {dayEvents.map((ev) => (
                <li
                  key={ev.id}
                  className="rounded-[10px] border border-edge-subtle bg-subtle/50 p-3 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="prism-nums inline-flex items-center gap-1 text-[11px] font-mono text-fg-tertiary">
                      <Clock className="h-3 w-3 text-brand" />
                      {ev.timeRange}
                    </span>
                    {ev.tag && (
                      <Badge size="sm" intent={ev.tagIntent ?? 'brand'}>
                        {ev.tag}
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-fg-primary">
                    {ev.title}
                  </p>
                  {ev.attendees && ev.attendees.length > 0 && (
                    <div className="pt-0.5">
                      <AvatarGroup users={ev.attendees} maxVisible={3} size="xs" />
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </DashboardCard>
  );
}
