'use client';
import type { ReactNode } from 'react';
import { cx } from '../components/util';

/** Signed change readout: green up / red down. Numbers get an automatic sign and arrow; strings are shown as-is. */
export function Delta({ value, percent, className }: { value: number | string; percent?: boolean; className?: string }) {
  const num = typeof value === 'number';
  const positive = num ? value >= 0 : !/^[-−]/.test(value.trim());
  const text = num ? `${Math.abs(value).toLocaleString()}${percent ? '%' : ''}` : `${value}${percent ? '%' : ''}`;
  return (
    <span className={cx('tnu-delta', positive ? 'tnu-pos' : 'tnu-neg', className)}>
      <span aria-hidden="true">{positive ? '▲' : '▼'}</span>
      <span className="tnu-sr">{positive ? 'up ' : 'down '}</span>{text}
    </span>
  );
}

/** KPI tile. Put several in a `StatGrid`. */
export function StatCard({ label, value, delta, hint, icon, info, loading, tone, spark, className }: {
  label: ReactNode; value: ReactNode; /** A number (shown as a signed percentage), a string such as `+4.2%`, or any node (e.g. `<Delta/>` plus "vs previous period"). */ delta?: number | string | ReactNode; hint?: ReactNode; icon?: ReactNode; /** Slot at the end of the label row for an info hint (a help icon with a tooltip, say). */ info?: ReactNode; loading?: boolean; className?: string;
  /** Colors the value. */ tone?: 'success' | 'warning' | 'danger';
  /** Slot under the value for a mini chart (e.g. a `Sparkline`). */ spark?: ReactNode;
}) {
  return (
    <div className={cx('tnu-stat', className)} aria-busy={loading || undefined}>
      <p className="tnu-stat__label">{icon && <span className="tnu-stat__icon" aria-hidden="true">{icon}</span>}{label}{info && <span className="tnu-stat__info">{info}</span>}</p>
      {loading ? <span className="tnu-skeleton tnu-stat__skel" aria-hidden="true" /> : <p className={cx('tnu-stat__value', tone && `tnu-stat__value--${tone}`)}>{value}</p>}
      {!loading && spark && <div className="tnu-stat__spark">{spark}</div>}
      {!loading && (delta !== undefined || hint) && (
        <p className="tnu-stat__sub">{delta !== undefined && delta !== null && (typeof delta === 'number' || typeof delta === 'string' ? <Delta value={delta} percent={typeof delta === 'number'} /> : <span className="tnu-stat__delta">{delta}</span>)}{hint && <span className="tnu-stat__hint">{hint}</span>}</p>
      )}
    </div>
  );
}

/** Responsive grid for StatCards (2 columns on phones). */
export function StatGrid({ children, className, fit, flush }: { children: ReactNode; className?: string; /** As many tiles per row as fit (any number of tiles, no lonely last row) instead of 2 / 4 columns. */ fit?: boolean; /** No outer margin: for a grid inside an already padded container. */ flush?: boolean }) {
  return <div className={cx('tnu-statgrid', fit && 'tnu-statgrid--fit', flush && 'tnu-statgrid--flush', className)}>{children}</div>;
}

/** Two-pane master-detail. Collapses to the list only on narrow screens when nothing is selected, detail only when selected. */
export function MasterDetail({ list, detail, empty = 'Select an item', className }: { list: ReactNode; detail?: ReactNode; empty?: ReactNode; className?: string }) {
  return (
    <div className={cx('tnu-md', detail ? 'tnu-md--open' : '', className)}>
      <div className="tnu-md__list">{list}</div>
      <div className="tnu-md__detail">{detail ?? <p className="tnu-md__empty">{empty}</p>}</div>
    </div>
  );
}
