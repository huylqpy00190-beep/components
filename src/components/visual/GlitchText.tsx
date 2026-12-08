import type { CSSProperties, HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export type GlitchSpeed = 'slow' | 'normal' | 'fast';
export type GlitchIntensity = 'subtle' | 'medium' | 'high';
export type GlitchTrigger = 'periodic' | 'hover';

export interface GlitchTextProps extends HTMLAttributes<HTMLElement> {
  /** Nội dung văn bản truyền qua Props */
  text: string;
  /** Điều chỉnh tốc độ chu kỳ hiệu ứng ('slow' | 'normal' | 'fast' hoặc số giây tùy biến qua durationSeconds) */
  speed?: GlitchSpeed;
  durationSeconds?: number;
  /** Điều chỉnh cường độ lệch kênh màu ('subtle': 1.2px | 'medium': 2.5px | 'high': 4.5px) */
  intensity?: GlitchIntensity;
  /** Chế độ kích hoạt: theo nhịp nghỉ định kỳ (76% thời gian tĩnh dễ đọc) hoặc chỉ khi Hover */
  trigger?: GlitchTrigger;
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'div';
}

const SPEED_TO_SECONDS: Record<GlitchSpeed, number> = {
  slow: 4.4,
  normal: 2.8,
  fast: 1.5,
};

const INTENSITY_TO_SHIFT: Record<GlitchIntensity, string> = {
  subtle: '1.2px',
  medium: '2.5px',
  high: '4.5px',
};

/**
 * 10. GlitchText: Điểm nhấn tách kênh màu Cyan/Magenta qua pseudo-element data-text,
 * giữ lớp chữ chính đứng yên 100% và dành 76% chu kỳ nghỉ tĩnh để bảo vệ tối đa khả năng đọc.
 */
export function GlitchText({
  text,
  speed = 'normal',
  durationSeconds,
  intensity = 'medium',
  trigger = 'periodic',
  as: Tag = 'span',
  className,
  style,
  ...rest
}: GlitchTextProps) {
  const reducedMotion = useReducedMotion();
  const resolvedSeconds = durationSeconds ?? SPEED_TO_SECONDS[speed];

  const glitchVars = {
    '--glitch-duration': `${resolvedSeconds}s`,
    '--glitch-shift': INTENSITY_TO_SHIFT[intensity],
    ...style,
  } as CSSProperties;

  return (
    <Tag
      data-text={text}
      style={glitchVars}
      className={cn(
        'relative inline-block font-bold tracking-tight select-text',
        !reducedMotion && 'prism-glitch-layer',
        !reducedMotion &&
          (trigger === 'hover' ? 'prism-glitch-hover' : 'prism-glitch-active'),
        className,
      )}
      {...rest}
    >
      {text}
    </Tag>
  );
}
