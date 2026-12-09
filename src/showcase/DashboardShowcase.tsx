import { useMemo, useState } from 'react';
import {
  DollarSign,
  Download,
  FilePlus2,
  FolderSync,
  ShoppingBag,
  TrendingUp,
  UserPlus,
  Users,
} from 'lucide-react';
import { ToggleButtonGroup } from '@/components/buttons';
import {
  ActivityOverview,
  CalendarWidget,
  CustomerAnalytics,
  FilterPanel,
  KpiCards,
  QuickActions,
  RecentOrders,
  RevenueOverview,
  SalesChart,
  TopProducts,
  type CalendarScheduleEvent,
  type CustomerSegmentItem,
  type DashboardFilterValues,
  type KpiMetricItem,
  type RecentOrderRecord,
  type RevenueDataPoint,
  type TopProductItem,
} from '@/components/dashboard';
import { Alert, useToast } from '@/components/feedback';

/**
 * ============================================================================
 * DỮ LIỆU MẪU CHỈ PHỤC VỤ SHOWCASE (SHOWCASE_DEMO_* — IN-MEMORY ONLY)
 * Dự án chưa có API Backend; toàn bộ dữ liệu dưới đây chỉ dùng để minh họa
 * khả năng hiển thị và tương tác của 10 Dashboard Components, không sửa DB
 * và không giả lập giao dịch thật.
 * ============================================================================
 */
const SHOWCASE_DEMO_KPIS: KpiMetricItem[] = [
  {
    id: 'kpi-rev',
    category: 'revenue',
    title: 'Tổng doanh thu',
    value: '2.480.000.000 ₫',
    changePercent: 18.6,
    trend: 'up',
    comparisonText: 'so với tháng trước',
    targetProgress: 86,
    targetLabel: 'Đạt 86% kế hoạch quý',
    sparklineData: [140, 158, 152, 175, 192, 210, 248],
    icon: <DollarSign className="h-4.5 w-4.5" />,
  },
  {
    id: 'kpi-ord',
    category: 'orders',
    title: 'Tổng đơn hàng',
    value: '3,842',
    changePercent: 12.4,
    trend: 'up',
    comparisonText: '+424 đơn mới',
    targetProgress: 92,
    targetLabel: 'Đạt 92% chỉ tiêu đơn',
    sparklineData: [280, 305, 298, 330, 355, 370, 384],
    icon: <ShoppingBag className="h-4.5 w-4.5" />,
  },
  {
    id: 'kpi-cus',
    category: 'customers',
    title: 'Khách hàng',
    value: '18,650',
    changePercent: 9.1,
    trend: 'up',
    comparisonText: 'Tỷ lệ quay lại 78%',
    targetProgress: 79,
    targetLabel: 'Đạt 79% mục tiêu mở rộng',
    sparklineData: [12, 13.5, 14.1, 15.4, 16.8, 17.7, 18.6],
    icon: <Users className="h-4.5 w-4.5" />,
  },
  {
    id: 'kpi-grw',
    category: 'growth',
    title: 'Tỷ lệ tăng trưởng',
    value: '+24.8%',
    changePercent: 4.2,
    trend: 'up',
    comparisonText: 'vượt dự báo +4.2%',
    targetProgress: 95,
    targetLabel: 'Tốc độ tăng trưởng ròng',
    sparklineData: [14, 16, 15.5, 18.2, 20.4, 22.1, 24.8],
    icon: <TrendingUp className="h-4.5 w-4.5" />,
  },
];

const SHOWCASE_DEMO_REVENUE_BY_PERIOD: Record<string, RevenueDataPoint[]> = {
  quarter: [
    { label: 'T7', actual: 1_620_000_000, target: 1_550_000_000 },
    { label: 'T8', actual: 1_790_000_000, target: 1_700_000_000 },
    { label: 'T9', actual: 1_940_000_000, target: 1_850_000_000 },
    { label: 'T10', actual: 2_120_000_000, target: 2_000_000_000 },
    { label: 'T11', actual: 2_290_000_000, target: 2_200_000_000 },
    { label: 'T12', actual: 2_480_000_000, target: 2_350_000_000 },
  ],
  month: [
    { label: 'Tuần 1', actual: 540_000_000, target: 520_000_000 },
    { label: 'Tuần 2', actual: 610_000_000, target: 580_000_000 },
    { label: 'Tuần 3', actual: 645_000_000, target: 630_000_000 },
    { label: 'Tuần 4', actual: 685_000_000, target: 650_000_000 },
  ],
};

const SHOWCASE_DEMO_SEGMENTS: CustomerSegmentItem[] = [
  { id: 'seg-ent', label: 'Doanh nghiệp B2B', count: 7820, color: '#4F46E5', trendText: '+16%' },
  { id: 'seg-pro', label: 'Đội ngũ SaaS Pro', count: 5940, color: '#06B6D4', trendText: '+11%' },
  { id: 'seg-ind', label: 'Chuyên gia Độc lập', count: 3410, color: '#10B981' },
  { id: 'seg-edu', label: 'Tổ chức Đào tạo', count: 1480, color: '#8B5CF6' },
];

const SHOWCASE_DEMO_ORDERS: RecentOrderRecord[] = [
  {
    id: 'o1',
    orderCode: '#ORD-9041',
    customerName: 'Công ty Công nghệ Sao Khuê',
    customerEmail: 'billing@saokhue.vn',
    timestamp: '08/12/2026 · 14:05',
    totalAmount: 48_500_000,
    status: 'paid',
  },
  {
    id: 'o2',
    orderCode: '#ORD-9040',
    customerName: 'Nguyễn Minh Anh',
    customerEmail: 'minhanh@designlab.vn',
    timestamp: '08/12/2026 · 13:42',
    totalAmount: 12_900_000,
    status: 'shipping',
  },
  {
    id: 'o3',
    orderCode: '#ORD-9039',
    customerName: 'Tập đoàn VietCloud',
    customerEmail: 'ops@vietcloud.io',
    timestamp: '08/12/2026 · 11:18',
    totalAmount: 96_000_000,
    status: 'pending',
  },
  {
    id: 'o4',
    orderCode: '#ORD-9038',
    customerName: 'Phạm Bảo Quốc',
    customerEmail: 'quoc.pham@studio.vn',
    timestamp: '07/12/2026 · 17:50',
    totalAmount: 6_490_000,
    status: 'paid',
  },
  {
    id: 'o5',
    orderCode: '#ORD-9037',
    customerName: 'Lê Thu Hà',
    customerEmail: 'thuha@research.vn',
    timestamp: '07/12/2026 · 15:10',
    totalAmount: 4_200_000,
    status: 'cancelled',
  },
];

const SHOWCASE_DEMO_PRODUCTS: TopProductItem[] = [
  { id: 'tp1', name: 'Prism Enterprise Design Cloud', category: 'Bản quyền Tổ chức', unitsSold: 420, revenue: 835_000_000, inStock: true },
  { id: 'tp2', name: 'Prism Studio ANC Gen 3', category: 'Phần cứng Âm thanh', unitsSold: 615, revenue: 590_000_000, inStock: true },
  { id: 'tp3', name: 'Bàn phím Cơ CNC 75% Wireless', category: 'Thiết bị Làm việc', unitsSold: 540, revenue: 412_000_000, inStock: false },
  { id: 'tp4', name: 'Gói Bảo mật SSO & Audit Pro', category: 'Add-on Doanh nghiệp', unitsSold: 310, revenue: 298_000_000, inStock: true },
];

const SHOWCASE_DEMO_EVENTS: CalendarScheduleEvent[] = [
  {
    id: 'ev1',
    date: '2026-12-08',
    timeRange: '14:30 – 15:30',
    title: 'Nghiệm thu Thư viện 81 UI Components',
    tag: 'Quan trọng',
    tagIntent: 'brand',
    attendees: [
      { id: 'a1', name: 'Hoàng Nam' },
      { id: 'a2', name: 'Minh Anh' },
      { id: 'a3', name: 'Bảo Quốc' },
      { id: 'a4', name: 'Thu Hà' },
    ],
  },
  {
    id: 'ev2',
    date: '2026-12-08',
    timeRange: '16:15 – 17:00',
    title: 'Đánh giá Hiệu năng Responsive Mobile',
    tag: 'QA Review',
    tagIntent: 'success',
  },
  {
    id: 'ev3',
    date: '2026-12-10',
    timeRange: '09:30 – 10:30',
    title: 'Họp Kế hoạch Tích hợp API Q1/2027',
    tag: 'Kiến trúc',
    tagIntent: 'info',
  },
];

type WidgetDataSimState = 'ready' | 'loading' | 'empty' | 'error';

export function DashboardShowcase() {
  const toast = useToast();
  const [simState, setSimState] = useState<WidgetDataSimState>('ready');
  const [revPeriod, setRevPeriod] = useState<string>('quarter');
  const [filters, setFilters] = useState<DashboardFilterValues>({
    search: '',
    status: 'all',
    dateRange: { start: '', end: '' },
  });

  const filteredOrders = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    return SHOWCASE_DEMO_ORDERS.filter((ord) => {
      if (filters.status !== 'all' && ord.status !== filters.status) return false;
      if (!q) return true;
      return (
        ord.orderCode.toLowerCase().includes(q) ||
        ord.customerName.toLowerCase().includes(q)
      );
    });
  }, [filters]);

  const isLoading = simState === 'loading';
  const isEmpty = simState === 'empty';
  const errorMsg =
    simState === 'error'
      ? 'Không thể truy xuất dịch vụ phân tích (Mã mô phỏng: ERR_ANALYTICS_503).'
      : null;

  return (
    <div className="space-y-6">
      {/* Showcase Data Disclosure & State Simulator */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Alert intent="info" variant="subtle" className="flex-1 py-2.5">
          <strong>Dữ liệu mẫu Showcase (SHOWCASE_DEMO_*):</strong> Dự án hiện chưa kết nối API Backend; toàn bộ số liệu chỉ phục vụ minh họa UI trên RAM, không sửa Database và không giả lập giao dịch thật.
        </Alert>

        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-fg-tertiary shrink-0">Trạng thái Widget:</span>
          <ToggleButtonGroup
            size="sm"
            ariaLabel="Giả lập trạng thái dữ liệu Dashboard"
            value={simState}
            onChange={(val) => setSimState(val as WidgetDataSimState)}
            options={[
              { value: 'ready', label: 'Có dữ liệu' },
              { value: 'loading', label: 'Loading' },
              { value: 'empty', label: 'Empty' },
              { value: 'error', label: 'Error' },
            ]}
          />
        </div>
      </div>

      {/* 10. FILTER PANEL */}
      <FilterPanel
        values={filters}
        statusOptions={[
          { value: 'all', label: 'Tất cả trạng thái' },
          { value: 'paid', label: 'Đã thanh toán' },
          { value: 'shipping', label: 'Đang giao' },
          { value: 'pending', label: 'Chờ xử lý' },
          { value: 'cancelled', label: 'Đã hủy' },
        ]}
        onApply={(next) => {
          setFilters(next);
          toast.info('Đã áp dụng bộ lọc Dashboard');
        }}
        onReset={() => {
          setFilters({ search: '', status: 'all', dateRange: { start: '', end: '' } });
          toast.info('Đã đặt lại toàn bộ bộ lọc');
        }}
      />

      {/* 9. KPI CARDS (4 Core Executive Metrics) */}
      <KpiCards
        items={isEmpty ? [] : SHOWCASE_DEMO_KPIS}
        isLoading={isLoading}
        errorMessage={errorMsg}
        onRetry={() => setSimState('ready')}
      />

      {/* BENTO ROW 1: 1. REVENUE OVERVIEW (8 cols) + 8. QUICK ACTIONS & 3. CUSTOMER ANALYTICS */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <RevenueOverview
            totalRevenueLabel="12.24 tỷ ₫"
            growthBadge="+18.6% YoY"
            activePeriod={revPeriod}
            onPeriodChange={setRevPeriod}
            periods={[
              { value: 'month', label: '4 Tuần' },
              { value: 'quarter', label: '6 Tháng' },
            ]}
            data={isEmpty ? [] : (SHOWCASE_DEMO_REVENUE_BY_PERIOD[revPeriod] ?? [])}
            subMetrics={[
              { label: 'Doanh thu định kỳ (ARR)', value: '9.42 tỷ ₫' },
              { label: 'Giá trị đơn trung bình', value: '18.450.000 ₫' },
              { label: 'Tỷ lệ hoàn tiền', value: '0.42%' },
            ]}
            isLoading={isLoading}
            errorMessage={errorMsg}
            onRetry={() => setSimState('ready')}
          />
        </div>

        <div className="xl:col-span-5">
          <SalesChart
            labels={isEmpty ? [] : ['T7', 'T8', 'T9', 'T10', 'T11', 'T12']}
            series={
              isEmpty
                ? []
                : [
                    {
                      id: 'direct',
                      name: 'Trực tiếp B2B',
                      color: '#4F46E5',
                      values: [320, 360, 410, 445, 490, 540],
                    },
                    {
                      id: 'selfserve',
                      name: 'Tự đăng ký Web',
                      color: '#06B6D4',
                      values: [210, 240, 265, 295, 330, 380],
                    },
                  ]
            }
            isLoading={isLoading}
            errorMessage={errorMsg}
            onRetry={() => setSimState('ready')}
          />
        </div>
      </div>

      {/* BENTO ROW 2: 3. CUSTOMER ANALYTICS (6 cols) + 6. ACTIVITY OVERVIEW (6 cols) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <CustomerAnalytics
            retentionRate="94.2%"
            segments={isEmpty ? [] : SHOWCASE_DEMO_SEGMENTS}
            isLoading={isLoading}
            errorMessage={errorMsg}
            onRetry={() => setSimState('ready')}
          />
        </div>

        <div className="lg:col-span-6">
          <ActivityOverview
            liveSessions={284}
            hourlyBuckets={
              isEmpty
                ? []
                : [
                    { slotLabel: '06h', count: 42 },
                    { slotLabel: '08h', count: 128 },
                    { slotLabel: '10h', count: 246 },
                    { slotLabel: '12h', count: 164 },
                    { slotLabel: '14h', count: 284 },
                    { slotLabel: '16h', count: 258 },
                    { slotLabel: '18h', count: 145 },
                    { slotLabel: '20h', count: 96 },
                  ]
            }
            recentEvents={[
              {
                id: 'op1',
                title: 'Đồng bộ báo cáo doanh thu khu vực VN-SGN',
                time: '3 phút trước',
                statusText: 'Success',
                statusIntent: 'success',
              },
              {
                id: 'op2',
                title: 'Tự động mở rộng bộ nhớ đệm Redis Cluster',
                time: '19 phút trước',
                statusText: 'Active',
                statusIntent: 'active',
              },
            ]}
            isLoading={isLoading}
            errorMessage={errorMsg}
            onRetry={() => setSimState('ready')}
          />
        </div>
      </div>

      {/* BENTO ROW 3: 4. RECENT ORDERS (7 cols) + 5. TOP PRODUCTS (5 cols) */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <RecentOrders
            orders={isEmpty ? [] : filteredOrders}
            onSelectOrder={(ord) =>
              toast.info(`Xem chi tiết đơn mẫu ${ord.orderCode}`, ord.customerName)
            }
            isLoading={isLoading}
            errorMessage={errorMsg}
            onRetry={() => setSimState('ready')}
          />
        </div>

        <div className="xl:col-span-5">
          <TopProducts
            products={isEmpty ? [] : SHOWCASE_DEMO_PRODUCTS}
            isLoading={isLoading}
            errorMessage={errorMsg}
            onRetry={() => setSimState('ready')}
          />
        </div>
      </div>

      {/* BENTO ROW 4: 7. CALENDAR WIDGET (5 cols) + 8. QUICK ACTIONS (7 cols) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <CalendarWidget
            initialSelectedDate="2026-12-08"
            events={SHOWCASE_DEMO_EVENTS}
            onAddEvent={(iso) =>
              toast.info('Mở khung tạo lịch hẹn minh họa', `Ngày đã chọn: ${iso}`)
            }
          />
        </div>

        <div className="lg:col-span-7">
          <QuickActions
            columns={2}
            actions={[
              {
                id: 'qa-report',
                label: 'Tạo Báo cáo Tổng hợp',
                description: 'Kết xuất tóm tắt KPI & biểu đồ theo chu kỳ đang chọn',
                shortcut: '⌘R',
                tone: 'brand',
                icon: <FilePlus2 className="h-4.5 w-4.5" />,
                onClick: () => toast.info('Đã mở trình tạo báo cáo minh họa'),
              },
              {
                id: 'qa-export',
                label: 'Xuất Dữ liệu CSV / PDF',
                description: 'Tải bảng đơn hàng theo bộ lọc hiện tại',
                shortcut: '⌘E',
                tone: 'info',
                icon: <Download className="h-4.5 w-4.5" />,
                onClick: () => toast.success('Đã chuẩn bị tệp xuất minh họa'),
              },
              {
                id: 'qa-invite',
                label: 'Mời Thành viên Phân tích',
                description: 'Cấp quyền xem Dashboard theo phòng ban',
                shortcut: '⌘I',
                tone: 'success',
                icon: <UserPlus className="h-4.5 w-4.5" />,
                onClick: () => toast.info('Đã mở biểu mẫu mời thành viên'),
              },
              {
                id: 'qa-sync',
                label: 'Làm mới Kho Chỉ mục',
                description: 'Kiểm tra đồng bộ trạng thái dữ liệu mới nhất',
                shortcut: '⌘U',
                tone: 'warning',
                icon: <FolderSync className="h-4.5 w-4.5" />,
                onClick: () => toast.success('Đã làm mới dữ liệu xem trước'),
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
