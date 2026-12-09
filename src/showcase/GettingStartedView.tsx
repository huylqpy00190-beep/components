import { useState } from 'react';
import { ArrowRight, Check, Copy, Send } from 'lucide-react';
import {
  InputField,
  PrimaryButton,
  SelectField,
  ToggleSwitch,
  useToast,
} from '@/components';
import { COMPONENT_GROUPS, COMPONENT_REGISTRY } from '@/registry/componentRegistry';
import { cn } from '@/lib/cn';

export interface GettingStartedViewProps {
  onSelectComponent: (componentId: string) => void;
}

const STEP_1_CODE = `// src/App.tsx
import '@/styles/index.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { ToastProvider } from '@/components';

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        {/* Đặt các trang ứng dụng của bạn tại đây */}
      </ToastProvider>
    </ThemeProvider>
  );
}`;

const STEP_2_CODE = `import {
  PrimaryButton,
  InputField,
  SelectField,
  Modal,
  DataTable,
} from '@/components';`;

const STEP_3_CODE = `import { useState } from 'react';
import { InputField, SelectField, ToggleSwitch, PrimaryButton, useToast } from '@/components';

export function InviteMemberForm() {
  const toast = useToast();
  const [email, setEmail] = useState('minh.anh@congty.vn');
  const [role, setRole] = useState('editor');
  const [sendWelcome, setSendWelcome] = useState(true);

  const handleInvite = () => {
    if (!email.includes('@')) {
      toast.error('Email chưa hợp lệ', 'Vui lòng nhập đúng định dạng email.');
      return;
    }
    toast.success('Đã gửi lời mời', \`Đã mời \${email} với quyền \${role}.\`);
  };

  return (
    <div className="max-w-md space-y-4 rounded-xl border border-edge-subtle bg-surface-1 p-6">
      <div>
        <h3 className="text-base font-semibold text-fg-primary">Mời thành viên mới</h3>
        <p className="text-xs text-fg-secondary">Cấp quyền truy cập nhanh vào không gian làm việc.</p>
      </div>

      <InputField
        label="Địa chỉ Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="ten@congty.vn"
      />

      <SelectField
        label="Vai trò"
        searchable={false}
        clearable={false}
        value={role}
        onChange={(v) => setRole(String(v))}
        options={[
          { value: 'admin', label: 'Quản trị viên (Toàn quyền)' },
          { value: 'editor', label: 'Biên tập viên (Chỉnh sửa)' },
          { value: 'viewer', label: 'Người xem (Chỉ đọc)' },
        ]}
      />

      <ToggleSwitch
        checked={sendWelcome}
        onChange={setSendWelcome}
        label="Gửi kèm email hướng dẫn bắt đầu"
      />

      <PrimaryButton fullWidth onClick={handleInvite}>
        Gửi lời mời
      </PrimaryButton>
    </div>
  );
}`;

function CodeSnippetBox({ code, id, copiedId, onCopy }: {
  code: string;
  id: string;
  copiedId: string | null;
  onCopy: (id: string, text: string) => void;
}) {
  const isCopied = copiedId === id;
  return (
    <div className="relative overflow-hidden rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-100 [color-scheme:dark]">
      <div className="flex items-center justify-between border-b border-zinc-800/80 px-3.5 py-2 text-xs text-zinc-400">
        <span className="font-mono">TSX</span>
        <button
          type="button"
          onClick={() => onCopy(id, code)}
          className="prism-focus-ring inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white cursor-pointer"
        >
          {isCopied ? (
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
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-200">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function GettingStartedView({ onSelectComponent }: GettingStartedViewProps) {
  const toast = useToast();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [demoTab, setDemoTab] = useState<'preview' | 'code'>('preview');

  // State cho ví dụ trực tiếp Bước 3
  const [email, setEmail] = useState('minh.anh@congty.vn');
  const [role, setRole] = useState('editor');
  const [sendWelcome, setSendWelcome] = useState(true);
  const [emailError, setEmailError] = useState('');

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((curr) => (curr === id ? null : curr));
    }, 1600);
  };

  const handleDemoSubmit = () => {
    if (!email.trim() || !email.includes('@')) {
      setEmailError('Vui lòng nhập đúng định dạng email (ví dụ: ten@congty.vn).');
      return;
    }
    setEmailError('');
    const roleLabel =
      role === 'admin' ? 'Quản trị viên' : role === 'editor' ? 'Biên tập viên' : 'Người xem';
    toast.success('Đã gửi lời mời thành công', `${email} · Quyền: ${roleLabel}`);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-12 pb-12">
      {/* Header tối giản kiểu shadcn/ui */}
      <header className="space-y-3 border-b border-edge-subtle pb-8">
        <p className="text-xs font-medium text-fg-tertiary">Hướng dẫn sử dụng</p>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-fg-primary">
          Bắt đầu với Prism UI trong 3 bước
        </h1>
        <p className="text-sm sm:text-base text-fg-secondary leading-relaxed">
          Prism UI là bộ thành phần giao diện React dựng sẵn (Nút bấm, Biểu mẫu, Bảng dữ liệu, Hộp thoại, Biểu đồ).
          Chọn bất kỳ Component nào ở thanh menu bên trái để xem giao diện thực tế, chép code mẫu và tra cứu bảng Props.
        </p>
        <div className="pt-2">
          <PrimaryButton
            size="sm"
            onClick={() => onSelectComponent('A1')}
            rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
          >
            Xem Component đầu tiên (Button)
          </PrimaryButton>
        </div>
      </header>

      {/* 3 Bước tích hợp */}
      <section className="space-y-8" aria-label="3 bước sử dụng">
        {/* Bước 1 */}
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fg-primary text-xs font-semibold text-canvas">
              1
            </span>
            <h2 className="text-base sm:text-lg font-semibold text-fg-primary">
              Bọc Provider ở gốc ứng dụng
            </h2>
          </div>
          <p className="pl-8.5 text-sm text-fg-secondary leading-relaxed">
            Mở file gốc <code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg-primary">src/App.tsx</code>, nạp CSS hệ thống và bọc ứng dụng bằng <code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg-primary">ThemeProvider</code> cùng <code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg-primary">ToastProvider</code> một lần duy nhất.
          </p>
          <div className="pl-0 sm:pl-8.5">
            <CodeSnippetBox
              id="step-1"
              code={STEP_1_CODE}
              copiedId={copiedId}
              onCopy={handleCopy}
            />
          </div>
        </div>

        {/* Bước 2 */}
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fg-primary text-xs font-semibold text-canvas">
              2
            </span>
            <h2 className="text-base sm:text-lg font-semibold text-fg-primary">
              Import đúng Component bạn cần
            </h2>
          </div>
          <p className="pl-8.5 text-sm text-fg-secondary leading-relaxed">
            Toàn bộ thư viện đều xuất từ một đường dẫn duy nhất là <code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg-primary">@/components</code>. Bạn không cần nhớ đường dẫn thư mục con phức tạp.
          </p>
          <div className="pl-0 sm:pl-8.5">
            <CodeSnippetBox
              id="step-2"
              code={STEP_2_CODE}
              copiedId={copiedId}
              onCopy={handleCopy}
            />
          </div>
        </div>

        {/* Bước 3 */}
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fg-primary text-xs font-semibold text-canvas">
              3
            </span>
            <h2 className="text-base sm:text-lg font-semibold text-fg-primary">
              Truyền dữ liệu qua Props và sử dụng ngay
            </h2>
          </div>
          <p className="pl-8.5 text-sm text-fg-secondary leading-relaxed">
            Dưới đây là ví dụ ghép 4 Component (<code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg-primary">InputField</code>, <code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg-primary">SelectField</code>, <code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg-primary">ToggleSwitch</code>, <code className="rounded bg-subtle px-1.5 py-0.5 font-mono text-xs text-fg-primary">PrimaryButton</code>) thành một form mời thành viên hoàn chỉnh. Hãy bấm thử trực tiếp hoặc chuyển sang tab <strong>Code mẫu</strong>.
          </p>

          <div className="pl-0 sm:pl-8.5 space-y-3">
            <div className="inline-flex items-center rounded-lg border border-edge-subtle bg-subtle p-1">
              <button
                type="button"
                onClick={() => setDemoTab('preview')}
                className={cn(
                  'prism-focus-ring rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                  demoTab === 'preview'
                    ? 'bg-surface-1 text-fg-primary shadow-tactile'
                    : 'text-fg-tertiary hover:text-fg-primary',
                )}
              >
                Xem trực tiếp
              </button>
              <button
                type="button"
                onClick={() => setDemoTab('code')}
                className={cn(
                  'prism-focus-ring rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                  demoTab === 'code'
                    ? 'bg-surface-1 text-fg-primary shadow-tactile'
                    : 'text-fg-tertiary hover:text-fg-primary',
                )}
              >
                Code mẫu
              </button>
            </div>

            {demoTab === 'preview' ? (
              <div className="prism-preview-stage flex items-center justify-center rounded-2xl border border-edge-subtle p-6 sm:p-10 shadow-tactile">
                <div className="w-full max-w-md space-y-4 rounded-xl border border-edge-subtle bg-surface-1 p-6 shadow-tactile">
                  <div className="space-y-1">
                    <h3 className="text-base font-semibold text-fg-primary">
                      Mời thành viên mới
                    </h3>
                    <p className="text-xs text-fg-secondary">
                      Cấp quyền truy cập nhanh vào không gian làm việc của nhóm.
                    </p>
                  </div>

                  <InputField
                    label="Địa chỉ Email"
                    value={email}
                    errorMessage={emailError}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    placeholder="ten@congty.vn"
                  />

                  <SelectField
                    label="Vai trò"
                    searchable={false}
                    clearable={false}
                    value={role}
                    onChange={(v) => setRole(String(v))}
                    options={[
                      { value: 'admin', label: 'Quản trị viên (Toàn quyền)' },
                      { value: 'editor', label: 'Biên tập viên (Chỉnh sửa)' },
                      { value: 'viewer', label: 'Người xem (Chỉ đọc)' },
                    ]}
                  />

                  <ToggleSwitch
                    checked={sendWelcome}
                    onChange={setSendWelcome}
                    label="Gửi kèm email hướng dẫn bắt đầu"
                  />

                  <PrimaryButton
                    fullWidth
                    leftIcon={<Send className="h-3.5 w-3.5" />}
                    onClick={handleDemoSubmit}
                  >
                    Gửi lời mời
                  </PrimaryButton>
                </div>
              </div>
            ) : (
              <CodeSnippetBox
                id="step-3"
                code={STEP_3_CODE}
                copiedId={copiedId}
                onCopy={handleCopy}
              />
            )}
          </div>
        </div>
      </section>

      {/* Danh mục tra cứu nhanh theo nhu cầu */}
      <section className="space-y-4 border-t border-edge-subtle pt-8">
        <div>
          <h2 className="text-lg font-semibold text-fg-primary">
            Chọn nhanh theo nhóm nhu cầu
          </h2>
          <p className="mt-1 text-sm text-fg-secondary">
            Bấm vào bất kỳ Component nào bên dưới để mở trang hướng dẫn riêng của nó.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {COMPONENT_GROUPS.map((group) => {
            const groupItems = COMPONENT_REGISTRY.filter((c) => c.group === group.key);
            const firstItem = groupItems[0];
            const sampleItems = groupItems.slice(0, 3);

            return (
              <div
                key={group.key}
                className="flex flex-col justify-between gap-3 rounded-xl border border-edge-subtle bg-surface-1 p-5 transition-colors hover:border-edge-default"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => firstItem && onSelectComponent(firstItem.id)}
                      className="text-sm font-semibold text-fg-primary hover:underline cursor-pointer text-left"
                    >
                      {group.viTitle}
                    </button>
                    <span className="text-xs text-fg-tertiary">
                      {groupItems.length} mẫu
                    </span>
                  </div>
                  <p className="text-xs text-fg-secondary leading-relaxed">
                    {group.description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  {sampleItems.map((comp) => (
                    <button
                      key={comp.id}
                      type="button"
                      onClick={() => onSelectComponent(comp.id)}
                      className="prism-focus-ring rounded-md border border-edge-subtle bg-subtle px-2 py-1 text-xs font-medium text-fg-secondary transition-colors hover:border-edge-strong hover:text-fg-primary cursor-pointer"
                    >
                      {comp.name}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
