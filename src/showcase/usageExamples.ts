import type { ComponentGroupKey } from '@/registry/componentRegistry';

/**
 * Kho ví dụ mã nguồn JSX thực tế cho toàn bộ 81 UI Components (A -> H),
 * phục vụ tính năng "Xem ví dụ sử dụng & Sao chép JSX" trên trang Component Showcase.
 */
const SPECIFIC_EXAMPLES: Record<string, string> = {
  A1: `<div className="flex gap-2">
  <PrimaryButton shortcut="⌘S">Lưu thay đổi</PrimaryButton>
  <SecondaryButton>Bộ lọc</SecondaryButton>
  <OutlineButton intent="brand">Xuất PDF</OutlineButton>
  <GhostButton>Hủy</GhostButton>
</div>`,
  A2: `<GradientButton preset="brand" shape="pill">
  Khởi tạo bằng AI
</GradientButton>`,
  A3: `<IconButton
  aria-label="Thông báo"
  tooltipLabel="5 thông báo mới"
  badgeCount={5}
  shape="circle"
  icon={<Bell className="h-4 w-4" />}
/>`,
  A4: `<AnimatedButton animation="slide-reveal" hoverLabel="Gửi ngay">
  Liên hệ tư vấn
</AnimatedButton>`,
  A5: `<LoadingButton
  loadingMode="progress-bar"
  loadingText="Đang lưu..."
  successText="Hoàn tất!"
  onAsyncClick={saveToApi}
>
  Xác nhận lưu
</LoadingButton>`,
  A6: `<FloatingActionButton
  aria-label="Tạo mới"
  positioning="fixed"
  placement="bottom-right"
  actions={[{ id: 'doc', label: 'Tài liệu mới', icon: <Plus />, onClick: createDoc }]}
/>`,
  A7: `<MagneticButton variant="obsidian" strength={0.32}>
  Khám phá không gian 3D
</MagneticButton>`,
  A8: `<ToggleButton defaultPressed activeLabel="Đã gắn sao" count={129}>
  Gắn sao
</ToggleButton>`,
  B1: `<ProductCard
  title={product.name}
  imageUrl={product.thumbnail}
  price={6490000}
  salePrice={4990000}
  statusBadge="Bán chạy"
  onAction={() => addToCart(product.id)}
/>`,
  B3: `<StatisticsCard
  title="Doanh thu tháng"
  value="1.48 tỷ ₫"
  changePercent={18.4}
  trend="up"
  sparklineData={[42, 48, 57, 63, 74, 86]}
/>`,
  B4: `<DashboardCard
  title="Hiệu suất máy chủ"
  isLoading={isFetching}
  isEmpty={nodes.length === 0}
  onRefresh={refetch}
>
  <ServerList items={nodes} />
</DashboardCard>`,
  C1: `<ResponsiveNavbar
  sticky
  brand={<Logo />}
  items={navItems}
  activeKey={currentPath}
  onNavigate={(_key, item) => item.href && navigate(item.href)}
/>`,
  C3: `<CollapsibleSidebar
  sections={sidebarSections}
  activeKey={currentPath}
  defaultCollapsed={false}
  onNavigate={(_key, item) => item.href && navigate(item.href)}
/>`,
  C6: `<Tabs
  variant="pills"
  defaultValue="overview"
  items={[
    { key: 'overview', label: 'Tổng quan', content: <OverviewPane /> },
    { key: 'logs', label: 'Nhật ký', badge: 12, content: <LogsPane /> },
  ]}
/>`,
  D1: `<InputField
  required
  label="Email công việc"
  placeholder="ten@congty.vn"
  clearable
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  errorMessage={errors.email}
/>`,
  D3: `<PasswordInput
  required
  showStrengthMeter
  label="Mật khẩu mới"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
/>`,
  D4: `<SelectField
  multiple
  searchable
  label="Chuyên môn kỹ thuật"
  options={skillOptions}
  value={selectedSkills}
  onChange={(next) => setSelectedSkills(next as string[])}
/>`,
  D11: `const form = useFormValidation({ initialValues, schema });
return (
  <FormValidation
    errors={form.errors}
    onSubmit={(el, e) => form.handleSubmit(submitApi, el)(e)}
  >
    {/* Các trường InputField, PasswordInput, SelectField... */}
  </FormValidation>
);`,
  E1: `<DataTable
  columns={columns}
  data={rows}
  getRowId={(row) => row.id}
  selectable
  isLoading={isLoading}
  errorMessage={error?.message ?? null}
  onRetry={refetch}
  mobileLayout="stacked-cards"
/>`,
  E9: `<div className="flex gap-2">
  <Badge intent="success">Success</Badge>
  <Badge intent="warning">Warning</Badge>
  <Badge intent="error">Error</Badge>
  <Badge intent="info">Info</Badge>
  <Badge intent="pending">Pending</Badge>
  <Badge intent="active">Active</Badge>
  <Badge intent="inactive">Inactive</Badge>
</div>`,
  F1: `const toast = useToast();
toast.success('Đã lưu dữ liệu', 'Thay đổi đã được đồng bộ an toàn.');`,
  F3: `<Modal
  isOpen={open}
  onClose={() => setOpen(false)}
  title="Cập nhật hồ sơ"
  footer={<PrimaryButton onClick={handleSave}>Lưu</PrimaryButton>}
>
  <ProfileForm />
</Modal>`,
  F4: `<ConfirmationDialog
  isOpen={confirmOpen}
  intent="danger"
  title="Xác nhận xóa bản ghi?"
  message="Hành động này chỉ thực thi khi bạn bấm nút Xác nhận."
  onCancel={() => setConfirmOpen(false)}
  onConfirm={handleDelete}
/>`,
  G10: `<GlitchText
  text="PRISM ENGINE v2.4"
  speed="normal"
  intensity="subtle"
  trigger="periodic"
/>`,
  H1: `<RevenueOverview
  totalRevenueLabel="12.24 tỷ ₫"
  growthBadge="+18.6%"
  data={revenueSeries}
  isLoading={isLoading}
  errorMessage={errorMsg}
  onRetry={refetch}
/>`,
  H9: `<KpiCards
  items={kpiMetrics}
  isLoading={isLoading}
  errorMessage={errorMsg}
/>`,
  H10: `<FilterPanel
  values={filters}
  statusOptions={statusOptions}
  onApply={setFilters}
  onReset={resetFilters}
/>`,
};

const GROUP_FALLBACK_PROP_HINT: Record<ComponentGroupKey, string> = {
  A: 'size="md" onClick={handleAction}',
  B: 'title="Tiêu đề thẻ" description="Mô tả ngắn gọn"',
  C: 'items={navItems} activeKey={currentKey} onNavigate={handleNavigate}',
  D: 'label="Nhãn trường" value={value} onChange={handleChange}',
  E: 'items={dataItems}',
  F: 'title="Thông báo hệ thống"',
  G: 'className="p-6"',
  H: 'isLoading={isLoading} errorMessage={errorMsg} onRetry={refetch}',
};

export function getComponentUsageExample(
  id: string,
  codeName: string,
  group: ComponentGroupKey,
): string {
  const custom = SPECIFIC_EXAMPLES[id];
  if (custom) {
    return `import { ${codeName} } from '@/components';\n\n${custom}`;
  }
  return `import { ${codeName} } from '@/components';\n\n<${codeName} ${GROUP_FALLBACK_PROP_HINT[group]} />`;
}
