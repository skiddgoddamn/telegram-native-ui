'use client';
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { haptic } from '../hooks/webapp';
import { Icon } from './icons';
import { Popover } from './overlays';
import { cx } from './util';

/* ---------- MultiSelect ---------- */
export interface MultiOption<T extends string> { value: T; label: string; disabled?: boolean }
export interface MultiSelectProps<T extends string> {
  options: MultiOption<T>[]; value: T[]; onChange: (value: T[]) => void; label: string; placeholder?: string; hint?: ReactNode; error?: ReactNode;
  /** Open on mount (previews, tests). */ defaultOpen?: boolean; className?: string;
  /** Screen-reader text for the chip remove buttons, e.g. `(l) => \`Убрать ${l}\``. */ removeLabel?: (label: string) => string;
}
/** Multi-pick field: selected values show as removable chips, the picker is a checkmark listbox in a popover (arrows, Space/Enter toggle, Esc closes). */
export function MultiSelect<T extends string>({ options, value, onChange, label, placeholder = 'Select', hint, error, defaultOpen = false, className, removeLabel = (l) => `Remove ${l}` }: MultiSelectProps<T>) {
  const [open, setOpen] = useState(defaultOpen);
  const anchor = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const id = useId();
  const items = () => [...(list.current?.querySelectorAll<HTMLElement>('[role="option"]:not([aria-disabled="true"])') ?? [])];
  const close = useCallback(() => { setOpen(false); trigger.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => { if (open) { const it = items(); (it.find((x) => x.getAttribute('aria-selected') === 'true') ?? it[0])?.focus({ preventScroll: true }); } }, [open]);
  const toggle = (v: T) => { haptic('selection'); onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]); };
  const onKey = (e: React.KeyboardEvent) => {
    const it = items(), i = it.indexOf(document.activeElement as HTMLElement);
    let n: number | null = null;
    if (e.key === 'ArrowDown') n = (i + 1) % it.length; else if (e.key === 'ArrowUp') n = (i - 1 + it.length) % it.length;
    else if (e.key === 'Home') n = 0; else if (e.key === 'End') n = it.length - 1;
    else if (e.key === 'Tab') { setOpen(false); return; }
    if (n !== null) { e.preventDefault(); it[n]?.focus(); }
  };
  const byValue = new Map(options.map((o) => [o.value, o]));
  const chosen = value.map((v) => byValue.get(v)).filter((o): o is MultiOption<T> => !!o);
  return (
    <div className={cx('tnu-field tnu-ms', error && 'tnu-field--error', className)}>
      <span id={`${id}-l`} className="tnu-field__label">{label}</span>
      <div ref={anchor} className="tnu-field__control tnu-ms__control">
        {chosen.length > 0 && (
          <ul className="tnu-ms__chips" aria-label={`${label}: selected`}>
            {chosen.map((o) => (
              <li key={o.value} className="tnu-chip"><span>{o.label}</span>
                <button type="button" className="tnu-chip__x" aria-label={removeLabel(o.label)} onClick={() => toggle(o.value)}><Icon name="close" size={12} strokeWidth={2.6} /></button>
              </li>
            ))}
          </ul>
        )}
        <button ref={trigger} type="button" id={`${id}-t`} className="tnu-ms__trigger" aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? `${id}-p` : undefined}
          aria-labelledby={`${id}-l ${id}-t`} aria-describedby={error || hint ? `${id}-msg` : undefined} onClick={() => setOpen((o) => !o)}
          onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); } }}>
          <span className="tnu-ms__ph">{chosen.length ? `+ ${placeholder}` : placeholder}</span><Icon name="chevron-down" size={16} />
        </button>
      </div>
      {(error || hint) && <p id={`${id}-msg`} className="tnu-field__msg" role={error ? 'alert' : undefined}>{error ?? hint}</p>}
      <Popover open={open} onClose={close} anchor={anchor} matchWidth className="tnu-ms__pop">
        <div ref={list} id={`${id}-p`} role="listbox" aria-multiselectable="true" aria-labelledby={`${id}-l`} className="tnu-ms__list" onKeyDown={onKey}>
          {options.map((o) => {
            const on = value.includes(o.value);
            return (
              <div key={o.value} role="option" tabIndex={-1} aria-selected={on} aria-disabled={o.disabled || undefined} className="tnu-ms__opt"
                onClick={() => { if (!o.disabled) toggle(o.value); }}
                onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!o.disabled) toggle(o.value); } }}>
                <span className="tnu-ms__tick" aria-hidden="true">{on && <Icon name="check" size={16} strokeWidth={2.6} />}</span><span>{o.label}</span>
              </div>
            );
          })}
        </div>
      </Popover>
    </div>
  );
}

/* ---------- InlineEdit ---------- */
export interface InlineEditProps {
  value: string;
  /** Called with the trimmed new value when it changed and passed `validate`. Return/resolve normally to leave edit mode. */
  onSave: (value: string) => void;
  /** Accessible name of the field, e.g. "Project name". */ label: string;
  placeholder?: string;
  /** Return an error message to keep editing, or nothing when valid. */ validate?: (value: string) => string | undefined | null | false;
  /** Start in edit mode (previews, tests). */ defaultEditing?: boolean; className?: string; editLabel?: string;
}
/** Click-to-edit text. Enter or blur saves, Escape cancels; focus returns to the display button after leaving edit mode. */
export function InlineEdit({ value, onSave, label, placeholder = 'Empty', validate, defaultEditing = false, className, editLabel = 'Edit' }: InlineEditProps) {
  const [editing, setEditing] = useState(defaultEditing);
  const [draft, setDraft] = useState(value);
  const [error, setError] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const refocus = useRef(false);
  const done = useRef(false);
  const id = useId();
  useEffect(() => { if (editing) { done.current = false; const el = input.current; el?.focus({ preventScroll: true }); el?.select(); } }, [editing]);
  useEffect(() => { if (!editing && refocus.current) { refocus.current = false; btn.current?.focus({ preventScroll: true }); } }, [editing]);
  const start = () => { setDraft(value); setError(null); setEditing(true); };
  const finish = (save: boolean, restoreFocus: boolean) => {
    if (done.current) return;
    if (save) {
      const next = draft.trim();
      const msg = next === value ? null : validate?.(next) || null;
      if (msg) { setError(msg); input.current?.focus(); return; }
      done.current = true; refocus.current = restoreFocus; setEditing(false); setError(null);
      if (next !== value) { haptic('selection'); onSave(next); }
      return;
    }
    done.current = true; refocus.current = restoreFocus; setEditing(false); setError(null);
  };
  if (!editing) {
    return (
      <button ref={btn} type="button" className={cx('tnu-inline', className)} aria-label={`${editLabel} ${label}: ${value || placeholder}`} onClick={start}>
        <span className={cx('tnu-inline__text', !value && 'tnu-inline__text--empty')}>{value || placeholder}</span><Icon name="edit" size={16} className="tnu-inline__icon" />
      </button>
    );
  }
  return (
    <span className={cx('tnu-inline tnu-inline--editing', error && 'tnu-inline--error', className)}>
      <input ref={input} className="tnu-inline__input" value={draft} aria-label={label} aria-invalid={!!error || undefined} aria-describedby={error ? `${id}-err` : undefined} placeholder={placeholder}
        onChange={(e) => { setDraft(e.target.value); if (error) setError(null); }}
        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); finish(true, true); } else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish(false, true); } }}
        onBlur={() => finish(true, false)} />
      {error && <span id={`${id}-err`} role="alert" className="tnu-inline__err">{error}</span>}
    </span>
  );
}
