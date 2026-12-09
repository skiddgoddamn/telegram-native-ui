'use client';
import { useCallback, useEffect, useState } from 'react';
import { getWebApp, isTMA, onWebAppReady, supports, type Insets, type TelegramWebApp } from './webapp';

/** Reads a value from the WebApp after mount and re-reads on the given Telegram events. SSR/hydration safe: first render uses `fallback`. */
export function useWebAppState<T>(read: (app: TelegramWebApp) => T, events: string[], fallback: T): T {
  const [value, setValue] = useState<T>(fallback);
  useEffect(() => {
    let off = () => {};
    const cancel = onWebAppReady((app) => {
      const update = () => setValue(read(app));
      update();
      events.forEach((e) => app.onEvent(e, update));
      off = () => events.forEach((e) => app.offEvent(e, update));
    });
    return () => { cancel(); off(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return value;
}

export interface TelegramInfo { ready: boolean; isTMA: boolean; platform: string; version: string; user?: TelegramWebApp['initDataUnsafe']['user']; startParam?: string }

/** WebApp presence. `ready` flips to true after mount (calls `WebApp.ready()` + `expand()` once). */
export function useTelegram(): TelegramInfo {
  const [info, setInfo] = useState<TelegramInfo>({ ready: false, isTMA: false, platform: 'unknown', version: '0' });
  useEffect(() => {
    const read = (app: TelegramWebApp | undefined) => setInfo({
      ready: true, isTMA: isTMA(), platform: app?.platform ?? 'unknown', version: app?.version ?? '0',
      user: app?.initDataUnsafe?.user, startParam: app?.initDataUnsafe?.start_param,
    });
    const app = getWebApp();
    if (app) { try { app.ready(); app.expand(); } catch { /* ignore */ } }
    read(app);
    // SDK loaded after mount: `ready` is already true, the Telegram fields fill in once it appears.
    if (app) return;
    return onWebAppReady((a) => { try { a.ready(); a.expand(); } catch { /* ignore */ } read(a); });
  }, []);
  return info;
}

/**
 * Raw signed `initData` string to POST to YOUR backend for validation (see `validateInitData` in `/server`).
 * `initDataUnsafe` is exposed only for display; never trust it.
 */
export function useInitData(): { raw: string; unsafe: TelegramWebApp['initDataUnsafe'] | undefined } {
  const [v, setV] = useState<{ raw: string; unsafe: TelegramWebApp['initDataUnsafe'] | undefined }>({ raw: '', unsafe: undefined });
  useEffect(() => onWebAppReady((a) => setV({ raw: a.initData, unsafe: a.initDataUnsafe })), []);
  return v;
}

export const useThemeParams = () => useWebAppState((a) => ({ ...a.themeParams }), ['themeChanged'], {} as Record<string, string | undefined>);
export const useColorScheme = (): 'light' | 'dark' | undefined => useWebAppState((a) => a.colorScheme, ['themeChanged'], undefined as 'light' | 'dark' | undefined);

export function useViewport(): { height: number; stableHeight: number; isExpanded: boolean } {
  return useWebAppState((a) => ({ height: a.viewportHeight, stableHeight: a.viewportStableHeight, isExpanded: a.isExpanded }), ['viewportChanged'], { height: 0, stableHeight: 0, isExpanded: false });
}

const ZERO: Insets = { top: 0, bottom: 0, left: 0, right: 0 };
/** Device safe area + Telegram content safe area (header buttons in fullscreen), in px. */
export function useSafeArea(): { safe: Insets; content: Insets; supported: boolean } {
  return useWebAppState((a) => ({ safe: a.safeAreaInset ?? ZERO, content: a.contentSafeAreaInset ?? ZERO, supported: supports('8.0') }), ['safeAreaChanged', 'contentSafeAreaChanged'], { safe: ZERO, content: ZERO, supported: false });
}

export function useFullscreen(): { supported: boolean; isFullscreen: boolean; request(): void; exit(): void; lockOrientation(): void; unlockOrientation(): void } {
  const isFullscreen = useWebAppState((a) => !!a.isFullscreen, ['fullscreenChanged'], false);
  const supported = useWebAppState(() => supports('8.0'), [], false);
  return {
    supported, isFullscreen,
    request: useCallback(() => { if (supports('8.0')) getWebApp()?.requestFullscreen?.(); }, []),
    exit: useCallback(() => { if (supports('8.0')) getWebApp()?.exitFullscreen?.(); }, []),
    lockOrientation: useCallback(() => { if (supports('8.0')) getWebApp()?.lockOrientation?.(); }, []),
    unlockOrientation: useCallback(() => { if (supports('8.0')) getWebApp()?.unlockOrientation?.(); }, []),
  };
}

/**
 * Page change the BotFather way: a 200ms cross-fade with a 1.02 -> 1 scale via the View Transitions API (styles in styles.css).
 * Call it around the state/route update that swaps the screen. Without the API, with reduced motion, or on the server the update just runs.
 */
export function startPageTransition(update: () => void): void {
  const d = typeof document !== 'undefined' ? (document as Document & { startViewTransition?: (cb: () => void) => unknown }) : undefined;
  const reduced = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!d?.startViewTransition || reduced) { update(); return; }
  d.startViewTransition(update);
}
