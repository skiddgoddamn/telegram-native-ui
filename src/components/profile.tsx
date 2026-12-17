'use client';
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { haptic } from '../hooks/webapp';
import { cx } from './util';
import { Chip } from './pickers';
import { IconButton, Spinner } from './primitives';
import { Icon } from './icons';
import { Menu } from './overlays';

/* ---------- PhotoCarousel ---------- */
export interface PhotoCarouselProps {
  photos: { src: string; alt?: string }[];
  /** Controlled index; leave undefined for uncontrolled. */ index?: number; onIndexChange?: (i: number) => void;
  aspect?: '3/4' | '1/1' | '4/5';
  /** Shown when `photos` is empty. */ placeholder?: ReactNode;
  labels?: { prev?: string; next?: string; photo?: (i: number, n: number) => string };
  className?: string;
}
/** Photo viewer with story-style tap zones (left/right third) and a segmented progress bar on top. */
export function PhotoCarousel({ photos, index, onIndexChange, aspect = '3/4', placeholder, labels, className }: PhotoCarouselProps) {
  const [inner, setInner] = useState(0);
  const n = photos.length;
  const cur = Math.min(Math.max(index ?? inner, 0), Math.max(n - 1, 0));
  const go = (i: number) => {
    if (i < 0 || i >= n || i === cur) return;
    haptic('selection');
    if (index === undefined) setInner(i);
    onIndexChange?.(i);
  };
  const photoLabel = labels?.photo ?? ((i: number, total: number) => `Photo ${i + 1} of ${total}`);
  return (
    <div className={cx('tnu-carousel', `tnu-carousel--${aspect.replace('/', 'x')}`, className)}>
      {n === 0 ? <div className="tnu-carousel__empty">{placeholder}</div> : (
        <>
          {photos.map((p, i) => (
            i === cur
              ? <img key={i} className="tnu-carousel__img" src={p.src} alt={p.alt ?? photoLabel(i, n)} loading="lazy" decoding="async" draggable={false} />
              : <img key={i} className="tnu-carousel__img tnu-carousel__img--off" src={p.src} alt="" aria-hidden="true" loading="lazy" decoding="async" draggable={false} />
          ))}
          {n > 1 && (
            <>
              <div className="tnu-carousel__bars" aria-hidden="true">
                {photos.map((_, i) => <span key={i} className={cx('tnu-carousel__bar', i <= cur && 'tnu-carousel__bar--on')} />)}
              </div>
              <button type="button" className="tnu-carousel__zone tnu-carousel__zone--prev" aria-label={labels?.prev ?? 'Previous photo'} onClick={() => go(cur - 1)} />
              <button type="button" className="tnu-carousel__zone tnu-carousel__zone--next" aria-label={labels?.next ?? 'Next photo'} onClick={() => go(cur + 1)} />
            </>
          )}
        </>
      )}
    </div>
  );
}

/* ---------- ProfileCard ---------- */
export interface ProfileCardProps {
  photos: PhotoCarouselProps['photos'];
  name: ReactNode; age?: number;
  /** City, distance. */ subtitle?: ReactNode;
  /** "3 shared interests: ..." */ highlights?: ReactNode;
  chips?: string[]; badge?: ReactNode; footer?: ReactNode;
  /** Makes the info block a button that opens the full profile. */ onOpen?: () => void;
  className?: string;
}
/** Dating-style profile card: photo carousel with the name, age and a few interest chips under it. */
export function ProfileCard({ photos, name, age, subtitle, highlights, chips, badge, footer, onOpen, className }: ProfileCardProps) {
  const title = age === undefined ? name : <>{name}, {age}</>;
  const body = (
    <>
      <div className="tnu-profile__title">{title}</div>
      {subtitle && <div className="tnu-profile__sub">{subtitle}</div>}
      {highlights && <div className="tnu-profile__hl">{highlights}</div>}
    </>
  );
  return (
    <article className={cx('tnu-profile', className)}>
      <div className="tnu-profile__photo">
        <PhotoCarousel photos={photos} />
        {badge && <div className="tnu-profile__badge">{badge}</div>}
      </div>
      <div className="tnu-profile__info">
        {onOpen ? <button type="button" className="tnu-profile__open" onClick={onOpen}>{body}</button> : body}
        {chips && chips.length > 0 && <div className="tnu-profile__chips">{chips.map((c, ci) => <Chip key={`${ci}-${c}`}>{c}</Chip>)}</div>}
        {footer}
      </div>
    </article>
  );
}

/* ---------- ProfileDeck ---------- */
export type DeckDirection = 'left' | 'right';
export interface ProfileDeckProps<T> {
  items: T[]; getKey: (item: T) => string; /** Screen-reader name of a card. Default "Profile N of M". */ getLabel?: (item: T) => string; renderCard: (item: T) => ReactNode;
  /** `right` = like, `left` = skip, whichever way `likeDirection` makes the gesture go. */ onSwipe: (item: T, dir: DeckDirection) => void;
  /** Called once the last card has flown away. */ onEmpty?: () => void; empty?: ReactNode;
  /** Drag distance in px that commits a swipe. Default 96. */ threshold?: number;
  likeLabel?: string; skipLabel?: string; label?: string; className?: string;
  /** Which way a swipe (and arrow key) likes. `'left'` mirrors the gesture, the fly-out, the arrow keys, the stamps and the order of the buttons (like on the left). Default `'right'`. */ likeDirection?: DeckDirection;
  /** The deck fills the height of its Page between the header and the TabBar (the page itself no longer scrolls); the buttons sit under the card, above the bar. Give the deck a Page with no other tall content. */ fill?: boolean;
  /** A third button between skip and like (for example a "Write" action); rendered in a 44px+ slot. */ extraAction?: ReactNode;
  /** Swipe (and arrow keys) only: the like and skip buttons stay in the DOM, focusable, as visually hidden screen-reader actions, and take no space below the stack. Default false. */ swipeOnly?: boolean;
}
const FLY_MS = 220;
/** Stack of swipeable cards (top + next visible): drag right to like, left to skip; buttons and arrow keys do the same. */
export function ProfileDeck<T>({ items, getKey, getLabel, renderCard, onSwipe, onEmpty, empty, threshold = 96, likeLabel = 'Like', skipLabel = 'Skip', label = 'Profiles', className, swipeOnly = false, likeDirection = 'right', fill = false, extraAction }: ProfileDeckProps<T>) {
  const [done, setDone] = useState<ReadonlySet<string>>(new Set());
  const left = items.filter((it) => !done.has(getKey(it)));
  const top = left[0]; const next = left[1];
  const topKey = top === undefined ? '' : getKey(top);
  const keysRef = useRef<Set<string>>(new Set());
  keysRef.current = new Set(items.map(getKey));
  /* Forget swiped keys that left `items`, so one that comes back shows again. */
  useEffect(() => { setDone((d) => { const k = [...d].filter((x) => keysRef.current.has(x)); return k.length === d.size ? d : new Set(k); }); }, [items]);
  const card = useRef<HTMLDivElement>(null); const stack = useRef<HTMLDivElement>(null);
  const likeSign = likeDirection === 'left' ? -1 : 1;
  const drag = useRef<{ id: number; x: number; y: number; axis: 'x' | 'y' | null; dx: number } | null>(null);
  const busy = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  /* One drag offset drives everything with transform/opacity only: the top card slides, turns about the vertical axis (rotateY, like a page) and tilts with the finger; the next card (a sibling, so the vars live on the stack) grows to full size. */
  const set = (x: number) => {
    const el = card.current; if (!el) return;
    const p = String(Math.min(Math.abs(x) / threshold, 1));
    el.style.setProperty('--tnu-deck-x', `${x}px`);
    el.style.setProperty('--tnu-deck-r', `${(x / 24).toFixed(2)}deg`);
    el.style.setProperty('--tnu-deck-ry', `${Math.max(-40, Math.min(40, x / 6)).toFixed(2)}deg`);
    el.style.setProperty('--tnu-deck-p', p); stack.current?.style.setProperty('--tnu-deck-p', p);
    el.dataset.dir = x === 0 ? '' : x * likeSign > 0 ? 'like' : 'skip';
  };
  useLayoutEffect(() => { busy.current = false; card.current?.classList.remove('tnu-deck__card--fly', 'tnu-deck__card--drag'); set(0); }, [topKey]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => clearTimeout(timer.current), []);

  const fly = useCallback((dir: DeckDirection) => {
    if (top === undefined || busy.current) return;
    busy.current = true; haptic('medium');
    const el = card.current; el?.classList.remove('tnu-deck__card--drag'); el?.classList.add('tnu-deck__card--fly');
    const calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) { set(0); el?.setAttribute('data-dir', dir === likeDirection ? 'like' : 'skip'); } else set(dir === 'right' ? 600 : -600);
    el?.style.setProperty('--tnu-deck-p', '1'); stack.current?.style.setProperty('--tnu-deck-p', '1');
    timer.current = setTimeout(() => {
      if (!keysRef.current.has(topKey)) return; /* the topKey layout effect resets the new top card */
      onSwipe(top, dir === likeDirection ? 'right' : 'left');
      /* Flush now: a parent that removes the card in onSwipe and re-adds it moments later (failed like) must get a render without it in between. */
      flushSync(() => setDone((d) => new Set(d).add(topKey)));
      if (left.length === 1) onEmpty?.();
    }, FLY_MS);
  }, [top, topKey, left.length, onSwipe, onEmpty, likeDirection]); // eslint-disable-line react-hooks/exhaustive-deps

  /* Axis lock for touch: the first move decides. While the gesture is horizontal, touchmove is cancelled (non-passive listener) so the page never scrolls under the swipe; touch-action: pan-y on the card keeps vertical scrolling for vertical gestures. */
  useEffect(() => {
    const el = card.current; if (!el) return;
    let t: { x: number; y: number; axis: 'x' | 'y' | null } | null = null;
    const start = (e: TouchEvent) => { const c = e.touches[0]; t = c ? { x: c.clientX, y: c.clientY, axis: null } : null; };
    const mv = (e: TouchEvent) => {
      const c = e.touches[0]; if (!t || !c) return;
      if (!t.axis) { const dx = Math.abs(c.clientX - t.x), dy = Math.abs(c.clientY - t.y); if (Math.max(dx, dy) < 6) return; t.axis = dx >= dy ? 'x' : 'y'; }
      if (t.axis === 'x' && e.cancelable) e.preventDefault();
    };
    const end = () => { t = null; };
    el.addEventListener('touchstart', start, { passive: true }); el.addEventListener('touchmove', mv, { passive: false }); el.addEventListener('touchend', end); el.addEventListener('touchcancel', end);
    return () => { el.removeEventListener('touchstart', start); el.removeEventListener('touchmove', mv); el.removeEventListener('touchend', end); el.removeEventListener('touchcancel', end); };
  }, [topKey]);

  const down = (e: PointerEvent<HTMLDivElement>) => { if (busy.current || (e.pointerType === 'mouse' && e.button !== 0)) return; drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, axis: null, dx: 0 }; };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current; if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.axis) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
      d.axis = Math.abs(dx) >= 1.5 * Math.abs(dy) ? 'x' : 'y';
      if (d.axis === 'x') { card.current?.classList.add('tnu-deck__card--drag'); try { e.currentTarget.setPointerCapture?.(e.pointerId); } catch { /* ignore */ } }
    }
    if (d.axis !== 'x') return;
    d.dx = dx; set(dx);
  };
  const up = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current; if (!d || d.id !== e.pointerId) return; drag.current = null;
    if (d.axis !== 'x') return;
    if (e.type === 'pointerup' && Math.abs(d.dx) >= threshold) fly(d.dx > 0 ? 'right' : 'left');
    else { card.current?.classList.remove('tnu-deck__card--drag'); set(0); }
  };
  const key = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); fly('right'); } else if (e.key === 'ArrowLeft') { e.preventDefault(); fly('left'); }
    /* ArrowLeft/ArrowRight are physical directions: with likeDirection="left", ArrowLeft likes. */
  };

  if (top === undefined) return <div className={cx('tnu-deck', 'tnu-deck--empty', className)}>{empty}</div>;
  return (
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- the deck itself takes arrow keys (like/skip); the buttons below are the pointer/AT path
    <div className={cx('tnu-deck', swipeOnly && 'tnu-deck--swipe-only', fill && 'tnu-deck--fill', className)} data-like={likeDirection} role="group" aria-label={label} aria-keyshortcuts="ArrowLeft ArrowRight" tabIndex={0} onKeyDown={key}>
      <div ref={stack} className="tnu-deck__stack">
        {next !== undefined && <div key={getKey(next)} className="tnu-deck__card tnu-deck__card--next" aria-hidden="true" inert>{renderCard(next)}</div>}
        <div key={topKey} ref={card} className="tnu-deck__card tnu-deck__card--top" role="group" aria-roledescription="card" aria-label={getLabel ? getLabel(top) : `Profile ${items.length - left.length + 1} of ${items.length}`}
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          {renderCard(top)}
          <span className="tnu-deck__stamp tnu-deck__stamp--like" aria-hidden="true">{likeLabel}</span>
          <span className="tnu-deck__stamp tnu-deck__stamp--skip" aria-hidden="true">{skipLabel}</span>
        </div>
      </div>
      <div className="tnu-deck__actions">
        {(() => {
          const skip = <IconButton key="skip" icon="close" label={skipLabel} variant="filled" size={26} className="tnu-deck__btn tnu-deck__btn--skip" onClick={() => fly(likeDirection === 'right' ? 'left' : 'right')} />;
          const like = <IconButton key="like" icon="heart" label={likeLabel} variant="filled" size={26} className="tnu-deck__btn tnu-deck__btn--like" onClick={() => fly(likeDirection)} />;
          const extra = extraAction != null && <div key="extra" className="tnu-deck__extra">{extraAction}</div>;
          return likeDirection === 'left' ? [like, extra, skip] : [skip, extra, like];
        })()}
      </div>
    </div>
  );
}

/* ---------- PhotoGridEditor ---------- */
export interface GridPhoto { id: string; src: string; uploading?: boolean; error?: boolean }
export interface PhotoGridEditorProps {
  photos: GridPhoto[];
  /** Default 6. */ max?: number; /** Removing is disabled at or below this count. Default 1. */ min?: number;
  onAdd: (files: File[]) => void; onRemove: (id: string) => void; onReorder: (ids: string[]) => void;
  /** Files that were not added: wrong type, or over the `max` limit. */ onReject?: (files: File[], reason: 'limit' | 'type') => void;
  /** Same syntax as `<input accept>`. Default `image/jpeg,image/png,image/webp,image/heic`. */ accept?: string;
  labels?: { add?: string; remove?: string; main?: string; moveLeft?: string; moveRight?: string; makeMain?: string; actions?: string; photo?: (i: number) => string };
  className?: string;
}
const GRID_ACCEPT = 'image/jpeg,image/png,image/webp,image/heic';
function fileOk(f: File, accept: string) {
  const type = f.type.toLowerCase(), name = f.name.toLowerCase();
  return accept.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean).some((t) => {
    if (t.startsWith('.')) return name.endsWith(t);
    if (t.endsWith('/*')) return type.startsWith(t.slice(0, -1));
    // Some browsers report an empty type for HEIC files.
    return type === t || (!type && t === 'image/heic' && /\.(heic|heif)$/.test(name));
  });
}
const moved = (ids: string[], from: number, to: number) => { const a = ids.slice(); const [x] = a.splice(from, 1); a.splice(to, 0, x!); return a; };
/** Profile photo manager: 3x2 grid, first photo is the large main one. Reorder by long-press and drag or with the per-photo buttons. */
export function PhotoGridEditor({ photos, max = 6, min = 1, onAdd, onRemove, onReorder, onReject, accept = GRID_ACCEPT, labels, className }: PhotoGridEditorProps) {
  const input = useRef<HTMLInputElement>(null);
  const gesture = useRef<{ from: number; over: number; x: number; y: number; timer: number; active: boolean; pid: number; el: HTMLElement } | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const uid = useId();
  const [drag, setDrag] = useState<{ from: number; over: number } | null>(null);
  useEffect(() => () => window.clearTimeout(gesture.current?.timer), []);
  // Once the long-press has fired, stop the browser from turning the finger move into a scroll.
  useEffect(() => {
    const el = root.current; if (!el) return;
    const stop = (e: TouchEvent) => { if (gesture.current?.active && e.cancelable) e.preventDefault(); };
    el.addEventListener('touchmove', stop, { passive: false });
    return () => el.removeEventListener('touchmove', stop);
  }, []);
  const ids = photos.map((p) => p.id);
  const L = { add: 'Add photo', remove: 'Remove photo', main: 'Main', moveLeft: 'Move left', moveRight: 'Move right', makeMain: 'Make main', actions: 'Photo actions', photo: (i: number) => `Photo ${i + 1}`, ...labels };
  const reorder = (from: number, to: number) => { if (from === to || to < 0 || to >= ids.length) return; haptic('selection'); onReorder(moved(ids, from, to)); };
  const take = (list: FileList | null) => {
    const files = [...(list ?? [])]; if (!files.length) return;
    const bad = files.filter((f) => !fileOk(f, accept)), good = files.filter((f) => fileOk(f, accept));
    const room = Math.max(max - photos.length, 0);
    const over = good.slice(room);
    if (bad.length) onReject?.(bad, 'type');
    if (over.length) onReject?.(over, 'limit');
    if (room > 0 && good.length) { haptic('light'); onAdd(good.slice(0, room)); }
  };
  const down = (e: PointerEvent<HTMLElement>, i: number) => {
    if (photos.length < 2 || (e.target as HTMLElement).closest('button')) return;
    end(false);
    const el = e.currentTarget;
    const g = { from: i, over: i, x: e.clientX, y: e.clientY, active: false, timer: 0, pid: e.pointerId, el };
    g.timer = window.setTimeout(() => { g.active = true; haptic('medium'); setDrag({ from: i, over: i }); }, 350);
    gesture.current = g;
    try { el.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
  };
  const move = (e: PointerEvent<HTMLElement>) => {
    const g = gesture.current; if (!g) return;
    if (e.pointerId !== g.pid) return;
    if (!g.active) { if (Math.hypot(e.clientX - g.x, e.clientY - g.y) > 8) end(false); return; }
    const cell = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('[data-tnu-cell]');
    const over = cell ? Number(cell.dataset.tnuCell) : NaN;
    if (!Number.isNaN(over)) { g.over = over; setDrag((d) => (d && d.over !== over ? { ...d, over } : d)); }
  };
  const end = (commit: boolean) => {
    const g = gesture.current; gesture.current = null;
    if (!g) return;
    window.clearTimeout(g.timer);
    try { if (g.el.hasPointerCapture(g.pid)) g.el.releasePointerCapture(g.pid); } catch { /* already released */ }
    if (g.active) { if (commit) reorder(g.from, g.over); setDrag(null); }
  };
  return (
    <div ref={root} className={cx('tnu-pgrid', drag && 'tnu-pgrid--dragging', className)}>
      {photos.map((p, i) => (
        <div key={p.id} data-tnu-cell={i} className={cx('tnu-pgrid__cell', i === 0 && 'tnu-pgrid__cell--main', p.error && 'tnu-pgrid__cell--error', drag?.from === i && 'tnu-pgrid__cell--drag', drag && drag.over === i && drag.from !== i && 'tnu-pgrid__cell--over')}
          onPointerDown={(e) => down(e, i)} onPointerMove={move} onPointerUp={() => end(true)} onPointerCancel={() => end(false)} onLostPointerCapture={() => end(false)}>
          <img className="tnu-pgrid__img" src={p.src} alt="" draggable={false} />
          {i === 0 && <span className="tnu-pgrid__badge">{L.main}</span>}
          {p.uploading && <span className="tnu-pgrid__busy"><Spinner size={24} /></span>}
          <span id={`${uid}-n${i}`} className="tnu-pgrid__sr">{L.photo(i)}</span>
          <div className="tnu-pgrid__tools">
            {(i > 0 || i < photos.length - 1) && (
              <Menu label={L.actions} align="end" items={[
                ...(i > 0 ? [{ label: L.makeMain, icon: 'star', onSelect: () => reorder(i, 0) }] : []),
                ...(i > 1 ? [{ label: L.moveLeft, icon: 'chevron-left', onSelect: () => reorder(i, i - 1) }] : []),
                ...(i < photos.length - 1 ? [{ label: L.moveRight, icon: 'chevron-right', onSelect: () => reorder(i, i + 1) }] : []),
              ]} trigger={(t) => <button type="button" className="tnu-pgrid__btn" aria-label={L.actions} aria-describedby={`${uid}-n${i}`} {...t}><Icon name="more" size={14} /></button>} />
            )}
            <button type="button" className="tnu-pgrid__btn tnu-pgrid__btn--danger" aria-label={L.remove} aria-describedby={`${uid}-n${i}`} disabled={photos.length <= min} onClick={() => { haptic('light'); onRemove(p.id); }}><Icon name="close" size={14} /></button>
          </div>
        </div>
      ))}
      {photos.length < max && (
        <>
          <input ref={input} type="file" accept={accept} multiple hidden tabIndex={-1} onChange={(e) => { take(e.target.files); e.target.value = ''; }} />
          <button type="button" className={cx('tnu-pgrid__cell', 'tnu-pgrid__add', photos.length === 0 && 'tnu-pgrid__add--solo')} aria-label={L.add} onClick={() => input.current?.click()}><Icon name="plus" size={28} /></button>
        </>
      )}
    </div>
  );
}

/* ---------- CardGrid ---------- */
export interface CardGridProps { children: ReactNode; /** Minimum card width in px; narrower containers still get 2 columns. Default 160. */ minItemWidth?: number; /** Gap in px. Default 12. */ gap?: number; className?: string }
/** Responsive grid for ProfileCard-like items: as many columns as fit `minItemWidth`, never fewer than 2. */
export function CardGrid({ children, minItemWidth = 160, gap = 12, className }: CardGridProps) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => { const el = ref.current; if (!el) return; el.style.setProperty('--tnu-grid-min', `${minItemWidth}px`); el.style.setProperty('--tnu-grid-gap', `${gap}px`); }, [minItemWidth, gap]);
  return <div ref={ref} className={cx('tnu-cardgrid', className)}>{children}</div>;
}
