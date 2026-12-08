import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface FieldValidationRule<TValues> {
  required?: string | boolean;
  email?: string | boolean;
  minLength?: { value: number; message: string };
  maxLength?: { value: number; message: string };
  exactLength?: { value: number; message: string };
  minItems?: { value: number; message: string };
  pattern?: { regex: RegExp; message: string };
  matchField?: { field: keyof TValues; message: string };
  /** Hàm kiểm tra đồng bộ tùy chỉnh: trả về chuỗi lỗi hoặc undefined nếu hợp lệ */
  validate?: (value: unknown, allValues: TValues) => string | undefined;
  /** Hàm kiểm tra bất đồng bộ qua API (ví dụ kiểm tra trùng Email / Username) */
  validateAsync?: (
    value: unknown,
    allValues: TValues,
  ) => Promise<string | undefined>;
}

export type ValidationSchema<TValues extends Record<string, unknown>> = Partial<
  Record<keyof TValues, FieldValidationRule<TValues>>
>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isEmptyValue(val: unknown): boolean {
  if (val === null || val === undefined) return true;
  if (typeof val === 'string') return val.trim().length === 0;
  if (typeof val === 'boolean') return val === false;
  if (Array.isArray(val)) return val.length === 0;
  return false;
}

/**
 * 11A. useFormValidation: Bộ máy xác thực dữ liệu thực tế (Sync + Async API)
 * theo chiến lược UX-First: Kiểm tra khi rời ô (Blur), tự xóa lỗi tức thì ngay khi người dùng sửa (Change).
 */
export function useFormValidation<TValues extends Record<string, unknown>>({
  initialValues,
  schema,
}: {
  initialValues: TValues;
  schema: ValidationSchema<TValues>;
}) {
  const [values, setValues] = useState<TValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof TValues, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof TValues, boolean>>>({});
  const [validating, setValidating] = useState<
    Partial<Record<keyof TValues, boolean>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccessMessage, setSubmitSuccessMessage] = useState<string>('');
  const [submitErrorMessage, setSubmitErrorMessage] = useState<string>('');

  const runSyncRule = (
    field: keyof TValues,
    val: unknown,
    currentValues: TValues,
  ): string | undefined => {
    const rule = schema[field];
    if (!rule) return undefined;

    if (rule.required && isEmptyValue(val)) {
      return typeof rule.required === 'string'
        ? rule.required
        : 'Trường này là bắt buộc.';
    }

    if (isEmptyValue(val)) return undefined;

    if (typeof val === 'string') {
      if (rule.email && !EMAIL_REGEX.test(val.trim())) {
        return typeof rule.email === 'string'
          ? rule.email
          : 'Địa chỉ email không đúng định dạng (vd: ten@congty.vn).';
      }
      if (rule.minLength && val.trim().length < rule.minLength.value) {
        return rule.minLength.message;
      }
      if (rule.maxLength && val.length > rule.maxLength.value) {
        return rule.maxLength.message;
      }
      if (rule.exactLength && val.trim().length !== rule.exactLength.value) {
        return rule.exactLength.message;
      }
      if (rule.pattern && !rule.pattern.regex.test(val)) {
        return rule.pattern.message;
      }
    }

    if (Array.isArray(val) && rule.minItems && val.length < rule.minItems.value) {
      return rule.minItems.message;
    }

    if (rule.matchField && val !== currentValues[rule.matchField.field]) {
      return rule.matchField.message;
    }

    if (rule.validate) {
      return rule.validate(val, currentValues);
    }

    return undefined;
  };

  const validateSingleField = async (
    field: keyof TValues,
    currentValues: TValues = values,
  ): Promise<string | undefined> => {
    const val = currentValues[field];
    const syncErr = runSyncRule(field, val, currentValues);
    if (syncErr) {
      setErrors((prev) => ({ ...prev, [field]: syncErr }));
      return syncErr;
    }

    const rule = schema[field];
    if (rule?.validateAsync && !isEmptyValue(val)) {
      setValidating((prev) => ({ ...prev, [field]: true }));
      try {
        const asyncErr = await rule.validateAsync(val, currentValues);
        setErrors((prev) => ({ ...prev, [field]: asyncErr }));
        return asyncErr;
      } finally {
        setValidating((prev) => ({ ...prev, [field]: false }));
      }
    }

    setErrors((prev) => ({ ...prev, [field]: undefined }));
    return undefined;
  };

  const setFieldValue = <K extends keyof TValues>(field: K, nextValue: TValues[K]) => {
    setSubmitSuccessMessage('');
    setSubmitErrorMessage('');
    const updated = { ...values, [field]: nextValue };
    setValues(updated);

    // Nếu trường đã chạm vào trước đó thì kiểm tra lại ngay để gỡ thông báo lỗi tức thì
    if (touched[field]) {
      const syncErr = runSyncRule(field, nextValue, updated);
      setErrors((prev) => ({ ...prev, [field]: syncErr }));
    }
  };

  const handleFieldBlur = (field: keyof TValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    void validateSingleField(field, values);
  };

  const setFieldError = (field: keyof TValues, message: string | undefined) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: message }));
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setValidating({});
    setSubmitSuccessMessage('');
    setSubmitErrorMessage('');
  };

  const handleSubmit =
    (
      onValidSubmit: (validValues: TValues) => Promise<string | void> | string | void,
      formElement?: HTMLFormElement | null,
    ) =>
    async (event?: FormEvent) => {
      event?.preventDefault();
      setSubmitSuccessMessage('');
      setSubmitErrorMessage('');

      const keys = Object.keys(schema) as Array<keyof TValues>;
      const allTouched: Partial<Record<keyof TValues, boolean>> = {};
      for (const k of keys) allTouched[k] = true;
      setTouched((prev) => ({ ...prev, ...allTouched }));

      const results = await Promise.all(
        keys.map(async (k) => ({ key: k, err: await validateSingleField(k, values) })),
      );

      const invalid = results.filter((r) => Boolean(r.err));
      if (invalid.length > 0) {
        // Tự động chuyển tiêu điểm tới trường bị lỗi đầu tiên trong Form
        if (formElement) {
          const firstInvalidEl = formElement.querySelector<HTMLElement>(
            '[aria-invalid="true"]',
          );
          firstInvalidEl?.focus();
        }
        return;
      }

      setIsSubmitting(true);
      try {
        const msg = await onValidSubmit(values);
        if (typeof msg === 'string') {
          setSubmitSuccessMessage(msg);
        }
      } catch (err) {
        setSubmitErrorMessage(
          err instanceof Error
            ? err.message
            : 'Không thể gửi biểu mẫu lúc này, vui lòng thử lại.',
        );
      } finally {
        setIsSubmitting(false);
      }
    };

  const getFieldSuccess = (field: keyof TValues, okMessage?: string): string | undefined => {
    if (!touched[field] || errors[field] || validating[field]) return undefined;
    if (isEmptyValue(values[field])) return undefined;
    return okMessage ?? 'Hợp lệ';
  };

  return {
    values,
    errors,
    touched,
    validating,
    isSubmitting,
    submitSuccessMessage,
    submitErrorMessage,
    setFieldValue,
    handleFieldBlur,
    setFieldError,
    getFieldSuccess,
    handleSubmit,
    resetForm,
  };
}

export interface FormValidationProps {
  onSubmit: (formEl: HTMLFormElement | null, event: FormEvent<HTMLFormElement>) => void;
  errors?: Record<string, string | undefined>;
  successBanner?: string;
  errorBanner?: string;
  showErrorSummary?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * 11B. FormValidation: Khung biểu mẫu gắn kết tổng hợp lỗi rõ ràng,
 * hỗ trợ thông báo thành công/thất bại từ API và tự động focus trường lỗi đầu tiên.
 */
export function FormValidation({
  onSubmit,
  errors,
  successBanner,
  errorBanner,
  showErrorSummary = true,
  className,
  children,
}: FormValidationProps) {
  const formRef = useRef<HTMLFormElement>(null);

  const activeErrors = errors
    ? Object.values(errors).filter((msg): msg is string => Boolean(msg))
    : [];

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={(e) => onSubmit(formRef.current, e)}
      className={cn('space-y-5', className)}
    >
      {showErrorSummary && activeErrors.length > 0 && (
        <div
          role="alert"
          className="rounded-[12px] border border-danger-border bg-danger-soft p-4 text-xs sm:text-sm text-danger-fg"
        >
          <div className="flex items-center gap-2 font-bold">
            <AlertTriangle className="h-4 w-4 shrink-0 text-danger" />
            <span>Vui lòng kiểm tra lại {activeErrors.length} mục chưa hợp lệ:</span>
          </div>
          <ul className="mt-1.5 list-disc space-y-0.5 pl-6 text-xs">
            {activeErrors.map((msg, idx) => (
              <li key={idx}>{msg}</li>
            ))}
          </ul>
        </div>
      )}

      {errorBanner && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-[12px] border border-danger-border bg-danger-soft p-4 text-xs sm:text-sm font-medium text-danger-fg"
        >
          <AlertTriangle className="h-4 w-4 shrink-0 text-danger" />
          <span>{errorBanner}</span>
        </div>
      )}

      {successBanner && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-[12px] border border-success-border bg-success-soft p-4 text-xs sm:text-sm font-medium text-success-fg"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
          <span>{successBanner}</span>
        </div>
      )}

      {children}
    </form>
  );
}
