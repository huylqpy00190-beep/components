import { Suspense, lazy, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Code2,
  Compass,
  Copy,
  Layers,
  Menu,
  Monitor,
  Moon,
  Search,
  Smartphone,
  Sun,
  Tablet,
  X,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import {
  COMPONENT_GROUPS,
  COMPONENT_REGISTRY,
  type ComponentGroupKey,
  type PriorityTier,
} from '@/registry/componentRegistry';
const LibraryOverviewView = lazy(() =>
  import('@/showcase/LibraryOverviewView').then((m) => ({ default: m.LibraryOverviewView })),
);
const DesignSystemView = lazy(() =>
  import('@/showcase/DesignSystemView').then((m) => ({ default: m.DesignSystemView })),
);
const ButtonShowcase = lazy(() =>
  import('@/showcase/ButtonShowcase').then((m) => ({ default: m.ButtonShowcase })),
);
const CardShowcase = lazy(() =>
  import('@/showcase/CardShowcase').then((m) => ({ default: m.CardShowcase })),
);
const NavigationShowcase = lazy(() =>
  import('@/showcase/NavigationShowcase').then((m) => ({ default: m.NavigationShowcase })),
);
const FormShowcase = lazy(() =>
  import('@/showcase/FormShowcase').then((m) => ({ default: m.FormShowcase })),
);
const DataDisplayShowcase = lazy(() =>
  import('@/showcase/DataDisplayShowcase').then((m) => ({ default: m.DataDisplayShowcase })),
);
const FeedbackShowcase = lazy(() =>
  import('@/showcase/FeedbackShowcase').then((m) => ({ default: m.FeedbackShowcase })),
);
const VisualShowcase = lazy(() =>
  import('@/showcase/VisualShowcase').then((m) => ({ default: m.VisualShowcase })),
);
const DashboardShowcase = lazy(() =>
  import('@/showcase/DashboardShowcase').then((m) => ({ default: m.DashboardShowcase })),
);
import { cn } from '@/lib/cn';
import { useEscapeKey, useScrollLock } from '@/hooks/useOverlayTriggers';
import { getComponentUsageExample } from '@/showcase/usageExamples';

type ActiveSection = 'overview' | 'design-system' | ComponentGroupKey;
type ViewportPreset = 'desktop' | 'tablet' | 'mobile';

const VIEWPORT_CONFIG: Record<ViewportPreset, { label: string; maxWidthClass: string; badge: string }> = {
  desktop: { label: 'Desktop', maxWidthClass: 'max-w-full', badge: 'Fluid 100%' },
  tablet: { label: 'Tablet', maxWidthClass: 'max-w-[768px] mx-auto', badge: '768px' },
  mobile: { label: 'Mobile', maxWidthClass: 'max-w-[390px] mx-auto', badge: '390px' },
};

const PRIORITY_BADGE_STYLES: Record<PriorityTier, string> = {
  P0: 'bg-brand-soft text-brand border-brand-border',
  P1: 'bg-success-soft text-success-fg border-success-border',
  P2: 'bg-info-soft text-info-fg border-info-border',
  P3: 'bg-accent-violet-soft text-accent-violet border-edge-subtle',
};

export function ShowcaseShell() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<ActiveSection>('overview');
  const [viewport, setViewport] = useState<ViewportPreset>('desktop');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedCodeIds, setExpandedCodeIds] = useState<Record<string, boolean>>({});
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  useEscapeKey(() => setMobileMenuOpen(false), mobileMenuOpen);
  useScrollLock(mobileMenuOpen);

  const readyCount = useMemo(
    () => COMPONENT_REGISTRY.filter((item) => item.status === 'ready').length,
    [],
  );

  const filteredComponents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return COMPONENT_REGISTRY.filter((item) => {
      // Khi có từ khóa tìm kiếm, tìm trên toàn bộ 81 Components thuộc cả 8 nhóm
      if (query) {
        return (
          item.name.toLowerCase().includes(query) ||
          item.codeName.toLowerCase().includes(query) ||
          item.archetype.toLowerCase().includes(query) ||
          item.summary.toLowerCase().includes(query) ||
          item.id.toLowerCase().includes(query)
        );
      }
      return activeSection === 'design-system' || activeSection === 'overview'
        ? true
        : item.group === activeSection;
    });
  }, [activeSection, searchQuery]);

  const currentGroupMeta = useMemo(
    () => COMPONENT_GROUPS.find((g) => g.key === activeSection),
    [activeSection],
  );

  const selectSection = (section: ActiveSection) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
  };

  const renderSidebarNav = () => (
    <nav aria-label="Danh mục thư viện UI" className="space-y-6">
      <div>
        <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-fg-tertiary">
          Nền tảng hệ thống
        </p>
        <div className="mt-1.5 space-y-1">
          <button
            type="button"
            onClick={() => selectSection('overview')}
            className={cn(
              'prism-focus-ring flex w-full items-center justify-between rounded-[var(--ds-radius-md)] px-3 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer',
              activeSection === 'overview'
                ? 'bg-brand-soft text-brand font-semibold'
                : 'text-fg-secondary hover:bg-surface-3 hover:text-fg-primary',
            )}
          >
            <span className="flex items-center gap-2.5">
              <Compass className="h-4 w-4 shrink-0" />
              <span>Tổng quan Thư viện</span>
            </span>
            <span className="prism-nums rounded-full bg-brand-soft px-2 py-0.5 text-[11px] font-semibold text-brand">
              81/81
            </span>
          </button>

          <button
            type="button"
            onClick={() => selectSection('design-system')}
            className={cn(
              'prism-focus-ring flex w-full items-center justify-between rounded-[var(--ds-radius-md)] px-3 py-2.5 text-left text-sm font-medium transition-colors cursor-pointer',
              activeSection === 'design-system'
                ? 'bg-brand-soft text-brand font-semibold'
                : 'text-fg-secondary hover:bg-surface-3 hover:text-fg-primary',
            )}
          >
            <span className="flex items-center gap-2.5">
              <Layers className="h-4 w-4 shrink-0" />
              <span>Design System</span>
            </span>
            <span className="rounded-full bg-success-soft px-2 py-0.5 text-[11px] font-semibold text-success-fg">
              Tokens
            </span>
          </button>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between px-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-fg-tertiary">
            8 Nhóm Components
          </p>
          <span className="text-[11px] font-mono text-fg-tertiary prism-nums">
            {readyCount}/{COMPONENT_REGISTRY.length}
          </span>
        </div>
        <div className="mt-1.5 space-y-1">
          {COMPONENT_GROUPS.map((group) => {
            const itemsInGroup = COMPONENT_REGISTRY.filter((c) => c.group === group.key);
            const readyInGroup = itemsInGroup.filter((c) => c.status === 'ready').length;
            const isActive = activeSection === group.key;

            return (
              <button
                key={group.key}
                type="button"
                onClick={() => selectSection(group.key)}
                className={cn(
                  'prism-focus-ring flex w-full items-center justify-between rounded-[var(--ds-radius-md)] px-3 py-2 text-left text-sm transition-colors',
                  isActive
                    ? 'bg-brand-soft text-brand font-semibold'
                    : 'text-fg-secondary hover:bg-surface-3 hover:text-fg-primary',
                )}
              >
                <span className="truncate">
                  <span className="font-mono text-xs opacity-75 mr-2">{group.key}.</span>
                  {group.title.replace(' Components', '')}
                </span>
                <span className="ml-2 shrink-0 rounded-full border border-edge-subtle bg-surface-1 px-2 py-0.5 text-[11px] font-mono text-fg-tertiary prism-nums">
                  {readyInGroup}/{itemsInGroup.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-canvas text-fg-primary flex flex-col">
      {/* Top Sticky Control Header */}
      <header className="sticky top-0 z-30 h-16 border-b border-edge-subtle prism-glass">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở danh mục điều hướng"
              className="prism-focus-ring inline-flex h-10 w-10 items-center justify-center rounded-[var(--ds-radius-md)] border border-edge-subtle bg-surface-1 text-fg-primary lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2.5">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-[var(--ds-radius-md)] text-sm font-bold text-white shadow-tactile"
                style={{ background: 'var(--ds-gradient-brand)' }}
              >
                PC
              </div>
              <div>
                <h1 className="text-sm sm:text-base font-bold tracking-tight leading-none">
                  PRISM CRAFT UI
                </h1>
                <p className="mt-0.5 text-[11px] text-fg-tertiary hidden sm:block">
                  Multi-Archetype Component Library · 81 Specs
                </p>
              </div>
            </div>
          </div>

          {/* Search Filter */}
          <div className="relative hidden md:block flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-tertiary" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm nhanh trong 81 Components (vd: Button, Bento, Glass...)"
              className="prism-focus-ring h-10 w-full rounded-[var(--ds-radius-md)] border border-edge-default bg-surface-1 pl-9 pr-3 text-sm text-fg-primary placeholder:text-fg-tertiary transition-colors hover:border-edge-strong"
            />
          </div>

          {/* Viewport Simulator & Theme Toggle */}
          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label="Chế độ xem trước kích thước màn hình"
              className="hidden sm:inline-flex items-center rounded-[var(--ds-radius-md)] border border-edge-subtle bg-subtle p-1"
            >
              {(
                [
                  { key: 'desktop', icon: Monitor, title: 'Khung Desktop (100%)' },
                  { key: 'tablet', icon: Tablet, title: 'Khung Tablet (768px)' },
                  { key: 'mobile', icon: Smartphone, title: 'Khung Mobile (390px)' },
                ] as const
              ).map(({ key, icon: Icon, title }) => (
                <button
                  key={key}
                  type="button"
                  title={title}
                  aria-label={title}
                  aria-pressed={viewport === key}
                  onClick={() => setViewport(key)}
                  className={cn(
                    'prism-focus-ring inline-flex h-8 items-center gap-1.5 rounded-[var(--ds-radius-sm)] px-2.5 text-xs font-medium transition-all',
                    viewport === key
                      ? 'bg-surface-1 text-fg-primary shadow-tactile'
                      : 'text-fg-tertiary hover:text-fg-primary',
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden xl:inline">{VIEWPORT_CONFIG[key].label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Chuyển sang giao diện Tối' : 'Chuyển sang giao diện Sáng'}
              className="prism-focus-ring inline-flex h-10 items-center gap-2 rounded-[var(--ds-radius-md)] border border-edge-default bg-surface-1 px-3 text-xs font-semibold text-fg-primary shadow-tactile transition-colors hover:bg-surface-3"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="h-4 w-4 text-brand" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              ) : (
                <>
                  <Sun className="h-4 w-4 text-warning" />
                  <span className="hidden sm:inline">Light</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col border-r border-edge-subtle bg-surface-1 p-4 shadow-modal overflow-y-auto">
            <div className="mb-4 flex items-center justify-between pb-3 border-b border-edge-subtle">
              <span className="text-sm font-bold">Danh mục Thư viện</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Đóng menu"
                className="prism-focus-ring inline-flex h-9 w-9 items-center justify-center rounded-[var(--ds-radius-md)] text-fg-secondary hover:bg-surface-3"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {renderSidebarNav()}
          </aside>
        </div>
      )}

      {/* Main Workspace Layout */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1">
        {/* Desktop Persistent Sidebar */}
        <aside className="hidden lg:block w-68 shrink-0 border-r border-edge-subtle bg-surface-1/60 p-5 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
          {renderSidebarNav()}
        </aside>

        {/* Responsive Preview Canvas */}
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
          {/* Mobile Search Input */}
          <div className="relative mb-5 md:hidden">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-tertiary" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm kiếm trong 81 Components..."
              className="prism-focus-ring h-11 w-full rounded-[var(--ds-radius-md)] border border-edge-default bg-surface-1 pl-9 pr-3 text-base text-fg-primary placeholder:text-fg-tertiary"
            />
          </div>

          {/* Viewport Frame Indicator when simulating Tablet or Mobile */}
          {viewport !== 'desktop' && (
            <div className="mb-4 flex items-center justify-between rounded-[var(--ds-radius-md)] border border-brand-border bg-brand-soft px-4 py-2 text-xs text-brand">
              <span>
                Đang mô phỏng khung nhìn <strong>{VIEWPORT_CONFIG[viewport].label}</strong> ({VIEWPORT_CONFIG[viewport].badge})
              </span>
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                className="font-semibold underline underline-offset-2"
              >
                Trở về toàn khung
              </button>
            </div>
          )}

          <div
            className={cn(
              'transition-all duration-300',
              VIEWPORT_CONFIG[viewport].maxWidthClass,
              viewport !== 'desktop' &&
                'rounded-[var(--ds-radius-2xl)] border-2 border-dashed border-edge-default bg-canvas p-4 sm:p-6 shadow-floating',
            )}
          >
            {activeSection === 'overview' && !searchQuery.trim() ? (
              <Suspense
                fallback={<div className="h-64 rounded-[var(--ds-radius-xl)] prism-shimmer" />}
              >
                <LibraryOverviewView onNavigateSection={selectSection} />
              </Suspense>
            ) : activeSection === 'design-system' && !searchQuery.trim() ? (
              <Suspense
                fallback={<div className="h-64 rounded-[var(--ds-radius-xl)] prism-shimmer" />}
              >
                <DesignSystemView />
              </Suspense>
            ) : (
              <div className="space-y-6">
                <div className="border-b border-edge-subtle pb-4">
                  <h2 className="text-xl sm:text-2xl font-bold text-fg-primary">
                    {searchQuery.trim()
                      ? `Kết quả lọc Component (${filteredComponents.length})`
                      : currentGroupMeta?.viTitle}
                  </h2>
                  <p className="mt-1 text-sm text-fg-secondary">
                    {searchQuery.trim()
                      ? `Từ khóa "${searchQuery}" trên danh mục kế hoạch 81 UI Components.`
                      : currentGroupMeta?.description}
                  </p>
                </div>

                {!searchQuery.trim() && (
                  <Suspense
                    fallback={<div className="h-64 rounded-[var(--ds-radius-xl)] prism-shimmer" />}
                  >
                    {activeSection === 'A' && <ButtonShowcase />}
                    {activeSection === 'B' && <CardShowcase />}
                    {activeSection === 'C' && <NavigationShowcase />}
                    {activeSection === 'D' && <FormShowcase />}
                    {activeSection === 'E' && <DataDisplayShowcase />}
                    {activeSection === 'F' && <FeedbackShowcase />}
                    {activeSection === 'G' && <VisualShowcase />}
                    {activeSection === 'H' && <DashboardShowcase />}
                  </Suspense>
                )}

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {filteredComponents.map((comp) => (
                    <article
                      key={comp.id}
                      className="flex flex-col justify-between rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 shadow-tactile transition-all duration-150 hover:border-edge-strong hover:shadow-raised"
                    >
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="rounded-[var(--ds-radius-xs)] bg-subtle px-2 py-0.5 font-mono text-xs font-semibold text-fg-secondary">
                              {comp.id}
                            </span>
                            <span
                              className={cn(
                                'rounded-full border px-2 py-0.5 text-[11px] font-semibold',
                                PRIORITY_BADGE_STYLES[comp.priority],
                              )}
                            >
                              {comp.priority}
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-fg-tertiary">
                            {comp.status === 'ready' ? (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                                <span className="text-success-fg">Đã sẵn sàng</span>
                              </>
                            ) : (
                              <>
                                <Clock className="h-3.5 w-3.5" />
                                <span>Đợt {comp.batch}</span>
                              </>
                            )}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-base font-bold text-fg-primary">{comp.name}</h3>
                          <code className="text-xs font-mono text-brand">&lt;{comp.codeName} /&gt;</code>
                        </div>

                        <p className="text-sm text-fg-secondary leading-relaxed">{comp.summary}</p>
                      </div>

                      <div className="mt-4 space-y-3 border-t border-edge-subtle pt-3 text-xs text-fg-tertiary">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span>
                            Phong cách:{' '}
                            <strong className="font-medium text-fg-secondary">
                              {comp.archetype}
                            </strong>
                          </span>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              aria-expanded={Boolean(expandedCodeIds[comp.id])}
                              onClick={() =>
                                setExpandedCodeIds((prev) => ({
                                  ...prev,
                                  [comp.id]: !prev[comp.id],
                                }))
                              }
                              className="prism-focus-ring inline-flex items-center gap-1 rounded-[6px] border border-edge-subtle bg-subtle px-2 py-1 font-semibold text-fg-secondary transition-colors hover:border-brand hover:text-brand cursor-pointer"
                            >
                              <Code2 className="h-3.5 w-3.5" />
                              <span>
                                {expandedCodeIds[comp.id] ? 'Ẩn ví dụ' : 'Ví dụ sử dụng'}
                              </span>
                            </button>

                            {searchQuery.trim() ? (
                              <button
                                type="button"
                                onClick={() => {
                                  setSearchQuery('');
                                  selectSection(comp.group);
                                }}
                                className="inline-flex items-center gap-1 font-semibold text-brand hover:underline cursor-pointer"
                              >
                                <span>Mở Nhóm {comp.group}</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            ) : (
                              <span className="font-mono">Nhóm {comp.group}</span>
                            )}
                          </div>
                        </div>

                        {expandedCodeIds[comp.id] && (() => {
                          const exampleCode = getComponentUsageExample(
                            comp.id,
                            comp.codeName,
                            comp.group,
                          );
                          const isCopied = copiedCodeId === comp.id;
                          return (
                            <div className="rounded-[10px] border border-edge-default bg-slate-950 p-3 text-slate-100">
                              <div className="mb-1.5 flex items-center justify-between text-[11px] text-slate-400">
                                <span className="font-mono">Ví dụ JSX · {comp.codeName}</span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    navigator.clipboard?.writeText(exampleCode);
                                    setCopiedCodeId(comp.id);
                                    window.setTimeout(() => {
                                      setCopiedCodeId((curr) =>
                                        curr === comp.id ? null : curr,
                                      );
                                    }, 1500);
                                  }}
                                  className="inline-flex items-center gap-1 font-semibold text-cyan-300 hover:underline cursor-pointer"
                                >
                                  {isCopied ? (
                                    <>
                                      <Check className="h-3 w-3 text-emerald-400" />
                                      <span className="text-emerald-300">Đã sao chép</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="h-3 w-3" />
                                      <span>Chép JSX</span>
                                    </>
                                  )}
                                </button>
                              </div>
                              <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed text-slate-200">
                                <code>{exampleCode}</code>
                              </pre>
                            </div>
                          );
                        })()}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
