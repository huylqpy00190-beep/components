import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonIntent = 'brand' | 'danger' | 'success' | 'neutral';

export const BUTTON_COMMON_CLASSES =
  'prism-focus-ring prism-touch-target relative inline-flex items-center justify-center font-semibold select-none whitespace-nowrap transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 disabled:pointer-events-none';

export const BUTTON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-8.5 px-3 text-xs gap-1.5',
  md: 'h-10.5 px-4 text-sm gap-2',
  lg: 'h-12.5 px-6 text-[15px] gap-2.5',
};

export const ICON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
  lg: 'h-5 w-5',
};

export interface SharedButtonContentProps {
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  isLoading?: boolean;
  loadingText?: string;
  fullWidth?: boolean;
}

export function ButtonSpinner({
  size = 'md',
  className,
}: {
  size?: ButtonSize;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={cn('animate-spin shrink-0', ICON_SIZE_CLASSES[size], className)}
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="3"
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
