import { onWebAppReady, type TelegramWebApp } from '../hooks/webapp';
import { contrastRatio, ensureContrast, toHexColor } from './color';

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
 *
 * Telegram's own colors are applied verbatim by default, even where they miss WCAG AA (grey hint on white, #0088ff buttons with white text).
 * Pass `ensureContrast: true` (AppRoot: the `ensureContrast` prop) to opt into the AA nudging of `applyContrastFixes`.
 */
export function applyTheme(app: TelegramWebApp, el: HTMLElement, opts: { ensureContrast?: boolean; overrides?: ThemeOverrides } = {}): void {
  for (const [key, cssVar] of Object.entries(THEME_VARS)) {
    const v = app.themeParams[key];
    if (v) el.style.setProperty(cssVar, v);
  }
  if (opts.ensureContrast === true) applyContrastFixes(app.themeParams, el);
  // Outside Telegram (SDK script loaded: no initData, platform 'unknown') the SDK reports a fixed 'light': leave the scheme to prefers-color-scheme instead.
  if (app.initData !== '' || (app.platform !== 'unknown' && app.platform !== '')) el.dataset.scheme = app.colorScheme === 'dark' ? 'dark' : 'light'; else delete el.dataset.scheme;
  el.dataset.platform = normalizePlatform(app.platform);
  const s = app.safeAreaInset, c = app.contentSafeAreaInset;
  for (const side of ['top', 'bottom', 'left', 'right'] as const) {
    el.style.setProperty(`--tg-safe-${side}`, `${s?.[side] ?? 0}px`);
    el.style.setProperty(`--tg-content-safe-${side}`, `${c?.[side] ?? 0}px`);
  }
  if (opts.overrides) applyOverrides(el, opts.overrides);
}

/**
 * Brand/theme overrides that win over Telegram's `themeParams`. Keys are either themeParams names (`button_color`, `bg_color`, ...) or raw CSS
 * custom properties (`--tg-accent`, `--tnu-radius`). Re-applied after every sync, so they survive `themeChanged`.
 */
export type ThemeOverrides = Record<string, string | undefined>;
export function applyOverrides(el: HTMLElement, overrides: ThemeOverrides): void {
  for (const [k, v] of Object.entries(overrides)) {
    const name = k.startsWith('--') ? k : THEME_VARS[k];
    if (name && v) el.style.setProperty(name, v);
  }
}

export interface ThemeSyncOptions {
  /** Element that receives the variables. Default `document.documentElement`, so the whole page (and portals outside any `AppRoot`) can read `var(--tg-*)`. */
  target?: HTMLElement;
  ensureContrast?: boolean; overrides?: ThemeOverrides;
  /** Force platform / scheme attributes instead of following Telegram (previews). */
  platform?: 'ios' | 'android' | 'tdesktop' | 'web'; scheme?: 'light' | 'dark' | 'auto';
  /** Also push header/background/bottom bar colors to Telegram. Default false here (AppRoot enables it). */
  syncBars?: boolean;
}
const SYNC_EVENTS = ['themeChanged', 'safeAreaChanged', 'contentSafeAreaChanged', 'fullscreenChanged', 'viewportChanged'];

/**
 * Supported way to mirror Telegram theme, safe-area and viewport height as CSS variables (`--tg-*`, `--tg-safe-*`, `--tg-content-safe-*`, `--tg-vh`)
 * plus `data-platform` / `data-scheme` on any element, by default the document root. Works with a late-loaded `telegram-web-app.js`, applies
 * `overrides` after every `themeChanged`, and applies overrides/forced platform immediately when there is no Telegram at all. Returns a cleanup function.
 * `AppRoot` uses this for its own element; call it directly (or render `<TelegramThemeBridge />`) when you need the variables outside an `AppRoot` subtree.
 */
export function syncTelegramTheme(o: ThemeSyncOptions = {}): () => void {
  if (typeof document === 'undefined') return () => {};
  const el = o.target ?? document.documentElement;
  const forced = () => { if (o.platform) el.dataset.platform = normalizePlatform(o.platform); if (o.scheme && o.scheme !== 'auto') el.dataset.scheme = o.scheme; if (o.overrides) applyOverrides(el, o.overrides); };
  forced();
  let off = () => {};
  const cancel = onWebAppReady((app) => {
    const sync = () => {
      applyTheme(app, el, { ensureContrast: o.ensureContrast, overrides: o.overrides });
      if (o.platform) el.dataset.platform = normalizePlatform(o.platform);
      if (o.scheme && o.scheme !== 'auto') el.dataset.scheme = o.scheme;
      el.style.setProperty('--tg-vh', `${app.viewportStableHeight || app.viewportHeight}px`);
      if (o.syncBars) { const t = app.themeParams; applyBarColors(app, { header: t.header_bg_color ?? t.bg_color, background: t.secondary_bg_color ?? t.bg_color, bottom: t.bottom_bar_bg_color ?? t.bg_color }); }
    };
    sync();
    SYNC_EVENTS.forEach((e) => app.onEvent(e, sync));
    off = () => SYNC_EVENTS.forEach((e) => app.offEvent(e, sync));
  });
  return () => { cancel(); off(); };
}

/**
 * Opt-in WCAG AA safety net (off by default so Telegram's look is not distorted): Telegram's own default palette (grey hint, #3390ec buttons) misses 4.5:1 on common surfaces.
 * Text-like theme colors and the button fill are nudged just far enough to pass; colors that already pass are untouched.
 */
function applyContrastFixes(p: Record<string, string | undefined>, el: HTMLElement): void {
  const surfaces = [p.bg_color, p.secondary_bg_color, p.section_bg_color].filter((x): x is string => !!x);
  if (surfaces.length) {
    for (const [key, cssVar] of [['hint_color', '--tg-hint'], ['subtitle_text_color', '--tg-subtitle'], ['link_color', '--tg-link'], ['accent_text_color', '--tg-accent'], ['destructive_text_color', '--tg-destructive'], ['section_header_text_color', '--tg-section-header']] as const) {
      const v = p[key]; const fixed = v && ensureContrast(v, surfaces); if (fixed) el.style.setProperty(cssVar, fixed);
    }
  }
  if (p.button_color && p.button_text_color) {
    const fixed = ensureContrast(p.button_color, [p.button_text_color]);
    if (fixed) { el.style.setProperty('--tg-button', fixed); if (!p.accent_text_color) el.style.setProperty('--tg-accent', fixed); }
  }
}

/** Sync native bars with the theme. Telegram rejects anything but `#RRGGBB`. */
export function applyBarColors(app: TelegramWebApp, colors: { header?: string; background?: string; bottom?: string }): void {
  const h = colors.header && toHexColor(colors.header);
  const b = colors.background && toHexColor(colors.background);
  const bt = colors.bottom && toHexColor(colors.bottom);
  const at = (v: string) => { try { return typeof app.isVersionAtLeast !== 'function' || app.isVersionAtLeast(v); } catch { return false; } };
  try { if (h && at('6.1')) app.setHeaderColor?.(h); if (b && at('6.1')) app.setBackgroundColor?.(b); if (bt && at('7.10')) app.setBottomBarColor?.(bt); } catch { /* old client */ }
  /* The rubber-band overscroll area shows html/body, not .tnu-root: paint them the background bar color so it is never browser white. */
  if (b && typeof document !== 'undefined') { document.documentElement.style.backgroundColor = b; if (document.body) document.body.style.backgroundColor = b; }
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
