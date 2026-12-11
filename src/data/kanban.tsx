'use client';
import { useRef, useState, type DragEvent, type KeyboardEvent, type ReactNode } from 'react';
import { haptic } from '../hooks/webapp';
import { cx } from '../components/util';

export interface KanbanColumn<T> {
  id: string; title: ReactNode;
  items: T[];
  /** Line under the title, e.g. the sum of the deals in the column. */ subtitle?: ReactNode;
  /** Colored top edge of the column. */ tone?: 'accent' | 'success' | 'warning' | 'danger';
}
export interface KanbanMove { id: string; from: string; to: string; index: number }

/**
 * Board of columns with draggable cards (deals, tasks, leads). The kit does not own the data: render `columns`, and on `onMove` update them.
 * Pointer: native drag and drop. Keyboard: focus a card, then Alt+Arrow Left/Right moves it to the neighbour column.
 * Phones: columns sit in a horizontal scroller with snap points.
 */
export function KanbanBoard<T>({ columns, getId, renderCard, onMove, onCardClick, empty = 'No cards', label = 'Board', renderColumnFooter, className }: {
  columns: KanbanColumn<T>[]; getId: (item: T) => string; renderCard: (item: T) => ReactNode;
  onMove?: (move: KanbanMove) => void; onCardClick?: (item: T) => void;
  /** Shown in an empty column. */ empty?: ReactNode; label?: string;
  /** Slot at the bottom of each column (an "add" button). */ renderColumnFooter?: (column: KanbanColumn<T>) => ReactNode; className?: string;
}) {
  const [drag, setDrag] = useState<{ id: string; from: string } | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const live = useRef<HTMLSpanElement>(null);
  const announce = (t: string) => { if (live.current) live.current.textContent = t; };
  const drop = (to: string, e: DragEvent) => {
    e.preventDefault();
    const col = columns.find((c) => c.id === to);
    if (drag && col && drag.from !== to) { haptic('medium'); onMove?.({ id: drag.id, from: drag.from, to, index: col.items.length }); }
    setDrag(null); setOver(null);
  };
  const key = (e: KeyboardEvent, item: T, col: KanbanColumn<T>, ci: number) => {
    if (e.key === 'Enter' && e.target === e.currentTarget) { onCardClick?.(item); return; }
    if (!e.altKey || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
    const next = columns[ci + ((e.key === 'ArrowRight') !== rtl ? 1 : -1)];
    if (!next) return;
    e.preventDefault();
    onMove?.({ id: getId(item), from: col.id, to: next.id, index: next.items.length });
    announce(String(typeof next.title === 'string' ? next.title : next.id));
    const id = getId(item);
    requestAnimationFrame(() => document.querySelector<HTMLElement>(`[data-kanban-card="${CSS.escape(id)}"]`)?.focus());
  };
  return (
    <div className={cx('tnu-kanban', className)} role="group" aria-label={label}>
      <span ref={live} className="tnu-sr" role="status" aria-live="polite" />
      {columns.map((col, ci) => (
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- drop target; keyboard moves go through the cards (Alt+Arrow)
        <div role="group" key={col.id} className={cx('tnu-kanban__col', col.tone && `tnu-kanban__col--${col.tone}`, over === col.id && 'tnu-kanban__col--over')} aria-label={typeof col.title === 'string' ? col.title : col.id}
          onDragOver={(e) => { if (drag) { e.preventDefault(); setOver(col.id); } }} onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOver(null); }} onDrop={(e) => drop(col.id, e)}>
          <div className="tnu-kanban__head">
            <span className="tnu-kanban__title">{col.title}</span><span className="tnu-kanban__count">{col.items.length}</span>
            {col.subtitle && <small className="tnu-kanban__sub">{col.subtitle}</small>}
          </div>
          <div className="tnu-kanban__list">
            {col.items.length === 0 && <p className="tnu-kanban__empty">{empty}</p>}
            {col.items.map((item) => {
              const id = getId(item);
              return (
                <div role="button" key={id} className={cx('tnu-kanban__card', drag?.id === id && 'tnu-kanban__card--drag', onCardClick && 'tnu-kanban__card--click')} data-kanban-card={id} tabIndex={0} draggable={!!onMove}
                  onDragStart={(e) => { setDrag({ id, from: col.id }); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', id); }} onDragEnd={() => { setDrag(null); setOver(null); }}
                  onClick={() => onCardClick?.(item)} onKeyDown={(e) => key(e, item, col, ci)}>
                  {renderCard(item)}
                </div>
              );
            })}
          </div>
          {renderColumnFooter && <div className="tnu-kanban__foot">{renderColumnFooter(col)}</div>}
        </div>
      ))}
    </div>
  );
}
