'use client';
import { useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { StickerPlayback } from './playback';
import { decodeLottie } from './decode';

export type StickerSize = 's' | 'm' | 'l' | 'xl';
export interface StickerProps {
  /** URL of a `.tgs` or Lottie `.json`, or an already-parsed animation object. */
  src: string | Record<string, unknown>;
  size?: StickerSize; loop?: boolean; autoplay?: boolean; label?: string;
  /** Rendered while loading and on error (a blocked or truncated download times out after 10 s); sized to the sticker box. */
  fallback?: ReactNode; className?: string;
}

type Player = { destroy(): void; play(): void; pause(): void; goToAndStop(v: number, isFrame?: boolean): void };
const cache = new Map<string, Promise<Record<string, unknown>>>();
const load = (src: string) => {
  let p = cache.get(src);
  if (!p) { p = fetch(src, { signal: AbortSignal.timeout?.(10_000) }).then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.arrayBuffer(); }).then(decodeLottie); p.catch(() => cache.delete(src)); cache.set(src, p); }
  return p;
};
/* lottie-web chunk: one shared import, retried once (a flaky mobile network or a proxy that cuts large files). */
let lottieMod: Promise<unknown> | undefined;
const loadLottie = (): Promise<unknown> => {
  if (!lottieMod) {
    /* Inside try: bundlers treat the optional peer lottie-web as optional (an app without it still builds and shows the fallback). */
    const get = async (): Promise<unknown> => { try { return await import('lottie-web/build/player/lottie_light_canvas'); } catch (e) { throw new Error('lottie-web unavailable', { cause: e }); } };
    lottieMod = get().catch(() => new Promise((r) => setTimeout(r, 1500)).then(get));
    lottieMod.catch(() => { lottieMod = undefined; });
  }
  return lottieMod;
};
/** Fetch and decode a `.tgs` / Lottie URL ahead of time (for example stamps shown mid-gesture), so the Sticker that shows it later starts at once. Failures are swallowed and retried on the next load. */
export function preloadSticker(src: string): void { load(src).catch(() => {}); loadLottie().catch(() => {}); }

/**
 * Animated sticker / emoji renderer. lottie-web's light canvas build is imported lazily (no eval, no inline styles),
 * playback pauses off-screen via IntersectionObserver and stops on the first frame with prefers-reduced-motion.
 */
export function Sticker({ src, size = 'l', loop = true, autoplay = true, label, fallback, className }: StickerProps) {
  const box = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const active = useContext(StickerPlayback);
  const activeRef = useRef(active); activeRef.current = active;
  const playerRef = useRef<Player | undefined>(undefined); const visible = useRef(false);
  /* Paused by StickerPlayback: hold the first frame; resume where visible. */
  useEffect(() => { const p = playerRef.current; if (!p || !autoplay) return; if (active && visible.current) p.play(); else if (!active) p.goToAndStop(0, true); }, [active, autoplay]);

  useEffect(() => {
    const el = box.current; if (!el) return;
    let player: Player | undefined; let io: IntersectionObserver | undefined; let dead = false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    (async () => {
      try {
        const [data, mod] = await Promise.all([typeof src === 'string' ? load(src) : Promise.resolve(src), loadLottie()]);
        if (dead) return;
        const lottie = ((mod as { default?: unknown }).default ?? mod) as { loadAnimation(o: object): Player };
        player = lottie.loadAnimation({ container: el, renderer: 'canvas', loop: loop && !reduced, autoplay: false, animationData: structuredClone(data), rendererSettings: { clearCanvas: true, progressiveLoad: true } });
        setState('ready'); playerRef.current = player;
        if (reduced) { player.goToAndStop(0, true); return; }
        if (!autoplay) return;
        if (!activeRef.current) player.goToAndStop(0, true);
        io = new IntersectionObserver(([e]) => { visible.current = !!e?.isIntersecting; if (e?.isIntersecting && activeRef.current) player?.play(); else player?.pause(); }, { threshold: 0.1 });
        io.observe(el);
      } catch { if (!dead) setState('error'); }
    })();
    return () => { dead = true; io?.disconnect(); player?.destroy(); playerRef.current = undefined; };
  }, [src, loop, autoplay]);

  return (
    <span ref={box} className={['tnu-sticker', `tnu-sticker--${size}`, className].filter(Boolean).join(' ')} role="img" aria-label={label ?? 'Animated sticker'} data-state={state}>
      {state !== 'ready' && fallback}
    </span>
  );
}
