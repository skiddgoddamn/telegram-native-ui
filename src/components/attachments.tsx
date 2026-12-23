'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from './icons';
import { lockScroll, useOverlayLayer } from './overlay-stack';
import { usePortalTarget } from './overlays';
import { IconButton, Spinner } from './primitives';
import { cx } from './util';

export interface Attachment {
  key: string;
  /** Preview URL; an empty string shows a placeholder while it loads. */ src: string;
  status?: 'uploading' | 'done' | 'error';
  /** Accessible name of the picture (default: `alt` of the list). */ alt?: string;
}

export interface AttachmentStripProps {
  items: Attachment[]; onRemove: (key: string) => void;
  /** Accessible name of the remove button. */ removeLabel?: string; alt?: string; className?: string;
}
/** Draft pictures waiting to be sent: thumbnails with upload progress and a remove button. Put it in `Composer notice` or above the composer. */
export function AttachmentStrip({ items, onRemove, removeLabel = 'Remove attachment', alt = 'Attachment', className }: AttachmentStripProps) {
  if (!items.length) return null;
  return (
    <ul className={cx('tnu-attach', className)}>
      {items.map((a) => (
        <li key={a.key} className={cx('tnu-attach__item', a.status && `tnu-attach__item--${a.status}`)}>
          {a.src && <img src={a.src} alt={a.alt ?? alt} />}
          {a.status === 'uploading' && <span className="tnu-attach__busy"><Spinner /></span>}
          {a.status === 'error' && <span className="tnu-attach__busy tnu-attach__busy--error"><Icon name="warning" size={18} /></span>}
          <button type="button" className="tnu-attach__remove" aria-label={removeLabel} onClick={() => onRemove(a.key)}><Icon name="close" size={12} /></button>
        </li>
      ))}
    </ul>
  );
}

export interface ImageViewerProps {
  /** Picture to show full screen; `null` closes the viewer. */ src: string | null; onClose: () => void;
  alt?: string; closeLabel?: string;
}
/** Full-screen picture over the app. Closes on Escape, the close button or a tap outside the picture. */
export function ImageViewer({ src, onClose, alt = '', closeLabel = 'Close' }: ImageViewerProps) {
  const open = !!src;
  const target = usePortalTarget(open);
  useOverlayLayer(open, onClose);
  useEffect(() => (open ? lockScroll() : undefined), [open]);
  if (!src || !target) return null;
  return createPortal(
    <div className="tnu-viewer" role="dialog" aria-modal="true" aria-label={alt || closeLabel}>
      <button type="button" className="tnu-viewer__backdrop" tabIndex={-1} aria-hidden="true" onClick={onClose} />
      <img src={src} alt={alt} />
      <IconButton icon="close" variant="glass" label={closeLabel} className="tnu-viewer__close" onClick={onClose} />
    </div>,
    target,
  );
}

export interface ImageGridProps {
  images: { key: string; /** Empty or missing while loading. */ src?: string }[];
  alt?: string; closeLabel?: string; className?: string;
}
/** Pictures of one message (1 large, more in two columns); a tap opens `ImageViewer`. */
export function ImageGrid({ images, alt = 'Image', closeLabel, className }: ImageGridProps) {
  const [view, setView] = useState<string | null>(null);
  useEffect(() => { if (view && !images.some((i) => i.src === view)) setView(null); }, [images, view]);
  if (!images.length) return null;
  return (
    <>
      <div className={cx('tnu-imagegrid', images.length === 1 && 'tnu-imagegrid--one', className)}>
        {images.map((i) => (
          <button key={i.key} type="button" className="tnu-imagegrid__item" aria-label={alt} disabled={!i.src} onClick={() => setView(i.src ?? null)}>
            {i.src && <img src={i.src} alt={alt} loading="lazy" />}
          </button>
        ))}
      </div>
      <ImageViewer src={view} alt={alt} closeLabel={closeLabel} onClose={() => setView(null)} />
    </>
  );
}
