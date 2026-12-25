'use client';
import { useRef, useState, type ElementType, type HTMLAttributes, type ReactNode } from 'react';
import { haptic } from '../hooks/webapp';
import { sortFiles, type FileRejectReason } from './pickers';
import { renderIcon, Spinner, type IconLike } from './primitives';
import { cx } from './util';

export interface AddTileProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'onClick'> {
  title: ReactNode; hint?: ReactNode; /** Default `plus`. */ icon?: IconLike;
  onClick?: () => void; /** Link tile; with `as` (e.g. `next/link`) for client routing. */ href?: string; as?: ElementType;
  /** File tile: a click opens the file chooser and files can be dropped on it. */ onFiles?: (files: File[]) => void;
  accept?: string; multiple?: boolean; maxSize?: number; onReject?: (file: File, reason: FileRejectReason) => void;
  /** Title while files are dragged over the tile. */ dropTitle?: ReactNode;
  /** Shows a spinner instead of the icon; the tile stays usable. */ busy?: boolean; disabled?: boolean;
  /** `tile` (default): a card for grids. `row`: a compact full-width row for the top of a list. */ layout?: 'tile' | 'row';
  /** Large version for an empty state; spans the whole grid row. */ hero?: boolean;
}
/** The "+ Add ..." tile that goes first in a list or grid, instead of a button in the page header. */
export function AddTile({ title, hint, icon = 'plus', onClick, href, as, onFiles, accept, multiple, maxSize, onReject, dropTitle, busy, disabled, layout = 'tile', hero, className, ...rest }: AddTileProps) {
  const input = useRef<HTMLInputElement>(null);
  const depth = useRef(0);
  const [drag, setDrag] = useState(false);
  const take = (list: FileList | null) => { const ok = sortFiles(list, { accept, multiple, maxSize, onReject }); if (ok.length) { haptic('light'); onFiles?.(ok); } };
  const Tag: ElementType = as ?? (href ? 'a' : 'button');
  const drop = onFiles && !disabled ? {
    onDragEnter: (e: React.DragEvent) => { e.preventDefault(); depth.current++; setDrag(true); },
    onDragOver: (e: React.DragEvent) => e.preventDefault(),
    onDragLeave: () => { depth.current = Math.max(0, depth.current - 1); if (!depth.current) setDrag(false); },
    onDrop: (e: React.DragEvent) => { e.preventDefault(); depth.current = 0; setDrag(false); take(e.dataTransfer.files); },
  } : undefined;
  return (
    <>
      <Tag {...rest} {...drop} href={href} type={Tag === 'button' ? 'button' : undefined} disabled={Tag === 'button' ? disabled : undefined} aria-disabled={disabled || undefined} aria-busy={busy || undefined}
        className={cx('tnu-addtile', layout === 'row' && 'tnu-addtile--row', hero && 'tnu-addtile--hero', drag && 'tnu-addtile--drag', className)}
        onClick={(e: React.MouseEvent) => { if (disabled) { e.preventDefault(); return; } haptic('light'); onClick?.(); if (onFiles) input.current?.click(); }}>
        <span className="tnu-addtile__icon" aria-hidden="true">{busy ? <Spinner size={20} label="" /> : renderIcon(icon, hero ? 30 : 22)}</span>
        <span className="tnu-addtile__text">
          <span className="tnu-addtile__title">{drag && dropTitle ? dropTitle : title}</span>
          {hint && <span className="tnu-addtile__hint">{hint}</span>}
        </span>
      </Tag>
      {onFiles && <input ref={input} type="file" accept={accept} multiple={multiple} disabled={disabled} hidden tabIndex={-1} onChange={(e) => { take(e.target.files); e.target.value = ''; }} />}
    </>
  );
}
