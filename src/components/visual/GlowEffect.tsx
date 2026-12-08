import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type GlowTone = 'brand' | 'cyan' | 'emerald' | 'rose' | 'amber';

export interface GlowEffectProps extends HTMLAttributes<HTMLDivElement> {
  tone?: GlowTone;
  intensity?: 'subtle' | 'medium' | 'strong';
  hoverBoost?: boolean;
  pulse?: boolean;
  children: ReactNode;
}

const GLOW_GRADIENTS: Record<GlowTone, string> = {
  brand: 'from-indigo-500/45 via-violet-500/35 to-cyan-400/35',
  cyan: 'from-cyan-400/45 via-sky-500/35 to-indigo-500/30',
  emerald: 'from-emerald-400/45 via-teal-500/35 to-cyan-500/25',
  rose: 'from-rose-500/45 via-fuchsia-500/35 to-amber-400/30',
  amber: 'from-amber-400/45 via-orange-500/35 to-rose-500/25',
};

const INTENSITY_BLUR = {
  subtle: 'blur-lg opacity-45',
  medium: 'blur-xl opacity-68',
  strong: 'blur-2xl opacity-90',
};

/**
 * 3. GlowEffect: Vầng hào quang khuếch tán mềm phía sau nút CTA hoặc thẻ trọng tâm,
 * kiểm soát biên an toàn không gây tràn ngang trên Mobile.
 */
export function GlowEffect({
  tone = 'brand',
  intensity = 'medium',
  hoverBoost = true,
  pulse = false,
  className,
  children,
  ...rest
}: GlowEffectProps) {
  return (
    <div className={cn('group/glow relative inline-flex max-w-full', className)} {...rest}>
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -inset-1.5 rounded-[inherit] bg-gradient-to-r transition-all duration-300',
          GLOW_GRADIENTS[tone],
          INTENSITY_BLUR[intensity],
          hoverBoost && 'group-hover/glow:opacity-100 group-hover/glow:-inset-2',
          pulse && 'animate-pulse',
        )}
      />
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}
