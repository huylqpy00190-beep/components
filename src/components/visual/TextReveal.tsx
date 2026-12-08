import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export interface TextRevealProps {
  text: string;
  by?: 'word' | 'character';
  staggerMs?: number;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'div';
  /** Đổi giá trị key này để phát lại hiệu ứng xuất hiện trong Showcase */
  replayToken?: number;
  className?: string;
}

/**
 * 8. TextReveal: Hoạt cảnh xuất hiện tiêu đề nối tiếp từng từ / ký tự mượt mà,
 * bảo toàn câu liền mạch cho trình đọc màn hình (aria-label) và hiển thị tức thì nếu không hỗ trợ Observer.
 */
export function TextReveal({
  text,
  by = 'word',
  staggerMs = 45,
  as: Tag = 'h3',
  replayToken = 0,
  className,
}: TextRevealProps) {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setRevealed(true);
      return;
    }

    setRevealed(false);
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      const t = window.setTimeout(() => setRevealed(true), 30);
      return () => window.clearTimeout(t);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion, replayToken, text]);

  const tokens = by === 'word' ? text.split(' ') : Array.from(text);

  return (
    <Tag
      ref={rootRef as React.RefObject<HTMLHeadingElement>}
      aria-label={text}
      className={cn('leading-snug', className)}
    >
      {tokens.map((token, idx) => (
        <span
          key={`${replayToken}-${idx}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom"
        >
          <span
            style={{
              transitionDelay: reducedMotion
                ? '0ms'
                : `${Math.min(idx * staggerMs, 420)}ms`,
            }}
            className={cn(
              'inline-block transition-all duration-450 ease-[var(--ds-ease-out-expo)]',
              revealed
                ? 'translate-y-0 opacity-100'
                : 'translate-y-[105%] opacity-0',
            )}
          >
            {token === ' ' ? '\u00A0' : token}
            {by === 'word' && idx < tokens.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </Tag>
  );
}
