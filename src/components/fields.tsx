'use client';
import { Children, forwardRef, isValidElement, useCallback, useEffect, useId, useRef, useState, useSyncExternalStore, type ButtonHTMLAttributes, type ChangeEvent, type ReactNode } from 'react';
import { haptic } from '../hooks/webapp';
import { Icon } from './icons';
import { Popover } from './overlays';
import { NativeSelect, renderIcon, type IconLike, type SelectProps } from './primitives';
import { cx } from './util';

/* ---------- MultiSelect ---------- */
export interface MultiOption<T extends string> {
  value: T; label: string; disabled?: boolean;
  /** Nested options, shown indented under this one. Each is selected independently; chips show the full path ("Parent / Child"). */
  children?: MultiOption<T>[];
}
export interface MultiSelectProps<T extends string> {
  options: MultiOption<T>[]; value: T[]; onChange: (value: T[]) => void; label: string; placeholder?: string; hint?: ReactNode; error?: ReactNode;
  /** Filter box in the list. `true` always, `'auto'` (default) from 8 options (counting nested ones). */ searchable?: boolean | 'auto';
  searchPlaceholder?: string; /** Shown when nothing matches the search or there are no options. */ emptyText?: string;
  /** `inline` (default): chips sit inside the field above the trigger. `chips-above`: chips are listed above a separate field whose trigger reads `{addLabel} (n)`. */ layout?: 'inline' | 'chips-above'; /** Trigger text for `chips-above`. Default `Add`; the total number of options is appended, like `Add (4)`. */ addLabel?: string;
  /** Open on mount (previews, tests). */ defaultOpen?: boolean; className?: string;
  /** Screen-reader text for the chip remove buttons, e.g. `(l) => \`Убрать ${l}\``. */ removeLabel?: (label: string) => string;
}
interface FlatOption<T extends string> { value: T; label: string; path: string; depth: number; disabled?: boolean }
function flatten<T extends string>(opts: MultiOption<T>[], depth = 0, parents: string[] = []): FlatOption<T>[] {
  return opts.flatMap((o) => [{ value: o.value, label: o.label, path: [...parents, o.label].join(' / '), depth, disabled: o.disabled }, ...flatten(o.children ?? [], depth + 1, [...parents, o.label])]);
}
/**
 * Multi-pick field: selected values show as removable chips, the picker is a checkmark listbox in a popover (arrows, Space/Enter toggle, Esc closes).
 * Supports a search box and nested options (indented; nested options are named by their path, chips carry the path).
 */
export function MultiSelect<T extends string>({ options, value, onChange, label, placeholder = 'Select', hint, error, searchable = 'auto', searchPlaceholder = 'Search', emptyText = 'Nothing found', defaultOpen = false, layout = 'inline', addLabel = 'Add', className, removeLabel = (l) => `Remove ${l}` }: MultiSelectProps<T>) {
  const [open, setOpen] = useState(defaultOpen);
  const [q, setQ] = useState('');
  const anchor = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const id = useId();
  const flat = flatten(options);
  const showSearch = searchable === true || (searchable === 'auto' && flat.length >= 8);
  const needle = q.trim().toLowerCase();
  const shown = needle ? flat.filter((o) => o.path.toLowerCase().includes(needle)) : flat;
  const items = () => [...(list.current?.querySelectorAll<HTMLElement>('[role="option"]:not([aria-disabled="true"])') ?? [])];
  const close = useCallback(() => { setOpen(false); setQ(''); trigger.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => {
    if (!open) return;
    if (showSearch) { search.current?.focus({ preventScroll: true }); return; }
    const it = items(); (it.find((x) => x.getAttribute('aria-selected') === 'true') ?? it[0])?.focus({ preventScroll: true });
  }, [open, showSearch]);
  const toggle = (v: T) => { haptic('selection'); onChange(value.includes(v) ? value.filter((x) => x !== v) : [...value, v]); };
  const onKey = (e: React.KeyboardEvent) => {
    const it = items(), i = it.indexOf(document.activeElement as HTMLElement);
    let n: number | null = null;
    if (e.key === 'ArrowDown') n = i < 0 ? 0 : (i + 1) % it.length;
    else if (e.key === 'ArrowUp') n = i <= 0 ? (showSearch && i === 0 ? -1 : it.length - 1) : i - 1;
    else if (e.key === 'Home' && i >= 0) n = 0; else if (e.key === 'End' && i >= 0) n = it.length - 1;
    else if (e.key === 'Tab') { setOpen(false); setQ(''); return; }
    if (n === null) return;
    e.preventDefault(); if (n === -1) search.current?.focus(); else it[n]?.focus();
  };
  const byValue = new Map(flat.map((o) => [o.value, o]));
  const chosen = value.map((v) => byValue.get(v)).filter((o): o is FlatOption<T> => !!o);
  const above = layout === 'chips-above';
  const chips = chosen.length > 0 && (
    <ul className="tnu-ms__chips" aria-label={`${label}: selected`}>
      {chosen.map((o) => (
        <li key={o.value} className="tnu-chip2 tnu-chip2--soft tnu-chip2--removable"><span className="tnu-chip2__main">{o.path}</span>
          <button type="button" className="tnu-chip2__x" aria-label={removeLabel(o.path)} onClick={() => toggle(o.value)}><Icon name="close" size={12} strokeWidth={2.6} /></button>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={cx('tnu-field tnu-ms', above && 'tnu-ms--above', error && 'tnu-field--error', className)}>
      <span id={`${id}-l`} className="tnu-field__label">{label}</span>
      {above && chips}
      <div ref={anchor} className="tnu-field__control tnu-ms__control">
        {!above && chips}
        <button ref={trigger} type="button" id={`${id}-t`} className="tnu-ms__trigger" aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? `${id}-p` : undefined}
          aria-labelledby={`${id}-l ${id}-t`} aria-describedby={error || hint ? `${id}-msg` : undefined} onClick={() => setOpen((o) => !o)}
          onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); } }}>
          <span className="tnu-ms__ph">{above ? `${addLabel} (${flat.length})` : chosen.length ? `+ ${placeholder}` : placeholder}</span><Icon name="chevron-down" size={16} />
        </button>
      </div>
      {(error || hint) && <p id={`${id}-msg`} className="tnu-field__msg" role={error ? 'alert' : undefined}>{error ?? hint}</p>}
      <Popover open={open} onClose={close} anchor={anchor} matchWidth className="tnu-ms__pop">
        {showSearch && <input ref={search} type="search" className="tnu-lb__search" value={q} placeholder={searchPlaceholder} aria-label={searchPlaceholder} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} />}
        <div ref={list} id={`${id}-p`} role="listbox" aria-multiselectable="true" aria-labelledby={`${id}-l`} className="tnu-ms__list" onKeyDown={onKey}>
          {shown.map((o) => {
            const on = value.includes(o.value);
            return (
              <div key={o.value} role="option" tabIndex={-1} aria-selected={on} aria-disabled={o.disabled || undefined} aria-label={o.depth ? o.path : undefined} data-depth={o.depth} className="tnu-ms__opt"
                onClick={() => { if (!o.disabled) toggle(o.value); }}
                onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!o.disabled) toggle(o.value); } }}>
                <span className="tnu-ms__tick" aria-hidden="true">{on && <Icon name="check" size={16} strokeWidth={2.6} />}</span><span>{o.label}</span>
              </div>
            );
          })}
          {shown.length === 0 && <p className="tnu-lb__empty" role="status">{emptyText}</p>}
        </div>
      </Popover>
    </div>
  );
}

/* ---------- InlineEdit ---------- */
export interface InlineEditProps {
  value: string;
  /**
   * Called with the trimmed new value when it changed and passed validation. May return a promise: the field then stays in edit mode (disabled, `aria-busy`)
   * until it resolves; if it rejects, the error message is shown and editing continues.
   */
  onSave: (value: string) => void | Promise<unknown>;
  /** Accessible name of the field, e.g. "Project name". */ label: string;
  placeholder?: string;
  /** Return an error message to keep editing, or nothing when valid. */ validate?: (value: string) => string | undefined | null | false;
  /** Hard input limit. */ maxLength?: number;
  /** Allow saving an empty value. Default true; when false an empty value keeps editing with `emptyMessage`. */ allowEmpty?: boolean; emptyMessage?: string;
  /** Shown when an async `onSave` rejects and the rejection has no message. */ saveErrorMessage?: string;
  /** Edit in a textarea: Enter adds a line, Ctrl/Cmd+Enter or leaving the field saves. */ multiline?: boolean; rows?: number;
  /** Custom display of the value in view mode (a link, a formatted number, Markdown). The edit button still carries the plain value in its label. */ renderValue?: (value: string) => ReactNode;
  /** Controlled edit mode (e.g. to start editing from a menu item). Pair with `onEditingChange`. */ editing?: boolean; onEditingChange?: (editing: boolean) => void;
  /** Confirmation shown for 2s after a successful save (announced politely). */ savedMessage?: ReactNode;
  /** `false`: view mode is plain text, not a button; start editing from outside via `editing`/`onEditingChange` (e.g. a card that is itself a link). Default true. */ clickToEdit?: boolean;
  /** Start in edit mode (previews, tests). */ defaultEditing?: boolean; className?: string; editLabel?: string;
}
/** Click-to-edit text. Enter or blur saves, Escape cancels; focus returns to the display button after leaving edit mode. */
export function InlineEdit({ value, onSave, label, placeholder = 'Empty', validate, maxLength, allowEmpty = true, emptyMessage = 'Required', saveErrorMessage = 'Could not save', multiline, rows = 3, renderValue, clickToEdit = true, editing: editingProp, onEditingChange, savedMessage, defaultEditing = false, className, editLabel = 'Edit' }: InlineEditProps) {
  const [inner, setInner] = useState(defaultEditing);
  const editing = editingProp ?? inner;
  const setEditing = (v: boolean) => { setInner(v); onEditingChange?.(v); };
  const [draft, setDraft] = useState(value);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const input = useRef<HTMLInputElement & HTMLTextAreaElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const refocus = useRef(false);
  const done = useRef(false);
  const id = useId();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (editing) { setDraft(value); done.current = false; const el = input.current; el?.focus({ preventScroll: true }); el?.select(); } }, [editing]);
  useEffect(() => { if (!editing && refocus.current) { refocus.current = false; btn.current?.focus({ preventScroll: true }); } }, [editing]);
  useEffect(() => { if (!saved) return; const t = setTimeout(() => setSaved(false), 2000); return () => clearTimeout(t); }, [saved]);
  const start = () => { setDraft(value); setError(null); setSaved(false); setEditing(true); };
  const leave = (restoreFocus: boolean) => { done.current = true; refocus.current = restoreFocus; setEditing(false); setError(null); };
  const finish = (save: boolean, restoreFocus: boolean) => {
    if (done.current || saving) return;
    if (!save) { leave(restoreFocus); return; }
    const next = draft.trim();
    const msg = next === value ? null : (!allowEmpty && next === '' ? emptyMessage : validate?.(next) || null);
    if (msg) { setError(msg); input.current?.focus(); return; }
    if (next === value) { leave(restoreFocus); return; }
    haptic('selection');
    const result = onSave(next);
    if (result && typeof (result as Promise<unknown>).then === 'function') {
      done.current = true; setSaving(true); setError(null);
      (result as Promise<unknown>).then(
        () => { setSaving(false); leave(restoreFocus); if (savedMessage) setSaved(true); },
        (e: unknown) => { done.current = false; setSaving(false); setError(e instanceof Error && e.message ? e.message : saveErrorMessage); requestAnimationFrame(() => input.current?.focus()); },
      );
      return;
    }
    leave(restoreFocus); if (savedMessage) setSaved(true);
  };
  if (!editing) {
    if (!clickToEdit) return <span className={cx('tnu-inline-wrap', className)}><span className={cx('tnu-inline__text', !value && 'tnu-inline__text--empty')}>{value ? (renderValue ? renderValue(value) : value) : placeholder}</span><span role="status" className="tnu-inline__saved">{saved ? savedMessage : null}</span></span>;
    return (
      <span className={cx('tnu-inline-wrap', className)}>
        <button ref={btn} type="button" className={cx('tnu-inline', multiline && 'tnu-inline--multi')} aria-label={`${editLabel} ${label}: ${value || placeholder}`} onClick={start}>
          <span className={cx('tnu-inline__text', !value && 'tnu-inline__text--empty')}>{value ? (renderValue ? renderValue(value) : value) : placeholder}</span><Icon name="edit" size={16} className="tnu-inline__icon" />
        </button>
        <span role="status" className="tnu-inline__saved">{saved ? savedMessage : null}</span>
      </span>
    );
  }
  const common = {
    ref: input, className: cx('tnu-inline__input', multiline && 'tnu-inline__input--multi'), value: draft, maxLength, 'aria-label': label, 'aria-invalid': !!error || undefined, 'aria-busy': saving || undefined,
    'aria-describedby': error ? `${id}-err` : undefined, placeholder, disabled: saving,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setDraft(e.target.value); if (error) setError(null); },
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' && (!multiline || e.ctrlKey || e.metaKey)) { e.preventDefault(); finish(true, true); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish(false, true); }
    },
    onBlur: () => finish(true, false),
  };
  return (
    <span className={cx('tnu-inline tnu-inline--editing', multiline && 'tnu-inline--multi', error && 'tnu-inline--error', className)} role="presentation" onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
      {multiline ? <textarea {...common} rows={rows} /> : <input {...common} />}
      {error && <span id={`${id}-err`} role="alert" className="tnu-inline__err">{error}</span>}
    </span>
  );
}

/* ---------- ListboxSelect (custom single-select) ---------- */
export interface ListboxOption<T extends string> { value: T; label: string; description?: string; icon?: IconLike; disabled?: boolean; /** Short secondary text at the end of the row (a count, a shortcut, a status). */ hint?: string }
/** A list entry: an option, a group heading that owns the options after it, or a divider. */
export type ListboxEntry<T extends string> = ListboxOption<T> | { group: string } | { divider: true };
export interface ListboxSelectProps<T extends string> {
  options: ListboxEntry<T>[]; value: T | ''; onChange: (value: T) => void; /** Visible label. Omit it when the host labels the field itself: pass `aria-label`, or `aria-labelledby` (id of the host's label element). */ label?: string; placeholder?: string;
  /** Accessible name when there is no visible `label`. */ 'aria-label'?: string; /** Id(s) of the host's own label element(s); the current value is appended to the name. */ 'aria-labelledby'?: string;
  /** Id of the trigger button, so a host `<label htmlFor>` points at it. */ id?: string; /** Content-width trigger for inline toolbars instead of a full-width field. */ fit?: boolean; style?: React.CSSProperties; title?: string;
  /** Hide the visible label (it stays as the accessible name). */ labelHidden?: boolean; /** 36px-tall trigger for toolbars and filters. */ compact?: boolean; hint?: ReactNode; error?: ReactNode;
  /** Filter box inside the list. `true` always, `'auto'` (default) from 8 options. */ searchable?: boolean | 'auto'; searchPlaceholder?: string; emptyText?: string;
  /** Custom row content; the checkmark/radio and selection state are added around it. */ renderOption?: (o: ListboxOption<T>, selected: boolean) => ReactNode;
  /** Not openable; dimmed. */ disabled?: boolean; /** Adds a hidden input with the current value so the field posts with a native `<form>`. */ name?: string;
  defaultOpen?: boolean; className?: string;
  /** Drop the field frame (border, fill, padding) so the host styles the trigger itself; the list and keyboard behaviour stay the same. */ plain?: boolean; /** Extra class on the trigger button (use with `plain`). */ triggerClassName?: string;
}
/**
 * Single-select dropdown that, unlike the native `Select`, renders its own list: option descriptions/icons, custom rows, optional search.
 * iOS shows a trailing checkmark, Android a leading radio dot. Arrows, Home/End, type to filter, Enter/Space pick, Esc closes to the trigger.
 */
export function ListboxSelect<T extends string>({ options, value, onChange, label, placeholder = 'Select', hint, error, searchable = 'auto', searchPlaceholder = 'Search', emptyText = 'Nothing found', renderOption, defaultOpen = false, labelHidden, compact, disabled, name, className, plain, triggerClassName, id: idProp, fit, style, title, 'aria-label': ariaLabel, 'aria-labelledby': extLabel }: ListboxSelectProps<T>) {
  const [open, setOpen] = useState(defaultOpen);
  const [q, setQ] = useState('');
  const ta = useRef({ s: '', t: 0 });
  const anchor = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const id = useId();
  const tid = idProp ?? `${id}-t`;
  const shownLabel = label ?? (extLabel ? undefined : ariaLabel);
  const flat = options.filter((o): o is ListboxOption<T> => 'value' in o);
  const showSearch = searchable === true || (searchable === 'auto' && flat.length >= 8);
  const needle = q.trim().toLowerCase();
  // Entries become blocks: ungrouped options, groups (heading + options) and dividers; a search keeps only matching options and non-empty groups.
  type Block = { group?: string; items: ListboxOption<T>[]; divider?: boolean };
  const blocks: Block[] = [];
  for (const e of options) {
    if ('divider' in e) { if (!needle) blocks.push({ items: [], divider: true }); continue; }
    if ('group' in e) { blocks.push({ group: e.group, items: [] }); continue; }
    if (needle && !`${e.label} ${e.description ?? ''}`.toLowerCase().includes(needle)) continue;
    if (!blocks.length || blocks[blocks.length - 1]!.divider) blocks.push({ items: [] });
    blocks[blocks.length - 1]!.items.push(e);
  }
  const shown = blocks.filter((b) => b.divider || b.items.length > 0);
  const items = () => [...(list.current?.querySelectorAll<HTMLElement>('[role="option"]:not([aria-disabled="true"])') ?? [])];
  const close = useCallback((restore = true) => { setOpen(false); setQ(''); if (restore) anchor.current?.focus({ preventScroll: true }); }, []);
  const dismiss = useCallback(() => close(true), [close]);
  useEffect(() => {
    if (!open) return;
    if (showSearch) { search.current?.focus({ preventScroll: true }); return; }
    const it = items(); (it.find((x) => x.getAttribute('aria-selected') === 'true') ?? it[0])?.focus({ preventScroll: true });
  }, [open, showSearch]);
  const pick = (o: ListboxOption<T>) => { if (o.disabled) return; haptic('selection'); onChange(o.value); close(true); };
  const onKey = (e: React.KeyboardEvent) => {
    const it = items(), i = it.indexOf(document.activeElement as HTMLElement);
    let n: number | null = null;
    if (e.key === 'ArrowDown') n = i < 0 ? 0 : (i + 1) % it.length; else if (e.key === 'ArrowUp') n = i <= 0 ? (showSearch && i === 0 ? -1 : it.length - 1) : i - 1;
    else if (e.key === 'Home' && i >= 0) n = 0; else if (e.key === 'End' && i >= 0) n = it.length - 1;
    else if (e.key === 'Tab') { close(false); return; }
    else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && e.target === document.activeElement && (e.target as HTMLElement).getAttribute('role') === 'option') {
      // Typeahead: letters typed in quick succession jump to the first option starting with them.
      const now = Date.now(); ta.current.s = (now - ta.current.t > 700 ? '' : ta.current.s) + e.key.toLowerCase(); ta.current.t = now;
      const from = ta.current.s.length === 1 ? i + 1 : i; const order = [...it.slice(from), ...it.slice(0, from)];
      const hit = order.find((x) => (x.textContent ?? '').trim().toLowerCase().startsWith(ta.current.s));
      if (hit) { e.preventDefault(); hit.focus(); }
      return;
    }
    if (n === null) return;
    e.preventDefault(); if (n === -1) search.current?.focus(); else it[n]?.focus();
  };
  const cur = flat.find((o) => o.value === value);
  return (
    <div style={style} title={title} className={cx('tnu-field tnu-lb', error && 'tnu-field--error', compact && 'tnu-field--compact', plain && 'tnu-lb--plain', fit && 'tnu-lb--fit', className)}>
      {shownLabel !== undefined && <span id={`${id}-l`} className={cx('tnu-field__label', (labelHidden || label === undefined) && 'tnu-sr')}>{shownLabel}</span>}
      <div className="tnu-field__control">
        <button ref={anchor} type="button" id={tid} className={cx('tnu-lb__trigger', plain && 'tnu-lb__trigger--bare', triggerClassName)} aria-haspopup="listbox" aria-expanded={open} aria-controls={open ? `${id}-p` : undefined}
          aria-labelledby={extLabel ? `${extLabel} ${tid}` : `${id}-l ${tid}`} aria-describedby={error || hint ? `${id}-msg` : undefined} disabled={disabled} onClick={() => setOpen((o) => !o)}
          onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); } }}>
          <span className={cx('tnu-lb__value', !cur && 'tnu-lb__value--empty')}>{cur ? <>{cur.icon && <span className="tnu-lb__icon">{renderIcon(cur.icon, 20)}</span>}{cur.label}</> : placeholder}</span>
          <Icon name="chevron-down" size={16} />
        </button>
        {name && <input type="hidden" name={name} value={value} />}
      </div>
      {(error || hint) && <p id={`${id}-msg`} className="tnu-field__msg" role={error ? 'alert' : undefined}>{error ?? hint}</p>}
      <Popover open={open} onClose={dismiss} anchor={anchor} matchWidth className="tnu-lb__pop">
        {showSearch && (
          <input ref={search} type="search" className="tnu-lb__search" value={q} placeholder={searchPlaceholder} aria-label={searchPlaceholder} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} />
        )}
        <div ref={list} id={`${id}-p`} role="listbox" aria-labelledby={extLabel ?? `${id}-l`} className="tnu-lb__list" onKeyDown={onKey}>
          {shown.map((b, bi) => {
            if (b.divider) return <hr key={`d${bi}`} role="presentation" className="tnu-lb__sep" />;
            const rows = b.items.map((o) => {
              const on = o.value === value;
              return (
                <div key={o.value} role="option" tabIndex={-1} aria-selected={on} aria-disabled={o.disabled || undefined} className="tnu-lb__opt"
                  onClick={() => pick(o)} onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); pick(o); } }}>
                  <span className="tnu-lb__radio" aria-hidden="true" />
                  {renderOption ? renderOption(o, on) : (
                    <>
                      {o.icon && <span className="tnu-lb__icon">{renderIcon(o.icon, 22)}</span>}
                      <span className="tnu-lb__text"><span>{o.label}</span>{o.description && <small>{o.description}</small>}</span>
                      {o.hint && <span className="tnu-lb__hint">{o.hint}</span>}
                    </>
                  )}
                  <span className="tnu-lb__tick" aria-hidden="true">{on && <Icon name="check" size={18} strokeWidth={2.4} />}</span>
                </div>
              );
            });
            return b.group
              ? <div key={`g${bi}`} role="group" aria-label={b.group} className="tnu-lb__group"><div className="tnu-lb__grouphead" aria-hidden="true">{b.group}</div>{rows}</div>
              : <div key={`b${bi}`} role="presentation">{rows}</div>;
          })}
          {shown.length === 0 && <p className="tnu-lb__empty" role="status">{emptyText}</p>}
        </div>
      </Popover>
    </div>
  );
}

/* ---------- ColorField ---------- */
export interface ColorFieldProps {
  /** `#RRGGBB`, or `''` when empty. */ value: string; onChange: (value: string) => void; label: string; presets?: string[]; hint?: ReactNode; error?: ReactNode; className?: string;
  /** Hide the visible label (kept as the accessible name). */ labelHidden?: boolean; /** 36px-tall field for toolbars. */ compact?: boolean;
  /** Accessible name for the native picker swatch. */ pickerLabel?: string; invalidMessage?: string;
}
const HEX = /^#[0-9a-f]{6}$/i;
/** Color input: native picker swatch, a `#RRGGBB` text field that validates as you type, and optional preset swatches. Emits only valid lowercase hex values. */
export function ColorField({ value, onChange, label, presets, hint, error, className, labelHidden, compact, pickerLabel = 'Pick color', invalidMessage = 'Use a #RRGGBB color' }: ColorFieldProps) {
  const id = useId();
  const [text, setText] = useState(value);
  useEffect(() => setText(value), [value]);
  const bad = text !== '' && !HEX.test(text);
  const msg = error ?? (bad ? invalidMessage : hint);
  const commit = (v: string) => { setText(v); if (HEX.test(v)) onChange(v.toLowerCase()); };
  return (
    <div className={cx('tnu-field tnu-color', (error || bad) && 'tnu-field--error', compact && 'tnu-field--compact', className)}>
      <label className={cx('tnu-field__label', labelHidden && 'tnu-sr')} htmlFor={`${id}-hex`}>{label}</label>
      <div className="tnu-field__control">
        <input type="color" className="tnu-color__swatch" aria-label={`${label}: ${pickerLabel}`} value={HEX.test(value) ? value : '#000000'} onChange={(e) => { haptic('selection'); commit(e.target.value); }} />
        <input id={`${id}-hex`} className="tnu-input tnu-color__hex" value={text} placeholder="#RRGGBB" maxLength={7} spellCheck={false} autoCapitalize="off" aria-invalid={bad || !!error || undefined}
          aria-describedby={msg ? `${id}-msg` : undefined} onChange={(e) => commit(e.target.value.startsWith('#') || e.target.value === '' ? e.target.value : `#${e.target.value}`)} />
      </div>
      {presets && presets.length > 0 && (
        <div className="tnu-color__presets" role="group" aria-label={`${label}: presets`}>
          {presets.map((p) => (
            <button key={p} type="button" className="tnu-color__preset" data-color={p} aria-label={p} aria-pressed={p.toLowerCase() === value.toLowerCase()} onClick={() => { haptic('selection'); commit(p); }} ref={(el) => el?.style.setProperty('--tnu-swatch', p)} />
          ))}
        </div>
      )}
      {msg && <p id={`${id}-msg`} className="tnu-field__msg" role={error || bad ? 'alert' : undefined}>{msg}</p>}
    </div>
  );
}

/* ---------- Select (listbox on desktop, native on touch) ---------- */
const FINE = '(pointer: fine)';
const subFine = (cb: () => void) => { const m = typeof matchMedia === 'function' ? matchMedia(FINE) : null; m?.addEventListener?.('change', cb); return () => m?.removeEventListener?.('change', cb); };
const isFine = () => typeof matchMedia === 'function' && matchMedia(FINE).matches;
/** `<option>` children as plain options, or `null` when the children are anything else (then the native select stays). */
function optionsFromChildren(children: ReactNode): { value: string; label: string; disabled?: boolean }[] | null {
  const out: { value: string; label: string; disabled?: boolean }[] = [];
  for (const c of Children.toArray(children)) {
    if (!isValidElement(c) || c.type !== 'option') return null;
    const pr = c.props as { value?: string | number; children?: ReactNode; disabled?: boolean };
    const text = Children.toArray(pr.children).join('');
    out.push({ value: String(pr.value ?? text), label: text, disabled: pr.disabled });
  }
  return out;
}
/**
 * Select field. By default (`picker="auto"`) a mouse/trackpad device gets the kit list (`ListboxSelect`, a popover with keyboard and typeahead; a filter box from 8 options) and a touch device keeps the native picker.
 * `picker="listbox"` or `"native"` forces one; `searchable` forces the list (filter always on). The list needs `options` or `<option>` children, and a string `label` or `aria-label`.
 * `required` is not enforced by the list (a hidden input cannot block submit): validate in `onSubmit` or use `picker="native"`.
 * `onChange` is still called, with a minimal `{ target: { value, name } }` event; prefer `onValueChange`. `ref` points to the native `<select>` only in native mode.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select({ searchable, searchPlaceholder, emptyText, picker = 'auto', ...p }, ref) {
  const [inner, setInner] = useState(String(p.defaultValue ?? ''));
  const fine = useSyncExternalStore(subFine, isFine, () => false);
  const opts = p.options ?? optionsFromChildren(p.children);
  const labelText = typeof p.label === 'string' ? p.label : (p['aria-label'] ?? '');
  const wantList = picker === 'listbox' || searchable === true || (picker === 'auto' && fine);
  if (!wantList || !opts || !labelText) return <NativeSelect ref={ref} {...p} />;
  const value = p.value !== undefined ? String(p.value) : inner;
  return (
    <ListboxSelect
      options={opts.map((o) => ({ value: o.value, label: typeof o.label === 'string' ? o.label : o.value, disabled: o.disabled }))}
      value={value} label={labelText} labelHidden={typeof p.label !== 'string'} placeholder={p.placeholder} hint={p.hint} error={p.error === true ? undefined : p.error}
      searchable={searchable === false ? false : searchable === true ? true : 'auto'} searchPlaceholder={searchPlaceholder} emptyText={emptyText} disabled={p.disabled} name={p.name} className={cx(p.fieldClassName, p.className)} style={p.fieldStyle} compact={p.density === 'compact'}
      onChange={(v) => { setInner(v); p.onChange?.({ target: { value: v, name: p.name }, currentTarget: { value: v, name: p.name } } as unknown as ChangeEvent<HTMLSelectElement>); p.onValueChange?.(v); }} />
  );
});

/* ---------- PickerTrigger ---------- */
export interface PickerTriggerProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value' | 'children'> {
  /** Current value text. When empty the `placeholder` is shown dimmed. */ value?: ReactNode; placeholder?: string;
  /** Trailing icon, a built-in name such as `calendar` or `clock` (default `chevron-down`). */ icon?: IconLike;
  /** Content-width frame for inline toolbars. */ fit?: boolean; /** 36px frame for toolbars and tables. */ compact?: boolean; /** Class on the field frame (the button gets `className` through `triggerClassName`). */ frameClassName?: string;
}
/**
 * The closed state of a picker that opens its own popover (calendar, time, any custom panel), drawn exactly like the `ListboxSelect` trigger.
 * You own the panel: pair it with `Popover` and pass this button's ref as the anchor.
 */
export const PickerTrigger = forwardRef<HTMLButtonElement, PickerTriggerProps>(function PickerTrigger({ value, placeholder, icon = 'chevron-down', fit, compact, frameClassName, className, type = 'button', ...p }, ref) {
  const has = value !== undefined && value !== null && value !== '';
  return (
    <div className={cx('tnu-field tnu-lb', compact && 'tnu-field--compact', fit && 'tnu-lb--fit', frameClassName)}>
      <div className="tnu-field__control">
        <button ref={ref} type={type} className={cx('tnu-lb__trigger', className)} data-empty={has ? undefined : ''} {...p}>
          <span className={cx('tnu-lb__value', !has && 'tnu-lb__value--empty')}>{has ? value : placeholder}</span>
          {renderIcon(icon, 16)}
        </button>
      </div>
    </div>
  );
});
