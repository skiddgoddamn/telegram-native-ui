'use client';
import { useEffect, type RefObject } from 'react';

/**
 * Makes a sideways-scrolling strip usable with a mouse: the wheel scrolls it horizontally (at the edge the page scrolls as usual) and it can be
 * dragged with the left button. A drag never turns into a click on the item under the pointer. Touch and trackpads keep native scrolling.
 */
export function useHScroll(ref: RefObject<HTMLElement | null>, enabled = true) {
  useEffect(() => {
    const el = ref.current; if (!el || !enabled) return;
    const max = () => el.scrollWidth - el.clientWidth;
    const wheel = (e: WheelEvent) => {
      const m = max();
      if (m <= 1 || Math.abs(e.deltaY) <= Math.abs(e.deltaX) || e.ctrlKey) return;
      if ((el.scrollLeft <= 0 && e.deltaY < 0) || (el.scrollLeft >= m - 1 && e.deltaY > 0)) return;
      e.preventDefault(); el.scrollLeft = Math.max(0, Math.min(m, el.scrollLeft + (e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY)));
    };
    let stop: (() => void) | undefined;
    const swallow = (e: Event) => { e.preventDefault(); e.stopPropagation(); };
    const down = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0 || max() <= 1) return;
      const x = e.clientX, from = el.scrollLeft;
      let dragged = false;
      const move = (m: PointerEvent) => {
        const dx = m.clientX - x;
        if (!dragged && Math.abs(dx) < 6) return;
        dragged = true; el.classList.add('tnu-dragging'); el.scrollLeft = from - dx;
      };
      const up = () => {
        stop?.();
        if (!dragged) return;
        el.classList.remove('tnu-dragging');
        // the click that ends a drag fires right after pointerup; drop only that one
        el.addEventListener('click', swallow, { capture: true, once: true });
        setTimeout(() => el.removeEventListener('click', swallow, { capture: true }), 0);
      };
      stop = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); };
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    };
    const noNativeDrag = (e: Event) => e.preventDefault(); // links would otherwise start their own drag
    el.addEventListener('wheel', wheel, { passive: false }); el.addEventListener('pointerdown', down); el.addEventListener('dragstart', noNativeDrag);
    return () => { stop?.(); el.removeEventListener('wheel', wheel); el.removeEventListener('pointerdown', down); el.removeEventListener('dragstart', noNativeDrag); };
  }, [ref, enabled]);
}

/**
 * Centres `item` by moving only the strip: `scrollIntoView` also scrolls the page, so a strip below the fold used to drag the page down on mount.
 * The delta is physical (screen pixels), so right-to-left strips need no special case.
 */
export function centerInStrip(strip: HTMLElement | null, item: Element | null | undefined) {
  if (!strip || !item) return;
  const s = strip.getBoundingClientRect(), r = item.getBoundingClientRect();
  strip.scrollLeft += r.left + r.width / 2 - (s.left + s.width / 2);
}
