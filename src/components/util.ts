import { useLayoutEffect, type RefObject } from 'react';

export const cx = (...a: (string | false | null | undefined | 0 | 0n)[]) => a.filter(Boolean).join(' ');

/**
 * Sets CSS custom properties through the CSSOM after mount. Server markup never carries a `style=""` attribute,
 * so the kit works with `style-src 'self'` (no 'unsafe-inline').
 */
export function useCssVars(ref: RefObject<HTMLElement | null>, vars: Record<string, string | number | undefined>): void {
  const key = JSON.stringify(vars);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    for (const [k, v] of Object.entries(vars)) {
      if (v === undefined) el.style.removeProperty(k); else el.style.setProperty(k, String(v));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, key]);
}

let uid = 0;
export const nextId = (p = 'tnu') => `${p}-${++uid}`;
