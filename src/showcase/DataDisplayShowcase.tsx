import { useState } from 'react';
import {
  Database,
  Info,
  Minus,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  GhostButton,
  OutlineButton,
  PrimaryButton,
  SecondaryButton,
  ToggleButtonGroup,
} from '@/components/buttons';
import {
  ActivityFeed,
  Avatar,
  AvatarGroup,
  Badge,
  CircularProgress,
  DataTable,
  EmptyState,
  ProgressBar,
  StatisticsGrid,
  Timeline,
  type ActivityFeedItem,
  type AvatarUserItem,
  type BadgeIntent,
  type DataTableColumn,
  type TimelineItem,
} from '@/components/data-display';

/**
 * ============================================================================
 * DỮ LIỆU MINH HỌA TRONG BỘ NHỚ (SHOWCASE DEMO DATA — IN-MEMORY ONLY)
 * Chỉ phục vụ hiển thị trực quan trên trang Showcase, tách biệt hoàn toàn với
 * Database và API thực tế của ứng dụng.
 * ============================================================================
 */
interface DemoServiceNodeRow {
  id: string;
  serviceName: string;
  owner: string;
  region: string;
  latencyMs: number;
  uptimePct: number;
  status: 'active' | 'pending' | 'warning' | 'error' | 'inactive';
}

const SHOWCASE_DEMO_SERVICES: DemoServiceNodeRow[] = [
  { id: 'srv-01', serviceName: 'Prism Auth Gateway', owner: 'Hoàng Nam', region: 'VN-SGN', latencyMs: 11, uptimePct: 99.99, status: 'active' },
  { id: 'srv-02', serviceName: 'Realtime Billing Worker', owner: 'Minh Anh', region: 'SG-SIN', latencyMs: 24, uptimePct: 99.95, status: 'active' },
  { id: 'srv-03', serviceName: 'Media Transcode Cluster', owner: 'Bảo Quốc', region: 'VN-HAN', latencyMs: 74, uptimePct: 98.4, status: 'warning' },
  { id: 'srv-04', serviceName: 'Search Vector Indexer', owner: 'Thu Hà', region: 'JP-TYO', latencyMs: 39, uptimePct: 99.92, status: 'pending' },
  { id: 'srv-05', serviceName: 'Webhook Dispatch Queue', owner: 'Đức Thịnh', region: 'VN-SGN', latencyMs: 15, uptimePct: 99.98, status: 'active' },
  { id: 'srv-06', serviceName: 'Legacy ERP Connector', owner: 'Phương Thảo', region: 'SG-SIN', latencyMs: 0, uptimePct: 0, status: 'inactive' },
  { id: 'srv-07', serviceName: 'SMS Failover Relay', owner: 'Khánh Duy', region: 'US-SFO', latencyMs: 410, uptimePct: 91.2, status: 'error' },
  { id: 'srv-08', serviceName: 'Edge Cache Synchronizer', owner: 'Hoàng Nam', region: 'VN-HAN', latencyMs: 13, uptimePct: 99.99, status: 'active' },
];

const SHOWCASE_DEMO_TEAM: AvatarUserItem[] = [
  { id: 'u1', name: 'Trần Hoàng Nam', role: 'Principal Architect', status: 'online' },
  { id: 'u2', name: 'Nguyễn Minh Anh', role: 'Design Lead', status: 'online' },
  { id: 'u3', name: 'Lê Thu Hà', role: 'UX Researcher', status: 'away' },
  { id: 'u4', name: 'Phạm Bảo Quốc', role: 'Platform Engineer', status: 'online' },
  { id: 'u5', name: 'Võ Đức Thịnh', role: 'Security Engineer', status: 'busy' },
  { id: 'u6', name: 'Đặng Phương Thảo', role: 'QA Automation', status: 'online' },
  { id: 'u7', name: 'Bùi Khánh Duy', role: 'Data Scientist', status: 'offline' },
];

const SHOWCASE_DEMO_TIMELINE: TimelineItem[] = [
  {
    id: 'tl-1',
    timestamp: 'Q3 · Tháng 09/2026',
    title: 'Chuẩn hóa PRISM CRAFT Design Tokens',
    description: 'Thiết lập thang đo màu sắc Light/Dark WCAG AA/AAA, lưới 4px và bo góc đồng tâm.',
    status: 'completed',
    tag: 'Success',
    tagIntent: 'success',
    details: 'Đã kiểm định độ tương phản tự động trên toàn bộ 36 biến ngữ nghĩa cốt lõi.',
  },
  {
    id: 'tl-2',
    timestamp: 'Q4 · Tháng 12/2026',
    title: 'Phát hành 8 Nhóm UI Components (A → H)',
    description: 'Hoàn thiện tương tác thực tế, hỗ trợ bàn phím và Responsive từ 320px đến 1440px+.',
    status: 'current',
    tag: 'Active',
    tagIntent: 'active',
    details: 'Các nhóm Buttons, Cards, Navigation, Forms và Data Display đã sẵn sàng trên Registry.',
  },
  {
    id: 'tl-3',
    timestamp: 'Q1 · Tháng 02/2027',
    title: 'Bộ công cụ Đồng bộ Figma Token CLI',
    description: 'Tự động xuất biến thiết kế hai chiều giữa Figma và kho mã nguồn React.',
    status: 'upcoming',
    tag: 'Pending',
    tagIntent: 'pending',
  },
];

const SHOWCASE_DEMO_ACTIVITIES: ActivityFeedItem[] = [
  {
    id: 'act-1',
    actorName: 'Nguyễn Minh Anh',
    actionText: 'đã bình luận tại bản thiết kế',
    targetName: 'DataTable Responsive v2',
    timestamp: '6 phút trước',
    category: 'comment',
    commentBody:
      'Chế độ Stacked Cards trên Mobile 390px giúp đọc đủ 6 trường dữ liệu mà không phải kéo thanh cuộn ngang.',
    attachmentName: 'datatable-mobile-audit.pdf',
  },
  {
    id: 'act-2',
    actorName: 'Phạm Bảo Quốc',
    actionText: 'đã phát hành thành công cụm',
    targetName: 'VN-SGN Production',
    timestamp: '24 phút trước',
    category: 'deploy',
    badgeText: 'v2.4.0',
    badgeIntent: 'success',
  },
  {
    id: 'act-3',
    actorName: 'Hệ thống Giám sát',
    actionText: 'tự động cân bằng tải sang nút dự phòng tại',
    targetName: 'Hà Nội (VN-HAN)',
    timestamp: '1 giờ trước',
    category: 'system',
    badgeText: 'Auto-Scale',
    badgeIntent: 'info',
  },
];

const SHOWCASE_DEMO_TAGS: Array<{ id: string; label: string; intent: BadgeIntent }> = [
  { id: 't1', label: 'Khu vực: Đông Nam Á', intent: 'brand' },
  { id: 't2', label: 'SLA >= 99.9%', intent: 'success' },
  { id: 't3', label: 'Chuẩn WCAG AA', intent: 'info' },
  { id: 't4', label: 'Đang chờ đồng bộ', intent: 'pending' },
];

const ROW_STATUS_BADGE: Record<
  DemoServiceNodeRow['status'],
  { label: string; intent: BadgeIntent }
> = {
  active: { label: 'Active', intent: 'active' },
  pending: { label: 'Pending', intent: 'pending' },
  warning: { label: 'Warning', intent: 'warning' },
  error: { label: 'Error', intent: 'error' },
  inactive: { label: 'Inactive', intent: 'inactive' },
};

type TableDataState = 'ready' | 'loading' | 'empty' | 'error';

export function DataDisplayShowcase() {
  const [rows, setRows] = useState<DemoServiceNodeRow[]>(SHOWCASE_DEMO_SERVICES);
  const [tableState, setTableState] = useState<TableDataState>('ready');
  const [mobileTableMode, setMobileTableMode] = useState<'scroll-sticky' | 'stacked-cards'>(
    'scroll-sticky',
  );
  const [healthScore, setHealthScore] = useState<number>(84);
  const [timelineLayout, setTimelineLayout] = useState<'left' | 'alternating'>('alternating');
  const [activities, setActivities] = useState<ActivityFeedItem[]>(SHOWCASE_DEMO_ACTIVITIES);
  const [activeTags, setActiveTags] = useState(SHOWCASE_DEMO_TAGS);

  const columns: DataTableColumn<DemoServiceNodeRow>[] = [
    {
      key: 'serviceName',
      header: 'Tên dịch vụ',
      sortable: true,
      stickyLeft: true,
      accessor: (r) => r.serviceName,
      renderCell: (r) => (
        <div>
          <span className="font-semibold text-fg-primary">{r.serviceName}</span>
          <span className="ml-2 font-mono text-[11px] text-fg-tertiary">{r.id}</span>
        </div>
      ),
    },
    {
      key: 'owner',
      header: 'Phụ trách',
      sortable: true,
      accessor: (r) => r.owner,
      renderCell: (r) => (
        <div className="inline-flex items-center gap-2">
          <Avatar name={r.owner} size="xs" />
          <span>{r.owner}</span>
        </div>
      ),
    },
    {
      key: 'region',
      header: 'Cụm máy chủ',
      sortable: true,
      accessor: (r) => r.region,
      renderCell: (r) => (
        <code className="rounded bg-subtle px-2 py-0.5 font-mono text-xs text-fg-secondary">
          {r.region}
        </code>
      ),
    },
    {
      key: 'latencyMs',
      header: 'Độ trễ',
      align: 'right',
      sortable: true,
      accessor: (r) => r.latencyMs,
      renderCell: (r) => (
        <span className="prism-nums font-mono font-semibold">
          {r.latencyMs > 0 ? `${r.latencyMs} ms` : '—'}
        </span>
      ),
    },
    {
      key: 'uptimePct',
      header: 'Uptime SLA',
      align: 'right',
      sortable: true,
      accessor: (r) => r.uptimePct,
      renderCell: (r) => (
        <span className="prism-nums font-semibold text-fg-primary">
          {r.uptimePct > 0 ? `${r.uptimePct.toFixed(2)}%` : '—'}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Trạng thái',
      sortable: true,
      accessor: (r) => r.status,
      renderCell: (r) => {
        const cfg = ROW_STATUS_BADGE[r.status];
        return <Badge intent={cfg.intent}>{cfg.label}</Badge>;
      },
    },
  ];

  return (
    <div className="space-y-10">
      {/* Data Source Isolation Notice */}
      <div className="flex flex-col gap-2 rounded-[var(--ds-radius-xl)] border border-info-border bg-info-soft/75 px-4 py-3 text-xs text-info-fg sm:flex-row sm:items-center sm:justify-between">
        <span className="inline-flex items-center gap-2">
          <Info className="h-4 w-4 shrink-0 text-info" />
          <span>
            <strong>Ranh giới Dữ liệu Minh họa (SHOWCASE_DEMO_*):</strong> Chỉ lưu tạm trên RAM để thử nghiệm UI, không ghi vào Database. Khi tích hợp thực tế, truyền dữ liệu thật từ API qua Props.
          </span>
        </span>
        <Badge size="sm" intent="info" variant="outline" className="self-start sm:self-auto shrink-0">
          Pure Props · Zero DB Write
        </Badge>
      </div>

      {/* E5. STATISTICS GRID */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-fg-primary">
              5. Statistics (Dải Số liệu Editorial &amp; Hiệu ứng Đếm số Count-Up)
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Trình bày số liệu thoáng, phân cấp rõ ràng bằng <code className="font-mono">tabular-nums</code> và không nhồi nhét thông tin thừa.
            </p>
          </div>
          <code className="text-xs font-mono text-brand">E5 · StatisticsGrid</code>
        </div>

        <StatisticsGrid
          variant="divided-band"
          items={[
            {
              id: 'st1',
              label: 'Yêu cầu API / Ngày',
              value: 48,
              suffix: 'M+',
              badgeText: '+22%',
              badgeIntent: 'success',
              caption: 'Xử lý qua 14 cụm biên toàn cầu',
            },
            {
              id: 'st2',
              label: 'Độ sẵn sàng SLA',
              value: 99.98,
              decimals: 2,
              suffix: '%',
              caption: 'Cam kết vận hành liên tục 24/7',
            },
            {
              id: 'st3',
              label: 'Đội ngũ Sản phẩm',
              value: 1240,
              suffix: '+',
              caption: 'Đang tái sử dụng hệ thống UI này',
            },
            {
              id: 'st4',
              label: 'Độ trễ Phản hồi P95',
              value: 18,
              suffix: ' ms',
              badgeText: 'Active',
              badgeIntent: 'active',
              caption: 'Đo lường trực tiếp tại Đông Nam Á',
            },
          ]}
        />
      </section>

      {/* E1. DATA TABLE & E2. PAGINATION */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-lg font-bold text-fg-primary">
              1 &amp; 2. Data Table &amp; Pagination (Sort · Search · Filter · Loading / Empty / Error)
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Chuyển đổi giữa 4 trạng thái dữ liệu (<strong>Có dữ liệu · Loading · Empty · Error</strong>) và 2 chế độ Mobile bên phải để kiểm thử toàn diện.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {rows.length < SHOWCASE_DEMO_SERVICES.length && (
              <GhostButton
                size="sm"
                leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                onClick={() => setRows(SHOWCASE_DEMO_SERVICES)}
              >
                Khôi phục dòng
              </GhostButton>
            )}

            <ToggleButtonGroup
              size="sm"
              ariaLabel="Giả lập trạng thái dữ liệu DataTable"
              value={tableState}
              onChange={(v) => setTableState(v as TableDataState)}
              options={[
                { value: 'ready', label: 'Có dữ liệu' },
                { value: 'loading', label: 'Loading' },
                { value: 'empty', label: 'Empty' },
                { value: 'error', label: 'Error' },
              ]}
            />

            <ToggleButtonGroup
              size="sm"
              ariaLabel="Chế độ bảng trên Mobile"
              value={mobileTableMode}
              onChange={(v) => setMobileTableMode(v as 'scroll-sticky' | 'stacked-cards')}
              options={[
                { value: 'scroll-sticky', label: 'Sticky Scroll' },
                { value: 'stacked-cards', label: 'Mobile Cards' },
              ]}
            />
          </div>
        </div>

        <DataTable
          columns={columns}
          data={tableState === 'empty' ? [] : rows}
          getRowId={(r) => r.id}
          isLoading={tableState === 'loading'}
          errorMessage={
            tableState === 'error'
              ? 'Mất kết nối tạm thời tới API máy chủ (Mã lỗi: ERR_GATEWAY_503). Dữ liệu hiện tại không bị thay đổi.'
              : null
          }
          onRetry={() => setTableState('ready')}
          filterAccessor={(r) => r.status}
          filterOptions={[
            { value: 'active', label: 'Active (Đang chạy)' },
            { value: 'pending', label: 'Pending (Đang chờ)' },
            { value: 'warning', label: 'Warning (Cảnh báo)' },
            { value: 'error', label: 'Error (Lỗi)' },
            { value: 'inactive', label: 'Inactive (Tạm tắt)' },
          ]}
          selectable
          allowDensityToggle
          defaultPageSize={5}
          mobileLayout={mobileTableMode}
          renderBulkActions={(selectedIds, clearSelection) => (
            <OutlineButton
              size="sm"
              intent="danger"
              leftIcon={<Trash2 className="h-3.5 w-3.5" />}
              onClick={() => {
                setRows((prev) => prev.filter((r) => !selectedIds.includes(r.id)));
                clearSelection();
              }}
            >
              Xóa mục đã chọn
            </OutlineButton>
          )}
        />
      </section>

      {/* E3. PROGRESS BAR, E4. CIRCULAR PROGRESS, E8. AVATAR GROUP & E9. BADGE (7 STATUSES) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Progress & Circular Gauges */}
        <section className="space-y-5 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-edge-subtle pb-3">
            <div>
              <h3 className="text-lg font-bold text-fg-primary">
                3 &amp; 4. Progress Bar &amp; Circular Progress
              </h3>
              <p className="text-xs text-fg-secondary">
                Tăng/giảm giá trị bên phải để kiểm chứng chuyển động vòng cung &amp; tự đổi màu theo ngưỡng điểm.
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <SecondaryButton
                size="sm"
                aria-label="Giảm 15%"
                onClick={() => setHealthScore((s) => Math.max(10, s - 15))}
                leftIcon={<Minus className="h-3.5 w-3.5" />}
              >
                15%
              </SecondaryButton>
              <SecondaryButton
                size="sm"
                aria-label="Tăng 15%"
                onClick={() => setHealthScore((s) => Math.min(100, s + 15))}
                leftIcon={<Plus className="h-3.5 w-3.5" />}
              >
                15%
              </SecondaryButton>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-around gap-5 py-1">
            <CircularProgress
              value={healthScore}
              size={112}
              autoColorByScore
              subLabel="Điểm Sức khỏe"
              ariaLabel="Điểm sức khỏe hệ thống"
            />
            <CircularProgress
              value={Math.min(100, healthScore + 8)}
              size={112}
              useGradient
              subLabel="Hoàn thành Quý"
              ariaLabel="Tiến độ mục tiêu quý"
            />
            <CircularProgress
              value={68}
              size={84}
              strokeWidth={7}
              intent="info"
              ariaLabel="Tối ưu bộ nhớ đệm"
            />
          </div>

          <div className="space-y-4 pt-1">
            <ProgressBar
              label="Tiến độ đồng bộ cơ sở dữ liệu toàn cầu"
              value={healthScore}
              useGradient
            />

            <ProgressBar
              label="Phân bổ dung lượng lưu trữ đám mây (Multi-segment)"
              valueText="82 GB / 100 GB"
              max={100}
              segments={[
                { id: 'img', label: 'Hình ảnh & Media', value: 42, intent: 'brand' },
                { id: 'db', label: 'Chỉ mục Dữ liệu', value: 26, intent: 'info' },
                { id: 'bak', label: 'Bản sao lưu', value: 14, intent: 'success' },
              ]}
            />
          </div>
        </section>

        {/* AvatarGroup & 7 Required Badge Statuses */}
        <section className="space-y-5 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile lg:col-span-5">
          <div className="border-b border-edge-subtle pb-3">
            <h3 className="text-lg font-bold text-fg-primary">
              8 &amp; 9. Avatar Group &amp; 7 Trạng thái Badge Chuẩn
            </h3>
            <p className="text-xs text-fg-secondary">
              Đầy đủ 7 trạng thái yêu cầu: <strong>Success · Warning · Error · Info · Pending · Active · Inactive</strong>.
            </p>
          </div>

          <div className="space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-fg-tertiary">
              9. Đầy đủ 7 Trạng thái Badge / Status Indicator
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <Badge intent="success">1. Success</Badge>
              <Badge intent="warning">2. Warning</Badge>
              <Badge intent="error">3. Error</Badge>
              <Badge intent="info">4. Info</Badge>
              <Badge intent="pending">5. Pending</Badge>
              <Badge intent="active">6. Active</Badge>
              <Badge intent="inactive">7. Inactive</Badge>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1.5">
              {activeTags.map((tag) => (
                <Badge
                  key={tag.id}
                  variant="outline"
                  intent={tag.intent}
                  onRemove={() =>
                    setActiveTags((prev) => prev.filter((t) => t.id !== tag.id))
                  }
                >
                  {tag.label}
                </Badge>
              ))}
              {activeTags.length < SHOWCASE_DEMO_TAGS.length && (
                <button
                  type="button"
                  onClick={() => setActiveTags(SHOWCASE_DEMO_TAGS)}
                  className="text-xs font-semibold text-brand hover:underline cursor-pointer"
                >
                  Khôi phục Tags
                </button>
              )}
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-fg-tertiary">
              8. Avatar Group (Nhấn +3 mở Popover thành viên ẩn)
            </span>
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-edge-subtle bg-subtle/50 p-3.5">
              <AvatarGroup users={SHOWCASE_DEMO_TEAM} maxVisible={4} size="md" />
              <AvatarGroup
                users={SHOWCASE_DEMO_TEAM.slice(0, 5)}
                maxVisible={3}
                size="sm"
                shape="squircle"
              />
            </div>
          </div>
        </section>
      </div>

      {/* E6. TIMELINE & E7. ACTIVITY FEED */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <section className="space-y-4 xl:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold text-fg-primary">6. Timeline (Lộ trình &amp; Nhật ký)</h3>
              <p className="text-xs text-fg-secondary">
                Hỗ trợ cả trục so le trái-phải và 1 trục dọc, kèm nút mở chi tiết kỹ thuật từng mốc.
              </p>
            </div>
            <ToggleButtonGroup
              size="sm"
              ariaLabel="Bố cục Timeline"
              value={timelineLayout}
              onChange={(v) => setTimelineLayout(v as 'left' | 'alternating')}
              options={[
                { value: 'alternating', label: 'So le' },
                { value: 'left', label: 'Một trục' },
              ]}
            />
          </div>

          <Timeline items={SHOWCASE_DEMO_TIMELINE} layout={timelineLayout} />
        </section>

        <section className="space-y-4 xl:col-span-6">
          <div>
            <h3 className="text-lg font-bold text-fg-primary">
              7. Activity Feed (Lọc trực tiếp &amp; Gửi Bình luận)
            </h3>
            <p className="text-xs text-fg-secondary">
              Thử lọc theo nhóm hoặc gõ một bình luận mới ở cuối khung để thêm trực tiếp vào luồng hoạt động (lưu trên RAM).
            </p>
          </div>

          <ActivityFeed
            items={activities}
            currentUserName="Trần Hoàng Nam"
            onAddComment={(text) => {
              const newAct: ActivityFeedItem = {
                id: `act-${Date.now()}`,
                actorName: 'Trần Hoàng Nam',
                actionText: 'vừa thêm bình luận minh họa tại',
                targetName: 'Nhóm E Showcase',
                timestamp: 'Vừa xong',
                category: 'comment',
                commentBody: text,
              };
              setActivities((prev) => [newAct, ...prev]);
            }}
          />
        </section>
      </div>

      {/* E10. EMPTY STATE */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between">
          <div>
            <h3 className="text-lg font-bold text-fg-primary">
              10. Empty State (Định hướng Hành động Khởi đầu)
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Dùng độc lập cho trang chưa có dữ liệu hoặc nhúng gọn bên trong <code className="font-mono">DataTable</code> và <code className="font-mono">ActivityFeed</code>.
            </p>
          </div>
          <code className="text-xs font-mono text-brand">E10 · EmptyState</code>
        </div>

        <EmptyState
          variant="dashed"
          icon={<Database className="h-5.5 w-5.5" />}
          title="Chưa có kho lưu trữ bản sao lưu nào"
          description="Khởi tạo kho lưu trữ đầu tiên để tự động bảo vệ cơ sở dữ liệu theo chu kỳ hàng ngày với mã hóa AES-256."
          primaryAction={
            <PrimaryButton
              size="sm"
              leftIcon={<Plus className="h-4 w-4" />}
              onClick={() => {
                setRows(SHOWCASE_DEMO_SERVICES);
                setTableState('ready');
              }}
            >
              Khởi tạo Kho Sao lưu
            </PrimaryButton>
          }
          secondaryAction={
            <SecondaryButton size="sm">Xem tài liệu hướng dẫn</SecondaryButton>
          }
        />
      </section>
    </div>
  );
}
