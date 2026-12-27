'use client';
import { useRef, useState, type ReactNode } from 'react';
import { ImageViewer } from './attachments';
import { Icon } from './icons';
import { Spinner } from './primitives';
import { cx, useCssVars } from './util';

export type ThumbStatus = 'queued' | 'uploading' | 'done' | 'error';

export interface ThumbProps {
  /** Picture URL; empty or missing shows a placeholder icon. */ src?: string;
  /** Sending state, drawn on the picture: waiting, sending, sent, failed. */ status?: ThumbStatus;
  /** Accessible name; say the status in it, for example "Photo, waiting for the network". */ alt?: string;
  size?: 'm' | 'l'; /** Makes the thumbnail a button. */ onClick?: () => void; className?: string;
}
/** Square thumbnail with a sending status; use it as `Cell before` or in a row of shots. */
export function Thumb({ src, status, alt = 'Photo', size = 'm', onClick, className }: ThumbProps) {
  const cls = cx('tnu-thumb', `tnu-thumb--${size}`, status && `tnu-thumb--${status}`, className);
  const inner = (
    <>
      {src ? <img src={src} alt="" loading="lazy" /> : <Icon name="camera" size={20} />}
      {status === 'uploading' && <span className="tnu-thumb__busy"><Spinner size={20} label="" /></span>}
      {status && status !== 'uploading' && <span className={`tnu-thumb__badge tnu-thumb__badge--${status}`} aria-hidden="true"><Icon name={status === 'done' ? 'check' : status === 'error' ? 'warning' : 'clock'} size={12} /></span>}
    </>
  );
  return onClick
    ? <button type="button" className={cls} aria-label={alt} onClick={onClick}>{inner}</button>
    : <span className={cls} role="img" aria-label={alt}>{inner}</span>;
}

export interface BeforeAfterProps {
  /** The picture as taken; omit for a single preview. */ before?: string;
  /** The processed picture; transparent parts show a checkerboard. Empty while it is being made. */ after?: string;
  beforeLabel?: ReactNode; afterLabel?: ReactNode;
  /** Shown instead of `after` while there is none. */ pending?: ReactNode;
  /** Frame, width / height. */ aspect?: number; closeLabel?: string; className?: string;
}
/** Source and result side by side; a tap opens a picture full screen. Pictures are fitted whole, and transparency is visible. */
export function BeforeAfter({ before, after, beforeLabel = 'Before', afterLabel = 'After', pending, aspect = 1, closeLabel, className }: BeforeAfterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<{ src: string; alt: string } | null>(null);
  useCssVars(ref, { '--tnu-ba-aspect': String(aspect) });
  const side = (src: string | undefined, label: ReactNode, checker: boolean) => (
    <figure className="tnu-ba__side">
      <button type="button" className={cx('tnu-ba__frame', checker && !!src && 'tnu-checker')} disabled={!src} aria-label={typeof label === 'string' ? label : undefined} onClick={() => setView(src ? { src, alt: typeof label === 'string' ? label : '' } : null)}>
        {src ? <img src={src} alt="" loading="lazy" /> : <span className="tnu-ba__pending">{pending ?? <Spinner size={20} />}</span>}
      </button>
      <figcaption>{label}</figcaption>
    </figure>
  );
  return (
    <div ref={ref} className={cx('tnu-ba', before === undefined && 'tnu-ba--one', className)}>
      {before !== undefined && side(before, beforeLabel, false)}
      {side(after, afterLabel, true)}
      <ImageViewer src={view?.src ?? null} alt={view?.alt} closeLabel={closeLabel} onClose={() => setView(null)} />
    </div>
  );
}
