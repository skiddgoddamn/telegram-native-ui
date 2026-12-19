'use client';
import { createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { haptic } from '../hooks/webapp';
import { cx } from './util';
import { Chip } from './pickers';
import { IconButton, Skeleton, SkeletonText, Spinner } from './primitives';
import { Icon } from './icons';
import { Menu } from './overlays';
import { Sheen } from './sheen';
import { StickerPlayback } from '../sticker/playback';
import { clamp, curlGeometry, curlTarget, polygon, commitDirection, isTap, progressFor, rotationFor, springAtRest, springStep, TAP_SLOP, throwDirection, throwStep, THROW_SPIN, velocity2, type Sample } from './deckPhysics';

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
  /** Glossy finish on the photo (seeded per card, tilts with the device where allowed). Defaults to the enclosing ProfileDeck's `sheen`, else false. */ sheen?: boolean;
  /** Photo aspect ratio, passed to the carousel (images cover the frame). Default `'3/4'`. */ aspect?: PhotoCarouselProps['aspect'];
  /** `compact`: a fixed-height grid tile: one 1:1 photo (no carousel), a single name + age line (the `badge` sits at its end and the name truncates first), one ellipsized `subtitle` line; `highlights` and `chips` are not shown. Default `'default'`. */ variant?: 'default' | 'compact';
  /** Content pinned to the photo's top-right corner (for example a like button or a distance pill). */ overlay?: ReactNode;
  /** Static colored ring around the card (a premium or cosmetic highlight). Opt-in; no animation, filter or per-frame work. `stops`: 1 to 4 `#rrggbb` colors (others ignored; none valid renders no ring), `angle` 0-360 (default 135), `width` 1-6 px (default 3), `glow` adds a static soft shadow in the first color (for epic or legendary looks). Default none. */ highlight?: ProfileHighlight;
  className?: string;
}
export interface ProfileHighlight { stops: string[]; angle?: number; width?: number; glow?: boolean }
const HL_HEX = /^#[0-9a-f]{6}$/i;
/** Inline style for a `highlight` ring, or undefined when it has no valid color. The ring is a transparent border over two stacked backgrounds (card surface in the padding box, gradient in the border box). */
export function highlightStyle(h: ProfileHighlight | undefined): CSSProperties | undefined {
  const c = (Array.isArray(h?.stops) ? h!.stops : []).filter((x) => typeof x === 'string' && HL_HEX.test(x)).slice(0, 4);
  if (!h || c.length === 0) return undefined;
  const w = Number.isFinite(h.width) ? Math.min(6, Math.max(1, Math.round(h.width!))) : 3;
  const a = Number.isFinite(h.angle) && h.angle! >= 0 && h.angle! <= 360 ? h.angle! : 135;
  const ring = c.length === 1 ? `linear-gradient(${c[0]}, ${c[0]})` : `linear-gradient(${a}deg, ${c.join(', ')})`;
  return {
    border: `${w}px solid transparent`,
    background: `linear-gradient(var(--tg-section-bg, var(--tg-bg)), var(--tg-section-bg, var(--tg-bg))) padding-box, ${ring} border-box`,
    ...(h.glow ? { boxShadow: `0 0 14px ${c[0]}66` } : null),
  };
}
/** Dating-style profile card: photo carousel with the name, age and a few interest chips under it. */
export function ProfileCard({ photos, name, age, subtitle, highlights, chips, badge, footer, onOpen, sheen: sheenProp, aspect, variant = 'default', overlay, highlight, className }: ProfileCardProps) {
  const hl = highlightStyle(highlight);
  const deckSheen = useContext(DeckSheen);
  const sheen = sheenProp ?? deckSheen;
  const title = age === undefined ? name : <>{name}, {age}</>;
  if (variant === 'compact') {
    const line = (
      <>
        <div className="tnu-profile__title"><span className="tnu-profile__name">{name}</span>{age !== undefined && <span className="tnu-profile__age">, {age}</span>}{badge && <span className="tnu-profile__tbadge">{badge}</span>}</div>
        {subtitle && <div className="tnu-profile__sub">{subtitle}</div>}
      </>
    );
    const ph = photos[0];
    return (
      <article className={cx('tnu-profile', 'tnu-profile--compact', hl && 'tnu-profile--hl', className)} style={hl}>
        <div className="tnu-profile__photo">
          <div className="tnu-carousel tnu-carousel--1x1">{ph ? <img className="tnu-carousel__img" src={ph.src} alt={ph.alt ?? ''} loading="lazy" decoding="async" draggable={false} /> : null}</div>
          {sheen && <Sheen seed={ph?.src ?? (typeof name === 'string' ? name : '')} />}
          {overlay != null && <div className="tnu-profile__overlay">{overlay}</div>}
        </div>
        <div className="tnu-profile__info">
          {onOpen ? <button type="button" className="tnu-profile__open" onClick={onOpen}>{line}</button> : line}
          {footer}
        </div>
      </article>
    );
  }
  const body = (
    <>
      <div className="tnu-profile__title">{title}</div>
      {subtitle && <div className="tnu-profile__sub">{subtitle}</div>}
      {highlights && <div className="tnu-profile__hl">{highlights}</div>}
    </>
  );
  return (
    <article className={cx('tnu-profile', hl && 'tnu-profile--hl', className)} style={hl}>
      <div className="tnu-profile__photo">
        <PhotoCarousel photos={photos} aspect={aspect} />
        {sheen && <Sheen seed={photos[0]?.src ?? (typeof name === 'string' ? name : '')} />}
        {badge && <div className="tnu-profile__badge">{badge}</div>}
        {overlay != null && <div className="tnu-profile__overlay">{overlay}</div>}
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
/** ProfileDeck `sheen` reaches the ProfileCards it renders: the finish sits on the photo only. */
const DeckSheen = createContext(false);
export type DeckDirection = 'left' | 'right';
export interface ProfileDeckProps<T> {
  items: T[]; getKey: (item: T) => string; /** Screen-reader name of a card. Default "Profile N of M". */ getLabel?: (item: T) => string; renderCard: (item: T) => ReactNode;
  /** `right` = like, `left` = skip, whichever way `likeDirection` makes the gesture go. */ onSwipe: (item: T, dir: DeckDirection) => void;
  /** Called once the last card has flown away. */ onEmpty?: () => void; empty?: ReactNode;
  /** Drag distance in px that commits a swipe. Default 96. */ threshold?: number;
  likeLabel?: string; skipLabel?: string; label?: string; className?: string;
  /** Which way a swipe (and arrow key) likes. `'left'` mirrors the gesture, the fly-out, the arrow keys, the stamps and the order of the buttons (like on the left). Default `'right'`. */ likeDirection?: DeckDirection;
  /** Side of the like button, independent of the swipe direction. Default: follows `likeDirection`. */ likeButtonSide?: DeckDirection;
  /** Custom stamp content instead of the text label (for example an animated emoji Sticker): centred on the card, fades in with the drag progress and keeps growing with the drag distance. `variant` is the random pick for this card (see `stampVariants`); `phase` is `'drag'` for the stamp on the card and `'pop'` for the commit pop (`stampPop`). */ renderStamp?: (kind: 'like' | 'skip', ctx: { variant: number; phase: 'drag' | 'pop' }) => ReactNode;
  /** How many stamp variants per kind: each new top card picks a random `variant` in `[0, n)` per kind (the drag stamp and the pop show the same pick). Default `{ like: 1, skip: 1 }`. */ stampVariants?: { like: number; skip: number };
  /** On a committed swipe (gesture, button or arrow key) the stamp pops over the deck: appears, bounces, fades (about 0.7 s), while the card leaves. Needs `renderStamp`. Under reduced motion a short fade. Default false. */ stampPop?: boolean;
  /** The deck fills the height of its Page between the header and the TabBar (the page itself no longer scrolls); the buttons sit under the card, above the bar. Give the deck a Page with no other tall content. */ fill?: boolean;
  /** A third button between skip and like (for example a "Write" action); rendered in a 44px+ slot. */ extraAction?: ReactNode;
  /** Swipe (and arrow keys) only: the like and skip buttons stay in the DOM, focusable, as visually hidden screen-reader actions, and take no space below the stack. Default false. */ swipeOnly?: boolean;
  /** A tap on the top card (under 8px of movement and 300ms) outside its own buttons and links, for example to open the full profile from the photo. */ onCardTap?: (item: T) => void;
  /** Glossy finish on the card photos (ProfileCard inside `renderCard`; a custom card can place `<Sheen />` in its own photo box): seeded per card, frozen while the card moves (no per-frame cost) and, where available without a permission prompt, device tilt. Default false. */ sheen?: boolean;
  /** Full profile under the card (about, interests, more photos...). The card becomes vertically scrollable: a vertical gesture scrolls it, a horizontal one still swipes, whatever the scroll position. */ renderDetails?: (item: T) => ReactNode;
  /** `'pageCurl'`: the top card curls away like a book page from the dragged edge (the corner nearest the finger: top or bottom half), following the finger, with a cast shadow and a shaded backside; the next card lies flat underneath. A fling or a button completes the curl, a short drag springs back. Transforms and clip-paths only. Falls back to the default under reduced motion. Default `'default'` (the card follows the finger in 2D and turns about its bottom edge; a commit throws it along the release direction, diagonally, with extra spin; the next card scales in beneath by a CSS transition). */ transition?: 'default' | 'pageCurl';
  /** `'fixed'`: the like / skip / extra bar is pinned above the TabBar (or the bottom safe area), always visible; the card gets bottom padding so its last content clears the bar. Default `'inline'` (under the card). */ actionsPlacement?: 'inline' | 'fixed';
}
const FLY_MS = 220;
const BUTTON_THROW = 1800; // px/s, initial speed of a button/arrow-key swipe
const THROW_FALLBACK_MS = 700; // finish the swipe even if animation frames stop (hidden tab)
const NO_TAP = 'button, a, input, select, textarea, label, [role="button"], [data-tnu-no-card-tap]';
const raf = (cb: (t: number) => void): number => typeof requestAnimationFrame === 'function' ? requestAnimationFrame(cb) : (setTimeout(() => cb(performance.now()), 16) as unknown as number);
const caf = (id: number) => { if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(id); else clearTimeout(id); };
const reducedMotion = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Stack of swipeable cards (top + next visible): drag right to like, left to skip; buttons and arrow keys do the same. */
export function ProfileDeck<T>({ items, getKey, getLabel, renderCard, onSwipe, onEmpty, onCardTap, empty, threshold = 96, likeLabel = 'Like', skipLabel = 'Skip', label = 'Profiles', className, swipeOnly = false, likeDirection = 'right', fill = false, extraAction, sheen = false, renderDetails, actionsPlacement = 'inline', likeButtonSide, renderStamp, stampVariants, stampPop = false, transition = 'default' }: ProfileDeckProps<T>) {
  const [done, setDone] = useState<ReadonlySet<string>>(new Set());
  const left = items.filter((it) => !done.has(getKey(it)));
  const top = left[0]; const next = left[1];
  const topKey = top === undefined ? '' : getKey(top);
  const keysRef = useRef<Set<string>>(new Set());
  keysRef.current = new Set(items.map(getKey));
  /* Forget swiped keys that left `items`, so one that comes back shows again. */
  useEffect(() => { setDone((d) => { const k = [...d].filter((x) => keysRef.current.has(x)); return k.length === d.size ? d : new Set(k); }); }, [items]);
  const card = useRef<HTMLDivElement>(null); const stack = useRef<HTMLDivElement>(null);
  /* Random stamp variant per kind, re-rolled for every new top card. */
  const pickFor = (n = 1) => (n > 1 ? Math.floor(Math.random() * n) : 0);
  const [pick, setPick] = useState(() => ({ key: topKey, like: pickFor(stampVariants?.like), skip: pickFor(stampVariants?.skip) }));
  const cur = pick.key === topKey ? pick : { key: topKey, like: pickFor(stampVariants?.like), skip: pickFor(stampVariants?.skip) };
  if (cur !== pick) setPick(cur);
  const [pop, setPop] = useState<{ n: number; kind: 'like' | 'skip'; variant: number } | null>(null);
  /* The pop clears itself on animationend; this timer covers hidden tabs and engines that skip the event. */
  useEffect(() => { if (!pop) return; const n = pop.n; const t = setTimeout(() => setPop((p) => (p?.n === n ? null : p)), 900); return () => clearTimeout(t); }, [pop]);
  const likeSign = likeDirection === 'left' ? -1 : 1;
  const drag = useRef<{ id: number; x: number; y: number; base: number; baseY: number; dy: number; t: number; axis: 'x' | 'y' | null; dx: number; dist: number; samples: Sample[] } | null>(null);
  const busy = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  /* Physics state of the top card: offset (px) and velocity (px/s). One animation loop at a time; pointer moves are coalesced into one write per frame. */
  const pos = useRef({ x: 0, v: 0, y: 0, vy: 0, spin: 0 });
  /* Page curl: on unless reduced motion; the grabbed corner (top or bottom half) and the page size are fixed for a gesture. */
  const [rm, setRm] = useState(false);
  useEffect(() => { if (typeof matchMedia !== 'function') return; const q = matchMedia('(prefers-reduced-motion: reduce)'); const on = () => setRm(q.matches); on(); q.addEventListener?.('change', on); return () => q.removeEventListener?.('change', on); }, []);
  const curl = transition === 'pageCurl' && !rm;
  const curlOn = useRef(curl); curlOn.current = curl;
  const grabTop = useRef(false); const size = useRef({ w: 0, h: 0 });
  const curlEl = useRef<HTMLDivElement>(null);
  const nextEl = useRef<HTMLDivElement>(null); const likeStamp = useRef<HTMLSpanElement>(null); const skipStamp = useRef<HTMLSpanElement>(null);
  const rmRef = useRef(false); rmRef.current = rm;
  /* Last opacity written to each stamp: stamps are only touched when the value moves by a visible step, so most frames write the card alone. */
  const stampOp = useRef<Record<string, string>>({});
  const measure = () => { const el = card.current; size.current = { w: el?.offsetWidth || 320, h: el?.offsetHeight || 480 }; };
  const paintCurl = (el: HTMLDivElement, x: number) => {
    const layer = curlEl.current; const { w, h } = size.current.w ? size.current : (measure(), size.current);
    const { c, p } = curlTarget(w, h, x, pos.current.y, grabTop.current);
    const g = x === 0 ? null : curlGeometry(w, h, c, p);
    if (!g || !layer) { el.style.removeProperty('clip-path'); if (layer) layer.dataset.on = ''; return; }
    el.style.setProperty('clip-path', polygon(g.front));
    layer.dataset.on = '1';
    const [shadow, flap] = layer.children as unknown as [HTMLElement, HTMLElement];
    const band = `translate(${g.mid.x.toFixed(1)}px, ${g.mid.y.toFixed(1)}px) rotate(${g.angle.toFixed(2)}deg) translateX(-50%)`;
    shadow.style.setProperty('clip-path', polygon(g.flap)); (shadow.firstElementChild as HTMLElement).style.setProperty('transform', band);
    flap.style.setProperty('clip-path', polygon(g.flap)); flap.style.setProperty('transform', `matrix(${g.matrix.map((v) => v.toFixed(4)).join(', ')})`);
    (flap.firstElementChild as HTMLElement).style.setProperty('transform', band);
  };
  const anim = useRef(0); const frame = useRef(0); const pending = useRef<{ x: number; y: number } | null>(null);
  const stopAnim = () => { if (anim.current) caf(anim.current); anim.current = 0; };
  /* One offset drives everything with transform/opacity only: the top card slides and turns about its bottom edge in proportion to the offset; the next card (a sibling, so the progress var also lives on the stack) rises and grows; the stamps fade in; the sheen shifts. */
  /* Per-frame writes go straight to the few elements that move (transform / opacity on the top card, the next card, the two stamps and the
     sheen layers). No custom properties on the cards: a var set on a card restyles its whole subtree every frame (the full profile with
     renderDetails), which was the main cost on phones. The width is measured once per gesture. */
  /* Default transition: per frame only the top card's transform is written (plus a stamp's opacity when it moves by a visible step).
     The next card rises by a CSS transition toggled once per gesture (stack classes), the sheen is frozen while the card moves and drag
     stickers hold their first frame (the commit pop plays), so the frame cost does not depend on the card content. */
  const stack2 = (on: 'moving' | 'leaving' | '') => {
    const st = stack.current; if (!st) return;
    st.classList.toggle('tnu-deck__stack--moving', on !== '');
    st.classList.toggle('tnu-deck__stack--leaving', on === 'leaving');
  };
  const paint = (x: number, pOverride?: number) => {
    const el = card.current; if (!el) return;
    if (!size.current.w) measure();
    const w = size.current.w || 320;
    const p = pOverride ?? progressFor(x, threshold);
    /* Direct manipulation is not motion: under reduced motion (on by default in some iOS WebViews) the card still follows the finger
       and a gesture still throws; only button/key swipes cross-fade and the next card skips its scale. */
    const { y, spin } = pos.current;
    if (curlOn.current) paintCurl(el, x);
    else el.style.transform = x === 0 && y === 0 ? '' : `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${(rotationFor(x, w) + spin).toFixed(2)}deg)`;
    const nx = nextEl.current;
    if (nx && curlOn.current) {
      if (p === 0) { nx.style.transform = ''; nx.style.opacity = ''; }
      else { nx.style.transform = `scale(${(0.97 + 0.03 * p).toFixed(4)})`; nx.style.opacity = '1'; }
    }
    const dir = x === 0 && pOverride === undefined ? '' : (pOverride !== undefined ? el.dataset.dir ?? '' : x * likeSign > 0 ? 'like' : 'skip');
    for (const [kind, st] of [['like', likeStamp.current], ['skip', skipStamp.current]] as const) {
      if (!st) continue;
      const op = dir === kind ? (Math.round(p * 10) / 10).toFixed(1) : '0';
      if (stampOp.current[kind] !== op) { stampOp.current[kind] = op; st.style.opacity = op; }
    }
    if (pOverride === undefined && el.dataset.dir !== dir) el.dataset.dir = dir;
  };
  const set = (x: number, y?: number) => { pos.current.x = x; if (y !== undefined) pos.current.y = y; paint(x); };
  /* dir 0: spring back to rest; -1/1: throw off screen keeping the release velocity, then `onDone`. The default transition throws along
     the release direction (diagonal, see throwDirection) and adds a spin; the curl throws sideways. */
  const run = (dir: -1 | 0 | 1, onDone?: () => void) => {
    stopAnim();
    let last = performance.now();
    const cw = card.current?.offsetWidth || 320;
    const curling = curlOn.current;
    /* A curl is complete when the fold has crossed the whole page (corner pulled two widths). */
    const exit = curling ? cw * 2 + 24 : cw * 1.5 + 40;
    const x0 = pos.current.x, y0 = pos.current.y;
    const u = dir === 0 || curling ? null : throwDirection(x0, y0, pos.current.v / 1000, pos.current.vy / 1000, dir);
    let sv = u ? Math.max(0, pos.current.v * u.ux + pos.current.vy * u.uy) : 0, sd = 0;
    const step = (now: number) => {
      const dt = clamp((now - last) / 1000, 0.001, 0.032); last = now;
      const s = pos.current;
      if (u) {
        const n = throwStep(sd, sv, 1, dt); sd = n.x; sv = n.v;
        s.spin = dir * THROW_SPIN * clamp(sd / exit, 0, 1);
        set(x0 + u.ux * sd, y0 + u.uy * sd);
        if (sd >= exit) { anim.current = 0; onDone?.(); return; }
        anim.current = raf(step); return;
      }
      const n = dir === 0 ? springStep(s.x, s.v, dt) : throwStep(s.x, s.v, dir, dt);
      s.v = n.v;
      if (dir === 0) {
        if (curling) s.y = x0 ? y0 * clamp(n.x / x0, 0, 1) : 0;
        else { const ny = springStep(s.y, s.vy, dt); s.y = ny.x; s.vy = ny.v; }
      }
      if (dir === 0 && springAtRest(n.x, n.v) && (curling || springAtRest(s.y, s.vy))) { s.v = 0; s.vy = 0; s.y = 0; set(0); stack2(''); anim.current = 0; return; }
      set(n.x);
      if (dir !== 0 && Math.abs(n.x) >= exit) { anim.current = 0; onDone?.(); return; }
      anim.current = raf(step);
    };
    anim.current = raf(step);
  };
  useLayoutEffect(() => {
    busy.current = false; stopAnim(); clearTimeout(timer.current); pos.current = { x: 0, v: 0, y: 0, vy: 0, spin: 0 }; size.current = { w: 0, h: 0 }; stampOp.current = {};
    card.current?.classList.remove('tnu-deck__card--fly', 'tnu-deck__card--drag'); stack2(''); set(0);
  }, [topKey]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => { clearTimeout(timer.current); stopAnim(); caf(frame.current); }, []);

  /* `v0`: release velocity in px/s (0 for buttons and keys, which throw at BUTTON_THROW). Buttons, keys and gestures share the same throw. */
  const fly = useCallback((dir: DeckDirection, v0 = 0, vy0 = 0, gesture = false) => {
    if (top === undefined || busy.current) return;
    busy.current = true; haptic('medium');
    const el = card.current; el?.classList.remove('tnu-deck__card--drag');
    if (stampPop && renderStamp) { const kind = dir === likeDirection ? 'like' : 'skip'; setPop((p) => ({ n: (p?.n ?? 0) + 1, kind, variant: cur[kind] })); }
    let finished = false;
    const finish = () => {
      if (finished) return; finished = true; stopAnim(); clearTimeout(timer.current);
      if (!keysRef.current.has(topKey)) return; /* the topKey layout effect resets the new top card */
      onSwipe(top, dir === likeDirection ? 'right' : 'left');
      /* Flush now: a parent that removes the card in onSwipe and re-adds it moments later (failed like) must get a render without it in between. */
      flushSync(() => setDone((d) => new Set(d).add(topKey)));
      if (left.length === 1) onEmpty?.();
    };
    const sign = dir === 'right' ? 1 : -1;
    if (reducedMotion() && !gesture) {
      stopAnim(); el?.classList.add('tnu-deck__card--fly'); set(0); el?.setAttribute('data-dir', dir === likeDirection ? 'like' : 'skip');
      paint(0, 1);
      timer.current = setTimeout(finish, FLY_MS); return;
    }
    pos.current.v = v0 || sign * BUTTON_THROW; pos.current.vy = vy0;
    stack2('leaving');
    if (curlOn.current && !v0 && pos.current.x === 0) { grabTop.current = false; pos.current.y = 0; measure(); }
    run(sign, finish);
    timer.current = setTimeout(finish, curlOn.current ? THROW_FALLBACK_MS + 300 : THROW_FALLBACK_MS);
  }, [top, topKey, left.length, onSwipe, onEmpty, likeDirection, stampPop, renderStamp, cur.like, cur.skip]); // eslint-disable-line react-hooks/exhaustive-deps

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
    /* Native image drag would cancel the pointer stream mid-swipe. */
    const noDrag = (e: Event) => e.preventDefault(); el.addEventListener('dragstart', noDrag);
    el.addEventListener('touchstart', start, { passive: true }); el.addEventListener('touchmove', mv, { passive: false }); el.addEventListener('touchend', end); el.addEventListener('touchcancel', end);
    return () => { el.removeEventListener('dragstart', noDrag); el.removeEventListener('touchstart', start); el.removeEventListener('touchmove', mv); el.removeEventListener('touchend', end); el.removeEventListener('touchcancel', end); };
  }, [topKey]);

  const flush = () => { caf(frame.current); frame.current = 0; const q = pending.current; if (q !== null) { pending.current = null; set(q.x, q.y); } };
  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (busy.current || (e.pointerType === 'mouse' && e.button !== 0)) return;
    /* Grabbing a card that is still springing back catches it where it is. */
    stopAnim(); pos.current.v = 0; pos.current.vy = 0;
    if (curlOn.current && pos.current.x === 0) { measure(); const r = card.current?.getBoundingClientRect(); grabTop.current = !!r && e.clientY < r.top + r.height / 2; }
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, base: pos.current.x, baseY: pos.current.y, t: performance.now(), axis: null, dx: pos.current.x, dy: pos.current.y, dist: 0, samples: [] };
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current; if (!d || d.id !== e.pointerId) return;
    const mx = e.clientX - d.x, my = e.clientY - d.y;
    d.dist = Math.max(d.dist, Math.hypot(mx, my));
    if (!d.axis) {
      if (Math.max(Math.abs(mx), Math.abs(my)) < TAP_SLOP) return;
      d.axis = Math.abs(mx) >= 1.5 * Math.abs(my) || d.base !== 0 ? 'x' : 'y';
      if (d.axis === 'x') { card.current?.classList.add('tnu-deck__card--drag'); stack2('moving'); try { e.currentTarget.setPointerCapture?.(e.pointerId); } catch { /* ignore */ } }
    }
    if (d.axis !== 'x') return;
    d.dx = d.base + mx; d.dy = curlOn.current ? my : d.baseY + my;
    d.samples.push({ t: performance.now(), x: d.dx, y: d.dy }); if (d.samples.length > 12) d.samples.shift();
    pending.current = { x: d.dx, y: d.dy };
    if (!frame.current) frame.current = raf(flush);
  };
  const up = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current; if (!d || d.id !== e.pointerId) return; drag.current = null;
    if (d.axis === null) {
      if (d.base !== 0) { run(0); return; } /* caught mid-spring and let go: finish the spring */
      const target = e.target as Element | null;
      if (e.type === 'pointerup' && onCardTap && top !== undefined && isTap(d.dist, performance.now() - d.t) && !target?.closest?.(NO_TAP)) onCardTap(top);
      return;
    }
    if (d.axis !== 'x') return;
    flush();
    card.current?.classList.remove('tnu-deck__card--drag');
    const { vx, vy } = velocity2(d.samples, performance.now());
    const dir = e.type === 'pointerup' ? commitDirection(d.dx, vx, threshold) : 0;
    if (dir !== 0) fly(dir > 0 ? 'right' : 'left', vx * 1000, vy * 1000, true);
    else { pos.current.v = vx * 1000; pos.current.vy = curlOn.current ? 0 : vy * 1000; run(0); }
  };
  const key = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); fly('right'); } else if (e.key === 'ArrowLeft') { e.preventDefault(); fly('left'); }
    /* ArrowLeft/ArrowRight are physical directions: with likeDirection="left", ArrowLeft likes. */
  };

  const body = (item: T) => renderDetails ? <div className="tnu-deck__scroll">{renderCard(item)}<div className="tnu-deck__details">{renderDetails(item)}</div></div> : renderCard(item);
  if (top === undefined) return <div className={cx('tnu-deck', 'tnu-deck--empty', className)}>{empty}</div>;
  return (
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- the deck itself takes arrow keys (like/skip); the buttons below are the pointer/AT path
    <div className={cx('tnu-deck', curl && 'tnu-deck--curl', swipeOnly && 'tnu-deck--swipe-only', fill && 'tnu-deck--fill', renderDetails && 'tnu-deck--details', actionsPlacement === 'fixed' && 'tnu-deck--actions-fixed', className)} data-like={likeDirection} role="group" aria-label={label} aria-keyshortcuts="ArrowLeft ArrowRight" tabIndex={0} onKeyDown={key}>
      <DeckSheen.Provider value={sheen}>
      <div ref={stack} className="tnu-deck__stack">
        {next !== undefined && <div key={getKey(next)} ref={nextEl} className="tnu-deck__card tnu-deck__card--next" aria-hidden="true" inert>{body(next)}</div>}
        <div key={topKey} ref={card} className="tnu-deck__card tnu-deck__card--top" role="group" aria-roledescription="card" aria-label={getLabel ? getLabel(top) : `Profile ${items.length - left.length + 1} of ${items.length}`}
          onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
          {body(top)}
          <span ref={likeStamp} className={cx('tnu-deck__stamp', 'tnu-deck__stamp--like', renderStamp && 'tnu-deck__stamp--custom')} aria-hidden="true">{renderStamp ? <StickerPlayback.Provider value={false}>{renderStamp('like', { variant: cur.like, phase: 'drag' })}</StickerPlayback.Provider> : likeLabel}</span>
          <span ref={skipStamp} className={cx('tnu-deck__stamp', 'tnu-deck__stamp--skip', renderStamp && 'tnu-deck__stamp--custom')} aria-hidden="true">{renderStamp ? <StickerPlayback.Provider value={false}>{renderStamp('skip', { variant: cur.skip, phase: 'drag' })}</StickerPlayback.Provider> : skipLabel}</span>
        </div>
        {curl && <div ref={curlEl} className="tnu-deck__curl" aria-hidden="true"><div className="tnu-deck__curl-shadow"><i className="tnu-deck__band" /></div><div className="tnu-deck__flap"><i className="tnu-deck__band" /></div></div>}
        {pop && renderStamp && <span key={pop.n} className={cx('tnu-deck__pop', `tnu-deck__pop--${pop.kind}`)} aria-hidden="true" onAnimationEnd={(e) => { if (e.target === e.currentTarget) setPop((p) => (p?.n === pop.n ? null : p)); }}>{renderStamp(pop.kind, { variant: pop.variant, phase: 'pop' })}</span>}
      </div>
      </DeckSheen.Provider>
      <div className="tnu-deck__actions">
        {(() => {
          const skip = <IconButton key="skip" icon="close" label={skipLabel} variant="filled" size={26} className="tnu-deck__btn tnu-deck__btn--skip" onClick={() => fly(likeDirection === 'right' ? 'left' : 'right')} />;
          const like = <IconButton key="like" icon="heart" label={likeLabel} variant="filled" size={26} className="tnu-deck__btn tnu-deck__btn--like" onClick={() => fly(likeDirection)} />;
          const extra = extraAction != null && <div key="extra" className="tnu-deck__extra">{extraAction}</div>;
          return (likeButtonSide ?? likeDirection) === 'left' ? [like, extra, skip] : [skip, extra, like];
        })()}
      </div>
    </div>
  );
}

/* ---------- Skeletons ---------- */
export interface ProfileCardSkeletonProps {
  aspect?: PhotoCarouselProps['aspect']; /** Chip placeholders. Default 2. */ chips?: number;
  /** Subtitle line (city, distance). Default true. */ subtitle?: boolean; /** Highlights line. Default false. */ highlights?: boolean;
  /** A 40px circle 8px from the photo's top-right corner (an app like button). */ like?: boolean;
  delay?: number; className?: string;
}
/** Loading ProfileCard with the same DOM box (real ProfileCard and carousel classes: same radius, aspect, line and chip heights); works inside CardGrid and ProfileDeckSkeleton. */
export function ProfileCardSkeleton({ aspect = '3/4', chips = 2, subtitle = true, highlights = false, like = false, delay, className }: ProfileCardSkeletonProps) {
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => { if (delay !== undefined) ref.current?.style.setProperty('--tnu-sk-delay', `${delay}ms`); }, [delay]);
  return (
    <article ref={ref} className={cx('tnu-profile', 'tnu-profile--sk', className)} aria-hidden="true">
      <div className="tnu-profile__photo">
        <div className={cx('tnu-carousel', `tnu-carousel--${aspect.replace('/', 'x')}`)}><Skeleton className="tnu-sk-fill" variant="block" radius={0} /></div>
        {like && <Skeleton className="tnu-sk-like" variant="circle" width={40} height={40} />}
      </div>
      <div className="tnu-profile__info">
        <div className="tnu-profile__title"><SkeletonText width="45%" /></div>
        {subtitle && <div className="tnu-profile__sub"><SkeletonText width="35%" /></div>}
        {highlights && <div className="tnu-profile__hl"><SkeletonText width="70%" /></div>}
        {chips > 0 && <div className="tnu-profile__chips">{Array.from({ length: chips }, (_, i) => <span key={i} className="tnu-chip2 tnu-chip2--sk"><span className="tnu-chip2__main"><span className="tnu-chip2__label">{'\u00a0'.repeat(i % 2 ? 9 : 12)}</span></span></span>)}</div>}
      </div>
    </article>
  );
}
export interface ProfileDeckSkeletonProps extends Omit<ProfileCardSkeletonProps, 'like' | 'className'> {
  fill?: boolean; actionsPlacement?: 'inline' | 'fixed'; /** Like ProfileDeck `renderDetails`: detail blocks inside the scrolling card. Default false. */ details?: boolean;
  /** Show the middle action slot (ProfileDeck `extraAction`). Default false. */ extra?: boolean; swipeOnly?: boolean; className?: string;
}
/** Loading ProfileDeck: the same deck/stack/card/action boxes as ProfileDeck with the same `fill`, `details`, `actionsPlacement`, `swipeOnly`, so the first card replaces it without a shift. */
export function ProfileDeckSkeleton({ fill = false, actionsPlacement = 'inline', details = false, extra = false, swipeOnly = false, className, delay, ...card }: ProfileDeckSkeletonProps) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => { if (delay !== undefined) ref.current?.style.setProperty('--tnu-sk-delay', `${delay}ms`); }, [delay]);
  const c = <ProfileCardSkeleton {...card} />;
  return (
    <div ref={ref} className={cx('tnu-deck', 'tnu-deck--sk', swipeOnly && 'tnu-deck--swipe-only', fill && 'tnu-deck--fill', details && 'tnu-deck--details', actionsPlacement === 'fixed' && 'tnu-deck--actions-fixed', className)} aria-hidden="true">
      <div className="tnu-deck__stack">
        <div className="tnu-deck__card tnu-deck__card--top">
          {details ? <div className="tnu-deck__scroll">{c}<div className="tnu-deck__details"><Skeleton width="30%" height={12} /><Skeleton width="90%" /><Skeleton width="75%" /></div></div> : c}
        </div>
      </div>
      {!swipeOnly && <div className="tnu-deck__actions">
        <Skeleton className="tnu-deck__btn" variant="circle" width={56} height={56} />
        {extra && <div className="tnu-deck__extra"><Skeleton width={88} height={44} radius={12} /></div>}
        <Skeleton className="tnu-deck__btn" variant="circle" width={56} height={56} />
      </div>}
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
