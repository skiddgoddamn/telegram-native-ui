'use client';
import { useEffect, useRef, type HTMLAttributes } from 'react';
import { getWebApp } from '../hooks/webapp';
import { applyBarColors, applyTheme, normalizePlatform } from '../theme/apply';
import { ToastProvider } from './overlays';
import { cx } from './util';

export interface AppRootProps extends HTMLAttributes<HTMLDivElement> {
  /** Server-known platform (e.g. from User-Agent) to avoid a style swap after hydration. */
  platform?: 'ios' | 'android' | 'tdesktop' | 'web';
  /** Force a scheme (previews/Storybook). Default: follow Telegram, then prefers-color-scheme. */
  scheme?: 'light' | 'dark';
  /** Sync Telegram header/background/bottom bar colors with the theme. Default true. */
  syncBars?: boolean;
  /**
   * Opt in to nudging text-like theme colors and the button fill toward WCAG AA (4.5:1). Default false: Telegram's own colors are
   * shown unchanged, as in the native client, even where they fall short of AA.
   */
  ensureContrast?: boolean;
}

const EVENTS = ['themeChanged', 'safeAreaChanged', 'contentSafeAreaChanged', 'fullscreenChanged', 'viewportChanged'];

/** Theme + safe-area provider. Renders one wrapper div; all updates happen via CSS variables, never a tree re-render. */
export function AppRoot({ platform, scheme, syncBars = true, ensureContrast = false, className, children, ...p }: AppRootProps) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const app = getWebApp(); const el = ref.current;
    if (!app || !el) return;
    const sync = () => {
      applyTheme(app, el, { ensureContrast });
      if (platform) el.dataset.platform = platform;
      if (scheme) el.dataset.scheme = scheme;
      el.style.setProperty('--tg-vh', `${app.viewportStableHeight || app.viewportHeight}px`);
      if (syncBars) { const t = app.themeParams; applyBarColors(app, { header: t.header_bg_color ?? t.bg_color, background: t.secondary_bg_color ?? t.bg_color, bottom: t.bottom_bar_bg_color ?? t.bg_color }); }
    };
    sync();
    EVENTS.forEach((e) => app.onEvent(e, sync));
    return () => EVENTS.forEach((e) => app.offEvent(e, sync));
  }, [platform, scheme, syncBars, ensureContrast]);
  return (
    <div ref={ref} className={cx('tnu-root', className)} data-platform={platform ? normalizePlatform(platform) : undefined} data-scheme={scheme} {...p}>
      <ToastProvider>{children}</ToastProvider>
    </div>
  );
}
