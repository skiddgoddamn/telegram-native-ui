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
  /** Frosted glass on bars, menus, modals, toasts (Telegram Web A recipe). `false` turns it off: surfaces become opaque. Default true. */
  glass?: boolean;
  /** @deprecated since 0.53: there is one look. `'soft'` is a no-op (a dev warning is logged); override tokens with `theme` instead (`--tnu-radius-card`, `--tnu-radius-btn`, ...). Removed in 0.55. */
  variant?: 'default' | 'soft';
  /** Toasts get a dismiss button. Default: on for `appearance="cabinet"` outside Telegram, off otherwise (the old implicit cabinet behaviour, now explicit). A single toast can still set `dismissible`. */
  dismissibleToasts?: boolean;
  /** Dialogs (`confirm`/`prompt`/`choice`/`alert`) show a close button in the corner and a warning badge for destructive confirms. Default: on for `appearance="cabinet"` outside Telegram, off otherwise. */
  dialogCloseButton?: boolean;
  /** Locale used by `DateField` when it has no `locale` prop and the document has no `lang`. Default `'ru'` for `appearance="cabinet"` outside Telegram (the old implicit behaviour), otherwise the platform default. */
  dateLocale?: string;
  /** Embedded mode: the root no longer forces its own font family, page background, text size or full-height; it inherits them from the host page (only the --tg-* and --tnu-* variables and components are themed). */
  embedded?: boolean;
}

/** Theme + safe-area provider. Renders one wrapper div; all updates happen via CSS variables, never a tree re-render. Copes with a late-loaded Telegram SDK. */
export function AppRoot({ platform, scheme, syncBars = true, ensureContrast = false, theme, appearance = 'telegram', glass = true, variant, dismissibleToasts, dialogCloseButton, dateLocale, embedded, className, children, ...p }: AppRootProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inTelegram, setInTelegram] = useState(false);
  useEffect(() => onWebAppReady((app) => setInTelegram(app.initData !== '')), []);
  const cabinet = appearance === 'cabinet' && !inTelegram;
  useEffect(() => { if (variant === 'soft' && process.env.NODE_ENV !== 'production') console.warn('[telegram-native-ui] AppRoot variant="soft" is deprecated and has no effect since 0.53 (one look everywhere). Override tokens through the `theme` prop; removed in 0.55.'); }, [variant]);
  const toastClose = dismissibleToasts ?? cabinet, dialogClose = dialogCloseButton ?? cabinet, dateLoc = dateLocale ?? (cabinet ? 'ru' : undefined);
  useEffect(() => {
    const d = document.documentElement;
    if (cabinet) d.dataset.tnuAppearance = 'cabinet'; else delete d.dataset.tnuAppearance;
    if (toastClose) d.dataset.tnuToastClose = '1'; else delete d.dataset.tnuToastClose;
    if (dialogClose) d.dataset.tnuDialogClose = '1'; else delete d.dataset.tnuDialogClose;
    if (dateLoc) d.dataset.tnuDateLocale = dateLoc; else delete d.dataset.tnuDateLocale;
    /* a provider-less toast host may have been created before this effect ran */
    document.querySelectorAll<HTMLElement>('.tnu-toasthost').forEach((h) => { if (cabinet) { h.dataset.appearance = 'cabinet'; h.dataset.platform = 'web'; } else delete h.dataset.appearance; });
    return () => { delete d.dataset.tnuAppearance; delete d.dataset.tnuToastClose; delete d.dataset.tnuDialogClose; delete d.dataset.tnuDateLocale; };
  }, [cabinet, toastClose, dialogClose, dateLoc]);
  const themeKey = JSON.stringify(theme ?? null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return syncTelegramTheme({ target: el, platform: cabinet ? 'web' : platform, scheme, syncBars, ensureContrast, overrides: theme });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [platform, scheme, syncBars, ensureContrast, themeKey, cabinet]);
  return (
    <div ref={ref} className={cx('tnu-root', className)} data-platform={cabinet ? 'web' : platform ? normalizePlatform(platform) : undefined} data-appearance={cabinet ? 'cabinet' : undefined} data-glass={glass ? undefined : 'off'} data-date-locale={dateLoc} data-embedded={embedded ? '' : undefined} data-scheme={scheme && scheme !== 'auto' ? scheme : undefined} {...p}>
      <ToastProvider portalFrom={embedded ? ref : undefined}>{children}</ToastProvider>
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
