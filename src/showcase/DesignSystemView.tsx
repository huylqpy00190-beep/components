import { useState } from 'react';
import { Check, Copy, Play, Sparkles, Layers, Type, Palette, Activity } from 'lucide-react';
import { cn } from '@/lib/cn';

interface ColorTokenItem {
  label: string;
  token: string;
  bgStyle: string;
  textStyle?: string;
  role: string;
}

const BRAND_AND_SURFACE_TOKENS: ColorTokenItem[] = [
  { label: 'Primary', token: '--ds-primary', bgStyle: 'var(--ds-primary)', textStyle: 'var(--ds-on-primary)', role: 'CTA & Focus chính' },
  { label: 'Primary Soft', token: '--ds-primary-soft', bgStyle: 'var(--ds-primary-soft)', textStyle: 'var(--ds-primary)', role: 'Selected & Tint nhẹ' },
  { label: 'Secondary', token: '--ds-secondary', bgStyle: 'var(--ds-secondary)', textStyle: 'var(--ds-on-secondary)', role: 'Hành động phụ' },
  { label: 'Accent Cyan', token: '--ds-accent', bgStyle: 'var(--ds-accent)', textStyle: '#082F49', role: 'Điểm nhấn dữ liệu' },
  { label: 'Brand Gradient', token: '--ds-gradient-brand', bgStyle: 'var(--ds-gradient-brand)', textStyle: '#FFFFFF', role: 'Focal Hero / AI CTA' },
  { label: 'Canvas BG', token: '--ds-bg-canvas', bgStyle: 'var(--ds-bg-canvas)', role: 'Nền trang tổng thể' },
  { label: 'Subtle BG', token: '--ds-bg-subtle', bgStyle: 'var(--ds-bg-subtle)', role: 'Sidebar & Header bảng' },
  { label: 'Surface 1', token: '--ds-surface-1', bgStyle: 'var(--ds-surface-1)', role: 'Card & Input chuẩn' },
  { label: 'Surface 2', token: '--ds-surface-2', bgStyle: 'var(--ds-surface-2)', role: 'Popover & Modal nổi' },
];

const SEMANTIC_TOKENS = [
  {
    name: 'Success',
    token: '--ds-success',
    solid: 'var(--ds-success)',
    soft: 'var(--ds-success-soft)',
    border: 'var(--ds-success-border)',
    text: 'var(--ds-success-text)',
    sample: 'Thanh toán đã được xác thực thành công',
  },
  {
    name: 'Warning',
    token: '--ds-warning',
    solid: 'var(--ds-warning)',
    soft: 'var(--ds-warning-soft)',
    border: 'var(--ds-warning-border)',
    text: 'var(--ds-warning-text)',
    sample: 'Dung lượng lưu trữ đạt 85% hạn mức gói',
  },
  {
    name: 'Error',
    token: '--ds-error',
    solid: 'var(--ds-error)',
    soft: 'var(--ds-error-soft)',
    border: 'var(--ds-error-border)',
    text: 'var(--ds-error-text)',
    sample: 'Định dạng email chưa hợp lệ, vui lòng kiểm tra',
  },
  {
    name: 'Info',
    token: '--ds-info',
    solid: 'var(--ds-info)',
    soft: 'var(--ds-info-soft)',
    border: 'var(--ds-info-border)',
    text: 'var(--ds-info-text)',
    sample: 'Phiên bản hệ thống v2.4 đã sẵn sàng cập nhật',
  },
];

const EASING_CURVES = [
  { name: 'Standard Smooth', token: '--ds-ease-standard', curve: 'cubic-bezier(0.4, 0, 0.2, 1)', usage: 'Hover màu, viền & đổ bóng' },
  { name: 'Out Expo (Entrance)', token: '--ds-ease-out-expo', curve: 'cubic-bezier(0.16, 1, 0.3, 1)', usage: 'Mở Modal, Drawer & Text Reveal' },
  { name: 'Tactile Spring', token: '--ds-ease-spring', curve: 'cubic-bezier(0.34, 1.56, 0.64, 1)', usage: 'Toggle Switch, Checkbox & Badge' },
];

export function DesignSystemView() {
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [motionStep, setMotionStep] = useState(false);

  const handleCopyToken = (token: string) => {
    navigator.clipboard?.writeText(`var(${token})`);
    setCopiedToken(token);
    window.setTimeout(() => {
      setCopiedToken((current) => (current === token ? null : current));
    }, 1500);
  };

  return (
    <div className="space-y-10">
      {/* Hero Identity Banner */}
      <section className="relative overflow-hidden rounded-[var(--ds-radius-2xl)] border border-edge-subtle bg-surface-1 p-6 sm:p-8 shadow-raised">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full opacity-20 blur-3xl"
          style={{ background: 'var(--ds-gradient-brand)' }}
        />
        <div className="relative flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-border bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
              <Sparkles className="h-3.5 w-3.5" />
              PRISM CRAFT DESIGN SYSTEM · GIAI ĐOẠN NỀN TẢNG
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-fg-primary">
              70% Cấu trúc SaaS · 15% Tương phản Biên tập · 15% Chiều sâu Xúc giác
            </h2>
            <p className="text-sm sm:text-base text-fg-secondary leading-relaxed">
              Hệ thống Design Tokens sống động làm nền móng thống nhất cho 81 UI Components. Bấm vào bất kỳ ô màu nào bên dưới để sao chép nhanh biến CSS, hoặc chuyển đổi chế độ <strong>Light / Dark</strong> ở thanh công cụ phía trên để kiểm chứng độ tương phản trực tiếp.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 text-xs font-mono text-fg-tertiary">
            <span className="rounded-[var(--ds-radius-sm)] border border-edge-subtle bg-subtle px-2.5 py-1.5">WCAG AA/AAA</span>
            <span className="rounded-[var(--ds-radius-sm)] border border-edge-subtle bg-subtle px-2.5 py-1.5">4px Grid</span>
            <span className="rounded-[var(--ds-radius-sm)] border border-edge-subtle bg-subtle px-2.5 py-1.5">Tabular Nums</span>
          </div>
        </div>
      </section>

      {/* 1. Color System */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Palette className="h-5 w-5 text-brand" />
          <h3 className="text-lg font-bold text-fg-primary">1. Hệ thống Màu sắc & Bề mặt Phân lớp</h3>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {BRAND_AND_SURFACE_TOKENS.map((item) => {
            const isCopied = copiedToken === item.token;
            return (
              <button
                key={item.token}
                type="button"
                onClick={() => handleCopyToken(item.token)}
                className="prism-focus-ring group flex items-center gap-3.5 rounded-[var(--ds-radius-lg)] border border-edge-subtle bg-surface-1 p-3 text-left transition-all duration-150 hover:border-edge-strong hover:shadow-raised active:scale-[0.99]"
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--ds-radius-md)] border border-edge-subtle shadow-tactile"
                  style={{ background: item.bgStyle, color: item.textStyle ?? 'var(--ds-text-primary)' }}
                >
                  {isCopied ? <Check className="h-4 w-4" /> : <Copy className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-80" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-fg-primary truncate">{item.label}</span>
                    <span className="text-[11px] font-mono text-brand">{isCopied ? 'Đã chép!' : 'Copy'}</span>
                  </span>
                  <span className="block text-xs font-mono text-fg-tertiary truncate">{item.token}</span>
                  <span className="block text-xs text-fg-secondary truncate">{item.role}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Semantic Feedback Strip */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {SEMANTIC_TOKENS.map((sem) => (
            <div
              key={sem.name}
              className="flex items-start gap-3 rounded-[var(--ds-radius-lg)] p-4 transition-colors"
              style={{
                backgroundColor: sem.soft,
                border: `1px solid ${sem.border}`,
                color: sem.text,
              }}
            >
              <span
                className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: sem.solid }}
              />
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold">{sem.name} Semantic Trio</span>
                  <code className="text-xs font-mono opacity-80">{sem.token}</code>
                </div>
                <p className="text-xs opacity-90">{sem.sample}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Typography & Tabular Numerals */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-6 lg:col-span-7">
          <div className="flex items-center gap-2">
            <Type className="h-5 w-5 text-brand" />
            <h3 className="text-lg font-bold text-fg-primary">2. Thang đo Typography Đa Ngữ cảnh</h3>
          </div>
          <div className="divide-y divide-edge-subtle">
            <div className="py-3">
              <span className="text-xs font-mono text-fg-tertiary">Editorial Display · Instrument Serif</span>
              <p className="mt-1 font-display text-3xl sm:text-4xl italic text-fg-primary">
                Thiết kế tinh tế bắt đầu từ nhịp điệu chữ viết.
              </p>
            </div>
            <div className="py-3">
              <span className="text-xs font-mono text-fg-tertiary">Heading H2 · Plus Jakarta Sans 700 (-0.02em)</span>
              <p className="mt-1 text-xl sm:text-2xl font-bold tracking-tight text-fg-primary">
                Hệ thống giao diện rõ ràng trên mọi kích thước màn hình
              </p>
            </div>
            <div className="py-3">
              <span className="text-xs font-mono text-fg-tertiary">Body Medium (16px chuẩn chống auto-zoom Mobile)</span>
              <p className="mt-1 text-base text-fg-secondary leading-relaxed">
                Khoảng cách dòng 1.55 kết hợp màu chữ thứ cấp đạt chuẩn tương phản trên 7:1 giúp người dùng đọc tài liệu hoặc điền biểu mẫu dài mà không bị mỏi mắt.
              </p>
            </div>
          </div>
        </div>

        {/* Concentric Radius & Elevation */}
        <div className="space-y-4 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-6 lg:col-span-5">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-brand" />
            <h3 className="text-lg font-bold text-fg-primary">3. Bo góc Đồng tâm & Số liệu Tabular</h3>
          </div>

          {/* Concentric Radius Demo */}
          <div className="rounded-[20px] border border-brand-border bg-brand-soft p-2.5">
            <div className="rounded-[10px] border border-edge-subtle bg-surface-1 p-4 shadow-tactile">
              <div className="flex items-center justify-between text-xs font-mono text-fg-tertiary">
                <span>Outer 20px − Padding 10px</span>
                <span className="font-semibold text-brand">= Inner 10px</span>
              </div>
              <p className="mt-2 text-xs text-fg-secondary">
                Đường cong trong và ngoài song song đồng tâm tạo cảm giác chế tác chuẩn xác.
              </p>
            </div>
          </div>

          {/* Tabular Numerals Demo */}
          <div className="rounded-[var(--ds-radius-lg)] border border-edge-subtle bg-subtle p-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-fg-tertiary">
              Chuẩn chữ số thẳng cột (prism-nums)
            </span>
            <div className="mt-2 space-y-1 font-mono text-lg font-semibold text-fg-primary prism-nums">
              <div className="flex justify-between">
                <span className="text-xs font-sans font-normal text-fg-secondary">Doanh thu Q1</span>
                <span>1,111,480.00 ₫</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs font-sans font-normal text-fg-secondary">Doanh thu Q2</span>
                <span>8,888,920.50 ₫</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Motion & 8 Component States */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-6 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-brand" />
              <h3 className="text-lg font-bold text-fg-primary">4. Kiểm thử Đường cong Chuyển động</h3>
            </div>
            <button
              type="button"
              onClick={() => setMotionStep((prev) => !prev)}
              className="prism-focus-ring inline-flex items-center gap-1.5 rounded-[var(--ds-radius-md)] bg-brand px-3.5 py-2 text-xs font-semibold text-on-brand shadow-tactile transition-all duration-150 hover:bg-brand-hover active:scale-[0.98]"
            >
              <Play className="h-3.5 w-3.5" />
              Chạy thử Easing
            </button>
          </div>

          <div className="space-y-3">
            {EASING_CURVES.map((item) => (
              <div key={item.token} className="space-y-1.5 rounded-[var(--ds-radius-md)] border border-edge-subtle bg-subtle p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-fg-primary">{item.name}</span>
                  <span className="text-fg-tertiary">{item.usage}</span>
                </div>
                <div className="relative h-7 rounded-full bg-surface-1 p-1 border border-edge-subtle overflow-hidden">
                  <div
                    className={cn(
                      'h-5 w-12 rounded-full bg-brand shadow-tactile transition-transform duration-500',
                      motionStep ? 'translate-x-[180%] sm:translate-x-[280%]' : 'translate-x-0',
                    )}
                    style={{ transitionTimingFunction: item.curve }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 8 Component States Matrix Preview */}
        <div className="space-y-4 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-6 lg:col-span-6">
          <h3 className="text-lg font-bold text-fg-primary">5. Quy chuẩn 8 Trạng thái Tương tác</h3>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            <div className="flex flex-col items-center justify-center gap-1 rounded-[var(--ds-radius-md)] border border-edge-default bg-surface-1 p-3 text-xs font-medium text-fg-primary">
              <span>1. Default</span>
              <span className="text-[11px] text-fg-tertiary">Chuẩn tương phản</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 rounded-[var(--ds-radius-md)] border border-edge-strong bg-surface-3 p-3 text-xs font-medium text-fg-primary shadow-raised -translate-y-0.5">
              <span>2. Hover</span>
              <span className="text-[11px] text-fg-tertiary">Nổi nhẹ 150ms</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 rounded-[var(--ds-radius-md)] border border-brand bg-brand-soft p-3 text-xs font-semibold text-brand scale-[0.98]">
              <span>3. Active</span>
              <span className="text-[11px] opacity-80">Scale 0.98 (75ms)</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 rounded-[var(--ds-radius-md)] border border-brand bg-surface-1 p-3 text-xs font-medium text-fg-primary ring-2 ring-brand ring-offset-2 ring-offset-surface-1">
              <span>4. Focus</span>
              <span className="text-[11px] text-fg-tertiary">Ring kép rõ nét</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 rounded-[var(--ds-radius-md)] border border-edge-subtle bg-subtle p-3 text-xs font-medium text-fg-disabled cursor-not-allowed opacity-65">
              <span>5. Disabled</span>
              <span className="text-[11px]">Khóa thao tác</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1.5 rounded-[var(--ds-radius-md)] border border-edge-subtle bg-surface-1 p-3 text-xs font-medium text-fg-secondary">
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-brand border-t-transparent" />
              <span>6. Loading</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 rounded-[var(--ds-radius-md)] border border-success-border bg-success-soft p-3 text-xs font-semibold text-success-fg">
              <span>7. Success</span>
              <span className="text-[11px] opacity-85">Hợp lệ / Hoàn tất</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 rounded-[var(--ds-radius-md)] border border-danger-border bg-danger-soft p-3 text-xs font-semibold text-danger-fg">
              <span>8. Error</span>
              <span className="text-[11px] opacity-85">Kèm hướng dẫn</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
