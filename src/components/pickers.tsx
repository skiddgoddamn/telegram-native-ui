'use client';
import { useEffect, useId, useLayoutEffect, useRef, useState, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ComponentType, type ElementType, type HTMLAttributes, type ReactNode } from 'react';
import { haptic } from '../hooks/webapp';
import { Icon } from './icons';
import { Button, renderIcon, type ButtonProps, type IconLike } from './primitives';
import { cx } from './util';

/* ---------- FilePicker / UploadButton ---------- */
export type FileRejectReason = 'type' | 'size' | 'count';
export interface FilePickerProps {
  /** Receives the accepted files. */ onFiles: (files: File[]) => void;
  /** Same syntax as `<input accept>`: `image/*,.pdf`. Also enforced for dropped files. */ accept?: string;
  multiple?: boolean; disabled?: boolean;
  /** Opens the camera on phones: `'user'` (front), `'environment'` (back) or `true` (browser default). Passed to `<input capture>`; combine with `accept="image/*"`. */ capture?: 'user' | 'environment' | boolean;
  /** Largest allowed file in bytes. */ maxSize?: number;
  /** Called for each rejected file (wrong type, too big, or more than one file when not `multiple`). */ onReject?: (file: File, reason: FileRejectReason) => void;
  /** `button` (default) is an upload button; `dropzone` is a large drag-and-drop target that also opens the picker on click, Enter and Space. */ variant?: 'button' | 'dropzone';
  /** Button text or dropzone title. */ children?: ReactNode; /** Dropzone helper line, e.g. "PNG or PDF, up to 10 MB". */ hint?: ReactNode;
  /** Button look when `variant="button"`. */ buttonVariant?: ButtonProps['variant']; /** Full-width button (`variant="button"`). */ stretched?: boolean; icon?: IconLike; className?: string; name?: string;
}
function accepts(file: File, accept?: string) {
  if (!accept) return true;
  const name = file.name.toLowerCase(), type = file.type.toLowerCase();
  return accept.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean).some((t) => (t.startsWith('.') ? name.endsWith(t) : t.endsWith('/*') ? type.startsWith(t.slice(0, -1)) : type === t));
}
/** Splits a selection into accepted files and `onReject` calls (type, size, count). */
export function sortFiles(list: FileList | File[] | null, { accept, multiple, maxSize, onReject }: Pick<FilePickerProps, 'accept' | 'multiple' | 'maxSize' | 'onReject'>): File[] {
  const ok: File[] = [];
  for (const f of [...(list ?? [])]) {
    if (!accepts(f, accept)) onReject?.(f, 'type');
    else if (maxSize !== undefined && f.size > maxSize) onReject?.(f, 'size');
    else if (!multiple && ok.length >= 1) onReject?.(f, 'count');
    else ok.push(f);
  }
  return ok;
}
/** File chooser: a button or a drag-and-drop zone around a hidden native `<input type="file">`. */
export function FilePicker({ onFiles, accept, multiple, capture, disabled, maxSize, onReject, variant = 'button', children, hint, buttonVariant = 'tinted', stretched, icon = 'paperclip', className, name }: FilePickerProps) {
  const input = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);
  const id = useId();
  const take = (list: FileList | File[] | null) => { const ok = sortFiles(list, { accept, multiple, maxSize, onReject }); if (ok.length) { haptic('light'); onFiles(ok); } };
  const open = () => { if (!disabled) input.current?.click(); };
  const field = <input ref={input} id={id} type="file" name={name} accept={accept} capture={capture} multiple={multiple} disabled={disabled} hidden tabIndex={-1} onChange={(e) => { take(e.target.files); e.target.value = ''; }} />;
  if (variant === 'button') return <span className={cx('tnu-filepick', stretched && 'tnu-filepick--stretched', className)}>{field}<Button variant={buttonVariant} stretched={stretched} disabled={disabled} before={renderIcon(icon, 20)} onClick={open}>{children ?? 'Choose file'}</Button></span>;
  return (
    <div className={cx('tnu-dropzone', drag && 'tnu-dropzone--drag', disabled && 'tnu-dropzone--disabled', className)} role="button" tabIndex={disabled ? -1 : 0} aria-disabled={disabled || undefined}
      onClick={open} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } }}
      onDragOver={(e) => { if (disabled) return; e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
      onDrop={(e) => { e.preventDefault(); setDrag(false); if (!disabled) take(e.dataTransfer.files); }}>
      {field}
      <Icon name="paperclip" size={28} className="tnu-dropzone__icon" />
      <span className="tnu-dropzone__title">{children ?? 'Drop files here or click to browse'}</span>
      {hint && <span className="tnu-dropzone__hint">{hint}</span>}
    </div>
  );
}
/** A button that opens the file chooser. Shorthand for `<FilePicker variant="button">`. */
export function UploadButton(p: Omit<FilePickerProps, 'variant'>) { return <FilePicker {...p} variant="button" />; }

/* ---------- Chip / ToggleChip / ChipGroup ---------- */
export interface ChipProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'onClick'> {
  children: ReactNode; icon?: IconLike;
  /** Toggle state. When defined the chip is a toggle button (`aria-pressed`). */ selected?: boolean;
  /** Makes the chip a button. */ onClick?: () => void;
  /** Adds a separate remove (X) button. */ onRemove?: () => void; removeLabel?: string;
  /** Trailing count. */ count?: number; disabled?: boolean;
  /** `danger` marks an invalid value (a bad email in a recipients field). Default `neutral`. */ tone?: 'neutral' | 'danger';
  /** `m` makes the pill as tall as a compact field (`--tnu-h-s`), for toolbars next to a search or a compact Select. Default `s` (content height). */ size?: 's' | 'm';
}
/** Pill: static, clickable, toggleable and/or removable. The remove button is a sibling of the main button, never nested inside it. */
export function Chip({ children, icon, selected, onClick, onRemove, removeLabel = 'Remove', count, disabled, tone, size, className, ...p }: ChipProps) {
  const interactive = onClick || selected !== undefined;
  const body = (<>{icon && <span className="tnu-chip2__icon">{renderIcon(icon, 16)}</span>}<span className="tnu-chip2__label">{children}</span>{count !== undefined && <span className="tnu-chip2__count">{count}</span>}</>);
  return (
    <span className={cx('tnu-chip2', selected && 'tnu-chip2--on', disabled && 'tnu-chip2--disabled', tone === 'danger' && 'tnu-chip2--danger', size === 'm' && 'tnu-chip2--m', onRemove && 'tnu-chip2--removable', className)} {...p}>
      {interactive
        ? <button type="button" className="tnu-chip2__main" aria-pressed={selected} disabled={disabled} onClick={() => { haptic('selection'); onClick?.(); }}>{body}</button>
        : <span className="tnu-chip2__main">{body}</span>}
      {onRemove && <button type="button" className="tnu-chip2__x" aria-label={`${removeLabel} ${typeof children === 'string' ? children : ''}`.trim()} disabled={disabled} onClick={() => { haptic('light'); onRemove(); }}><Icon name="close" size={12} strokeWidth={2.6} /></button>}
    </span>
  );
}
/** A `Chip` that toggles: `<ToggleChip selected onToggle>`. */
export function ToggleChip({ selected, onToggle, ...p }: Omit<ChipProps, 'onClick' | 'selected' | 'onToggle'> & { selected: boolean; onToggle: (selected: boolean) => void }) {
  return <Chip {...p} selected={selected} onClick={() => onToggle(!selected)} />;
}

export interface ChipOption<T extends string> { value: T; label: ReactNode; count?: number; disabled?: boolean; icon?: IconLike }
interface ChipGroupBase<T extends string> { options: ChipOption<T>[]; /** Accessible name of the group. Hidden unless `showLabel`. */ label: string; /** Render `label` as a visible caption above the chips, styled like a form field label. Off by default (the label is then aria-only). */ showLabel?: boolean; className?: string; /** Show a remove button on selected chips (multi) or on every chip. */ removable?: boolean; removeLabel?: string }
export type ChipGroupProps<T extends string> = ChipGroupBase<T> & (
  | { multiple?: false; value: T | ''; onChange: (value: T | '') => void; /** Selecting the active chip again clears it. Default true. */ clearable?: boolean }
  | { multiple: true; value: T[]; onChange: (value: T[]) => void }
);
/** Filter/tag chips as a group. Single mode behaves like a radio set that can be cleared; multiple mode toggles each chip. */
export function ChipGroup<T extends string>(props: ChipGroupProps<T>) {
  const { options, label, showLabel, className, removable, removeLabel } = props;
  const labelId = useId();
  const isOn = (v: T) => (props.multiple ? props.value.includes(v) : props.value === v);
  const toggle = (v: T) => {
    if (props.multiple) props.onChange(props.value.includes(v) ? props.value.filter((x) => x !== v) : [...props.value, v]);
    else props.onChange(props.value === v ? (props.clearable === false ? v : '') : v);
  };
  const chips = options.map((o) => <Chip key={o.value} selected={isOn(o.value)} count={o.count} icon={o.icon} disabled={o.disabled} onClick={() => toggle(o.value)} onRemove={removable && isOn(o.value) ? () => toggle(o.value) : undefined} removeLabel={removeLabel}>{o.label}</Chip>);
  if (!showLabel) return <div className={cx('tnu-chipgroup', className)} role="group" aria-label={label}>{chips}</div>;
  return (
    <div className="tnu-field">
      <span className="tnu-field__label" id={labelId}>{label}</span>
      <div className={cx('tnu-chipgroup', className)} role="group" aria-labelledby={labelId}>{chips}</div>
    </div>
  );
}

/* ---------- ChoiceCard ---------- */
export interface ChoiceCardProps extends Omit<HTMLAttributes<HTMLLabelElement>, 'onChange' | 'title'> {
  /** `radio` (default): give cards of one question the same `name`; arrow keys then move between them natively. `checkbox`: independent toggles. */ type?: 'radio' | 'checkbox';
  checked: boolean; onChange: (checked: boolean) => void; title: ReactNode; description?: ReactNode;
  /** Thumbnail or icon tile at the start. */ media?: ReactNode; /** Trailing content (a price, a badge). */ aside?: ReactNode;
  name?: string; value?: string; disabled?: boolean;
}
/** Selectable tile with a thumbnail, title and description. Real radio/checkbox semantics: the whole tile is one label. */
export function ChoiceCard({ type = 'radio', checked, onChange, title, description, media, aside, name, value, disabled, className, ...p }: ChoiceCardProps) {
  return (
    <label className={cx('tnu-choice', checked && 'tnu-choice--on', disabled && 'tnu-choice--disabled', className)} {...p}>
      <input type={type} className="tnu-choice__input" name={name} value={value} checked={checked} disabled={disabled} onChange={(e) => { haptic('selection'); onChange(e.target.checked); }} />
      {media && <span className="tnu-choice__media">{media}</span>}
      <span className="tnu-choice__text"><span className="tnu-choice__title">{title}</span>{description && <span className="tnu-choice__desc">{description}</span>}</span>
      {aside && <span className="tnu-choice__aside">{aside}</span>}
      <span className="tnu-choice__mark" aria-hidden="true">{checked && <Icon name="check" size={16} strokeWidth={2.8} />}</span>
    </label>
  );
}

/* ---------- Card ---------- */
export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'onClick'> {
  /** Image or illustration across the top. */ media?: ReactNode;
  /** Card heading. It is also the one focusable link/button when the card is clickable, so the whole card is clickable without nesting controls. */ title?: ReactNode; subtitle?: ReactNode;
  /** Actions or meta under the body; their own buttons stay independently clickable. */ footer?: ReactNode;
  href?: string; onClick?: () => void; /** Custom link/button component, e.g. `next/link`. */ as?: ElementType | ComponentType<AnchorHTMLAttributes<HTMLAnchorElement> & ButtonHTMLAttributes<HTMLButtonElement> & { href?: string }>;
  /** Left accent stripe. */ tone?: 'accent' | 'success' | 'warning' | 'danger';
}
/** Content card for products, orders, items. With `href` or `onClick` the entire card is one hit area (stretched link). */
export function Card({ media, title, subtitle, footer, href, onClick, as, tone, className, children, ...p }: CardProps) {
  const clickable = !!(href || onClick);
  const head = title !== undefined && (
    <span className="tnu-card__headline"><span className="tnu-card__title">{title}</span>{subtitle && <span className="tnu-card__sub">{subtitle}</span>}</span>
  );
  const Hit = (as ?? (href ? 'a' : 'button')) as ElementType;
  return (
    <article className={cx('tnu-card', clickable && 'tnu-card--click', tone && `tnu-card--${tone}`, className)} {...p}>
      {media && <div className="tnu-card__media">{media}</div>}
      <div className="tnu-card__body">
        {head && (clickable ? <Hit className="tnu-card__hit" href={href} type={href ? undefined : 'button'} onClick={() => { haptic('light'); onClick?.(); }}>{head}</Hit> : head)}
        {children}
      </div>
      {footer && <div className="tnu-card__footer">{footer}</div>}
    </article>
  );
}

/* ---------- DateWheels ---------- */
const ROW = 34;
function Wheel({ label, items, index, onIndex }: { label: string; items: string[]; index: number; onIndex: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useLayoutEffect(() => { const el = ref.current; if (el && Math.abs(el.scrollTop - index * ROW) > 1) el.scrollTop = index * ROW; }, [index, items.length]);
  useEffect(() => () => clearTimeout(timer.current), []);
  const go = (i: number) => { const n = Math.min(items.length - 1, Math.max(0, i)); if (n !== index) { haptic('selection'); onIndex(n); } };
  return (
    <div ref={ref} className="tnu-wheel" role="listbox" aria-label={label} tabIndex={0}
      onScroll={(e) => { const el = e.currentTarget; clearTimeout(timer.current); timer.current = setTimeout(() => go(Math.round(el.scrollTop / ROW)), 80); }}
      onKeyDown={(e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); go(index + (e.key === 'ArrowDown' ? 1 : -1)); } }}>
      {items.map((t, i) => <div key={i} role="option" aria-selected={i === index} className="tnu-wheel__opt" onClick={() => go(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(i); } }}>{t}</div>)}
    </div>
  );
}
export interface DateWheelsProps {
  /** ISO date `YYYY-MM-DD`. */ value: string; onChange: (value: string) => void;
  /** Accessible name of the group (also the visible caption with `showLabel`). */ label?: string; /** Show `label` as a visible field caption above the wheels. */ showLabel?: boolean; locale?: string; minYear?: number; maxYear?: number; className?: string;
  /** Accessible names of the three columns. */ labels?: { month?: string; day?: string; year?: string };
}
/** iOS-style date wheels: month, day and year columns with a highlight band. Scroll or use Up/Down on a focused column; the day clamps to the month length. */
export function DateWheels({ value, onChange, label = 'Date', showLabel, locale, minYear, maxYear, className, labels }: DateWheelsProps) {
  const labelId = useId();
  const [now] = useState(() => new Date().getFullYear());
  const [y0 = now, m0 = 1, d0 = 1] = value.split('-').map(Number);
  const lo = minYear ?? Math.min(y0, now - 100), hi = maxYear ?? Math.max(y0, now + 20);
  const dim = new Date(y0, m0, 0).getDate();
  const months = Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat(locale, { month: 'short' }).format(new Date(2000, i, 1)));
  const emit = (y: number, m: number, d: number) => { const n = new Date(y, m, 0).getDate(); onChange(`${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(Math.min(d, n)).padStart(2, '0')}`); };
  const wheels = (
    <div className={cx('tnu-wheels', className)} role="group" aria-label={showLabel ? undefined : label} aria-labelledby={showLabel ? labelId : undefined}>
      <Wheel label={labels?.month ?? 'Month'} items={months} index={m0 - 1} onIndex={(i) => emit(y0, i + 1, d0)} />
      <Wheel label={labels?.day ?? 'Day'} items={Array.from({ length: dim }, (_, i) => String(i + 1))} index={Math.min(d0, dim) - 1} onIndex={(i) => emit(y0, m0, i + 1)} />
      <Wheel label={labels?.year ?? 'Year'} items={Array.from({ length: hi - lo + 1 }, (_, i) => String(lo + i))} index={y0 - lo} onIndex={(i) => emit(lo + i, m0, d0)} />
    </div>
  );
  if (!showLabel) return wheels;
  return <div className="tnu-field"><span className="tnu-field__label" id={labelId}>{label}</span>{wheels}</div>;
}
