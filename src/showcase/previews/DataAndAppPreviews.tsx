import { useState } from 'react';
import {
  Download,
  FilePlus2,
  Plus,
  RotateCcw,
  ShoppingBag,
  TrendingUp,
  UserPlus,
  Users,
  DollarSign,
} from 'lucide-react';
import {
  ActivityFeed,
  ActivityOverview,
  Alert,
  AnimatedBorder,
  AvatarGroup,
  Badge,
  CalendarWidget,
  CircularProgress,
  ConfirmationDialog,
  CustomerAnalytics,
  DataTable,
  Drawer,
  EmptyState,
  ErrorState,
  FilterPanel,
  GlassSurface,
  GlitchText,
  GlowEffect,
  GradientBackground,
  HoverAnimation,
  InputField,
  KpiCards,
  LoadingSpinner,
  Marquee,
  Modal,
  Pagination,
  ParallaxEffect,
  Popover,
  PrimaryButton,
  ProgressBar,
  QuickActions,
  RecentOrders,
  RevenueOverview,
  SalesChart,
  ScrollAnimation,
  SecondaryButton,
  Skeleton,
  SpotlightEffect,
  StatisticsGrid,
  SuccessState,
  TextReveal,
  Timeline,
  ToggleButtonGroup,
  Tooltip,
  TopProducts,
  TypewriterText,
  useToast,
  type DashboardFilterValues,
  type DataTableColumn,
} from '@/components';

interface DemoMemberRow {
  id: string;
  name: string;
  department: string;
  projects: number;
  status: 'active' | 'pending' | 'inactive';
}

const DEMO_TABLE_ROWS: DemoMemberRow[] = [
  { id: 'NV-01', name: 'Trần Hoàng Nam', department: 'Kiến trúc hệ thống', projects: 12, status: 'active' },
  { id: 'NV-02', name: 'Nguyễn Minh Anh', department: 'Thiết kế sản phẩm', projects: 9, status: 'active' },
  { id: 'NV-03', name: 'Phạm Bảo Quốc', department: 'Hạ tầng đám mây', projects: 7, status: 'pending' },
  { id: 'NV-04', name: 'Lê Thu Hà', department: 'Nghiên cứu UX', projects: 5, status: 'active' },
  { id: 'NV-05', name: 'Đặng Phương Thảo', department: 'Kiểm định chất lượng', projects: 8, status: 'inactive' },
];

const DEMO_COLUMNS: DataTableColumn<DemoMemberRow>[] = [
  {
    key: 'name',
    header: 'Thành viên',
    sortable: true,
    accessor: (r) => r.name,
    renderCell: (r) => <span className="font-medium text-fg-primary">{r.name}</span>,
  },
  {
    key: 'department',
    header: 'Bộ phận',
    sortable: true,
    accessor: (r) => r.department,
    renderCell: (r) => <span>{r.department}</span>,
  },
  {
    key: 'projects',
    header: 'Số dự án',
    align: 'right',
    sortable: true,
    accessor: (r) => r.projects,
    renderCell: (r) => <span className="prism-nums font-mono">{r.projects}</span>,
  },
  {
    key: 'status',
    header: 'Trạng thái',
    sortable: true,
    accessor: (r) => r.status,
    renderCell: (r) => (
      <Badge intent={r.status === 'active' ? 'success' : r.status === 'pending' ? 'pending' : 'inactive'}>
        {r.status === 'active' ? 'Đang hoạt động' : r.status === 'pending' ? 'Chờ duyệt' : 'Tạm nghỉ'}
      </Badge>
    ),
  },
];

export function DataAndAppPreviews({ id }: { id: string }) {
  const toast = useToast();

  const [tableState, setTableState] = useState<'ready' | 'loading' | 'empty' | 'error'>('ready');
  const [page, setPage] = useState(1);
  const [progressPct, setProgressPct] = useState(74);
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [replay, setReplay] = useState(0);
  const [filters, setFilters] = useState<DashboardFilterValues>({
    search: '',
    status: 'all',
    dateRange: { start: '', end: '' },
  });

  switch (id) {
    // === NHÓM E: DATA DISPLAY ===
    case 'E1':
      return (
        <div className="w-full space-y-3">
          <div className="flex justify-end">
            <ToggleButtonGroup
              size="sm"
              value={tableState}
              onChange={(v) => setTableState(v as 'ready' | 'loading' | 'empty' | 'error')}
              options={[
                { value: 'ready', label: 'Có dữ liệu' },
                { value: 'loading', label: 'Đang tải' },
                { value: 'empty', label: 'Trống' },
                { value: 'error', label: 'Lỗi' },
              ]}
            />
          </div>
          <DataTable
            columns={DEMO_COLUMNS}
            data={tableState === 'empty' ? [] : DEMO_TABLE_ROWS}
            getRowId={(r) => r.id}
            searchable
            selectable
            isLoading={tableState === 'loading'}
            errorMessage={tableState === 'error' ? 'Không thể tải danh sách thành viên.' : null}
            onRetry={() => setTableState('ready')}
            mobileLayout="stacked-cards"
          />
        </div>
      );

    case 'E2':
      return (
        <div className="w-full max-w-xl">
          <Pagination
            currentPage={page}
            totalPages={10}
            totalItems={96}
            pageSize={10}
            onPageChange={setPage}
          />
        </div>
      );

    case 'E3':
      return (
        <div className="w-full max-w-md space-y-5 rounded-2xl border border-edge-subtle bg-surface-1 p-6 shadow-raised">
          <ProgressBar
            value={progressPct}
            useGradient
            label="Tiến độ đồng bộ đám mây"
            showPercentage
          />
          <ProgressBar
            value={92}
            label="Mục tiêu chất lượng SLA"
            showPercentage
            intent="success"
            size="sm"
          />
          <div className="flex items-center justify-end gap-2 pt-1">
            <SecondaryButton
              size="sm"
              onClick={() => setProgressPct((p) => Math.max(10, p - 15))}
            >
              -15%
            </SecondaryButton>
            <PrimaryButton
              size="sm"
              onClick={() => setProgressPct((p) => Math.min(100, p + 15))}
            >
              +15% Tiến độ
            </PrimaryButton>
          </div>
        </div>
      );

    case 'E4':
      return (
        <div className="flex flex-col items-center gap-5">
          <div className="flex flex-wrap items-center justify-center gap-8 rounded-2xl border border-edge-subtle bg-surface-1 px-8 py-6 shadow-raised">
            <CircularProgress
              value={progressPct}
              size={108}
              useGradient
              subLabel="Hiệu suất"
            />
            <CircularProgress
              value={92}
              size={108}
              autoColorByScore
              subLabel="Sức khỏe API"
            />
          </div>
          <div className="flex items-center gap-2">
            <SecondaryButton
              size="sm"
              onClick={() => setProgressPct((p) => Math.max(15, p - 15))}
            >
              Giảm -15%
            </SecondaryButton>
            <PrimaryButton
              size="sm"
              onClick={() => setProgressPct((p) => Math.min(100, p + 15))}
            >
              Tăng +15%
            </PrimaryButton>
          </div>
        </div>
      );

    case 'E5':
      return (
        <div className="w-full">
          <StatisticsGrid
            variant="divided-band"
            columns={3}
            items={[
              { id: '1', label: 'Khách hàng doanh nghiệp', value: 1420, badgeText: '+14%', badgeIntent: 'success' },
              { id: '2', label: 'Tỷ lệ duy trì sử dụng', value: 98.6, decimals: 1, suffix: '%' },
              { id: '3', label: 'Độ trễ phản hồi API', value: 19, suffix: ' ms' },
            ]}
          />
        </div>
      );

    case 'E6':
      return (
        <div className="w-full max-w-lg">
          <Timeline
            layout="left"
            items={[
              {
                id: '1',
                timestamp: '09:15 · Hôm nay',
                title: 'Đã xác nhận đơn hàng #ORD-9041',
                description: 'Hệ thống đã kiểm tra tồn kho và khóa sản phẩm.',
                status: 'completed',
              },
              {
                id: '2',
                timestamp: '14:20 · Hôm nay',
                title: 'Đang bàn giao cho đơn vị vận chuyển',
                description: 'Dự kiến giao tới khách hàng trong 24 giờ.',
                status: 'current',
              },
              {
                id: '3',
                timestamp: 'Ngày mai',
                title: 'Giao hàng hoàn tất & đối soát',
                status: 'upcoming',
              },
            ]}
          />
        </div>
      );

    case 'E7':
      return (
        <div className="w-full max-w-lg">
          <ActivityFeed
            currentUserName="Bạn"
            onAddComment={(txt) => toast.success('Đã gửi bình luận', txt)}
            items={[
              {
                id: 'a1',
                actorName: 'Nguyễn Minh Anh',
                actionText: 'đã cập nhật tài liệu',
                targetName: 'Quy chuẩn giao diện v2',
                timestamp: '10 phút trước',
                category: 'comment',
                commentBody: 'Mình đã tách riêng trang hướng dẫn cho từng Component cho dễ đọc.',
              },
              {
                id: 'a2',
                actorName: 'Hệ thống',
                actionText: 'đã phát hành bản dựng',
                targetName: 'Production #204',
                timestamp: '1 giờ trước',
                category: 'deploy',
                badgeText: 'Thành công',
                badgeIntent: 'success',
              },
            ]}
          />
        </div>
      );

    case 'E8':
      return (
        <AvatarGroup
          maxVisible={4}
          size="md"
          users={[
            { id: '1', name: 'Trần Hoàng Nam', role: 'Architect', status: 'online' },
            { id: '2', name: 'Nguyễn Minh Anh', role: 'Designer', status: 'online' },
            { id: '3', name: 'Phạm Bảo Quốc', role: 'DevOps', status: 'busy' },
            { id: '4', name: 'Lê Thu Hà', role: 'Researcher', status: 'online' },
            { id: '5', name: 'Đặng Phương Thảo', role: 'QA', status: 'offline' },
            { id: '6', name: 'Bùi Khánh Duy', role: 'Data', status: 'online' },
          ]}
        />
      );

    case 'E9':
      return (
        <div className="space-y-4 rounded-2xl border border-edge-subtle bg-surface-1 p-6 shadow-raised">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Badge intent="active">Trực tuyến (Live)</Badge>
            <Badge intent="success">Đã thanh toán</Badge>
            <Badge intent="warning">Sắp đến hạn</Badge>
            <Badge intent="error">Lỗi kết nối</Badge>
            <Badge intent="info">Bản mới v2.5</Badge>
            <Badge intent="pending">Đang xử lý</Badge>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 border-t border-edge-subtle pt-4">
            <Badge variant="solid" intent="brand">Nổi bật</Badge>
            <Badge variant="solid" intent="success">Hoàn thành 100%</Badge>
            <Badge variant="solid" intent="danger">Khẩn cấp</Badge>
            <Badge variant="dot" pulseDot intent="info">Đồng bộ thời gian thực</Badge>
          </div>
        </div>
      );

    case 'E10':
      return (
        <div className="w-full max-w-md">
          <EmptyState
            title="Chưa có dữ liệu báo cáo"
            description="Tạo báo cáo đầu tiên hoặc chọn khoảng thời gian khác để xem số liệu."
            primaryAction={
              <PrimaryButton size="sm" onClick={() => toast.info('Mở trình tạo báo cáo')}>
                Tạo báo cáo mới
              </PrimaryButton>
            }
          />
        </div>
      );

    // === NHÓM F: FEEDBACK ===
    case 'F1':
      return (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <PrimaryButton
            size="sm"
            onClick={() => toast.success('Lưu thành công', 'Hồ sơ của bạn đã được cập nhật.')}
          >
            Toast Thành công
          </PrimaryButton>
          <SecondaryButton
            size="sm"
            onClick={() => toast.warning('Dung lượng sắp đầy', 'Bạn đã dùng 90% gói lưu trữ.')}
          >
            Toast Cảnh báo
          </SecondaryButton>
          <SecondaryButton
            size="sm"
            onClick={() => toast.error('Không thể kết nối', 'Vui lòng kiểm tra mạng và thử lại.')}
          >
            Toast Báo lỗi
          </SecondaryButton>
          <SecondaryButton
            size="sm"
            onClick={() => toast.info('Có bản cập nhật mới', 'Phiên bản 2.4 đã sẵn sàng.')}
          >
            Toast Thông tin
          </SecondaryButton>
        </div>
      );

    case 'F2':
      return (
        <div className="w-full max-w-lg space-y-3">
          <Alert intent="info" title="Lịch bảo trì định kỳ">
            Hệ thống sẽ nâng cấp máy chủ vào 02:00 sáng Chủ nhật, không làm gián đoạn truy cập.
          </Alert>
          <Alert intent="warning" title="Chưa xác thực hai lớp (2FA)">
            Hãy bật xác thực hai lớp để bảo vệ tài khoản quản trị của bạn.
          </Alert>
        </div>
      );

    case 'F3':
      return (
        <div>
          <PrimaryButton onClick={() => setModalOpen(true)}>Mở hộp thoại Modal</PrimaryButton>
          <Modal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            title="Đổi tên không gian làm việc"
            description="Tên mới sẽ hiển thị ngay cho tất cả thành viên trong nhóm."
            footer={
              <div className="flex justify-end gap-2">
                <SecondaryButton onClick={() => setModalOpen(false)}>Hủy</SecondaryButton>
                <PrimaryButton
                  onClick={() => {
                    setModalOpen(false);
                    toast.success('Đã lưu tên mới');
                  }}
                >
                  Lưu thay đổi
                </PrimaryButton>
              </div>
            }
          >
            <InputField label="Tên hiển thị" defaultValue="Prism Product Team" />
          </Modal>
        </div>
      );

    case 'F4':
      return (
        <div>
          <PrimaryButton intent="danger" onClick={() => setConfirmOpen(true)}>
            Xóa dự án (Mở xác nhận)
          </PrimaryButton>
          <ConfirmationDialog
            isOpen={confirmOpen}
            intent="danger"
            title="Bạn chắc chắn muốn xóa dự án này?"
            message="Dữ liệu sau khi xóa sẽ không thể khôi phục. Hành động chỉ thực hiện khi bạn bấm nút Xác nhận xóa."
            cancelLabel="Giữ lại"
            confirmLabel="Xác nhận xóa"
            onCancel={() => setConfirmOpen(false)}
            onConfirm={() => {
              setConfirmOpen(false);
              toast.info('Đã xác nhận thao tác xóa');
            }}
          />
        </div>
      );

    case 'F5':
      return (
        <div>
          <SecondaryButton onClick={() => setDrawerOpen(true)}>
            Mở ngăn trượt chi tiết (Drawer)
          </SecondaryButton>
          <Drawer
            isOpen={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            placement="right"
            title="Chi tiết đơn hàng #ORD-9041"
            description="Khách hàng: Công ty Công nghệ Sao Khuê"
            footer={
              <div className="flex justify-end gap-2">
                <SecondaryButton onClick={() => setDrawerOpen(false)}>Đóng</SecondaryButton>
                <PrimaryButton onClick={() => setDrawerOpen(false)}>In hóa đơn</PrimaryButton>
              </div>
            }
          >
            <div className="space-y-3 text-sm text-fg-secondary">
              <p>Trạng thái: <strong className="text-fg-primary">Đã thanh toán</strong></p>
              <p>Tổng giá trị: <strong className="text-fg-primary">48.500.000 ₫</strong></p>
              <p>Ghi chú: Xuất hóa đơn VAT theo thông tin doanh nghiệp đã đăng ký.</p>
            </div>
          </Drawer>
        </div>
      );

    case 'F6':
      return (
        <div className="flex items-center justify-center py-6">
          <Tooltip content="Lưu nhanh toàn bộ tài liệu" shortcut="⌘S">
            <SecondaryButton>Di chuột lên nút này để xem Tooltip</SecondaryButton>
          </Tooltip>
        </div>
      );

    case 'F7':
      return (
        <div className="flex items-center justify-center py-6">
          <Popover
            title="Tùy chọn chế độ xem"
            trigger={<SecondaryButton>Bấm để mở khung Popover</SecondaryButton>}
          >
            <p className="text-xs text-fg-secondary leading-relaxed">
              Khung nổi Popover dùng để chứa bộ điều khiển nhỏ gọn ngay cạnh nút bấm mà không che toàn màn hình như Modal.
            </p>
          </Popover>
        </div>
      );

    case 'F8':
      return (
        <div className="w-full max-w-sm">
          <Skeleton preset="product-card" />
        </div>
      );

    case 'F9':
      return (
        <div className="flex flex-wrap items-center justify-center gap-8">
          <LoadingSpinner variant="ring" label="Đang tải dữ liệu..." />
          <LoadingSpinner variant="dots" label="Đang đồng bộ..." />
        </div>
      );

    case 'F10':
      return (
        <div className="w-full max-w-md">
          <ErrorState
            compact
            title="Không thể tải dữ liệu báo cáo"
            description="Máy chủ thống kê đang phản hồi chậm. Vui lòng thử lại sau giây lát."
            errorCode="ERR_TIMEOUT_504"
            onRetry={() => {
              toast.info('Đang gửi yêu cầu tải lại...');
            }}
          />
        </div>
      );

    case 'F11':
      return (
        <div className="w-full max-w-md">
          <SuccessState
            compact
            title="Đã kích hoạt gói dịch vụ"
            description="Biên lai thanh toán đã được gửi về hộp thư của bạn."
            summaryItems={[
              { label: 'Mã tham chiếu', value: '#INV-2026-884' },
              { label: 'Chu kỳ', value: '12 tháng' },
            ]}
            primaryAction={<PrimaryButton size="sm">Quay về trang chủ</PrimaryButton>}
          />
        </div>
      );

    // === NHÓM G: VISUAL & ANIMATION ===
    case 'G1':
      return (
        <div className="w-full">
          <GradientBackground preset="aurora-dark" withGrid>
            <div className="py-4 text-center space-y-2">
              <h3 className="text-xl font-semibold text-white">Khung nền chuyển sắc tinh tế</h3>
              <p className="text-xs text-zinc-300">Phù hợp cho phần mở đầu trang giới thiệu sản phẩm.</p>
            </div>
          </GradientBackground>
        </div>
      );

    case 'G2':
      return (
        <div className="w-full max-w-sm">
          <AnimatedBorder preset="brand-cyan">
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-fg-primary">Thẻ có viền sáng chuyển động</h4>
              <p className="text-xs text-fg-secondary">Tạo điểm nhấn vừa phải cho gói dịch vụ nổi bật.</p>
            </div>
          </AnimatedBorder>
        </div>
      );

    case 'G3':
      return (
        <GlowEffect tone="brand" intensity="medium">
          <PrimaryButton>Nút có hào quang nhẹ phía sau</PrimaryButton>
        </GlowEffect>
      );

    case 'G4':
      return (
        <div className="w-full max-w-md rounded-2xl bg-zinc-900 p-8">
          <GlassSurface tint="dark" blur="xl">
            <div className="space-y-1">
              <h4 className="text-sm font-semibold">Bề mặt kính mờ (GlassSurface)</h4>
              <p className="text-xs opacity-80">Tự động chuyển sang nền đặc an toàn nếu trình duyệt cũ không hỗ trợ.</p>
            </div>
          </GlassSurface>
        </div>
      );

    case 'G5':
      return (
        <div className="w-full max-w-md">
          <SpotlightEffect>
            <div className="space-y-1.5">
              <h4 className="text-sm font-semibold text-fg-primary">Hiệu ứng chùm sáng theo trỏ chuột</h4>
              <p className="text-xs text-fg-secondary">
                Di chuyển chuột trên bề mặt thẻ này để xem luồng sáng dịu bám theo mượt mà.
              </p>
            </div>
          </SpotlightEffect>
        </div>
      );

    case 'G6':
      return (
        <div className="w-full max-w-md">
          <ParallaxEffect
            mode="pointer"
            maxOffset={12}
            foregroundLayer={
              <span className="inline-flex rounded-full border border-edge-default bg-surface-1 px-2.5 py-0.5 text-xs font-medium">
                Lớp nổi phía trước
              </span>
            }
          >
            <h4 className="mt-2 text-sm font-semibold text-fg-primary">Chiều sâu đa lớp theo góc chuột</h4>
            <p className="mt-1 text-xs text-fg-secondary">Di chuột nhẹ qua khung thẻ để cảm nhận độ tách lớp.</p>
          </ParallaxEffect>
        </div>
      );

    case 'G7':
      return (
        <div className="w-full overflow-hidden">
          <Marquee
            speedSeconds={22}
            items={[
              'React 19',
              'TypeScript Strict',
              'Tailwind CSS v4',
              'Chuẩn bàn phím WAI-ARIA',
              'Light & Dark Mode',
              'Responsive Mobile',
            ].map((item) => (
              <span
                key={item}
                className="rounded-lg border border-edge-subtle bg-surface-1 px-3.5 py-1.5 text-xs font-medium text-fg-primary"
              >
                {item}
              </span>
            ))}
          />
        </div>
      );

    case 'G8':
      return (
        <div className="flex flex-col items-center gap-4 text-center">
          <TextReveal
            as="h3"
            replayToken={replay}
            text="Giao diện rõ ràng giúp người dùng hiểu ngay không cần giải thích."
            className="max-w-lg text-xl font-semibold text-fg-primary"
          />
          <SecondaryButton
            size="sm"
            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
            onClick={() => setReplay((c) => c + 1)}
          >
            Phát lại hiệu ứng
          </SecondaryButton>
        </div>
      );

    case 'G9':
      return (
        <div className="text-center text-base font-medium text-fg-primary">
          <TypewriterText
            prefix="Xây dựng nhanh cho:"
            words={['Ứng dụng quản trị nội bộ', 'Cổng dịch vụ khách hàng', 'Trang thương mại điện tử']}
          />
        </div>
      );

    case 'G10':
      return (
        <div className="rounded-xl bg-zinc-950 px-8 py-6 text-white">
          <GlitchText
            as="h3"
            text="PRISM ENGINE v2.4"
            speed="normal"
            intensity="subtle"
            trigger="periodic"
            className="font-mono text-2xl font-semibold"
          />
        </div>
      );

    case 'G11':
      return (
        <div className="grid w-full max-w-lg grid-cols-1 gap-4 sm:grid-cols-2">
          <HoverAnimation preset="lift" className="rounded-xl border border-edge-subtle bg-surface-1 p-5">
            <p className="text-sm font-semibold text-fg-primary">Nâng thẻ (lift)</p>
            <p className="mt-1 text-xs text-fg-secondary">Di chuột vào để thẻ nhấc nhẹ lên.</p>
          </HoverAnimation>
          <HoverAnimation preset="shine" className="rounded-xl border border-edge-subtle bg-surface-1 p-5">
            <p className="text-sm font-semibold text-fg-primary">Ánh sáng quét (shine)</p>
            <p className="mt-1 text-xs text-fg-secondary">Di chuột vào để ánh sáng lướt ngang.</p>
          </HoverAnimation>
        </div>
      );

    case 'G12':
      return (
        <div className="flex w-full max-w-md flex-col items-center gap-4">
          <ScrollAnimation variant="fade-up" replayToken={replay} className="w-full">
            <div className="rounded-xl border border-edge-subtle bg-surface-1 p-5 text-center">
              <p className="text-sm font-semibold text-fg-primary">Khối xuất hiện mượt khi vào khung nhìn</p>
              <p className="mt-1 text-xs text-fg-secondary">Sử dụng IntersectionObserver nhẹ và tự nhiên.</p>
            </div>
          </ScrollAnimation>
          <SecondaryButton
            size="sm"
            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
            onClick={() => setReplay((c) => c + 1)}
          >
            Xem lại chuyển động
          </SecondaryButton>
        </div>
      );

    // === NHÓM H: DASHBOARD ===
    case 'H1':
      return (
        <div className="w-full">
          <RevenueOverview
            totalRevenueLabel="12.24 tỷ ₫"
            growthBadge="+18.6% YoY"
            data={[
              { label: 'T7', actual: 1620000000, target: 1550000000 },
              { label: 'T8', actual: 1790000000, target: 1700000000 },
              { label: 'T9', actual: 1940000000, target: 1850000000 },
              { label: 'T10', actual: 2120000000, target: 2000000000 },
              { label: 'T11', actual: 2290000000, target: 2200000000 },
              { label: 'T12', actual: 2480000000, target: 2350000000 },
            ]}
          />
        </div>
      );

    case 'H2':
      return (
        <div className="w-full">
          <SalesChart
            title="Doanh số theo kênh bán hàng"
            labels={['T7', 'T8', 'T9', 'T10', 'T11', 'T12']}
            series={[
              { id: 'b2b', name: 'Hợp đồng Doanh nghiệp', color: 'var(--ds-primary)', values: [44, 49, 52, 61, 67, 75] },
              { id: 'web', name: 'Tự đăng ký Website', color: '#3B82F6', values: [26, 30, 34, 38, 42, 49] },
            ]}
          />
        </div>
      );

    case 'H3':
      return (
        <div className="w-full max-w-lg">
          <CustomerAnalytics
            retentionRate="94.8%"
            segments={[
              { id: 'ent', label: 'Doanh nghiệp B2B', count: 7820, color: '#3B82F6', trendText: '+16%' },
              { id: 'pro', label: 'Đội nhóm SaaS Pro', count: 5940, color: '#10B981', trendText: '+11%' },
              { id: 'ind', label: 'Cá nhân chuyên nghiệp', count: 3410, color: '#F59E0B' },
            ]}
          />
        </div>
      );

    case 'H4':
      return (
        <div className="w-full">
          <RecentOrders
            onSelectOrder={(o) => toast.info(`Xem chi tiết đơn ${o.orderCode}`)}
            orders={[
              {
                id: '1',
                orderCode: '#ORD-9041',
                customerName: 'Công ty Công nghệ Sao Khuê',
                customerEmail: 'billing@saokhue.vn',
                timestamp: '08/12/2026 · 14:05',
                totalAmount: 48500000,
                status: 'paid',
              },
              {
                id: '2',
                orderCode: '#ORD-9040',
                customerName: 'Nguyễn Minh Anh',
                customerEmail: 'minhanh@design.vn',
                timestamp: '08/12/2026 · 13:42',
                totalAmount: 12900000,
                status: 'shipping',
              },
              {
                id: '3',
                orderCode: '#ORD-9039',
                customerName: 'Tập đoàn VietCloud',
                customerEmail: 'ops@vietcloud.io',
                timestamp: '08/12/2026 · 11:18',
                totalAmount: 96000000,
                status: 'pending',
              },
            ]}
          />
        </div>
      );

    case 'H5':
      return (
        <div className="w-full max-w-lg">
          <TopProducts
            products={[
              { id: '1', name: 'Gói Prism Enterprise (Năm)', category: 'Doanh nghiệp', unitsSold: 142, revenue: 681600000 },
              { id: '2', name: 'Gói Prism Team Pro', category: 'Đội nhóm', unitsSold: 386, revenue: 392400000 },
              { id: '3', name: 'Tiện ích Lưu trữ Mở rộng', category: 'Add-on', unitsSold: 512, revenue: 153600000 },
            ]}
          />
        </div>
      );

    case 'H6':
      return (
        <div className="w-full max-w-xl">
          <ActivityOverview
            liveSessions={146}
            hourlyBuckets={[
              { slotLabel: '08h', count: 64 },
              { slotLabel: '10h', count: 118 },
              { slotLabel: '12h', count: 86 },
              { slotLabel: '14h', count: 146 },
              { slotLabel: '16h', count: 132 },
              { slotLabel: '18h', count: 74 },
            ]}
            recentEvents={[
              { id: '1', title: 'Đồng bộ sao lưu dữ liệu tự động', time: '3 phút trước', statusText: 'Ổn định', statusIntent: 'success' },
              { id: '2', title: 'Cập nhật chứng chỉ bảo mật TLS', time: '42 phút trước', statusText: 'Hoàn tất', statusIntent: 'info' },
            ]}
          />
        </div>
      );

    case 'H7':
      return (
        <div className="w-full max-w-md">
          <CalendarWidget
            initialSelectedDate="2026-12-08"
            onAddEvent={(d) => toast.info(`Thêm sự kiện ngày ${d}`)}
            events={[
              { id: '1', date: '2026-12-08', timeRange: '14:00 – 15:00', title: 'Duyệt thiết kế giao diện tối giản' },
              { id: '2', date: '2026-12-08', timeRange: '16:30 – 17:00', title: 'Chốt kế hoạch phát hành v2.5' },
            ]}
          />
        </div>
      );

    case 'H8':
      return (
        <div className="w-full max-w-lg">
          <QuickActions
            columns={2}
            actions={[
              {
                id: '1',
                label: 'Tạo đơn hàng mới',
                description: 'Lập đơn bán lẻ hoặc B2B',
                icon: <Plus className="h-4 w-4" />,
                shortcut: '⌘N',
                onClick: () => toast.info('Mở form tạo đơn hàng'),
              },
              {
                id: '2',
                label: 'Mời thành viên',
                description: 'Cấp quyền vào dự án',
                icon: <UserPlus className="h-4 w-4" />,
                onClick: () => toast.info('Mở khung mời thành viên'),
              },
              {
                id: '3',
                label: 'Tạo báo cáo tuần',
                description: 'Tổng hợp doanh thu tự động',
                icon: <FilePlus2 className="h-4 w-4" />,
                onClick: () => toast.info('Đang tạo báo cáo'),
              },
              {
                id: '4',
                label: 'Xuất dữ liệu CSV',
                description: 'Tải về bảng đối soát',
                icon: <Download className="h-4 w-4" />,
                onClick: () => toast.success('Đã bắt đầu tải CSV'),
              },
            ]}
          />
        </div>
      );

    case 'H9':
      return (
        <div className="w-full">
          <KpiCards
            items={[
              {
                id: '1',
                category: 'revenue',
                title: 'Tổng doanh thu',
                value: '2.480.000.000 ₫',
                changePercent: 18.4,
                trend: 'up',
                comparisonText: 'so với tháng trước',
                targetProgress: 88,
                sparklineData: [40, 48, 52, 60, 68, 76],
                icon: <DollarSign className="h-4 w-4" />,
              },
              {
                id: '2',
                category: 'orders',
                title: 'Tổng đơn hàng',
                value: '3,842',
                changePercent: 11.2,
                trend: 'up',
                comparisonText: 'so với tháng trước',
                targetProgress: 82,
                sparklineData: [24, 28, 27, 32, 35, 39],
                icon: <ShoppingBag className="h-4 w-4" />,
              },
              {
                id: '3',
                category: 'customers',
                title: 'Khách hàng',
                value: '18,650',
                changePercent: 9.6,
                trend: 'up',
                comparisonText: '+1,420 khách mới',
                targetProgress: 91,
                sparklineData: [60, 64, 68, 72, 77, 84],
                icon: <Users className="h-4 w-4" />,
              },
              {
                id: '4',
                category: 'growth',
                title: 'Tỷ lệ tăng trưởng',
                value: '+24.8%',
                changePercent: 4.2,
                trend: 'up',
                comparisonText: 'vượt kế hoạch quý',
                targetProgress: 95,
                sparklineData: [14, 16, 18, 20, 22, 24.8],
                icon: <TrendingUp className="h-4 w-4" />,
              },
            ]}
          />
        </div>
      );

    case 'H10':
      return (
        <div className="w-full">
          <FilterPanel
            values={filters}
            statusOptions={[
              { value: 'all', label: 'Tất cả trạng thái' },
              { value: 'paid', label: 'Đã thanh toán' },
              { value: 'pending', label: 'Chờ xử lý' },
            ]}
            onApply={(next) => {
              setFilters(next);
              toast.info('Đã áp dụng bộ lọc');
            }}
            onReset={() => {
              setFilters({ search: '', status: 'all', dateRange: { start: '', end: '' } });
              toast.info('Đã đặt lại bộ lọc');
            }}
          />
        </div>
      );

    default:
      return null;
  }
}
