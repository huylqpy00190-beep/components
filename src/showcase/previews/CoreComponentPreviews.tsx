import { useState } from 'react';
import {
  Bell,
  Bookmark,
  CreditCard,
  DollarSign,
  Download,
  FilePlus2,
  FolderKanban,
  Home,
  LayoutDashboard,
  LayoutGrid,
  List,
  LogOut,
  Plus,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  User,
  UserPlus,
  Users,
} from 'lucide-react';
import {
  AnimatedButton,
  BottomNavigation,
  Breadcrumb,
  CardAvatar,
  Checkbox,
  CollapsibleSidebar,
  DashboardCard,
  DatePicker,
  DropdownNavigation,
  FeatureCard,
  FileUpload,
  FloatingActionButton,
  FloatingNavigation,
  FormValidation,
  GhostButton,
  GlassmorphismCard,
  GradientButton,
  IconButton,
  ImageOverlayCard,
  InputField,
  InteractiveHoverCard,
  LoadingButton,
  MagneticButton,
  MegaMenu,
  NotificationCard,
  OtpInput,
  OutlineButton,
  PasswordInput,
  PricingCard,
  PrimaryButton,
  ProductCard,
  ProfileCard,
  RadioGroup,
  ResponsiveNavbar,
  SearchBar,
  SecondaryButton,
  SelectField,
  Sidebar,
  StatisticsCard,
  Tabs,
  ToggleButton,
  ToggleButtonGroup,
  ToggleSwitch,
  useFormValidation,
  useToast,
  type ButtonSize,
  type DateRangeValue,
} from '@/components';

const PRODUCT_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EEF2FF"/>
      <stop offset="55%" stop-color="#E0E7FF"/>
      <stop offset="100%" stop-color="#ECFEFF"/>
    </linearGradient>
    <linearGradient id="hp" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#312E81"/>
      <stop offset="55%" stop-color="#4F46E5"/>
      <stop offset="100%" stop-color="#06B6D4"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#bg)"/>
  <circle cx="470" cy="95" r="120" fill="#A5B4FC" opacity="0.38"/>
  <circle cx="130" cy="360" r="110" fill="#67E8F9" opacity="0.35"/>
  <ellipse cx="300" cy="366" rx="135" ry="18" fill="#6366F1" opacity="0.16"/>
  <path d="M188 252 C188 152, 412 152, 412 252" fill="none" stroke="url(#hp)" stroke-width="26" stroke-linecap="round"/>
  <rect x="158" y="226" width="58" height="110" rx="28" fill="url(#hp)"/>
  <rect x="384" y="226" width="58" height="110" rx="28" fill="url(#hp)"/>
  <rect x="174" y="244" width="28" height="74" rx="14" fill="#E0E7FF" opacity="0.55"/>
  <rect x="398" y="244" width="28" height="74" rx="14" fill="#CFFAFE" opacity="0.55"/>
</svg>`)}`;

const KEYBOARD_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450">
  <defs>
    <linearGradient id="kbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0F172A"/>
      <stop offset="60%" stop-color="#1E1B4B"/>
      <stop offset="100%" stop-color="#0F766E"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#kbg)"/>
  <circle cx="480" cy="100" r="130" fill="#6366F1" opacity="0.24"/>
  <rect x="95" y="145" width="410" height="165" rx="24" fill="#1E293B" stroke="#6366F1" stroke-opacity="0.5" stroke-width="3"/>
  <g fill="#0F172A">
    <rect x="120" y="170" width="42" height="34" rx="8"/><rect x="172" y="170" width="42" height="34" rx="8"/>
    <rect x="224" y="170" width="42" height="34" rx="8"/><rect x="276" y="170" width="42" height="34" rx="8"/>
    <rect x="328" y="170" width="42" height="34" rx="8"/><rect x="380" y="170" width="42" height="34" rx="8"/>
    <rect x="120" y="214" width="62" height="34" rx="8"/><rect x="192" y="214" width="42" height="34" rx="8"/>
    <rect x="244" y="214" width="42" height="34" rx="8"/><rect x="296" y="214" width="42" height="34" rx="8"/>
    <rect x="195" y="258" width="210" height="32" rx="9"/>
  </g>
  <rect x="432" y="170" width="48" height="34" rx="8" fill="#8B5CF6"/>
  <rect x="120" y="258" width="65" height="32" rx="9" fill="#06B6D4"/>
</svg>`)}`;

const COVER_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1E1B4B"/>
      <stop offset="50%" stop-color="#4338CA"/>
      <stop offset="100%" stop-color="#EC4899"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" fill="url(#g)"/>
  <circle cx="600" cy="145" r="95" fill="#FDBA74" opacity="0.82"/>
  <path d="M0 335 Q240 230 480 325 T800 275 L800 500 L0 500 Z" fill="#1E1B4B" opacity="0.72"/>
  <path d="M0 395 Q300 325 560 390 T800 365 L800 500 L0 500 Z" fill="#090D16" opacity="0.92"/>
</svg>`)}`;

const DEMO_SIDEBAR_SECTIONS = [
  {
    id: 'main',
    title: 'Không gian chính',
    items: [
      { key: 'overview', label: 'Tổng quan', icon: <LayoutDashboard className="h-4 w-4" /> },
      {
        key: 'projects',
        label: 'Dự án',
        icon: <FolderKanban className="h-4 w-4" />,
        children: [
          { key: 'active', label: 'Đang triển khai', badge: 4 },
          { key: 'archived', label: 'Lưu trữ' },
        ],
      },
      { key: 'members', label: 'Thành viên', badge: 12, icon: <Users className="h-4 w-4" /> },
      { key: 'settings', label: 'Cài đặt', icon: <Settings className="h-4 w-4" /> },
    ],
  },
];

function FormValidationDemo() {
  const toast = useToast();
  const form = useFormValidation({
    initialValues: { fullName: '', email: '' },
    schema: {
      fullName: {
        required: 'Vui lòng nhập họ và tên.',
        minLength: { value: 2, message: 'Họ tên cần ít nhất 2 ký tự.' },
      },
      email: {
        required: 'Vui lòng nhập địa chỉ email.',
        email: 'Định dạng email chưa đúng (ví dụ: ten@congty.vn).',
      },
    },
  });

  return (
    <div className="w-full max-w-md rounded-xl border border-edge-subtle bg-surface-1 p-6 shadow-tactile">
      <FormValidation
        errors={form.errors}
        onSubmit={(el, e) =>
          form.handleSubmit((vals) => {
            toast.success('Biểu mẫu hợp lệ', `Đã ghi nhận ${vals.fullName} (${vals.email})`);
          }, el)(e)
        }
      >
        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-semibold text-fg-primary">Đăng ký dùng thử</h4>
            <p className="text-xs text-fg-secondary">
              Thử bấm "Gửi đăng ký" ngay khi để trống để kiểm tra báo lỗi tự động.
            </p>
          </div>
          <InputField
            required
            label="Họ và tên"
            placeholder="Nguyễn Minh Anh"
            value={form.values.fullName}
            errorMessage={form.errors.fullName}
            onChange={(e) => form.setFieldValue('fullName', e.target.value)}
            onBlur={() => form.handleFieldBlur('fullName')}
          />
          <InputField
            required
            label="Email công việc"
            placeholder="ten@congty.vn"
            value={form.values.email}
            errorMessage={form.errors.email}
            onChange={(e) => form.setFieldValue('email', e.target.value)}
            onBlur={() => form.handleFieldBlur('email')}
          />
          <PrimaryButton type="submit" fullWidth>
            Gửi đăng ký
          </PrimaryButton>
        </div>
      </FormValidation>
    </div>
  );
}

export function CoreComponentPreviews({ id }: { id: string }) {
  const toast = useToast();

  // Trạng thái tương tác cục bộ gọn nhẹ
  const [btnSize, setBtnSize] = useState<ButtonSize>('md');
  const [btnDisabled, setBtnDisabled] = useState(false);
  const [saved, setSaved] = useState(false);
  const [wishlisted, setWishlisted] = useState<Record<string, boolean>>({ p1: true });
  const [yearlyBilling, setYearlyBilling] = useState(true);
  const [tabVariant, setTabVariant] = useState<'underline' | 'pills' | 'lifted'>('pills');
  const [viewMode, setViewMode] = useState('list');
  const [following, setFollowing] = useState(false);
  const [cardState, setCardState] = useState<'ready' | 'loading' | 'empty'>('ready');
  const [unread, setUnread] = useState(true);
  const [activeNav, setActiveNav] = useState('active');
  const [collapsed, setCollapsed] = useState(false);
  const [inputVal, setInputVal] = useState('minh.anh@congty.vn');
  const [searchVal, setSearchVal] = useState('');
  const [pwd, setPwd] = useState('Prism@2026');
  const [dept, setDept] = useState<string>('product');
  const [multiSkills, setMultiSkills] = useState<string[]>(['react', 'ts']);
  const [checked, setChecked] = useState(true);
  const [plan, setPlan] = useState('pro');
  const [switchOn, setSwitchOn] = useState(true);
  const [singleDate, setSingleDate] = useState('2026-12-08');
  const [rangeDate, setRangeDate] = useState<DateRangeValue>({
    start: '2026-12-01',
    end: '2026-12-08',
  });
  const [otp, setOtp] = useState('');

  switch (id) {
    // === NHÓM A: BUTTONS ===
    case 'A1':
      return (
        <div className="flex w-full flex-col items-center gap-6">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
            <ToggleButtonGroup
              size="sm"
              value={btnSize}
              onChange={(v) => setBtnSize(v as ButtonSize)}
              options={[
                { value: 'sm', label: 'Nhỏ (sm)' },
                { value: 'md', label: 'Vừa (md)' },
                { value: 'lg', label: 'Lớn (lg)' },
              ]}
            />
            <ToggleButton
              size="sm"
              pressed={btnDisabled}
              onPressedChange={setBtnDisabled}
            >
              Khóa nút (Disabled)
            </ToggleButton>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <PrimaryButton
              size={btnSize}
              disabled={btnDisabled}
              shortcut="⌘S"
              onClick={() => toast.success('Đã lưu thay đổi thành công!')}
            >
              Lưu thay đổi
            </PrimaryButton>
            <SecondaryButton
              size={btnSize}
              disabled={btnDisabled}
              onClick={() => toast.info('Đã mở tùy chọn phụ')}
            >
              Tùy chọn phụ
            </SecondaryButton>
            <OutlineButton
              size={btnSize}
              disabled={btnDisabled}
              leftIcon={<Download className="h-4 w-4" />}
              onClick={() => toast.info('Đang chuẩn bị xuất tệp')}
            >
              Xuất PDF
            </OutlineButton>
            <GhostButton size={btnSize} disabled={btnDisabled}>
              Hủy bỏ
            </GhostButton>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 border-t border-edge-subtle/70 pt-4">
            <PrimaryButton size="sm" intent="success" disabled={btnDisabled}>
              Phê duyệt ngay
            </PrimaryButton>
            <PrimaryButton size="sm" intent="danger" disabled={btnDisabled}>
              Thu hồi quyền
            </PrimaryButton>
            <PrimaryButton size="sm" intent="neutral" disabled={btnDisabled}>
              Lưu bản nháp
            </PrimaryButton>
          </div>
        </div>
      );

    case 'A2':
      return (
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <GradientButton preset="brand" onClick={() => toast.info('Preset: Brand')}>
             Bắt đầu miễn phí
          </GradientButton>
          <GradientButton preset="ocean" shape="pill" leftIcon={<Sparkles className="h-4 w-4" />}>
            Khởi tạo nhanh
          </GradientButton>
          <GradientButton preset="sunset">Nâng cấp gói Pro</GradientButton>
        </div>
      );

    case 'A3':
      return (
        <div className="flex flex-wrap items-center justify-center gap-4">
          <IconButton
            aria-label="Thông báo"
            tooltipLabel="3 thông báo mới"
            badgeCount={3}
            shape="circle"
            icon={<Bell className="h-4 w-4" />}
          />
          <IconButton
            aria-label="Cài đặt"
            tooltipLabel="Cài đặt hệ thống"
            variant="surface"
            icon={<Settings className="h-4 w-4" />}
          />
          <IconButton
            aria-label="Thêm mới"
            variant="solid"
            intent="brand"
            icon={<Plus className="h-4 w-4" />}
          />
          <IconButton
            aria-label="Xóa"
            variant="outline"
            intent="danger"
            icon={<Trash2 className="h-4 w-4" />}
          />
        </div>
      );

    case 'A4':
      return (
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <AnimatedButton animation="expand-capsule">Tiếp tục bước sau</AnimatedButton>
          <AnimatedButton
            animation="slide-reveal"
            hoverLabel="Gửi ngay bây giờ"
            icon={<Send className="h-4 w-4" />}
          >
            Liên hệ tư vấn
          </AnimatedButton>
          <AnimatedButton animation="click-ripple">Hiệu ứng gợn sóng</AnimatedButton>
        </div>
      );

    case 'A5':
      return (
        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <LoadingButton
              loadingText="Đang lưu..."
              successText="Đã lưu!"
              onAsyncClick={() => new Promise((res) => window.setTimeout(res, 1100))}
            >
              Bấm để thử lưu API
            </LoadingButton>
            <LoadingButton
              loadingMode="progress-bar"
              loadingText="Đang tải tệp..."
              successText="Hoàn tất!"
              onAsyncClick={() => new Promise((res) => window.setTimeout(res, 1400))}
            >
              Tải lên có thanh tiến độ
            </LoadingButton>
          </div>
          <p className="text-xs text-fg-tertiary">
            Bấm vào nút để xem quá trình khóa bấm đúp và tự chuyển sang trạng thái hoàn tất.
          </p>
        </div>
      );

    case 'A6':
      return (
        <div className="relative flex h-56 w-full max-w-md items-center justify-center rounded-xl border border-dashed border-edge-default bg-surface-1 p-6">
          <p className="text-xs text-fg-tertiary">
            Bấm nút tròn ở góc dưới bên phải khung để mở menu tạo nhanh
          </p>
          <FloatingActionButton
            aria-label="Tạo nhanh"
            positioning="absolute"
            placement="bottom-right"
            actions={[
              {
                id: 'doc',
                label: 'Tài liệu mới',
                icon: <FilePlus2 className="h-4 w-4" />,
                onClick: () => toast.info('Tạo tài liệu mới'),
              },
              {
                id: 'invite',
                label: 'Mời thành viên',
                icon: <UserPlus className="h-4 w-4" />,
                onClick: () => toast.info('Mở khung mời thành viên'),
              },
            ]}
          />
        </div>
      );

    case 'A7':
      return (
        <div className="flex flex-wrap items-center justify-center gap-4">
          <MagneticButton variant="obsidian">Di chuột quanh nút này</MagneticButton>
          <MagneticButton variant="glass">Bề mặt sáng nhẹ</MagneticButton>
        </div>
      );

    case 'A8':
      return (
        <div className="flex flex-wrap items-center justify-center gap-4">
          <ToggleButton
            pressed={saved}
            onPressedChange={setSaved}
            icon={<Bookmark className="h-4 w-4" />}
            activeLabel="Đã lưu"
            count={saved ? 19 : 18}
          >
            Lưu bài viết
          </ToggleButton>

          <ToggleButtonGroup
            value={viewMode}
            onChange={(v) => setViewMode(String(v))}
            options={[
              { value: 'list', label: 'Danh sách', icon: <List className="h-3.5 w-3.5" /> },
              { value: 'grid', label: 'Lưới thẻ', icon: <LayoutGrid className="h-3.5 w-3.5" /> },
            ]}
          />
        </div>
      );

    // === NHÓM B: CARDS ===
    case 'B1':
      return (
        <div className="grid w-full max-w-2xl grid-cols-1 gap-5 sm:grid-cols-2">
          <ProductCard
            title="Tai nghe Chống ồn Chủ động Prism Studio ANC Gen 3"
            category="Âm thanh Hi-Res"
            imageUrl={PRODUCT_SVG}
            price={6490000}
            salePrice={4990000}
            statusBadge="Bán chạy"
            statusTone="brand"
            rating={4.9}
            reviewCount={318}
            isWishlisted={Boolean(wishlisted.p1)}
            onToggleWishlist={() =>
              setWishlisted((prev) => ({ ...prev, p1: !prev.p1 }))
            }
            swatches={[
              { id: 'indigo', name: 'Indigo Vũ trụ', colorHex: '#4F46E5' },
              { id: 'cyan', name: 'Xanh Ngọc', colorHex: '#06B6D4' },
              { id: 'obsidian', name: 'Đen Obsidian', colorHex: '#0F172A' },
            ]}
            onAction={() => toast.success('Đã thêm Prism Studio ANC vào giỏ hàng')}
          />

          <ProductCard
            title="Bàn phím Cơ Không dây Khung Nhôm CNC 75% RGB"
            category="Góc làm việc"
            imageUrl={KEYBOARD_SVG}
            price={3850000}
            statusBadge="Mới ra mắt"
            statusTone="success"
            rating={4.8}
            reviewCount={94}
            isWishlisted={Boolean(wishlisted.p2)}
            onToggleWishlist={() =>
              setWishlisted((prev) => ({ ...prev, p2: !prev.p2 }))
            }
            swatches={[
              { id: 'slate', name: 'Xám Titan', colorHex: '#334155' },
              { id: 'violet', name: 'Tím Neon', colorHex: '#8B5CF6' },
            ]}
            onAction={() => toast.success('Đã thêm Bàn phím CNC 75% vào giỏ hàng')}
          />
        </div>
      );

    case 'B2':
      return (
        <div className="w-full max-w-sm">
          <ProfileCard
            name="Nguyễn Minh Anh"
            role="Lead Product Designer"
            handle="@minhanh.design"
            location="TP. Hồ Chí Minh"
            status="online"
            verified
            skills={['Design Systems', 'React 19', 'Motion UI']}
            bio="Kiến tạo giao diện giàu chiều sâu xúc giác, chuyển động mượt và trực quan cho mọi người dùng."
            stats={[
              { label: 'Dự án', value: '32' },
              { label: 'Người theo dõi', value: following ? '2,841' : '2,840' },
              { label: 'Đánh giá', value: '4.9★' },
            ]}
            isFollowing={following}
            onFollowChange={setFollowing}
            onMessage={() => toast.info('Đã mở cửa sổ nhắn tin với Minh Anh')}
          />
        </div>
      );

    case 'B3':
      return (
        <div className="w-full max-w-xs">
          <StatisticsCard
            title="Doanh thu tháng này"
            value="1.482.900.000 ₫"
            changePercent={18.4}
            trend="up"
            comparisonLabel="so với tháng trước"
            icon={<DollarSign className="h-4 w-4" />}
            sparklineData={[42, 46, 45, 54, 61, 68, 79]}
          />
        </div>
      );

    case 'B4':
      return (
        <div className="w-full max-w-md space-y-3">
          <div className="flex justify-end">
            <ToggleButtonGroup
              size="sm"
              value={cardState}
              onChange={(v) => setCardState(v as 'ready' | 'loading' | 'empty')}
              options={[
                { value: 'ready', label: 'Có dữ liệu' },
                { value: 'loading', label: 'Đang tải' },
                { value: 'empty', label: 'Trống' },
              ]}
            />
          </div>
          <DashboardCard
            title="Cụm máy chủ khu vực"
            subtitle="Cập nhật tức thì"
            isLoading={cardState === 'loading'}
            isEmpty={cardState === 'empty'}
            onRefresh={() => toast.info('Đã làm mới dữ liệu')}
          >
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-1">
                <span className="text-fg-secondary">TP. Hồ Chí Minh (VN-SGN)</span>
                <span className="font-mono font-medium text-success-fg">99.99%</span>
              </div>
              <div className="flex justify-between border-t border-edge-subtle pt-2">
                <span className="text-fg-secondary">Singapore (SG-SIN)</span>
                <span className="font-mono font-medium text-success-fg">99.95%</span>
              </div>
            </div>
          </DashboardCard>
        </div>
      );

    case 'B5':
      return (
        <div className="flex w-full max-w-2xl flex-col items-center gap-5">
          <ToggleButtonGroup
            size="sm"
            value={yearlyBilling ? 'year' : 'month'}
            onChange={(v) => setYearlyBilling(v === 'year')}
            options={[
              { value: 'month', label: 'Thanh toán Tháng' },
              { value: 'year', label: 'Thanh toán Năm (-20%)' },
            ]}
          />

          <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2">
            <PricingCard
              planName="Khởi đầu (Starter)"
              description="Trọn bộ công cụ cốt lõi cho cá nhân và dự án nhỏ."
              price="Miễn phí"
              billingPeriod="trọn đời"
              tierVariant="standard"
              features={[
                { label: 'Tối đa 3 dự án hoạt động', included: true },
                { label: 'Thư viện 81 UI Components', included: true },
                { label: 'Xuất báo cáo tự động hàng tuần', included: false },
              ]}
              onSelectPlan={() => toast.info('Đã chọn gói Starter')}
            />

            <PricingCard
              planName="Chuyên nghiệp (Pro)"
              description="Đầy đủ tính năng cộng tác và phân tích chuyên sâu."
              price={yearlyBilling ? '390.000 ₫' : '490.000 ₫'}
              originalPrice={yearlyBilling ? '490.000 ₫' : undefined}
              billingPeriod="/ tháng"
              badgeText="Phổ biến nhất"
              tierVariant="popular"
              features={[
                { label: 'Không giới hạn thành viên & dự án', included: true, highlight: true },
                { label: 'Xuất báo cáo tự động hàng tuần', included: true },
                { label: 'Hỗ trợ kỹ thuật ưu tiên 24/7', included: true },
              ]}
              onSelectPlan={() => toast.success('Đã chọn gói Chuyên nghiệp (Pro)')}
            />
          </div>
        </div>
      );

    case 'B6':
      return (
        <div className="w-full max-w-sm">
          <FeatureCard
            eyebrow="Bảo mật doanh nghiệp"
            title="Phân quyền chi tiết theo vai trò"
            description="Kiểm soát rõ ai được phép xem, chỉnh sửa hoặc phê duyệt dữ liệu nhạy cảm trong từng dự án."
            icon={<ShieldCheck className="h-5 w-5" />}
            actionLabel="Xem tài liệu phân quyền"
            onAction={() => toast.info('Mở tài liệu phân quyền')}
          />
        </div>
      );

    case 'B7':
      return (
        <div className="w-full max-w-md rounded-2xl bg-zinc-900 p-8">
          <GlassmorphismCard
            badge="Đồng bộ thời gian thực"
            title="Hạ tầng lưu trữ đa vùng"
            subtitle="Dữ liệu tự động sao lưu trên 3 cụm máy chủ độc lập."
            metricValue="99.98%"
            metricCaption="Độ sẵn sàng cam kết"
            tint="obsidian"
          />
        </div>
      );

    case 'B8':
      return (
        <div className="w-full max-w-sm">
          <ImageOverlayCard
            category="Thiết kế sản phẩm"
            title="Cách tối giản hóa bảng điều khiển phức tạp cho người mới"
            imageUrl={COVER_SVG}
            metaPrimary="Minh Anh"
            metaSecondary="5 phút đọc"
            onClick={() => toast.info('Mở bài viết chi tiết')}
          />
        </div>
      );

    case 'B9':
      return (
        <div className="w-full max-w-sm">
          <InteractiveHoverCard
            badgeText="Hiệu năng cao"
            title="Bộ máy tìm kiếm tức thì"
            description="Di chuột lên thẻ để cảm nhận hiệu ứng chiều sâu 3D nhẹ nhàng."
            mode="tilt-spotlight"
            specs={[
              { label: 'Thời gian phản hồi', value: '11 ms' },
              { label: 'Bản ghi hỗ trợ', value: '10M+' },
            ]}
          />
        </div>
      );

    case 'B10':
      return (
        <div className="w-full max-w-md">
          <NotificationCard
            unread={unread}
            category="mention"
            senderName="Hoàng Nam"
            title="Hoàng Nam đã mời bạn duyệt bản thiết kế mới"
            message="Giao diện trang thanh toán đã được tinh gọn còn 2 bước."
            timestamp="4 phút trước"
            onToggleRead={() => setUnread((u) => !u)}
            primaryActionLabel="Xem ngay"
            onPrimaryAction={() => {
              setUnread(false);
              toast.success('Đã mở bản thiết kế');
            }}
          />
        </div>
      );

    // === NHÓM C: NAVIGATION ===
    case 'C1':
      return (
        <div className="w-full">
          <ResponsiveNavbar
            brand={<span className="text-sm font-semibold text-fg-primary">Prism App</span>}
            activeKey={activeNav}
            onNavigate={(key) => setActiveNav(key)}
            items={[
              { key: 'active', label: 'Tổng quan' },
              { key: 'orders', label: 'Đơn hàng', badge: 3 },
              { key: 'customers', label: 'Khách hàng' },
            ]}
            actionsSlot={<PrimaryButton size="sm">Tạo mới</PrimaryButton>}
          />
        </div>
      );

    case 'C2':
      return (
        <div className="w-full max-w-xs overflow-hidden rounded-xl border border-edge-subtle bg-surface-1">
          <Sidebar
            className="w-full border-r-0"
            sections={DEMO_SIDEBAR_SECTIONS}
            activeKey={activeNav}
            onNavigate={(key) => setActiveNav(key)}
            headerSlot={<span className="px-2 text-xs font-semibold">Prism Workspace</span>}
          />
        </div>
      );

    case 'C3':
      return (
        <div className="flex w-full max-w-xl flex-col overflow-hidden rounded-xl border border-edge-subtle bg-surface-1 sm:flex-row">
          <CollapsibleSidebar
            collapsed={collapsed}
            onCollapsedChange={setCollapsed}
            sections={DEMO_SIDEBAR_SECTIONS}
            activeKey={activeNav}
            onNavigate={(key) => setActiveNav(key)}
            renderHeader={(isCol) => (
              <span className="text-xs font-semibold">{isCol ? 'PW' : 'Prism Workspace'}</span>
            )}
          />
          <div className="flex flex-1 flex-col justify-center gap-2 p-6 text-xs text-fg-secondary">
            <p className="font-medium text-fg-primary">
              Trạng thái: {collapsed ? 'Thu gọn (72px)' : 'Đầy đủ (256px)'}
            </p>
            <p>Bấm biểu tượng góc trên Sidebar để đóng/mở thanh điều hướng.</p>
          </div>
        </div>
      );

    case 'C4':
      return (
        <div className="w-full max-w-sm overflow-hidden rounded-2xl border border-edge-subtle bg-surface-1">
          <div className="p-6 text-center text-xs text-fg-secondary">
            Khung mô phỏng đáy màn hình điện thoại
          </div>
          <BottomNavigation
            positioning="relative"
            activeKey={activeNav}
            onNavigate={(key) => setActiveNav(key)}
            items={[
              { key: 'active', label: 'Trang chủ', icon: <Home className="h-4 w-4" /> },
              { key: 'new', label: 'Tạo mới', isPrimaryAction: true, icon: <Plus className="h-5 w-5" /> },
              { key: 'account', label: 'Cá nhân', icon: <User className="h-4 w-4" /> },
            ]}
          />
        </div>
      );

    case 'C5':
      return (
        <Breadcrumb
          activeKey="detail"
          maxItems={4}
          items={[
            { key: 'home', label: 'Trang chủ' },
            { key: 'sales', label: 'Kinh doanh' },
            { key: 'orders', label: 'Đơn hàng' },
            { key: 'detail', label: 'Chi tiết #ORD-9041' },
          ]}
          onNavigate={(key, item) => toast.info(`Chuyển tới: ${item.label} (${key})`)}
        />
      );

    case 'C6':
      return (
        <div className="w-full max-w-lg space-y-4">
          <div className="flex justify-end">
            <ToggleButtonGroup
              size="sm"
              value={tabVariant}
              onChange={(v) => setTabVariant(v as 'underline' | 'pills' | 'lifted')}
              options={[
                { value: 'pills', label: 'Viên thuốc (Pills)' },
                { value: 'underline', label: 'Gạch chân' },
                { value: 'lifted', label: 'Thẻ nổi' },
              ]}
            />
          </div>
          <Tabs
            variant={tabVariant}
            defaultValue="general"
            panelClassName="rounded-xl border border-edge-subtle bg-surface-1 p-4 text-sm text-fg-secondary shadow-tactile"
            items={[
              {
                key: 'general',
                label: 'Thông tin chung',
                content: 'Cấu hình tên dự án, múi giờ và ngôn ngữ hiển thị mặc định.',
              },
              {
                key: 'members',
                label: 'Thành viên',
                badge: 8,
                content: 'Quản lý danh sách 8 thành viên đang có quyền truy cập dự án.',
              },
              {
                key: 'billing',
                label: 'Thanh toán',
                content: 'Xem hóa đơn hàng tháng và phương thức thanh toán hiện tại.',
              },
            ]}
          />
        </div>
      );

    case 'C7':
      return (
        <div className="w-full">
          <MegaMenu
            activeKey={activeNav}
            onNavigate={(key) => setActiveNav(key)}
            sections={[
              {
                key: 'solutions',
                label: 'Giải pháp sản phẩm',
                columns: [
                  {
                    id: 'col-1',
                    heading: 'Quản trị',
                    items: [
                      { key: 'crm', label: 'Quản lý khách hàng' },
                      { key: 'analytics', label: 'Báo cáo doanh số' },
                    ],
                  },
                  {
                    id: 'col-2',
                    heading: 'Tích hợp',
                    items: [
                      { key: 'webhooks', label: 'Webhooks thời gian thực' },
                      { key: 'api', label: 'REST & GraphQL API' },
                    ],
                  },
                ],
                highlight: {
                  eyebrow: 'Mới ra mắt',
                  title: 'Tự động hóa báo cáo tuần',
                  description: 'Tiết kiệm 4 giờ tổng hợp số liệu mỗi thứ Hai.',
                  ctaLabel: 'Xem chi tiết',
                  targetKey: 'auto-report',
                },
              },
              { key: 'pricing', label: 'Bảng giá' },
            ]}
          />
        </div>
      );

    case 'C8':
      return (
        <DropdownNavigation
          align="start"
          onNavigate={(key, item) => toast.info(`Đã chọn: ${item.label} (${key})`)}
          trigger={
            <span className="inline-flex items-center gap-2 rounded-lg border border-edge-default bg-surface-1 px-3 py-1.5 text-xs font-medium text-fg-primary shadow-tactile">
              <CardAvatar name="Hoàng Nam" size="sm" status="online" />
              <span>Tài khoản Hoàng Nam ▾</span>
            </span>
          }
          groups={[
            {
              id: 'user',
              title: 'Tài khoản',
              items: [
                { key: 'profile', label: 'Hồ sơ cá nhân', shortcut: '⌘P', icon: <User className="h-4 w-4" /> },
                { key: 'billing', label: 'Gói dịch vụ', icon: <CreditCard className="h-4 w-4" /> },
              ],
            },
            {
              id: 'danger',
              items: [
                { key: 'logout', label: 'Đăng xuất', danger: true, icon: <LogOut className="h-4 w-4" /> },
              ],
            },
          ]}
        />
      );

    case 'C9':
      return (
        <div className="flex w-full items-center justify-center py-4">
          <FloatingNavigation
            positioning="inline"
            activeKey={activeNav}
            onNavigate={(key) => setActiveNav(key)}
            items={[
              { key: 'active', label: 'Tính năng' },
              { key: 'customers', label: 'Khách hàng' },
              { key: 'docs', label: 'Tài liệu' },
            ]}
            ctaSlot={<PrimaryButton size="sm">Dùng thử</PrimaryButton>}
          />
        </div>
      );

    // === NHÓM D: FORMS ===
    case 'D1':
      return (
        <div className="w-full max-w-sm space-y-4">
          <InputField
            required
            label="Email công việc"
            placeholder="ten@congty.vn"
            clearable
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onClear={() => setInputVal('')}
            helperText="Chúng tôi sẽ gửi đường dẫn xác nhận vào email này."
          />
        </div>
      );

    case 'D2':
      return (
        <div className="w-full max-w-md">
          <SearchBar
            label="Tìm kiếm nhanh"
            placeholder="Gõ thử: ORD hoặc Minh Anh..."
            shortcutHint="⌘K"
            enableGlobalShortcut={false}
            value={searchVal}
            onChange={setSearchVal}
            suggestions={[
              { id: '1', label: 'Đơn hàng #ORD-9041', category: 'Đơn hàng' },
              { id: '2', label: 'Nguyễn Minh Anh', category: 'Khách hàng' },
              { id: '3', label: 'Hướng dẫn phân quyền', category: 'Tài liệu' },
            ]}
          />
        </div>
      );

    case 'D3':
      return (
        <div className="w-full max-w-sm">
          <PasswordInput
            required
            showStrengthMeter
            label="Tạo mật khẩu mới"
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
          />
        </div>
      );

    case 'D4':
      return (
        <div className="w-full max-w-sm space-y-4">
          <SelectField
            label="Chọn 1 phòng ban"
            options={[
              { value: 'product', label: 'Quản lý sản phẩm' },
              { value: 'engineering', label: 'Kỹ thuật phần mềm' },
              { value: 'design', label: 'Thiết kế giao diện' },
            ]}
            value={dept}
            onChange={(v) => setDept(String(v))}
          />
          <SelectField
            multiple
            searchable
            label="Chọn nhiều kỹ năng (Multi Select)"
            options={[
              { value: 'react', label: 'React' },
              { value: 'ts', label: 'TypeScript' },
              { value: 'tailwind', label: 'Tailwind CSS' },
              { value: 'node', label: 'Node.js' },
            ]}
            value={multiSkills}
            onChange={(v) => setMultiSkills(v as string[])}
          />
        </div>
      );

    case 'D5':
      return (
        <div className="w-full max-w-sm space-y-3">
          <Checkbox
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            label="Đồng ý với chính sách bảo mật dữ liệu"
            description="Bạn có thể thay đổi tùy chọn này bất cứ lúc nào trong phần Cài đặt."
          />
        </div>
      );

    case 'D6':
      return (
        <div className="w-full max-w-md">
          <RadioGroup
            name="plan-demo"
            label="Chọn gói khởi tạo"
            variant="card"
            value={plan}
            onChange={setPlan}
            options={[
              { value: 'starter', label: 'Cá nhân', description: 'Miễn phí trọn đời cho 1 người dùng' },
              { value: 'pro', label: 'Đội nhóm Pro', description: '490.000 ₫ / tháng · Đầy đủ tính năng' },
            ]}
          />
        </div>
      );

    case 'D7':
      return (
        <div className="w-full max-w-sm">
          <ToggleSwitch
            checked={switchOn}
            onChange={setSwitchOn}
            label="Gửi báo cáo tổng kết mỗi sáng"
            description="Tự động gửi email tóm tắt doanh số lúc 08:00."
          />
        </div>
      );

    case 'D8':
      return (
        <div className="grid w-full max-w-lg grid-cols-1 gap-4 sm:grid-cols-2">
          <DatePicker
            mode="single"
            label="Chọn ngày đơn"
            value={singleDate}
            onChange={setSingleDate}
          />
          <DatePicker
            mode="range"
            label="Chọn khoảng ngày"
            rangeValue={rangeDate}
            onRangeChange={setRangeDate}
          />
        </div>
      );

    case 'D9':
      return (
        <div className="w-full max-w-md">
          <FileUpload
            label="Tải lên chứng từ hoặc hình ảnh"
            accept="image/png,image/jpeg,.pdf"
            multiple
            maxSizeMB={5}
            helperText="Hỗ trợ PNG, JPG, PDF tối đa 5MB mỗi tệp."
          />
        </div>
      );

    case 'D10':
      return (
        <div className="flex flex-col items-center gap-2">
          <OtpInput
            length={6}
            label="Nhập mã xác thực 6 chữ số"
            value={otp}
            onChange={setOtp}
            onComplete={(code) => toast.success('Đã nhập đủ mã OTP', `Mã: ${code}`)}
          />
        </div>
      );

    case 'D11':
      return <FormValidationDemo />;

    default:
      return null;
  }
}
