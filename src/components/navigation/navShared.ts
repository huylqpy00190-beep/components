import type { MouseEvent, ReactNode } from 'react';

export interface NavBaseItem {
  key: string;
  label: string;
  href?: string;
  icon?: ReactNode;
  badge?: string | number;
  disabled?: boolean;
  description?: string;
}

export type NavigateHandler<T extends NavBaseItem = NavBaseItem> = (
  key: string,
  item: T,
  event: MouseEvent<HTMLElement>,
) => void;

/**
 * Xử lý sự kiện điều hướng an toàn:
 * - Không tự ý đổi URL hay reload trang khi truyền onNavigate (SPA / Custom Router).
 * - Chỉ cho phép trình duyệt chuyển trang tự nhiên khi có href thật và người dùng không chặn qua onNavigate.
 */
export function handleSafeNavigation<T extends NavBaseItem>(
  event: MouseEvent<HTMLElement>,
  item: T,
  onNavigate?: NavigateHandler<T>,
  preventDefaultWhenHandled = true,
) {
  if (item.disabled) {
    event.preventDefault();
    return;
  }
  if (onNavigate) {
    if (preventDefaultWhenHandled || !item.href || item.href.startsWith('#')) {
      event.preventDefault();
    }
    onNavigate(item.key, item, event);
  }
}
