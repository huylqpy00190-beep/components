import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type GradientBgPreset =
  | 'aurora-dark'
  | 'prism-light'
  | 'sunset-mesh'
  | 'cyber-ocean';

export interface GradientBackgroundProps extends HTMLAttributes<HTMLDivElement> {
  preset?: GradientBgPreset;
  animated?: boolean;
  /** Lớp lưới kiến trúc mảnh tinh tế bên trên nền chuyển sắc */
  withGrid?: boolean;
  children?: ReactNode;
}

const PRESET_CONFIG: Record<
  GradientBgPreset,
  { base: string; orbA: string; orbB: string; textClass: string }
> = {
  'aurora-dark': {
    base: 'bg-slate-950',
    orbA: 'bg-indigo-500/35',
    orbB: 'bg-cyan-400/28',
    textClass: 'text-white',
  },
  'prism-light': {
    base: 'bg-surface-1',
    orbA: 'bg-indigo-400/20',
    orbB: 'bg-cyan-400/18',
    textClass: 'text-fg-primary',
  },
  'sunset-mesh': {
    base: 'bg-slate-950',
    orbA: 'bg-rose-500/32',
    orbB: 'bg-amber-400/26',
    textClass: 'text-white',
  },
  'cyber-ocean': {
    base: 'bg-slate-950',
    orbA: 'bg-sky-500/30',
    orbB: 'bg-emerald-400/26',
    textClass: 'text-white',
  },
};

/**
 * 1. GradientBackground: Nền chuyển sắc nghệ thuật dùng các đốm sáng khuếch tán GPU (translate3d)
 * chu kỳ dài 14 giây không gây mỏi mắt và luôn đảm bảo độ tương phản đọc chữ phía trước.
 */
export function GradientBackground({
  preset = 'aurora-dark',
  animated = true,
  withGrid = true,
  className,
  children,
  ...rest
}: GradientBackgroundProps) {
  const cfg = PRESET_CONFIG[preset];

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-[var(--ds-radius-2xl)] border border-edge-subtle p-6 sm:p-8',
        cfg.base,
        cfg.textClass,
        className,
      )}
      {...rest}
    >
      {/* Ambient GPU Orbs */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -top-20 -left-16 h-64 w-64 rounded-full blur-3xl',
          cfg.orbA,
          animated && 'prism-aurora-orb',
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -right-16 -bottom-20 h-72 w-72 rounded-full blur-3xl [animation-delay:-7s]',
          cfg.orbB,
          animated && 'prism-aurora-orb',
        )}
      />

      {withGrid && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.09)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.09)_1px,transparent_1px)] bg-[size:28px_28px]"
        />
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}
