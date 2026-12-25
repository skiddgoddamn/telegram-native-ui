'use client';
import { haptic } from '../hooks/webapp';
import { Icon } from './icons';
import { Menu, type MenuEntry } from './overlays';
import { cx } from './util';

export type SortDir = 'asc' | 'desc';
export interface SortControlProps<T extends string> {
  options: { value: T; label: string }[]; value: T; dir: SortDir;
  /** Called with the new field and direction whenever either is picked. */ onChange: (value: T, dir: SortDir) => void;
  /** Accessible name of the button and the menu. */ label?: string; labels?: { asc?: string; desc?: string };
  /** Icon-only button for narrow toolbars. */ compact?: boolean; align?: 'start' | 'end'; disabled?: boolean; className?: string;
}
/** Sort pill: shows the current field and direction, opens a menu with the fields and ascending / descending. */
export function SortControl<T extends string>({ options, value, dir, onChange, label = 'Sort', labels, compact, align = 'end', disabled, className }: SortControlProps<T>) {
  const asc = labels?.asc ?? 'Ascending', desc = labels?.desc ?? 'Descending';
  const current = options.find((o) => o.value === value);
  const items: MenuEntry[] = [
    ...options.map((o) => ({ label: o.label, checked: o.value === value, onSelect: () => onChange(o.value, dir) })),
    { divider: true },
    { label: asc, icon: 'arrow-up', checked: dir === 'asc', onSelect: () => onChange(value, 'asc') },
    { label: desc, icon: 'arrow-down', checked: dir === 'desc', onSelect: () => onChange(value, 'desc') },
  ];
  return (
    <Menu label={label} items={items} align={align} trigger={({ onClick, ...p }) => (
      <button type="button" {...p} disabled={disabled} className={cx('tnu-sort', compact && 'tnu-sort--compact', className)}
        aria-label={`${label}: ${current?.label ?? ''}, ${dir === 'asc' ? asc : desc}`} onClick={() => { haptic('selection'); onClick(); }}>
        {!compact && <span className="tnu-sort__label">{current?.label}</span>}
        <Icon name={dir === 'asc' ? 'arrow-up' : 'arrow-down'} size={18} />
      </button>
    )} />
  );
}
