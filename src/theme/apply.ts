import type { TelegramWebApp } from '../hooks/webapp';
import { contrastRatio, toHexColor } from './color';

/** themeParams key -> CSS variable. Component CSS only ever reads the `--tg-*` names. */
export const THEME_VARS: Record<string, string> = {
  bg_color: '--tg-bg', text_color: '--tg-text', hint_color: '--tg-hint', link_color: '--tg-link',
  button_color: '--tg-button', button_text_color: '--tg-button-text', secondary_bg_color: '--tg-secondary-bg',
  header_bg_color: '--tg-header-bg', bottom_bar_bg_color: '--tg-bottom-bar-bg', accent_text_color: '--tg-accent',
  section_bg_color: '--tg-section-bg', section_header_text_color: '--tg-section-header', section_separator_color: '--tg-separator',
  subtitle_text_color: '--tg-subtitle', destructive_text_color: '--tg-destructive',
};

/** Telegram platform ids -> the three visual families the CSS knows about. */
export function normalizePlatform(p: string | undefined): 'ios' | 'android' | 'tdesktop' | 'web' {
  if (p === 'ios') return 'ios';
  if (p === 'android' || p === 'android_x') return 'android';
  if (p === 'tdesktop' || p === 'macos') return 'tdesktop';
  return 'web';
}

/**
 * Writes theme + safe-area variables with `style.setProperty` (CSSOM: allowed under strict CSP, no <style> injection).
 * Only variables that changed values are touched, so no tree re-render is involved.
 */
export function applyTheme(app: TelegramWebApp, el: HTMLElement): void {
  for (const [key, cssVar] of Object.entries(THEME_VARS)) {
    const v = app.themeParams[key];
    if (v) el.style.setProperty(cssVar, v);
  }
  el.dataset.scheme = app.colorScheme === 'dark' ? 'dark' : 'light';
  el.dataset.platform = normalizePlatform(app.platform);
  const s = app.safeAreaInset, c = app.contentSafeAreaInset;
  for (const side of ['top', 'bottom', 'left', 'right'] as const) {
    el.style.setProperty(`--tg-safe-${side}`, `${s?.[side] ?? 0}px`);
    el.style.setProperty(`--tg-content-safe-${side}`, `${c?.[side] ?? 0}px`);
  }
}

/** Sync native bars with the theme. Telegram rejects anything but `#RRGGBB`. */
export function applyBarColors(app: TelegramWebApp, colors: { header?: string; background?: string; bottom?: string }): void {
  const h = colors.header && toHexColor(colors.header);
  const b = colors.background && toHexColor(colors.background);
  const bt = colors.bottom && toHexColor(colors.bottom);
  try { if (h) app.setHeaderColor?.(h); if (b) app.setBackgroundColor?.(b); if (bt) app.setBottomBarColor?.(bt); } catch { /* old client */ }
}

/** Dev aid: WCAG warnings for theme combos below 4.5:1. */
export function themeContrastWarnings(p: Record<string, string | undefined>): string[] {
  const out: string[] = [];
  const pairs: [string, string][] = [['text_color', 'bg_color'], ['hint_color', 'bg_color'], ['button_text_color', 'button_color'], ['link_color', 'bg_color']];
  for (const [fg, bg] of pairs) {
    const f = p[fg] && toHexColor(p[fg]!), b = p[bg] && toHexColor(p[bg]!);
    if (f && b) { const r = contrastRatio(f, b); if (r < 4.5) out.push(`${fg} on ${bg}: ${r.toFixed(2)}:1 (< 4.5)`); }
  }
  return out;
}
