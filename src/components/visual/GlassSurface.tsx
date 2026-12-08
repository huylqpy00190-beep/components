import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type GlassSurfaceBlur = 'sm' | 'md' | 'lg' | 'xl';
export type GlassSurfaceTint = 'adaptive' | 'light' | 'dark' | 'brand';

export interface GlassSurfaceProps extends HTMLAttributes<HTMLDivElement> {
  blur?: GlassSurfaceBlur;
  tint?: GlassSurfaceTint;
  specularBorder?: boolean;
  children: ReactNode;
}

const BLUR_CLASSES: Record<GlassSurfaceBlur, string> = {
  sm: 'backdrop-blur-xs backdrop-saturate-125',
  md: 'backdrop-blur-md backdrop-saturate-140',
  lg: 'backdrop-blur-lg backdrop-saturate-150',
  xl: 'backdrop-blur-xl backdrop-saturate-160',
};

const TINT_CLASSES: Record<GlassSurfaceTint, string> = {
  adaptive: 'bg-[var(--ds-surface-glass)] text-fg-primary border-[var(--ds-border-glass)]',
  light: 'bg-white/75 text-slate-900 border-white/60',
  dark: 'bg-slate-950/65 text-white border-white/16',
  brand: 'bg-indigo-950/55 text-white border-indigo-300/25',
};

/**
 * 4. GlassSurface (Glassmorphism Primitive): Bề mặt kính mờ dùng chung có fallback @supports tự động
 * sang nền đặc độ tương phản cao nếu trình duyệt không hỗ trợ backdrop-filter.
 */
export function GlassSurface({
  blur = 'lg',
  tint = 'adaptive',
  specularBorder = true,
  className,
  children,
  ...rest
}: GlassSurfaceProps) {
  return (
    <div
      className={cn(
        'prism-glass-fallback relative overflow-hidden rounded-[20px] border p-5 shadow-raised',
        BLUR_CLASSES[blur],
        TINT_CLASSES[tint],
        specularBorder && 'ring-1 ring-inset ring-white/15',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
