import { describe, it, expect, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { mockTelegramEnv } from './mock';
import { useTelegram, useColorScheme, useSafeArea, useInitData, useBackButton, useMainButton, useHaptics, useCloudStorage, useStarsPayment, useSwipeBehavior, useFullscreen, usePopup, useLocation, useBiometrics, useVisualViewport } from './index';

describe('hooks outside Telegram', () => {
  it('useTelegram is not a TMA and does not throw', () => {
    const { result } = renderHook(() => useTelegram());
    expect(result.current.isTMA).toBe(false);
  });
  it('haptics are no-ops', () => {
    const { result } = renderHook(() => useHaptics());
    expect(() => result.current.impact('light')).not.toThrow();
  });
  it('cloud storage falls back to localStorage', async () => {
    const { result } = renderHook(() => useCloudStorage());
    await result.current.set('k', 'v');
    expect(await result.current.get('k')).toBe('v');
    await result.current.remove('k');
    expect(await result.current.get('k')).toBeNull();
  });
  it('stars payment reports unsupported', async () => {
    const { result } = renderHook(() => useStarsPayment());
    expect(await result.current.pay('https://t.me/$x')).toBe('unsupported');
  });
  it('fullscreen is unsupported', () => {
    const { result } = renderHook(() => useFullscreen());
    expect(result.current.supported).toBe(false);
  });
});

describe('hooks inside Telegram (mock)', () => {
  it('useTelegram calls ready/expand and exposes platform', () => {
    const app = mockTelegramEnv({ platform: 'android' });
    const { result } = renderHook(() => useTelegram());
    expect(result.current.isTMA).toBe(true);
    expect(result.current.platform).toBe('android');
    expect(app.calls).toContain('ready');
  });
  it('useColorScheme follows themeChanged', () => {
    const app = mockTelegramEnv();
    const { result } = renderHook(() => useColorScheme());
    expect(result.current).toBe('light');
    act(() => app.setTheme('dark'));
    expect(result.current).toBe('dark');
  });
  it('useSafeArea is unsupported below 8.0', () => {
    mockTelegramEnv({ version: '7.0' });
    const { result } = renderHook(() => useSafeArea());
    expect(result.current.supported).toBe(false);
  });
  it('useInitData exposes the raw string', () => {
    mockTelegramEnv({ initData: 'query_id=1&hash=abc' });
    const { result } = renderHook(() => useInitData());
    expect(result.current.raw).toBe('query_id=1&hash=abc');
  });
  it('useBackButton shows, handles clicks and hides on unmount', () => {
    const app = mockTelegramEnv();
    const fn = vi.fn();
    const { unmount } = renderHook(() => useBackButton(fn));
    expect(app.BackButton!.isVisible).toBe(true);
    act(() => (app as unknown as { __backClick: () => void }).__backClick());
    expect(fn).toHaveBeenCalledOnce();
    unmount();
    expect(app.BackButton!.isVisible).toBe(false);
  });
  it('useMainButton syncs params and progress', () => {
    const app = mockTelegramEnv();
    const { rerender } = renderHook((p: { loading: boolean }) => useMainButton({ text: 'Pay', onClick: () => {}, loading: p.loading }), { initialProps: { loading: false } });
    expect(app.MainButton!.text).toBe('Pay');
    expect(app.MainButton!.isVisible).toBe(true);
    rerender({ loading: true });
    expect(app.MainButton!.isProgressVisible).toBe(true);
  });
  it('haptics reach the WebApp', () => {
    const app = mockTelegramEnv();
    const { result } = renderHook(() => useHaptics());
    result.current.notify('success');
    expect(app.calls).toContain('notify:success');
  });
  it('stars payment resolves with the invoice status', async () => {
    mockTelegramEnv();
    const { result } = renderHook(() => useStarsPayment());
    let status = '';
    await act(async () => { status = await result.current.pay('https://t.me/$x'); });
    expect(status).toBe('paid');
  });
  it('useSwipeBehavior disables swipes while mounted', () => {
    const app = mockTelegramEnv({ version: '9.0' });
    const { unmount } = renderHook(() => useSwipeBehavior());
    expect(app.isVerticalSwipesEnabled).toBe(false);
    unmount();
    expect(app.isVerticalSwipesEnabled).toBe(true);
  });
});

describe('usePopup', () => {
  it('show goes through the native showPopup and resolves with the pressed button id', async () => {
    const app = mockTelegramEnv();
    const { result } = renderHook(() => usePopup());
    expect(await result.current.show({ message: 'Pick', buttons: [{ id: 'a', text: 'A' }, { type: 'cancel' }] })).toBe('a');
    expect(app.calls).toContain('popup:Pick');
  });
  it('falls back to window.confirm outside Telegram', async () => {
    const spy = vi.spyOn(window, 'confirm').mockReturnValue(true);
    const { result } = renderHook(() => usePopup());
    expect(await result.current.show({ message: 'Delete?', buttons: [{ id: 'del', type: 'destructive', text: 'Delete' }, { id: 'no', type: 'cancel' }] })).toBe('del');
    spy.mockReturnValue(false);
    expect(await result.current.show({ message: 'Delete?', buttons: [{ id: 'del', type: 'destructive', text: 'Delete' }, { id: 'no', type: 'cancel' }] })).toBe('no');
    spy.mockRestore();
  });
});

import { startPageTransition } from './core';
describe('startPageTransition', () => {
  it('runs the update directly without the View Transitions API, and inside it when present', () => {
    let n = 0; startPageTransition(() => { n++; }); expect(n).toBe(1);
    const d = document as unknown as { startViewTransition?: (cb: () => void) => void };
    d.startViewTransition = (cb) => cb(); startPageTransition(() => { n++; }); expect(n).toBe(2);
    delete d.startViewTransition;
  });
});

describe('useLocation', () => {
  it('useLocation unsupported outside Telegram', async () => {
    delete (window as unknown as { Telegram?: unknown }).Telegram;
    const { result } = renderHook(() => useLocation());
    expect(result.current.supported).toBe(false);
    expect(await result.current.request()).toBeNull();
  });
  it('useLocation returns coordinates', async () => {
    mockTelegramEnv({ version: '8.0', location: { granted: true, data: { latitude: 55.75, longitude: 37.62 } } });
    const { result } = renderHook(() => useLocation());
    expect(result.current.supported).toBe(true);
    let data: unknown;
    await act(async () => { data = await result.current.request(); });
    expect(data).toEqual({ latitude: 55.75, longitude: 37.62 });
    expect(result.current.inited).toBe(true);
  });
  it('useLocation denied returns null', async () => {
    mockTelegramEnv({ version: '8.0', location: { granted: false } });
    const { result } = renderHook(() => useLocation());
    let data: unknown = 1;
    await act(async () => { data = await result.current.request(); });
    expect(data).toBeNull();
    expect(result.current.granted).toBe(false);
  });
  it('useLocation exposes denied once access was requested and refused', async () => {
    mockTelegramEnv({ version: '8.0', location: { granted: false } });
    const { result } = renderHook(() => useLocation());
    expect(result.current.denied).toBe(false);
    await act(async () => { await result.current.request(); });
    expect(result.current.denied).toBe(true);
    const app = (window as unknown as { Telegram: { WebApp: { calls: string[] } } }).Telegram.WebApp;
    act(() => result.current.openSettings());
    expect(app.calls).toContain('location:settings');
  });
  it('old client', async () => {
    mockTelegramEnv({ version: '7.10' });
    const { result } = renderHook(() => useLocation());
    expect(result.current.supported).toBe(false);
    await expect(result.current.request()).resolves.toBeNull();
  });
});

describe('links and shareLink', () => {
  it('falls back to window.open without Telegram and uses WebApp when present', async () => {
    const { openLink, openTelegramLink, registerWebApp, useShare } = await import('./index');
    const { renderHook } = await import('@testing-library/react');
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    registerWebApp(undefined);
    openLink('https://a.b'); openTelegramLink('https://t.me/x');
    expect(open).toHaveBeenCalledTimes(2);
    const app = { openLink: vi.fn(), openTelegramLink: vi.fn(), isVersionAtLeast: () => true, version: '9.0' } as never;
    registerWebApp(app);
    openLink('https://a.b'); openTelegramLink('https://t.me/x');
    const a = app as { openLink: ReturnType<typeof vi.fn>; openTelegramLink: ReturnType<typeof vi.fn> };
    expect(a.openLink).toHaveBeenCalledWith('https://a.b', undefined);
    expect(a.openTelegramLink).toHaveBeenCalledWith('https://t.me/x');
    renderHook(() => useShare()).result.current.shareLink('https://x.y/?a=1', 'hi there');
    expect(a.openTelegramLink).toHaveBeenLastCalledWith('https://t.me/share/url?url=https%3A%2F%2Fx.y%2F%3Fa%3D1&text=hi%20there');
    registerWebApp(undefined); open.mockRestore();
  });
});

describe('useVisualViewport', () => {
  it('writes --tnu-vvh and --tnu-vvt and cleans up', () => {
    const listeners: Record<string, () => void> = {};
    const vv = { height: 500.4, offsetTop: 20, addEventListener: (e: string, f: () => void) => { listeners[e] = f; }, removeEventListener: vi.fn() };
    Object.defineProperty(window, 'visualViewport', { configurable: true, value: vv });
    const { result, unmount } = renderHook(() => useVisualViewport());
    expect(document.documentElement.style.getPropertyValue('--tnu-vvh')).toBe('500px');
    expect(result.current).toEqual({ height: 500, offsetTop: 20 });
    vv.height = 300;
    act(() => listeners.resize!());
    expect(document.documentElement.style.getPropertyValue('--tnu-vvh')).toBe('300px');
    unmount();
    expect(document.documentElement.style.getPropertyValue('--tnu-vvh')).toBe('');
    Object.defineProperty(window, 'visualViewport', { configurable: true, value: undefined });
  });
});

describe('useBiometrics', () => {
  it('resolves false when unsupported', async () => {
    delete (window as unknown as { Telegram?: unknown }).Telegram;
    const { result } = renderHook(() => useBiometrics());
    expect(result.current.supported).toBe(false);
    expect(await result.current.authenticate('Confirm')).toEqual({ ok: false });
    expect(await result.current.requestAccess()).toBe(false);
  });
  it('authenticates through BiometricManager', async () => {
    const app = mockTelegramEnv({ version: '8.0' }) as unknown as { BiometricManager?: unknown };
    app.BiometricManager = {
      isInited: true, isBiometricAvailable: true, biometricType: 'face', isAccessRequested: true, isAccessGranted: true, isBiometricTokenSaved: false,
      init(cb?: () => void) { cb?.(); }, requestAccess(_p: unknown, cb?: (ok: boolean) => void) { cb?.(true); },
      authenticate(p: { reason?: string }, cb?: (ok: boolean, token?: string) => void) { cb?.(p.reason === 'ok', 't'); },
      updateBiometricToken(_t: string, cb?: (ok: boolean) => void) { cb?.(true); }, openSettings() {},
    };
    const { result } = renderHook(() => useBiometrics());
    expect(result.current.available).toBe(true);
    expect(await result.current.authenticate('ok')).toEqual({ ok: true, token: 't' });
    expect((await result.current.authenticate('no')).ok).toBe(false);
  });
});
