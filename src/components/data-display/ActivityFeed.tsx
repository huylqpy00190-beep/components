import { useMemo, useState, type FormEvent } from 'react';
import {
  GitCommitHorizontal,
  MessageSquare,
  Paperclip,
  Send,
  Settings2,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import { PrimaryButton } from '@/components/buttons';
import { InputField } from '@/components/forms';
import { Avatar } from './AvatarGroup';
import { Badge, type BadgeIntent } from './Badge';
import { EmptyState } from './EmptyState';

export type ActivityCategory = 'comment' | 'deploy' | 'system';

export interface ActivityFeedItem {
  id: string;
  actorName: string;
  actorAvatarUrl?: string;
  actionText: string;
  targetName?: string;
  timestamp: string;
  category: ActivityCategory;
  commentBody?: string;
  attachmentName?: string;
  badgeText?: string;
  badgeIntent?: BadgeIntent;
}

export interface ActivityFeedProps {
  items: ActivityFeedItem[];
  filterable?: boolean;
  /** Cho phép gửi bình luận / nhật ký mới trực tiếp vào luồng hoạt động */
  onAddComment?: (commentText: string) => void;
  currentUserName?: string;
  className?: string;
}

const FILTER_TABS: Array<{ key: 'all' | ActivityCategory; label: string }> = [
  { key: 'all', label: 'Tất cả' },
  { key: 'comment', label: 'Bình luận' },
  { key: 'deploy', label: 'Triển khai' },
  { key: 'system', label: 'Hệ thống' },
];

const CATEGORY_SMALL_ICON: Record<ActivityCategory, React.ReactNode> = {
  comment: <MessageSquare className="h-3 w-3 text-brand" />,
  deploy: <GitCommitHorizontal className="h-3 w-3 text-success" />,
  system: <Settings2 className="h-3 w-3 text-fg-tertiary" />,
};

/**
 * E7. ActivityFeed: Luồng hoạt động cộng tác nối trục thời gian,
 * phân biệt rõ sự kiện hệ thống và thẻ bình luận trích dẫn, tích hợp bộ lọc nhanh & ô phản hồi trực tiếp.
 */
export function ActivityFeed({
  items,
  filterable = true,
  onAddComment,
  currentUserName = 'Bạn',
  className,
}: ActivityFeedProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | ActivityCategory>('all');
  const [draftComment, setDraftComment] = useState('');

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return items;
    return items.filter((item) => item.category === activeFilter);
  }, [items, activeFilter]);

  const handleCommentSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = draftComment.trim();
    if (!trimmed || !onAddComment) return;
    onAddComment(trimmed);
    setDraftComment('');
  };

  return (
    <div
      className={cn(
        'space-y-5 rounded-[var(--ds-radius-xl)] border border-edge-subtle bg-surface-1 p-5 shadow-tactile',
        className,
      )}
    >
      {/* Filter Header */}
      {filterable && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-edge-subtle pb-3.5">
          <span className="text-sm font-bold text-fg-primary">Nhật ký Hoạt động</span>
          <div
            role="group"
            aria-label="Lọc loại hoạt động"
            className="flex flex-wrap items-center gap-1 rounded-[10px] bg-subtle p-1"
          >
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFilter(tab.key)}
                  className={cn(
                    'prism-focus-ring rounded-[7px] px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer',
                    active
                      ? 'bg-surface-1 text-brand shadow-2xs'
                      : 'text-fg-secondary hover:text-fg-primary',
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Stream Items */}
      {filteredItems.length === 0 ? (
        <EmptyState
          compact
          variant="minimal"
          title="Chưa có hoạt động nào ở mục này"
          description="Thử chuyển sang bộ lọc khác hoặc gửi bình luận đầu tiên bên dưới."
        />
      ) : (
        <ol className="relative space-y-5 before:absolute before:top-3 before:bottom-3 before:left-4 before:w-px before:bg-edge-subtle">
          {filteredItems.map((act) => (
            <li key={act.id} className="relative flex items-start gap-3.5 pl-11">
              <div className="absolute left-0 top-0.5">
                <Avatar name={act.actorName} src={act.actorAvatarUrl} size="sm" />
                <span className="absolute -right-1 -bottom-1 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-edge-subtle bg-surface-1 shadow-2xs">
                  {CATEGORY_SMALL_ICON[act.category]}
                </span>
              </div>

              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                  <p className="text-fg-secondary leading-snug">
                    <strong className="font-semibold text-fg-primary">
                      {act.actorName}
                    </strong>{' '}
                    {act.actionText}{' '}
                    {act.targetName && (
                      <strong className="font-semibold text-brand">
                        {act.targetName}
                      </strong>
                    )}
                  </p>

                  <div className="flex shrink-0 items-center gap-2">
                    {act.badgeText && (
                      <Badge size="sm" intent={act.badgeIntent ?? 'neutral'}>
                        {act.badgeText}
                      </Badge>
                    )}
                    <span className="text-[11px] text-fg-tertiary">{act.timestamp}</span>
                  </div>
                </div>

                {act.commentBody && (
                  <blockquote className="rounded-[12px] border border-edge-subtle bg-subtle/60 px-3.5 py-2.5 text-xs sm:text-sm text-fg-primary leading-relaxed">
                    {act.commentBody}
                  </blockquote>
                )}

                {act.attachmentName && (
                  <div className="inline-flex max-w-full items-center gap-1.5 rounded-[8px] border border-edge-subtle bg-surface-1 px-2.5 py-1 text-xs font-mono text-fg-secondary">
                    <Paperclip className="h-3.5 w-3.5 shrink-0 text-brand" />
                    <span className="truncate">{act.attachmentName}</span>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}

      {/* Live Quick Comment Composer */}
      {onAddComment && (
        <form
          onSubmit={handleCommentSubmit}
          className="flex flex-col gap-2.5 border-t border-edge-subtle pt-4 sm:flex-row sm:items-center"
        >
          <div className="hidden sm:block">
            <Avatar name={currentUserName} size="sm" status="online" />
          </div>
          <div className="flex-1">
            <InputField
              size="sm"
              value={draftComment}
              onChange={(e) => setDraftComment(e.target.value)}
              placeholder="Viết ghi chú hoặc bình luận mới vào luồng..."
            />
          </div>
          <PrimaryButton
            type="submit"
            size="sm"
            disabled={!draftComment.trim()}
            leftIcon={<Send className="h-3.5 w-3.5" />}
          >
            Gửi bình luận
          </PrimaryButton>
        </form>
      )}
    </div>
  );
}
