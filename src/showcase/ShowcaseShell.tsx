import { Suspense, lazy, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  Menu,
  Monitor,
  Moon,
  Palette,
  Search,
  Smartphone,
  Sun,
  Tablet,
  X,
} from 'lucide-react';
import { useTheme, type AccentPreset } from '@/context/ThemeContext';
import {
  COMPONENT_GROUPS,
  COMPONENT_REGISTRY,
  type ComponentGroupKey,
} from '@/registry/componentRegistry';
import { cn } from '@/lib/cn';
import { useEscapeKey, useScrollLock } from '@/hooks/useOverlayTriggers';

const GettingStartedView = lazy(() =>
  import('@/showcase/GettingStartedView').then((m) => ({ default: m.GettingStartedView })),
);
const DesignSystemView = lazy(() =>
  import('@/showcase/DesignSystemView').then((m) => ({ default: m.DesignSystemView })),
);
const ComponentDocView = lazy(() =>
  import('@/showcase/ComponentDocView').then((m) => ({ default: m.ComponentDocView })),
);

type ActivePage =
  | { kind: 'getting-started' }
  | { kind: 'tokens' }
  | { kind: 'component'; id: string };

type ViewportPreset = 'desktop' | 'tablet' | 'mobile';

const VIEWPORT_CONFIG: Record<
  ViewportPreset,
  { label: string; maxWidthClass: string; badge: string }
> = {
  desktop: { label: 'Desktop', maxWidthClass: 'max-w-full', badge: '100%' },
  tablet: { label: 'Tablet', maxWidthClass: 'max-w-[768px] mx-auto', badge: '768px' },
  mobile: { label: 'Mobile', maxWidthClass: 'max-w-[390px] mx-auto', badge: '390px' },
};

const ACCENT_SWATCHES: Array<{ key: AccentPreset; label: string; hex: string }> = [
  { key: 'indigo', label: 'Indigo', hex: '#4F46E5' },
  { key: 'violet', label: 'Violet', hex: '#7C3AED' },
  { key: 'ocean', label: 'Ocean', hex: '#0284C7' },
  { key: 'emerald', label: 'Emerald', hex: '#059669' },
  { key: 'rose', label: 'Rose', hex: '#E11D48' },
];

export function ShowcaseShell() {
  const { theme, toggleTheme, accent, setAccent } = useTheme();
  const [activePage, setActivePage] = useState<ActivePage>({ kind: 'getting-started' });
  const [openGroups, setOpenGroups] = useState<Record<ComponentGroupKey, boolean>>({
    A: true,
    B: false,
    C: false,
    D: true,
    E: false,
    F: false,
    G: false,
    H: false,
  });
  const [viewport, setViewport] = useState<ViewportPreset>('desktop');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEscapeKey(() => setMobileMenuOpen(false), mobileMenuOpen);
  useScrollLock(mobileMenuOpen);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchingComponents = useMemo(() => {
    if (!normalizedQuery) return COMPONENT_REGISTRY;
    return COMPONENT_REGISTRY.filter(
      (item) =>
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.codeName.toLowerCase().includes(normalizedQuery) ||
        item.summary.toLowerCase().includes(normalizedQuery),
    );
  }, [normalizedQuery]);

  const activeComponent = useMemo(() => {
    if (activePage.kind !== 'component') return null;
    return COMPONENT_REGISTRY.find((c) => c.id === activePage.id) ?? COMPONENT_REGISTRY[0];
  }, [activePage]);

  const openComponentPage = (componentId: string) => {
    const found = COMPONENT_REGISTRY.find((c) => c.id === componentId);
    if (found) {
      setOpenGroups((prev) => ({ ...prev, [found.group]: true }));
    }
    setActivePage({ kind: 'component', id: componentId });
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openStaticPage = (kind: 'getting-started' | 'tokens') => {
    setActivePage({ kind });
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleGroupAccordion = (key: ComponentGroupKey) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const renderSidebarNav = () => (
    <nav aria-label="Danh mục tài liệu Prism UI" className="space-y-6 text-sm">
      {/* Khối Bắt đầu */}
      <div className="space-y-1">
        <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-fg-tertiary">
          Bắt đầu
        </p>
        <button
          type="button"
          onClick={() => openStaticPage('getting-started')}
          className={cn(
            'prism-focus-ring flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors cursor-pointer',
            activePage.kind === 'getting-started'
              ? 'bg-subtle font-semibold text-fg-primary'
              : 'text-fg-secondary hover:bg-subtle/60 hover:text-fg-primary',
          )}
        >
          <BookOpen className="h-4 w-4 shrink-0" />
          <span>Hướng dẫn 3 bước</span>
        </button>

        <button
          type="button"
          onClick={() => openStaticPage('tokens')}
          className={cn(
            'prism-focus-ring flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors cursor-pointer',
            activePage.kind === 'tokens'
              ? 'bg-subtle font-semibold text-fg-primary'
              : 'text-fg-secondary hover:bg-subtle/60 hover:text-fg-primary',
          )}
        >
          <Palette className="h-4 w-4 shrink-0" />
          <span>Bảng màu &amp; Kiểu chữ</span>
        </button>
      </div>

      {/* Cây điều hướng từng Component theo 8 nhóm */}
      <div className="space-y-2">
        <p className="px-2.5 text-[11px] font-semibold uppercase tracking-wider text-fg-tertiary">
          Danh sách Component
        </p>

        {normalizedQuery && matchingComponents.length === 0 ? (
          <p className="px-2.5 py-3 text-xs text-fg-tertiary">
            Không tìm thấy Component phù hợp với "{searchQuery}".
          </p>
        ) : (
          <div className="space-y-1.5">
            {COMPONENT_GROUPS.map((group) => {
              const itemsInGroup = matchingComponents.filter((c) => c.group === group.key);
              if (itemsInGroup.length === 0) return null;

              const isExpanded = Boolean(normalizedQuery) || openGroups[group.key];
              const hasActiveChild =
                activePage.kind === 'component' &&
                itemsInGroup.some((c) => c.id === activePage.id);

              return (
                <div key={group.key} className="space-y-1">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => toggleGroupAccordion(group.key)}
                    className={cn(
                      'prism-focus-ring flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[13px] font-semibold transition-colors cursor-pointer',
                      hasActiveChild
                        ? 'text-fg-primary'
                        : 'text-fg-secondary hover:bg-subtle/60 hover:text-fg-primary',
                    )}
                  >
                    <span>{group.viTitle}</span>
                    <ChevronDown
                      className={cn(
                        'h-3.5 w-3.5 shrink-0 text-fg-tertiary transition-transform duration-150',
                        !isExpanded && '-rotate-90',
                      )}
                    />
                  </button>

                  {isExpanded && (
                    <div className="ml-3 border-l border-edge-subtle pl-2.5 space-y-0.5">
                      {itemsInGroup.map((comp) => {
                        const isSelected =
                          activePage.kind === 'component' && activePage.id === comp.id;

                        return (
                          <button
                            key={comp.id}
                            type="button"
                            onClick={() => openComponentPage(comp.id)}
                            className={cn(
                              'prism-focus-ring relative flex w-full items-center rounded-md px-2.5 py-1.5 text-left text-[13px] transition-colors cursor-pointer',
                              isSelected
                                ? 'bg-brand-soft/80 font-semibold text-brand before:absolute before:-left-[11px] before:top-1.5 before:bottom-1.5 before:w-[2px] before:rounded-full before:bg-brand'
                                : 'text-fg-secondary hover:bg-subtle/70 hover:text-fg-primary',
                            )}
                          >
                            <span className="truncate">{comp.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-fg-primary">
      {/* Topbar tối giản kiểu shadcn/ui · Vercel */}
      <header className="sticky top-0 z-30 h-14 border-b border-edge-subtle bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-6">
          {/* Logo tối giản */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở danh mục Component"
              className="prism-focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg border border-edge-subtle text-fg-secondary hover:bg-subtle lg:hidden cursor-pointer"
            >
              <Menu className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => openStaticPage('getting-started')}
              className="prism-focus-ring flex items-center gap-2.5 rounded-lg py-1 text-left cursor-pointer"
            >
              <span className="flex h-7.5 w-7.5 items-center justify-center rounded-lg text-xs font-bold text-white shadow-sm" style={{ background: 'var(--ds-gradient-brand)' }}>
                P
              </span>
              <span className="text-sm font-bold tracking-tight text-fg-primary">
                Prism UI
              </span>
              <span className="hidden sm:inline-flex rounded-full border border-brand-border bg-brand-soft px-2 py-0.5 text-[11px] font-semibold text-brand">
                v2.5
              </span>
            </button>
          </div>

          {/* Ô tìm kiếm Component gọn sạch */}
          <div className="relative hidden md:block w-full max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fg-tertiary" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm Component (vd: Button, Modal, Bảng, Ngày...)"
              className="prism-focus-ring h-9 w-full rounded-lg border border-edge-subtle bg-subtle/60 pl-8.5 pr-3 text-xs text-fg-primary placeholder:text-fg-tertiary transition-colors focus:border-edge-strong focus:bg-surface-1"
            />
          </div>

          {/* Bộ chọn màu chủ đạo trực tiếp + Khung nhìn & Sáng/Tối */}
          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label="Đổi màu chủ đạo toàn thư viện"
              className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-edge-subtle bg-subtle/80 px-2.5 py-1.5"
            >
              {ACCENT_SWATCHES.map((sw) => {
                const active = accent === sw.key;
                return (
                  <button
                    key={sw.key}
                    type="button"
                    title={`Tông màu: ${sw.label}`}
                    aria-label={`Tông màu ${sw.label}`}
                    aria-pressed={active}
                    onClick={() => setAccent(sw.key)}
                    style={{ backgroundColor: sw.hex }}
                    className={cn(
                      'prism-focus-ring h-4 w-4 rounded-full transition-transform duration-150 cursor-pointer',
                      active
                        ? 'scale-120 ring-2 ring-offset-2 ring-offset-canvas ring-fg-primary'
                        : 'opacity-75 hover:opacity-100 hover:scale-110',
                    )}
                  />
                );
              })}
            </div>

            <div
              role="group"
              aria-label="Mô phỏng kích thước màn hình"
              className="hidden sm:inline-flex items-center rounded-lg border border-edge-subtle bg-subtle p-0.5"
            >
              {(
                [
                  { key: 'desktop', icon: Monitor, title: 'Desktop' },
                  { key: 'tablet', icon: Tablet, title: 'Tablet (768px)' },
                  { key: 'mobile', icon: Smartphone, title: 'Mobile (390px)' },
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
                    'prism-focus-ring inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors cursor-pointer',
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
              aria-label={theme === 'light' ? 'Chuyển sang chế độ Tối' : 'Chuyển sang chế độ Sáng'}
              className="prism-focus-ring inline-flex h-9 items-center gap-1.5 rounded-lg border border-edge-subtle bg-surface-1 px-2.5 text-xs font-medium text-fg-secondary transition-colors hover:bg-subtle hover:text-fg-primary cursor-pointer"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Tối</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Sáng</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Ngăn kéo Menu trên Mobile */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col border-r border-edge-subtle bg-canvas p-4 shadow-modal overflow-y-auto">
            <div className="mb-3 flex items-center justify-between border-b border-edge-subtle pb-3">
              <span className="text-sm font-semibold">Danh mục Prism UI</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Đóng menu"
                className="prism-focus-ring inline-flex h-8 w-8 items-center justify-center rounded-md text-fg-secondary hover:bg-subtle cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative mb-4">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fg-tertiary" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm Component..."
                className="prism-focus-ring h-9 w-full rounded-lg border border-edge-subtle bg-subtle pl-8 pr-2.5 text-sm text-fg-primary placeholder:text-fg-tertiary"
              />
            </div>

            {renderSidebarNav()}
          </aside>
        </div>
      )}

      {/* Bố cục chính: Sidebar trái + Khung đọc tài liệu thoáng rộng */}
      <div className="mx-auto flex w-full max-w-[1400px] flex-1">
        <aside className="hidden lg:block w-64 shrink-0 border-r border-edge-subtle bg-canvas px-4 py-6 sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto">
          {renderSidebarNav()}
        </aside>

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-10 lg:px-12">
          {viewport !== 'desktop' && (
            <div className="mx-auto mb-6 flex max-w-3xl items-center justify-between rounded-lg border border-edge-subtle bg-subtle px-3.5 py-2 text-xs text-fg-secondary">
              <span>
                Khung mô phỏng <strong>{VIEWPORT_CONFIG[viewport].label}</strong> ({VIEWPORT_CONFIG[viewport].badge})
              </span>
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                className="font-medium text-fg-primary underline underline-offset-2 cursor-pointer"
              >
                Trở về 100%
              </button>
            </div>
          )}

          <div
            className={cn(
              'min-w-0 max-w-full transition-all duration-200',
              VIEWPORT_CONFIG[viewport].maxWidthClass,
              viewport !== 'desktop' &&
                'rounded-2xl border border-edge-default bg-canvas p-5 sm:p-7 shadow-floating',
            )}
          >
            <Suspense
              fallback={<div className="mx-auto h-64 max-w-3xl rounded-xl prism-shimmer" />}
            >
              {activePage.kind === 'getting-started' ? (
                <GettingStartedView onSelectComponent={openComponentPage} />
              ) : activePage.kind === 'tokens' ? (
                <DesignSystemView />
              ) : activeComponent ? (
                <ComponentDocView
                  component={activeComponent}
                  onSelectComponent={openComponentPage}
                />
              ) : null}
            </Suspense>
          </div>
        </main>
      </div>
    </div>
  );
}
