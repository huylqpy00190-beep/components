import { useState, type HTMLAttributes } from 'react';
import { Heart, ImageOff, ShoppingBag, Star } from 'lucide-react';
import { cn } from '@/lib/cn';
import { IconButton, PrimaryButton, SecondaryButton } from '@/components/buttons';
import { CardPill, type CardTone } from './cardShared';

export interface ProductColorSwatch {
  id: string;
  name: string;
  colorHex: string;
}

export interface ProductCardProps extends HTMLAttributes<HTMLElement> {
  title: string;
  category?: string;
  imageUrl?: string;
  imageAlt?: string;
  /** Giá gốc của sản phẩm */
  price: number;
  /** Giá khuyến mãi nếu có (nhỏ hơn price sẽ tự hiển thị giá gạch ngang & % giảm) */
  salePrice?: number;
  /** Hàm định dạng tiền tệ tùy chỉnh; mặc định định dạng chuẩn VNĐ hoặc số có dấu phẩy */
  formatPrice?: (amount: number) => string;
  /** Nhãn trạng thái: 'Mới', 'Bán chạy', 'Sắp hết', 'Hết hàng'... */
  statusBadge?: string;
  statusTone?: CardTone;
  inStock?: boolean;
  rating?: number;
  reviewCount?: number;
  swatches?: ProductColorSwatch[];
  isWishlisted?: boolean;
  isActionLoading?: boolean;
  actionLabel?: string;
  layout?: 'vertical' | 'horizontal';
  onAction?: (selectedSwatchId?: string) => void;
  onToggleWishlist?: () => void;
}

const defaultFormatVnd = (amount: number) =>
  `${new Intl.NumberFormat('vi-VN').format(amount)} ₫`;

/**
 * 1. ProductCard: Phong cách Bold Commerce với bo góc đồng tâm (Outer 20px -> Media 12px),
 * hỗ trợ giá khuyến mãi tự tính %, badge trạng thái, chọn màu trực tiếp và chống vỡ bố cục.
 */
export function ProductCard({
  title,
  category,
  imageUrl,
  imageAlt,
  price,
  salePrice,
  formatPrice = defaultFormatVnd,
  statusBadge,
  statusTone = 'brand',
  inStock = true,
  rating,
  reviewCount,
  swatches,
  isWishlisted = false,
  isActionLoading = false,
  actionLabel = 'Thêm vào giỏ',
  layout = 'vertical',
  onAction,
  onToggleWishlist,
  className,
  ...rest
}: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const [selectedSwatch, setSelectedSwatch] = useState<string | undefined>(
    swatches?.[0]?.id,
  );

  const hasDiscount = typeof salePrice === 'number' && salePrice < price;
  const displayPrice = hasDiscount ? salePrice : price;
  const discountPercent = hasDiscount
    ? Math.round(((price - salePrice) / price) * 100)
    : 0;

  return (
    <article
      className={cn(
        'group/prod flex overflow-hidden rounded-[20px] border border-edge-subtle bg-surface-1 p-2.5 shadow-tactile transition-all duration-200 hover:-translate-y-0.5 hover:border-edge-strong hover:shadow-raised',
        layout === 'horizontal' ? 'flex-col sm:flex-row gap-4' : 'flex-col gap-3',
        className,
      )}
      {...rest}
    >
      {/* Concentric Media Frame (Outer 20px - Padding 10px = Inner 10-12px) */}
      <div
        className={cn(
          'relative overflow-hidden rounded-[12px] bg-subtle shrink-0',
          layout === 'horizontal'
            ? 'aspect-[16/10] sm:aspect-square sm:w-44'
            : 'aspect-[4/3] w-full',
        )}
      >
        {imageUrl && !imgError ? (
          <img
            src={imageUrl}
            alt={imageAlt ?? title}
            loading="lazy"
            onError={() => setImgError(true)}
            className={cn(
              'h-full w-full object-cover transition-transform duration-500 ease-[var(--ds-ease-out-expo)] group-hover/prod:scale-106',
              !inStock && 'grayscale opacity-70',
            )}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-fg-tertiary">
            <ImageOff className="h-7 w-7 opacity-60" />
            <span className="text-[11px]">Chưa có ảnh</span>
          </div>
        )}

        {/* Top-left Status & Discount Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1.5 max-w-[78%]">
          {!inStock ? (
            <CardPill tone="neutral" className="bg-surface-1/90 backdrop-blur-xs">
              Hết hàng
            </CardPill>
          ) : (
            statusBadge && (
              <CardPill tone={statusTone} className="shadow-2xs">
                {statusBadge}
              </CardPill>
            )
          )}
          {hasDiscount && inStock && (
            <CardPill tone="danger" className="prism-nums font-bold">
              -{discountPercent}%
            </CardPill>
          )}
        </div>

        {/* Top-right Wishlist Button */}
        {onToggleWishlist && (
          <div className="absolute top-2.5 right-2.5">
            <IconButton
              size="sm"
              shape="circle"
              variant="surface"
              aria-label={isWishlisted ? 'Bỏ khỏi yêu thích' : 'Lưu vào yêu thích'}
              onClick={onToggleWishlist}
              className={cn(
                'bg-surface-1/90 backdrop-blur-xs',
                isWishlisted && 'text-danger border-danger-border bg-danger-soft',
              )}
              icon={
                <Heart
                  className={cn('h-3.5 w-3.5', isWishlisted && 'fill-current text-danger')}
                />
              }
            />
          </div>
        )}
      </div>

      {/* Product Information & Actions */}
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 px-1.5 pb-1.5">
        <div className="space-y-1.5">
          {/* Category + Rating */}
          {(category || typeof rating === 'number') && (
            <div className="flex items-center justify-between gap-2 text-xs">
              {category ? (
                <span className="font-medium text-fg-tertiary truncate">{category}</span>
              ) : (
                <span />
              )}
              {typeof rating === 'number' && (
                <span className="prism-nums inline-flex items-center gap-1 shrink-0 font-semibold text-fg-primary">
                  <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                  {rating.toFixed(1)}
                  {typeof reviewCount === 'number' && (
                    <span className="font-normal text-fg-tertiary">({reviewCount})</span>
                  )}
                </span>
              )}
            </div>
          )}

          {/* Product Name */}
          <h3
            title={title}
            className="text-base font-bold leading-snug text-fg-primary line-clamp-2"
          >
            {title}
          </h3>

          {/* Optional Color Swatches */}
          {swatches && swatches.length > 0 && (
            <div className="flex items-center gap-1.5 pt-1" role="radiogroup" aria-label="Chọn màu sắc">
              {swatches.map((sw) => {
                const active = selectedSwatch === sw.id;
                return (
                  <button
                    key={sw.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    aria-label={sw.name}
                    title={sw.name}
                    onClick={() => setSelectedSwatch(sw.id)}
                    style={{ backgroundColor: sw.colorHex }}
                    className={cn(
                      'prism-focus-ring h-5 w-5 rounded-full border border-black/15 transition-transform cursor-pointer',
                      active && 'scale-110 ring-2 ring-brand ring-offset-2 ring-offset-surface-1',
                    )}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* Price Block + Action Button (Always accessible on Mobile without hover!) */}
        <div className="flex flex-wrap items-end justify-between gap-3 border-t border-edge-subtle pt-3">
          <div className="min-w-0">
            {hasDiscount && (
              <span className="prism-nums block text-xs text-fg-tertiary line-through">
                {formatPrice(price)}
              </span>
            )}
            <span
              className={cn(
                'prism-nums text-lg font-bold tracking-tight',
                hasDiscount ? 'text-danger' : 'text-fg-primary',
              )}
            >
              {formatPrice(displayPrice)}
            </span>
          </div>

          {inStock ? (
            <PrimaryButton
              size="sm"
              isLoading={isActionLoading}
              leftIcon={<ShoppingBag className="h-3.5 w-3.5" />}
              onClick={() => onAction?.(selectedSwatch)}
            >
              {actionLabel}
            </PrimaryButton>
          ) : (
            <SecondaryButton size="sm" disabled>
              Tạm hết hàng
            </SecondaryButton>
          )}
        </div>
      </div>
    </article>
  );
}
