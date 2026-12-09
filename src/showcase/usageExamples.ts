import type { ComponentGroupKey } from '@/registry/componentRegistry';

/**
 * Ví dụ mã nguồn JSX thực tế, đúng tên Props cho toàn bộ 81 UI Components (A1 -> H10).
 * Người dùng có thể sao chép trực tiếp từ tab "Code mẫu" của từng Component.
 */
const SPECIFIC_EXAMPLES: Record<string, string> = {
  // === NHÓM A: BUTTONS ===
  A1: `<div className="flex flex-wrap items-center gap-3">
  <PrimaryButton onClick={handleSave} shortcut="⌘S">Lưu thay đổi</PrimaryButton>
  <SecondaryButton onClick={openFilter}>Bộ lọc</SecondaryButton>
  <OutlineButton onClick={exportPdf}>Xuất PDF</OutlineButton>
  <GhostButton onClick={handleCancel}>Hủy bỏ</GhostButton>
</div>`,
  A2: `<GradientButton preset="ocean" shape="pill" onClick={startTrial}>
  Dùng thử miễn phí
</GradientButton>`,
  A3: `<IconButton
  aria-label="Thông báo"
  tooltipLabel="5 thông báo mới"
  badgeCount={5}
  shape="circle"
  icon={<Bell className="h-4 w-4" />}
  onClick={openNotifications}
/>`,
  A4: `<AnimatedButton
  animation="expand-capsule"
  onClick={goNext}
>
  Tiếp tục bước sau
</AnimatedButton>`,
  A5: `<LoadingButton
  loadingMode="progress-bar"
  loadingText="Đang đồng bộ..."
  successText="Đã lưu!"
  onAsyncClick={async () => {
    await saveDataToApi();
  }}
>
  Lưu lên hệ thống
</LoadingButton>`,
  A6: `<FloatingActionButton
  aria-label="Tạo nhanh"
  positioning="fixed"
  placement="bottom-right"
  actions={[
    { id: 'doc', label: 'Tài liệu mới', icon: <FilePlus2 className="h-4 w-4" />, onClick: createDoc },
    { id: 'member', label: 'Mời thành viên', icon: <UserPlus className="h-4 w-4" />, onClick: inviteUser },
  ]}
/>`,
  A7: `<MagneticButton variant="obsidian" strength={0.28} onClick={openDemo}>
  Khám phá bản dùng thử
</MagneticButton>`,
  A8: `<div className="flex items-center gap-3">
  <ToggleButton defaultPressed activeLabel="Đã lưu" count={42}>
    Lưu mục này
  </ToggleButton>
  <ToggleButtonGroup
    defaultValue="list"
    options={[
      { value: 'list', label: 'Danh sách' },
      { value: 'board', label: 'Bảng cột' },
    ]}
  />
</div>`,

  // === NHÓM B: CARDS ===
  B1: `<ProductCard
  title="Tai nghe Chống ồn Studio ANC Gen 3"
  category="Thiết bị âm thanh"
  imageUrl="/images/headphone.png"
  price={6490000}
  salePrice={4990000}
  statusBadge="Bán chạy"
  onAction={() => addToCart('p-01')}
/>`,
  B2: `<ProfileCard
  name="Nguyễn Minh Anh"
  role="Product Designer"
  handle="@minhanh"
  location="TP. Hồ Chí Minh"
  status="online"
  verified
  isFollowing={following}
  onFollowChange={setFollowing}
/>`,
  B3: `<StatisticsCard
  title="Doanh thu tháng này"
  value="1.480.000.000 ₫"
  changePercent={18.4}
  trend="up"
  comparisonLabel="so với tháng trước"
  sparklineData={[42, 48, 53, 60, 68, 74, 86]}
/>`,
  B4: `<DashboardCard
  title="Trạng thái máy chủ"
  subtitle="Cập nhật 1 phút trước"
  isLoading={isFetching}
  isEmpty={servers.length === 0}
  onRefresh={refetch}
>
  <ServerList items={servers} />
</DashboardCard>`,
  B5: `<PricingCard
  planName="Gói Chuyên nghiệp (Pro)"
  description="Dành cho đội ngũ sản phẩm từ 5 đến 25 thành viên."
  price="490.000 ₫"
  billingPeriod="/ tháng"
  badgeText="Phổ biến nhất"
  tierVariant="popular"
  features={[
    { label: 'Không giới hạn dự án', included: true },
    { label: 'Xuất báo cáo tự động', included: true },
  ]}
  onSelectPlan={selectProPlan}
/>`,
  B6: `<FeatureCard
  eyebrow="Bảo mật"
  title="Phân quyền chi tiết theo vai trò"
  description="Kiểm soát quyền xem, sửa và xuất dữ liệu cho từng phòng ban."
  actionLabel="Tìm hiểu thêm"
  onAction={openSecurityDocs}
/>`,
  B7: `<GlassmorphismCard
  badge="Cloud Sync"
  title="Đồng bộ tức thì đa thiết bị"
  subtitle="Độ trễ trung bình dưới 25ms trên toàn khu vực."
  metricValue="99.98%"
  metricCaption="Tỷ lệ sẵn sàng (SLA)"
  tint="obsidian"
/>`,
  B8: `<ImageOverlayCard
  category="Kiến trúc sản phẩm"
  title="Thiết kế giao diện tối giản giúp tăng 34% tốc độ thao tác"
  imageUrl="/images/article-cover.jpg"
  metaPrimary="Minh Anh"
  metaSecondary="5 phút đọc"
  onClick={openArticle}
/>`,
  B9: `<InteractiveHoverCard
  badgeText="Phiên bản 2.4"
  title="Bộ xử lý truy vấn thời gian thực"
  description="Tự động tối ưu bộ nhớ đệm cho bảng dữ liệu lớn."
  mode="tilt-spotlight"
  specs={[
    { label: 'Độ trễ', value: '12 ms' },
    { label: 'Băng thông', value: '10 Gbps' },
  ]}
/>`,
  B10: `<NotificationCard
  unread
  category="mention"
  senderName="Hoàng Nam"
  title="Hoàng Nam đã nhắc đến bạn trong bình luận"
  message="Nhờ bạn kiểm tra lại bộ lọc ngày trên trang báo cáo doanh thu."
  timestamp="5 phút trước"
  onToggleRead={() => markAsRead('notif-1')}
/>`,

  // === NHÓM C: NAVIGATION ===
  C1: `<ResponsiveNavbar
  sticky
  brand={<span className="font-semibold">Prism App</span>}
  activeKey={currentRoute}
  items={[
    { key: 'home', label: 'Tổng quan', href: '/' },
    { key: 'orders', label: 'Đơn hàng', badge: 4, href: '/orders' },
    { key: 'settings', label: 'Cài đặt', href: '/settings' },
  ]}
  onNavigate={(key) => setCurrentRoute(key)}
/>`,
  C2: `<Sidebar
  activeKey={activeKey}
  onNavigate={(key) => setActiveKey(key)}
  sections={[
    {
      id: 'main',
      title: 'Quản lý',
      items: [
        { key: 'dashboard', label: 'Bảng điều khiển' },
        { key: 'customers', label: 'Khách hàng', badge: 28 },
      ],
    },
  ]}
/>`,
  C3: `<CollapsibleSidebar
  defaultCollapsed={false}
  activeKey={activeKey}
  sections={sidebarSections}
  onNavigate={(key) => setActiveKey(key)}
  renderHeader={(collapsed) => (
    <span className="font-semibold">{collapsed ? 'P' : 'Prism Workspace'}</span>
  )}
/>`,
  C4: `<BottomNavigation
  positioning="fixed"
  activeKey={activeTab}
  onNavigate={(key) => setActiveTab(key)}
  items={[
    { key: 'home', label: 'Trang chủ', icon: <Home className="h-4 w-4" /> },
    { key: 'create', label: 'Tạo mới', isPrimaryAction: true, icon: <Plus className="h-5 w-5" /> },
    { key: 'profile', label: 'Cá nhân', icon: <User className="h-4 w-4" /> },
  ]}
/>`,
  C5: `<Breadcrumb
  activeKey="detail"
  items={[
    { key: 'home', label: 'Trang chủ' },
    { key: 'orders', label: 'Đơn hàng' },
    { key: 'detail', label: 'Chi tiết #ORD-9041' },
  ]}
  onNavigate={(key) => navigateTo(key)}
/>`,
  C6: `<Tabs
  variant="underline"
  defaultValue="general"
  items={[
    { key: 'general', label: 'Thông tin chung', content: <GeneralPanel /> },
    { key: 'members', label: 'Thành viên', badge: 8, content: <MembersPanel /> },
    { key: 'billing', label: 'Thanh toán', content: <BillingPanel /> },
  ]}
/>`,
  C7: `<MegaMenu
  activeKey={activeKey}
  sections={megaMenuSections}
  onNavigate={(key) => setActiveKey(key)}
/>`,
  C8: `<DropdownNavigation
  label="Tài khoản"
  align="end"
  onNavigate={(key) => handleMenuAction(key)}
  groups={[
    {
      id: 'profile',
      title: 'Cá nhân',
      items: [
        { key: 'profile', label: 'Hồ sơ của tôi', shortcut: '⌘P' },
        { key: 'logout', label: 'Đăng xuất', danger: true },
      ],
    },
  ]}
/>`,
  C9: `<FloatingNavigation
  positioning="fixed"
  placement="bottom"
  activeKey={activeSection}
  onNavigate={(key) => setActiveSection(key)}
  items={[
    { key: 'features', label: 'Tính năng' },
    { key: 'pricing', label: 'Bảng giá' },
    { key: 'docs', label: 'Tài liệu' },
  ]}
/>`,

  // === NHÓM D: FORMS ===
  D1: `<InputField
  required
  label="Email công việc"
  placeholder="ten@congty.vn"
  clearable
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  onClear={() => setEmail('')}
  errorMessage={emailError}
/>`,
  D2: `<SearchBar
  placeholder="Tìm khách hàng hoặc mã đơn..."
  shortcutHint="⌘K"
  value={keyword}
  onValueChange={setKeyword}
  suggestions={[
    { id: '1', label: 'Đơn hàng #ORD-9041', category: 'Đơn hàng' },
    { id: '2', label: 'Nguyễn Minh Anh', category: 'Khách hàng' },
  ]}
/>`,
  D3: `<PasswordInput
  required
  showStrengthMeter
  label="Mật khẩu mới"
  placeholder="Nhập tối thiểu 8 ký tự"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>`,
  D4: `<SelectField
  label="Phòng ban phụ trách"
  searchable
  options={[
    { value: 'product', label: 'Sản phẩm' },
    { value: 'engineering', label: 'Kỹ thuật phần mềm' },
    { value: 'operations', label: 'Vận hành' },
  ]}
  value={department}
  onChange={(val) => setDepartment(String(val))}
/>`,
  D5: `<Checkbox
  checked={accepted}
  onChange={(e) => setAccepted(e.target.checked)}
  label="Tôi đồng ý với điều khoản bảo mật"
  description="Dữ liệu của bạn được mã hóa an toàn."
/>`,
  D6: `<RadioGroup
  name="plan"
  label="Chọn gói dịch vụ"
  variant="card"
  value={plan}
  onChange={setPlan}
  options={[
    { value: 'starter', label: 'Cơ bản', description: 'Miễn phí cho cá nhân' },
    { value: 'team', label: 'Đội nhóm', description: '490.000 ₫ / tháng' },
  ]}
/>`,
  D7: `<ToggleSwitch
  checked={emailAlert}
  onChange={setEmailAlert}
  label="Nhận thông báo qua Email"
  description="Gửi tóm tắt báo cáo vào 8:00 sáng mỗi ngày."
/>`,
  D8: `<DatePicker
  mode="range"
  label="Khoảng thời gian báo cáo"
  rangeValue={dateRange}
  onRangeChange={setDateRange}
/>`,
  D9: `<FileUpload
  label="Đính kèm tài liệu (PDF, PNG, JPG)"
  accept="image/png,image/jpeg,.pdf"
  multiple
  maxSizeMB={10}
  onFilesChange={(files) => setAttachments(files)}
/>`,
  D10: `<OtpInput
  length={6}
  label="Mã xác thực 6 chữ số"
  value={otp}
  onChange={setOtp}
  onComplete={(fullCode) => verifyOtpCode(fullCode)}
/>`,
  D11: `const form = useFormValidation({
  initialValues: { fullName: '', email: '' },
  schema: {
    fullName: { required: 'Vui lòng nhập họ tên.' },
    email: { required: 'Vui lòng nhập email.', email: 'Email không hợp lệ.' },
  },
});

return (
  <FormValidation
    errors={form.errors}
    onSubmit={(el, e) => form.handleSubmit(submitToApi, el)(e)}
  >
    <InputField
      label="Họ tên"
      value={form.values.fullName}
      errorMessage={form.errors.fullName}
      onChange={(e) => form.setFieldValue('fullName', e.target.value)}
      onBlur={() => form.handleFieldBlur('fullName')}
    />
    <PrimaryButton type="submit">Gửi biểu mẫu</PrimaryButton>
  </FormValidation>
);`,

  // === NHÓM E: DATA DISPLAY ===
  E1: `<DataTable
  columns={columns}
  data={rows}
  getRowId={(row) => row.id}
  searchable
  selectable
  isLoading={isLoading}
  errorMessage={errorMsg}
  onRetry={refetch}
  mobileLayout="stacked-cards"
/>`,
  E2: `<Pagination
  currentPage={page}
  totalPages={12}
  totalItems={120}
  pageSize={10}
  onPageChange={setPage}
/>`,
  E3: `<ProgressBar
  value={72}
  label="Dung lượng lưu trữ đã dùng"
  showPercentage
  intent="brand"
/>`,
  E4: `<CircularProgress
  value={86}
  size={96}
  autoColorByScore
  centerLabel="86%"
/>`,
  E5: `<StatisticsGrid
  variant="divided-band"
  columns={3}
  items={[
    { id: '1', label: 'Người dùng', value: 12840, badgeText: '+14%' },
    { id: '2', label: 'Tỷ lệ hài lòng', value: 99.4, decimals: 1, suffix: '%' },
    { id: '3', label: 'Thời gian phản hồi', value: 24, suffix: ' ms' },
  ]}
/>`,
  E6: `<Timeline
  layout="left"
  items={[
    { id: '1', timestamp: '09:00', title: 'Tạo đơn hàng', status: 'completed' },
    { id: '2', timestamp: '14:30', title: 'Đang vận chuyển', status: 'current' },
    { id: '3', timestamp: 'Dự kiến mai', title: 'Giao thành công', status: 'upcoming' },
  ]}
/>`,
  E7: `<ActivityFeed
  currentUserName="Minh Anh"
  items={activities}
  onAddComment={(text) => postNewComment(text)}
/>`,
  E8: `<AvatarGroup
  maxVisible={4}
  size="md"
  users={[
    { id: '1', name: 'Hoàng Nam', status: 'online' },
    { id: '2', name: 'Minh Anh', status: 'online' },
    { id: '3', name: 'Bảo Quốc', status: 'busy' },
  ]}
/>`,
  E9: `<div className="flex flex-wrap gap-2">
  <Badge intent="success">Hoàn thành</Badge>
  <Badge intent="warning">Sắp hết hạn</Badge>
  <Badge intent="error">Lỗi thanh toán</Badge>
  <Badge intent="pending">Chờ duyệt</Badge>
</div>`,
  E10: `<EmptyState
  title="Chưa có dự án nào"
  description="Tạo dự án đầu tiên để bắt đầu mời thành viên và theo dõi tiến độ."
  primaryAction={<PrimaryButton onClick={openCreateModal}>Tạo dự án mới</PrimaryButton>}
/>`,

  // === NHÓM F: FEEDBACK ===
  F1: `const toast = useToast();

<PrimaryButton
  onClick={() => toast.success('Đã lưu thay đổi', 'Dữ liệu đã được cập nhật.')}
>
  Hiện thông báo Toast
</PrimaryButton>`,
  F2: `<Alert intent="warning" title="Phiên đăng nhập sắp hết hạn" dismissible>
  Vui lòng lưu lại bản nháp trước khi tải lại trang.
</Alert>`,
  F3: `<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Chỉnh sửa thông tin dự án"
  description="Các thay đổi sẽ áp dụng ngay cho toàn bộ thành viên."
  footer={
    <div className="flex justify-end gap-2">
      <SecondaryButton onClick={() => setIsOpen(false)}>Hủy</SecondaryButton>
      <PrimaryButton onClick={saveProject}>Lưu lại</PrimaryButton>
    </div>
  }
>
  <InputField label="Tên dự án" defaultValue="Prism Redesign" />
</Modal>`,
  F4: `<ConfirmationDialog
  isOpen={confirmOpen}
  intent="danger"
  title="Xóa vĩnh viễn tài liệu này?"
  message="Tài liệu sau khi xóa sẽ không thể khôi phục."
  cancelLabel="Giữ lại"
  confirmLabel="Xác nhận xóa"
  onCancel={() => setConfirmOpen(false)}
  onConfirm={deleteDocument}
/>`,
  F5: `<Drawer
  isOpen={drawerOpen}
  onClose={() => setDrawerOpen(false)}
  placement="right"
  title="Chi tiết đơn hàng #ORD-9041"
>
  <OrderDetailContent />
</Drawer>`,
  F6: `<Tooltip content="Lưu bản nháp hiện tại" shortcut="⌘S">
  <SecondaryButton>Lưu nhanh</SecondaryButton>
</Tooltip>`,
  F7: `<Popover
  title="Tùy chỉnh hiển thị"
  trigger={<SecondaryButton>Cấu hình cột</SecondaryButton>}
>
  <div className="space-y-2 text-sm">Chọn các cột muốn hiển thị trên bảng.</div>
</Popover>`,
  F8: `<Skeleton preset="product-card" />`,
  F9: `<LoadingSpinner variant="ring" size="md" label="Đang tải dữ liệu..." />`,
  F10: `<ErrorState
  title="Không thể kết nối máy chủ"
  description="Vui lòng kiểm tra đường truyền mạng và thử lại."
  errorCode="ERR_NETWORK_503"
  onRetry={refetchData}
/>`,
  F11: `<SuccessState
  title="Thanh toán hoàn tất"
  description="Biên lai điện tử đã được gửi tới email của bạn."
  summaryItems={[
    { label: 'Mã giao dịch', value: '#TX-88291' },
    { label: 'Số tiền', value: '490.000 ₫' },
  ]}
  primaryAction={<PrimaryButton onClick={goDashboard}>Về trang chủ</PrimaryButton>}
/>`,

  // === NHÓM G: VISUAL & ANIMATION ===
  G1: `<GradientBackground preset="aurora-dark" withGrid>
  <h2 className="text-2xl font-semibold text-white">Tiêu đề nổi bật trên nền chuyển sắc</h2>
</GradientBackground>`,
  G2: `<AnimatedBorder preset="brand-cyan" hoverOnly>
  <div className="p-4">Thẻ có viền sáng chạy quanh khi di chuột vào</div>
</AnimatedBorder>`,
  G3: `<GlowEffect tone="brand" intensity="subtle">
  <PrimaryButton>Bắt đầu ngay</PrimaryButton>
</GlowEffect>`,
  G4: `<GlassSurface blur="xl" tint="adaptive">
  <p className="text-sm">Khung kính mờ tự thích ứng chế độ Sáng / Tối.</p>
</GlassSurface>`,
  G5: `<SpotlightEffect>
  <div className="space-y-1">
    <h4 className="font-semibold">Thẻ hiệu ứng ánh sáng theo trỏ chuột</h4>
    <p className="text-sm text-fg-secondary">Di chuột lên bề mặt thẻ để xem ánh sáng.</p>
  </div>
</SpotlightEffect>`,
  G6: `<ParallaxEffect mode="pointer" maxOffset={12}>
  <div className="p-4">Nội dung chuyển động chiều sâu 3 lớp theo góc chuột.</div>
</ParallaxEffect>`,
  G7: `<Marquee
  speedSeconds={22}
  pauseOnHover
  items={['React 19', 'TypeScript', 'Tailwind CSS', 'WAI-ARIA'].map((tag) => (
    <Badge key={tag} variant="outline">{tag}</Badge>
  ))}
/>`,
  G8: `<TextReveal
  as="h2"
  text="Giao diện tinh gọn giúp người dùng tập trung vào công việc."
  className="text-2xl font-semibold"
/>`,
  G9: `<TypewriterText
  prefix="Phù hợp cho:"
  words={['Trang quản trị SaaS', 'Cổng khách hàng', 'Ứng dụng nội bộ']}
/>`,
  G10: `<GlitchText
  text="SYSTEM READY"
  speed="normal"
  intensity="subtle"
  trigger="hover"
/>`,
  G11: `<HoverAnimation preset="lift">
  <div className="rounded-xl border border-edge-subtle bg-surface-1 p-5">
    Di chuột vào để thẻ nâng nhẹ lên.
  </div>
</HoverAnimation>`,
  G12: `<ScrollAnimation variant="fade-up" delayMs={80}>
  <div className="rounded-xl border border-edge-subtle bg-surface-1 p-5">
    Khối nội dung hiện mượt khi cuộn tới.
  </div>
</ScrollAnimation>`,

  // === NHÓM H: DASHBOARD ===
  H1: `<RevenueOverview
  totalRevenueLabel="12.24 tỷ ₫"
  growthBadge="+18.6%"
  data={[
    { label: 'T9', actual: 1940000000, target: 1850000000 },
    { label: 'T10', actual: 2120000000, target: 2000000000 },
    { label: 'T11', actual: 2480000000, target: 2300000000 },
  ]}
/>`,
  H2: `<SalesChart
  title="Doanh số theo kênh"
  labels={['T7', 'T8', 'T9', 'T10', 'T11', 'T12']}
  series={[
    { id: 'b2b', name: 'Khách doanh nghiệp', color: '#18181B', values: [42, 48, 51, 58, 63, 72] },
    { id: 'web', name: 'Đăng ký trực tuyến', color: '#3B82F6', values: [28, 31, 35, 39, 44, 50] },
  ]}
/>`,
  H3: `<CustomerAnalytics
  retentionRate="94.2%"
  segments={[
    { id: 'ent', label: 'Doanh nghiệp', count: 7820, color: '#18181B' },
    { id: 'pro', label: 'Đội nhóm Pro', count: 5940, color: '#3B82F6' },
  ]}
/>`,
  H4: `<RecentOrders
  orders={recentOrders}
  onSelectOrder={(order) => openOrderDrawer(order)}
/>`,
  H5: `<TopProducts
  products={[
    { id: '1', name: 'Gói Prism Enterprise', category: 'B2B', unitsSold: 142, revenue: 680000000, sharePercent: 48 },
    { id: '2', name: 'Gói Prism Team Pro', category: 'SaaS', unitsSold: 380, revenue: 390000000, sharePercent: 32 },
  ]}
/>`,
  H6: `<ActivityOverview
  liveSessions={128}
  hourlyBuckets={hourlyTraffic}
  recentEvents={systemEvents}
/>`,
  H7: `<CalendarWidget
  initialSelectedDate="2026-12-08"
  events={[
    { id: '1', date: '2026-12-08', timeRange: '14:00 – 15:00', title: 'Họp duyệt giao diện mới' },
  ]}
/>`,
  H8: `<QuickActions
  columns={2}
  actions={[
    { id: 'new-order', label: 'Tạo đơn hàng', description: 'Lập đơn mới', icon: <Plus className="h-4 w-4" />, onClick: createOrder },
    { id: 'export', label: 'Xuất báo cáo', description: 'Tải file CSV', icon: <Download className="h-4 w-4" />, onClick: exportCsv },
  ]}
/>`,
  H9: `<KpiCards
  items={[
    { id: 'rev', category: 'revenue', title: 'Tổng doanh thu', value: '2.480.000.000 ₫', changePercent: 18.4, trend: 'up' },
    { id: 'ord', category: 'orders', title: 'Tổng đơn hàng', value: '3,842', changePercent: 11.2, trend: 'up' },
  ]}
/>`,
  H10: `<FilterPanel
  values={filters}
  statusOptions={[
    { value: 'all', label: 'Tất cả trạng thái' },
    { value: 'paid', label: 'Đã thanh toán' },
  ]}
  onApply={setFilters}
  onReset={resetFilters}
/>`,
};

export function getComponentUsageExample(
  id: string,
  codeName: string,
  _group?: ComponentGroupKey,
): string {
  const importSymbol =
    id === 'A1'
      ? 'PrimaryButton, SecondaryButton, OutlineButton, GhostButton'
      : id === 'A8'
        ? 'ToggleButton, ToggleButtonGroup'
        : id === 'D11'
          ? 'FormValidation, useFormValidation, InputField, PrimaryButton'
          : id === 'F1'
            ? 'useToast, PrimaryButton'
            : codeName;

  const snippet = SPECIFIC_EXAMPLES[id] ?? `<${codeName} />`;
  return `import { ${importSymbol} } from '@/components';\n\n${snippet}`;
}
