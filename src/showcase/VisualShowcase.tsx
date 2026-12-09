import { useState } from 'react';
import {
  Cpu,
  Layers,
  MousePointerClick,
  RotateCcw,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  PrimaryButton,
  SecondaryButton,
  ToggleButtonGroup,
} from '@/components/buttons';
import { Badge } from '@/components/data-display';
import { InputField } from '@/components/forms';
import {
  AnimatedBorder,
  GlassSurface,
  GlitchText,
  GlowEffect,
  GradientBackground,
  HoverAnimation,
  Marquee,
  ParallaxEffect,
  ScrollAnimation,
  SpotlightEffect,
  TextReveal,
  TypewriterText,
  type GlitchIntensity,
  type GlitchSpeed,
  type GlitchTrigger,
  type GradientBgPreset,
} from '@/components/visual';

const MARQUEE_TECH_PILLS = [
  { name: 'GPU Transform3D', tag: '120fps' },
  { name: 'Zero Layout Reflow', tag: 'CSS Vars' },
  { name: 'Reduced Motion Safe', tag: 'WCAG 2.2' },
  { name: 'IntersectionObserver', tag: 'Lazy Active' },
  { name: '@supports Glass Fallback', tag: 'Cross-Browser' },
  { name: 'Tabular Numerals', tag: 'Precision' },
];

export function VisualShowcase() {
  const [bgPreset, setBgPreset] = useState<GradientBgPreset>('aurora-dark');
  const [revealReplay, setRevealReplay] = useState(0);
  const [scrollReplay, setScrollReplay] = useState(0);

  // Glitch Text live controls
  const [glitchCopy, setGlitchCopy] = useState('PRISM CYBER CORE v2.4');
  const [glitchSpeed, setGlitchSpeed] = useState<GlitchSpeed>('normal');
  const [glitchIntensity, setGlitchIntensity] = useState<GlitchIntensity>('medium');
  const [glitchTrigger, setGlitchTrigger] = useState<GlitchTrigger>('periodic');

  const isLightHero = bgPreset === 'prism-light';

  return (
    <div className="min-w-0 max-w-full overflow-x-clip space-y-10">
      {/* 1. GRADIENT BACKGROUND + 4. GLASSMORPHISM + 8. TEXT REVEAL + 9. TYPEWRITER */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-fg-primary">
              1, 4, 8 &amp; 9. Gradient Background · Glassmorphism · Text Reveal · Typewriter
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Chuyển preset nền hoặc phát lại hoạt cảnh chữ bên phải để kiểm chứng độ sắc nét và hiệu năng GPU.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <ToggleButtonGroup
              size="sm"
              ariaLabel="Chọn nền Gradient"
              value={bgPreset}
              onChange={(val) => setBgPreset(val as GradientBgPreset)}
              options={[
                { value: 'aurora-dark', label: 'Aurora' },
                { value: 'sunset-mesh', label: 'Sunset' },
                { value: 'cyber-ocean', label: 'Ocean' },
                { value: 'prism-light', label: 'Light' },
              ]}
            />
            <SecondaryButton
              size="sm"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              onClick={() => setRevealReplay((c) => c + 1)}
            >
              Phát lại Reveal
            </SecondaryButton>
          </div>
        </div>

        <GradientBackground preset={bgPreset} withGrid>
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-7">
              <Badge size="sm" intent="info" variant="solid">
                GPU Accelerated · 0% Reflow
              </Badge>

              <TextReveal
                as="h2"
                replayToken={revealReplay}
                text="Chuyển động tinh tế nâng tầm trải nghiệm mà không gây xao nhãng."
                className="text-2xl sm:text-3xl font-bold tracking-tight"
              />

              <div
                className={
                  isLightHero ? 'text-sm text-fg-secondary' : 'text-sm text-slate-200'
                }
              >
                <TypewriterText
                  prefix="Tối ưu hoàn hảo cho:"
                  accentClassName={isLightHero ? 'text-brand' : 'text-cyan-300'}
                  words={[
                    'Ứng dụng SaaS hiện đại',
                    'Bảng điều khiển thời gian thực',
                    'Trang giới thiệu sản phẩm số',
                    'Thiết bị di động & máy tính bảng',
                  ]}
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <GlassSurface tint={isLightHero ? 'adaptive' : 'dark'} blur="xl">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider opacity-80">
                      4. GlassSurface Primitive
                    </span>
                    <Sparkles className="h-4 w-4 text-cyan-300" />
                  </div>
                  <p className="text-sm font-semibold">
                    Tích hợp sẵn <code className="font-mono">@supports</code> Fallback
                  </p>
                  <p className="text-xs opacity-85 leading-relaxed">
                    Trên các trình duyệt cũ không hỗ trợ <code className="font-mono">backdrop-filter</code>, bề mặt tự động chuyển sang nền đặc độ tương phản cao để chữ luôn đọc rõ 100%.
                  </p>
                </div>
              </GlassSurface>
            </div>
          </div>
        </GradientBackground>
      </section>

      {/* 10. GLITCH TEXT INTERACTIVE STUDIO */}
      <section className="rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-edge-subtle pb-3">
          <div>
            <h3 className="text-lg font-bold text-fg-primary">
              10. Glitch Text (Tùy chỉnh Nội dung, Tốc độ &amp; Cường độ · Bảo toàn Độ dễ đọc)
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Lớp chữ gốc đứng yên 100%, hai kênh màu phụ chỉ cắt lát trong 24% chu kỳ và nghỉ tĩnh 76% chu kỳ để mắt đọc thoải mái.
            </p>
          </div>
          <code className="text-xs font-mono text-brand">G10 · GlitchText</code>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
          <div className="flex min-h-32 items-center justify-center rounded-[16px] bg-slate-950 p-6 text-center text-white lg:col-span-6">
            <GlitchText
              as="h3"
              text={glitchCopy || 'PRISM CRAFT'}
              speed={glitchSpeed}
              intensity={glitchIntensity}
              trigger={glitchTrigger}
              className="font-mono text-xl sm:text-3xl"
            />
          </div>

          <div className="space-y-3.5 lg:col-span-6">
            <InputField
              size="sm"
              label="Nội dung truyền qua Props (text)"
              value={glitchCopy}
              onChange={(e) => setGlitchCopy(e.target.value)}
            />

            <div className="flex flex-wrap items-center gap-3">
              <div className="space-y-1">
                <span className="block text-xs font-medium text-fg-tertiary">Tốc độ (speed)</span>
                <ToggleButtonGroup
                  size="sm"
                  value={glitchSpeed}
                  onChange={(v) => setGlitchSpeed(v as GlitchSpeed)}
                  options={[
                    { value: 'slow', label: 'Chậm' },
                    { value: 'normal', label: 'Chuẩn' },
                    { value: 'fast', label: 'Nhanh' },
                  ]}
                />
              </div>

              <div className="space-y-1">
                <span className="block text-xs font-medium text-fg-tertiary">Cường độ (intensity)</span>
                <ToggleButtonGroup
                  size="sm"
                  value={glitchIntensity}
                  onChange={(v) => setGlitchIntensity(v as GlitchIntensity)}
                  options={[
                    { value: 'subtle', label: 'Nhẹ' },
                    { value: 'medium', label: 'Vừa' },
                    { value: 'high', label: 'Mạnh' },
                  ]}
                />
              </div>

              <div className="space-y-1">
                <span className="block text-xs font-medium text-fg-tertiary">Kích hoạt</span>
                <ToggleButtonGroup
                  size="sm"
                  value={glitchTrigger}
                  onChange={(v) => setGlitchTrigger(v as GlitchTrigger)}
                  options={[
                    { value: 'periodic', label: 'Định kỳ' },
                    { value: 'hover', label: 'Khi Hover' },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ANIMATED BORDER, 3. GLOW EFFECT, 5. SPOTLIGHT & 6. PARALLAX */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* 2. Animated Border */}
        <AnimatedBorder preset="brand-cyan" speed="normal">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-semibold text-brand">
                2. AnimatedBorder
              </span>
              <Zap className="h-4 w-4 text-brand" />
            </div>
            <h4 className="text-base font-bold text-fg-primary">
              Tia sáng Conic-Gradient Quay trên GPU
            </h4>
            <p className="text-xs sm:text-sm text-fg-secondary leading-relaxed">
              Hỗ trợ chế độ chạy liên tục hoặc <code className="font-mono">hoverOnly</code> chỉ sáng viền khi người dùng tương tác.
            </p>
          </div>
        </AnimatedBorder>

        {/* 5. Spotlight Effect */}
        <SpotlightEffect>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-semibold text-brand">
                5. SpotlightEffect
              </span>
              <MousePointerClick className="h-4 w-4 text-brand" />
            </div>
            <h4 className="text-base font-bold text-fg-primary">
              Chùm sáng Bám Chuột (0 React Re-render)
            </h4>
            <p className="text-xs sm:text-sm text-fg-secondary leading-relaxed">
              Di chuột khắp bề mặt thẻ này: tọa độ được ghi thẳng vào biến CSS qua <code className="font-mono">requestAnimationFrame</code>.
            </p>
          </div>
        </SpotlightEffect>

        {/* 3. Glow Effect */}
        <div className="flex flex-col justify-between gap-4 rounded-[20px] border border-edge-subtle bg-surface-1 p-6 shadow-tactile">
          <div className="space-y-1.5">
            <span className="text-xs font-mono font-semibold text-brand">3. GlowEffect</span>
            <h4 className="text-base font-bold text-fg-primary">
              Hào quang Khuếch tán Mềm phía sau Điểm nhấn
            </h4>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Di chuột vào nút CTA bên dưới để cảm nhận hào quang đồng màu mở rộng mượt mà.
            </p>
          </div>

          <div>
            <GlowEffect tone="brand" intensity="medium" className="rounded-[10px]">
              <PrimaryButton size="md">Nút CTA bọc GlowEffect</PrimaryButton>
            </GlowEffect>
          </div>
        </div>

        {/* 6. Parallax Effect */}
        <ParallaxEffect
          mode="pointer"
          maxOffset={16}
          backgroundLayer={
            <div className="h-full w-full bg-[radial-gradient(circle_at_80%_20%,rgba(99,102,241,0.18),transparent_60%)]" />
          }
          foregroundLayer={
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
              <Layers className="h-3.5 w-3.5" />
              Lớp tiền cảnh (1.0x Offset)
            </div>
          }
        >
          <span className="text-xs font-mono font-semibold text-brand">6. ParallaxEffect</span>
          <h4 className="mt-1 text-base font-bold text-fg-primary">
            Chiều sâu Không gian 3 Lớp Lệch pha
          </h4>
          <p className="mt-1 text-xs sm:text-sm text-fg-secondary">
            Di chuột qua vùng thẻ để thấy lớp nền, nội dung chính và nhãn tiền cảnh chuyển dịch ở 3 vận tốc khác nhau.
          </p>
        </ParallaxEffect>
      </section>

      {/* 7. MARQUEE */}
      <section className="space-y-3">
        <div className="flex items-baseline justify-between">
          <div>
            <h3 className="text-lg font-bold text-fg-primary">
              7. Marquee (Băng chuyền Vô tận · Tự tạm dừng khi Hover)
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Hai đầu mờ dần bằng <code className="font-mono">mask-image</code>; di chuột lên dải băng để dừng đọc chi tiết.
            </p>
          </div>
          <code className="text-xs font-mono text-brand">G7 · Marquee</code>
        </div>

        <Marquee
          speedSeconds={24}
          items={MARQUEE_TECH_PILLS.map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-2.5 rounded-full border border-edge-subtle bg-surface-1 px-4 py-2 shadow-2xs"
            >
              <Cpu className="h-4 w-4 text-brand" />
              <span className="text-xs sm:text-sm font-semibold text-fg-primary">
                {item.name}
              </span>
              <Badge size="sm" intent="brand">
                {item.tag}
              </Badge>
            </div>
          ))}
        />
      </section>

      {/* 11. HOVER ANIMATION & 12. SCROLL ANIMATION */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-fg-primary">
              11 &amp; 12. Hover Animation &amp; Scroll Animation (IntersectionObserver)
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Mỗi thẻ bên dưới kết hợp 1 kiểu xuất hiện khi cuộn (<code className="font-mono">ScrollAnimation</code>) và 1 kiểu tương tác di chuột (<code className="font-mono">HoverAnimation</code>).
            </p>
          </div>
          <SecondaryButton
            size="sm"
            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
            onClick={() => setScrollReplay((c) => c + 1)}
          >
            Phát lại Scroll Entrance
          </SecondaryButton>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Hover Lift + Fade Up',
              desc: 'Nâng thẻ -6px kèm đổ bóng sâu mềm mại.',
              hover: 'lift' as const,
              scroll: 'fade-up' as const,
              delay: 0,
            },
            {
              title: 'Hover Scale + Zoom In',
              desc: 'Phóng nhẹ 102.5% giữ độ nét phông chữ.',
              hover: 'scale' as const,
              scroll: 'zoom-in' as const,
              delay: 70,
            },
            {
              title: 'Hover Shine + Fade Left',
              desc: 'Tia sáng chéo lướt ngang bề mặt thẻ.',
              hover: 'shine' as const,
              scroll: 'fade-left' as const,
              delay: 140,
            },
            {
              title: 'Glow Rim + Fade Right',
              desc: 'Thắp sáng viền và vầng hào quang đồng màu.',
              hover: 'glow-border' as const,
              scroll: 'fade-right' as const,
              delay: 210,
            },
          ].map((card) => (
            <ScrollAnimation
              key={card.title}
              variant={card.scroll}
              delayMs={card.delay}
              replayToken={scrollReplay}
            >
              <HoverAnimation
                preset={card.hover}
                className="h-full border border-edge-subtle bg-surface-1 p-5 shadow-tactile"
              >
                <span className="font-mono text-[11px] font-semibold text-brand">
                  {card.hover} · {card.scroll}
                </span>
                <h4 className="mt-1.5 text-sm font-bold text-fg-primary">
                  {card.title}
                </h4>
                <p className="mt-1 text-xs text-fg-secondary leading-relaxed">
                  {card.desc}
                </p>
              </HoverAnimation>
            </ScrollAnimation>
          ))}
        </div>
      </section>
    </div>
  );
}
