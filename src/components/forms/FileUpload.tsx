import {
  useEffect,
  useId,
  useRef,
  useState,
  type DragEvent,
  type ReactNode,
} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  RefreshCw,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { SecondaryButton } from '@/components/buttons';
import { FieldWrapper } from './formShared';

export type UploadedFileStatus = 'uploading' | 'success' | 'error';

export interface ManagedUploadFile {
  id: string;
  file: File;
  progress: number;
  status: UploadedFileStatus;
  previewUrl?: string;
  errorReason?: string;
}

export interface FileUploadProps {
  label?: ReactNode;
  /** Chuỗi accept chuẩn HTML, ví dụ: 'image/png,image/jpeg,.pdf' */
  accept?: string;
  multiple?: boolean;
  maxSizeMB?: number;
  maxFiles?: number;
  disabled?: boolean;
  helperText?: ReactNode;
  errorMessage?: string;
  successMessage?: string;
  /** Callback nhận danh sách File hợp lệ hiện tại để gửi lên Form / API */
  onFilesChange?: (files: File[]) => void;
  /** Hàm tải lên API thực tế (nếu truyền vào sẽ gọi API thật và cập nhật % tiến độ) */
  onUploadFile?: (
    file: File,
    reportProgress: (percent: number) => void,
  ) => Promise<void>;
  className?: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

function matchesAccept(file: File, accept?: string): boolean {
  if (!accept) return true;
  const tokens = accept
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  if (!tokens.length) return true;

  const fileType = file.type.toLowerCase();
  const fileName = file.name.toLowerCase();

  return tokens.some((tk) => {
    if (tk.startsWith('.')) return fileName.endsWith(tk);
    if (tk.endsWith('/*')) return fileType.startsWith(tk.slice(0, -1));
    return fileType === tk;
  });
}

/**
 * 9. FileUpload: Vùng kéo-thả & chọn tệp hoạt động thực tế, kiểm tra định dạng/dung lượng,
 * tạo ảnh thumbnail preview an toàn, hiển thị thanh % tiến trình tải lên và hỗ trợ Thử lại khi lỗi.
 */
export function FileUpload({
  label = 'Tải tệp tin đính kèm',
  accept,
  multiple = true,
  maxSizeMB = 5,
  maxFiles = 5,
  disabled = false,
  helperText,
  errorMessage,
  successMessage,
  onFilesChange,
  onUploadFile,
  className,
}: FileUploadProps) {
  const inputId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [items, setItems] = useState<ManagedUploadFile[]>([]);
  const [localError, setLocalError] = useState<string>('');

  // Giải phóng bộ nhớ ObjectURL khi unmount
  const itemsRef = useRef<ManagedUploadFile[]>([]);
  itemsRef.current = items;
  useEffect(() => {
    return () => {
      for (const it of itemsRef.current) {
        if (it.previewUrl) URL.revokeObjectURL(it.previewUrl);
      }
    };
  }, []);

  const syncValidFiles = (nextItems: ManagedUploadFile[]) => {
    const validFiles = nextItems
      .filter((it) => it.status !== 'error')
      .map((it) => it.file);
    onFilesChange?.(validFiles);
  };

  const executeUploadForItem = async (itemId: string, file: File) => {
    const updateItem = (patch: Partial<ManagedUploadFile>) => {
      setItems((prev) =>
        prev.map((it) => (it.id === itemId ? { ...it, ...patch } : it)),
      );
    };

    if (onUploadFile) {
      try {
        updateItem({ status: 'uploading', progress: 8, errorReason: undefined });
        await onUploadFile(file, (pct) => {
          updateItem({ progress: Math.min(99, Math.max(5, Math.round(pct))) });
        });
        updateItem({ status: 'success', progress: 100 });
      } catch (err) {
        updateItem({
          status: 'error',
          errorReason:
            err instanceof Error ? err.message : 'Tải tệp thất bại, vui lòng thử lại.',
        });
      }
      return;
    }

    // Chế độ đọc/nạp cục bộ có phản hồi tiến trình mượt
    updateItem({ status: 'uploading', progress: 22 });
    window.setTimeout(() => updateItem({ progress: 68 }), 220);
    window.setTimeout(() => updateItem({ status: 'success', progress: 100 }), 480);
  };

  const processIncomingFiles = (fileList: FileList | null) => {
    if (!fileList || disabled) return;
    setLocalError('');

    const incoming = Array.from(fileList);
    if (!multiple && incoming.length > 1) {
      incoming.splice(1);
    }

    const availableSlots = multiple ? maxFiles - items.length : 1;
    if (incoming.length > availableSlots) {
      setLocalError(`Chỉ được phép tải tối đa ${maxFiles} tệp tin.`);
      return;
    }

    const newEntries: ManagedUploadFile[] = [];

    for (const file of incoming) {
      if (!matchesAccept(file, accept)) {
        setLocalError(`Định dạng tệp "${file.name}" không được hỗ trợ (${accept}).`);
        continue;
      }
      if (file.size > maxSizeMB * 1024 * 1024) {
        setLocalError(
          `Tệp "${file.name}" vượt quá giới hạn tối đa ${maxSizeMB} MB.`,
        );
        continue;
      }

      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      const previewUrl = file.type.startsWith('image/')
        ? URL.createObjectURL(file)
        : undefined;

      newEntries.push({
        id,
        file,
        progress: 0,
        status: 'uploading',
        previewUrl,
      });
    }

    if (!newEntries.length) return;

    const nextList = multiple ? [...items, ...newEntries] : newEntries;
    if (!multiple) {
      for (const old of items) {
        if (old.previewUrl) URL.revokeObjectURL(old.previewUrl);
      }
    }

    setItems(nextList);
    syncValidFiles(nextList);

    for (const entry of newEntries) {
      void executeUploadForItem(entry.id, entry.file);
    }
  };

  const removeFile = (id: string) => {
    setItems((prev) => {
      const target = prev.find((it) => it.id === id);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      const next = prev.filter((it) => it.id !== id);
      syncValidFiles(next);
      return next;
    });
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragActive(false);
    processIncomingFiles(event.dataTransfer.files);
  };

  const combinedError = errorMessage || localError;

  return (
    <FieldWrapper
      id={inputId}
      label={label}
      disabled={disabled}
      helperText={
        helperText ??
        `Kéo thả tệp vào khung hoặc chọn từ máy (Tối đa ${maxSizeMB} MB/tệp${
          accept ? ` · Hỗ trợ: ${accept}` : ''
        })`
      }
      errorMessage={combinedError || undefined}
      successMessage={successMessage}
      className={className}
    >
      <input
        ref={fileInputRef}
        id={inputId}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        onChange={(e) => {
          processIncomingFiles(e.target.files);
          e.target.value = '';
        }}
        className="sr-only"
      />

      {/* Interactive Dropzone */}
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        onClick={() => !disabled && fileInputRef.current?.click()}
        onKeyDown={(e) => {
          if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
        onDragEnter={(e) => {
          e.preventDefault();
          if (!disabled) setDragActive(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={handleDrop}
        className={cn(
          'prism-focus-ring flex flex-col items-center justify-center gap-2.5 rounded-[16px] border-2 border-dashed p-6 text-center transition-all duration-150 select-none',
          disabled
            ? 'border-edge-subtle bg-subtle opacity-60 cursor-not-allowed'
            : dragActive
              ? 'border-brand bg-brand-soft/60 scale-[1.01] cursor-copy'
              : combinedError
                ? 'border-danger/70 bg-danger-soft/20 hover:border-danger cursor-pointer'
                : 'border-edge-default bg-surface-1 hover:border-brand hover:bg-subtle/50 cursor-pointer',
        )}
      >
        <span
          className={cn(
            'flex h-11 w-11 items-center justify-center rounded-full border transition-colors',
            dragActive
              ? 'border-brand bg-brand text-on-brand'
              : 'border-brand-border bg-brand-soft text-brand',
          )}
        >
          <UploadCloud className="h-5 w-5" />
        </span>

        <div className="space-y-0.5">
          <p className="text-sm font-semibold text-fg-primary">
            {dragActive ? 'Thả tệp tại đây để bắt đầu tải lên' : 'Kéo & thả tệp hoặc bấm để chọn'}
          </p>
          <p className="text-xs text-fg-tertiary">
            {multiple ? `Tối đa ${maxFiles} tệp · ` : 'Chọn 1 tệp · '}
            Dung lượng &le; {maxSizeMB} MB
          </p>
        </div>

        <SecondaryButton
          size="sm"
          disabled={disabled}
          onClick={(e) => {
            e.stopPropagation();
            fileInputRef.current?.click();
          }}
        >
          Chọn tệp từ thiết bị
        </SecondaryButton>
      </div>

      {/* Uploaded / Uploading Files Progress List */}
      {items.length > 0 && (
        <ul className="mt-2 space-y-2">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-3 rounded-[12px] border border-edge-subtle bg-surface-1 p-3 shadow-2xs"
            >
              {item.previewUrl ? (
                <img
                  src={item.previewUrl}
                  alt={item.file.name}
                  className="h-10 w-10 shrink-0 rounded-[8px] object-cover border border-edge-subtle"
                />
              ) : (
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-subtle text-brand">
                  <FileText className="h-5 w-5" />
                </span>
              )}

              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-fg-primary truncate">
                    {item.file.name}
                  </span>
                  <span className="prism-nums shrink-0 text-fg-tertiary">
                    {formatBytes(item.file.size)}
                  </span>
                </div>

                {item.status === 'uploading' && (
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-subtle">
                      <div
                        style={{ width: `${item.progress}%` }}
                        className="h-full rounded-full bg-brand transition-all duration-200"
                      />
                    </div>
                    <span className="prism-nums text-[11px] font-mono text-brand">
                      {item.progress}%
                    </span>
                  </div>
                )}

                {item.status === 'success' && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-success-fg">
                    <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                    Đã sẵn sàng tải lên
                  </span>
                )}

                {item.status === 'error' && (
                  <div className="flex items-center justify-between gap-2 text-[11px] text-danger-fg">
                    <span className="inline-flex items-center gap-1 truncate">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0 text-danger" />
                      {item.errorReason ?? 'Lỗi tải tệp'}
                    </span>
                    <button
                      type="button"
                      onClick={() => void executeUploadForItem(item.id, item.file)}
                      className="inline-flex shrink-0 items-center gap-1 font-semibold text-brand hover:underline cursor-pointer"
                    >
                      <RefreshCw className="h-3 w-3" />
                      Thử lại
                    </button>
                  </div>
                )}
              </div>

              <button
                type="button"
                aria-label={`Xóa tệp ${item.file.name}`}
                onClick={() => removeFile(item.id)}
                className="prism-focus-ring prism-touch-target inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] text-fg-tertiary transition-colors hover:bg-danger-soft hover:text-danger cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </FieldWrapper>
  );
}
