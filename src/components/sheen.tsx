'use client';
import { useEffect, useRef } from 'react';
import { getWebApp } from '../hooks/webapp';
import { cx } from './util';

/* Device tilt for the sheen: one shared subscription for every mounted Sheen. Telegram's DeviceOrientation (Bot API 8.0+) first; else the browser
   `deviceorientation` event, but only where it needs no permission prompt (iOS Safari asks, so there the sheen stays static + drag). */
type TiltCb = (g: number) => void;
const subs = new Set<TiltCb>();
let stop: (() => void) | null = null;
const emit = (deg: number) => { for (const cb of subs) cb(Math.max(-1, Math.min(1, deg / 35))); };
function startTilt(): (() => void) | null {
  const app = getWebApp() as (ReturnType<typeof getWebApp> & { DeviceOrientation?: { gamma?: number | null; start(p?: { refresh_rate?: number }): void; stop(): void } }) | undefined;
  const dor = app?.DeviceOrientation;
  if (app && dor && app.isVersionAtLeast?.('8.0')) {
    const on = () => { const g = dor.gamma; if (typeof g === 'number') emit((g * 180) / Math.PI); };
    try { dor.start({ refresh_rate: 50 }); app.onEvent('deviceOrientationChanged', on); } catch { return null; }
    return () => { try { app.offEvent('deviceOrientationChanged', on); dor.stop(); } catch { /* ignore */ } };
  }
  if (typeof window === 'undefined' || typeof DeviceOrientationEvent === 'undefined') return null;
  if (typeof (DeviceOrientationEvent as unknown as { requestPermission?: unknown }).requestPermission === 'function') return null;
  const on = (e: DeviceOrientationEvent) => { if (typeof e.gamma === 'number') emit(e.gamma); };
  window.addEventListener('deviceorientation', on);
  return () => window.removeEventListener('deviceorientation', on);
}
function subscribe(cb: TiltCb) {
  subs.add(cb); if (subs.size === 1) stop = startTilt();
  return () => { subs.delete(cb); if (subs.size === 0) { stop?.(); stop = null; } };
}

export interface SheenProps {
  /** Follow device tilt where it needs no permission prompt (Telegram DeviceOrientation, Android). Default true. */ tilt?: boolean;
  className?: string;
}
/** Soft diagonal specular highlight, like light on a glossy photo. Place it inside a `position: relative` card with a border radius; it never takes pointer events.
 *  It shifts with `--tnu-sheen-x` (-1..1) set by an ancestor (ProfileDeck sets it from the drag) and with device tilt. Static under prefers-reduced-motion. */
export function Sheen({ tilt = true, className }: SheenProps) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el || !tilt) return;
    if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0, last = 0;
    const unsub = subscribe((t) => {
      last = t;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; el.style.setProperty('--tnu-sheen-t', last.toFixed(3)); });
    });
    return () => { unsub(); cancelAnimationFrame(raf); };
  }, [tilt]);
  return <span ref={ref} className={cx('tnu-sheen', className)} aria-hidden="true" />;
}
