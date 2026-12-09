'use client';
import { useEffect, useRef, type HTMLAttributes } from 'react';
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
}

/** Theme + safe-area provider. Renders one wrapper div; all updates happen via CSS variables, never a tree re-render. Copes with a late-loaded Telegram SDK. */
export function AppRoot({ platform, scheme, syncBars = true, ensureContrast = false, theme, className, children, ...p }: AppRootProps) {
  const ref = useRef<HTMLDivElement>(null);
  const themeKey = JSON.stringify(theme ?? null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return syncTelegramTheme({ target: el, platform, scheme, syncBars, ensureContrast, overrides: theme });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [platform, scheme, syncBars, ensureContrast, themeKey]);
  return (
    <div ref={ref} className={cx('tnu-root', className)} data-platform={platform ? normalizePlatform(platform) : undefined} data-scheme={scheme && scheme !== 'auto' ? scheme : undefined} {...p}>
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
