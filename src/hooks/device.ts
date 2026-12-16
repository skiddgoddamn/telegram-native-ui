'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useWebAppState } from './core';
import { canVibrate, getWebApp, haptic, openTelegramLink, supports, type LocationData } from './webapp';

/** Haptics; every method is a no-op outside Telegram or on clients without HapticFeedback (Bot API 6.1). */
export function useHaptics() {
  return useMemo(() => ({
    supported: supports('6.1') || canVibrate(),
    impact: (s: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft' = 'light') => haptic(s),
    notify: (t: 'success' | 'error' | 'warning') => haptic(t),
    selection: () => haptic('selection'),
  }), []);
}

const LS = 'tnu:';
/** CloudStorage (Bot API 6.9) with a localStorage fallback so previews and old clients keep working. */
export function useCloudStorage() {
  return useMemo(() => {
    const cs = () => (supports('6.9') ? getWebApp()?.CloudStorage : undefined);
    const ls = () => { try { return window.localStorage; } catch { return undefined; } };
    return {
      get: (key: string) => new Promise<string | null>((res) => {
        const c = cs();
        if (c) c.getItem(key, (err, v) => res(err || v === undefined || v === '' ? null : v));
        else res(ls()?.getItem(LS + key) ?? null);
      }),
      set: (key: string, value: string) => new Promise<boolean>((res) => {
        const c = cs();
        if (c) c.setItem(key, value, (err) => res(!err));
        else { ls()?.setItem(LS + key, value); res(true); }
      }),
      remove: (key: string) => new Promise<boolean>((res) => {
        const c = cs();
        if (c) c.removeItem(key, (err) => res(!err));
        else { ls()?.removeItem(LS + key); res(true); }
      }),
      native: supports('6.9'),
    };
  }, []);
}

/** Biometrics (Bot API 7.2). All calls resolve to false/undefined when unsupported. */
export function useBiometrics() {
  const state = useWebAppState((a) => {
    const b = a.BiometricManager;
    return { supported: supports('7.2') && !!b, inited: !!b?.isInited, available: !!b?.isBiometricAvailable, type: b?.biometricType ?? 'unknown', granted: !!b?.isAccessGranted, tokenSaved: !!b?.isBiometricTokenSaved };
  }, ['biometricManagerUpdated'], { supported: false, inited: false, available: false, type: 'unknown', granted: false, tokenSaved: false });
  const m = () => (supports('7.2') ? getWebApp()?.BiometricManager : undefined);
  return {
    ...state,
    init: () => new Promise<boolean>((res) => { const b = m(); if (!b) return res(false); b.init(() => res(true)); }),
    requestAccess: (reason?: string) => new Promise<boolean>((res) => { const b = m(); if (!b) return res(false); b.requestAccess({ reason }, res); }),
    authenticate: (reason?: string) => new Promise<{ ok: boolean; token?: string }>((res) => { const b = m(); if (!b) return res({ ok: false }); b.authenticate({ reason }, (ok, token) => res({ ok, token })); }),
    updateToken: (token: string) => new Promise<boolean>((res) => { const b = m(); if (!b) return res(false); b.updateBiometricToken(token, res); }),
  };
}

/** Location (Bot API 8.0). `supported`, `denied` (asked and refused: offer `openSettings()`), `request()` resolves coordinates or null. No navigator.geolocation fallback: outside Telegram `request()` resolves null. Never throws. */
export function useLocation() {
  const state = useWebAppState((a) => {
    const l = a.LocationManager;
    return { supported: supports('8.0') && !!l, inited: !!l?.isInited, available: !!l?.isLocationAvailable, granted: !!l?.isAccessGranted, requested: !!l?.isAccessRequested, denied: !!l?.isAccessRequested && !l?.isAccessGranted };
  }, ['locationManagerUpdated'], { supported: false, inited: false, available: false, granted: false, requested: false, denied: false });
  const m = () => (supports('8.0') ? getWebApp()?.LocationManager : undefined);
  const init = () => new Promise<boolean>((res) => {
    const l = m();
    if (!l) return res(false);
    if (l.isInited) return res(true);
    try { l.init(() => res(true)); } catch { res(false); }
  });
  const request = async (): Promise<LocationData | null> => {
    try {
      if (!(await init())) return null;
      const l = m();
      if (!l) return null;
      return await new Promise<LocationData | null>((res) => { try { l.getLocation((d) => res(d ?? null)); } catch { res(null); } });
    } catch { return null; }
  };
  return { ...state, init, request, openSettings: () => { try { m()?.openSettings(); } catch { /* ignore */ } } };
}

export type InvoiceStatus = 'paid' | 'cancelled' | 'failed' | 'pending' | 'unsupported';
/** Telegram Stars / invoice flow: `pay(invoiceLink)` resolves with the final status. Create the link on your backend (createInvoiceLink). */
export function useStarsPayment() {
  const [pending, setPending] = useState(false);
  const pay = useCallback((invoiceLink: string) => new Promise<InvoiceStatus>((res) => {
    const app = getWebApp();
    if (!app?.openInvoice || !supports('6.1')) return res('unsupported');
    setPending(true);
    app.openInvoice(invoiceLink, (s) => { setPending(false); res(s as InvoiceStatus); });
  }), []);
  return { pay, pending, supported: supports('6.1') };
}

/** Ask Telegram to confirm before the user closes the app. Enabled while `enabled` is true. */
export function useClosingConfirmation(enabled = true) {
  useEffect(() => {
    const app = getWebApp();
    if (!app?.enableClosingConfirmation || !enabled) return;
    app.enableClosingConfirmation();
    return () => app.disableClosingConfirmation?.();
  }, [enabled]);
}

/** Disable the vertical swipe-to-close gesture (Bot API 7.7) while mounted, e.g. for sheets and composers. */
export function useSwipeBehavior(disableVerticalSwipes = true) {
  useEffect(() => {
    const app = getWebApp();
    if (!app?.disableVerticalSwipes || !supports('7.7') || !disableVerticalSwipes) return;
    app.disableVerticalSwipes();
    return () => app.enableVerticalSwipes?.();
  }, [disableVerticalSwipes]);
}

export interface PopupButton { id?: string; type?: 'default' | 'ok' | 'close' | 'cancel' | 'destructive'; text?: string }
export interface PopupParams { title?: string; message: string; buttons?: PopupButton[] }

/**
 * Native popups (iOS UIAlertController / Android AlertDialog drawn by Telegram) with graceful fallback to window.confirm/alert.
 * Prefer these to the kit's `Modal` and `ActionSheet`, which are fallbacks for custom content. `show` resolves with the pressed button id.
 */
export function usePopup() {
  return useMemo(() => ({
    show: (p: PopupParams) => new Promise<string | undefined>((res) => {
      const app = getWebApp();
      if (app?.showPopup && supports('6.2')) { app.showPopup(p, res); return; }
      const buttons = p.buttons ?? [{ id: 'ok', type: 'ok' }];
      const text = [p.title, p.message].filter(Boolean).join('\n\n');
      if (typeof window === 'undefined') return res(undefined);
      if (buttons.length < 2) { window.alert(text); return res(buttons[0]?.id); }
      const ok = window.confirm(text);
      res(ok ? (buttons.find((b) => b.type === 'ok' || b.type === 'destructive' || b.type === 'default') ?? buttons[0])?.id : buttons.find((b) => b.type === 'cancel' || b.type === 'close')?.id);
    }),
    confirm: (message: string) => new Promise<boolean>((res) => {
      const app = getWebApp();
      if (app?.showConfirm && supports('6.2')) app.showConfirm(message, res);
      else res(typeof window !== 'undefined' ? window.confirm(message) : false);
    }),
    alert: (message: string) => new Promise<void>((res) => {
      const app = getWebApp();
      if (app?.showAlert && supports('6.2')) app.showAlert(message, () => res());
      else { if (typeof window !== 'undefined') window.alert(message); res(); }
    }),
  }), []);
}

export function useQrScanner() {
  return useMemo(() => ({
    supported: supports('6.4'),
    scan: (text?: string) => new Promise<string | null>((res) => {
      const app = getWebApp();
      if (!app?.showScanQrPopup || !supports('6.4')) return res(null);
      app.showScanQrPopup({ text }, (v) => { app.closeScanQrPopup?.(); res(v); return true; });
    }),
  }), []);
}

export function useShare() {
  return useMemo(() => ({
    shareToStory: (mediaUrl: string, params?: object) => { if (supports('7.8')) getWebApp()?.shareToStory?.(mediaUrl, params); },
    shareMessage: (preparedId: string) => new Promise<boolean>((res) => { const a = getWebApp(); if (!a?.shareMessage || !supports('8.0')) return res(false); a.shareMessage(preparedId, res); }),
    /** Opens Telegram's share sheet for a link: https://t.me/share/url?url=&text= */
    shareLink: (url: string, text?: string) => openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(url)}${text ? `&text=${encodeURIComponent(text)}` : ''}`),
    supportsStory: supports('7.8'),
  }), []);
}

export function useHomeScreen() {
  const [status, setStatus] = useState<string>('unknown');
  useEffect(() => {
    const app = getWebApp();
    if (!app?.checkHomeScreenStatus || !supports('8.0')) { setStatus('unsupported'); return; }
    app.checkHomeScreenStatus(setStatus);
    const f = (e?: { status?: string }) => e?.status && setStatus(e.status);
    app.onEvent('homeScreenAdded', () => setStatus('added'));
    app.onEvent('homeScreenChecked', f);
    return () => { app.offEvent('homeScreenChecked', f); };
  }, []);
  return { status, supported: status !== 'unsupported', add: () => getWebApp()?.addToHomeScreen?.() };
}

export interface VisualViewportState { height: number; offsetTop: number }
/**
 * Pins a full-screen layout (chat) to the visual viewport. On iOS Safari the on-screen keyboard shrinks the visual
 * viewport without resizing the layout viewport, so `100dvh` stays tall and the composer hides behind the keyboard.
 * While mounted it writes `--tnu-vvh` (visual viewport height) and `--tnu-vvt` (its offset from the top) on
 * `<html>`, undoes the page scroll iOS adds when the keyboard opens, and sets `overscroll-behavior: none` on html/body.
 * Size the chat root with `position: fixed; top: var(--tnu-vvt, 0px); height: var(--tnu-vvh, 100dvh)`; only the
 * message list scrolls. Keep the input at 16px or more, otherwise iOS zooms in.
 */
export function useVisualViewport(enabled = true): VisualViewportState {
  const [state, setState] = useState<VisualViewportState>({ height: 0, offsetTop: 0 });
  useEffect(() => {
    const vv = typeof window === 'undefined' ? undefined : window.visualViewport;
    if (!enabled || !vv) return;
    const root = document.documentElement;
    const prevHtml = root.style.overscrollBehavior;
    const prevBody = document.body.style.overscrollBehavior;
    root.style.overscrollBehavior = 'none';
    document.body.style.overscrollBehavior = 'none';
    const sync = () => {
      const height = Math.round(vv.height);
      const offsetTop = Math.round(vv.offsetTop);
      root.style.setProperty('--tnu-vvh', height + 'px');
      root.style.setProperty('--tnu-vvt', offsetTop + 'px');
      setState((s) => (s.height === height && s.offsetTop === offsetTop ? s : { height, offsetTop }));
      if (window.scrollY !== 0) window.scrollTo(0, 0);
    };
    sync();
    vv.addEventListener('resize', sync);
    vv.addEventListener('scroll', sync);
    window.addEventListener('scroll', sync, { passive: true });
    return () => {
      vv.removeEventListener('resize', sync);
      vv.removeEventListener('scroll', sync);
      window.removeEventListener('scroll', sync);
      root.style.removeProperty('--tnu-vvh');
      root.style.removeProperty('--tnu-vvt');
      root.style.overscrollBehavior = prevHtml;
      document.body.style.overscrollBehavior = prevBody;
    };
  }, [enabled]);
  return state;
}
