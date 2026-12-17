import type { BottomButton, LocationData, TelegramWebApp } from './webapp';

export interface MockOptions {
  platform?: 'ios' | 'android' | 'tdesktop' | 'web' | 'macos';
  colorScheme?: 'light' | 'dark';
  version?: string;
  themeParams?: Record<string, string>;
  safeArea?: { top: number; bottom: number; left?: number; right?: number };
  initData?: string;
  location?: { available?: boolean; granted?: boolean; data?: LocationData | null };
  user?: { id: number; first_name: string; username?: string };
}

export const LIGHT_THEME: Record<string, string> = {
  bg_color: '#ffffff', text_color: '#000000', hint_color: '#8e8e93', link_color: '#007aff', button_color: '#3390ec', button_text_color: '#ffffff',
  secondary_bg_color: '#f2f2f7', header_bg_color: '#ffffff', bottom_bar_bg_color: '#ffffff', accent_text_color: '#3390ec', section_bg_color: '#ffffff',
  section_header_text_color: '#6d6d72', section_separator_color: '#c8c7cc', subtitle_text_color: '#8e8e93', destructive_text_color: '#ff3b30',
};
export const DARK_THEME: Record<string, string> = {
  bg_color: '#212121', text_color: '#ffffff', hint_color: '#aaaaaa', link_color: '#3390ec', button_color: '#3390ec', button_text_color: '#ffffff',
  secondary_bg_color: '#0f0f0f', header_bg_color: '#212121', bottom_bar_bg_color: '#212121', accent_text_color: '#3390ec', section_bg_color: '#212121',
  section_header_text_color: '#aaaaaa', section_separator_color: '#3b3b3d', subtitle_text_color: '#aaaaaa', destructive_text_color: '#e53935',
};

function bottomButton(emit: (e: string) => void, prefix: string): BottomButton {
  const clicks = new Set<() => void>();
  const b: BottomButton & { __click: () => void } = {
    text: 'CONTINUE', color: '#3390ec', textColor: '#ffffff', isVisible: false, isActive: true, isProgressVisible: false,
    setParams(p) { if (p.text !== undefined) b.text = p.text; if (p.color) b.color = p.color; if (p.text_color) b.textColor = p.text_color; if (p.is_active !== undefined) b.isActive = p.is_active; if (p.is_visible !== undefined) b.isVisible = p.is_visible; emit(prefix); },
    show() { b.isVisible = true; emit(prefix); }, hide() { b.isVisible = false; emit(prefix); },
    enable() { b.isActive = true; }, disable() { b.isActive = false; },
    showProgress() { b.isProgressVisible = true; }, hideProgress() { b.isProgressVisible = false; },
    onClick(cb) { clicks.add(cb); }, offClick(cb) { clicks.delete(cb); },
    __click() { clicks.forEach((c) => c()); },
  };
  return b;
}

/**
 * Installs a fake `window.Telegram.WebApp` for browser preview, Storybook and tests.
 * Returns the mock plus `emit` to fire Telegram events (`themeChanged`, `viewportChanged`, ...).
 */
export type MockWebApp = TelegramWebApp & { emit(name: string, ...a: unknown[]): void; setTheme(scheme: 'light' | 'dark'): void; calls: string[]; __backClick(): void };

export function mockTelegramEnv(opts: MockOptions = {}): MockWebApp {
  const listeners = new Map<string, Set<(...a: any[]) => void>>();
  const emit = (name: string, ...a: unknown[]) => listeners.get(name)?.forEach((cb) => cb(...a));
  const scheme = opts.colorScheme ?? 'light';
  const sa = { top: opts.safeArea?.top ?? 0, bottom: opts.safeArea?.bottom ?? 0, left: opts.safeArea?.left ?? 0, right: opts.safeArea?.right ?? 0 };
  const storage = new Map<string, string>();
  const backClicks = new Set<() => void>();
  const settingsClicks = new Set<() => void>();
  const app: TelegramWebApp & { emit: typeof emit; setTheme(s: 'light' | 'dark'): void; calls: string[] } = {
    initData: opts.initData ?? '', initDataUnsafe: { user: opts.user ?? { id: 1, first_name: 'Alex', username: 'alex' } },
    version: opts.version ?? '9.1', platform: opts.platform ?? 'ios', colorScheme: scheme,
    themeParams: { ...(scheme === 'dark' ? DARK_THEME : LIGHT_THEME), ...opts.themeParams },
    isExpanded: true, viewportHeight: 800, viewportStableHeight: 800, isFullscreen: false,
    safeAreaInset: sa, contentSafeAreaInset: { top: 0, bottom: 0, left: 0, right: 0 },
    calls: [],
    isVersionAtLeast(v) { const a = app.version.split('.').map(Number), b = v.split('.').map(Number); for (let i = 0; i < 3; i++) { const x = a[i] ?? 0, y = b[i] ?? 0; if (x !== y) return x > y; } return true; },
    ready() { app.calls.push('ready'); }, expand() { app.isExpanded = true; }, close() { app.calls.push('close'); },
    onEvent(n, cb) { (listeners.get(n) ?? listeners.set(n, new Set()).get(n)!).add(cb); }, offEvent(n, cb) { listeners.get(n)?.delete(cb); },
    setHeaderColor(c) { app.headerColor = c; app.calls.push('header:' + c); }, setBackgroundColor(c) { app.backgroundColor = c; app.calls.push('bg:' + c); }, setBottomBarColor(c) { app.calls.push('bottom:' + c); },
    BackButton: { isVisible: false, show() { this.isVisible = true; emit('backButtonVisibilityChanged'); }, hide() { this.isVisible = false; }, onClick(cb) { backClicks.add(cb); }, offClick(cb) { backClicks.delete(cb); } },
    SettingsButton: { isVisible: false, show() { this.isVisible = true; }, hide() { this.isVisible = false; }, onClick(cb) { settingsClicks.add(cb); }, offClick(cb) { settingsClicks.delete(cb); } },
    MainButton: bottomButton(emit, 'mainButtonChanged'),
    SecondaryButton: bottomButton(emit, 'secondaryButtonChanged'),
    HapticFeedback: { impactOccurred(s) { app.calls.push('impact:' + s); }, notificationOccurred(t) { app.calls.push('notify:' + t); }, selectionChanged() { app.calls.push('selection'); } },
    CloudStorage: {
      setItem(k, v, cb) { storage.set(k, v); cb?.(null, true); }, getItem(k, cb) { cb(null, storage.get(k) ?? ''); },
      removeItem(k, cb) { storage.delete(k); cb?.(null, true); }, getKeys(cb) { cb(null, [...storage.keys()]); },
    },
    LocationManager: {
      isInited: false, isLocationAvailable: opts.location?.available ?? true, isAccessRequested: false, isAccessGranted: opts.location?.granted ?? true,
      init(cb) { this.isInited = true; emit('locationManagerUpdated'); cb?.(); },
      getLocation(cb) { this.isAccessRequested = true; emit('locationManagerUpdated'); cb(this.isAccessGranted ? (opts.location?.data ?? null) : null); },
      openSettings() { app.calls.push('location:settings'); },
    },
    showConfirm(_m, cb) { cb?.(true); }, showAlert(_m, cb) { cb?.(); },
    showPopup(prm, cb) { app.calls.push('popup:' + prm.message); cb?.(prm.buttons?.[0]?.id); },
    openInvoice(_u, cb) { cb?.('paid'); },
    enableClosingConfirmation() { app.isClosingConfirmationEnabled = true; }, disableClosingConfirmation() { app.isClosingConfirmationEnabled = false; },
    enableVerticalSwipes() { app.isVerticalSwipesEnabled = true; }, disableVerticalSwipes() { app.isVerticalSwipesEnabled = false; },
    isVerticalSwipesEnabled: true, isClosingConfirmationEnabled: false,
    requestFullscreen() { app.isFullscreen = true; emit('fullscreenChanged'); }, exitFullscreen() { app.isFullscreen = false; emit('fullscreenChanged'); },
    emit,
    setTheme(s) { app.colorScheme = s; app.themeParams = { ...(s === 'dark' ? DARK_THEME : LIGHT_THEME), ...opts.themeParams }; emit('themeChanged'); },
  };
  (window as unknown as { Telegram: { WebApp: unknown } }).Telegram = { WebApp: app };
  (app as unknown as MockWebApp).__backClick = () => backClicks.forEach((c) => c());
  return app as MockWebApp;
}
