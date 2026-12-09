import type { HTMLAttributes } from 'react';
import { BadgeCheck, MapPin, MessageCircle, UserCheck, UserPlus } from 'lucide-react';
import { cn } from '@/lib/cn';
import { SecondaryButton, ToggleButton } from '@/components/buttons';
import { CardAvatar, CardPill } from './cardShared';

export interface ProfileStatItem {
  label: string;
  value: string | number;
}

export interface ProfileCardProps extends HTMLAttributes<HTMLElement> {
  name: string;
  role: string;
  handle?: string;
  location?: string;
  avatarUrl?: string;
  coverGradient?: string;
  status?: 'online' | 'busy' | 'offline';
  verified?: boolean;
  bio?: string;
  skills?: string[];
  stats?: ProfileStatItem[];
  isFollowing?: boolean;
  onFollowChange?: (following: boolean) => void;
  onMessage?: () => void;
  layout?: 'cover' | 'compact';
}

/**
 * 2. ProfileCard: Phong cách Editorial Social hỗ trợ cả thẻ dọc có ảnh bìa chuyển sắc
 * và thẻ ngang gọn (Compact), kèm Avatar trạng thái, số liệu 3 cột và nút Follow thực tế.
 */
export function ProfileCard({
  name,
  role,
  handle,
  location,
  avatarUrl,
  coverGradient = 'var(--ds-gradient-brand)',
  status,
  verified = false,
  bio,
  skills,
  stats,
  isFollowing,
  onFollowChange,
  onMessage,
  layout = 'cover',
  className,
  ...rest
}: ProfileCardProps) {
  if (layout === 'compact') {
    return (
      <article
        className={cn(
          'flex flex-col gap-4 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-4 sm:flex-row sm:items-center sm:justify-between shadow-tactile transition-all duration-150 hover:border-edge-strong hover:shadow-raised',
          className,
        )}
        {...rest}
      >
        <div className="flex min-w-0 items-center gap-3.5">
          <CardAvatar src={avatarUrl} name={name} size="md" status={status} />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h3 className="text-sm sm:text-base font-bold text-fg-primary truncate">{name}</h3>
              {verified && <BadgeCheck className="h-4 w-4 shrink-0 text-brand" />}
            </div>
            <p className="text-xs text-fg-secondary truncate">{role}</p>
            {location && (
              <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-fg-tertiary truncate">
                <MapPin className="h-3 w-3 shrink-0" />
                {location}
              </p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <ToggleButton
            size="sm"
            pressed={isFollowing}
            onPressedChange={onFollowChange}
            icon={<UserPlus className="h-3.5 w-3.5" />}
            activeIcon={<UserCheck className="h-3.5 w-3.5" />}
            activeLabel="Đang theo dõi"
          >
            Theo dõi
          </ToggleButton>
          {onMessage && (
            <SecondaryButton
              size="sm"
              leftIcon={<MessageCircle className="h-3.5 w-3.5" />}
              onClick={onMessage}
            >
              Nhắn tin
            </SecondaryButton>
          )}
        </div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        'prism-card-vivid flex flex-col overflow-hidden rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 shadow-raised',
        className,
      )}
      {...rest}
    >
      {/* Decorative Luminous Cover Header */}
      <div
        aria-hidden="true"
        className="relative h-24 w-full overflow-hidden"
        style={{ background: coverGradient }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.34),transparent_58%)]" />
        <div className="absolute -bottom-8 -left-6 h-24 w-24 rounded-full bg-white/15 blur-xl" />
      </div>

      <div className="flex flex-1 flex-col justify-between px-5 pb-5">
        <div>
          {/* Overlapping Avatar + Top Action */}
          <div className="-mt-8 mb-3 flex items-end justify-between gap-2">
            <CardAvatar
              src={avatarUrl}
              name={name}
              size="lg"
              status={status}
              className="rounded-full ring-4 ring-surface-1"
            />
            {handle && (
              <span className="font-mono text-xs text-fg-tertiary truncate">{handle}</span>
            )}
          </div>

          {/* Identity */}
          <div className="space-y-1">
            <div className="flex items-center gap-1.5">
              <h3 className="text-lg font-bold text-fg-primary truncate">{name}</h3>
              {verified && (
                <BadgeCheck
                  aria-label="Tài khoản đã xác thực"
                  className="h-4.5 w-4.5 shrink-0 text-brand"
                />
              )}
            </div>
            <p className="text-xs sm:text-sm font-medium text-fg-secondary">{role}</p>
            {location && (
              <p className="inline-flex items-center gap-1 text-xs text-fg-tertiary">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>{location}</span>
              </p>
            )}
          </div>

          {bio && (
            <p className="mt-3 text-xs sm:text-sm text-fg-secondary leading-relaxed line-clamp-2">
              {bio}
            </p>
          )}

          {skills && skills.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <CardPill key={skill} tone="neutral">
                  {skill}
                </CardPill>
              ))}
            </div>
          )}
        </div>

        <div className="mt-5 space-y-4">
          {/* 3-Column Metrics */}
          {stats && stats.length > 0 && (
            <div className="grid grid-cols-3 divide-x divide-edge-subtle rounded-[var(--ds-radius-lg)] border border-edge-subtle bg-subtle/60 py-2.5 text-center">
              {stats.map((item) => (
                <div key={item.label} className="px-2 min-w-0">
                  <div className="prism-nums text-sm sm:text-base font-bold text-fg-primary truncate">
                    {item.value}
                  </div>
                  <div className="text-[11px] text-fg-tertiary truncate">{item.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center gap-2.5">
            <ToggleButton
              size="sm"
              fullWidth
              pressed={isFollowing}
              onPressedChange={onFollowChange}
              icon={<UserPlus className="h-3.5 w-3.5" />}
              activeIcon={<UserCheck className="h-3.5 w-3.5" />}
              activeLabel="Đang theo dõi"
            >
              Theo dõi
            </ToggleButton>
            {onMessage && (
              <SecondaryButton
                size="sm"
                fullWidth
                leftIcon={<MessageCircle className="h-3.5 w-3.5" />}
                onClick={onMessage}
              >
                Nhắn tin
              </SecondaryButton>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
