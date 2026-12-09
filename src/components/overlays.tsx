'use client';
import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useSwipeBehavior } from '../hooks/device';
import { haptic } from '../hooks/webapp';
import { Icon, type IconName } from './icons';
import { useEscape } from './primitives';
import { cx } from './util';

const FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/** Initial focus skips the screen-reader-only close button and the resize handle so no focus ring pops up on open. */
const FOCUSABLE_VISIBLE = FOCUSABLE.split(',').map((x) => `${x}:not(.tnu-sr):not(.tnu-sheet__grab)`).join(',');

/** Portal target inside the themed root so CSS variables apply; falls back to body. */
function usePortalTarget(): HTMLElement | null {
  const [t, setT] = useState<HTMLElement | null>(null);
  useEffect(() => { setT((document.querySelector('.tnu-root') as HTMLElement | null) ?? document.body); }, []);
  return t;
}

/** Focus trap + restore, Esc to close, scroll lock. */
function useDialog(open: boolean, onClose: () => void, ref: React.RefObject<HTMLElement | null>, focusRoot = false) {
  useEscape(open, onClose);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const root = ref.current;
    document.documentElement.classList.add('tnu-lock');
    (root?.querySelector<HTMLElement>('[data-autofocus]') ?? (focusRoot ? null : root?.querySelector<HTMLElement>(FOCUSABLE_VISIBLE)) ?? root)?.focus({ preventScroll: true });
    const trap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !root) return;
      const items = [...root.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (!items.length) { e.preventDefault(); return; }
      const first = items[0]!, last = items[items.length - 1]!;
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', trap);
    return () => { document.removeEventListener('keydown', trap); document.documentElement.classList.remove('tnu-lock'); prev?.focus?.({ preventScroll: true }); };
  }, [open, ref, focusRoot]);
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
  const target = usePortalTarget();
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

/* ---------- Modal ---------- */
export interface ModalProps { open: boolean; onClose: () => void; title: ReactNode; children?: ReactNode; actions?: ReactNode; className?: string }
export function Modal({ open, onClose, title, children, actions, className }: ModalProps) {
  const target = usePortalTarget();
  const { mounted, shown } = usePresence(open, 200);
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useDialog(open && shown, onClose, ref);
  if (!mounted || !target) return null;
  return createPortal(
    <div className={cx('tnu-overlay tnu-overlay--center', shown && 'tnu-overlay--shown')}>
      <div className="tnu-backdrop" onClick={onClose} aria-hidden="true" />
      <div ref={ref} className={cx('tnu-modal', className)} role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1}>
        <h2 id={titleId} className="tnu-modal__title">{title}</h2>
        {children && <div className="tnu-modal__body">{children}</div>}
        {actions && <div className="tnu-modal__actions">{actions}</div>}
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
export interface ToastOptions { text: ReactNode; tone?: 'default' | 'success' | 'error'; duration?: number; icon?: IconName }
interface ToastItem extends ToastOptions { id: number }
const ToastCtx = createContext<{ show: (o: ToastOptions | string) => void } | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const seq = useRef(0);
  const show = useCallback((o: ToastOptions | string) => {
    const t: ToastItem = { id: ++seq.current, ...(typeof o === 'string' ? { text: o } : o) };
    haptic(t.tone === 'error' ? 'error' : t.tone === 'success' ? 'success' : 'light');
    setItems((l) => [...l.slice(-2), t]);
    setTimeout(() => setItems((l) => l.filter((x) => x.id !== t.id)), t.duration ?? 3000);
  }, []);
  const ctx = useMemo(() => ({ show }), [show]);
  return (
    <ToastCtx.Provider value={ctx}>
      {children}
      <div className="tnu-toasts" role="status" aria-live="polite" aria-atomic="false">
        {items.map((t) => (
          <div key={t.id} className={cx('tnu-toast', t.tone && `tnu-toast--${t.tone}`)}>
            {(t.icon || t.tone === 'success' || t.tone === 'error') && <Icon name={t.icon ?? (t.tone === 'success' ? 'check' : 'warning')} size={20} />}
            <span>{t.text}</span>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

/** Queue + haptic toasts. Works without a provider (no-op) so isolated components do not crash. */
export function useToast(): { show: (o: ToastOptions | string) => void } {
  return useContext(ToastCtx) ?? { show: () => {} };
}

/* ---------- Tooltip ---------- */
export function Tooltip({ text, children }: { text: string; children: ReactNode }) {
  const id = useId();
  return <span className="tnu-tooltip" aria-describedby={id}>{children}<span id={id} role="tooltip" className="tnu-tooltip__bubble">{text}</span></span>;
}
