import { useState } from 'react';
import {
  BarChart3,
  Bell,
  BookOpen,
  Box,
  Compass,
  CreditCard,
  FileCode2,
  FolderKanban,
  Home,
  KeyRound,
  Layers,
  LayoutDashboard,
  LifeBuoy,
  LogOut,
  Plus,
  Rocket,
  Settings,
  Shield,
  Sparkles,
  User,
  Users,
  Workflow,
} from 'lucide-react';
import { GradientButton, PrimaryButton, SecondaryButton } from '@/components/buttons';
import { CardAvatar } from '@/components/cards';
import {
  BottomNavigation,
  Breadcrumb,
  CollapsibleSidebar,
  DropdownNavigation,
  FloatingNavigation,
  MegaMenu,
  ResponsiveNavbar,
  Sidebar,
  Tabs,
  type MegaMenuSection,
  type NavBaseItem,
  type NavbarItem,
  type SidebarSection,
  type TabsVariant,
} from '@/components/navigation';

const NAVBAR_ITEMS: NavbarItem[] = [
  { key: 'overview', label: 'Tổng quan', icon: <LayoutDashboard className="h-4 w-4" /> },
  {
    key: 'products',
    label: 'Sản phẩm',
    icon: <Box className="h-4 w-4" />,
    children: [
      {
        key: 'design-tokens',
        label: 'Prism Design Tokens',
        description: 'Đồng bộ màu sắc, chữ viết và độ nổi 2 chế độ',
        icon: <Layers className="h-4 w-4" />,
      },
      {
        key: 'analytics-engine',
        label: 'Analytics Engine',
        description: 'Phân tích hành vi và phễu chuyển đổi thời gian thực',
        icon: <BarChart3 className="h-4 w-4" />,
      },
      {
        key: 'workflow-studio',
        label: 'Workflow Studio',
        description: 'Tự động hóa quy trình đa bước kéo thả',
        icon: <Workflow className="h-4 w-4" />,
      },
    ],
  },
  { key: 'projects', label: 'Dự án', badge: 6, icon: <FolderKanban className="h-4 w-4" /> },
  { key: 'team', label: 'Đội ngũ', icon: <Users className="h-4 w-4" /> },
  { key: 'docs', label: 'Tài liệu', icon: <BookOpen className="h-4 w-4" /> },
];

const MEGA_MENU_SECTIONS: MegaMenuSection[] = [
  {
    key: 'platform',
    label: 'Nền tảng & Giải pháp',
    icon: <Layers className="h-4 w-4" />,
    columns: [
      {
        id: 'col-core',
        heading: 'Hạ tầng Giao diện',
        items: [
          {
            key: 'design-tokens',
            label: 'Design Tokens v2',
            badge: 'Mới',
            description: 'Hệ biến ngữ nghĩa chuẩn WCAG AA/AAA cho Light & Dark.',
            icon: <Sparkles className="h-4 w-4" />,
          },
          {
            key: 'ui-primitives',
            label: 'Core UI Primitives',
            description: 'Các thành phần nguyên tử tối ưu bàn phím và cảm ứng.',
            icon: <Box className="h-4 w-4" />,
          },
        ],
      },
      {
        id: 'col-enterprise',
        heading: 'Quản trị Doanh nghiệp',
        items: [
          {
            key: 'analytics-engine',
            label: 'Báo cáo Đa chiều',
            description: 'Trực quan hóa KPI và doanh số theo thời gian thực.',
            icon: <BarChart3 className="h-4 w-4" />,
          },
          {
            key: 'security-hub',
            label: 'Trung tâm Bảo mật',
            description: 'Phân quyền RBAC, nhật ký kiểm toán và SSO.',
            icon: <Shield className="h-4 w-4" />,
          },
        ],
      },
    ],
    highlight: {
      eyebrow: 'Bản phát hành Q4',
      title: 'Prism Craft Architecture Kit',
      description:
        'Khám phá cách tổ chức 81 UI Components không trùng lặp, giữ gói bundle gọn nhẹ và chuyển đổi 5 phong cách thị giác.',
      ctaLabel: 'Xem kiến trúc chi tiết',
      targetKey: 'architecture-guide',
    },
  },
  {
    key: 'developers',
    label: 'Dành cho Lập trình viên',
    icon: <FileCode2 className="h-4 w-4" />,
    columns: [
      {
        id: 'col-dev-1',
        heading: 'Tích hợp Nhanh',
        items: [
          {
            key: 'router-adapter',
            label: 'Router-Safe Adapter',
            description: 'Kết nối mượt với React Router, Next.js mà không đổi URL cứng.',
            icon: <Compass className="h-4 w-4" />,
          },
          {
            key: 'api-hooks',
            label: 'Accessibility Hooks',
            description: 'Tích hợp sẵn FocusTrap, EscapeKey và ReducedMotion.',
            icon: <KeyRound className="h-4 w-4" />,
          },
        ],
      },
      {
        id: 'col-dev-2',
        heading: 'Hỗ trợ & Cộng đồng',
        items: [
          {
            key: 'docs',
            label: 'Hướng dẫn Tích hợp',
            description: 'Ví dụ thực tế kèm đặc tả TypeScript Props đầy đủ.',
            icon: <BookOpen className="h-4 w-4" />,
          },
          {
            key: 'support-center',
            label: 'Kênh Hỗ trợ Kỹ thuật',
            description: 'Giải đáp kiến trúc và kiểm thử tương thích đa trình duyệt.',
            icon: <LifeBuoy className="h-4 w-4" />,
          },
        ],
      },
    ],
  },
  { key: 'pricing-nav', label: 'Bảng giá', icon: <CreditCard className="h-4 w-4" /> },
];

const SIDEBAR_SECTIONS: SidebarSection[] = [
  {
    id: 'workspace-main',
    title: 'Không gian chính',
    items: [
      { key: 'overview', label: 'Tổng quan', icon: <LayoutDashboard className="h-4 w-4" /> },
      {
        key: 'projects-group',
        label: 'Quản lý Dự án',
        icon: <FolderKanban className="h-4 w-4" />,
        children: [
          { key: 'projects', label: 'Đang triển khai', badge: 6 },
          { key: 'workflow-studio', label: 'Quy trình tự động' },
          { key: 'archived-projects', label: 'Lưu trữ' },
        ],
      },
      {
        key: 'analytics-engine',
        label: 'Phân tích Số liệu',
        badge: 'Live',
        icon: <BarChart3 className="h-4 w-4" />,
      },
      { key: 'team', label: 'Thành viên', badge: 18, icon: <Users className="h-4 w-4" /> },
    ],
  },
  {
    id: 'workspace-system',
    title: 'Hệ thống',
    items: [
      { key: 'security-hub', label: 'Bảo mật & Quyền', icon: <Shield className="h-4 w-4" /> },
      { key: 'settings', label: 'Cấu hình chung', icon: <Settings className="h-4 w-4" /> },
    ],
  },
];

export function NavigationShowcase() {
  // Trạng thái trang ảo (Virtual Active Route) đồng bộ xuyên suốt 9 Components mà KHÔNG tự ý đổi URL trình duyệt
  const [activeRoute, setActiveRoute] = useState<string>('projects');
  const [activeLabel, setActiveLabel] = useState<string>('Đang triển khai');
  const [railCollapsed, setRailCollapsed] = useState<boolean>(false);
  const [tabsStyle, setTabsStyle] = useState<TabsVariant>('underline');
  const [mobileRoute, setMobileRoute] = useState<string>('home');

  const handleVirtualNavigate = (key: string, item: NavBaseItem) => {
    setActiveRoute(key);
    setActiveLabel(item.label);
  };

  const breadcrumbTrail: NavBaseItem[] = [
    { key: 'overview', label: 'Trang chủ' },
    { key: 'workspace', label: 'Prism Workspace' },
    { key: 'department', label: 'Khối Sản phẩm Số' },
    { key: 'q4-plan', label: 'Kế hoạch Q4' },
    { key: activeRoute, label: activeLabel },
  ];

  return (
    <div className="min-w-0 max-w-full space-y-10">
      {/* Live Route Synchronization Status Bar */}
      <div className="flex flex-col gap-2 rounded-[var(--ds-radius-xl)] border border-brand-border bg-brand-soft/65 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-fg-primary">
          <Compass className="h-4 w-4 shrink-0 text-brand" />
          <span aria-live="polite">
            Trang đang Active (<code className="font-mono text-brand">aria-current="page"</code>):{' '}
            <strong>{activeLabel}</strong>{' '}
            <span className="font-mono text-xs text-fg-tertiary">[{activeRoute}]</span>
          </span>
        </div>
        <span className="text-[11px] font-mono text-brand shrink-0">
          URL trình duyệt được bảo toàn 100%
        </span>
      </div>

      {/* 1. RESPONSIVE NAVBAR & 8. DROPDOWN NAVIGATION */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-fg-primary">
              1 & 8. Responsive Navbar & Dropdown Navigation
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Hãy bấm mục <strong>Sản phẩm ▾</strong>, menu tài khoản bên phải, hoặc chuyển khung nhìn sang <strong>Mobile (390px)</strong> để mở Hamburger Menu.
            </p>
          </div>
          <code className="text-xs font-mono text-brand">C1 · C8</code>
        </div>

        <div className="overflow-visible rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-subtle/45 shadow-tactile">
          <ResponsiveNavbar
            className="rounded-t-[var(--ds-radius-xl)]"
            activeKey={activeRoute}
            items={NAVBAR_ITEMS}
            onNavigate={handleVirtualNavigate}
            brand={
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-brand text-xs font-bold text-on-brand">
                  P
                </span>
                <span className="text-sm font-bold text-fg-primary">Prism Cloud</span>
              </div>
            }
            actionsSlot={
              <div className="flex items-center gap-2">
                <DropdownNavigation
                  align="end"
                  activeKey={activeRoute}
                  onNavigate={handleVirtualNavigate}
                  trigger={
                    <span className="inline-flex items-center gap-2 rounded-full border border-edge-subtle bg-surface-1 py-1 pr-3 pl-1 text-xs font-semibold text-fg-primary hover:border-edge-strong">
                      <CardAvatar name="Hoàng Nam" size="sm" status="online" />
                      <span>Tài khoản</span>
                    </span>
                  }
                  groups={[
                    {
                      id: 'acc',
                      title: 'Không gian cá nhân',
                      items: [
                        {
                          key: 'profile-settings',
                          label: 'Hồ sơ của tôi',
                          shortcut: '⌘P',
                          icon: <User className="h-4 w-4" />,
                        },
                        {
                          key: 'billing-portal',
                          label: 'Gói cước & Hóa đơn',
                          badge: 'Pro',
                          icon: <CreditCard className="h-4 w-4" />,
                        },
                        {
                          key: 'settings',
                          label: 'Cài đặt hệ thống',
                          shortcut: '⌘,',
                          icon: <Settings className="h-4 w-4" />,
                        },
                      ],
                    },
                    {
                      id: 'session',
                      items: [
                        {
                          key: 'logout-action',
                          label: 'Đăng xuất an toàn',
                          danger: true,
                          icon: <LogOut className="h-4 w-4" />,
                        },
                      ],
                    },
                  ]}
                />
                <PrimaryButton
                  size="sm"
                  onClick={() =>
                    handleVirtualNavigate('new-deployment', {
                      key: 'new-deployment',
                      label: 'Triển khai mới',
                    })
                  }
                >
                  Triển khai
                </PrimaryButton>
              </div>
            }
          />

          {/* 5. BREADCRUMB inside simulated page header */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <Breadcrumb
              items={breadcrumbTrail}
              activeKey={activeRoute}
              maxItems={4}
              onNavigate={handleVirtualNavigate}
            />
            <span className="text-[11px] text-fg-tertiary">
              5. Breadcrumb (Bấm nút <code className="font-mono">•••</code> để mở các cấp ẩn)
            </span>
          </div>
        </div>
      </section>

      {/* 7. MEGA MENU */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-fg-primary">
              7. Mega Menu (Danh mục Đa Cột & Thẻ Spotlight)
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Nhấn vào <strong>Nền tảng &amp; Giải pháp</strong> hoặc <strong>Dành cho Lập trình viên</strong> để xổ bảng điều hướng đa cột; nhấn <kbd className="rounded border border-edge-subtle bg-subtle px-1 font-mono text-[11px]">Esc</kbd> để đóng.
            </p>
          </div>
          <code className="text-xs font-mono text-brand">C7 · MegaMenu</code>
        </div>

        <MegaMenu
          sections={MEGA_MENU_SECTIONS}
          activeKey={activeRoute}
          onNavigate={handleVirtualNavigate}
        />
      </section>

      {/* 2. SIDEBAR & 3. COLLAPSIBLE SIDEBAR */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-fg-primary">
              2 & 3. Sidebar & Collapsible Sidebar (256px ↔ 72px Icon Rail)
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Dùng chung lõi cây điều hướng chống lặp code. Khi thu gọn thành Rail 72px, di chuột xem Tooltip hoặc nhấn <strong>Quản lý Dự án</strong> để mở Popover nhánh con nổi!
            </p>
          </div>
          <SecondaryButton
            size="sm"
            onClick={() => setRailCollapsed((prev) => !prev)}
          >
            {railCollapsed ? 'Mở rộng Sidebar (256px)' : 'Thu gọn thành Rail (72px)'}
          </SecondaryButton>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          {/* Interactive Collapsible Sidebar Workspace */}
          <div className="flex min-h-[380px] min-w-0 flex-col overflow-hidden rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-subtle/40 shadow-tactile sm:flex-row sm:overflow-visible xl:col-span-8">
            <CollapsibleSidebar
              className={
                railCollapsed
                  ? 'max-sm:border-r-0 max-sm:border-b max-sm:border-edge-subtle sm:rounded-l-[var(--ds-radius-xl)]'
                  : 'max-sm:w-full max-sm:border-r-0 max-sm:border-b max-sm:border-edge-subtle sm:rounded-l-[var(--ds-radius-xl)]'
              }
              sections={SIDEBAR_SECTIONS}
              activeKey={activeRoute}
              collapsed={railCollapsed}
              onCollapsedChange={setRailCollapsed}
              onNavigate={handleVirtualNavigate}
              renderHeader={(isCollapsed) =>
                isCollapsed ? (
                  <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-brand text-xs font-bold text-on-brand">
                    PW
                  </span>
                ) : (
                  <div className="flex items-center gap-2 px-1">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-brand text-xs font-bold text-on-brand">
                      PW
                    </span>
                    <span className="text-xs font-bold text-fg-primary truncate">
                      Prism Workspace
                    </span>
                  </div>
                )
              }
              renderFooter={(isCollapsed) =>
                isCollapsed ? (
                  <CardAvatar name="Minh Anh" size="sm" status="online" />
                ) : (
                  <div className="flex items-center gap-2.5 px-1">
                    <CardAvatar name="Minh Anh" size="sm" status="online" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-fg-primary truncate">Minh Anh</p>
                      <p className="text-[11px] text-fg-tertiary truncate">Admin · Enterprise</p>
                    </div>
                  </div>
                )
              }
            />

            <div className="flex flex-1 flex-col justify-between p-5 min-w-0">
              <div className="space-y-2">
                <span className="inline-flex rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand">
                  3. CollapsibleSidebar · {railCollapsed ? 'Chế độ Icon Rail 72px' : 'Chế độ Đầy đủ 256px'}
                </span>
                <h4 className="text-base sm:text-lg font-bold text-fg-primary">
                  Khung nội dung: {activeLabel}
                </h4>
                <p className="text-xs sm:text-sm text-fg-secondary leading-relaxed">
                  Không gian nội dung tự động co giãn mượt mà khi thanh điều hướng bên thu gọn hoặc mở rộng, hoàn toàn không che khuất văn bản.
                </p>
              </div>

              <div className="rounded-[12px] border border-edge-subtle bg-surface-1 p-3.5 text-xs text-fg-secondary">
                Mẹo kiểm thử: Nhấn nút đóng/mở ngay góc trên Sidebar hoặc chọn nhánh con trong <strong>Quản lý Dự án</strong> để kiểm chứng trạng thái Active phân cấp.
              </div>
            </div>
          </div>

          {/* Standard Persistent Sidebar */}
          <div className="flex overflow-hidden rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 shadow-tactile xl:col-span-4">
            <Sidebar
              className="w-full border-r-0"
              ariaLabel="Sidebar tiêu chuẩn"
              sections={SIDEBAR_SECTIONS.slice(0, 1)}
              activeKey={activeRoute}
              onNavigate={handleVirtualNavigate}
              headerSlot={
                <div className="flex items-center justify-between px-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-fg-tertiary">
                    2. Standard Sidebar
                  </span>
                  <span className="rounded bg-subtle px-1.5 py-0.5 font-mono text-[10px] text-fg-secondary">
                    C2
                  </span>
                </div>
              }
            />
          </div>
        </div>
      </section>

      {/* 6. TABS (3 VISUAL STYLES) */}
      <section className="min-w-0 overflow-hidden rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-fg-primary">
              6. Tabs (3 Phong cách & Điều hướng Bàn phím ← →)
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Đổi biến thể bên phải để so sánh <strong>Underline</strong>, <strong>Segmented Pills</strong> và <strong>Lifted Folder</strong>.
            </p>
          </div>

          <div className="flex items-center gap-1.5 rounded-[10px] border border-edge-subtle bg-subtle p-1 text-xs">
            {(['underline', 'pills', 'lifted'] as const).map((styleKey) => (
              <button
                key={styleKey}
                type="button"
                onClick={() => setTabsStyle(styleKey)}
                className={`prism-focus-ring rounded-[7px] px-2.5 py-1 font-semibold capitalize cursor-pointer ${
                  tabsStyle === styleKey
                    ? 'bg-surface-1 text-brand shadow-2xs'
                    : 'text-fg-secondary hover:text-fg-primary'
                }`}
              >
                {styleKey}
              </button>
            ))}
          </div>
        </div>

        <Tabs
          variant={tabsStyle}
          defaultValue="tab-overview"
          panelClassName="border border-edge-subtle bg-subtle/50 p-4 text-xs sm:text-sm text-fg-secondary"
          items={[
            {
              key: 'tab-overview',
              label: 'Tổng quan kiến trúc',
              icon: <Layers className="h-4 w-4" />,
              content:
                'Đang hiển thị Tab Tổng quan kiến trúc — Nhấn phím Tab rồi dùng mũi tên Trái / Phải (← / →) hoặc Home / End để chuyển nhanh giữa các thẻ chuẩn WAI-ARIA.',
            },
            {
              key: 'tab-deployments',
              label: 'Lịch sử triển khai',
              badge: 12,
              icon: <Rocket className="h-4 w-4" />,
              content:
                '12 bản phát hành gần nhất đều vượt qua kiểm định TypeScript strict và trợ năng WCAG AA.',
            },
            {
              key: 'tab-alerts',
              label: 'Cảnh báo vận hành',
              badge: 2,
              icon: <Bell className="h-4 w-4" />,
              content:
                'Có 2 khuyến nghị tối ưu bộ nhớ đệm CDN tại cụm máy chủ Singapore.',
            },
            {
              key: 'tab-locked',
              label: 'Nhật ký Kiểm toán (Khóa)',
              disabled: true,
              content: 'Mục này yêu cầu quyền Quản trị viên cấp cao.',
            },
          ]}
        />
      </section>

      {/* 4. BOTTOM NAVIGATION & 9. FLOATING NAVIGATION */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* 4. Mobile Bottom Navigation Simulator */}
        <section className="space-y-3 lg:col-span-5">
          <div className="flex items-baseline justify-between">
            <div>
              <h3 className="text-lg font-bold text-fg-primary">
                4. Bottom Navigation (Mobile Thumb-Zone)
              </h3>
              <p className="text-xs text-fg-secondary">
                Vùng chạm rộng &gt;= 48px, nút hành động nổi trung tâm, không che khuất nội dung trang.
              </p>
            </div>
            <code className="text-xs font-mono text-brand">C4</code>
          </div>

          <div className="mx-auto flex max-w-sm flex-col overflow-hidden rounded-[24px] border-2 border-edge-default bg-canvas shadow-raised">
            <div className="space-y-2 p-5">
              <span className="text-[11px] font-mono uppercase text-fg-tertiary">
                Màn hình di động mô phỏng
              </span>
              <h4 className="text-base font-bold text-fg-primary">
                Mục đang mở: <span className="text-brand capitalize">{mobileRoute}</span>
              </h4>
              <p className="text-xs text-fg-secondary leading-relaxed">
                Khi đặt ở chế độ <code className="font-mono">positioning="fixed"</code>, thanh tự động chèn khối đệm <code className="font-mono">withSpacer</code> để dòng văn bản cuối trang không bao giờ bị thanh điều hướng che mất.
              </p>
            </div>

            <BottomNavigation
              positioning="relative"
              activeKey={mobileRoute}
              onNavigate={(key) => setMobileRoute(key)}
              items={[
                { key: 'home', label: 'Trang chủ', icon: <Home className="h-4.5 w-4.5" /> },
                { key: 'explore', label: 'Khám phá', icon: <Compass className="h-4.5 w-4.5" /> },
                {
                  key: 'quick-create',
                  label: 'Tạo mới',
                  isPrimaryAction: true,
                  icon: <Plus className="h-5 w-5" />,
                },
                {
                  key: 'inbox',
                  label: 'Thông báo',
                  badge: 4,
                  icon: <Bell className="h-4.5 w-4.5" />,
                },
                { key: 'account', label: 'Cá nhân', icon: <User className="h-4.5 w-4.5" /> },
              ]}
            />
          </div>
        </section>

        {/* 9. Floating Navigation Dock */}
        <section className="space-y-3 lg:col-span-7">
          <div className="flex items-baseline justify-between">
            <div>
              <h3 className="text-lg font-bold text-fg-primary">
                9. Floating Navigation (Atmospheric Glass Dock)
              </h3>
              <p className="text-xs text-fg-secondary">
                Thanh viên thuốc kính mờ lơ lửng tự gọn chữ trên Mobile và hỗ trợ tự ẩn khi cuộn nhanh xuống.
              </p>
            </div>
            <code className="text-xs font-mono text-brand">C9</code>
          </div>

          <div
            className="relative flex min-h-[235px] flex-col items-center justify-between overflow-hidden rounded-[24px] p-6"
            style={{
              background:
                'linear-gradient(135deg, #1E1B4B 0%, #312E81 48%, #0F766E 100%)',
            }}
          >
            <FloatingNavigation
              positioning="inline"
              activeKey={activeRoute}
              onNavigate={handleVirtualNavigate}
              brandSlot={
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                  P
                </span>
              }
              items={[
                { key: 'overview', label: 'Tổng quan', icon: <Home className="h-3.5 w-3.5" /> },
                {
                  key: 'design-tokens',
                  label: 'Tokens',
                  icon: <Sparkles className="h-3.5 w-3.5" />,
                },
                {
                  key: 'projects',
                  label: 'Dự án',
                  icon: <FolderKanban className="h-3.5 w-3.5" />,
                },
                { key: 'docs', label: 'Tài liệu', icon: <BookOpen className="h-3.5 w-3.5" /> },
              ]}
              ctaSlot={
                <GradientButton
                  size="sm"
                  preset="brand"
                  shape="pill"
                  onClick={() =>
                    handleVirtualNavigate('get-started', {
                      key: 'get-started',
                      label: 'Bắt đầu ngay',
                    })
                  }
                >
                  Bắt đầu
                </GradientButton>
              }
            />

            <p className="max-w-md text-center text-xs text-slate-200/90">
              Bấm chọn các mục trên thanh <strong>FloatingNavigation</strong> để thấy trạng thái Active đồng bộ tức thì với Navbar, Breadcrumb và Sidebar phía trên.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
