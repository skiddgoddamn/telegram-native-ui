'use client';
import { Fragment, useId, useMemo, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { haptic } from '../hooks/webapp';
import { Icon } from '../components/icons';
import { cx, useCssVars } from '../components/util';

export interface Column<T> {
  key: string; header: ReactNode;
  /** Cell content; defaults to `row[key]`. */
  render?: (row: T) => ReactNode;
  /** Sort value; enables sorting for the column. Defaults to `row[key]` when `sortable`. */
  sortValue?: (row: T) => number | string;
  sortable?: boolean; align?: 'start' | 'end';
  /** Shrink the column to its content (row numbers, status, actions); the free width goes to the other columns. */ fit?: boolean;
  /** Pin the column to the inline start edge while the table scrolls horizontally (use on the first, identifying column). */
  sticky?: boolean;
  /** Plain-text name shown beside the value in `mobileCards` mode. Defaults to `header` when that is a string. */ label?: string;
  /** `mobileCards` list layout (Telegram cell): `title` and `subtitle` stack on the left, `value` sits at the end; `hide` drops the column. Untagged columns are hidden once any column is tagged. */ mobile?: 'title' | 'subtitle' | 'value' | 'hide';
}
export type SortState = { key: string; dir: 'asc' | 'desc' } | null;

/**
 * Sortable, paginated table. Rows can be activated by click/Enter. Wide tables scroll horizontally inside a focusable region; the header row is
 * sticky, and with `maxHeight` the body scrolls vertically under it. Mark an identifying column `sticky` to pin it while scrolling sideways.
 */
export function DataTable<T extends Record<string, unknown>>({ columns, data, caption, pageSize = 10, onRowClick, rowActive, empty = 'No data', rowKey, className, maxHeight, renderExpanded, rowClassName, rowTone, sort: sortProp, onSortChange, total, page: pageProp, onPage, mobileCards, flush, labels, renderRow, totalLabel, children, style, ...rest }: Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  columns: Column<T>[]; data: T[]; caption: string; pageSize?: number; onRowClick?: (row: T) => void; empty?: ReactNode; rowKey?: (row: T, i: number) => string | number; className?: string;
  /** CSS max-height of the scroll region (e.g. `480px`, `60dvh`); the header stays pinned. Default: grow with content. */ maxHeight?: string;
  /** Makes rows expandable: a leading toggle column reveals this content in a full-width row under the row. */ renderExpanded?: (row: T) => ReactNode;
  /** Marks the selected row (accent tint, `aria-current`). */ rowActive?: (row: T) => boolean;
  /** Extra class per row. */ rowClassName?: (row: T) => string | undefined;
  /** Tint a row's leading edge by status. */ rowTone?: (row: T) => 'success' | 'warning' | 'danger' | undefined;
  /** Server-side sorting: pass `onSortChange` (and optionally the current `sort`); the table then shows `data` in the order given instead of sorting it. */
  sort?: SortState; onSortChange?: (sort: SortState) => void;
  /** Server-side paging: `data` is the current page only; pass the overall `total` rows, the zero-based `page` and `onPage`. */ total?: number; page?: number; onPage?: (page: number) => void;
  /** Sits flush inside a card/section that already pads its content: no outer margin, own background or edge padding, so the table lines up with the title and controls above it. */ flush?: boolean;
  /** Below 640px each row becomes a card with "label: value" lines instead of a sideways-scrolling table. */ mobileCards?: boolean;
  labels?: { previous?: string; next?: string; expand?: string; collapse?: string };
  /** Take over a row: receives the row, its default `<td>` cells and the index; return a full `<tr>` (custom classes, extra attributes, a different layout). */ renderRow?: (row: T, cells: ReactNode, index: number) => ReactNode;
  /** "Total N" line in the footer. A string gets the number appended; a function receives it. Uses `total` (server paging) or the row count. */ totalLabel?: string | ((total: number) => ReactNode);
  /** Pre-built `<tr>` rows appended to the body (summary rows, grouped rows, a loading row). */ children?: ReactNode;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const uid = useId();
  useCssVars(wrap, { '--tnu-table-h': maxHeight });
  const [innerSort, setInnerSort] = useState<SortState>(null);
  const [innerPage, setInnerPage] = useState(0);
  const [open, setOpen] = useState<Set<string | number>>(new Set());
  const remoteSort = !!onSortChange, remotePage = !!onPage;
  const sort = sortProp !== undefined ? sortProp : innerSort;
  const rows = useMemo(() => {
    const col = columns.find((c) => c.key === sort?.key);
    if (remoteSort || !sort || !col) return data;
    const val = (r: T) => (col.sortValue ? col.sortValue(r) : (r[col.key] as number | string));
    const sign = sort.dir === 'asc' ? 1 : -1;
    return [...data].sort((a, b) => { const x = val(a), y = val(b); return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y))) * sign; });
  }, [data, columns, sort, remoteSort]);
  const count = remotePage ? (total ?? data.length) : rows.length;
  const pages = Math.max(1, Math.ceil(count / pageSize));
  const cur = Math.min(remotePage ? (pageProp ?? 0) : innerPage, pages - 1);
  const slice = remotePage ? rows : rows.slice(cur * pageSize, cur * pageSize + pageSize);
  const goPage = (n: number) => { if (remotePage) onPage!(n); else setInnerPage(n); };
  const toggle = (key: string) => {
    haptic('light');
    const next: SortState = sort?.key === key ? (sort.dir === 'asc' ? { key, dir: 'desc' } : null) : { key, dir: 'asc' };
    setInnerSort(next); onSortChange?.(next); if (!remotePage) setInnerPage(0); else onPage!(0);
  };
  const L = { previous: 'Previous', next: 'Next', expand: 'Expand row', collapse: 'Collapse row', ...labels };
  const span = columns.length + (renderExpanded ? 1 : 0);
  return (
    <div ref={wrap} className={cx('tnu-table', mobileCards && 'tnu-table--cards', flush && 'tnu-table--flush', mobileCards && columns.some((c) => c.mobile) && 'tnu-table--list', className)} style={style} {...rest}>
      <div className="tnu-table__scroll" role="region" aria-label={caption} tabIndex={0} onScroll={(e) => { const el = e.currentTarget; const on = el.scrollLeft > 0; if (on !== (el.dataset.scrolled === 'true')) el.dataset.scrolled = String(on); }}>
        <table>
          <caption className="tnu-sr">{caption}</caption>
          <thead><tr>{renderExpanded && <th scope="col" className="tnu-table__exp"><span className="tnu-sr">{L.expand}</span></th>}{columns.map((c) => {
            const sortable = c.sortable || !!c.sortValue, dir = sort?.key === c.key ? sort.dir : null;
            return (
              <th key={c.key} scope="col" className={cx(c.align === 'end' && 'tnu-table--end', c.sticky && 'tnu-table--pin', c.fit && 'tnu-table--fit')} aria-sort={dir ? (dir === 'asc' ? 'ascending' : 'descending') : sortable ? 'none' : undefined}>
                {sortable ? <button type="button" onClick={() => toggle(c.key)}>{c.header}<span aria-hidden="true" className="tnu-table__arrow">{dir === 'asc' ? '▲' : dir === 'desc' ? '▼' : ''}</span></button> : c.header}
              </th>
            );
          })}</tr></thead>
          <tbody>
            {slice.length === 0 && !children && <tr><td colSpan={span} className="tnu-table__empty">{empty}</td></tr>}
            {slice.map((r, i) => {
              const key = rowKey ? rowKey(r, i) : cur * pageSize + i;
              const isOpen = !!renderExpanded && open.has(key);
              const tone = rowTone?.(r);
              return (
                <Fragment key={key}>
                  {(() => {
                    const cells = (<>
                    {renderExpanded && (
                      <td className="tnu-table__exp">
                        <button type="button" className="tnu-table__expbtn" aria-expanded={isOpen} aria-controls={`${uid}-x${i}`} aria-label={isOpen ? L.collapse : L.expand}
                          onClick={(e) => { e.stopPropagation(); haptic('selection'); setOpen((o) => { const n = new Set(o); if (n.has(key)) n.delete(key); else n.add(key); return n; }); }}>
                          <Icon name={isOpen ? 'chevron-down' : 'chevron-right'} size={18} />
                        </button>
                      </td>
                    )}
                    {columns.map((c) => <td key={c.key} data-mobile={mobileCards ? (c.mobile ?? 'hide') : undefined} data-label={mobileCards ? (c.label ?? (typeof c.header === 'string' ? c.header : undefined)) : undefined} className={cx(c.align === 'end' && 'tnu-table--end', c.sticky && 'tnu-table--pin', c.fit && 'tnu-table--fit')}>{c.render ? c.render(r) : (r[c.key] as ReactNode)}</td>)}
                    </>);
                    return renderRow ? renderRow(r, cells, i) : (
                  <tr className={cx(onRowClick && 'tnu-table__row--click', rowActive?.(r) && 'tnu-table__row--active', tone && `tnu-table__row--${tone}`, rowClassName?.(r))} aria-current={rowActive?.(r) ? 'true' : undefined} tabIndex={onRowClick ? 0 : undefined}
                    onClick={onRowClick && (() => { haptic('light'); onRowClick(r); })} onKeyDown={onRowClick && ((e) => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onRowClick(r); } })}>
                    {cells}
                  </tr>
                    );
                  })()}
                  {isOpen && <tr className="tnu-table__expanded"><td id={`${uid}-x${i}`} colSpan={span}>{renderExpanded!(r)}</td></tr>}
                </Fragment>
              );
            })}
            {children}
          </tbody>
        </table>
      </div>
      {(pages > 1 || totalLabel) && (
        <nav className="tnu-table__pager" aria-label={`${caption} pages`}>
          {totalLabel && <span className="tnu-table__total">{typeof totalLabel === 'function' ? totalLabel(count) : `${totalLabel} ${count.toLocaleString()}`}</span>}
          {pages > 1 && <span aria-live="polite">{cur + 1} / {pages}</span>}
          {pages > 1 && <span><button type="button" disabled={cur === 0} onClick={() => goPage(cur - 1)}>{L.previous}</button><button type="button" disabled={cur >= pages - 1} onClick={() => goPage(cur + 1)}>{L.next}</button></span>}
        </nav>
      )}
    </div>
  );
}
