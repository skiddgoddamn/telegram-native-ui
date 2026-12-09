'use client';
import { useMemo, useRef, useState, type ReactNode } from 'react';
import { haptic } from '../hooks/webapp';
import { cx, useCssVars } from '../components/util';

export interface Column<T> {
  key: string; header: ReactNode;
  /** Cell content; defaults to `row[key]`. */
  render?: (row: T) => ReactNode;
  /** Sort value; enables sorting for the column. Defaults to `row[key]` when `sortable`. */
  sortValue?: (row: T) => number | string;
  sortable?: boolean; align?: 'start' | 'end';
  /** Pin the column to the inline start edge while the table scrolls horizontally (use on the first, identifying column). */
  sticky?: boolean;
}

/**
 * Sortable, paginated table. Rows can be activated by click/Enter. Wide tables scroll horizontally inside a focusable region; the header row is
 * sticky, and with `maxHeight` the body scrolls vertically under it. Mark an identifying column `sticky` to pin it while scrolling sideways.
 */
export function DataTable<T extends Record<string, unknown>>({ columns, data, caption, pageSize = 10, onRowClick, empty = 'No data', rowKey, className, maxHeight }: {
  columns: Column<T>[]; data: T[]; caption: string; pageSize?: number; onRowClick?: (row: T) => void; empty?: ReactNode; rowKey?: (row: T, i: number) => string | number; className?: string;
  /** CSS max-height of the scroll region (e.g. `480px`, `60dvh`); the header stays pinned. Default: grow with content. */ maxHeight?: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  useCssVars(wrap, { '--tnu-table-h': maxHeight });
  const [sort, setSort] = useState<{ key: string; dir: 'asc' | 'desc' } | null>(null);
  const [page, setPage] = useState(0);
  const rows = useMemo(() => {
    const col = columns.find((c) => c.key === sort?.key);
    if (!sort || !col) return data;
    const val = (r: T) => (col.sortValue ? col.sortValue(r) : (r[col.key] as number | string));
    const sign = sort.dir === 'asc' ? 1 : -1;
    return [...data].sort((a, b) => { const x = val(a), y = val(b); return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y))) * sign; });
  }, [data, columns, sort]);
  const pages = Math.max(1, Math.ceil(rows.length / pageSize));
  const cur = Math.min(page, pages - 1);
  const slice = rows.slice(cur * pageSize, cur * pageSize + pageSize);
  const toggle = (key: string) => { haptic('light'); setSort((s) => (s?.key === key ? (s.dir === 'asc' ? { key, dir: 'desc' } : null) : { key, dir: 'asc' })); setPage(0); };
  return (
    <div ref={wrap} className={cx('tnu-table', className)}>
      <div className="tnu-table__scroll" role="region" aria-label={caption} tabIndex={0}>
        <table>
          <caption className="tnu-sr">{caption}</caption>
          <thead><tr>{columns.map((c) => {
            const sortable = c.sortable || !!c.sortValue, dir = sort?.key === c.key ? sort.dir : null;
            return (
              <th key={c.key} scope="col" className={cx(c.align === 'end' && 'tnu-table--end', c.sticky && 'tnu-table--pin')} aria-sort={dir ? (dir === 'asc' ? 'ascending' : 'descending') : sortable ? 'none' : undefined}>
                {sortable ? <button type="button" onClick={() => toggle(c.key)}>{c.header}<span aria-hidden="true" className="tnu-table__arrow">{dir === 'asc' ? '▲' : dir === 'desc' ? '▼' : ''}</span></button> : c.header}
              </th>
            );
          })}</tr></thead>
          <tbody>
            {slice.length === 0 && <tr><td colSpan={columns.length} className="tnu-table__empty">{empty}</td></tr>}
            {slice.map((r, i) => (
              <tr key={rowKey ? rowKey(r, i) : cur * pageSize + i} className={cx(onRowClick && 'tnu-table__row--click')} tabIndex={onRowClick ? 0 : undefined}
                onClick={onRowClick && (() => { haptic('light'); onRowClick(r); })} onKeyDown={onRowClick && ((e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onRowClick(r); } })}>
                {columns.map((c) => <td key={c.key} className={cx(c.align === 'end' && 'tnu-table--end', c.sticky && 'tnu-table--pin')}>{c.render ? c.render(r) : (r[c.key] as ReactNode)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {pages > 1 && (
        <nav className="tnu-table__pager" aria-label={`${caption} pages`}>
          <span aria-live="polite">{cur + 1} / {pages}</span>
          <span><button type="button" disabled={cur === 0} onClick={() => setPage(cur - 1)}>Previous</button><button type="button" disabled={cur >= pages - 1} onClick={() => setPage(cur + 1)}>Next</button></span>
        </nav>
      )}
    </div>
  );
}
