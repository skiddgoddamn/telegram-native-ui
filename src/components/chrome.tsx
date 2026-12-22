'use client';
import { useEffect, useState, type ReactNode, type RefObject } from 'react';
import { haptic } from '../hooks/webapp';
import { Icon, type IconName } from './icons';
import { Badge, IconButton, renderIcon, type IconLike } from './primitives';
import type { LinkComponent } from './shell';
import { cx } from './util';

/* ---------- Alert / Banner ---------- */
export interface AlertProps {
  tone?: 'info' | 'warning' | 'error' | 'success'; title?: ReactNode; children?: ReactNode;
  /** Replace the default tone icon. */ icon?: IconLike;
  /** Action area, usually a `Button size="m" variant="plain"` or a link. */ action?: ReactNode;
  /** Shows a close button that calls this. */ onDismiss?: () => void; dismissLabel?: string; className?: string;
}
const TONE_ICON: Record<NonNullable<AlertProps['tone']>, IconName> = { info: 'info', warning: 'warning', error: 'warning', success: 'check' };
/** Inline banner. Errors and warnings are announced immediately (`role="alert"`), info and success politely (`role="status"`). */
export function Alert({ tone = 'info', title, children, icon, action, onDismiss, dismissLabel = 'Dismiss', className }: AlertProps) {
  return (
    <div className={cx('tnu-alert', `tnu-alert--${tone}`, className)} role={tone === 'error' || tone === 'warning' ? 'alert' : 'status'}>
      <span className="tnu-alert__icon" aria-hidden="true">{icon !== undefined ? renderIcon(icon, 22) : <Icon name={TONE_ICON[tone]} size={22} />}</span>
      <div className="tnu-alert__body">
        {title && <p className="tnu-alert__title">{title}</p>}
        {children && <div className="tnu-alert__text">{children}</div>}
        {action && <div className="tnu-alert__action">{action}</div>}
      </div>
      {onDismiss && <IconButton icon="close" label={dismissLabel} size={18} className="tnu-alert__close" onClick={onDismiss} />}
    </div>
  );
}

export interface BannerProps {
  title?: ReactNode; children?: ReactNode;
  /** Trailing action (a plain Button or link). */ action?: ReactNode;
  /** Shows a close button that calls this. */ onDismiss?: () => void; dismissLabel?: string; className?: string;
}
/** Quiet pinned strip: 2px accent line, accent title, hint text (pinned message, announcement). Use `Alert` for tones. */
export function Banner({ title, children, action, onDismiss, dismissLabel = 'Dismiss', className }: BannerProps) {
  return (
    <div className={cx('tnu-banner', className)} role="status">
      <span className="tnu-banner__bar" aria-hidden="true" />
      <div className="tnu-banner__body">
        {title && <p className="tnu-banner__title">{title}</p>}
        {children && <div className="tnu-banner__text">{children}</div>}
      </div>
      {action && <div className="tnu-banner__action">{action}</div>}
      {onDismiss && <IconButton icon="close" label={dismissLabel} size={18} className="tnu-banner__close" onClick={onDismiss} />}
    </div>
  );
}

/* ---------- PageHeader / NavBar ---------- */
export interface PageHeaderProps {
  title: ReactNode; subtitle?: ReactNode;
  /** A paragraph under the title row: wraps instead of truncating (the one-line `subtitle` stays for status text). Starts on the title's edge. */ description?: ReactNode;
  /** Back button. `label` is the accessible name and, on iOS, the visible text next to the chevron. Use `href` for links or `onClick`. */
  back?: { label?: string; onClick?: () => void; href?: string };
  /** Right-side actions (IconButtons, a Menu trigger, a Button). */ actions?: ReactNode;
  /** Render the title as a heading of this level. Default 1. */ level?: 1 | 2 | 3;
  /** Stick to the top of the scroll container. */ sticky?: boolean; /** Translucent blurred background (use with `sticky`). */ blur?: boolean;
  /** iOS only: left-align the title (large-title style, e.g. for a cabinet) instead of centering it. */ align?: 'center' | 'start';
  /** Link component for `back.href`, e.g. `next/link`. */ linkComponent?: LinkComponent;
  className?: string;
}
/** Navigation bar (not a landmark, so it nests safely in an AppShell top bar): back button, title, actions. iOS centers the title with a labelled chevron back; Android left-aligns it next to an arrow. */
export function PageHeader({ title, subtitle, description, back, actions, level = 1, sticky, blur, align = 'center', linkComponent, className }: PageHeaderProps) {
  const A = linkComponent ?? 'a';
  const H = `h${level}` as 'h1' | 'h2' | 'h3';
  const backLabel = back?.label ?? 'Back';
  const backBody = (<><Icon name="chevron-left" size={26} className="tnu-pagehead__chev" /><span className="tnu-pagehead__backlabel">{backLabel}</span></>);
  return (
    <div className={cx('tnu-pagehead', sticky && 'tnu-pagehead--sticky', blur && 'tnu-pagehead--blur', align === 'start' && 'tnu-pagehead--start', className)}>
      <div className="tnu-pagehead__side tnu-pagehead__side--start">
        {back && (back.href
          ? <A className="tnu-pagehead__back" href={back.href} aria-label={backLabel} onClick={() => { haptic('light'); back.onClick?.(); }}>{backBody}</A>
          : <button type="button" className="tnu-pagehead__back" aria-label={backLabel} onClick={() => { haptic('light'); back.onClick?.(); }}>{backBody}</button>)}
      </div>
      <div className="tnu-pagehead__titles">
        <H className="tnu-pagehead__title">{title}</H>
        {subtitle && <p className="tnu-pagehead__sub">{subtitle}</p>}
      </div>
      <div className="tnu-pagehead__side tnu-pagehead__side--end">{actions}</div>
      {description && <p className="tnu-pagehead__desc">{description}</p>}
    </div>
  );
}

/* ---------- JumpButton (scroll to bottom / top) ---------- */
export interface JumpButtonProps {
  /** Scrolling element. Omit to follow the page (window) scroll. */ scroller?: RefObject<HTMLElement | null>;
  /** `down` jumps to the end (new items, long feeds), `up` back to the top. Default `down`. */ direction?: 'down' | 'up';
  /** Distance from the edge in px before the button appears. Default 240. */ threshold?: number;
  /** Count shown on the button (e.g. unread items). */ count?: number; label?: string;
  /** Replace the default smooth scroll. */ onClick?: () => void;
  /** Pin to the viewport corner above the safe area and tab bar (default). Set false to position it yourself inside a relative container. */ fixed?: boolean; className?: string;
}
/** Floating "jump to latest" / "back to top" button for long non-chat lists. Appears once you are `threshold` px away from the edge. */
export function JumpButton({ scroller, direction = 'down', threshold = 240, count, label, onClick, fixed = true, className }: JumpButtonProps) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = scroller?.current ?? null;
    const target: HTMLElement | Window = el ?? window;
    const read = () => {
      const top = el ? el.scrollTop : window.scrollY;
      const max = el ? el.scrollHeight - el.clientHeight : document.documentElement.scrollHeight - window.innerHeight;
      setShown((direction === 'down' ? max - top : top) > threshold);
    };
    read();
    target.addEventListener('scroll', read, { passive: true }); window.addEventListener('resize', read);
    return () => { target.removeEventListener('scroll', read); window.removeEventListener('resize', read); };
  }, [scroller, direction, threshold]);
  if (!shown) return null;
  const name = label ?? (direction === 'down' ? 'Jump to latest' : 'Back to top');
  const go = () => {
    haptic('light');
    if (onClick) { onClick(); return; }
    const el = scroller?.current ?? null, behavior = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    const top = direction === 'down' ? (el ? el.scrollHeight : document.documentElement.scrollHeight) : 0;
    if (el) el.scrollTo({ top, behavior }); else window.scrollTo({ top, behavior });
  };
  return (
    <button type="button" className={cx('tnu-chatjump', 'tnu-jump', fixed && 'tnu-jump--fixed', className)} aria-label={count ? `${name} (${count})` : name} onClick={go}>
      <Icon name={direction === 'down' ? 'chevron-down' : 'chevron-up'} size={22} />{!!count && <Badge count={count} className="tnu-chatjump__badge" />}
    </button>
  );
}
