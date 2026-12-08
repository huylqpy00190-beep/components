import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AlertTriangle, Info, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/cn';
import { LoadingButton, SecondaryButton } from '@/components/buttons';
import { InputField } from '@/components/forms';
import { Modal } from './Modal';

export type ConfirmIntent = 'danger' | 'warning' | 'info';

export interface ConfirmationDialogProps {
  isOpen: boolean;
  /** Hủy bỏ an toàn — Tuyệt đối không thực thi hành động nhạy cảm */
  onCancel: () => void;
  /** Chỉ được gọi duy nhất khi người dùng chủ động nhấn nút Confirm (và nhập đúng chuỗi xác nhận nếu có) */
  onConfirm: () => Promise<void> | void;
  title: ReactNode;
  message: ReactNode;
  intent?: ConfirmIntent;
  cancelLabel?: string;
  confirmLabel?: string;
  isConfirming?: boolean;
  /** Chuỗi bắt buộc người dùng gõ khớp (vd: 'DELETE') trước khi mở khóa nút Confirm nguy hiểm */
  requireConfirmText?: string;
}

const INTENT_BADGE: Record<ConfirmIntent, { icon: ReactNode; box: string }> = {
  danger: {
    icon: <ShieldAlert className="h-5 w-5" />,
    box: 'border-danger-border bg-danger-soft text-danger',
  },
  warning: {
    icon: <AlertTriangle className="h-5 w-5" />,
    box: 'border-warning-border bg-warning-soft text-warning',
  },
  info: {
    icon: <Info className="h-5 w-5" />,
    box: 'border-info-border bg-info-soft text-info',
  },
};

/**
 * 4. ConfirmationDialog: Hộp thoại chốt chặn an toàn trước các thao tác xóa / thay đổi quan trọng.
 * Hợp thành trực tiếp trên Modal, mặc định đặt Focus vào nút Cancel đối với thao tác nguy hiểm
 * để ngăn bấm nhầm phím Enter, và tuyệt đối không chạy onConfirm khi chưa xác nhận rõ ràng.
 */
export function ConfirmationDialog({
  isOpen,
  onCancel,
  onConfirm,
  title,
  message,
  intent = 'danger',
  cancelLabel = 'Hủy bỏ',
  confirmLabel = 'Xác nhận thực hiện',
  isConfirming: externalConfirming = false,
  requireConfirmText,
}: ConfirmationDialogProps) {
  const [typedText, setTypedText] = useState('');
  const [internalConfirming, setInternalConfirming] = useState(false);
  const cancelBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setTypedText('');
      setInternalConfirming(false);
    }
  }, [isOpen]);

  const busy = externalConfirming || internalConfirming;
  const isTextMatched = !requireConfirmText || typedText === requireConfirmText;

  const handleConfirmClick = async () => {
    if (busy || !isTextMatched) return;
    setInternalConfirming(true);
    try {
      await onConfirm();
    } finally {
      setInternalConfirming(false);
    }
  };

  const badge = INTENT_BADGE[intent];

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        if (!busy) onCancel();
      }}
      size="sm"
      title={title}
      closeOnBackdropClick={!busy}
      closeOnEsc={!busy}
      initialFocusRef={intent === 'danger' ? cancelBtnRef : undefined}
      headerIcon={
        <span
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-full border',
            badge.box,
          )}
        >
          {badge.icon}
        </span>
      }
      footer={
        <>
          <SecondaryButton
            ref={cancelBtnRef}
            size="sm"
            disabled={busy}
            onClick={onCancel}
            className="w-full sm:w-auto"
          >
            {cancelLabel}
          </SecondaryButton>

          <LoadingButton
            size="sm"
            intent={intent === 'danger' ? 'danger' : 'brand'}
            isLoading={busy}
            disabled={!isTextMatched}
            loadingText="Đang thực hiện..."
            onClick={() => void handleConfirmClick()}
            className="w-full sm:w-auto"
          >
            {confirmLabel}
          </LoadingButton>
        </>
      }
    >
      <div className="space-y-4">
        <div className="text-xs sm:text-sm text-fg-secondary leading-relaxed">
          {message}
        </div>

        {requireConfirmText && (
          <InputField
            size="sm"
            value={typedText}
            onChange={(e) => setTypedText(e.target.value)}
            label={
              <span>
                Nhập chính xác <code className="rounded bg-danger-soft px-1.5 py-0.5 font-mono text-xs font-bold text-danger">{requireConfirmText}</code> để mở khóa xác nhận:
              </span>
            }
            placeholder={requireConfirmText}
          />
        )}
      </div>
    </Modal>
  );
}
