'use client';
import { useId, useRef, useState } from 'react';
import { haptic } from '../hooks/webapp';
import { Icon } from '../components/icons';
import { Popover } from '../components/overlays';
import { Button, DateField } from '../components/primitives';
import { cx } from '../components/util';

export interface DateRange { from: string; to: string }
export interface DateRangePreset { id: string; label: string; range: () => DateRange }
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const ago = (days: number) => { const d = new Date(); d.setDate(d.getDate() - days); return iso(d); };
/** Today, yesterday, last 7 / 30 days, this month. */
export function defaultDateRangePresets(labels: { today?: string; yesterday?: string; week?: string; month?: string; thisMonth?: string } = {}): DateRangePreset[] {
  return [
    { id: 'today', label: labels.today ?? 'Today', range: () => ({ from: ago(0), to: ago(0) }) },
    { id: 'yesterday', label: labels.yesterday ?? 'Yesterday', range: () => ({ from: ago(1), to: ago(1) }) },
    { id: '7d', label: labels.week ?? 'Last 7 days', range: () => ({ from: ago(6), to: ago(0) }) },
    { id: '30d', label: labels.month ?? 'Last 30 days', range: () => ({ from: ago(29), to: ago(0) }) },
    { id: 'mtd', label: labels.thisMonth ?? 'This month', range: () => { const n = new Date(); return { from: iso(new Date(n.getFullYear(), n.getMonth(), 1)), to: ago(0) }; } },
  ];
}
const show = (v: string, locale?: string) => { const d = new Date(`${v}T00:00`); return Number.isNaN(d.getTime()) ? v : new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' }).format(d); };

/** Period filter for reports: a trigger button with the chosen range; its popover has presets plus custom From / To dates and Apply. */
export function DateRangePicker({ value, onChange, presets, label = 'Period', locale, labels, className }: {
  value: DateRange; onChange: (v: DateRange) => void; presets?: DateRangePreset[]; label?: string; locale?: string;
  labels?: { from?: string; to?: string; apply?: string; custom?: string }; className?: string;
}) {
  const list = presets ?? defaultDateRangePresets();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(value);
  const anchor = useRef<HTMLButtonElement>(null);
  const id = useId();
  const active = list.find((p) => { const r = p.range(); return r.from === value.from && r.to === value.to; });
  const text = active ? active.label : value.from === value.to ? show(value.from, locale) : `${show(value.from, locale)} – ${show(value.to, locale)}`;
  const bad = !draft.from || !draft.to || draft.from > draft.to;
  const pick = (r: DateRange) => { haptic('selection'); onChange(r); setOpen(false); };
  return (
    <>
      <button ref={anchor} type="button" className={cx('tnu-daterange', className)} aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? id : undefined} aria-label={`${label}: ${text}`}
        onClick={() => { setDraft(value); setOpen(!open); }}>
        <Icon name="calendar" size={18} /><span className="tnu-daterange__text">{text}</span><Icon name="chevron-down" size={16} />
      </button>
      <Popover open={open} onClose={() => setOpen(false)} anchor={anchor} align="start" role="dialog" id={id} aria-label={label} className="tnu-daterange__pop">
        <div className="tnu-daterange__presets" role="group" aria-label={label}>
          {list.map((p) => <button key={p.id} type="button" className={cx('tnu-daterange__preset', active?.id === p.id && 'tnu-daterange__preset--on')} aria-pressed={active?.id === p.id} onClick={() => pick(p.range())}>{p.label}</button>)}
        </div>
        <div className="tnu-daterange__custom">
          <p className="tnu-daterange__hd">{labels?.custom ?? 'Custom range'}</p>
          <DateField label={labels?.from ?? 'From'} value={draft.from} max={draft.to || undefined} onChange={(from) => setDraft({ ...draft, from })} locale={locale} />
          <DateField label={labels?.to ?? 'To'} value={draft.to} min={draft.from || undefined} onChange={(to) => setDraft({ ...draft, to })} locale={locale} />
          <Button size="s" disabled={bad} onClick={() => pick(draft)}>{labels?.apply ?? 'Apply'}</Button>
        </div>
      </Popover>
    </>
  );
}
