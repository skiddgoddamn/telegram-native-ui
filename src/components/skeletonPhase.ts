'use client';
import { useLayoutEffect, type RefObject } from 'react';

/** One loading session: from the first placeholder on screen until none has been there for GAP ms. */
const GAP = 120;
const s = { start: 0, live: 0, ended: -Infinity, batch: 0 as 0 | 1 | 2 };

/**
 * Keeps placeholders in one phase. A skeleton that replaces another one (route placeholder -> page placeholder -> block placeholder)
 * continues the fade-in and the shimmer from where the previous one was, instead of vanishing for the start delay and blinking.
 * Writes the elapsed time to `--tnu-sk-skip` on the element; the CSS subtracts it from the delay. `Skeleton` calls it itself:
 * use the hook only for your own placeholder element.
 */
export function useSkeletonPhase(ref: RefObject<HTMLElement | null>): void {
  useLayoutEffect(() => {
    const el = ref.current; const now = performance.now();
    // First element of this commit: was it already animating (server markup being hydrated)?
    if (!s.batch) {
      const t = el?.getAnimations?.()[0]?.currentTime; const ran = typeof t === 'number' ? t : 0;
      s.batch = ran > 16 ? 2 : 1;
      queueMicrotask(() => { s.batch = 0; });
      if (!s.live && now - s.ended > GAP) s.start = now - ran;
    }
    s.live++;
    const skip = Math.round(now - s.start);
    if (el && s.batch === 1 && skip > 16) el.style.setProperty('--tnu-sk-skip', `${skip}ms`);
    return () => { if (!--s.live) s.ended = performance.now(); };
  }, [ref]);
}
