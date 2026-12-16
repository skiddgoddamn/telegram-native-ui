/** Minimal structural type of `window.Telegram.WebApp` (Bot API 9.x). Everything version-dependent is optional. */
export interface LocationData { latitude: number; longitude: number; altitude?: number | null; course?: number | null; speed?: number | null; horizontal_accuracy?: number | null }

export interface TelegramWebApp {
  initData: string;
  initDataUnsafe: { user?: { id: number; first_name?: string; last_name?: string; username?: string; language_code?: string; photo_url?: string; is_premium?: boolean }; start_param?: string; auth_date?: number; [k: string]: unknown };
  version: string;
  platform: string;
  colorScheme: 'light' | 'dark';
  themeParams: Record<string, string | undefined>;
  isExpanded: boolean;
  viewportHeight: number;
  viewportStableHeight: number;
  isFullscreen?: boolean;
  isActive?: boolean;
  safeAreaInset?: Insets;
  contentSafeAreaInset?: Insets;
  headerColor?: string;
  backgroundColor?: string;
  isVersionAtLeast(v: string): boolean;
  ready(): void;
  expand(): void;
  close(): void;
  onEvent(name: string, cb: (...a: any[]) => void): void;
  offEvent(name: string, cb: (...a: any[]) => void): void;
  setHeaderColor?(c: string): void;
  setBackgroundColor?(c: string): void;
  setBottomBarColor?(c: string): void;
  BackButton?: { isVisible: boolean; show(): void; hide(): void; onClick(cb: () => void): void; offClick(cb: () => void): void };
  MainButton?: BottomButton;
  SecondaryButton?: BottomButton & { position?: string };
  SettingsButton?: { isVisible: boolean; show(): void; hide(): void; onClick(cb: () => void): void; offClick(cb: () => void): void };
  HapticFeedback?: { impactOccurred(s: string): void; notificationOccurred(t: string): void; selectionChanged(): void };
  CloudStorage?: { setItem(k: string, v: string, cb?: Cb<boolean>): void; getItem(k: string, cb: Cb<string>): void; removeItem(k: string, cb?: Cb<boolean>): void; getKeys(cb: Cb<string[]>): void };
  BiometricManager?: {
    isInited: boolean; isBiometricAvailable: boolean; biometricType: string; isAccessRequested: boolean; isAccessGranted: boolean; isBiometricTokenSaved: boolean;
    init(cb?: () => void): void; requestAccess(p: { reason?: string }, cb?: (ok: boolean) => void): void;
    authenticate(p: { reason?: string }, cb?: (ok: boolean, token?: string) => void): void; updateBiometricToken(t: string, cb?: (ok: boolean) => void): void; openSettings(): void;
  };
  LocationManager?: {
    isInited: boolean; isLocationAvailable: boolean; isAccessRequested: boolean; isAccessGranted: boolean;
    init(cb?: () => void): void; getLocation(cb: (data: LocationData | null) => void): void; openSettings(): void;
  };
  showPopup?(p: { title?: string; message: string; buttons?: { id?: string; type?: string; text?: string }[] }, cb?: (id?: string) => void): void;
  showAlert?(m: string, cb?: () => void): void;
  showConfirm?(m: string, cb?: (ok: boolean) => void): void;
  showScanQrPopup?(p: { text?: string }, cb?: (text: string) => boolean | void): void;
  closeScanQrPopup?(): void;
  openInvoice?(url: string, cb?: (status: string) => void): void;
  openLink?(url: string, o?: object): void;
  openTelegramLink?(url: string): void;
  enableClosingConfirmation?(): void;
  disableClosingConfirmation?(): void;
  isClosingConfirmationEnabled?: boolean;
  enableVerticalSwipes?(): void;
  disableVerticalSwipes?(): void;
  isVerticalSwipesEnabled?: boolean;
  requestFullscreen?(): void;
  exitFullscreen?(): void;
  lockOrientation?(): void;
  unlockOrientation?(): void;
  shareToStory?(url: string, p?: object): void;
  shareMessage?(id: string, cb?: (sent: boolean) => void): void;
  addToHomeScreen?(): void;
  checkHomeScreenStatus?(cb?: (s: string) => void): void;
}
type Cb<T> = (err: string | null, v?: T) => void;
export interface Insets { top: number; bottom: number; left: number; right: number }
export interface BottomButton {
  text: string; color: string; textColor: string; isVisible: boolean; isActive: boolean; isProgressVisible: boolean; hasShineEffect?: boolean;
  setParams(p: { text?: string; color?: string; text_color?: string; is_active?: boolean; is_visible?: boolean; has_shine_effect?: boolean }): void;
  show(): void; hide(): void; enable(): void; disable(): void; showProgress(leave?: boolean): void; hideProgress(): void;
  onClick(cb: () => void): void; offClick(cb: () => void): void;
}

let registered: TelegramWebApp | undefined;

/** Plug in any WebApp-compatible object (e.g. an adapter over `@tma.js/sdk`). Pass `undefined` to reset. */
export function registerWebApp(app: TelegramWebApp | undefined): void { registered = app; }

/** The active WebApp, or undefined on the server / outside Telegram without the script loaded. */
export function getWebApp(): TelegramWebApp | undefined {
  if (registered) return registered;
  if (typeof window === 'undefined') return undefined;
  return (window as unknown as { Telegram?: { WebApp?: TelegramWebApp } }).Telegram?.WebApp;
}

/** True only inside a real Telegram client (has signed initData or a known platform). */
export function isTMA(): boolean {
  const app = getWebApp();
  return !!app && (app.initData !== '' || (app.platform !== 'unknown' && app.platform !== ''));
}

/** Bot API version feature detection. Never throws. */
export function supports(version: string): boolean {
  const app = getWebApp();
  try { return !!app?.isVersionAtLeast?.(version); } catch { return false; }
}

/**
 * Calls `cb(app)` as soon as a WebApp exists: immediately when `telegram-web-app.js` (or a registered adapter) is already there, otherwise when
 * the script finishes loading later (polls every 100ms for up to 15s and also listens to the window `load` event). Returns a cancel function.
 * Hooks use this so consumers need no "ready" gate around a late-loaded SDK. SSR-safe: does nothing on the server.
 */
export function onWebAppReady(cb: (app: TelegramWebApp) => void): () => void {
  const now = getWebApp();
  if (now) { cb(now); return () => {}; }
  if (typeof window === 'undefined') return () => {};
  let done = false, tries = 0;
  const stop = () => { done = true; clearInterval(timer); window.removeEventListener('load', check); };
  const check = () => { if (done) return; const app = getWebApp(); if (app) { stop(); cb(app); } };
  const timer = setInterval(() => { if (++tries > 150) stop(); else check(); }, 100);
  window.addEventListener('load', check);
  return stop;
}

export type HapticKind = 'light' | 'medium' | 'heavy' | 'rigid' | 'soft' | 'success' | 'error' | 'warning' | 'selection';
const VIBRATE: Record<HapticKind, number | number[]> = { light: 10, medium: 20, heavy: 30, rigid: 15, soft: 8, selection: 5, success: [10, 40, 10], warning: [20, 40, 20], error: [30, 50, 30] };
let vibrateFallback = true;
/** Outside Telegram (no `HapticFeedback`) haptics fall back to `navigator.vibrate` where available. Pass `{ vibrate: false }` to turn that off. */
/** Opens a t.me / tg:// link inside Telegram; outside it falls back to `window.open`. */
export function openTelegramLink(url: string): void {
  const a = getWebApp();
  if (a?.openTelegramLink) a.openTelegramLink(url); else if (typeof window !== 'undefined') window.open(url, '_blank', 'noopener,noreferrer');
}
/** Opens an external link (Telegram's in-app browser when available, `window.open` otherwise). */
export function openLink(url: string, options?: { try_instant_view?: boolean }): void {
  const a = getWebApp();
  if (a?.openLink) a.openLink(url, options); else if (typeof window !== 'undefined') window.open(url, '_blank', 'noopener,noreferrer');
}

export function configureHaptics(o: { vibrate?: boolean }): void { if (o.vibrate !== undefined) vibrateFallback = o.vibrate; }
/** True when `haptic()` can do something: Telegram HapticFeedback, or the vibrate fallback. */
export function canVibrate(): boolean { return vibrateFallback && typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function'; }

export function haptic(kind: HapticKind): void {
  const h = getWebApp()?.HapticFeedback;
  /* Browsers block vibrate() (and log a console error) until the user has interacted with the page: stay silent before the first gesture. */
  if (!h) { if (canVibrate() && navigator.userActivation?.hasBeenActive !== false) { try { navigator.vibrate(VIBRATE[kind]); } catch { /* ignore */ } } return; }
  if (kind === 'selection') h.selectionChanged();
  else if (kind === 'success' || kind === 'error' || kind === 'warning') h.notificationOccurred(kind);
  else h.impactOccurred(kind);
}
