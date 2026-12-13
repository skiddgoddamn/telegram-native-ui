'use client';
import { useCallback, useEffect, useRef } from 'react';

/**
 * One stack for every layer that can sit on top of the page (Modal, Drawer, BottomSheet, Popover/Menu, shell drawer).
 * Only the top layer reacts to Esc and owns the Tab trap; the page scroll lock is ref-counted so it is released after the last layer closes.
 */
interface Layer { onEscape: () => void }
const stack: Layer[] = [];
let locks = 0;
let listening = false;

function onKey(e: KeyboardEvent) {
  if (e.key !== 'Escape') return;
  stack[stack.length - 1]?.onEscape();
}
function sync() {
  if (stack.length && !listening) { document.addEventListener('keydown', onKey); listening = true; }
  else if (!stack.length && listening) { document.removeEventListener('keydown', onKey); listening = false; }
}

/** Registers a layer while `active` (in open order). Returns `isTop()` for Tab traps. */
export function useOverlayLayer(active: boolean, onEscape: () => void): () => boolean {
  const cb = useRef(onEscape); cb.current = onEscape;
  const layer = useRef<Layer>({ onEscape: () => cb.current() });
  useEffect(() => {
    if (!active) return;
    const l = layer.current;
    stack.push(l); sync();
    return () => { const i = stack.indexOf(l); if (i >= 0) stack.splice(i, 1); sync(); };
  }, [active]);
  return useCallback(() => stack[stack.length - 1] === layer.current, []);
}

/** Ref-counted page scroll lock (`html.tnu-lock`). */
export function lockScroll(): () => void {
  if (locks++ === 0) document.documentElement.classList.add('tnu-lock');
  let done = false;
  return () => { if (done) return; done = true; if (--locks === 0) document.documentElement.classList.remove('tnu-lock'); };
}
