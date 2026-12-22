'use client';
import { useRef, useState, type ReactNode } from 'react';
import { cx, useCssVars } from './util';
import { Skeleton, SkeletonText } from './primitives';

export { useSkeletonPhase } from './skeletonPhase';

export interface FormSkeletonProps { /** Number of labelled one-line fields. */ fields?: number; /** Adds a multi-line field at the end. */ textarea?: boolean; /** Adds a button under the fields. */ action?: boolean; className?: string }
/** Loading form with the boxes of labelled `Input`s (real Field classes: same label line, control height and gaps). */
export function FormSkeleton({ fields = 3, textarea = false, action = false, className }: FormSkeletonProps) {
  const field = (k: number, area?: boolean) => (
    <div key={k} className="tnu-field"><span className="tnu-field__label"><SkeletonText width={`${24 + ((k * 11) % 20)}%`} /></span><Skeleton variant="block" className={cx('tnu-sk-ctl', area && 'tnu-sk-ctl--area')} /></div>
  );
  return (
    <div className={cx('tnu-sk-form', className)} aria-hidden="true">
      {Array.from({ length: fields }, (_, i) => field(i))}
      {textarea && field(fields, true)}
      {action && <Skeleton variant="block" className="tnu-sk-ctl tnu-sk-ctl--btn" />}
    </div>
  );
}

export interface StatSkeletonProps { count?: number; /** Reserve the delta/hint line. */ sub?: boolean; /** Same as `StatGrid fit`. */ fit?: boolean; /** Same as `StatGrid flush`. */ flush?: boolean; className?: string }
/** Loading `StatGrid` of `StatCard`s: same grid, same tile height. */
export function StatSkeleton({ count = 4, sub = false, fit, flush, className }: StatSkeletonProps) {
  return (
    <div className={cx('tnu-statgrid', fit && 'tnu-statgrid--fit', flush && 'tnu-statgrid--flush', className)} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="tnu-stat">
          <p className="tnu-stat__label"><span className="tnu-sk-line"><SkeletonText width="70%" /></span></p>
          <p className="tnu-stat__value"><SkeletonText width="45%" /></p>
          {sub && <p className="tnu-stat__sub"><span className="tnu-sk-line"><SkeletonText width="55%" /></span></p>}
        </div>
      ))}
    </div>
  );
}

export interface ChartSkeletonProps { /** Height in px: pass the height of the chart that comes next. */ height?: number; bars?: number; className?: string }
/** Loading chart: bars on a fixed-height plot, so the page does not move when the chart arrives. */
export function ChartSkeleton({ height = 200, bars = 12, className }: ChartSkeletonProps) {
  const ref = useRef<HTMLDivElement>(null);
  useCssVars(ref, { '--tnu-sk-chart': `${height}px` });
  return <div ref={ref} className={cx('tnu-sk-chart', className)} aria-hidden="true">{Array.from({ length: bars }, (_, i) => <Skeleton key={i} variant="block" height={`${30 + ((i * 37) % 60)}%`} />)}</div>;
}

export interface SkeletonSwapProps {
  loading: boolean;
  /** Placeholder with the size of the content. */ skeleton: ReactNode;
  /** Content. Pass a function when it needs the loaded data. */ children: ReactNode | (() => ReactNode);
  /** Accessible name of the loading state. */ label?: string; className?: string;
}
/**
 * Placeholder, then content, in one stable box. The content fades in once (opacity only) when it replaces the placeholder;
 * data that is ready on the first render (a cache hit) shows at once, and later refreshes do not replay the fade.
 */
export function SkeletonSwap({ loading, skeleton, children, label = 'Loading', className }: SkeletonSwapProps) {
  const [was, setWas] = useState(loading);
  if (loading && !was) setWas(true);
  return (
    <div className={cx('tnu-swap', was && !loading && 'tnu-swap--in', className)} aria-busy={loading || undefined} role={loading ? 'status' : undefined} aria-label={loading ? label : undefined}>
      {loading ? skeleton : typeof children === 'function' ? children() : children}
    </div>
  );
}
