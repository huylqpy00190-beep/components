import { useState } from 'react';
import {
  BellRing,
  CheckCircle2,
  Database,
  FilePlus2,
  RotateCcw,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import {
  GhostButton,
  OutlineButton,
  PrimaryButton,
  SecondaryButton,
  ToggleButtonGroup,
} from '@/components/buttons';
import { ProfileCard } from '@/components/cards';
import { Badge } from '@/components/data-display';
import { InputField, ToggleSwitch } from '@/components/forms';
import {
  Alert,
  ConfirmationDialog,
  Drawer,
  ErrorState,
  LoadingSpinner,
  Modal,
  Popover,
  Skeleton,
  SuccessState,
  Tooltip,
  useToast,
  type DrawerPlacement,
  type ToastPlacement,
} from '@/components/feedback';

export function FeedbackShowcase() {
  const toast = useToast();

  // Alert reset key
  const [alertResetKey, setAlertResetKey] = useState(0);

  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [projectName, setProjectName] = useState('Prism Design System v2');

  // Confirmation Dialog safety state
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [strictConfirmOpen, setStrictConfirmOpen] = useState(false);
  const [protectedClusterActive, setProtectedClusterActive] = useState(true);

  // Drawer state
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerPlacement, setDrawerPlacement] = useState<DrawerPlacement>('right');

  // Popover quick preferences state
  const [soundNotif, setSoundNotif] = useState(true);
  const [compactToast, setCompactToast] = useState(false);

  // Skeleton vs Loaded Real Content toggle
  const [showSkeleton, setShowSkeleton] = useState(true);
  const [overlayLoading, setOverlayLoading] = useState(false);
  const [retryingError, setRetryingError] = useState(false);

  const openDrawerWithPlacement = (dir: DrawerPlacement) => {
    setDrawerPlacement(dir);
    setDrawerOpen(true);
  };

  return (
    <div className="space-y-10">
      {/* 1. TOAST NOTIFICATION */}
      <section className="space-y-4 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-edge-subtle pb-4">
          <div>
            <h3 className="text-lg font-bold text-fg-primary">
              1. Toast Notification (Success · Error · Warning · Info)
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Tự động tạm dừng đếm ngược khi di chuột vào thẻ; giới hạn tối đa 4 thẻ xếp chồng để không che khuất nội dung.
            </p>
          </div>

          <ToggleButtonGroup
            size="sm"
            ariaLabel="Vị trí hiển thị Toast"
            value={toast.placement}
            onChange={(val) => toast.setPlacement(val as ToastPlacement)}
            options={[
              { value: 'bottom-right', label: 'Dưới Phải' },
              { value: 'top-right', label: 'Trên Phải' },
              { value: 'bottom-center', label: 'Dưới Giữa' },
            ]}
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <PrimaryButton
            size="sm"
            intent="success"
            onClick={() =>
              toast.success(
                'Đã lưu cấu hình thành công',
                'Mọi thay đổi đã được đồng bộ lên cụm máy chủ chính.',
              )
            }
          >
            Toast Success
          </PrimaryButton>

          <PrimaryButton
            size="sm"
            intent="danger"
            onClick={() =>
              toast.error(
                'Không thể xuất tệp báo cáo',
                'Máy chủ xử lý PDF đang quá tải (ERR_503).',
                {
                  label: 'Thử lại ngay',
                  onClick: () => toast.info('Đang xếp hàng xuất lại báo cáo...'),
                },
              )
            }
          >
            Toast Error (Có nút Thử lại)
          </PrimaryButton>

          <SecondaryButton
            size="sm"
            onClick={() =>
              toast.warning(
                'Phiên đăng nhập sắp hết hạn',
                'Phiên làm việc bảo mật sẽ tự khóa sau 5 phút nữa.',
              )
            }
          >
            Toast Warning
          </SecondaryButton>

          <OutlineButton
            size="sm"
            intent="brand"
            leftIcon={<BellRing className="h-3.5 w-3.5" />}
            onClick={() =>
              toast.info(
                'Bản cập nhật v2.4 đã sẵn sàng',
                'Di chuột giữ lên thẻ Toast này để tạm dừng tự động ẩn!',
              )
            }
          >
            Toast Info
          </OutlineButton>

          {toast.toasts.length > 0 && (
            <GhostButton size="sm" onClick={toast.clearToasts}>
              Đóng hết ({toast.toasts.length})
            </GhostButton>
          )}
        </div>
      </section>

      {/* 2. ALERT (4 INTENTS & 3 VARIANTS) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-fg-primary">
              2. Alert (Thông báo Ngữ cảnh Nội tuyến · Đóng Mượt mà)
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Hỗ trợ 3 phong cách (<code className="font-mono">subtle</code>, <code className="font-mono">left-accent</code>, <code className="font-mono">outline</code>) và đóng mượt bằng nút <strong>×</strong>.
            </p>
          </div>
          <GhostButton
            size="sm"
            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
            onClick={() => setAlertResetKey((k) => k + 1)}
          >
            Khôi phục Alerts
          </GhostButton>
        </div>

        <div key={alertResetKey} className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
          <Alert intent="info" variant="subtle" title="Mẹo tối ưu hiệu năng" dismissible>
            Sử dụng tải động <code className="font-mono">React.lazy</code> giúp giảm hơn 50% dung lượng tải trang đầu tiên.
          </Alert>

          <Alert intent="success" variant="left-accent" title="Chứng chỉ bảo mật hợp lệ" dismissible>
            Kết nối TLS 1.3 đã được kích hoạt tự động cho toàn bộ tên miền phụ.
          </Alert>

          <Alert intent="warning" variant="subtle" title="Sắp chạm ngưỡng băng thông" dismissible>
            Dự án đã sử dụng 88% hạn mức truyền tải dữ liệu của chu kỳ tháng này.
          </Alert>

          <Alert intent="error" variant="left-accent" title="Khóa Webhook đã hết hạn" dismissible>
            Vui lòng cấp lại khóa bí mật mới trong phần cài đặt để không gián đoạn sự kiện.
          </Alert>
        </div>
      </section>

      {/* 3. MODAL, 4. CONFIRMATION DIALOG & 5. DRAWER */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Modal & Confirmation Dialog */}
        <div className="space-y-4 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile lg:col-span-7">
          <div className="border-b border-edge-subtle pb-3">
            <h3 className="text-lg font-bold text-fg-primary">
              3 &amp; 4. Modal &amp; Confirmation Dialog (Focus Trap &amp; Chốt An toàn)
            </h3>
            <p className="text-xs text-fg-secondary">
              Quản lý chặt phím <kbd className="rounded bg-subtle px-1 font-mono">Tab</kbd>, <kbd className="rounded bg-subtle px-1 font-mono">Shift+Tab</kbd> và <kbd className="rounded bg-subtle px-1 font-mono">Esc</kbd>. Hành động xóa chỉ thực thi khi người dùng xác nhận rõ ràng.
            </p>
          </div>

          {/* Protected Resource Status Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-edge-subtle bg-subtle/55 p-3.5">
            <div className="flex items-center gap-2.5">
              <Database className="h-4.5 w-4.5 text-brand shrink-0" />
              <div className="text-xs">
                <span className="font-bold text-fg-primary">Cụm dữ liệu: VN-SGN-PROD</span>
                <div className="mt-0.5">
                  {protectedClusterActive ? (
                    <Badge size="sm" intent="active">
                      Đang hoạt động an toàn
                    </Badge>
                  ) : (
                    <Badge size="sm" intent="inactive">
                      Đã ngừng sau khi xác nhận xóa
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            {!protectedClusterActive && (
              <SecondaryButton
                size="sm"
                onClick={() => setProtectedClusterActive(true)}
              >
                Khôi phục cụm mẫu
              </SecondaryButton>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <PrimaryButton
              size="sm"
              leftIcon={<FilePlus2 className="h-4 w-4" />}
              onClick={() => setModalOpen(true)}
            >
              3. Mở Modal Biểu mẫu
            </PrimaryButton>

            <OutlineButton
              size="sm"
              intent="danger"
              disabled={!protectedClusterActive}
              leftIcon={<Trash2 className="h-4 w-4" />}
              onClick={() => setConfirmOpen(true)}
            >
              4A. Mở Confirm Dialog Chuẩn
            </OutlineButton>

            <SecondaryButton
              size="sm"
              disabled={!protectedClusterActive}
              onClick={() => setStrictConfirmOpen(true)}
            >
              4B. Confirm Yêu cầu Gõ "XOA"
            </SecondaryButton>
          </div>
        </div>

        {/* 5. Drawer 4 Placements */}
        <div className="space-y-4 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile lg:col-span-5">
          <div className="border-b border-edge-subtle pb-3">
            <h3 className="text-lg font-bold text-fg-primary">
              5. Drawer (Ngăn Trượt 4 Cạnh Màn hình)
            </h3>
            <p className="text-xs text-fg-secondary">
              Chuyển động GPU mượt mà; chế độ Bottom tự hiển thị thanh nắm tối ưu cho thao tác di động.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <SecondaryButton size="sm" onClick={() => openDrawerWithPlacement('right')}>
              Trượt từ Cạnh Phải
            </SecondaryButton>
            <SecondaryButton size="sm" onClick={() => openDrawerWithPlacement('left')}>
              Trượt từ Cạnh Trái
            </SecondaryButton>
            <SecondaryButton size="sm" onClick={() => openDrawerWithPlacement('bottom')}>
              Bottom Sheet (Mobile)
            </SecondaryButton>
            <SecondaryButton size="sm" onClick={() => openDrawerWithPlacement('top')}>
              Trượt từ Cạnh Trên
            </SecondaryButton>
          </div>
        </div>
      </section>

      {/* Modal Instance */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Cập nhật Thông tin Dự án"
        description="Nhấn phím Tab để kiểm chứng tiêu điểm bàn phím luôn được giữ an toàn bên trong Modal."
        footer={
          <>
            <SecondaryButton size="sm" onClick={() => setModalOpen(false)}>
              Đóng
            </SecondaryButton>
            <PrimaryButton
              size="sm"
              onClick={() => {
                setModalOpen(false);
                toast.success('Đã cập nhật dự án', `Tên mới: ${projectName}`);
              }}
            >
              Lưu thay đổi
            </PrimaryButton>
          </>
        }
      >
        <div className="space-y-4">
          <InputField
            label="Tên dự án hiển thị"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
          />
          <Alert intent="info" variant="subtle">
            Nhấn phím <kbd className="font-mono font-bold">Esc</kbd> hoặc click ra vùng tối bên ngoài để đóng nhanh hộp thoại.
          </Alert>
        </div>
      </Modal>

      {/* Standard Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={confirmOpen}
        intent="danger"
        title="Xác nhận ngừng cụm dữ liệu?"
        message="Cụm dữ liệu VN-SGN-PROD sẽ tạm dừng tiếp nhận kết nối mới. Nếu bạn bấm Hủy bỏ hoặc nhấn phím Esc, cụm dữ liệu vẫn hoạt động bình thường."
        cancelLabel="Giữ nguyên (An toàn)"
        confirmLabel="Xác nhận ngừng cụm"
        onCancel={() => {
          setConfirmOpen(false);
          toast.info('Đã hủy thao tác', 'Cụm dữ liệu vẫn được giữ nguyên an toàn.');
        }}
        onConfirm={async () => {
          await new Promise((r) => window.setTimeout(r, 600));
          setProtectedClusterActive(false);
          setConfirmOpen(false);
          toast.warning('Đã ngừng cụm VN-SGN-PROD', 'Bạn có thể khôi phục lại bất kỳ lúc nào.');
        }}
      />

      {/* Strict Typing Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={strictConfirmOpen}
        intent="danger"
        requireConfirmText="XOA"
        title="Xác nhận bảo vệ 2 lớp"
        message="Đối với thao tác cực kỳ nhạy cảm, nút Xác nhận chỉ được mở khóa khi người dùng chủ động nhập đúng từ khóa bên dưới."
        cancelLabel="Hủy bỏ"
        confirmLabel="Thực thi xóa"
        onCancel={() => setStrictConfirmOpen(false)}
        onConfirm={async () => {
          await new Promise((r) => window.setTimeout(r, 600));
          setProtectedClusterActive(false);
          setStrictConfirmOpen(false);
          toast.warning('Đã thực thi sau xác nhận 2 lớp');
        }}
      />

      {/* Drawer Instance */}
      <Drawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        placement={drawerPlacement}
        title={`Ngăn chi tiết (Hướng: ${drawerPlacement.toUpperCase()})`}
        description="Tự động khóa cuộn trang nền và trả lại focus về nút kích hoạt sau khi đóng."
        footer={
          <>
            <SecondaryButton size="sm" onClick={() => setDrawerOpen(false)}>
              Đóng ngăn
            </SecondaryButton>
            <PrimaryButton
              size="sm"
              onClick={() => {
                setDrawerOpen(false);
                toast.success('Đã áp dụng thiết lập từ Drawer');
              }}
            >
              Áp dụng
            </PrimaryButton>
          </>
        }
      >
        <div className="space-y-4">
          <p className="text-xs sm:text-sm text-fg-secondary leading-relaxed">
            Drawer đặc biệt phù hợp để hiển thị bộ lọc nâng cao, giỏ hàng hoặc chi tiết bản ghi dài mà không che khuất toàn bộ ngữ cảnh như trang mới.
          </p>
          <ToggleSwitch
            variant="card"
            checked={soundNotif}
            onChange={setSoundNotif}
            label="Đồng bộ thông báo thời gian thực"
            description="Nhận cập nhật ngay khi đồng nghiệp thay đổi trạng thái bản ghi."
          />
        </div>
      </Drawer>

      {/* 6. TOOLTIP, 7. POPOVER & 9. LOADING SPINNER */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="space-y-4 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile lg:col-span-6">
          <div className="border-b border-edge-subtle pb-3">
            <h3 className="text-lg font-bold text-fg-primary">
              6 &amp; 7. Tooltip (4 Hướng) &amp; Interactive Popover
            </h3>
            <p className="text-xs text-fg-secondary">
              Di chuột hoặc dùng phím Tab vào các nút để hiện Tooltip; nhấn nút Tùy chỉnh để mở Popover tương tác.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Tooltip content="Lưu bản nháp nhanh" shortcut="⌘S" placement="top">
              <SecondaryButton size="sm">Tooltip Trên</SecondaryButton>
            </Tooltip>

            <Tooltip content="Mở tìm kiếm toàn cục" shortcut="⌘K" placement="bottom">
              <SecondaryButton size="sm">Tooltip Dưới</SecondaryButton>
            </Tooltip>

            <Tooltip content="Gợi ý hướng bên phải" placement="right">
              <SecondaryButton size="sm">Tooltip Phải</SecondaryButton>
            </Tooltip>

            <Popover
              title="Cấu hình Thông báo Nhanh"
              showCloseButton
              align="start"
              trigger={
                <PrimaryButton
                  size="sm"
                  leftIcon={<SlidersHorizontal className="h-3.5 w-3.5" />}
                >
                  7. Mở Popover
                </PrimaryButton>
              }
            >
              <div className="space-y-3">
                <ToggleSwitch
                  size="sm"
                  checked={soundNotif}
                  onChange={setSoundNotif}
                  label="Âm thanh phản hồi"
                />
                <ToggleSwitch
                  size="sm"
                  checked={compactToast}
                  onChange={setCompactToast}
                  label="Thu gọn thẻ thông báo"
                />
              </div>
            </Popover>
          </div>
        </section>

        {/* 9. Loading Spinner */}
        <section className="space-y-4 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile lg:col-span-6">
          <div className="flex items-center justify-between border-b border-edge-subtle pb-3">
            <div>
              <h3 className="text-lg font-bold text-fg-primary">
                9. Loading Spinner (3 Kiểu Chuyển động &amp; Overlay)
              </h3>
              <p className="text-xs text-fg-secondary">
                Biến thể Ring SVG · Rhythm Dots · Orbital Pulse chuẩn <code className="font-mono">role="status"</code>.
              </p>
            </div>
            <SecondaryButton
              size="sm"
              onClick={() => {
                setOverlayLoading(true);
                window.setTimeout(() => setOverlayLoading(false), 1200);
              }}
            >
              Thử phủ Overlay
            </SecondaryButton>
          </div>

          <div className="relative flex flex-wrap items-center justify-around gap-4 rounded-[12px] border border-edge-subtle bg-subtle/50 p-4">
            <LoadingSpinner variant="ring" size="md" label="Ring SVG" />
            <LoadingSpinner variant="dots" size="md" intent="brand" label="Rhythm Dots" />
            <LoadingSpinner variant="orbital" size="md" intent="success" label="Orbital" />

            {overlayLoading && (
              <LoadingSpinner
                overlay
                variant="ring"
                size="md"
                label="Đang đồng bộ vùng dữ liệu..."
              />
            )}
          </div>
        </section>
      </div>

      {/* 8. SKELETON LOADING (1:1 CONTENT STRUCTURE MATCH) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-fg-primary">
              8. Skeleton Loading (Khớp Cấu trúc Nội dung Thực tế 1:1)
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Chuyển công tắc bên phải để so sánh trực tiếp khung Skeleton đang tải và dữ liệu thật sau khi hoàn tất.
            </p>
          </div>

          <ToggleButtonGroup
            size="sm"
            ariaLabel="Chế độ xem Skeleton"
            value={showSkeleton ? 'skeleton' : 'loaded'}
            onChange={(val) => setShowSkeleton(val === 'skeleton')}
            options={[
              { value: 'skeleton', label: 'Đang tải (Skeleton)' },
              { value: 'loaded', label: 'Nội dung thực tế' },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {showSkeleton ? (
            <>
              <Skeleton preset="profile-card" />
              <Skeleton preset="table-rows" lines={4} />
            </>
          ) : (
            <>
              <ProfileCard
                name="Nguyễn Minh Anh"
                role="Design Systems Lead · Prism Craft"
                status="online"
                verified
                bio="Khung Skeleton giữ đúng chiều cao và phân bố khối giúp giao diện không bị giật khi dữ liệu tải xong."
                stats={[
                  { label: 'Components', value: 59 },
                  { label: 'Tokens', value: 42 },
                  { label: 'Uptime', value: '99.9%' },
                ]}
              />
              <div className="divide-y divide-edge-subtle rounded-[16px] border border-edge-subtle bg-surface-1">
                {[
                  { name: 'Xác thực OAuth 2.1', region: 'VN-SGN', state: 'Active' },
                  { name: 'Cổng thanh toán QR', region: 'VN-HAN', state: 'Active' },
                  { name: 'Lưu trữ đối tượng S3', region: 'SG-SIN', state: 'Active' },
                  { name: 'Hàng đợi thông báo đẩy', region: 'VN-SGN', state: 'Active' },
                ].map((row) => (
                  <div
                    key={row.name}
                    className="flex items-center justify-between gap-4 px-4 py-3.5 text-xs sm:text-sm"
                  >
                    <span className="font-semibold text-fg-primary">{row.name}</span>
                    <code className="hidden sm:block font-mono text-xs text-fg-tertiary">
                      {row.region}
                    </code>
                    <Badge size="sm" intent="active">
                      {row.state}
                    </Badge>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* 10. ERROR STATE & 11. SUCCESS STATE */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="flex items-baseline justify-between">
            <h3 className="text-lg font-bold text-fg-primary">10. Error State</h3>
            <code className="text-xs font-mono text-brand">F10 · ErrorState</code>
          </div>

          <ErrorState
            compact
            errorCode="ERR_TIMEOUT_504"
            title="Không thể đồng bộ báo cáo tài chính"
            description="Kết nối tới dịch vụ tổng hợp dữ liệu phản hồi chậm hơn dự kiến. Vui lòng thử lại hoặc sao chép mã chẩn đoán gửi bộ phận kỹ thuật."
            technicalDetails={`Timestamp: 2026-12-08T14:19:49+07:00\nEndpoint: /api/v2/reports/consolidated\nTrace-ID: prism-req-98a41f2c`}
            isRetrying={retryingError}
            onRetry={async () => {
              setRetryingError(true);
              await new Promise((r) => window.setTimeout(r, 850));
              setRetryingError(false);
              toast.success('Đã khôi phục kết nối máy chủ báo cáo!');
            }}
            onBack={() => toast.info('Quay lại trang tổng quan')}
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-baseline justify-between">
            <h3 className="text-lg font-bold text-fg-primary">11. Success State</h3>
            <code className="text-xs font-mono text-brand">F11 · SuccessState</code>
          </div>

          <SuccessState
            compact
            title="Khởi tạo cụm máy chủ hoàn tất!"
            description="Toàn bộ chứng chỉ SSL và tường lửa bảo vệ đã được kích hoạt tự động."
            summaryItems={[
              { label: 'Mã tham chiếu', value: 'DEP-2026-8941', copyable: true },
              { label: 'Vùng triển khai', value: 'VN-SGN-01 (TP.HCM)' },
              { label: 'Thời gian hoàn tất', value: '1.42 giây' },
            ]}
            primaryAction={
              <PrimaryButton
                size="sm"
                leftIcon={<CheckCircle2 className="h-4 w-4" />}
                onClick={() => toast.success('Đang mở bảng điều khiển cụm máy chủ...')}
              >
                Mở Bảng điều khiển
              </PrimaryButton>
            }
            secondaryAction={
              <SecondaryButton
                size="sm"
                onClick={() => toast.info('Đã tải biên lai cấu hình JSON')}
              >
                Tải cấu hình
              </SecondaryButton>
            }
          />
        </div>
      </section>
    </div>
  );
}
