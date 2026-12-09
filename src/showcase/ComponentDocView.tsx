import { Suspense, lazy, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy } from 'lucide-react';
import {
  COMPONENT_GROUPS,
  COMPONENT_REGISTRY,
  type ComponentSpecItem,
} from '@/registry/componentRegistry';
import { COMPONENT_DOCS_META } from '@/showcase/componentDocsMeta';
import { getComponentUsageExample } from '@/showcase/usageExamples';
import { cn } from '@/lib/cn';

const CoreComponentPreviews = lazy(() =>
  import('@/showcase/previews/CoreComponentPreviews').then((m) => ({
    default: m.CoreComponentPreviews,
  })),
);

const DataAndAppPreviews = lazy(() =>
  import('@/showcase/previews/DataAndAppPreviews').then((m) => ({
    default: m.DataAndAppPreviews,
  })),
);

export interface ComponentDocViewProps {
  component: ComponentSpecItem;
  onSelectComponent: (componentId: string) => void;
}

const CORE_GROUPS = new Set(['A', 'B', 'C', 'D']);

export function ComponentDocView({ component, onSelectComponent }: ComponentDocViewProps) {
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  const [copiedTarget, setCopiedTarget] = useState<'import' | 'jsx' | null>(null);

  // Mỗi khi đổi sang Component khác thì mở sẵn tab Xem trực tiếp
  useEffect(() => {
    setActiveTab('preview');
    setCopiedTarget(null);
  }, [component.id]);

  const groupMeta = COMPONENT_GROUPS.find((g) => g.key === component.group);
  const docMeta = COMPONENT_DOCS_META[component.id];
  const fullExampleCode = getComponentUsageExample(
    component.id,
    component.codeName,
    component.group,
  );
  const importLine = fullExampleCode.split('\n')[0] ?? `import { ${component.codeName} } from '@/components';`;

  const currentIndex = COMPONENT_REGISTRY.findIndex((c) => c.id === component.id);
  const prevComp = currentIndex > 0 ? COMPONENT_REGISTRY[currentIndex - 1] : null;
  const nextComp =
    currentIndex >= 0 && currentIndex < COMPONENT_REGISTRY.length - 1
      ? COMPONENT_REGISTRY[currentIndex + 1]
      : null;

  const copyText = (target: 'import' | 'jsx', text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedTarget(target);
    window.setTimeout(() => {
      setCopiedTarget((curr) => (curr === target ? null : curr));
    }, 1500);
  };

  return (
    <article key={component.id} className="prism-pop-enter mx-auto max-w-4xl space-y-10 pb-14">
      {/* 1. Đường dẫn nhóm & Tiêu đề rõ ràng, không mã thừa */}
      <header className="space-y-4">
        <div className="flex items-center gap-1.5 text-xs text-fg-tertiary">
          <span>{groupMeta?.viTitle}</span>
          <span>/</span>
          <span className="font-medium text-fg-primary">{component.name}</span>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-fg-primary">
            {component.name}
          </h1>
          <code className="rounded-md border border-edge-subtle bg-subtle px-2.5 py-1 font-mono text-xs text-fg-secondary">
            &lt;{component.codeName} /&gt;
          </code>
        </div>

        <p className="text-sm sm:text-base text-fg-secondary leading-relaxed">
          {component.summary}
        </p>

        {docMeta?.whenToUse && (
          <div className="rounded-lg border border-edge-subtle bg-subtle/60 px-4 py-3 text-xs sm:text-sm text-fg-secondary leading-relaxed">
            <strong className="font-semibold text-fg-primary">Khi nào nên dùng: </strong>
            {docMeta.whenToUse}
          </div>
        )}
      </header>

      {/* 2. Dòng lệnh Import nhanh 1-click */}
      <section className="space-y-2" aria-label="Lệnh Import">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-fg-tertiary">
          1. Lệnh Import
        </h2>
        <div className="flex items-center justify-between gap-3 rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-2.5 text-xs text-zinc-200 [color-scheme:dark]">
          <code className="overflow-x-auto font-mono whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">{importLine}</code>
          <button
            type="button"
            onClick={() => copyText('import', importLine)}
            className="prism-focus-ring inline-flex shrink-0 items-center gap-1.5 rounded-md px-2 py-1 font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white cursor-pointer"
          >
            {copiedTarget === 'import' ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400">Đã chép</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Chép</span>
              </>
            )}
          </button>
        </div>
      </section>

      {/* 3. Khung Xem trực tiếp & Code mẫu kiểu shadcn/ui */}
      <section className="space-y-3" aria-label="Xem thử và mã nguồn mẫu">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center rounded-lg border border-edge-subtle bg-subtle p-1">
            <button
              type="button"
              onClick={() => setActiveTab('preview')}
              className={cn(
                'prism-focus-ring rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                activeTab === 'preview'
                  ? 'bg-surface-1 text-fg-primary shadow-tactile'
                  : 'text-fg-tertiary hover:text-fg-primary',
              )}
            >
              Xem trực tiếp
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('code')}
              className={cn(
                'prism-focus-ring rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                activeTab === 'code'
                  ? 'bg-surface-1 text-fg-primary shadow-tactile'
                  : 'text-fg-tertiary hover:text-fg-primary',
              )}
            >
              Code mẫu
            </button>
          </div>

          <button
            type="button"
            onClick={() => copyText('jsx', fullExampleCode)}
            className="prism-focus-ring inline-flex items-center gap-1.5 rounded-lg border border-edge-subtle bg-surface-1 px-3 py-1.5 text-xs font-medium text-fg-secondary transition-colors hover:border-edge-strong hover:text-fg-primary cursor-pointer"
          >
            {copiedTarget === 'jsx' ? (
              <>
                <Check className="h-3.5 w-3.5 text-success" />
                <span className="text-success-fg">Đã sao chép Code</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Sao chép Code mẫu</span>
              </>
            )}
          </button>
        </div>

        {activeTab === 'preview' ? (
          <div className="prism-preview-stage relative flex min-h-[340px] w-full items-center justify-center overflow-hidden rounded-2xl border border-edge-subtle p-6 sm:p-10 shadow-tactile">
            <Suspense
              fallback={<div className="h-32 w-full max-w-md rounded-xl prism-shimmer" />}
            >
              {CORE_GROUPS.has(component.group) ? (
                <CoreComponentPreviews key={component.id} id={component.id} />
              ) : (
                <DataAndAppPreviews key={component.id} id={component.id} />
              )}
            </Suspense>
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-100 [color-scheme:dark]">
            <div className="flex items-center justify-between border-b border-zinc-800/80 px-4 py-2.5 text-xs text-zinc-400">
              <span className="font-mono">{component.codeName}.example.tsx</span>
              <button
                type="button"
                onClick={() => copyText('jsx', fullExampleCode)}
                className="prism-focus-ring inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white cursor-pointer"
              >
                {copiedTarget === 'jsx' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Đã chép</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Sao chép</span>
                  </>
                )}
              </button>
            </div>
            <pre className="overflow-x-auto p-4 sm:p-5 font-mono text-xs leading-relaxed text-zinc-200">
              <code>{fullExampleCode}</code>
            </pre>
          </div>
        )}
      </section>

      {/* 4. Bảng giải thích Props dễ hiểu */}
      {docMeta?.props && docMeta.props.length > 0 && (
        <section className="space-y-3" aria-label="Bảng tham chiếu Props">
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-fg-primary">
              Các thuộc tính (Props) thường dùng
            </h2>
            <p className="text-xs text-fg-secondary">
              Truyền các thuộc tính dưới đây vào thẻ <code className="font-mono text-fg-primary">&lt;{component.codeName} /&gt;</code> để tùy biến theo dữ liệu thực tế của bạn.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-edge-subtle bg-surface-1">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-edge-subtle bg-subtle/60 text-xs font-medium text-fg-secondary">
                  <th className="px-4 py-3">Tên Prop</th>
                  <th className="px-4 py-3">Kiểu dữ liệu</th>
                  <th className="px-4 py-3">Mặc định</th>
                  <th className="px-4 py-3">Giải thích cách dùng</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-edge-subtle">
                {docMeta.props.map((prop) => (
                  <tr key={prop.name} className="align-top">
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-fg-primary whitespace-nowrap">
                      {prop.name}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-fg-secondary">
                      {prop.type}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-fg-tertiary whitespace-nowrap">
                      {prop.defaultValue ?? '—'}
                    </td>
                    <td className="px-4 py-3 text-xs sm:text-sm text-fg-secondary leading-relaxed">
                      {prop.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 5. Điều hướng Component Trước / Tiếp theo */}
      <nav
        aria-label="Chuyển Component trước hoặc sau"
        className="flex items-center justify-between gap-4 border-t border-edge-subtle pt-6"
      >
        {prevComp ? (
          <button
            type="button"
            onClick={() => onSelectComponent(prevComp.id)}
            className="prism-focus-ring group inline-flex items-center gap-2 rounded-lg border border-edge-subtle bg-surface-1 px-3.5 py-2 text-left text-xs font-medium text-fg-secondary transition-colors hover:border-edge-strong hover:text-fg-primary cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:-translate-x-0.5" />
            <span className="truncate">{prevComp.name}</span>
          </button>
        ) : (
          <span />
        )}

        {nextComp ? (
          <button
            type="button"
            onClick={() => onSelectComponent(nextComp.id)}
            className="prism-focus-ring group inline-flex items-center gap-2 rounded-lg border border-edge-subtle bg-surface-1 px-3.5 py-2 text-right text-xs font-medium text-fg-secondary transition-colors hover:border-edge-strong hover:text-fg-primary cursor-pointer"
          >
            <span className="truncate">{nextComp.name}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </button>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
