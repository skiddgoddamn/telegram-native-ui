'use client';
import { useState, type ReactNode } from 'react';
import { haptic } from '../hooks/webapp';
import { cx } from './util';

/* ---------- PhotoCarousel ---------- */
export interface PhotoCarouselProps {
  photos: { src: string; alt?: string }[];
  /** Controlled index; leave undefined for uncontrolled. */ index?: number; onIndexChange?: (i: number) => void;
  aspect?: '3/4' | '1/1' | '4/5';
  /** Shown when `photos` is empty. */ placeholder?: ReactNode;
  labels?: { prev?: string; next?: string; photo?: (i: number, n: number) => string };
  className?: string;
}
/** Photo viewer with story-style tap zones (left/right third) and a segmented progress bar on top. */
export function PhotoCarousel({ photos, index, onIndexChange, aspect = '3/4', placeholder, labels, className }: PhotoCarouselProps) {
  const [inner, setInner] = useState(0);
  const n = photos.length;
  const cur = Math.min(Math.max(index ?? inner, 0), Math.max(n - 1, 0));
  const go = (i: number) => {
    if (i < 0 || i >= n || i === cur) return;
    haptic('selection');
    if (index === undefined) setInner(i);
    onIndexChange?.(i);
  };
  const photoLabel = labels?.photo ?? ((i: number, total: number) => `Photo ${i + 1} of ${total}`);
  return (
    <div className={cx('tnu-carousel', `tnu-carousel--${aspect.replace('/', 'x')}`, className)}>
      {n === 0 ? <div className="tnu-carousel__empty">{placeholder}</div> : (
        <>
          {photos.map((p, i) => (
            i === cur
              ? <img key={i} className="tnu-carousel__img" src={p.src} alt={p.alt ?? photoLabel(i, n)} loading="lazy" decoding="async" draggable={false} />
              : <img key={i} className="tnu-carousel__img tnu-carousel__img--off" src={p.src} alt="" aria-hidden="true" loading="lazy" decoding="async" draggable={false} />
          ))}
          {n > 1 && (
            <>
              <div className="tnu-carousel__bars" aria-hidden="true">
                {photos.map((_, i) => <span key={i} className={cx('tnu-carousel__bar', i <= cur && 'tnu-carousel__bar--on')} />)}
              </div>
              <button type="button" className="tnu-carousel__zone tnu-carousel__zone--prev" aria-label={labels?.prev ?? 'Previous photo'} onClick={() => go(cur - 1)} />
              <button type="button" className="tnu-carousel__zone tnu-carousel__zone--next" aria-label={labels?.next ?? 'Next photo'} onClick={() => go(cur + 1)} />
            </>
          )}
        </>
      )}
    </div>
  );
}
