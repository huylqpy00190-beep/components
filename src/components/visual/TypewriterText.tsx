import { useEffect, useState } from 'react';
import { cn } from '@/lib/cn';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export interface TypewriterTextProps {
  words: string[];
  prefix?: string;
  typingSpeedMs?: number;
  deletingSpeedMs?: number;
  pauseMs?: number;
  loop?: boolean;
  cursorChar?: string;
  className?: string;
  accentClassName?: string;
}

/**
 * 9. TypewriterText: Hiệu ứng gõ chữ xoay vòng ổn định chiều cao dòng (min-h-[1.4em]),
 * không gây nhảy bố cục bên dưới và tự chuyển sang văn bản tĩnh khi bật Reduced Motion.
 */
export function TypewriterText({
  words,
  prefix,
  typingSpeedMs = 62,
  deletingSpeedMs = 34,
  pauseMs = 1900,
  loop = true,
  cursorChar = '|',
  className,
  accentClassName = 'text-brand',
}: TypewriterTextProps) {
  const reducedMotion = useReducedMotion();
  const safeWords = words.length > 0 ? words : [''];
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState(reducedMotion ? safeWords[0] : '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setDisplayed(safeWords[0]);
      return;
    }

    const currentFull = safeWords[wordIndex % safeWords.length];

    if (!isDeleting && displayed === currentFull) {
      if (!loop && wordIndex >= safeWords.length - 1) return;
      const pauseTimer = window.setTimeout(() => setIsDeleting(true), pauseMs);
      return () => window.clearTimeout(pauseTimer);
    }

    if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % safeWords.length);
      return;
    }

    const stepTimer = window.setTimeout(
      () => {
        setDisplayed((prev) =>
          isDeleting
            ? currentFull.slice(0, Math.max(0, prev.length - 1))
            : currentFull.slice(0, prev.length + 1),
        );
      },
      isDeleting ? deletingSpeedMs : typingSpeedMs,
    );

    return () => window.clearTimeout(stepTimer);
  }, [
    displayed,
    isDeleting,
    wordIndex,
    safeWords,
    typingSpeedMs,
    deletingSpeedMs,
    pauseMs,
    loop,
    reducedMotion,
  ]);

  return (
    <span className={cn('inline-block min-h-[1.4em]', className)}>
      <span className="sr-only">
        {prefix ? `${prefix} ` : ''}
        {safeWords.join(', ')}
      </span>

      <span aria-hidden="true">
        {prefix && <span>{prefix} </span>}
        <span className={cn('font-bold', accentClassName)}>{displayed}</span>
        {!reducedMotion && (
          <span className="prism-cursor-blink ml-0.5 inline-block font-mono font-normal text-brand">
            {cursorChar}
          </span>
        )}
      </span>
    </span>
  );
}
