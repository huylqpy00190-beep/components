import { useRef, useState } from 'react';
import { cn } from '@/lib/cn';
import { getInitials } from '@/components/cards';
import { useClickOutside, useEscapeKey } from '@/hooks/useOverlayTriggers';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type AvatarStatus = 'online' | 'busy' | 'away' | 'offline';

export interface AvatarUserItem {
  id: string;
  name: string;
  role?: string;
  avatarUrl?: string;
  status?: AvatarStatus;
}

export interface AvatarProps {
  name: string;
  src?: string;
  role?: string;
  size?: AvatarSize;
  shape?: 'circle' | 'squircle';
  status?: AvatarStatus;
  showTooltip?: boolean;
  className?: string;
}

const AVATAR_SIZE_CLASSES: Record<AvatarSize, string> = {
  xs: 'h-7 w-7 text-[10px]',
  sm: 'h-8.5 w-8.5 text-xs',
  md: 'h-10.5 w-10.5 text-xs',
  lg: 'h-13 w-13 text-sm',
  xl: 'h-16 w-16 text-base',
};

const STATUS_DOT_COLORS: Record<AvatarStatus, string> = {
  online: 'bg-success',
  busy: 'bg-danger',
  away: 'bg-warning',
  offline: 'bg-fg-disabled',
};

const INITIALS_PALETTES = [
  'bg-brand-soft text-brand',
  'bg-info-soft text-info-fg',
  'bg-success-soft text-success-fg',
  'bg-warning-soft text-warning-fg',
  'bg-accent-violet-soft text-accent-violet',
];

function pickPalette(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return INITIALS_PALETTES[Math.abs(hash) % INITIALS_PALETTES.length];
}

/**
 * E8-A. Avatar: Ảnh đại diện cá nhân tự động fallback sang chữ viết tắt phối màu theo tên,
 * tích hợp chấm trạng thái trực tuyến và gợi ý Tooltip.
 */
export function Avatar({
  name,
  src,
  role,
  size = 'md',
  shape = 'circle',
  status,
  showTooltip = false,
  className,
}: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const roundedClass = shape === 'circle' ? 'rounded-full' : 'rounded-[11px]';

  return (
    <div className={cn('group/avt relative inline-flex shrink-0', className)}>
      {src && !failed ? (
        <img
          src={src}
          alt={name}
          onError={() => setFailed(true)}
          className={cn(
            'object-cover ring-2 ring-surface-1 bg-subtle',
            AVATAR_SIZE_CLASSES[size],
            roundedClass,
          )}
        />
      ) : (
        <div
          aria-label={name}
          className={cn(
            'inline-flex items-center justify-center font-bold ring-2 ring-surface-1 select-none',
            AVATAR_SIZE_CLASSES[size],
            roundedClass,
            pickPalette(name),
          )}
        >
          {getInitials(name)}
        </div>
      )}

      {status && (
        <span
          aria-label={`Trạng thái: ${status}`}
          className={cn(
            'absolute right-0 bottom-0 rounded-full ring-2 ring-surface-1',
            size === 'xs' || size === 'sm' ? 'h-2 w-2' : 'h-2.5 w-2.5',
            STATUS_DOT_COLORS[status],
          )}
        />
      )}

      {showTooltip && (
        <span
          role="tooltip"
          className="pointer-events-none invisible absolute -top-10 left-1/2 z-40 -translate-x-1/2 rounded-[7px] bg-fg-primary px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-canvas opacity-0 shadow-floating transition-opacity duration-150 group-hover/avt:visible group-hover/avt:opacity-100"
        >
          {name}
          {role ? ` · ${role}` : ''}
        </span>
      )}
    </div>
  );
}

export interface AvatarGroupProps {
  users: AvatarUserItem[];
  maxVisible?: number;
  size?: AvatarSize;
  shape?: 'circle' | 'squircle';
  className?: string;
}

/**
 * E8-B. AvatarGroup: Xếp chồng viền cắt sắc sảo kèm nút đếm +N mở Popover danh sách thành viên ẩn.
 */
export function AvatarGroup({
  users,
  maxVisible = 4,
  size = 'md',
  shape = 'circle',
  className,
}: AvatarGroupProps) {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useClickOutside([containerRef], () => setPopoverOpen(false), popoverOpen);
  useEscapeKey(() => setPopoverOpen(false), popoverOpen);

  const visibleUsers = users.slice(0, maxVisible);
  const hiddenUsers = users.slice(maxVisible);
  const roundedClass = shape === 'circle' ? 'rounded-full' : 'rounded-[11px]';

  return (
    <div ref={containerRef} className={cn('relative inline-flex items-center', className)}>
      <div className="flex items-center -space-x-2.5">
        {visibleUsers.map((user) => (
          <div
            key={user.id}
            className="transition-transform duration-150 hover:z-20 hover:-translate-y-1"
          >
            <Avatar
              name={user.name}
              src={user.avatarUrl}
              role={user.role}
              status={user.status}
              size={size}
              shape={shape}
              showTooltip
            />
          </div>
        ))}

        {hiddenUsers.length > 0 && (
          <button
            type="button"
            aria-expanded={popoverOpen}
            aria-label={`Xem thêm ${hiddenUsers.length} thành viên khác`}
            onClick={() => setPopoverOpen((prev) => !prev)}
            className={cn(
              'prism-focus-ring prism-touch-target prism-nums relative z-10 inline-flex items-center justify-center border border-edge-default bg-subtle font-bold text-fg-primary ring-2 ring-surface-1 transition-all hover:z-20 hover:-translate-y-0.5 hover:border-brand hover:text-brand cursor-pointer',
              AVATAR_SIZE_CLASSES[size],
              roundedClass,
            )}
          >
            +{hiddenUsers.length}
          </button>
        )}
      </div>

      {/* Popover showing remaining hidden members */}
      {popoverOpen && hiddenUsers.length > 0 && (
        <div
          role="dialog"
          aria-label="Thành viên còn lại trong nhóm"
          className="absolute top-full left-0 z-40 mt-2.5 w-60 rounded-[14px] border border-edge-default bg-surface-2 p-2.5 shadow-floating"
        >
          <p className="mb-2 px-1 text-[11px] font-bold uppercase tracking-wider text-fg-tertiary">
            +{hiddenUsers.length} thành viên khác
          </p>
          <ul className="max-h-48 space-y-1.5 overflow-y-auto">
            {hiddenUsers.map((u) => (
              <li
                key={u.id}
                className="flex items-center gap-2.5 rounded-[8px] px-1.5 py-1 hover:bg-subtle"
              >
                <Avatar name={u.name} src={u.avatarUrl} status={u.status} size="xs" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-fg-primary truncate">{u.name}</p>
                  {u.role && (
                    <p className="text-[11px] text-fg-tertiary truncate">{u.role}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
