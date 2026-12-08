/** Minimal structural type of `window.Telegram.WebApp` (Bot API 9.x). Everything version-dependent is optional. */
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

export function haptic(kind: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft' | 'success' | 'error' | 'warning' | 'selection'): void {
  const h = getWebApp()?.HapticFeedback;
  if (!h) return;
  if (kind === 'selection') h.selectionChanged();
  else if (kind === 'success' || kind === 'error' || kind === 'warning') h.notificationOccurred(kind);
  else h.impactOccurred(kind);
}
