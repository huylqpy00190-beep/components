import { useState, type HTMLAttributes } from 'react';
import { ArrowUpRight, Bookmark } from 'lucide-react';
import { cn } from '@/lib/cn';
import { IconButton } from '@/components/buttons';

export type OverlayAspectRatio = '16/9' | '4/5' | '1/1';

export interface ImageOverlayCardProps extends HTMLAttributes<HTMLElement> {
  title: string;
  category?: string;
  excerpt?: string;
  imageUrl?: string;
  imageAlt?: string;
  fallbackGradient?: string;
  metaPrimary?: string;
  metaSecondary?: string;
  aspectRatio?: OverlayAspectRatio;
  /** Sử dụng font chữ Editorial Serif cho tiêu đề tạp chí */
  editorialHeading?: boolean;
  isBookmarked?: boolean;
  onToggleBookmark?: () => void;
  onSelect?: () => void;
}

const ASPECT_CLASSES: Record<OverlayAspectRatio, string> = {
  '16/9': 'aspect-[16/10] sm:aspect-[16/9] min-h-[240px]',
  '4/5': 'aspect-[4/5] min-h-[300px]',
  '1/1': 'aspect-square min-h-[260px]',
};

/**
 * 8. ImageOverlayCard: Thẻ tạp chí ảnh tràn khung kèm lớp phủ Scrim 3 điểm tối dần về đáy
 * đảm bảo độ tương phản chữ trắng tuyệt đối trên mọi bức ảnh; hiển thị tóm tắt đầy đủ trên Mobile.
 */
export function ImageOverlayCard({
  title,
  category,
  excerpt,
  imageUrl,
  imageAlt,
  fallbackGradient = 'linear-gradient(135deg, #1E1B4B 0%, #312E81 50%, #0F766E 100%)',
  metaPrimary,
  metaSecondary,
  aspectRatio = '4/5',
  editorialHeading = false,
  isBookmarked = false,
  onToggleBookmark,
  onSelect,
  className,
  ...rest
}: ImageOverlayCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article
      onClick={onSelect}
      role={onSelect ? 'button' : undefined}
      tabIndex={onSelect ? 0 : undefined}
      onKeyDown={
        onSelect
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect();
              }
            }
          : undefined
      }
      style={{ background: fallbackGradient }}
      className={cn(
        'group/overlay prism-focus-ring relative flex w-full flex-col justify-between overflow-hidden rounded-[22px] p-5 text-white shadow-raised transition-all duration-300',
        ASPECT_CLASSES[aspectRatio],
        onSelect && 'cursor-pointer hover:shadow-floating',
        className,
      )}
      {...rest}
    >
      {/* Background Image */}
      {imageUrl && !imgFailed && (
        <img
          src={imageUrl}
          alt={imageAlt ?? title}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[var(--ds-ease-out-expo)] group-hover/overlay:scale-108"
        />
      )}

      {/* Protective Multi-Stop Scrim Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/48 to-slate-950/15"
      />

      {/* Top Bar: Category Pill + Bookmark */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        {category ? (
          <span className="rounded-full border border-white/25 bg-black/35 px-3 py-1 text-[11px] font-semibold tracking-wide uppercase backdrop-blur-md">
            {category}
          </span>
        ) : (
          <span />
        )}

        {onToggleBookmark && (
          <IconButton
            size="sm"
            shape="circle"
            variant="ghost"
            aria-label={isBookmarked ? 'Bỏ lưu bài viết' : 'Lưu bài viết'}
            onClick={(e) => {
              e.stopPropagation();
              onToggleBookmark();
            }}
            className="border border-white/20 bg-black/35 text-white hover:bg-black/55 backdrop-blur-md"
            icon={
              <Bookmark
                className={cn('h-3.5 w-3.5', isBookmarked && 'fill-current text-amber-300')}
              />
            }
          />
        )}
      </div>

      {/* Bottom Content Stack */}
      <div className="relative z-10 space-y-2 transition-transform duration-300 ease-[var(--ds-ease-out-expo)] group-hover/overlay:-translate-y-1">
        {(metaPrimary || metaSecondary) && (
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
            {metaPrimary && <span className="font-medium text-white/95">{metaPrimary}</span>}
            {metaPrimary && metaSecondary && <span aria-hidden="true">•</span>}
            {metaSecondary && <span>{metaSecondary}</span>}
          </div>
        )}

        <div className="flex items-end justify-between gap-3">
          <h3
            className={cn(
              'line-clamp-2 leading-snug text-white',
              editorialHeading
                ? 'font-display text-2xl sm:text-[26px] italic font-normal'
                : 'text-lg sm:text-xl font-bold tracking-tight',
            )}
          >
            {title}
          </h3>
          {onSelect && (
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 backdrop-blur-xs transition-transform duration-200 group-hover/overlay:translate-x-0.5 group-hover/overlay:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          )}
        </div>

        {excerpt && (
          <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed line-clamp-2">
            {excerpt}
          </p>
        )}
      </div>
    </article>
  );
}
