import { useState } from 'react';
import {
  Activity,
  Cpu,
  CreditCard,
  DollarSign,
  Globe,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Users,
  Wifi,
  Zap,
} from 'lucide-react';
import {
  GhostButton,
  PrimaryButton,
  ToggleButtonGroup,
} from '@/components/buttons';
import {
  DashboardCard,
  FeatureCard,
  GlassmorphismCard,
  ImageOverlayCard,
  InteractiveHoverCard,
  NotificationCard,
  PricingCard,
  ProductCard,
  ProfileCard,
  StatisticsCard,
  type NotificationCategory,
} from '@/components/cards';

const svgDataUri = (svg: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

const HEADPHONE_ART = svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EEF2FF"/>
      <stop offset="100%" stop-color="#E0E7FF"/>
    </linearGradient>
    <linearGradient id="hp" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#312E81"/>
      <stop offset="100%" stop-color="#4F46E5"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#bg)"/>
  <circle cx="460" cy="95" r="110" fill="#C7D2FE" opacity="0.5"/>
  <path d="M185 250 C185 155, 415 155, 415 250" fill="none" stroke="url(#hp)" stroke-width="26" stroke-linecap="round"/>
  <rect x="155" y="230" width="56" height="105" rx="26" fill="url(#hp)"/>
  <rect x="389" y="230" width="56" height="105" rx="26" fill="url(#hp)"/>
  <rect x="172" y="246" width="32" height="72" rx="14" fill="#818CF8" opacity="0.5"/>
  <rect x="396" y="246" width="32" height="72" rx="14" fill="#818CF8" opacity="0.5"/>
</svg>`);

const KEYBOARD_ART = svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450">
  <defs>
    <linearGradient id="kbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0F172A"/>
      <stop offset="100%" stop-color="#1E293B"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#kbg)"/>
  <rect x="95" y="145" width="410" height="165" rx="22" fill="#334155" stroke="#475569" stroke-width="4"/>
  <g fill="#0F172A">
    <rect x="120" y="170" width="42" height="34" rx="7"/><rect x="172" y="170" width="42" height="34" rx="7"/>
    <rect x="224" y="170" width="42" height="34" rx="7"/><rect x="276" y="170" width="42" height="34" rx="7"/>
    <rect x="328" y="170" width="42" height="34" rx="7"/><rect x="380" y="170" width="42" height="34" rx="7"/>
    <rect x="120" y="214" width="62" height="34" rx="7"/><rect x="192" y="214" width="42" height="34" rx="7"/>
    <rect x="244" y="214" width="42" height="34" rx="7"/><rect x="296" y="214" width="42" height="34" rx="7"/>
    <rect x="195" y="258" width="210" height="32" rx="8"/>
  </g>
  <rect x="432" y="170" width="48" height="34" rx="7" fill="#6366F1"/>
  <rect x="120" y="258" width="65" height="32" rx="8" fill="#06B6D4"/>
</svg>`);

const CHARGER_ART = svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450">
  <defs>
    <linearGradient id="cbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F1F5F9"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <linearGradient id="cstand" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#334155"/>
      <stop offset="100%" stop-color="#0F172A"/>
    </linearGradient>
  </defs>
  <rect width="600" height="450" fill="url(#cbg)"/>
  <ellipse cx="300" cy="360" rx="145" ry="26" fill="#CBD5E1"/>
  <rect x="190" y="334" width="220" height="24" rx="12" fill="url(#cstand)"/>
  <rect x="288" y="175" width="24" height="165" rx="10" fill="#475569"/>
  <circle cx="300" cy="175" r="76" fill="url(#cstand)" stroke="#6366F1" stroke-width="6"/>
  <circle cx="300" cy="175" r="34" fill="none" stroke="#38BDF8" stroke-width="4" stroke-dasharray="10 6"/>
  <circle cx="408" cy="245" r="34" fill="url(#cstand)" stroke="#94A3B8" stroke-width="4"/>
</svg>`);

const EDITORIAL_SCENERY_1 = svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#1E1B4B"/>
      <stop offset="55%" stop-color="#4338CA"/>
      <stop offset="100%" stop-color="#F97316"/>
    </linearGradient>
  </defs>
  <rect width="800" height="1000" fill="url(#sky)"/>
  <circle cx="540" cy="340" r="115" fill="#FDBA74" opacity="0.85"/>
  <path d="M0 650 Q240 510 460 630 T800 560 L800 1000 L0 1000 Z" fill="#1E1B4B" opacity="0.8"/>
  <path d="M0 760 Q320 640 580 740 T800 710 L800 1000 L0 1000 Z" fill="#090D16"/>
</svg>`);

const EDITORIAL_SCENERY_2 = svgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 520">
  <defs>
    <linearGradient id="aurora" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#042F2E"/>
      <stop offset="50%" stop-color="#0F766E"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
  </defs>
  <rect width="900" height="520" fill="url(#aurora)"/>
  <circle cx="220" cy="150" r="190" fill="#2DD4BF" opacity="0.22"/>
  <circle cx="690" cy="220" r="210" fill="#818CF8" opacity="0.25"/>
  <path d="M0 370 C240 290, 520 430, 900 310 L900 520 L0 520 Z" fill="#020617" opacity="0.72"/>
</svg>`);

interface DemoNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  unread: boolean;
  category: NotificationCategory;
  senderName?: string;
  attachmentLabel?: string;
  hasInviteActions?: boolean;
}

const INITIAL_NOTIFICATIONS: DemoNotification[] = [
  {
    id: 'n1',
    title: 'Minh Anh đã mời bạn duyệt nhánh thiết kế Prism v2',
    message: 'Bộ quy chuẩn Card đa bố cục và bảng token Dark Mode đã sẵn sàng để kiểm thử giao diện.',
    timestamp: '4 phút trước',
    unread: true,
    category: 'mention',
    senderName: 'Minh Anh',
    attachmentLabel: 'prism-cards-spec-v2.fig',
    hasInviteActions: true,
  },
  {
    id: 'n2',
    title: 'Đơn hàng doanh nghiệp #ORD-8942 đã thanh toán',
    message: 'Gói Prism Enterprise (24 ghế) đã kích hoạt tự động qua cổng thanh toán quốc tế.',
    timestamp: '28 phút trước',
    unread: true,
    category: 'order',
  },
  {
    id: 'n3',
    title: 'Cảnh báo đăng nhập từ thiết bị macOS mới',
    message: 'Phát hiện phiên truy cập mới tại TP. Hồ Chí Minh. Nếu là bạn, có thể bỏ qua thông báo này.',
    timestamp: '2 giờ trước',
    unread: false,
    category: 'security',
  },
];

export function CardShowcase() {
  // Interactive Showcase State (strictly passed via Props into pure Card components)
  const [wishlisted, setWishlisted] = useState<Record<string, boolean>>({ p1: true });
  const [addingId, setAddingId] = useState<string | null>(null);
  const [followingLead, setFollowingLead] = useState(false);
  const [followingCompact, setFollowingCompact] = useState(true);
  const [dashboardState, setDashboardState] = useState<'ready' | 'loading' | 'empty'>('ready');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [bookmarked, setBookmarked] = useState<Record<string, boolean>>({ art1: true });
  const [notifications, setNotifications] = useState<DemoNotification[]>(INITIAL_NOTIFICATIONS);
  const [cardEventLog, setCardEventLog] = useState<string>(
    'Tất cả 10 mẫu Card đều nhận dữ liệu qua Props — Hãy thử tương tác trực tiếp trên từng thẻ.',
  );

  const handleAddToCart = (productId: string, productName: string, swatch?: string) => {
    setAddingId(productId);
    window.setTimeout(() => {
      setAddingId(null);
      setCardEventLog(
        `Đã thêm "${productName}" ${swatch ? `(màu: ${swatch})` : ''} vào giỏ hàng.`,
      );
    }, 650);
  };

  return (
    <div className="space-y-10">
      {/* Live Feedback Banner */}
      <div className="flex flex-col gap-2 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 px-5 py-3.5 shadow-tactile sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-fg-secondary">
          <Sparkles className="h-4 w-4 shrink-0 text-brand" />
          <span aria-live="polite">
            Trạng thái tương tác: <strong className="text-fg-primary">{cardEventLog}</strong>
          </span>
        </div>
        <span className="font-mono text-[11px] text-fg-tertiary shrink-0">
          10/10 Card Specs · Pure Props API
        </span>
      </div>

      {/* 1. PRODUCT CARD */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-fg-primary">
              1. Product Card (Bold Commerce · Dọc & Ngang)
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Tự động tính % giảm giá, chọn swatch màu, nút Yêu thích và xử lý trạng thái còn hàng / hết hàng.
            </p>
          </div>
          <code className="text-xs font-mono text-brand">B1 · ProductCard</code>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          <ProductCard
            title="Tai nghe Chống ồn Chủ động Prism Studio ANC Gen 3"
            category="Âm thanh Hi-Res"
            imageUrl={HEADPHONE_ART}
            price={6490000}
            salePrice={4990000}
            statusBadge="Bán chạy"
            statusTone="brand"
            rating={4.9}
            reviewCount={318}
            isWishlisted={Boolean(wishlisted.p1)}
            isActionLoading={addingId === 'p1'}
            swatches={[
              { id: 'indigo', name: 'Indigo Vũ trụ', colorHex: '#4338CA' },
              { id: 'silver', name: 'Bạc Titan', colorHex: '#CBD5E1' },
              { id: 'obsidian', name: 'Đen Obsidian', colorHex: '#0F172A' },
            ]}
            onToggleWishlist={() =>
              setWishlisted((prev) => ({ ...prev, p1: !prev.p1 }))
            }
            onAction={(swatch) =>
              handleAddToCart('p1', 'Prism Studio ANC Gen 3', swatch)
            }
          />

          <ProductCard
            title="Bàn phím Cơ Không dây Khung Nhôm CNC 75% Low-Profile"
            category="Thiết bị Làm việc"
            imageUrl={KEYBOARD_ART}
            price={3850000}
            statusBadge="Mới ra mắt"
            statusTone="success"
            rating={4.8}
            reviewCount={94}
            isWishlisted={Boolean(wishlisted.p2)}
            isActionLoading={addingId === 'p2'}
            swatches={[
              { id: 'slate', name: 'Xám Không gian', colorHex: '#334155' },
              { id: 'cyan', name: 'Xanh Cyan Accent', colorHex: '#0891B2' },
            ]}
            onToggleWishlist={() =>
              setWishlisted((prev) => ({ ...prev, p2: !prev.p2 }))
            }
            onAction={(swatch) =>
              handleAddToCart('p2', 'Bàn phím Cơ CNC 75%', swatch)
            }
          />

          <ProductCard
            title="Đế Sạc Từ Tính Đa Thiết Bị 3-trong-1 Chuẩn Qi2 15W"
            category="Phụ kiện Bàn làm việc"
            imageUrl={CHARGER_ART}
            price={1890000}
            inStock={false}
            rating={4.7}
            reviewCount={56}
          />
        </div>
      </section>

      {/* 3. STATISTICS CARD & 4. DASHBOARD CARD */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-fg-primary">
              3 & 4. Statistics Card & Dashboard Card (Analytical Bento)
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Chữ số <code className="font-mono">tabular-nums</code> thẳng hàng, biểu đồ Sparkline SVG và khung Dashboard hỗ trợ đầy đủ <strong>Loading / Empty / Content</strong>.
            </p>
          </div>
          <code className="text-xs font-mono text-brand">B3 · B4</code>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatisticsCard
            title="Doanh thu Thuần Tháng"
            value="1.482.900.000 ₫"
            changePercent={18.4}
            trend="up"
            comparisonLabel="so với tháng trước"
            accent="brand"
            icon={<DollarSign className="h-4.5 w-4.5" />}
            sparklineData={[42, 48, 45, 57, 63, 60, 74, 86]}
          />
          <StatisticsCard
            title="Người dùng Hoạt động"
            value="42,860"
            changePercent="+9.2%"
            trend="up"
            comparisonLabel="trong 30 ngày qua"
            accent="success"
            icon={<Users className="h-4.5 w-4.5" />}
            sparklineData={[20, 24, 23, 29, 31, 35, 39, 43]}
          />
          <StatisticsCard
            title="Độ trễ API Trung bình"
            value="38 ms"
            changePercent="-14.5%"
            trend="down"
            invertTrendSentiment
            comparisonLabel="nhanh hơn tuần trước"
            accent="cyan"
            icon={<Zap className="h-4.5 w-4.5" />}
            sparklineData={[62, 58, 54, 49, 51, 44, 41, 38]}
          />
          <StatisticsCard
            title="Tỷ lệ Rời bỏ (Churn)"
            value="1.84%"
            changePercent="+0.3%"
            trend="up"
            invertTrendSentiment
            comparisonLabel="cần theo dõi nhóm Free"
            accent="danger"
            icon={<Activity className="h-4.5 w-4.5" />}
            sparklineData={[1.2, 1.3, 1.25, 1.4, 1.5, 1.65, 1.84]}
          />
        </div>

        {/* DashboardCard Lifecycle Demo */}
        <DashboardCard
          title="Hiệu suất Cụm Máy chủ Khu vực Đông Nam Á"
          subtitle="Dữ liệu đo lường thời gian thực từ các nút biên (Edge Nodes)"
          badgeText="Live Telemetry"
          badgeTone="success"
          icon={<Cpu className="h-4.5 w-4.5" />}
          isLoading={dashboardState === 'loading'}
          isEmpty={dashboardState === 'empty'}
          emptyTitle="Chưa có nút máy chủ nào được kết nối"
          emptyDescription="Hãy thêm khóa API hoặc kết nối cụm máy chủ đầu tiên để thu thập chỉ số vận hành."
          emptyAction={
            <PrimaryButton
              size="sm"
              leftIcon={<Plus className="h-3.5 w-3.5" />}
              onClick={() => {
                setDashboardState('ready');
                setCardEventLog('DashboardCard: Đã khôi phục dữ liệu từ trạng thái Empty.');
              }}
            >
              Kết nối cụm máy chủ
            </PrimaryButton>
          }
          onRefresh={() => {
            setDashboardState('loading');
            setCardEventLog('DashboardCard: Đang tải lại dữ liệu...');
            window.setTimeout(() => {
              setDashboardState('ready');
              setCardEventLog('DashboardCard: Đã làm mới dữ liệu hoàn tất.');
            }, 900);
          }}
          headerAction={
            <ToggleButtonGroup
              size="sm"
              ariaLabel="Chế độ hiển thị DashboardCard"
              value={dashboardState}
              onChange={(val) => setDashboardState(val as 'ready' | 'loading' | 'empty')}
              options={[
                { value: 'ready', label: 'Có dữ liệu' },
                { value: 'loading', label: 'Loading' },
                { value: 'empty', label: 'Empty' },
              ]}
            />
          }
          footer={
            <div className="flex items-center justify-between">
              <span>Đồng bộ tự động mỗi 30 giây</span>
              <span className="font-mono prism-nums text-fg-primary">99.98% Uptime</span>
            </div>
          }
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { region: 'VN-SGN-01 (TP.HCM)', load: '42%', ping: '9 ms' },
              { region: 'VN-HAN-02 (Hà Nội)', load: '37%', ping: '14 ms' },
              { region: 'SG-SIN-01 (Singapore)', load: '61%', ping: '24 ms' },
            ].map((node) => (
              <div
                key={node.region}
                className="rounded-[12px] border border-edge-subtle bg-subtle/60 p-3.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-fg-primary">{node.region}</span>
                  <span className="h-2 w-2 rounded-full bg-success" />
                </div>
                <div className="mt-2 flex items-baseline justify-between text-xs text-fg-secondary prism-nums">
                  <span>Tải CPU: <strong className="text-fg-primary">{node.load}</strong></span>
                  <span>Độ trễ: <strong className="text-brand">{node.ping}</strong></span>
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>
      </section>

      {/* 2. PROFILE CARD & 6. FEATURE CARD (BENTO) */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="space-y-4 lg:col-span-5">
          <div className="flex items-baseline justify-between">
            <h3 className="text-lg font-bold text-fg-primary">2. Profile Card</h3>
            <code className="text-xs font-mono text-brand">B2 · ProfileCard</code>
          </div>

          <ProfileCard
            name="Trần Hoàng Nam"
            role="Principal Design Engineer · Prism Labs"
            handle="@hoangnam.ui"
            location="TP. Hồ Chí Minh, Việt Nam"
            status="online"
            verified
            bio="Xây dựng kiến trúc Design System đa ngôn ngữ thị giác, tối ưu trải nghiệm trợ năng WCAG và chuyển động 60fps."
            skills={['Design Systems', 'React 19', 'TypeScript', 'A11y']}
            stats={[
              { label: 'Dự án', value: 48 },
              { label: 'Người theo dõi', value: '12.4K' },
              { label: 'Đánh giá', value: '4.98' },
            ]}
            isFollowing={followingLead}
            onFollowChange={(next) => {
              setFollowingLead(next);
              setCardEventLog(
                `ProfileCard: ${next ? 'Đã theo dõi' : 'Đã hủy theo dõi'} Trần Hoàng Nam`,
              );
            }}
            onMessage={() => setCardEventLog('ProfileCard: Mở hộp thoại nhắn tin với Trần Hoàng Nam')}
          />

          <ProfileCard
            layout="compact"
            name="Lê Thu Hà"
            role="Lead Product Researcher"
            location="Hà Nội"
            status="busy"
            verified
            isFollowing={followingCompact}
            onFollowChange={setFollowingCompact}
          />
        </section>

        <section className="space-y-4 lg:col-span-7">
          <div className="flex items-baseline justify-between">
            <h3 className="text-lg font-bold text-fg-primary">6. Feature Card (Bento Grid)</h3>
            <code className="text-xs font-mono text-brand">B6 · FeatureCard</code>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FeatureCard
              variant="bento-horizontal"
              className="sm:col-span-2"
              eyebrow="Kiến trúc Đa Phong cách"
              tone="brand"
              icon={<Globe className="h-5 w-5" />}
              title="Đồng bộ Token trên toàn bộ 81 UI Components"
              description="Thay đổi biến ngữ nghĩa ở một nơi duy nhất để chuyển đổi tức thì giữa Light Mode và Dark Mode mà không phải ghi đè CSS thủ công."
              actionLabel="Xem tài liệu Token"
              onAction={() => setCardEventLog('FeatureCard: Điều hướng tới tài liệu Design Tokens')}
              previewSlot={
                <div className="space-y-2 font-mono text-[11px]">
                  <div className="flex items-center justify-between rounded bg-surface-1 px-2.5 py-1.5 border border-edge-subtle">
                    <span className="text-fg-tertiary">--ds-primary</span>
                    <span className="font-semibold text-brand">#4F46E5</span>
                  </div>
                  <div className="flex items-center justify-between rounded bg-surface-1 px-2.5 py-1.5 border border-edge-subtle">
                    <span className="text-fg-tertiary">--ds-radius-xl</span>
                    <span className="font-semibold text-fg-primary">20px</span>
                  </div>
                  <div className="flex items-center justify-between rounded bg-surface-1 px-2.5 py-1.5 border border-edge-subtle">
                    <span className="text-fg-tertiary">WCAG Contrast</span>
                    <span className="font-semibold text-success">AAA 15.2:1</span>
                  </div>
                </div>
              }
            />

            <FeatureCard
              variant="accent-border"
              eyebrow="Bảo mật"
              tone="success"
              icon={<ShieldCheck className="h-5 w-5" />}
              title="Trợ năng Bàn phím & ARIA"
              description="Tích hợp sẵn vòng focus kép, bẫy tiêu điểm và hỗ trợ trình đọc màn hình cho doanh nghiệp."
              actionLabel="Kiểm tra chuẩn WCAG"
              onAction={() => setCardEventLog('FeatureCard: Xem báo cáo trợ năng WCAG')}
            />

            <FeatureCard
              variant="bento-vertical"
              eyebrow="Hiệu năng GPU"
              tone="info"
              icon={<Zap className="h-5 w-5" />}
              title="Tôn trọng Reduced Motion"
              description="Tự động giản lược hoạt cảnh phức tạp khi người dùng bật chế độ giảm chuyển động trên hệ điều hành."
              actionLabel="Tìm hiểu cơ chế"
              onAction={() => setCardEventLog('FeatureCard: Xem cơ chế Reduced Motion')}
            />
          </div>
        </section>
      </div>

      {/* 5. PRICING CARD */}
      <section className="space-y-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-bold text-fg-primary">
              5. Pricing Card (3 Phân tầng Chuyển đổi)
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Chuyển đổi chu kỳ thanh toán bên phải để kiểm tra cập nhật giá động theo thời gian thực.
            </p>
          </div>
          <ToggleButtonGroup
            size="sm"
            ariaLabel="Chu kỳ thanh toán"
            value={billingCycle}
            onChange={(val) => setBillingCycle(val as 'monthly' | 'yearly')}
            options={[
              { value: 'monthly', label: 'Thanh toán Tháng' },
              { value: 'yearly', label: 'Thanh toán Năm (-20%)' },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:items-stretch">
          <PricingCard
            tierVariant="standard"
            planName="Starter"
            description="Dành cho cá nhân và dự án khởi nghiệp thử nghiệm sản phẩm."
            price="0 ₫"
            billingPeriod="/ trọn đời"
            isCurrentPlan
            features={[
              { label: '25 UI Components cơ bản', included: true },
              { label: 'Chế độ Light & Dark Theme', included: true },
              { label: 'Biểu đồ Dashboard chuyên sâu', included: false },
              { label: 'Hỗ trợ kỹ thuật ưu tiên 24/7', included: false },
            ]}
          />

          <PricingCard
            tierVariant="popular"
            planName="Prism Pro"
            badgeText="Phổ biến nhất"
            description="Trọn bộ 81 UI Components đa phong cách cho đội ngũ sản phẩm chuyên nghiệp."
            price={billingCycle === 'yearly' ? '390.000 ₫' : '490.000 ₫'}
            originalPrice={billingCycle === 'yearly' ? '490.000 ₫' : undefined}
            billingPeriod="/ tháng"
            ctaLabel="Nâng cấp lên Prism Pro"
            footnote="Dùng thử miễn phí 14 ngày · Hủy bất kỳ lúc nào"
            onSelectPlan={() =>
              setCardEventLog(`PricingCard: Đã chọn gói Prism Pro (${billingCycle})`)
            }
            features={[
              { label: 'Toàn bộ 81 Components (Nhóm A → H)', included: true, highlight: true },
              { label: 'Figma Design Tokens đồng bộ 1:1', included: true },
              { label: '10 Widget Dashboard & Biểu đồ SVG', included: true },
              { label: 'Hỗ trợ SLA riêng cho tập đoàn', included: false },
            ]}
          />

          <PricingCard
            tierVariant="enterprise"
            planName="Enterprise"
            badgeText="Custom SLA"
            description="Kiến trúc riêng biệt, kiểm định bảo mật và đào tạo trực tiếp cho tổ chức lớn."
            price={billingCycle === 'yearly' ? '1.590.000 ₫' : '1.990.000 ₫'}
            billingPeriod="/ tháng"
            ctaLabel="Liên hệ Tư vấn Kiến trúc"
            footnote="Bao gồm hợp đồng bảo mật & hỗ trợ tích hợp"
            onSelectPlan={() => setCardEventLog('PricingCard: Yêu cầu tư vấn gói Enterprise')}
            features={[
              { label: 'Không giới hạn dự án & thành viên', included: true, highlight: true },
              { label: 'Tùy biến bộ Token thương hiệu riêng', included: true },
              { label: 'Kiểm định trợ năng WCAG AA/AAA', included: true },
              { label: 'Kỹ sư hỗ trợ tích hợp trực tiếp', included: true },
            ]}
          />
        </div>
      </section>

      {/* 7. GLASSMORPHISM CARD */}
      <section className="space-y-4">
        <div className="flex items-baseline justify-between">
          <div>
            <h3 className="text-lg font-bold text-fg-primary">
              7. Glassmorphism Card (Atmospheric Frosted Glass)
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Lớp kính mờ khúc xạ nền chuyển sắc phía sau với viền phản quang mảnh, luôn giữ chữ sắc nét dễ đọc.
            </p>
          </div>
          <code className="text-xs font-mono text-brand">B7 · GlassmorphismCard</code>
        </div>

        <div
          className="relative overflow-hidden rounded-[26px] p-5 sm:p-8"
          style={{
            background:
              'linear-gradient(125deg, #0F172A 0%, #312E81 45%, #0E7490 100%)',
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 left-1/4 h-52 w-52 rounded-full bg-fuchsia-500/35 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 right-12 h-56 w-56 rounded-full bg-cyan-400/30 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            <GlassmorphismCard
              tint="obsidian"
              title="Thẻ Thanh toán Quốc tế"
              subtitle="Prism Metal Virtual •••• 4092"
              badge="Active"
              icon={<CreditCard className="h-5 w-5" />}
              metricValue="128.450.000 ₫"
              metricCaption="Hạn mức khả dụng tháng 12"
              footer={
                <div className="flex items-center justify-between font-mono">
                  <span>EXP 12/29</span>
                  <span>NFC Contactless</span>
                </div>
              }
            />

            <GlassmorphismCard
              tint="aurora"
              title="Băng thông Đám mây"
              subtitle="Cụm Edge CDN Toàn cầu"
              badge="60fps"
              icon={<Wifi className="h-5 w-5" />}
              metricValue="4.82 TB / 5 TB"
              metricCaption="Đã tối ưu nén Brotli tự động"
              footer="Chu kỳ làm mới sau 6 ngày"
            />

            <GlassmorphismCard
              tint="adaptive"
              title="Adaptive Theme Glass"
              subtitle="Tự đổi sắc độ theo Light / Dark"
              badge="Dynamic"
              icon={<Sparkles className="h-5 w-5" />}
              footer="Thử bấm nút Light / Dark trên thanh Header!"
            >
              Biến thể <code className="font-mono">adaptive</code> tự động điều chỉnh độ trong suốt theo chế độ Sáng hoặc Tối của toàn ứng dụng.
            </GlassmorphismCard>
          </div>
        </div>
      </section>

      {/* 8. IMAGE OVERLAY CARD & 9. INTERACTIVE HOVER CARD */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="space-y-4 lg:col-span-6">
          <div className="flex items-baseline justify-between">
            <h3 className="text-lg font-bold text-fg-primary">8. Image Overlay Card</h3>
            <code className="text-xs font-mono text-brand">B8 · ImageOverlayCard</code>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <ImageOverlayCard
              editorialHeading
              aspectRatio="4/5"
              category="Tạp chí Thiết kế"
              title="Nghệ thuật cân bằng khoảng trắng trong giao diện hiện đại"
              excerpt="Cách hệ lưới 4px và phân cấp chữ Editorial giúp giảm tải nhận thức cho người dùng."
              metaPrimary="Minh Khuê"
              metaSecondary="6 phút đọc"
              imageUrl={EDITORIAL_SCENERY_1}
              isBookmarked={Boolean(bookmarked.art1)}
              onToggleBookmark={() =>
                setBookmarked((prev) => ({ ...prev, art1: !prev.art1 }))
              }
              onSelect={() => setCardEventLog('ImageOverlayCard: Mở bài viết Tạp chí Thiết kế')}
            />

            <ImageOverlayCard
              aspectRatio="4/5"
              category="Kiến trúc Phần mềm"
              title="Tối ưu hóa đồ họa SVG tương tác không cần thư viện nặng"
              excerpt="Giữ dung lượng gói bundle siêu nhẹ mà vẫn đạt chuyển động mượt trên thiết bị di động."
              metaPrimary="Bảo Quốc"
              metaSecondary="8 phút đọc"
              imageUrl={EDITORIAL_SCENERY_2}
              isBookmarked={Boolean(bookmarked.art2)}
              onToggleBookmark={() =>
                setBookmarked((prev) => ({ ...prev, art2: !prev.art2 }))
              }
              onSelect={() => setCardEventLog('ImageOverlayCard: Mở bài viết Kiến trúc Phần mềm')}
            />
          </div>
        </section>

        <section className="space-y-4 lg:col-span-6">
          <div className="flex items-baseline justify-between">
            <h3 className="text-lg font-bold text-fg-primary">9. Interactive Hover Card</h3>
            <code className="text-xs font-mono text-brand">B9 · InteractiveHoverCard</code>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InteractiveHoverCard
              mode="tilt-spotlight"
              badgeText="3D Tilt + Spotlight"
              badgeTone="brand"
              title="Không gian Nghiêng 3D"
              subtitle="Di chuột trên Desktop"
              description="Thẻ tự tính góc nghiêng phối cảnh 3 chiều và chiếu vùng sáng mềm theo vị trí con trỏ."
              specs={[
                { label: 'FPS', value: '120 Hz' },
                { label: 'GPU', value: 'Transform3D' },
              ]}
              actionLabel="Kích hoạt mô-đun"
              onAction={() => setCardEventLog('InteractiveHoverCard: Kích hoạt mô-đun 3D')}
            />

            <InteractiveHoverCard
              mode="slide-drawer"
              badgeText="Hover / Tap Sheet"
              badgeTone="info"
              title="Ngăn Thông số Trượt"
              subtitle="Hỗ trợ cả chuột & cảm ứng"
              description="Di chuột vào thẻ (hoặc chạm 'Xem thông số' trên Mobile) để trượt mở bảng cấu hình chi tiết."
              specs={[
                { label: 'RAM', value: '32 GB ECC' },
                { label: 'NVMe', value: '2 TB Gen4' },
                { label: 'Băng thông', value: '10 Gbps' },
                { label: 'Khu vực', value: 'VN-SGN' },
              ]}
              actionLabel="Triển khai cấu hình"
              onAction={() => setCardEventLog('InteractiveHoverCard: Triển khai máy chủ VN-SGN')}
            />
          </div>
        </section>
      </div>

      {/* 10. NOTIFICATION CARD */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-fg-primary">
              10. Notification Card (Luồng Hộp thư & Hành động Nội tuyến)
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Phân biệt rõ thông báo mới (vạch chỉ báo màu + chấm tròn) và đã đọc; hỗ trợ đánh dấu, chấp nhận hoặc ẩn đi.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {notifications.length < INITIAL_NOTIFICATIONS.length && (
              <GhostButton
                size="sm"
                leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                onClick={() => setNotifications(INITIAL_NOTIFICATIONS)}
              >
                Khôi phục mẫu
              </GhostButton>
            )}
            <code className="text-xs font-mono text-brand">B10 · NotificationCard</code>
          </div>
        </div>

        <div className="space-y-3">
          {notifications.map((item) => (
            <NotificationCard
              key={item.id}
              title={item.title}
              message={item.message}
              timestamp={item.timestamp}
              unread={item.unread}
              category={item.category}
              senderName={item.senderName}
              attachmentLabel={item.attachmentLabel}
              primaryActionLabel={item.hasInviteActions ? 'Chấp nhận duyệt' : undefined}
              secondaryActionLabel={item.hasInviteActions ? 'Xem sau' : undefined}
              onPrimaryAction={() => {
                setNotifications((prev) =>
                  prev.map((n) =>
                    n.id === item.id ? { ...n, unread: false, hasInviteActions: false } : n,
                  ),
                );
                setCardEventLog('NotificationCard: Đã chấp nhận lời mời duyệt thiết kế.');
              }}
              onSecondaryAction={() =>
                setCardEventLog('NotificationCard: Đã tạm hoãn lời mời.')
              }
              onToggleRead={() =>
                setNotifications((prev) =>
                  prev.map((n) => (n.id === item.id ? { ...n, unread: !n.unread } : n)),
                )
              }
              onDismiss={() =>
                setNotifications((prev) => prev.filter((n) => n.id !== item.id))
              }
            />
          ))}
        </div>
      </section>
    </div>
  );
}
