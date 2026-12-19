'use client';
import { useEffect, useId, useLayoutEffect, useRef } from 'react';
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

/** Stable 32-bit hash (FNV-1a) of a seed string. */
export function sheenHash(seed: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 0x01000193); }
  return h >>> 0;
}
/** Seeded placement of the highlight: x/y in % of the photo (upper half, never dead centre on a face), angle in deg. */
export function sheenPlacement(seed: string): { x: number; y: number; angle: number } {
  const h = sheenHash(seed);
  return { x: 15 + (h % 70), y: 6 + ((h >>> 8) % 34), angle: -35 + ((h >>> 16) % 70) };
}

export interface SheenProps {
  /** Follow device tilt where it needs no permission prompt (Telegram DeviceOrientation, Android). Default true. */ tilt?: boolean;
  /** Seed for a per-card placement and angle of the highlight (for example the photo URL or the profile id). */ seed?: string;
  className?: string;
}
/** Glossy photo finish: a soft radial specular highlight, a faint secondary reflection and a very light grain (inline SVG noise, no banding), blended with screen/overlay at low opacity.
 *  Place it inside the photo box (`position: relative`, clipped); it never takes pointer events. Its placement is seeded by `seed`; it drifts with `--tnu-sheen-x` (-1..1, ProfileDeck sets it from the drag)
 *  and device tilt. Static under prefers-reduced-motion. */
export function Sheen({ tilt = true, seed = '', className }: SheenProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const fid = `tnu-grain-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return;
    const p = sheenPlacement(seed);
    el.style.setProperty('--tnu-sheen-px', `${p.x}%`); el.style.setProperty('--tnu-sheen-py', `${p.y}%`); el.style.setProperty('--tnu-sheen-a', `${p.angle}deg`);
  }, [seed]);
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
  return (
    <span ref={ref} className={cx('tnu-sheen', className)} aria-hidden="true">
      <span className="tnu-sheen__spec" />
      <span className="tnu-sheen__ref" />
      <svg className="tnu-sheen__grain" width="100%" height="100%" focusable="false">
        <filter id={fid}><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width="100%" height="100%" filter={`url(#${fid})`} />
      </svg>
    </span>
  );
}
