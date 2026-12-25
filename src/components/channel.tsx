'use client';
import { useState, type HTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { Avatar } from './primitives';
import { cx } from './util';

export interface ChannelPreviewPost {
  id: string | number;
  /** Plain text of the post. Rendered as text (never as HTML) and clamped. */ text?: string;
  /** Photo thumbnail URL. It is hidden when it fails to load. */ image?: string;
  /** Line under the text, e.g. "2 days ago · 120 views". */ meta?: ReactNode;
  /** Link to the post. */ href?: string;
}
export interface ChannelPreviewProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Channel name. */ title: string;
  /** Line under the name. */ subtitle?: ReactNode;
  /** Channel photo; initials from `title` without it. */ avatar?: string;
  /** Link to the channel (avatar and name). */ href?: string;
  /** Header action, usually a small `Button`. It wraps under the name when there is no room. */ action?: ReactNode;
  /** Latest posts, newest first. */ posts?: ChannelPreviewPost[];
  /** Call to action under the posts. */ footer?: ReactNode;
  /** Tighter layout for sidebars and drawers. */ compact?: boolean;
  /** Drop the avatar, name and `action` row: posts and footer only. `title` still names the block for screen readers. */ hideHeader?: boolean;
  /** Called for clicks on channel and post links, e.g. to `preventDefault()` and use `openTelegramLink`. */ onLinkClick?: (href: string, event: MouseEvent<HTMLAnchorElement>) => void;
}

const safeHref = (href?: string) => (href && /^(https?:|tg:)/i.test(href) ? href : undefined);

function Thumb({ src }: { src: string }) {
  const [failed, setFailed] = useState<string>();
  if (failed === src) return null;
  return <img className="tnu-channel__thumb" src={src} alt="" loading="lazy" onError={() => setFailed(src)} />;
}

/** Telegram-style channel widget: header with avatar, name and action, latest posts, call to action. */
export function ChannelPreview({ title, subtitle, avatar, href, action, posts = [], footer, compact, hideHeader, onLinkClick, className, ...p }: ChannelPreviewProps) {
  const link = (url: string | undefined, cls: string, children: ReactNode) => {
    const to = safeHref(url);
    if (!to) return <div className={cls}>{children}</div>;
    return <a className={cls} href={to} target="_blank" rel="noopener noreferrer" onClick={(e) => onLinkClick?.(to, e)}>{children}</a>;
  };
  return (
    <article className={cx('tnu-channel', compact && 'tnu-channel--compact', className)} aria-label={hideHeader ? title : undefined} {...p}>
      {!hideHeader && <div className="tnu-channel__head">
        {link(href, 'tnu-channel__who', <>
          <Avatar src={avatar} name={title} size={compact ? 36 : 44} />
          <span className="tnu-channel__names">
            <span className="tnu-channel__title">{title}</span>
            {subtitle && <span className="tnu-channel__sub">{subtitle}</span>}
          </span>
        </>)}
        {action && <div className="tnu-channel__action">{action}</div>}
      </div>}
      {posts.length > 0 && (
        <ul className="tnu-channel__posts">
          {posts.map((post) => (
            <li key={post.id}>
              {link(post.href, 'tnu-channel__post', <>
                <span className="tnu-channel__body">
                  {post.text && <span className="tnu-channel__text">{post.text}</span>}
                  {post.meta && <span className="tnu-channel__meta">{post.meta}</span>}
                </span>
                {post.image && <Thumb src={post.image} />}
              </>)}
            </li>
          ))}
        </ul>
      )}
      {footer && <div className="tnu-channel__footer">{footer}</div>}
    </article>
  );
}
