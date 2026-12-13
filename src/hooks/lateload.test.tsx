import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { renderHook, act, render, screen, fireEvent } from '@testing-library/react';
import { mockTelegramEnv } from './mock';
import { registerWebApp, onWebAppReady, haptic, configureHaptics, useTelegram, useColorScheme, useInitData, useHaptics } from './index';
import { AppRoot, Avatar } from '../index';

beforeEach(() => vi.useFakeTimers());
afterEach(() => { vi.useRealTimers(); registerWebApp(undefined); configureHaptics({ vibrate: true }); delete (navigator as unknown as { vibrate?: unknown }).vibrate; });

describe('late-loaded Telegram SDK', () => {
  it('onWebAppReady fires once the script appears and can be cancelled', () => {
    const cb = vi.fn(); const cancelled = vi.fn();
    onWebAppReady(cb); const stop = onWebAppReady(cancelled); stop();
    expect(cb).not.toHaveBeenCalled();
    mockTelegramEnv();
    act(() => { vi.advanceTimersByTime(150); });
    expect(cb).toHaveBeenCalledTimes(1); expect(cancelled).not.toHaveBeenCalled();
  });
  it('hooks pick up the WebApp that loads after mount, no ready gate needed', () => {
    const tg = renderHook(() => useTelegram()); const scheme = renderHook(() => useColorScheme()); const init = renderHook(() => useInitData());
    expect(tg.result.current.isTMA).toBe(false); expect(scheme.result.current).toBeUndefined();
    act(() => { mockTelegramEnv({ platform: 'ios', colorScheme: 'dark', initData: 'query_id=1&hash=x' }); vi.advanceTimersByTime(150); });
    expect(tg.result.current.isTMA).toBe(true); expect(tg.result.current.platform).toBe('ios');
    expect(scheme.result.current).toBe('dark'); expect(init.result.current.raw).toBe('query_id=1&hash=x');
  });
  it('AppRoot applies the theme once a late SDK arrives', () => {
    render(<AppRoot data-testid="r">x</AppRoot>);
    const root = screen.getByTestId('r');
    expect(root.style.getPropertyValue('--tg-bg')).toBe('');
    act(() => { mockTelegramEnv({ colorScheme: 'dark' }); vi.advanceTimersByTime(150); });
    expect(root.style.getPropertyValue('--tg-bg')).toBe('#17212b');
    expect(root.dataset.scheme).toBe('dark');
  });
});

describe('vibrate fallback', () => {
  it('uses navigator.vibrate outside Telegram and can be disabled', () => {
    const vibrate = vi.fn(() => true); (navigator as unknown as { vibrate: unknown }).vibrate = vibrate;
    haptic('light'); expect(vibrate).toHaveBeenCalledWith(10);
    haptic('error'); expect(vibrate).toHaveBeenLastCalledWith([30, 50, 30]);
    expect(renderHook(() => useHaptics()).result.current.supported).toBe(true);
    configureHaptics({ vibrate: false }); haptic('light'); expect(vibrate).toHaveBeenCalledTimes(2);
  });
  it('prefers Telegram HapticFeedback when present', () => {
    const vibrate = vi.fn(() => true); (navigator as unknown as { vibrate: unknown }).vibrate = vibrate;
    const app = mockTelegramEnv(); haptic('light');
    expect(app.calls).toContain('impact:light'); expect(vibrate).not.toHaveBeenCalled();
  });
});

describe('AppRoot theme overrides', () => {
  it('keep winning after themeChanged and accept raw CSS variables', () => {
    const app = mockTelegramEnv();
    render(<AppRoot data-testid="r" theme={{ button_color: '#ff0066', '--tnu-radius': '4px' }}>x</AppRoot>);
    const root = screen.getByTestId('r');
    expect(root.style.getPropertyValue('--tg-button')).toBe('#ff0066');
    expect(root.style.getPropertyValue('--tnu-radius')).toBe('4px');
    act(() => app.setTheme('dark'));
    expect(root.style.getPropertyValue('--tg-button')).toBe('#ff0066');
    expect(root.style.getPropertyValue('--tg-bg')).toBe('#17212b');
  });
  it('applies overrides even with no Telegram at all', () => {
    render(<AppRoot data-testid="r" theme={{ accent_text_color: '#0a0' }}>x</AppRoot>);
    expect(screen.getByTestId('r').style.getPropertyValue('--tg-accent')).toBe('#0a0');
  });
});

describe('Avatar', () => {
  it('falls back to initials when the image fails', () => {
    const { container } = render(<Avatar name="Ann Lee" src="https://x.invalid/a.png" />);
    const img = container.querySelector('img')!;
    fireEvent.error(img);
    expect(container.querySelector('img')).toBeNull();
    expect(screen.getByText('AL')).toBeInTheDocument();
  });
});

describe('vibrate before a user gesture', () => {
  it('stays silent until the page has been interacted with', () => {
    const vibrate = vi.fn(() => true); (navigator as unknown as { vibrate: unknown }).vibrate = vibrate;
    Object.defineProperty(navigator, 'userActivation', { value: { hasBeenActive: false }, configurable: true });
    haptic('light'); expect(vibrate).not.toHaveBeenCalled();
    Object.defineProperty(navigator, 'userActivation', { value: { hasBeenActive: true }, configurable: true });
    haptic('light'); expect(vibrate).toHaveBeenCalledWith(10);
    delete (navigator as unknown as { userActivation?: unknown }).userActivation;
  });
});
