import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Layers,
  LayoutGrid,
  Sparkles,
} from 'lucide-react';
import {
  Badge,
  GradientBackground,
  HoverAnimation,
  OutlineButton,
  PrimaryButton,
  StatisticsGrid,
  ToggleButtonGroup,
  useToast,
} from '@/components';
import {
  COMPONENT_GROUPS,
  COMPONENT_REGISTRY,
  type ComponentGroupKey,
  type DesignArchetype,
} from '@/registry/componentRegistry';

const ARCHETYPE_FILTERS: Array<{ value: 'all' | DesignArchetype; label: string }> = [
  { value: 'all', label: 'Tất cả phong cách' },
  { value: 'Clean Editorial SaaS', label: 'Editorial SaaS' },
  { value: 'Tactile Neo-Surface', label: 'Tactile Surface' },
  { value: 'Atmospheric Glass', label: 'Frosted Glass' },
  { value: 'Bold Commerce & Media', label: 'Bold Commerce' },
  { value: 'Analytical Bento', label: 'Analytical Bento' },
];

export interface LibraryOverviewViewProps {
  onNavigateSection: (section: 'design-system' | ComponentGroupKey) => void;
}

export function LibraryOverviewView({ onNavigateSection }: LibraryOverviewViewProps) {
  const toast = useToast();
  const [selectedArchetype, setSelectedArchetype] = useState<'all' | DesignArchetype>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredSpecs = useMemo(() => {
    if (selectedArchetype === 'all') return COMPONENT_REGISTRY;
    return COMPONENT_REGISTRY.filter((item) => item.archetype === selectedArchetype);
  }, [selectedArchetype]);

  const copyImportSnippet = (id: string, codeName: string) => {
    const snippet = `import { ${codeName} } from '@/components';`;
    navigator.clipboard?.writeText(snippet);
    setCopiedId(id);
    toast.success('Đã sao chép lệnh Import', snippet);
    window.setTimeout(() => {
      setCopiedId((curr) => (curr === id ? null : curr));
    }, 1500);
  };

  return (
    <div className="space-y-10">
      {/* Hero Overview Banner */}
      <GradientBackground preset="aurora-dark" withGrid>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge intent="active" variant="solid">
                100% Hoàn thành · 81/81 Specs
              </Badge>
              <Badge intent="info" variant="outline" className="border-white/30 text-cyan-200">
                React 19 · TypeScript · Tailwind v4
              </Badge>
            </div>

            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Thư viện PRISM CRAFT UI Đa Phong cách &amp; Tương tác Thực tế
            </h2>

            <p className="text-xs sm:text-base text-slate-200/90 leading-relaxed">
              Hệ thống 8 nhóm UI Components được chế tác đồng bộ trên một nền tảng Design Tokens duy nhất, hỗ trợ Light &amp; Dark Mode, chuẩn trợ năng bàn phím WAI-ARIA và thích ứng mượt mà từ Mobile 390px tới Desktop 1440px+.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <PrimaryButton
              size="md"
              onClick={() => onNavigateSection('A')}
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              Khám phá từ Nhóm A
            </PrimaryButton>
            <OutlineButton
              size="md"
              onClick={() => onNavigateSection('design-system')}
              leftIcon={<Layers className="h-4 w-4" />}
              className="border-white/35 text-white hover:bg-white/12 after:bg-cyan-300"
            >
              Xem Design Tokens
            </OutlineButton>
          </div>
        </div>
      </GradientBackground>

      {/* Library Key Metrics */}
      <StatisticsGrid
        variant="divided-band"
        items={[
          {
            id: 'ov-1',
            label: 'Danh mục Hoàn thiện',
            value: 81,
            suffix: '/81',
            badgeText: '100%',
            badgeIntent: 'success',
            caption: 'Đầy đủ 8 nhóm chuyên biệt A → H',
          },
          {
            id: 'ov-2',
            label: 'Ngôn ngữ Thị giác',
            value: 5,
            suffix: ' Styles',
            caption: 'Không rập khuôn một mẫu đơn điệu',
          },
          {
            id: 'ov-3',
            label: 'Trạng thái & Thiết bị',
            value: 3,
            suffix: ' Viewports',
            caption: 'Desktop · Tablet 768px · Mobile 390px',
          },
          {
            id: 'ov-4',
            label: 'Kiểm định Mã nguồn',
            value: 0,
            suffix: ' Lỗi TS',
            badgeText: 'Clean Build',
            badgeIntent: 'brand',
            caption: 'Tách gói tải động React.lazy siêu nhẹ',
          },
        ]}
      />

      {/* 8-Group Interactive Bento Directory */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <LayoutGrid className="h-5 w-5 text-brand" />
            <h3 className="text-lg font-bold text-fg-primary">
              8 Nhóm UI Components (Nhấn để mở Playground tương tác)
            </h3>
          </div>
          <span className="text-xs font-mono text-fg-tertiary">A → H</span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COMPONENT_GROUPS.map((group) => {
            const count = COMPONENT_REGISTRY.filter((c) => c.group === group.key).length;
            return (
              <HoverAnimation key={group.key} preset="lift">
                <button
                  type="button"
                  onClick={() => onNavigateSection(group.key)}
                  className="prism-focus-ring group/gcard flex h-full w-full flex-col justify-between gap-4 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 text-left shadow-tactile transition-colors hover:border-brand cursor-pointer"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-[9px] bg-brand-soft font-mono text-sm font-bold text-brand">
                        {group.key}
                      </span>
                      <Badge size="sm" intent="success">
                        {count} Specs
                      </Badge>
                    </div>
                    <h4 className="text-base font-bold text-fg-primary">
                      {group.title}
                    </h4>
                    <p className="text-xs text-fg-secondary leading-relaxed">
                      {group.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-bold text-brand">
                    <span>Mở Playground Nhóm {group.key}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover/gcard:translate-x-1" />
                  </span>
                </button>
              </HoverAnimation>
            );
          })}
        </div>
      </section>

      {/* Filter Components by 5 Visual Archetypes + One-Click Import Copy */}
      <section className="space-y-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-lg font-bold text-fg-primary flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-brand" />
              <span>Tra cứu Nhanh Mã Import theo Phong cách Thiết kế ({filteredSpecs.length})</span>
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Mọi Component đều có thể import trực tiếp từ <code className="font-mono text-brand">@/components</code>.
            </p>
          </div>

          <div className="overflow-x-auto pb-1">
            <ToggleButtonGroup
              size="sm"
              ariaLabel="Lọc theo phong cách thiết kế"
              value={selectedArchetype}
              onChange={(v) => setSelectedArchetype(v as 'all' | DesignArchetype)}
              options={ARCHETYPE_FILTERS}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filteredSpecs.map((spec) => {
            const copied = copiedId === spec.id;
            return (
              <div
                key={spec.id}
                className="flex items-center justify-between gap-3 rounded-[14px] border border-edge-subtle bg-surface-1 px-4 py-3 shadow-2xs transition-colors hover:border-edge-strong"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-bold text-fg-tertiary">
                      {spec.id}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigateSection(spec.group)}
                      className="text-sm font-bold text-fg-primary hover:text-brand truncate cursor-pointer text-left"
                    >
                      {spec.name}
                    </button>
                  </div>
                  <p className="text-[11px] text-fg-tertiary truncate">
                    &lt;{spec.codeName} /&gt; · {spec.archetype}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label={`Sao chép lệnh import ${spec.codeName}`}
                  onClick={() => copyImportSnippet(spec.id, spec.codeName)}
                  className="prism-focus-ring prism-touch-target inline-flex h-8 shrink-0 items-center gap-1 rounded-[8px] border border-edge-subtle bg-subtle px-2.5 text-xs font-semibold text-fg-secondary transition-colors hover:border-brand hover:text-brand cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-success" />
                      <span className="text-success-fg">Đã chép</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Import</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
