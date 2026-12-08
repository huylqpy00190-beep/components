import { useState } from 'react';
import {
  Building2,
  ClipboardPaste,
  Cloud,
  Code2,
  Layers,
  Mail,
  RotateCcw,
  Server,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';
import { GhostButton, LoadingButton, SecondaryButton } from '@/components/buttons';
import {
  Checkbox,
  DatePicker,
  FileUpload,
  FormValidation,
  InputField,
  OtpInput,
  PasswordInput,
  RadioGroup,
  SearchBar,
  SelectField,
  ToggleSwitch,
  useFormValidation,
  type DateRangeValue,
  type SearchSuggestionItem,
} from '@/components/forms';

const SEARCH_SUGGESTIONS: SearchSuggestionItem[] = [
  {
    id: 's1',
    label: 'Thiết lập xác thực đa lớp (2FA & OTP)',
    category: 'Bảo mật',
    description: 'Hướng dẫn tích hợp OtpInput và PasswordInput chuẩn OWASP',
    icon: <ShieldCheck className="h-4 w-4" />,
  },
  {
    id: 's2',
    label: 'Kết nối API tải tệp Multipart S3 Presigned URL',
    category: 'API & Upload',
    description: 'Sử dụng prop onUploadFile của FileUpload để báo % tiến trình',
    icon: <Cloud className="h-4 w-4" />,
  },
  {
    id: 's3',
    label: 'Cấu hình Design Tokens Light / Dark Mode',
    category: 'Design System',
    description: 'Tùy chỉnh bảng biến ngữ nghĩa trong tokens.css',
    icon: <Layers className="h-4 w-4" />,
  },
  {
    id: 's4',
    label: 'Chiến lược Validate on Blur trong Biểu mẫu lớn',
    category: 'UX Guidelines',
    description: 'Giảm áp lực lỗi đỏ khi người dùng đang gõ ký tự đầu tiên',
    icon: <Code2 className="h-4 w-4" />,
  },
];

const ROLE_OPTIONS = [
  {
    value: 'architect',
    label: 'Software Architect',
    description: 'Thiết kế kiến trúc hệ thống và tiêu chuẩn kỹ thuật',
  },
  {
    value: 'frontend',
    label: 'Senior Frontend Engineer',
    description: 'Xây dựng Design System, UI Components & Hiệu năng',
  },
  {
    value: 'designer',
    label: 'Senior UI/UX Designer',
    description: 'Nghiên cứu trải nghiệm người dùng và ngôn ngữ thị giác',
  },
  {
    value: 'pm',
    label: 'Product Manager',
    description: 'Định hướng lộ trình sản phẩm và phân tích chỉ số',
  },
];

const TECH_STACK_OPTIONS = [
  { value: 'react', label: 'React 19' },
  { value: 'typescript', label: 'TypeScript Strict' },
  { value: 'tailwind', label: 'Tailwind CSS v4' },
  { value: 'graphql', label: 'GraphQL / REST API' },
  { value: 'a11y', label: 'WCAG Accessibility' },
  { value: 'testing', label: 'Playwright E2E' },
];

interface OnboardingFormValues extends Record<string, unknown> {
  fullName: string;
  workEmail: string;
  workspaceSlug: string;
  password: string;
  confirmPassword: string;
  role: string;
  techModules: string[];
  launchDate: string;
  infraPlan: string;
  otpCode: string;
  agreeTerms: boolean;
}

export function FormShowcase() {
  // Search Bar live demo state
  const [searchLoading, setSearchLoading] = useState(false);
  const [lastSearched, setLastSearched] = useState<string>('');

  // Standalone interactive controls state
  const [sprintRange, setSprintRange] = useState<DateRangeValue>({
    start: '2026-12-08',
    end: '2026-12-22',
  });
  const [autoBackup, setAutoBackup] = useState(true);
  const [savingSwitch, setSavingSwitch] = useState(false);
  const [realtimeAlert, setRealtimeAlert] = useState(false);

  // Indeterminate "Select All Permissions" demo
  const [perms, setPerms] = useState({ read: true, write: true, deploy: false });
  const allChecked = perms.read && perms.write && perms.deploy;
  const someChecked = (perms.read || perms.write || perms.deploy) && !allChecked;

  // Real Validated Form combining all core Form Components
  const form = useFormValidation<OnboardingFormValues>({
    initialValues: {
      fullName: '',
      workEmail: '',
      workspaceSlug: '',
      password: '',
      confirmPassword: '',
      role: 'frontend',
      techModules: ['react', 'typescript'],
      launchDate: '2026-12-15',
      infraPlan: 'cloud-pro',
      otpCode: '',
      agreeTerms: false,
    },
    schema: {
      fullName: {
        required: 'Vui lòng nhập họ và tên đầy đủ.',
        minLength: { value: 3, message: 'Họ và tên cần có ít nhất 3 ký tự.' },
      },
      workEmail: {
        required: 'Vui lòng nhập email công việc.',
        email: 'Định dạng email chưa đúng (ví dụ: nam.tran@congty.vn).',
        validateAsync: async (val) => {
          await new Promise((r) => window.setTimeout(r, 450));
          if (String(val).trim().toLowerCase() === 'admin@prism.vn') {
            return 'Email admin@prism.vn đã được đăng ký, vui lòng dùng email khác.';
          }
          return undefined;
        },
      },
      workspaceSlug: {
        required: 'Vui lòng đặt định danh Workspace.',
        pattern: {
          regex: /^[a-z0-9-]+$/,
          message: 'Chỉ cho phép chữ thường không dấu, số và dấu gạch ngang (-).',
        },
      },
      password: {
        required: 'Vui lòng thiết lập mật khẩu bảo vệ.',
        minLength: { value: 8, message: 'Mật khẩu phải có tối thiểu 8 ký tự.' },
        validate: (val) => {
          const s = String(val);
          if (!/[A-Z]/.test(s) || !/\d/.test(s)) {
            return 'Mật khẩu cần chứa ít nhất 1 chữ in hoa và 1 chữ số.';
          }
          return undefined;
        },
      },
      confirmPassword: {
        required: 'Vui lòng nhập lại mật khẩu xác nhận.',
        matchField: {
          field: 'password',
          message: 'Mật khẩu nhập lại không khớp với mật khẩu trên.',
        },
      },
      role: {
        required: 'Vui lòng chọn vai trò chuyên môn.',
      },
      techModules: {
        minItems: { value: 2, message: 'Hãy chọn tối thiểu 2 mô-đun công nghệ.' },
      },
      launchDate: {
        required: 'Vui lòng chọn ngày dự kiến khởi chạy.',
      },
      otpCode: {
        required: 'Vui lòng nhập mã xác thực OTP 6 chữ số.',
        exactLength: { value: 6, message: 'Mã OTP phải gồm đủ 6 chữ số.' },
      },
      agreeTerms: {
        required: 'Bạn cần đồng ý với điều khoản bảo mật trước khi khởi tạo.',
      },
    },
  });

  return (
    <div className="space-y-10">
      {/* 2. SEARCH BAR & 5-STATE MATRIX */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-4 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile lg:col-span-6">
          <div className="flex items-baseline justify-between">
            <div>
              <h3 className="text-lg font-bold text-fg-primary">
                2. Search Bar (Debounce API, Highlight &amp; ⌘K)
              </h3>
              <p className="text-xs text-fg-secondary">
                Nhấn <kbd className="rounded border border-edge-subtle bg-subtle px-1 font-mono text-[11px]">⌘K</kbd> (hoặc <kbd className="rounded border border-edge-subtle bg-subtle px-1 font-mono text-[11px]">Ctrl+K</kbd>), gõ <em>"API"</em> hoặc <em>"Token"</em> để lọc và tô sáng kết quả.
              </p>
            </div>
            <code className="text-xs font-mono text-brand">D2</code>
          </div>

          <SearchBar
            label="Tìm kiếm Tài liệu & Hướng dẫn Kỹ thuật"
            enableGlobalShortcut
            isLoading={searchLoading}
            suggestions={SEARCH_SUGGESTIONS}
            recentSearches={['OTP', 'Tokens', 'Upload']}
            helperText={
              lastSearched
                ? `Truy vấn API gần nhất (sau debounce 280ms): "${lastSearched}"`
                : 'Hỗ trợ điều hướng gợi ý bằng phím ↑ / ↓ và chọn bằng Enter.'
            }
            onSearch={(q) => {
              setLastSearched(q);
              if (!q.trim()) return;
              setSearchLoading(true);
              window.setTimeout(() => setSearchLoading(false), 320);
            }}
          />

          <DatePicker
            mode="range"
            label="8. Date Range Picker (Chọn Khoảng ngày + Presets)"
            rangeValue={sprintRange}
            onRangeChange={setSprintRange}
            helperText="Bấm vào ô lịch để chọn ngày đầu → ngày cuối hoặc dùng nút '7 ngày qua', 'Tháng này'."
          />
        </div>

        {/* All Form States Demonstration (Default, Loading, Success, Error, Disabled) */}
        <div className="space-y-4 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile lg:col-span-6">
          <div className="flex items-baseline justify-between">
            <div>
              <h3 className="text-lg font-bold text-fg-primary">
                Các Trạng thái Điều khiển (Loading · Success · Error · Disabled)
              </h3>
              <p className="text-xs text-fg-secondary">
                Mọi trường nhập liệu đều đồng bộ màu viền, icon ngữ nghĩa và <code className="font-mono">aria-invalid</code>.
              </p>
            </div>
            <code className="text-xs font-mono text-brand">D1 · States</code>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <InputField
              label="Trạng thái Loading (Kiểm tra API)"
              defaultValue="prism-enterprise"
              isLoading
              helperText="Đang đối chiếu tên miền trên máy chủ..."
            />
            <InputField
              label="Trạng thái Success"
              defaultValue="prism-cloud-vn"
              successMessage="Định danh khả dụng để sử dụng!"
            />
            <InputField
              label="Trạng thái Error"
              defaultValue="prism@invalid space"
              errorMessage="Không được chứa khoảng trắng hoặc ký tự @"
            />
            <InputField
              label="Trạng thái Disabled"
              defaultValue="VN-SGN-CLUSTER-01"
              disabled
              helperText="Cấu hình khóa bởi Quản trị viên"
            />
          </div>
        </div>
      </section>

      {/* 5, 7, 9. CHECKBOX INDETERMINATE, TOGGLE SWITCH & FILE UPLOAD */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-5 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile lg:col-span-5">
          <div className="flex items-baseline justify-between">
            <h3 className="text-lg font-bold text-fg-primary">
              5 &amp; 7. Checkbox &amp; Toggle Switch
            </h3>
            <code className="text-xs font-mono text-brand">D5 · D7</code>
          </div>

          {/* Indeterminate Parent-Child Checkbox Tree */}
          <div className="space-y-2.5 rounded-[12px] border border-edge-subtle bg-subtle/50 p-3.5">
            <Checkbox
              checked={allChecked}
              indeterminate={someChecked}
              onChange={(e) => {
                const next = e.target.checked;
                setPerms({ read: next, write: next, deploy: next });
              }}
              label="Cấp toàn bộ quyền hạn API (Indeterminate)"
              description="Tự động hiển thị gạch ngang (-) khi chỉ chọn một phần quyền bên dưới."
            />
            <div className="ml-7 space-y-2 border-l border-edge-default pl-3 pt-1">
              <Checkbox
                checked={perms.read}
                onChange={(e) => setPerms((p) => ({ ...p, read: e.target.checked }))}
                label="Quyền Đọc dữ liệu (Read)"
              />
              <Checkbox
                checked={perms.write}
                onChange={(e) => setPerms((p) => ({ ...p, write: e.target.checked }))}
                label="Quyền Ghi & Cập nhật (Write)"
              />
              <Checkbox
                checked={perms.deploy}
                onChange={(e) => setPerms((p) => ({ ...p, deploy: e.target.checked }))}
                label="Quyền Triển khai Production (Deploy)"
              />
            </div>
          </div>

          {/* Async Loading Toggle Switch */}
          <div className="space-y-3">
            <ToggleSwitch
              variant="card"
              checked={autoBackup}
              isLoading={savingSwitch}
              onChange={(next) => {
                setSavingSwitch(true);
                window.setTimeout(() => {
                  setAutoBackup(next);
                  setSavingSwitch(false);
                }, 500);
              }}
              label="Sao lưu tự động hàng đêm (Có Async Loading)"
              description="Khi gạt công tắc, Spinner xoay trực tiếp trên nút gạt trong lúc lưu cấu hình API."
            />

            <ToggleSwitch
              variant="card"
              size="sm"
              checked={realtimeAlert}
              onChange={setRealtimeAlert}
              label="Cảnh báo bảo mật qua Webhook"
              description="Gửi thông báo tức thì khi phát hiện đăng nhập bất thường."
            />
          </div>
        </div>

        {/* 9. Real Interactive File Upload */}
        <div className="space-y-4 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-6 shadow-tactile lg:col-span-7">
          <div className="flex items-baseline justify-between">
            <div>
              <h3 className="text-lg font-bold text-fg-primary">
                9. File Upload (Kéo thả, Kiểm tra Dung lượng &amp; Thanh Tiến độ %)
              </h3>
              <p className="text-xs text-fg-secondary">
                Hãy kéo thả hoặc chọn thử tệp ảnh / PDF từ máy tính để xem ảnh Thumbnail Preview và thanh tiến trình tải lên thực tế.
              </p>
            </div>
            <code className="text-xs font-mono text-brand">D9 · FileUpload</code>
          </div>

          <FileUpload
            label="Tài liệu Hồ sơ Dự án & Chứng chỉ Bảo mật"
            accept="image/*,.pdf,.json,.md,.txt"
            maxSizeMB={5}
            maxFiles={4}
            onUploadFile={async (_file, reportProgress) => {
              for (const pct of [18, 46, 78, 100]) {
                await new Promise((r) => window.setTimeout(r, 180));
                reportProgress(pct);
              }
            }}
          />
        </div>
      </section>

      {/* 11. COMPLETE END-TO-END REAL VALIDATED FORM */}
      <section className="rounded-[var(--ds-radius-2xl)] border border-edge-subtle bg-surface-1 p-5 sm:p-8 shadow-raised space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-edge-subtle pb-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">
              <Sparkles className="h-3.5 w-3.5" />
              11. FormValidation Thực tế · Kết hợp D1, D3, D4, D5, D6, D8, D10, D11
            </span>
            <h3 className="text-xl font-bold text-fg-primary">
              Biểu mẫu Khởi tạo Không gian Làm việc (Kiểm tra dữ liệu thực + Async API)
            </h3>
            <p className="text-xs sm:text-sm text-fg-secondary">
              Thử bấm <strong>"Khởi tạo Không gian"</strong> ngay khi để trống, hoặc nhập thử email <code className="font-mono text-brand">admin@prism.vn</code> để kiểm chứng kiểm tra trùng lặp bất đồng bộ!
            </p>
          </div>

          <GhostButton
            size="sm"
            leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
            onClick={form.resetForm}
          >
            Đặt lại biểu mẫu
          </GhostButton>
        </div>

        <FormValidation
          errors={form.errors as Record<string, string | undefined>}
          successBanner={form.submitSuccessMessage}
          errorBanner={form.submitErrorMessage}
          onSubmit={(formEl, e) =>
            void form.handleSubmit(async (validData) => {
              await new Promise((r) => window.setTimeout(r, 900));
              return `Khởi tạo thành công Workspace "${validData.workspaceSlug}" cho ${validData.fullName} (${validData.workEmail})!`;
            }, formEl)(e)
          }
        >
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* 1. InputField: Full Name */}
            <InputField
              required
              label="Họ và tên người phụ trách"
              placeholder="Ví dụ: Trần Hoàng Nam"
              leftIcon={<User className="h-4 w-4" />}
              clearable
              value={form.values.fullName}
              onChange={(e) => form.setFieldValue('fullName', e.target.value)}
              onBlur={() => form.handleFieldBlur('fullName')}
              errorMessage={form.errors.fullName}
              successMessage={form.getFieldSuccess('fullName', 'Tên hợp lệ')}
            />

            {/* 1. InputField with Async Email Availability Check */}
            <InputField
              required
              type="email"
              label="Email công việc (Thử nhập admin@prism.vn)"
              placeholder="ten.ban@congty.vn"
              leftIcon={<Mail className="h-4 w-4" />}
              isLoading={Boolean(form.validating.workEmail)}
              value={form.values.workEmail}
              onChange={(e) => form.setFieldValue('workEmail', e.target.value)}
              onBlur={() => form.handleFieldBlur('workEmail')}
              errorMessage={form.errors.workEmail}
              successMessage={form.getFieldSuccess('workEmail', 'Email khả dụng')}
            />

            {/* 1. InputField with Prefix Addon & Character Count */}
            <InputField
              required
              label="Đường dẫn Workspace"
              placeholder="prism-design-team"
              prefixAddon="prism.app/"
              maxLength={28}
              showCount
              value={form.values.workspaceSlug}
              onChange={(e) => form.setFieldValue('workspaceSlug', e.target.value)}
              onBlur={() => form.handleFieldBlur('workspaceSlug')}
              errorMessage={form.errors.workspaceSlug}
              helperText="Chỉ gồm chữ thường a-z, chữ số 0-9 và dấu gạch ngang."
            />

            {/* 8. Single DatePicker */}
            <DatePicker
              required
              mode="single"
              label="Ngày dự kiến vận hành chính thức"
              value={form.values.launchDate}
              onChange={(iso) => form.setFieldValue('launchDate', iso)}
              errorMessage={form.errors.launchDate}
            />

            {/* 3. PasswordInput with Real Strength Meter */}
            <PasswordInput
              required
              showStrengthMeter
              label="Mật khẩu Quản trị"
              placeholder="Tối thiểu 8 ký tự, có chữ Hoa & Số"
              value={form.values.password}
              onChange={(e) => form.setFieldValue('password', e.target.value)}
              onBlur={() => form.handleFieldBlur('password')}
              errorMessage={form.errors.password}
            />

            {/* 3. Confirm PasswordInput */}
            <PasswordInput
              required
              label="Xác nhận lại Mật khẩu"
              placeholder="Nhập khớp với mật khẩu bên trái"
              value={form.values.confirmPassword}
              onChange={(e) => form.setFieldValue('confirmPassword', e.target.value)}
              onBlur={() => form.handleFieldBlur('confirmPassword')}
              errorMessage={form.errors.confirmPassword}
              successMessage={form.getFieldSuccess('confirmPassword', 'Mật khẩu đã khớp')}
            />

            {/* 4A. Single SelectField */}
            <SelectField
              required
              label="4A. Vai trò chuyên môn (Single Select)"
              options={ROLE_OPTIONS}
              value={form.values.role}
              onChange={(val) => form.setFieldValue('role', val as string)}
              onBlur={() => form.handleFieldBlur('role')}
              errorMessage={form.errors.role}
            />

            {/* 4B. Multi SelectField */}
            <SelectField
              required
              multiple
              label="4B. Các mô-đun tích hợp (Multi-Select)"
              placeholder="Chọn tối thiểu 2 mô-đun..."
              options={TECH_STACK_OPTIONS}
              value={form.values.techModules}
              onChange={(val) => form.setFieldValue('techModules', val as string[])}
              onBlur={() => form.handleFieldBlur('techModules')}
              errorMessage={form.errors.techModules}
            />
          </div>

          {/* 6. RadioGroup (Card Grid) */}
          <RadioGroup
            variant="card"
            orientation="horizontal"
            label="6. Kiến trúc Hạ tầng Triển khai (Radio Card Grid)"
            value={form.values.infraPlan}
            onChange={(val) => form.setFieldValue('infraPlan', val)}
            options={[
              {
                value: 'cloud-pro',
                label: 'Prism Cloud Multi-Region',
                description: 'Tự động cân bằng tải tại TP.HCM, Hà Nội & Singapore.',
                meta: '490.000 ₫/th',
                icon: <Cloud className="h-4.5 w-4.5" />,
              },
              {
                value: 'dedicated-vpc',
                label: 'Dedicated Enterprise VPC',
                description: 'Cụm máy chủ cô lập riêng biệt chuẩn ISO 27001.',
                meta: '1.990.000 ₫/th',
                icon: <Server className="h-4.5 w-4.5" />,
              },
            ]}
          />

          {/* 10. OtpInput with Quick Paste Helper */}
          <div className="flex flex-col gap-3 rounded-[14px] border border-edge-subtle bg-subtle/45 p-4 sm:flex-row sm:items-end sm:justify-between">
            <OtpInput
              length={6}
              label="10. Mã xác thực bảo mật 6 số (OTP Input)"
              value={form.values.otpCode}
              onChange={(code) => form.setFieldValue('otpCode', code)}
              errorMessage={form.errors.otpCode}
              successMessage={
                form.values.otpCode.length === 6 ? 'Đã nhận đủ 6 chữ số OTP' : undefined
              }
              helperText="Hỗ trợ gõ tự nhảy ô, Backspace lùi ô, hoặc nhấn Ctrl/Cmd+V để dán chuỗi 6 số."
            />

            <SecondaryButton
              size="sm"
              leftIcon={<ClipboardPaste className="h-3.5 w-3.5" />}
              onClick={() => form.setFieldValue('otpCode', '482915')}
            >
              Điền thử mã 482915
            </SecondaryButton>
          </div>

          {/* 5. Terms Checkbox Card */}
          <Checkbox
            variant="card"
            checked={form.values.agreeTerms}
            onChange={(e) => form.setFieldValue('agreeTerms', e.target.checked)}
            errorMessage={form.errors.agreeTerms}
            label="Tôi xác nhận thông tin đăng ký là chính xác và đồng ý với Chính sách Bảo mật Dữ liệu"
            description="Dữ liệu xác thực hiện có của hệ thống được bảo toàn nguyên vẹn, không bị thay đổi ngoài phạm vi biểu mẫu."
          />

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-edge-subtle pt-4">
            <SecondaryButton size="md" onClick={form.resetForm}>
              Xóa dữ liệu nhập
            </SecondaryButton>
            <LoadingButton
              type="submit"
              size="md"
              isLoading={form.isSubmitting}
              loadingText="Đang xác thực & khởi tạo..."
              leftIcon={<Building2 className="h-4 w-4" />}
            >
              Khởi tạo Không gian
            </LoadingButton>
          </div>
        </FormValidation>
      </section>
    </div>
  );
}
