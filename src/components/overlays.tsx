'use client';
import { createContext, useCallback, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { useSwipeBehavior } from '../hooks/device';
import { haptic } from '../hooks/webapp';
import { Icon, type IconName } from './icons';
import { lockScroll, useOverlayLayer } from './overlay-stack';
import { IconButton, renderIcon, useEscape, type IconLike } from './primitives';
import { cx } from './util';

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/** Initial focus skips the screen-reader-only close button and the resize handle so no focus ring pops up on open. */
const FOCUSABLE_VISIBLE = FOCUSABLE.split(',').map((x) => `${x}:not(.tnu-sr):not(.tnu-sheet__grab):not(.tnu-modal__close)`).join(',');

/** Skips `hidden` / `display:none` / `visibility:hidden` elements in the Tab trap. */
function isShown(el: HTMLElement): boolean {
  if (el.closest('[hidden]')) return false;
  const cs = getComputedStyle(el);
  return cs.display !== 'none' && cs.visibility !== 'hidden';
}

const MIRRORED = ['data-appearance', 'data-scheme', 'data-platform', 'data-glass', 'data-date-locale'];
let portalHost: HTMLElement | null = null, portalSrc: HTMLElement | null = null, portalObs: MutationObserver | null = null;
/** Body-level copy of an embedded root: same classes, theme attributes and CSS variables (copied through the CSSOM, strict-CSP safe), kept in sync while the source lives. */
function mirrorRoot(src: HTMLElement): HTMLElement {
  if (!portalHost || !portalHost.isConnected) { portalHost = document.createElement('div'); document.body.appendChild(portalHost); portalSrc = null; }
  const host = portalHost;
  const copy = () => {
    host.className = src.className; host.classList.add('tnu-root', 'tnu-portalhost');
    for (const a of MIRRORED) { const v = src.getAttribute(a); if (v === null) host.removeAttribute(a); else host.setAttribute(a, v); }
    host.setAttribute('data-embedded', ''); host.style.cssText = src.style.cssText;
    /* an island inherits the host page's font and text colour; the body-level copy must not fall back to the document default */
    const cs = getComputedStyle(src); host.style.fontFamily = cs.fontFamily; host.style.color = cs.color;
  };
  if (portalSrc !== src) {
    portalObs?.disconnect(); portalSrc = src;
    if (typeof MutationObserver !== 'undefined') { portalObs = new MutationObserver(copy); portalObs.observe(src, { attributes: true, attributeFilter: ['class', 'style', ...MIRRORED] }); }
  }
  copy();
  return host;
}
/** Where overlays render. A full-page root hosts them itself, so its CSS variables apply. An embedded root (a kit island inside a host page) may sit in a clipped, transformed or short-lived host container, so its overlays go to a body-level host that mirrors its theme; falls back to body. */
function resolvePortalTarget(): HTMLElement {
  const roots = Array.from(document.querySelectorAll<HTMLElement>('.tnu-root:not(.tnu-portalhost, .tnu-dialoghost, .tnu-toasthost)'));
  const full = roots.find((r) => !r.hasAttribute('data-embedded'));
  if (full) return full;
  return roots[0] ? mirrorRoot(roots[0]) : document.body;
}
/** Resolved on mount and again on every open, so a target that left the DOM (an island unmounted by the host) is never reused. */
/** @internal shared by overlay-like components of the kit. */
export function usePortalTarget(open = false): HTMLElement | null {
  const [t, setT] = useState<HTMLElement | null>(null);
  useEffect(() => { setT((cur) => (cur && cur.isConnected && !open ? cur : resolvePortalTarget())); }, [open]);
  return t;
}

/** Focus trap (top layer only) + restore, Esc to close the top layer, ref-counted scroll lock. */
function useDialog(open: boolean, onClose: () => void, ref: React.RefObject<HTMLElement | null>, focusRoot = false) {
  const isTop = useOverlayLayer(open, onClose);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const root = ref.current;
    const unlock = lockScroll();
    (root?.querySelector<HTMLElement>('[data-autofocus]') ?? (focusRoot ? null : root?.querySelector<HTMLElement>(FOCUSABLE_VISIBLE)) ?? root)?.focus({ preventScroll: true });
    const trap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !root || !isTop()) return;
      const items = [...root.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(isShown);
      if (!items.length) { e.preventDefault(); return; }
      const first = items[0]!, last = items[items.length - 1]!;
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', trap);
    return () => { document.removeEventListener('keydown', trap); unlock(); prev?.focus?.({ preventScroll: true }); };
  }, [open, ref, focusRoot, isTop]);
}

/** Keep mounted for the exit transition. */
function usePresence(open: boolean, ms = 240): { mounted: boolean; shown: boolean } {
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (open) { setMounted(true); const r = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true))); return () => cancelAnimationFrame(r); }
    setShown(false);
    const t = setTimeout(() => setMounted(false), window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 0 : ms);
    return () => clearTimeout(t);
  }, [open, ms]);
  return { mounted, shown };
}

/* ---------- BottomSheet ---------- */
export interface BottomSheetProps {
  open: boolean; onClose: () => void; title?: ReactNode; children: ReactNode;
  /** Height fractions of the viewport, ascending. The sheet opens at the first; drag the handle to change. Default: content height. */
  snapPoints?: number[]; className?: string; 'aria-label'?: string;
  /** Accessible names for the screen-reader close button and the keyboard resize handle. */
  labels?: { close?: string; resize?: string };
}
export function BottomSheet({ open, onClose, title, children, snapPoints, className, labels, ...a }: BottomSheetProps) {
  const target = usePortalTarget(open);
  const { mounted, shown } = usePresence(open);
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useDialog(open && shown, onClose, ref, true);
  useSwipeBehavior(open);
  const snap = useRef(0);
  const drag = useRef<{ y: number; h: number; moved: boolean } | null>(null);

  useEffect(() => { if (open) snap.current = 0; }, [open]);
  useEffect(() => {
    const el = ref.current; if (!el || !mounted) return;
    if (snapPoints?.length) el.style.height = `${snapPoints[0]! * 100}dvh`; else el.style.removeProperty('height');
  }, [mounted, target, snapPoints]);

  const goSnap = (i: number) => {
    const el = ref.current; if (!el || !snapPoints) return;
    snap.current = Math.min(snapPoints.length - 1, Math.max(0, i));
    el.style.height = `${snapPoints[snap.current]! * 100}dvh`; haptic('light');
  };
  const onGrabKey = (e: React.KeyboardEvent) => {
    const last = (snapPoints?.length ?? 1) - 1;
    if (e.key === 'ArrowUp') { e.preventDefault(); goSnap(snap.current + 1); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); if (snap.current === 0) onClose(); else goSnap(snap.current - 1); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goSnap(snap.current >= last ? 0 : snap.current + 1); }
  };
  const onDown = (e: React.PointerEvent) => {
    const el = ref.current; if (!el) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { y: e.clientY, h: el.getBoundingClientRect().height, moved: false };
    el.classList.add('tnu-sheet--dragging');
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current, el = ref.current; if (!d || !el) return;
    const dy = e.clientY - d.y; if (Math.abs(dy) > 3) d.moved = true;
    if (dy > 0) el.style.transform = `translateY(${dy}px)`;
    else if (snapPoints && snapPoints.length > 1) el.style.height = `${Math.min(d.h - dy, window.innerHeight)}px`;
  };
  const onUp = (e: React.PointerEvent) => {
    const d = drag.current, el = ref.current; drag.current = null; if (!d || !el) return;
    el.classList.remove('tnu-sheet--dragging');
    const dy = e.clientY - d.y;
    el.style.removeProperty('transform');
    const pts = snapPoints ?? [];
    if (pts.length) {
      const frac = (d.h - dy) / window.innerHeight;
      if (frac < pts[0]! - 0.12) { onClose(); return; }
      const best = pts.reduce((b, p) => (Math.abs(p - frac) < Math.abs(b - frac) ? p : b), pts[0]!);
      snap.current = pts.indexOf(best); el.style.height = `${best * 100}dvh`; haptic('light');
    } else if (dy > 90 || (!d.moved ? false : dy > d.h * 0.3)) onClose();
  };

  if (!mounted || !target) return null;
  return createPortal(
    <div className={cx('tnu-overlay', shown && 'tnu-overlay--shown')}>
      <div className="tnu-backdrop" onClick={onClose} aria-hidden="true" />
      <div ref={ref} className={cx('tnu-sheet', className)} role="dialog" aria-modal="true" aria-labelledby={title ? titleId : undefined} aria-label={a['aria-label']} tabIndex={-1}>
        <button type="button" className="tnu-sr tnu-sheet__close" onClick={onClose}>{labels?.close ?? 'Close'}</button>
        {snapPoints && snapPoints.length > 1
          ? <div className="tnu-sheet__grab" role="button" tabIndex={0} aria-label={labels?.resize ?? 'Resize sheet'} onKeyDown={onGrabKey} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}><span className="tnu-sheet__handle" /></div>
          : <div className="tnu-sheet__grab" aria-hidden="true" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}><span className="tnu-sheet__handle" /></div>}
        {title && <h2 id={titleId} className="tnu-sheet__title">{title}</h2>}
        <div className="tnu-sheet__body">{children}</div>
      </div>
    </div>, target);
}

/* ---------- Drawer (side panel) ---------- */
export interface DrawerProps {
  open: boolean; onClose: () => void; title?: ReactNode; children: ReactNode;
  /** Edge the panel slides from. Default `end` (right in LTR). */
  side?: 'start' | 'end';
  /** CSS width of the panel (e.g. `420px`, `40vw`). Capped at the viewport. Default 420px. */
  width?: string; footer?: ReactNode; className?: string; 'aria-label'?: string; labels?: { close?: string };
  /** Under 600px wide the panel docks to the bottom as a sheet (slides up, rounded top corners) instead of filling the screen from the side. Default false. */ sheetOnPhone?: boolean;
}
/** Desktop side panel: modal dialog with focus trap, Esc and backdrop close, sticky title and optional footer. */
export function Drawer({ open, onClose, title, children, side = 'end', width, footer, className, labels, sheetOnPhone, ...a }: DrawerProps) {
  const target = usePortalTarget(open);
  const { mounted, shown } = usePresence(open);
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useDialog(open && shown, onClose, ref);
  /* Land on the first text field of the content, else on the panel itself: never on the close X, a button or an inline-edit row (an explicit `data-autofocus` still wins). */
  useEffect(() => {
    const el = ref.current; if (!open || !shown || !el || el.querySelector('[data-autofocus]')) return;
    const field = [...el.querySelectorAll<HTMLElement>(FOCUSABLE_VISIBLE)].find((n) => n.closest('.tnu-drawer__body') && n.matches('input, textarea, select, [contenteditable]'));
    (field ?? el).focus({ preventScroll: true });
  }, [open, shown]);
  useEffect(() => {
    const el = ref.current; if (!el || !mounted) return;
    if (width) el.style.setProperty('--tnu-drawer-w', width); else el.style.removeProperty('--tnu-drawer-w');
  }, [mounted, target, width]);
  if (!mounted || !target) return null;
  return createPortal(
    <div className={cx('tnu-overlay tnu-overlay--side', `tnu-overlay--${side}`, sheetOnPhone && 'tnu-overlay--drawersheet', shown && 'tnu-overlay--shown')}>
      <div className="tnu-backdrop" onClick={onClose} aria-hidden="true" />
      <div ref={ref} className={cx('tnu-drawer', className)} role="dialog" aria-modal="true" aria-labelledby={title ? titleId : undefined} aria-label={title ? undefined : a['aria-label']} tabIndex={-1}>
        <div className="tnu-drawer__head">
          {title && <h2 id={titleId} className="tnu-drawer__title">{title}</h2>}
          <IconButton icon="close" label={labels?.close ?? 'Close'} onClick={onClose} className="tnu-drawer__close" />
        </div>
        <div className="tnu-drawer__body">{children}</div>
        {footer && <div className="tnu-drawer__foot">{footer}</div>}
      </div>
    </div>, target);
}

/* ---------- Popover / Menu ---------- */
export interface PopoverProps {
  open: boolean; onClose: () => void; anchor: RefObject<HTMLElement | null>; children: ReactNode;
  /** Which edge of the anchor the popover lines up with. */
  align?: 'start' | 'end'; /** Make the popover at least as wide as the anchor. */ matchWidth?: boolean;
  role?: string; id?: string; className?: string; 'aria-label'?: string; 'aria-labelledby'?: string;
}
/** Anchored floating panel (portal, fixed position, flips above when there is no room below). Esc and outside press close it; focus handling is the caller's. */
export function Popover({ open, onClose, anchor, children, align = 'start', matchWidth, role, id, className, ...a }: PopoverProps) {
  const target = usePortalTarget(open);
  const ref = useRef<HTMLDivElement>(null);
  useEscape(open, onClose);
  const place = useCallback(() => {
    const el = ref.current, an = anchor.current; if (!el || !an) return;
    const r = an.getBoundingClientRect(), w = el.offsetWidth, h = el.offsetHeight, vw = window.innerWidth, vh = window.innerHeight;
    let x = align === 'end' ? r.right - w : r.left;
    x = Math.max(8, Math.min(x, vw - w - 8));
    let y = r.bottom + 6;
    if (y + h > vh - 8 && r.top - h - 6 >= 8) y = r.top - h - 6;
    el.style.setProperty('--tnu-pop-x', `${Math.round(x)}px`); el.style.setProperty('--tnu-pop-y', `${Math.round(y)}px`);
    if (matchWidth) el.style.setProperty('--tnu-pop-w', `${Math.round(r.width)}px`);
  }, [anchor, align, matchWidth]);
  useLayoutEffect(() => { if (open && target) place(); }, [open, target, place, children]);
  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => { const t = e.target as Node; if (!ref.current?.contains(t) && !anchor.current?.contains(t)) onClose(); };
    document.addEventListener('pointerdown', down);
    window.addEventListener('resize', place); window.addEventListener('scroll', place, true);
    return () => { document.removeEventListener('pointerdown', down); window.removeEventListener('resize', place); window.removeEventListener('scroll', place, true); };
  }, [open, onClose, place, anchor]);
  if (!open || !target) return null;
  return createPortal(<div ref={ref} id={id} role={role} className={cx('tnu-pop', className)} {...a}>{children}</div>, target);
}

export type MenuEntry =
  | {
    /** Text or any node. With a node, set `text` for type-ahead and the accessible name. */ label: ReactNode; /** Plain-text name used for type-ahead and `aria-label` when `label` is a node. */ text?: string; onSelect?: () => void;
    /** Small chip at the end ("new", "soon", a count). */ badge?: ReactNode; /** Any node at the end of the row (a status dot, a toggle indicator). */ after?: ReactNode;
    /** Built-in icon name or any node. */ icon?: IconLike;
    /** Renders the item as a link (`role="menuitem"` anchor). Use `target="_blank"` for new tabs (adds `rel="noopener noreferrer"`). */ href?: string; target?: string;
    /** Keyboard shortcut hint shown at the end of the row, e.g. `⌘K`. Purely visual (also exposed as `aria-keyshortcuts`). */ hint?: string; /** Alias of `hint`, rendered as `<kbd>` at the end of the row. */ kbd?: string;
    destructive?: boolean; disabled?: boolean;
    /** Makes the row a `menuitemradio` with a check mark when `true` (single choice inside the menu, e.g. sort order). */ checked?: boolean;
  }
  | { divider: true };
/** Props to spread on the trigger element (a `Button`/`IconButton`/native button). */
export interface MenuTriggerProps {
  ref: RefObject<HTMLButtonElement | null>; id: string; onClick: () => void; onKeyDown: (e: React.KeyboardEvent) => void;
  'aria-haspopup': 'menu'; 'aria-expanded': boolean; 'aria-controls': string | undefined;
}

/** Shared menu surface: popover + roving focus + type-ahead. `onClose(restore)` tells the owner whether to return focus. */
function MenuPanel({ open, onClose, anchor, align, items, label, id, className, focusAt = 'first' }: {
  open: boolean; onClose: (restore: boolean) => void; anchor: RefObject<HTMLElement | null>; align?: 'start' | 'end'; items: MenuEntry[]; label: string; id: string; className?: string; focusAt?: 'first' | 'last';
}) {
  const list = useRef<HTMLDivElement>(null);
  const enabled = () => [...(list.current?.querySelectorAll<HTMLElement>('[role^="menuitem"]:not([aria-disabled="true"])') ?? [])];
  const dismiss = useCallback(() => onClose(true), [onClose]);
  useEffect(() => { if (open) { const it = enabled(); (focusAt === 'last' ? it[it.length - 1] : it[0])?.focus({ preventScroll: true }); } }, [open, focusAt]);
  const onKey = (e: React.KeyboardEvent) => {
    const it = enabled(), i = it.indexOf(document.activeElement as HTMLElement);
    let n: number | null = null;
    if (e.key === 'ArrowDown') n = (i + 1) % it.length; else if (e.key === 'ArrowUp') n = (i - 1 + it.length) % it.length;
    else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = it.length - 1;
    else if (e.key === 'Tab') { onClose(false); return; }
    else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const k = e.key.toLowerCase(), order = [...it.slice(i + 1), ...it.slice(0, i + 1)];
      const hit = order.find((x) => (x.getAttribute('aria-label') ?? x.textContent ?? '').trim().toLowerCase().startsWith(k)); if (hit) { e.preventDefault(); hit.focus(); } return;
    }
    if (n !== null) { e.preventDefault(); it[n]?.focus(); }
  };
  return (
    <Popover open={open} onClose={dismiss} anchor={anchor} align={align} className={cx('tnu-menu', className)} role="menu" id={id} aria-label={label}>
      <div ref={list} role="presentation" className="tnu-menu__list" onKeyDown={onKey}>
        {items.map((it, k) => {
          if ('divider' in it) return <hr key={`d${k}`} className="tnu-menu__sep" />;
          const cls = cx('tnu-menu__item', it.destructive && 'tnu-menu__item--danger');
          const body = (<>{it.icon && <span className="tnu-menu__icon">{renderIcon(it.icon, 20)}</span>}<span className="tnu-menu__label">{it.label}</span>{it.badge && <span className="tnu-menu__badge">{it.badge}</span>}{it.after}{it.checked !== undefined && <span className="tnu-menu__check">{it.checked && <Icon name="check" size={18} />}</span>}{(it.kbd ?? it.hint) && <kbd className="tnu-menu__hint">{it.kbd ?? it.hint}</kbd>}</>);
          const act = () => { if (it.disabled) return false; haptic('light'); onClose(!it.href); it.onSelect?.(); return true; };
          return it.href
            ? <a key={k} role="menuitem" tabIndex={-1} aria-label={it.text} href={it.href} target={it.target} rel={it.target === '_blank' ? 'noopener noreferrer' : undefined} aria-disabled={it.disabled || undefined} aria-keyshortcuts={it.kbd ?? it.hint} className={cls}
              onClick={(e) => { if (!act()) e.preventDefault(); }}>{body}</a>
              : <button key={k} type="button" role={it.checked === undefined ? 'menuitem' : 'menuitemradio'} aria-checked={it.checked} tabIndex={-1} aria-label={it.text} aria-disabled={it.disabled || undefined} aria-keyshortcuts={it.kbd ?? it.hint} className={cls} onClick={act}>{body}</button>;
        })}
      </div>
    </Popover>
  );
}

export interface MenuProps {
  trigger: (p: MenuTriggerProps) => ReactNode; items: MenuEntry[]; label: string; align?: 'start' | 'end'; defaultOpen?: boolean; className?: string;
  /** Controlled open state (e.g. open the menu from a keyboard shortcut). Pair with `onOpenChange`. */ open?: boolean; onOpenChange?: (open: boolean) => void;
}
/** Dropdown action menu. Arrow keys/Home/End/type-ahead move, Enter/Space select, Esc closes and returns focus to the trigger. */
export function Menu({ trigger, items, label, align = 'start', defaultOpen = false, className, open: openProp, onOpenChange }: MenuProps) {
  const [inner, setInner] = useState(defaultOpen);
  const open = openProp ?? inner;
  const setOpen = (v: boolean | ((o: boolean) => boolean)) => { const n = typeof v === 'function' ? v(open) : v; setInner(n); if (n !== open) onOpenChange?.(n); };
  const anchor = useRef<HTMLButtonElement>(null);
  const id = useId(); const menuId = `${id}-menu`;
  const focusAt = useRef<'first' | 'last'>('first');
  const close = (restore: boolean) => { setOpen(false); if (restore) anchor.current?.focus({ preventScroll: true }); };
  const onTriggerKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); focusAt.current = e.key === 'ArrowUp' ? 'last' : 'first'; setOpen(true); }
  };
  return (
    <>
      {trigger({ ref: anchor, id, onClick: () => { focusAt.current = 'first'; setOpen((o) => !o); }, onKeyDown: onTriggerKey, 'aria-haspopup': 'menu', 'aria-expanded': open, 'aria-controls': open ? menuId : undefined })}
      <MenuPanel open={open} onClose={close} anchor={anchor} align={align} items={items} label={label} id={menuId} className={className} focusAt={focusAt.current} />
    </>
  );
}

/**
 * Context menu on right click, long press and the keyboard (Menu key or Shift+F10). Spread `bind` on the element and render `menu` anywhere:
 * `const { bind, menu } = useContextMenu(items, 'Row actions'); <div {...bind}>…</div>{menu}`. The menu opens at the pointer; Esc returns focus to the element.
 */
export function useContextMenu(items: MenuEntry[], label: string): {
  bind: { onContextMenu: (e: React.MouseEvent) => void; onKeyDown: (e: React.KeyboardEvent) => void; onTouchStart: (e: React.TouchEvent) => void; onTouchEnd: () => void; onTouchMove: () => void; onClickCapture: (e: React.MouseEvent) => void };
  menu: ReactNode; open: boolean; close: () => void;
} {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const origin = useRef<HTMLElement | null>(null);
  const press = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const id = useId();
  const anchor = useRef<HTMLElement | null>(null);
  anchor.current = pos ? ({ getBoundingClientRect: () => new DOMRect(pos.x, pos.y, 0, 0), contains: () => false } as unknown as HTMLElement) : null;
  const openAt = (x: number, y: number, el: HTMLElement) => { origin.current = el; setPos({ x, y }); };
  const close = useCallback((restore = false) => { setPos(null); if (restore) origin.current?.focus({ preventScroll: true }); }, []);
  const stop = () => { clearTimeout(press.current); };
  const longAt = useRef(0);
  return {
    bind: {
      onContextMenu: (e) => { e.preventDefault(); openAt(e.clientX, e.clientY, e.currentTarget as HTMLElement); },
      onKeyDown: (e) => {
        if (e.key === 'ContextMenu' || (e.key === 'F10' && e.shiftKey)) { e.preventDefault(); const r = (e.currentTarget as HTMLElement).getBoundingClientRect(); openAt(r.left + 16, r.top + r.height / 2, e.currentTarget as HTMLElement); }
      },
      onTouchStart: (e) => { const t = e.touches[0], el = e.currentTarget as HTMLElement; if (!t) return; press.current = setTimeout(() => { haptic('medium'); longAt.current = Date.now(); openAt(t.clientX, t.clientY, el); }, 500); },
      onTouchEnd: stop, onTouchMove: stop,
      /* The finger lift after a long press must not "click" the row under the menu. */
      onClickCapture: (e) => { if (Date.now() - longAt.current < 700) { e.preventDefault(); e.stopPropagation(); longAt.current = 0; } },
    },
    menu: <MenuPanel open={!!pos} onClose={close} anchor={anchor} items={items} label={label} id={`${id}-ctx`} />,
    open: !!pos, close: () => close(false),
  };
}

export interface ContextMenuProps {
  /** Entries of the menu: icons, dividers, `destructive` (red), `disabled`, `hint`. A function is evaluated each time the menu opens. */ items: MenuEntry[] | (() => MenuEntry[]);
  /** Accessible name of the menu. */ label: string; children: ReactNode; className?: string;
  /** `true` turns the menu off and leaves the native browser menu. */ disabled?: boolean;
}
/**
 * Telegram-style context menu for any element: right click (desktop), long press (touch), the Menu key or Shift+F10.
 * Opens at the pointer, stays inside the viewport, arrow keys / Enter / Esc work, separators and red destructive items come from `items`.
 * The wrapper is `display: contents`, so it does not change the layout of its child.
 */
export function ContextMenu({ items, label, children, className, disabled }: ContextMenuProps) {
  const [snap, setSnap] = useState<MenuEntry[]>([]);
  const { bind, menu } = useContextMenu(snap, label);
  if (disabled) return <>{children}</>;
  const open = (h: (e: never) => void) => (e: never) => { setSnap(typeof items === 'function' ? items() : items); h(e); };
  return (
    <>
      <div role="presentation" className={cx('tnu-ctx', className)} onContextMenu={open(bind.onContextMenu as never) as never} onKeyDown={bind.onKeyDown} onTouchStart={open(bind.onTouchStart as never) as never}
        onTouchEnd={bind.onTouchEnd} onTouchMove={bind.onTouchMove} onClickCapture={bind.onClickCapture}>{children}</div>
      {menu}
    </>
  );
}

/* ---------- Modal ---------- */
/** iOS Safari lays the on-screen keyboard over fixed elements, so a docked sheet would hide its buttons behind it: size the overlay to the visual viewport while the keyboard is up. */
function useKeyboardFit(ref: RefObject<HTMLElement | null>, on: boolean) {
  useEffect(() => {
    const vv = window.visualViewport, el = ref.current;
    if (!on || !vv || !el) return;
    const sync = () => {
      // A small shrink is browser chrome, a scaled viewport is pinch zoom: neither is a keyboard.
      const kb = window.innerHeight - vv.height > 80 && (vv.scale ?? 1) < 1.05;
      el.classList.toggle('tnu-overlay--kb', kb);
      el.style.top = kb ? `${vv.offsetTop}px` : '';
      el.style.height = kb ? `${vv.height}px` : '';
      el.style.bottom = kb ? 'auto' : '';
      const field = document.activeElement;
      if (kb && field && el.contains(field)) field.scrollIntoView?.({ block: 'nearest' });
    };
    sync();
    vv.addEventListener('resize', sync);
    vv.addEventListener('scroll', sync);
    return () => { vv.removeEventListener('resize', sync); vv.removeEventListener('scroll', sync); };
  }, [ref, on]);
}

export interface ModalProps {
  open: boolean; onClose?: () => void; /** Radix-style alternative to `onClose`: called with `false` when it closes. */ onOpenChange?: (open: boolean) => void; title: ReactNode; children?: ReactNode; actions?: ReactNode; className?: string;
  /** Width: `s` 240px, `m` (default) the platform dialog width, `l` 520px, `full` fills the screen. */ size?: 's' | 'm' | 'l' | 'full';
  /** `false` ignores Escape and backdrop clicks, so only your own buttons close it (forced choices, saving). Default true. */ dismissible?: boolean;
  /** Runs before Escape/backdrop closes it; return `false` (or a promise of `false`) to keep it open, e.g. `() => !dirty || dialog.confirm('Discard changes?')`. Not called for `onClose` you trigger yourself. */
  beforeClose?: () => boolean | Promise<boolean>;
  /** Extra content under the buttons (a note, a link). */ footer?: ReactNode;
  /** Close (X) button in the corner. Default true; hidden when `dismissible` is false. Styled per platform. */ closeButton?: boolean; closeLabel?: string;
  /** Badge or icon above the title (see `dialog` `icon`). */ icon?: ReactNode;
  /** `false`: Escape and backdrop clicks are ignored but the X button still closes (e.g. a one-time secret not yet saved). Default true. */ dismissOutside?: boolean;
  /** Under 600px wide the dialog docks to the bottom as a sheet (slides up, rounded top corners) instead of floating in the middle. Default false. */ sheetOnPhone?: boolean;
}
export function Modal({ open, onClose: onCloseProp, onOpenChange, title, children, actions, className, size = 'm', dismissible = true, beforeClose, footer, closeButton = true, closeLabel = 'Close', dismissOutside = true, icon, sheetOnPhone }: ModalProps) {
  const target = usePortalTarget(open);
  const { mounted, shown } = usePresence(open, 200);
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const busy = useRef(false);
  const onClose = useCallback(() => { onCloseProp?.(); onOpenChange?.(false); }, [onCloseProp, onOpenChange]);
  const requestClose = useCallback(() => {
    if (!dismissible || busy.current) return;
    if (!beforeClose) { onClose(); return; }
    const r = beforeClose();
    if (typeof r === 'boolean') { if (r) onClose(); return; }
    busy.current = true;
    r.then((ok) => { if (ok !== false) onClose(); }).finally(() => { busy.current = false; });
  }, [dismissible, beforeClose, onClose]);
  const closeOutside = useCallback(() => { if (dismissOutside) requestClose(); }, [dismissOutside, requestClose]);
  useDialog(open && shown, closeOutside, ref);
  const overlayRef = useRef<HTMLDivElement>(null);
  useKeyboardFit(overlayRef, !!sheetOnPhone && mounted && !!target);
  const showX = closeButton && dismissible;
  if (!mounted || !target) return null;
  return createPortal(
    <div ref={overlayRef} className={cx('tnu-overlay tnu-overlay--center', sheetOnPhone && 'tnu-overlay--phonesheet', shown && 'tnu-overlay--shown')}>
      <div className="tnu-backdrop" onClick={closeOutside} aria-hidden="true" />
      <div ref={ref} className={cx('tnu-modal', size !== 'm' && `tnu-modal--${size}`, showX && 'tnu-modal--closable', icon && 'tnu-modal--icon', className)} role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1}>
        {showX && <IconButton icon="close" label={closeLabel} size={18} className="tnu-modal__close" onClick={requestClose} />}
        {icon && <div className="tnu-modal__icon">{icon}</div>}
        <h2 id={titleId} className="tnu-modal__title">{title}</h2>
        {children && <div className="tnu-modal__body">{children}</div>}
        {actions && <div className="tnu-modal__actions">{actions}</div>}
        {footer && <div className="tnu-modal__footer">{footer}</div>}
      </div>
    </div>, target);
}

/* ---------- ActionSheet ---------- */
export interface SheetAction { label: string; onClick: () => void; destructive?: boolean; icon?: IconName }
export function ActionSheet({ open, onClose, title, actions, cancelLabel = 'Cancel' }: { open: boolean; onClose: () => void; title?: ReactNode; actions: SheetAction[]; cancelLabel?: string }) {
  return (
    <BottomSheet open={open} onClose={onClose} title={title} className="tnu-sheet--actions">
      <div className="tnu-actions">
        {actions.map((a) => (
          <button key={a.label} type="button" className={cx('tnu-actions__item', a.destructive && 'tnu-actions__item--danger')} onClick={() => { onClose(); a.onClick(); }}>
            {a.icon && <Icon name={a.icon} size={22} />}<span>{a.label}</span>
          </button>
        ))}
      </div>
      <button type="button" className="tnu-actions__cancel" onClick={onClose}>{cancelLabel}</button>
    </BottomSheet>
  );
}

/* ---------- Toast ---------- */
export interface ToastOptions {
  text: ReactNode; tone?: 'default' | 'success' | 'error' | 'info' | 'warning'; icon?: IconName;
  /** Milliseconds before it disappears. Default 3000, or 6000 with an action. `0` keeps it until dismissed. */ duration?: number;
  /** Inline action (Undo, View). Clicking it runs `onClick` and dismisses the toast; with an action the default duration is 6s. */
  action?: { label: string; onClick: () => void };
  /** Show a close (X) button. Default: only under `appearance="cabinet"`. */ dismissible?: boolean; dismissLabel?: string;
}
export interface ToastItem extends ToastOptions { id: number }
/** Identical text and tone back to back replace each other instead of stacking. */
export const sameToast = (a: ToastOptions, b: ToastOptions) => a.text === b.text && a.tone === b.tone;
const TOAST_ICON = { success: 'check', error: 'warning', warning: 'warning', info: 'info' } as const;
const ToastCtx = createContext<{ show: (o: ToastOptions | string) => void } | null>(null);

/** The rendered stack, shared by `ToastProvider` and the provider-less `toast` API. */
export function ToastList({ items, dismiss }: { items: ToastItem[]; dismiss: (id: number) => void }) {
  return (
    <div className="tnu-toasts" role="status" aria-live="polite" aria-atomic="false">
      {items.map((t) => {
        const ico = t.icon ?? (t.tone && t.tone !== 'default' ? TOAST_ICON[t.tone] : undefined);
        const closable = t.dismissible ?? (typeof document !== 'undefined' && !!document.documentElement.dataset.tnuToastClose);
        return (
          <div key={t.id} className={cx('tnu-toast', t.tone && `tnu-toast--${t.tone}`)}>
            {ico && <Icon name={ico} size={20} />}
            <span>{t.text}</span>
            {t.action && <button type="button" className="tnu-toast__action" onClick={() => { haptic('light'); dismiss(t.id); t.action!.onClick(); }}>{t.action.label}</button>}
            {closable && <button type="button" className="tnu-toast__close" aria-label={t.dismissLabel ?? 'Dismiss'} onClick={() => dismiss(t.id)}><Icon name="close" size={14} /></button>}
          </div>
        );
      })}
    </div>
  );
}
export function toastHaptic(tone: ToastOptions['tone']) { haptic(tone === 'error' ? 'error' : tone === 'success' ? 'success' : tone === 'warning' ? 'warning' : 'light'); }

/** `portalFrom`: an embedded root (`AppRoot embedded` passes its own). Its stack then renders in the body-level portal host shared with the other overlays, so a clipped, transformed or short host container cannot cut or misplace a toast. The host is created with the first toast. */
export function ToastProvider({ children, portalFrom }: { children: ReactNode; portalFrom?: React.RefObject<HTMLElement | null> }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const [target, setTarget] = useState<HTMLElement | null>(null);
  const has = items.length > 0;
  useEffect(() => { const el = portalFrom?.current; if (el && has) setTarget((cur) => (cur && cur.isConnected ? cur : mirrorRoot(el))); }, [portalFrom, has]);
  const seq = useRef(0);
  const dismiss = useCallback((id: number) => setItems((l) => l.filter((x) => x.id !== id)), []);
  const show = useCallback((o: ToastOptions | string) => {
    const t: ToastItem = { id: ++seq.current, ...(typeof o === 'string' ? { text: o } : o) };
    toastHaptic(t.tone);
    setItems((l) => [...l.filter((x) => !sameToast(x, t)).slice(-2), t]);
    const ms = t.duration ?? (t.action ? 6000 : 3000);
    if (ms > 0) setTimeout(() => dismiss(t.id), ms);
  }, [dismiss]);
  const ctx = useMemo(() => ({ show }), [show]);
  return (
    <ToastCtx.Provider value={ctx}>
      {children}
      {portalFrom ? target && createPortal(<ToastList items={items} dismiss={dismiss} />, target) : <ToastList items={items} dismiss={dismiss} />}
    </ToastCtx.Provider>
  );
}

/** Queue + haptic toasts. Inside an `AppRoot`/`ToastProvider` it uses that stack; anywhere else it falls back to the provider-less `toast` API. */
export function useToast(): { show: (o: ToastOptions | string) => void } {
  return useContext(ToastCtx) ?? fallbackToast;
}
let fallbackToast: { show: (o: ToastOptions | string) => void } = { show: () => {} };
/** @internal Wired by dialogs.tsx so the provider-less host does not pull react-dom/client into overlays. */
export function setFallbackToast(f: typeof fallbackToast) { fallbackToast = f; }

/* ---------- Tooltip ---------- */
type Side = 'top' | 'bottom' | 'start' | 'end';
export interface TooltipProps {
  text: string; children: ReactNode;
  /** Preferred side of the trigger. It flips to the opposite side when there is no room; `auto` picks whichever side fits (top first). Default `top`. `start`/`end` are inline-start/inline-end for LTR: left/right. */
  placement?: Side | 'auto';
  /** Hover delay in ms before showing (keyboard focus and long-press show immediately). Default 0. */ delay?: number;
}
/** Hover, focus and touch long-press tooltip. Esc dismisses; the bubble stays inside the viewport (flips sides and slides sideways). */
export function Tooltip({ text, children, placement = 'top', delay = 0 }: TooltipProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<Side>(placement === 'auto' ? 'top' : placement);
  const wrap = useRef<HTMLSpanElement>(null);
  const bubble = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const show = (ms: number) => { clearTimeout(timer.current); if (ms <= 0) setOpen(true); else timer.current = setTimeout(() => setOpen(true), ms); };
  const hide = useCallback(() => { clearTimeout(timer.current); setOpen(false); }, []);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') hide(); };
    document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k);
  }, [open, hide]);
  useLayoutEffect(() => {
    const w = wrap.current, b = bubble.current;
    if (!open || !w || !b) return;
    const r = w.getBoundingClientRect(), bw = b.offsetWidth, bh = b.offsetHeight, gap = 6, vw = window.innerWidth, vh = window.innerHeight;
    const fits: Record<Side, boolean> = { top: r.top - bh - gap >= 0, bottom: r.bottom + bh + gap <= vh, start: r.left - bw - gap >= 0, end: r.right + bw + gap <= vw };
    const opposite: Record<Side, Side> = { top: 'bottom', bottom: 'top', start: 'end', end: 'start' };
    let next: Side = placement === 'auto' ? 'top' : placement;
    if (!fits[next]) { if (placement === 'auto') next = fits.bottom ? 'bottom' : fits.end ? 'end' : fits.start ? 'start' : 'top'; else if (fits[opposite[next]]) next = opposite[next]; }
    setSide(next);
    if (next === 'top' || next === 'bottom') {
      const left = r.left + r.width / 2 - bw / 2;
      b.style.setProperty('--tnu-tip-dx', `${Math.min(Math.max(left, 8), Math.max(8, vw - bw - 8)) - left}px`);
    } else b.style.removeProperty('--tnu-tip-dx');
  }, [open, placement, text]);
  return (
    <span ref={wrap} className={cx('tnu-tooltip', side !== 'top' && `tnu-tooltip--${side}`)} data-open={open || undefined} aria-describedby={id}
      onMouseEnter={() => show(delay)} onMouseLeave={hide} onFocus={() => show(0)} onBlur={hide}
      onTouchStart={() => { clearTimeout(timer.current); timer.current = setTimeout(() => { setOpen(true); timer.current = setTimeout(() => setOpen(false), 2500); }, 500); }}
      onTouchEnd={() => { if (!open) clearTimeout(timer.current); }} onTouchMove={() => { if (!open) clearTimeout(timer.current); }}>
      {children}<span ref={bubble} id={id} role="tooltip" className="tnu-tooltip__bubble">{text}</span>
    </span>
  );
}
