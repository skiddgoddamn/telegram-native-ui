'use client';
import { useEffect, useRef, useState, type HTMLAttributes } from 'react';
import { onWebAppReady } from '../hooks/webapp';
import { normalizePlatform, syncTelegramTheme, type ThemeOverrides, type ThemeSyncOptions } from '../theme/apply';
import { ToastProvider } from './overlays';
import { cx } from './util';

export interface AppRootProps extends HTMLAttributes<HTMLDivElement> {
  /** Server-known platform (e.g. from User-Agent) to avoid a style swap after hydration. */
  platform?: 'ios' | 'android' | 'tdesktop' | 'web';
  /** Force a scheme (own theme toggle, previews). `'auto'` (default) follows Telegram inside it and prefers-color-scheme elsewhere; `light`/`dark` always win. */
  scheme?: 'light' | 'dark' | 'auto';
  /** Sync Telegram header/background/bottom bar colors with the theme. Default true. */
  syncBars?: boolean;
  /**
   * Opt in to nudging text-like theme colors and the button fill toward WCAG AA (4.5:1). Default false: Telegram's own colors are
   * shown unchanged, as in the native client, even where they fall short of AA.
   */
  ensureContrast?: boolean;
  /**
   * Brand overrides that win over Telegram's theme and survive `themeChanged`. Keys: themeParams names (`button_color`, `bg_color`, ...) or raw
   * CSS variables (`--tg-accent`, `--tnu-radius`). Pass a stable object (or memoize); changes are re-applied.
   */
  theme?: ThemeOverrides;
  /**
   * Visual preset. `'telegram'` (default): the native Telegram look per platform. `'cabinet'`: a desktop/cabinet look (grey canvas, white surfaces,
   * 12/16px radii, flat buttons, bordered fields, floating sidebar, Telegram-style dark theme) for the browser. Inside a Telegram Mini App
   * the native style is kept either way, so one app can ship both. Preset hosts can still override tokens with `theme`.
   */
  appearance?: 'telegram' | 'cabinet';
  /** Opt-in theme variant. `'soft'`: rounded, airy look (large radii, pill buttons with a blue gradient derived from the theme button/accent colors, soft card shadows); works in light and dark. Default `'default'` leaves the look unchanged. */
  variant?: 'default' | 'soft';
  /** Embedded mode: the root no longer forces its own font family, page background, text size or full-height; it inherits them from the host page (only the --tg-* and --tnu-* variables and components are themed). */
  embedded?: boolean;
}

/** Theme + safe-area provider. Renders one wrapper div; all updates happen via CSS variables, never a tree re-render. Copes with a late-loaded Telegram SDK. */
export function AppRoot({ platform, scheme, syncBars = true, ensureContrast = false, theme, appearance = 'telegram', variant, embedded, className, children, ...p }: AppRootProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inTelegram, setInTelegram] = useState(false);
  useEffect(() => onWebAppReady((app) => setInTelegram(app.initData !== '')), []);
  const cabinet = appearance === 'cabinet' && !inTelegram;
  useEffect(() => {
    const d = document.documentElement;
    if (cabinet) d.dataset.tnuAppearance = 'cabinet'; else delete d.dataset.tnuAppearance;
    /* a provider-less toast host may have been created before this effect ran */
    document.querySelectorAll<HTMLElement>('.tnu-toasthost').forEach((h) => { if (cabinet) { h.dataset.appearance = 'cabinet'; h.dataset.platform = 'web'; } else delete h.dataset.appearance; });
    return () => { delete d.dataset.tnuAppearance; };
  }, [cabinet]);
  const themeKey = JSON.stringify(theme ?? null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return syncTelegramTheme({ target: el, platform: cabinet ? 'web' : platform, scheme, syncBars, ensureContrast, overrides: theme });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [platform, scheme, syncBars, ensureContrast, themeKey, cabinet]);
  return (
    <div ref={ref} className={cx('tnu-root', className)} data-platform={cabinet ? 'web' : platform ? normalizePlatform(platform) : undefined} data-appearance={cabinet ? 'cabinet' : undefined} data-variant={variant === 'soft' ? 'soft' : undefined} data-embedded={embedded ? '' : undefined} data-scheme={scheme && scheme !== 'auto' ? scheme : undefined} {...p}>
      <ToastProvider>{children}</ToastProvider>
    </div>
  );
}

/** Mirrors Telegram theme/safe-area variables onto `<html>` (or `target`) for apps that read `var(--tg-*)` outside any `AppRoot`. Renders nothing. */
export function TelegramThemeBridge({ target, ...o }: { target?: HTMLElement } & Omit<ThemeSyncOptions, 'target'>) {
  const key = JSON.stringify(o);
  useEffect(() => syncTelegramTheme({ target, ...o }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [target, key]);
  return null;
}
