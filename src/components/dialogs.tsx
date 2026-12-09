'use client';
import { useState, useSyncExternalStore, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { getWebApp, supports } from '../hooks/webapp';
import { syncTelegramTheme } from '../theme/apply';
import { Modal, ToastList, setFallbackToast, sameToast, toastHaptic, type ToastItem, type ToastOptions } from './overlays';
import { Icon } from './icons';
import { Button, Input } from './primitives';
import { cx } from './util';

export interface DialogOptions {
  title?: string; okLabel?: string; cancelLabel?: string; destructive?: boolean;
  /** Badge above the title: `'warning'`/`'danger'` draw a tinted circle with a warning icon, any node is shown as given. Default: a danger badge for `destructive` confirms in `appearance="cabinet"`, none otherwise. */
  icon?: ReactNode | 'warning' | 'danger';
  /** Corner close (X) button. Default: shown in `appearance="cabinet"`, hidden otherwise. */ closeButton?: boolean;
}
export interface PromptOptions extends DialogOptions {
  defaultValue?: string; placeholder?: string; inputLabel?: string; maxLength?: number; multiline?: never;
  /** Return an error message to keep the dialog open. */ validate?: (value: string) => string | undefined | null | false;
}
export interface Choice<T> { value: T; label: string; destructive?: boolean }

type Item =
  | { kind: 'alert'; message: ReactNode; o: DialogOptions; done: () => void }
  | { kind: 'confirm'; message: ReactNode; o: DialogOptions; done: (v: boolean) => void }
  | { kind: 'prompt'; message: ReactNode; o: PromptOptions; done: (v: string | null) => void }
  | { kind: 'choice'; message: ReactNode; o: DialogOptions; choices: Choice<unknown>[]; done: (v: unknown) => void };

const queue: Item[] = [];
const listeners = new Set<() => void>();
let snapshot: Item | undefined;
let mounted = false;
const emit = () => { snapshot = queue[0]; listeners.forEach((l) => l()); };
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
function settle(item: Item) { const i = queue.indexOf(item); if (i >= 0) queue.splice(i, 1); emit(); }

/** Mounts the dialog host once, in its own React root: no provider is needed and it works from non-React code. */
function ensureHost() {
  if (mounted || typeof document === 'undefined') return;
  mounted = true;
  const el = document.createElement('div');
  el.className = 'tnu-root tnu-dialoghost';
  const ap = document.documentElement.dataset.tnuAppearance; if (ap) { el.dataset.appearance = ap; el.dataset.platform = 'web'; }
  document.body.appendChild(el);
  syncTelegramTheme({ target: el });
  createRoot(el).render(<DialogHost />);
}
function push(item: Item) { queue.push(item); ensureHost(); emit(); }

/** Telegram's native popup only shows plain text, so a node message goes to the kit's own modal. */
const nativePopup = (message: ReactNode) => { const a = getWebApp(); return typeof message === 'string' && a?.showPopup && supports('6.2') ? a : undefined; };

export const dialog = {
  /** Message (text or any node) with one OK button. Resolves when dismissed. Uses Telegram's native popup inside Telegram. */
  alert(message: ReactNode, o: DialogOptions = {}): Promise<void> {
    if (typeof document === 'undefined') return Promise.resolve();
    return new Promise((res) => {
      const tg = nativePopup(message);
      if (tg) { tg.showPopup!({ title: o.title, message: message as string, buttons: [{ id: 'ok', type: 'ok', text: o.okLabel }] }, () => res()); return; }
      push({ kind: 'alert', message, o, done: res });
    });
  },
  /** OK/Cancel question. Resolves `true` on OK, `false` on Cancel, Escape or backdrop. `destructive` styles the OK button as destructive. */
  confirm(message: ReactNode, o: DialogOptions = {}): Promise<boolean> {
    if (typeof document === 'undefined') return Promise.resolve(false);
    return new Promise((res) => {
      const tg = nativePopup(message);
      if (tg) {
        tg.showPopup!({ title: o.title, message: message as string, buttons: [{ id: 'cancel', type: 'cancel', text: o.cancelLabel ?? 'Cancel' }, { id: 'ok', type: o.destructive ? 'destructive' : 'default', text: o.okLabel ?? 'OK' }] }, (id) => res(id === 'ok'));
        return;
      }
      push({ kind: 'confirm', message, o, done: res });
    });
  },
  /** Text question. Resolves the trimmed text, or `null` when cancelled. Telegram has no native text popup, so this is always the kit's modal. */
  prompt(message: ReactNode, o: PromptOptions = {}): Promise<string | null> {
    if (typeof document === 'undefined') return Promise.resolve(null);
    return new Promise((res) => push({ kind: 'prompt', message, o, done: res }));
  },
  /** Pick one of several actions. Resolves the chosen `value`, or `null` when cancelled. Up to 3 choices use Telegram's native popup inside Telegram. */
  choice<T>(message: ReactNode, choices: Choice<T>[], o: DialogOptions = {}): Promise<T | null> {
    if (typeof document === 'undefined') return Promise.resolve(null);
    return new Promise((res) => {
      const tg = nativePopup(message);
      if (tg && choices.length > 0 && choices.length <= 2) {
        tg.showPopup!({ title: o.title, message: message as string, buttons: [...choices.map((c, i) => ({ id: String(i), type: c.destructive ? 'destructive' : 'default', text: c.label })), { id: 'cancel', type: 'cancel', text: o.cancelLabel ?? 'Cancel' }] },
          (id) => { const c = id && id !== 'cancel' ? choices[Number(id)] : undefined; res(c ? c.value : null); });
        return;
      }
      push({ kind: 'choice', message, o, choices: choices as Choice<unknown>[], done: res as (v: unknown) => void });
    });
  },
};

/** The same functions as `dialog`, for components. No provider required. */
export function useDialog() { return dialog; }

function DialogHost() {
  const item = useSyncExternalStore(subscribe, () => snapshot, () => undefined);
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [lastItem, setLastItem] = useState<Item | undefined>();
  if (item !== lastItem) { setLastItem(item); if (item?.kind === 'prompt') setText(item.o.defaultValue ?? ''); setError(null); }
  if (!item) return null;
  const cancel = () => { if (item.kind === 'alert') item.done(); else if (item.kind === 'confirm') item.done(false); else item.done(null); settle(item); };
  const ok = () => {
    if (item.kind === 'alert') item.done();
    else if (item.kind === 'confirm') item.done(true);
    else if (item.kind === 'prompt') {
      const v = text.trim(); const msg = item.o.validate?.(v);
      if (msg) { setError(msg); return; }
      item.done(v);
    }
    settle(item);
  };
  const cancelLabel = item.o.cancelLabel ?? 'Cancel', okLabel = item.o.okLabel ?? 'OK';
  let body: ReactNode = <p className="tnu-dialog__msg">{item.message}</p>;
  let actions: ReactNode;
  if (item.kind === 'choice') {
    const it = item;
    actions = <>{it.choices.map((c, i) => <Button key={i} variant={c.destructive ? 'danger' : 'plain'} onClick={() => { it.done(c.value); settle(it); }}>{c.label}</Button>)}<Button variant="plain" onClick={cancel}>{cancelLabel}</Button></>;
  } else if (item.kind === 'alert') {
    actions = <Button variant="plain" data-autofocus onClick={ok}>{okLabel}</Button>;
  } else {
    actions = <><Button variant="plain" onClick={cancel}>{cancelLabel}</Button><Button variant={item.o.destructive ? 'danger' : 'plain'} data-autofocus={item.kind === 'confirm' ? true : undefined} onClick={ok}>{okLabel}</Button></>;
  }
  if (item.kind === 'prompt') {
    body = (
      <form className="tnu-dialog__form" onSubmit={(e) => { e.preventDefault(); ok(); }}>
        <p className="tnu-dialog__msg">{item.message}</p>
        <Input label={item.o.inputLabel} aria-label={item.o.inputLabel ?? (typeof item.message === 'string' ? item.message : 'Value')} value={text} placeholder={item.o.placeholder} maxLength={item.o.maxLength} error={error ?? undefined}
          data-autofocus onChange={(e) => { setText(e.target.value); if (error) setError(null); }} />
      </form>
    );
  }
  const cabinet = typeof document !== 'undefined' && !!document.documentElement.dataset.tnuAppearance;
  const ic = item.o.icon ?? (cabinet && item.kind === 'confirm' && item.o.destructive ? 'danger' : undefined);
  const badge = ic === 'warning' || ic === 'danger' ? <span className={cx('tnu-dialog__badge', `tnu-dialog__badge--${ic}`)} aria-hidden="true"><Icon name="warning" size={20} /></span> : ic ? <span className="tnu-dialog__badge" aria-hidden="true">{ic}</span> : null;
  return <Modal open onClose={cancel} closeButton={item.o.closeButton ?? cabinet} icon={badge} title={item.o.title ?? (item.kind === 'confirm' ? 'Confirm' : item.kind === 'prompt' ? 'Enter a value' : item.kind === 'choice' ? 'Choose' : 'Notice')} actions={actions}>{body}</Modal>;
}

/* ---------- toast without a provider ---------- */
let toasts: ToastItem[] = [];
let toastSeq = 0, toastMounted = false, toastEl: HTMLElement | undefined;
const toastListeners = new Set<() => void>();
const toastEmit = () => { toasts = [...toasts]; toastListeners.forEach((l) => l()); };
const toastSub = (l: () => void) => { toastListeners.add(l); return () => { toastListeners.delete(l); }; };
const toastDismiss = (id: number) => { toasts = toasts.filter((t) => t.id !== id); toastEmit(); };
function ToastHost() {
  const items = useSyncExternalStore(toastSub, () => toasts, () => toasts);
  return <ToastList items={items} dismiss={toastDismiss} />;
}
function showToast(o: ToastOptions | string) {
  if (typeof document === 'undefined') return;
  if (!toastMounted) {
    toastMounted = true;
    const el = document.createElement('div'); el.className = 'tnu-root tnu-toasthost'; toastEl = el; document.body.appendChild(el);
    syncTelegramTheme({ target: el }); createRoot(el).render(<ToastHost />);
  }
  /* Re-read on every call: AppRoot sets the appearance in an effect that can run after the first toast. */
  if (toastEl) { const ap = document.documentElement.dataset.tnuAppearance; if (ap) { toastEl.dataset.appearance = ap; toastEl.dataset.platform = 'web'; } else delete toastEl.dataset.appearance; }
  const t: ToastItem = { id: ++toastSeq, ...(typeof o === 'string' ? { text: o } : o) };
  toastHaptic(t.tone);
  toasts = [...toasts.filter((x) => !sameToast(x, t)).slice(-2), t]; toastEmit();
  const ms = t.duration ?? (t.action ? 6000 : 3000);
  if (ms > 0) setTimeout(() => toastDismiss(t.id), ms);
}
setFallbackToast({ show: showToast });
/**
 * Toasts without an `AppRoot` or provider: mounts its own themed host on first use, so it works from any component or from plain code.
 * `toast('Saved')`, `toast.success('Saved')`, `toast.warning('Low balance', { duration: 8000 })`.
 */
export const toast = Object.assign((o: ToastOptions | string) => showToast(o), {
  show: showToast,
  ...Object.fromEntries((['success', 'error', 'info', 'warning'] as const).map((tone) => [tone, (text: ToastOptions['text'], o: Omit<ToastOptions, 'text' | 'tone'> = {}) => showToast({ ...o, text, tone })])) as Record<'success' | 'error' | 'info' | 'warning', (text: ToastOptions['text'], o?: Omit<ToastOptions, 'text' | 'tone'>) => void>,
});
