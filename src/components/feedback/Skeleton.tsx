import type { CSSProperties } from 'react';
import { cn } from '@/lib/cn';

export type SkeletonShape = 'text' | 'circular' | 'rectangular' | 'rounded';
export type SkeletonPreset =
  | 'product-card'
  | 'profile-card'
  | 'table-rows'
  | 'article-block';

export interface SkeletonProps {
  shape?: SkeletonShape;
  /** Mẫu bố cục khớp cấu trúc nội dung thực tế (Card, Hồ sơ, Bảng, Bài viết) */
  preset?: SkeletonPreset;
  width?: string | number;
  height?: string | number;
  lines?: number;
  className?: string;
}

const LINE_WIDTHS = ['92%', '100%', '78%', '86%', '64%'];

/**
 * 8. Skeleton: Bộ khung giữ chỗ ánh sáng quét êm mắt (prism-shimmer),
 * hỗ trợ cả khối nguyên tử (Text, Circle, Rounded) lẫn 4 mẫu khớp cấu trúc nội dung thực tế.
 */
export function Skeleton({
  shape = 'rounded',
  preset,
  width,
  height,
  lines = 1,
  className,
}: SkeletonProps) {
  if (preset === 'product-card') {
    return (
      <div
        role="status"
        aria-label="Đang tải thẻ sản phẩm"
        className={cn(
          'space-y-3 rounded-[20px] border border-edge-subtle bg-surface-1 p-3 shadow-2xs',
          className,
        )}
      >
        <div className="aspect-[4/3] w-full rounded-[12px] prism-shimmer" />
        <div className="space-y-2 px-1">
          <div className="flex justify-between gap-2">
            <div className="h-3.5 w-20 rounded prism-shimmer" />
            <div className="h-3.5 w-12 rounded prism-shimmer" />
          </div>
          <div className="h-4 w-11/12 rounded prism-shimmer" />
          <div className="h-4 w-3/4 rounded prism-shimmer" />
          <div className="flex items-center justify-between border-t border-edge-subtle pt-3">
            <div className="h-6 w-24 rounded prism-shimmer" />
            <div className="h-8.5 w-28 rounded-[9px] prism-shimmer" />
          </div>
        </div>
      </div>
    );
  }

  if (preset === 'profile-card') {
    return (
      <div
        role="status"
        aria-label="Đang tải hồ sơ"
        className={cn(
          'space-y-4 rounded-[20px] border border-edge-subtle bg-surface-1 p-5 shadow-2xs',
          className,
        )}
      >
        <div className="flex items-center gap-3.5">
          <div className="h-12 w-12 shrink-0 rounded-full prism-shimmer" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-36 rounded prism-shimmer" />
            <div className="h-3 w-24 rounded prism-shimmer" />
          </div>
        </div>
        <div className="space-y-2">
          <div className="h-3.5 w-full rounded prism-shimmer" />
          <div className="h-3.5 w-4/5 rounded prism-shimmer" />
        </div>
        <div className="grid grid-cols-3 gap-2 pt-1">
          <div className="h-12 rounded-[10px] prism-shimmer" />
          <div className="h-12 rounded-[10px] prism-shimmer" />
          <div className="h-12 rounded-[10px] prism-shimmer" />
        </div>
      </div>
    );
  }

  if (preset === 'table-rows') {
    return (
      <div
        role="status"
        aria-label="Đang tải danh sách dữ liệu"
        className={cn(
          'divide-y divide-edge-subtle rounded-[16px] border border-edge-subtle bg-surface-1',
          className,
        )}
      >
        {Array.from({ length: Math.max(2, lines === 1 ? 4 : lines) }).map((_, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4 px-4 py-3.5">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className="h-8 w-8 shrink-0 rounded-full prism-shimmer" />
              <div className="h-3.5 w-40 max-w-full rounded prism-shimmer" />
            </div>
            <div className="hidden sm:block h-3.5 w-20 rounded prism-shimmer" />
            <div className="h-6 w-18 rounded-full prism-shimmer" />
          </div>
        ))}
      </div>
    );
  }

  if (preset === 'article-block') {
    return (
      <div
        role="status"
        aria-label="Đang tải bài viết"
        className={cn('space-y-3', className)}
      >
        <div className="h-5 w-3/5 rounded prism-shimmer" />
        <div className="space-y-2">
          <div className="h-3.5 w-full rounded prism-shimmer" />
          <div className="h-3.5 w-11/12 rounded prism-shimmer" />
          <div className="h-3.5 w-2/3 rounded prism-shimmer" />
        </div>
      </div>
    );
  }

  if (shape === 'text' && lines > 1) {
    return (
      <div role="status" aria-label="Đang tải văn bản" className={cn('space-y-2', className)}>
        {Array.from({ length: lines }).map((_, idx) => (
          <div
            key={idx}
            style={{ width: width ?? LINE_WIDTHS[idx % LINE_WIDTHS.length], height: height ?? 14 }}
            className="rounded-[5px] prism-shimmer"
          />
        ))}
      </div>
    );
  }

  const inlineStyle: CSSProperties = {
    width: width ?? (shape === 'circular' ? 40 : '100%'),
    height: height ?? (shape === 'circular' ? 40 : shape === 'text' ? 14 : 48),
  };

  return (
    <div
      role="status"
      aria-label="Đang tải"
      style={inlineStyle}
      className={cn(
        'prism-shimmer',
        shape === 'circular' && 'rounded-full shrink-0',
        shape === 'text' && 'rounded-[5px]',
        shape === 'rounded' && 'rounded-[12px]',
        shape === 'rectangular' && 'rounded-none',
        className,
      )}
    />
  );
}
