'use client';
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { haptic } from '../hooks/webapp';
import { cx } from './util';
import { Chip } from './pickers';
import { IconButton } from './primitives';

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
        {chips && chips.length > 0 && <div className="tnu-profile__chips">{chips.map((c) => <Chip key={c}>{c}</Chip>)}</div>}
        {footer}
      </div>
    </article>
  );
}

/* ---------- ProfileDeck ---------- */
export type DeckDirection = 'left' | 'right';
export interface ProfileDeckProps<T> {
  items: T[]; getKey: (item: T) => string; /** Screen-reader name of a card. Default "Profile N of M". */ getLabel?: (item: T) => string; renderCard: (item: T) => ReactNode;
  /** `right` = like, `left` = skip. */ onSwipe: (item: T, dir: DeckDirection) => void;
  /** Called once the last card has flown away. */ onEmpty?: () => void; empty?: ReactNode;
  /** Drag distance in px that commits a swipe. Default 96. */ threshold?: number;
  likeLabel?: string; skipLabel?: string; label?: string; className?: string;
}
const FLY_MS = 220;
/** Stack of swipeable cards (top + next visible): drag right to like, left to skip; buttons and arrow keys do the same. */
export function ProfileDeck<T>({ items, getKey, getLabel, renderCard, onSwipe, onEmpty, empty, threshold = 96, likeLabel = 'Like', skipLabel = 'Skip', label = 'Profiles', className }: ProfileDeckProps<T>) {
  const [done, setDone] = useState<ReadonlySet<string>>(new Set());
  const left = items.filter((it) => !done.has(getKey(it)));
  const top = left[0]; const next = left[1];
  const topKey = top === undefined ? '' : getKey(top);
  const keysRef = useRef<Set<string>>(new Set());
  keysRef.current = new Set(items.map(getKey));
  /* Forget swiped keys that left `items`, so one that comes back shows again. */
  useEffect(() => { setDone((d) => { const k = [...d].filter((x) => keysRef.current.has(x)); return k.length === d.size ? d : new Set(k); }); }, [items]);
  const card = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; axis: 'x' | 'y' | null; dx: number } | null>(null);
  const busy = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const set = (x: number) => {
    const el = card.current; if (!el) return;
    el.style.setProperty('--tnu-deck-x', `${x}px`);
    el.style.setProperty('--tnu-deck-r', `${(x / 20).toFixed(2)}deg`);
    el.style.setProperty('--tnu-deck-p', String(Math.min(Math.abs(x) / threshold, 1)));
    el.dataset.dir = x > 0 ? 'right' : x < 0 ? 'left' : '';
  };
  useLayoutEffect(() => { busy.current = false; card.current?.classList.remove('tnu-deck__card--fly', 'tnu-deck__card--drag'); set(0); }, [topKey]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => clearTimeout(timer.current), []);

  const fly = useCallback((dir: DeckDirection) => {
    if (top === undefined || busy.current) return;
    busy.current = true; haptic('medium');
    const el = card.current; el?.classList.remove('tnu-deck__card--drag'); el?.classList.add('tnu-deck__card--fly');
    const calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) { el?.setAttribute('data-dir', dir); } else set(dir === 'right' ? 600 : -600); el?.style.setProperty('--tnu-deck-p', '1');
    timer.current = setTimeout(() => {
      if (!keysRef.current.has(topKey)) { busy.current = false; card.current?.classList.remove('tnu-deck__card--fly'); return; }
      onSwipe(top, dir);
      setDone((d) => new Set(d).add(topKey));
      if (left.length === 1) onEmpty?.();
    }, FLY_MS);
  }, [top, topKey, left.length, onSwipe, onEmpty]); // eslint-disable-line react-hooks/exhaustive-deps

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
  };

  if (top === undefined) return <div className={cx('tnu-deck', 'tnu-deck--empty', className)}>{empty}</div>;
  return (
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- the deck itself takes arrow keys (like/skip); the buttons below are the pointer/AT path
    <div className={cx('tnu-deck', className)} role="group" aria-label={label} tabIndex={0} onKeyDown={key}>
      <div className="tnu-deck__stack">
        {next !== undefined && <div key={getKey(next)} className="tnu-deck__card tnu-deck__card--next" aria-hidden="true" inert>{renderCard(next)}</div>}
        <div key={topKey} ref={card} className="tnu-deck__card tnu-deck__card--top" role="group" aria-roledescription="card" aria-label={getLabel ? getLabel(top) : `Profile ${items.length - left.length + 1} of ${items.length}`}
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          {renderCard(top)}
          <span className="tnu-deck__stamp tnu-deck__stamp--like" aria-hidden="true">{likeLabel}</span>
          <span className="tnu-deck__stamp tnu-deck__stamp--skip" aria-hidden="true">{skipLabel}</span>
        </div>
      </div>
      <div className="tnu-deck__actions">
        <IconButton icon="close" label={skipLabel} variant="filled" size={26} className="tnu-deck__btn tnu-deck__btn--skip" onClick={() => fly('left')} />
        <IconButton icon="heart" label={likeLabel} variant="filled" size={26} className="tnu-deck__btn tnu-deck__btn--like" onClick={() => fly('right')} />
      </div>
    </div>
  );
}
