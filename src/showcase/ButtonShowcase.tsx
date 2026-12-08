import { useState } from 'react';
import {
  ArrowRight,
  Bell,
  Bold,
  Bookmark,
  Check,
  Compass,
  Download,
  FilePlus2,
  Filter,
  Heart,
  Italic,
  LayoutGrid,
  List,
  MessageSquarePlus,
  Mic,
  MicOff,
  Plus,
  Rocket,
  Save,
  Send,
  Settings,
  Share2,
  Sparkles,
  Star,
  Trash2,
  Underline,
  Upload,
  UserPlus,
  Wand2,
  Zap,
} from 'lucide-react';
import {
  AnimatedButton,
  FloatingActionButton,
  GhostButton,
  GradientButton,
  IconButton,
  LoadingButton,
  MagneticButton,
  OutlineButton,
  PrimaryButton,
  SecondaryButton,
  ToggleButton,
  ToggleButtonGroup,
  type AsyncButtonStatus,
  type ButtonSize,
} from '@/components/buttons';

type GlobalStateSimulation = 'normal' | 'loading' | 'disabled';

export function ButtonShowcase() {
  const [previewSize, setPreviewSize] = useState<ButtonSize>('md');
  const [simState, setSimState] = useState<GlobalStateSimulation>('normal');

  // Interactive demo states
  const [notifCount, setNotifCount] = useState(5);
  const [liked, setLiked] = useState(false);
  const [starred, setStarred] = useState(true);
  const [muted, setMuted] = useState(false);
  const [viewMode, setViewMode] = useState<string>('grid');
  const [textFormats, setTextFormats] = useState<string[]>(['bold']);
  const [lastActionLog, setLastActionLog] = useState<string>(
    'Sẵn sàng — Hãy nhấn thử các nút để kiểm tra phản hồi tương tác thực tế.',
  );

  // Progress bar loading button simulation
  const [uploadStatus, setUploadStatus] = useState<AsyncButtonStatus>('idle');
  const [uploadProgress, setUploadProgress] = useState<number>(0);

  const forceLoading = simState === 'loading';
  const forceDisabled = simState === 'disabled';

  const triggerSimulatedUpload = () => {
    if (uploadStatus === 'loading') return;
    setUploadStatus('loading');
    setUploadProgress(12);
    setLastActionLog('Đang tải gói tài nguyên lên máy chủ...');

    const step1 = window.setTimeout(() => setUploadProgress(48), 420);
    const step2 = window.setTimeout(() => setUploadProgress(84), 880);
    const step3 = window.setTimeout(() => {
      setUploadProgress(100);
      setUploadStatus('success');
      setLastActionLog('Tải lên hoàn tất 100% — Đã chuyển sang trạng thái Success!');
    }, 1350);
    const step4 = window.setTimeout(() => {
      setUploadStatus('idle');
      setUploadProgress(0);
    }, 3100);

    return () => {
      window.clearTimeout(step1);
      window.clearTimeout(step2);
      window.clearTimeout(step3);
      window.clearTimeout(step4);
    };
  };

  return (
    <div className="space-y-8">
      {/* Live Interactive Inspector Bar */}
      <section className="rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-4 sm:p-5 shadow-raised">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand">
              <Sparkles className="h-3.5 w-3.5" />
              Interactive Playground · 11 Mẫu Button Riêng Biệt
            </span>
            <p className="text-xs sm:text-sm text-fg-secondary" aria-live="polite">
              Nhật ký tương tác: <strong className="text-fg-primary">{lastActionLog}</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-fg-tertiary">Kích thước:</span>
              <ToggleButtonGroup
                size="sm"
                ariaLabel="Chọn kích thước hiển thị"
                value={previewSize}
                onChange={(val) => setPreviewSize(val as ButtonSize)}
                options={[
                  { value: 'sm', label: 'Small' },
                  { value: 'md', label: 'Medium' },
                  { value: 'lg', label: 'Large' },
                ]}
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-fg-tertiary">Trạng thái:</span>
              <ToggleButtonGroup
                size="sm"
                ariaLabel="Giả lập trạng thái toàn cục"
                value={simState}
                onChange={(val) => setSimState(val as GlobalStateSimulation)}
                options={[
                  { value: 'normal', label: 'Mặc định' },
                  { value: 'loading', label: 'Loading' },
                  { value: 'disabled', label: 'Disabled' },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 1 - 4. Primary, Secondary, Outline, Ghost */}
      <section className="rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile space-y-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between border-b border-edge-subtle pb-4">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-fg-primary">
              1–4. Bộ Tứ Nền Tảng: Primary · Secondary · Outline · Ghost
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Mỗi biến thể sở hữu cấu trúc hình học riêng: Vát khối 3D (Primary 10px) · Thẻ nâng mềm có khung icon (Secondary 12px) · Khung viền quét đáy (Outline 8px) · Nền nhung bung từ tâm (Ghost 8px).
            </p>
          </div>
          <code className="text-xs font-mono text-brand shrink-0">A1 · BaseButton</code>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="flex flex-col justify-between gap-3 rounded-[var(--ds-radius-lg)] border border-edge-subtle bg-subtle/60 p-4">
            <span className="text-xs font-mono text-fg-tertiary">1. PrimaryButton (3D Bevel)</span>
            <div className="flex flex-wrap items-center gap-2.5">
              <PrimaryButton
                size={previewSize}
                isLoading={forceLoading}
                disabled={forceDisabled}
                leftIcon={<Save className="h-4 w-4" />}
                shortcut="⌘S"
                onClick={() => setLastActionLog('Đã nhấn PrimaryButton (Lưu thay đổi ⌘S)')}
              >
                Lưu dự án
              </PrimaryButton>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-[var(--ds-radius-lg)] border border-edge-subtle bg-subtle/60 p-4">
            <span className="text-xs font-mono text-fg-tertiary">2. SecondaryButton (Framed Icon)</span>
            <div className="flex flex-wrap items-center gap-2.5">
              <SecondaryButton
                size={previewSize}
                isLoading={forceLoading}
                disabled={forceDisabled}
                leftIcon={<Filter className="h-3.5 w-3.5 text-brand" />}
                onClick={() => setLastActionLog('Đã nhấn SecondaryButton (Mở bộ lọc nâng cao)')}
              >
                Bộ lọc dữ liệu
              </SecondaryButton>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-[var(--ds-radius-lg)] border border-edge-subtle bg-subtle/60 p-4">
            <span className="text-xs font-mono text-fg-tertiary">3. OutlineButton (Bottom Sweep)</span>
            <div className="flex flex-wrap items-center gap-2.5">
              <OutlineButton
                size={previewSize}
                isLoading={forceLoading}
                disabled={forceDisabled}
                rightIcon={<Download className="h-4 w-4" />}
                onClick={() => setLastActionLog('Đã nhấn OutlineButton (Xuất báo cáo PDF)')}
              >
                Xuất báo cáo
              </OutlineButton>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-[var(--ds-radius-lg)] border border-edge-subtle bg-subtle/60 p-4">
            <span className="text-xs font-mono text-fg-tertiary">4. GhostButton (Center Bloom)</span>
            <div className="flex flex-wrap items-center gap-2.5">
              <GhostButton
                size={previewSize}
                isLoading={forceLoading}
                disabled={forceDisabled}
                leftIcon={<Share2 className="h-4 w-4" />}
                onClick={() => setLastActionLog('Đã nhấn GhostButton (Chia sẻ liên kết nhanh)')}
              >
                Chia sẻ nhanh
              </GhostButton>
            </div>
          </div>
        </div>

        {/* Semantic Intents & Responsive Full-Width Mobile Bar */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <span className="text-xs font-medium text-fg-tertiary mr-1">Ngữ nghĩa & Kích thước:</span>
          <PrimaryButton size="sm" intent="success" leftIcon={<Check className="h-3.5 w-3.5" />} isLoading={forceLoading} disabled={forceDisabled}>
            Phê duyệt (SM)
          </PrimaryButton>
          <OutlineButton size="md" intent="danger" leftIcon={<Trash2 className="h-4 w-4" />} isLoading={forceLoading} disabled={forceDisabled}>
            Thu hồi quyền (MD)
          </OutlineButton>
          <PrimaryButton size="lg" intent="neutral" rightIcon={<ArrowRight className="h-4 w-4" />} isLoading={forceLoading} disabled={forceDisabled}>
            Tiếp tục quy trình (LG)
          </PrimaryButton>
        </div>
      </section>

      {/* 5. Gradient Button & 6. Icon Button */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile space-y-4 lg:col-span-7">
          <div className="flex items-baseline justify-between border-b border-edge-subtle pb-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-fg-primary">
                5. Gradient Button (Capsule & Squircle)
              </h3>
              <p className="text-xs text-fg-secondary">
                Chuyển sắc đa điểm kết hợp viền kính sáng 1px và tia phản quang lướt chéo khi hover.
              </p>
            </div>
            <code className="text-xs font-mono text-brand">A2 · GradientButton</code>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <GradientButton
              preset="brand"
              shape="pill"
              size={previewSize}
              isLoading={forceLoading}
              disabled={forceDisabled}
              leftIcon={<Wand2 className="h-4 w-4" />}
              onClick={() => setLastActionLog('Kích hoạt AI Trợ lý với GradientButton (Brand Pill)')}
            >
              Khởi tạo bằng AI
            </GradientButton>

            <GradientButton
              preset="sunset"
              shape="squircle"
              size={previewSize}
              isLoading={forceLoading}
              disabled={forceDisabled}
              leftIcon={<Rocket className="h-4 w-4" />}
              onClick={() => setLastActionLog('Nâng cấp gói Pro với GradientButton (Sunset Squircle)')}
            >
              Nâng cấp Pro
            </GradientButton>

            <GradientButton
              preset="ocean"
              shape="pill"
              size={previewSize}
              isLoading={forceLoading}
              disabled={forceDisabled}
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => setLastActionLog('Khám phá dữ liệu với GradientButton (Ocean)')}
            >
              Khám phá ngay
            </GradientButton>

            <GradientButton
              preset="aurora"
              shape="squircle"
              size={previewSize}
              isLoading={forceLoading}
              disabled={forceDisabled}
              leftIcon={<Sparkles className="h-4 w-4" />}
            >
              Aurora Dark
            </GradientButton>
          </div>
        </section>

        <section className="rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile space-y-4 lg:col-span-5">
          <div className="flex items-baseline justify-between border-b border-edge-subtle pb-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-fg-primary">
                6. Icon Button (Đa Hình học & Badge)
              </h3>
              <p className="text-xs text-fg-secondary">
                Hỗ trợ Circle, Squircle, Sharp, Tooltip gợi ý và vùng chạm &gt;= 44px trên Mobile.
              </p>
            </div>
            <code className="text-xs font-mono text-brand">A3 · IconButton</code>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <IconButton
              aria-label="Thông báo hệ thống"
              tooltipLabel="Thông báo (+1 khi bấm)"
              shape="circle"
              variant="surface"
              size={previewSize}
              badgeCount={notifCount}
              isLoading={forceLoading}
              disabled={forceDisabled}
              icon={<Bell className="h-4 w-4" />}
              onClick={() => {
                setNotifCount((c) => c + 1);
                setLastActionLog(`IconButton Thông báo: bộ đếm tăng lên ${notifCount + 1}`);
              }}
            />

            <IconButton
              aria-label="Cài đặt không gian làm việc"
              tooltipLabel="Cài đặt nhanh"
              shape="squircle"
              variant="outline"
              intent="brand"
              size={previewSize}
              statusDot
              isLoading={forceLoading}
              disabled={forceDisabled}
              icon={<Settings className="h-4 w-4" />}
              onClick={() => setLastActionLog('Đã mở Cài đặt qua IconButton (Squircle)')}
            />

            <IconButton
              aria-label="Phát hành nhanh"
              tooltipLabel="Triển khai tức thì"
              shape="circle"
              variant="solid"
              intent="brand"
              size={previewSize}
              isLoading={forceLoading}
              disabled={forceDisabled}
              icon={<Zap className="h-4 w-4" />}
              onClick={() => setLastActionLog('Đã kích hoạt Triển khai nhanh (Solid Circle)')}
            />

            <IconButton
              aria-label="Xóa mục đang chọn"
              tooltipLabel="Xóa bản ghi"
              shape="sharp"
              variant="ghost"
              intent="danger"
              size={previewSize}
              isLoading={forceLoading}
              disabled={forceDisabled}
              icon={<Trash2 className="h-4 w-4" />}
              onClick={() => setLastActionLog('Đã nhấn nút Xóa (Sharp Ghost Danger)')}
            />
          </div>
        </section>
      </div>

      {/* 7. Animated Button & 8. Loading Button */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile space-y-4 lg:col-span-6">
          <div className="flex items-baseline justify-between border-b border-edge-subtle pb-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-fg-primary">
                7. Animated Button (4 Kiến trúc Chuyển động)
              </h3>
              <p className="text-xs text-fg-secondary">
                Trượt trục chữ · Bung viên nang · Tia sáng Laser viền · Sóng xung kích điểm chạm.
              </p>
            </div>
            <code className="text-xs font-mono text-brand">A4 · AnimatedButton</code>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <AnimatedButton
              animation="slide-reveal"
              hoverLabel="Gửi ngay lập tức"
              size={previewSize}
              isLoading={forceLoading}
              disabled={forceDisabled}
              icon={<Send className="h-4 w-4" />}
              onClick={() => setLastActionLog('AnimatedButton: Chế độ Slide Reveal')}
            >
              Gửi thông điệp
            </AnimatedButton>

            <AnimatedButton
              animation="expand-capsule"
              size={previewSize}
              isLoading={forceLoading}
              disabled={forceDisabled}
              onClick={() => setLastActionLog('AnimatedButton: Chế độ Expand Capsule')}
            >
              Xem lộ trình
            </AnimatedButton>

            <AnimatedButton
              animation="border-beam"
              size={previewSize}
              isLoading={forceLoading}
              disabled={forceDisabled}
              icon={<Sparkles className="h-4 w-4" />}
              onClick={() => setLastActionLog('AnimatedButton: Chế độ Laser Border Beam')}
            >
              Kích hoạt Prism AI
            </AnimatedButton>

            <AnimatedButton
              animation="click-ripple"
              size={previewSize}
              isLoading={forceLoading}
              disabled={forceDisabled}
              onClick={() => setLastActionLog('AnimatedButton: Đã phát sóng Ripple tại tọa độ click')}
            >
              Nhấn tạo sóng Ripple
            </AnimatedButton>
          </div>
        </section>

        <section className="rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile space-y-4 lg:col-span-6">
          <div className="flex items-baseline justify-between border-b border-edge-subtle pb-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-fg-primary">
                8. Loading Button (Async Lifecycle & Progress)
              </h3>
              <p className="text-xs text-fg-secondary">
                Nhấn vào nút để trải nghiệm chu trình thực tế: Idle → Loading (%) → Success Checkmark!
              </p>
            </div>
            <code className="text-xs font-mono text-brand">A5 · LoadingButton</code>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <LoadingButton
              size={previewSize}
              loadingMode="progress-bar"
              status={forceLoading ? 'loading' : uploadStatus}
              progress={forceLoading ? 64 : uploadProgress}
              disabled={forceDisabled}
              loadingText="Đang tải tệp"
              successText="Đã tải xong!"
              leftIcon={<Upload className="h-4 w-4" />}
              onClick={triggerSimulatedUpload}
            >
              Tải gói dữ liệu (Có % đáy)
            </LoadingButton>

            <LoadingButton
              size={previewSize}
              intent="neutral"
              loadingMode="inline-spinner"
              isLoading={forceLoading}
              disabled={forceDisabled}
              loadingText="Đang đồng bộ..."
              successText="Đã đồng bộ!"
              leftIcon={<Save className="h-4 w-4" />}
              onAsyncClick={async () => {
                setLastActionLog('Đang chạy Promise bất đồng bộ 1.1 giây...');
                await new Promise((resolve) => window.setTimeout(resolve, 1100));
                setLastActionLog('Đồng bộ hoàn tất — Nút tự chuyển sang dấu kiểm xanh!');
              }}
            >
              Lưu bất đồng bộ
            </LoadingButton>

            <LoadingButton
              size={previewSize}
              loadingMode="overlay-dots"
              isLoading={forceLoading}
              disabled={forceDisabled}
              onAsyncClick={async () => {
                await new Promise((resolve) => window.setTimeout(resolve, 1000));
                setLastActionLog('Hoàn tất chế độ Overlay Dots (giữ cố định 100% chiều rộng nút)');
              }}
            >
              Xác nhận thanh toán
            </LoadingButton>
          </div>
        </section>
      </div>

      {/* 9. Floating Action Button & 10. Magnetic Button */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile space-y-4 lg:col-span-7">
          <div className="flex items-baseline justify-between border-b border-edge-subtle pb-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-fg-primary">
                9. Floating Action Button (Speed Dial & Extended FAB)
              </h3>
              <p className="text-xs text-fg-secondary">
                Nhấn nút tròn <strong>+</strong> góc phải khung mô phỏng bên dưới để bung mở menu Speed Dial 3 tác vụ.
              </p>
            </div>
            <code className="text-xs font-mono text-brand">A6 · FloatingActionButton</code>
          </div>

          <div className="relative flex h-52 flex-col justify-between overflow-hidden rounded-[var(--ds-radius-lg)] border border-dashed border-edge-default bg-subtle/75 p-4">
            <div className="max-w-xs space-y-1">
              <span className="text-xs font-semibold text-fg-primary">Khung mô phỏng góc màn hình ứng dụng</span>
              <p className="text-xs text-fg-tertiary">
                Hỗ trợ đóng bằng phím <kbd className="rounded bg-surface-1 px-1 py-0.5 font-mono">Esc</kbd> hoặc chạm ra ngoài, tự bù khoảng an toàn <code className="font-mono">safe-area-inset-bottom</code> trên Mobile.
              </p>
            </div>

            {/* Left side: Extended FAB */}
            <div className="flex items-center gap-3">
              <FloatingActionButton
                aria-label="Soạn thảo tin nhắn mới"
                positioning="relative"
                size={previewSize}
                isLoading={forceLoading}
                disabled={forceDisabled}
                icon={<MessageSquarePlus className="h-4 w-4" />}
                label="Soạn tin mới"
                onClick={() => setLastActionLog('Đã nhấn Extended FAB (Soạn tin mới)')}
              />
            </div>

            {/* Bottom-right corner: Speed Dial FAB */}
            <FloatingActionButton
              aria-label="Mở menu tạo nhanh Speed Dial"
              positioning="absolute"
              placement="bottom-right"
              size={previewSize}
              isLoading={forceLoading}
              disabled={forceDisabled}
              icon={<Plus className="h-5 w-5" />}
              actions={[
                {
                  id: 'new-doc',
                  label: 'Tài liệu mới',
                  icon: <FilePlus2 className="h-3.5 w-3.5" />,
                  onClick: () => setLastActionLog('FAB Speed Dial → Tạo tài liệu mới'),
                },
                {
                  id: 'upload',
                  label: 'Tải tệp tin',
                  icon: <Upload className="h-3.5 w-3.5" />,
                  onClick: () => setLastActionLog('FAB Speed Dial → Tải tệp tin lên'),
                },
                {
                  id: 'invite',
                  label: 'Mời thành viên',
                  icon: <UserPlus className="h-3.5 w-3.5" />,
                  onClick: () => setLastActionLog('FAB Speed Dial → Mời thành viên mới'),
                },
              ]}
            />
          </div>
        </section>

        <section className="rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile space-y-4 lg:col-span-5">
          <div className="flex items-baseline justify-between border-b border-edge-subtle pb-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-fg-primary">
                10. Magnetic / Hover Effect Button
              </h3>
              <p className="text-xs text-fg-secondary">
                Di chuột quanh nút trên Desktop để cảm nhận lực hút từ tính 2 lớp Parallax & ánh sáng Spotlight.
              </p>
            </div>
            <code className="text-xs font-mono text-brand">A7 · MagneticButton</code>
          </div>

          <div className="flex min-h-44 flex-wrap items-center justify-center gap-4 rounded-[var(--ds-radius-lg)] border border-edge-subtle bg-subtle/60 p-5">
            <MagneticButton
              variant="obsidian"
              size={previewSize}
              isLoading={forceLoading}
              disabled={forceDisabled}
              leftIcon={<Compass className="h-4 w-4 text-accent" />}
              onClick={() => setLastActionLog('Đã nhấn MagneticButton (Obsidian Spotlight)')}
            >
              Lực hút Obsidian
            </MagneticButton>

            <MagneticButton
              variant="brand"
              size={previewSize}
              strength={0.38}
              isLoading={forceLoading}
              disabled={forceDisabled}
              rightIcon={<ArrowRight className="h-4 w-4" />}
              onClick={() => setLastActionLog('Đã nhấn MagneticButton (Brand Glow)')}
            >
              Trải nghiệm 3D
            </MagneticButton>

            <MagneticButton
              variant="glass"
              size={previewSize}
              isLoading={forceLoading}
              disabled={forceDisabled}
              leftIcon={<Sparkles className="h-4 w-4 text-brand" />}
              onClick={() => setLastActionLog('Đã nhấn MagneticButton (Frosted Glass)')}
            >
              Frosted Magnetic
            </MagneticButton>
          </div>
        </section>
      </div>

      {/* 11. Toggle Button & Segmented Toggle Group */}
      <section className="rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile space-y-5">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between border-b border-edge-subtle pb-3">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-fg-primary">
              11. Toggle Button & Segmented Toggle Group
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Chuẩn trợ năng <code className="font-mono">aria-pressed</code>, hỗ trợ nút đơn có bộ đếm trực tiếp và thanh công cụ chọn đơn / chọn nhiều điều hướng bằng phím mũi tên.
            </p>
          </div>
          <code className="text-xs font-mono text-brand">A8 · ToggleButton</code>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Standalone Stateful Toggles */}
          <div className="space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-fg-tertiary">
              Nút bật/tắt trạng thái độc lập
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <ToggleButton
                size={previewSize}
                intent="brand"
                pressed={starred}
                onPressedChange={(next) => {
                  setStarred(next);
                  setLastActionLog(`ToggleButton Star: ${next ? 'Đã gắn sao' : 'Bỏ gắn sao'}`);
                }}
                isLoading={forceLoading}
                disabled={forceDisabled}
                icon={<Star className="h-4 w-4" />}
                activeIcon={<Star className="h-4 w-4 fill-current" />}
                activeLabel="Đã gắn sao"
                count={starred ? 129 : 128}
              >
                Gắn sao
              </ToggleButton>

              <ToggleButton
                size={previewSize}
                intent="danger"
                pressed={liked}
                onPressedChange={(next) => {
                  setLiked(next);
                  setLastActionLog(`ToggleButton Yêu thích: ${next ? 'Đã thích' : 'Đã bỏ thích'}`);
                }}
                isLoading={forceLoading}
                disabled={forceDisabled}
                icon={<Heart className="h-4 w-4" />}
                activeIcon={<Heart className="h-4 w-4 fill-current" />}
                activeLabel="Đã yêu thích"
                count={liked ? 43 : 42}
              >
                Yêu thích
              </ToggleButton>

              <ToggleButton
                size={previewSize}
                intent="neutral"
                pressed={muted}
                onPressedChange={(next) => {
                  setMuted(next);
                  setLastActionLog(`ToggleButton Micro: ${next ? 'Đã tắt tiếng' : 'Đang bật mic'}`);
                }}
                isLoading={forceLoading}
                disabled={forceDisabled}
                icon={<Mic className="h-4 w-4" />}
                activeIcon={<MicOff className="h-4 w-4" />}
                activeLabel="Đang tắt Mic"
              >
                Mic đang bật
              </ToggleButton>

              <ToggleButton
                size={previewSize}
                intent="success"
                defaultPressed={false}
                isLoading={forceLoading}
                disabled={forceDisabled}
                icon={<Bookmark className="h-4 w-4" />}
                activeIcon={<Bookmark className="h-4 w-4 fill-current" />}
                activeLabel="Đã lưu đọc sau"
              >
                Lưu bài viết
              </ToggleButton>
            </div>
          </div>

          {/* Connected Segmented Toggle Groups */}
          <div className="space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-fg-tertiary">
              Nhóm chuyển đổi chọn đơn & chọn đa mục (Dùng được phím ← / →)
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <ToggleButtonGroup
                selectionMode="single"
                size={previewSize}
                disabled={forceDisabled}
                ariaLabel="Chế độ bố cục hiển thị"
                value={viewMode}
                onChange={(val) => {
                  setViewMode(val as string);
                  setLastActionLog(`ToggleButtonGroup (Single): Đổi bố cục sang "${val}"`);
                }}
                options={[
                  { value: 'grid', label: 'Lưới', icon: <LayoutGrid className="h-4 w-4" /> },
                  { value: 'list', label: 'Danh sách', icon: <List className="h-4 w-4" /> },
                ]}
              />

              <ToggleButtonGroup
                selectionMode="multiple"
                size={previewSize}
                disabled={forceDisabled}
                ariaLabel="Định dạng văn bản"
                value={textFormats}
                onChange={(val) => {
                  const arr = val as string[];
                  setTextFormats(arr);
                  setLastActionLog(
                    `ToggleButtonGroup (Multi): Định dạng đang bật [${arr.join(', ') || 'Không có'}]`,
                  );
                }}
                options={[
                  { value: 'bold', ariaLabel: 'In đậm', label: 'B', icon: <Bold className="h-3.5 w-3.5" /> },
                  { value: 'italic', ariaLabel: 'In nghiêng', label: 'I', icon: <Italic className="h-3.5 w-3.5" /> },
                  { value: 'underline', ariaLabel: 'Gạch chân', label: 'U', icon: <Underline className="h-3.5 w-3.5" /> },
                ]}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
