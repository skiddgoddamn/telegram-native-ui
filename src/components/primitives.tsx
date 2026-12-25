'use client';
import { Children, forwardRef, isValidElement, useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type AnchorHTMLAttributes, type CSSProperties, type ElementType, type ButtonHTMLAttributes, type HTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { haptic } from '../hooks/webapp';
import { Icon, type IconName } from './icons';
import { useOverlayLayer } from './overlay-stack';
import { cx, useCssVars } from './util';
import { useSkeletonPhase } from './skeletonPhase';

/** A built-in icon name or any node (your own SVG, an <img>, a component). Strings are always treated as built-in names. */
export type IconLike = IconName | ReactNode;
/** Renders an `IconLike`: built-in names through `Icon`, nodes as given. */
export function renderIcon(icon: IconLike, size = 24): ReactNode {
  return typeof icon === 'string' ? <Icon name={icon as IconName} size={size} /> : icon;
}

/* ---------- layout ---------- */
export interface PageProps extends HTMLAttributes<HTMLElement> {
  /** Drop the extra 12px top and bottom padding and keep only the safe-area insets, so a full-bleed first block (photo carousel, hero) starts flush with the top edge like Telegram's own screens. */ flush?: boolean;
}
export function Page({ className, children, flush, ...p }: PageProps) {
  return <main className={cx('tnu-page', flush && 'tnu-page--flush', className)} {...p}>{children}</main>;
}

export function List({ className, children, ...p }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('tnu-list', className)} {...p}>{children}</div>;
}

export interface SectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  header?: ReactNode; footer?: ReactNode;
  /** Insets non-Cell body children (fields, chip groups, plain content) by the Cell side padding with a little vertical padding, in both appearances. Cells, lists and segmented controls keep their own padding. Off by default. */ padded?: boolean;
  /** Surface. `card` (default on a page): a section-coloured card. `fill`: a tinted group for a surface that already has the card colour; picked automatically inside Modal, BottomSheet, Drawer, Card and Popover. `outline`: a section-coloured surface with a hairline border and an accent tint on the checked row, for choice lists that would look disabled on `fill`. `plain`: no surface and no side inset, rows line up with the text around them (a group inside a host card). */ variant?: 'card' | 'fill' | 'outline' | 'plain';
}
/** Settings group; children are usually `<Cell>`s. Inset-grouped card on iOS (radius 11), full-width block with a blue header on Android. */
export function Section({ header, footer, padded, variant, className, children, ...p }: SectionProps) {
  if (process.env.NODE_ENV !== 'production' && Children.toArray(children).some((c) => isValidElement(c) && c.type === Button)) warnOnce('<Button> directly in a <Section> renders as an action row: use <ButtonCell> (a primary <Button> goes outside the list).');
  return (
    <section className={cx('tnu-section', padded && 'tnu-section--padded', variant && `tnu-section--${variant}`, className)} {...p}>
      {header && <h2 className="tnu-section__header">{header}</h2>}
      {children != null && children !== false && <div className="tnu-section__body">{children}</div>}
      {footer && <p className="tnu-section__footer">{footer}</p>}
    </section>
  );
}

export function Divider({ className, ...p }: HTMLAttributes<HTMLHRElement>) { return <hr className={cx('tnu-divider', className)} {...p} />; }

/* ---------- Cell ---------- */
export interface CellProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  before?: ReactNode; after?: ReactNode; subtitle?: ReactNode; description?: ReactNode;
  chevron?: boolean; href?: string; disabled?: boolean; destructive?: boolean;
  /** Primary action row in the BotFather style ("Create a new bot"): accent-colored title and icon. Put it first in the group. */ accent?: boolean;
  /** Trailing interactive control (a button, a menu trigger). The row becomes a main button plus this sibling, so controls are never nested. */ action?: ReactNode;
  /** Single-choice row: shows a checkmark (iOS) or a Material radio (Android) and exposes `role="radio"` + `aria-checked`. Omit for ordinary rows. */ selected?: boolean;
  /** With `selected`: multi-choice row. Same trailing check, but exposes `role="checkbox"` so several rows can be on. */ multiple?: boolean;
  /** Render as another element or component (e.g. `next/link`); it receives `href`, `className` and the rest of the props. */
  as?: ElementType;
  /** Link target for `href` rows (e.g. `_blank`; `rel="noopener noreferrer"` is added automatically). */ target?: '_blank' | '_self' | '_parent' | '_top' | (string & {}); rel?: string;
}
export function Cell({ before, after, subtitle, description, chevron, href, disabled, destructive, accent, selected, multiple, action, onClick, as: As, className, children, ...p }: CellProps) {
  const choice = selected !== undefined;
  if ((p as { target?: string }).target === '_blank' && !(p as { rel?: string }).rel) Object.assign(p, { rel: 'noopener noreferrer' });
  const body = (
    <>
      {choice && <span className="tnu-cell__sel" aria-hidden="true">{selected && <Icon name="check" size={20} strokeWidth={2.6} />}</span>}
      {before && <span className="tnu-cell__before">{before}</span>}
      <span className="tnu-cell__main">
        <span className="tnu-cell__title">{children}</span>
        {subtitle && <span className="tnu-cell__subtitle">{subtitle}</span>}
        {description && <span className="tnu-cell__desc">{description}</span>}
      </span>
      {after && <span className="tnu-cell__after">{after}</span>}
      {chevron && <Icon name="chevron-right" size={18} className="tnu-cell__chevron" />}
    </>
  );
  if (choice) Object.assign(p, { role: multiple ? 'checkbox' : 'radio', 'aria-checked': selected });
  if (action !== undefined && action !== null) {
    const hitCls = cx('tnu-cell__hit', (onClick || href) && 'tnu-cell--interactive');
    const { style, id, 'data-testid': tid, ...rest } = p as HTMLAttributes<HTMLElement> & { 'data-testid'?: string };
    const main = As ? <As className={hitCls} href={href} onClick={onClick} aria-disabled={disabled || undefined} {...rest}>{body}</As>
      : href ? <a className={hitCls} href={href} aria-disabled={disabled || undefined} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>{body}</a>
      : onClick ? <button type="button" className={hitCls} disabled={disabled} onClick={onClick as ButtonHTMLAttributes<HTMLButtonElement>['onClick']} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>{body}</button>
      : <div className={hitCls} {...(rest as HTMLAttributes<HTMLDivElement>)}>{body}</div>;
    return <div id={id} style={style} data-testid={tid} className={cx('tnu-cell tnu-cell--split', destructive && 'tnu-cell--destructive', accent && 'tnu-cell--accent', className)}>{main}<span className="tnu-cell__action">{action}</span></div>;
  }
  const cls = cx('tnu-cell', (onClick || href) && 'tnu-cell--interactive', choice && 'tnu-cell--choice', destructive && 'tnu-cell--destructive', accent && 'tnu-cell--accent', className);
  if (As) return <As className={cls} href={href} onClick={onClick} aria-disabled={disabled || undefined} {...p}>{body}</As>;
  if (href) return <a className={cls} href={href} aria-disabled={disabled || undefined} {...(p as AnchorHTMLAttributes<HTMLAnchorElement>)}>{body}</a>;
  if (onClick) return <button type="button" className={cls} disabled={disabled} onClick={onClick as ButtonHTMLAttributes<HTMLButtonElement>['onClick']} {...(p as ButtonHTMLAttributes<HTMLButtonElement>)}>{body}</button>;
  return <div className={cls} {...(p as HTMLAttributes<HTMLDivElement>)}>{body}</div>;
}

export interface CellIconProps { name: IconLike; tone?: 'blue' | 'green' | 'red' | 'orange' | 'purple' | 'teal' | 'pink' | 'gray'; className?: string }
/** Icon for `<Cell before>`: a colored 29pt tile with a white glyph on iOS, a plain monochrome 24dp icon on Android (decided in CSS). */
export function CellIcon({ name, tone = 'blue', className }: CellIconProps) {
  return <span className={cx('tnu-cellicon', `tnu-cellicon--${tone}`, className)} aria-hidden="true">{renderIcon(name, 18)}</span>;
}

/** An action row in a grouped list (Telegram style): a full-width Cell with accent text (or `tone="danger"`), optional leading icon, same height and padding as a Cell. The documented way to put an action between Cells; a primary `Button` belongs outside the list. */
export function ButtonCell({ children, before, tone = 'accent', onClick, disabled, className, ...p }: Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & { children: ReactNode; before?: IconLike; tone?: 'accent' | 'danger' }) {
  return <Cell accent={tone === 'accent'} destructive={tone === 'danger'} before={before !== undefined ? renderIcon(before, 24) : undefined} disabled={disabled} className={cx('tnu-cell--action', className)} onClick={(e) => { haptic('light'); onClick?.(e as never); }} {...(p as object)}>{children}</Cell>;
}
let warned = false;
function warnOnce(msg: string) { if (!warned) { warned = true; console.warn('[telegram-native-ui] ' + msg); } }

/* ---------- Button ---------- */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'filled' | 'tinted' | 'plain' | 'danger' | 'success' | 'glass'; size?: 's' | 'm' | 'l'; loading?: boolean; stretched?: boolean; before?: ReactNode;
  /** Render as another element or component (e.g. `next/link` with `href`). Disabled/loading then set `aria-disabled` instead of `disabled`. */
  as?: ElementType; href?: string; /** With `as="a"`: download the target (`true` keeps its name, or give a file name). */ download?: boolean | string; target?: '_blank' | '_self' | '_parent' | '_top' | (string & {}); rel?: string;
}
export const Button = forwardRef<HTMLElement, ButtonProps>(function Button({ variant = 'filled', size = 'm', loading, stretched, before, className, children, disabled, onClick, type = 'button', as: As, ...p }, ref) {
  const cls = cx('tnu-btn', `tnu-btn--${variant}`, `tnu-btn--${size}`, stretched && 'tnu-btn--stretched', className);
  const inner = (
    <>
      {loading ? <Spinner size={size === 'l' ? 22 : size === 's' ? 14 : 18} label="" /> : before}
      <span className="tnu-btn__label">{children}</span>
    </>
  );
  const click = (e: React.MouseEvent<HTMLButtonElement>) => { if (As && (disabled || loading)) { e.preventDefault(); return; } haptic('light'); onClick?.(e); };
  if (As) return <As ref={ref} className={cls} rel={p.target === '_blank' && !p.rel ? 'noopener noreferrer' : undefined} aria-disabled={disabled || loading || undefined} aria-busy={loading || undefined} onClick={click} {...p}>{inner}</As>;
  return (
    <button ref={ref as React.Ref<HTMLButtonElement>} type={type} className={cls} disabled={disabled || loading} aria-busy={loading || undefined} onClick={click} {...p}>
      {inner}
    </button>
  );
});

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> { /** Built-in icon name or any node. */ icon: IconLike; label: string; /** `field` is a square control in the size, radius and fill of `SearchField`; put it next to a search (see `SearchBar`). */ variant?: 'plain' | 'tinted' | 'filled' | 'field' | 'glass'; tone?: 'default' | 'danger' | 'success'; size?: number; /** Compact 28px tap box (an in-card or in-row action). Default is the 44px tap target. */ compact?: boolean;
  /** Count bubble on the top-right edge (for example active filters). 0 / undefined hides it; over `badgeMax` shows `N+`. The count is appended to the accessible name. `glass` is the round frosted button that matches `Tabs variant="glass"`. */ badge?: number; badgeMax?: number }
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton({ icon, label, variant = 'plain', tone = 'default', size = 22, compact, badge, badgeMax = 99, className, onClick, ...p }, ref) {
  const n = badge && badge > 0 ? badge : 0;
  return (
    <button ref={ref} type="button" aria-label={n ? `${label} (${n})` : label} title={label} className={cx('tnu-iconbtn', `tnu-iconbtn--${variant}`, tone !== 'default' && `tnu-iconbtn--${tone}`, compact && 'tnu-iconbtn--compact', n > 0 && 'tnu-iconbtn--badged', className)} onClick={(e) => { haptic('light'); onClick?.(e); }} {...p}>
      {renderIcon(icon, size)}
      {n > 0 && <span className="tnu-iconbtn__badge" aria-hidden="true">{n > badgeMax ? `${badgeMax}+` : n}</span>}
    </button>
  );
});

/* ---------- Form ---------- */
interface FieldShell {
  label?: ReactNode; /** An error message, or `true` to mark the field invalid without a message (the red outline only). */ error?: ReactNode; hint?: ReactNode; before?: ReactNode; after?: ReactNode;
  /** Class on the outer field wrapper (`className` goes to the control itself). */ fieldClassName?: string;
  /** Style on the outer field wrapper (applied through the CSSOM, CSP-safe). */ fieldStyle?: CSSProperties;
  /** `compact`: a 36px-tall field for toolbars and filters. */ density?: 'default' | 'compact';
  /** Monospace text for codes, tokens and ids. */ mono?: boolean;
  /** Id of the error/hint message element (default `<id>-msg`). It is wired to `aria-describedby` on the control. */ errorId?: string;
}
function Field({ id, label, error, hint, before, after, fieldClassName, fieldStyle, density, mono, errorId, children }: FieldShell & { id: string; children: ReactNode }) {
  const message = error === true ? hint : (error || hint);
  return (
    <div className={cx('tnu-field', error && 'tnu-field--error', density === 'compact' && 'tnu-field--compact', mono && 'tnu-field--mono', fieldClassName)} style={fieldStyle}>
      {label && <label className="tnu-field__label" htmlFor={id}>{label}</label>}
      <div className="tnu-field__control">{before && <span className="tnu-field__side">{before}</span>}{children}{after && <span className="tnu-field__side">{after}</span>}</div>
      {message && <p id={errorId ?? `${id}-msg`} className="tnu-field__msg" role={error && error !== true ? 'alert' : undefined}>{message}</p>}
    </div>
  );
}
/** Standalone error line for custom controls: announces itself (`role="alert"`); point the control's `aria-describedby` at its `id`. */
export function FieldError({ id, children, className }: { id?: string; children?: ReactNode; className?: string }) {
  return children ? <p id={id} role="alert" className={cx('tnu-field__msg', 'tnu-field__msg--error', className)}>{children}</p> : null;
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement>, FieldShell {
  /** Clear (X) button inside the field. Default: on for `type="search"`. */ clearable?: boolean; clearLabel?: string;
}
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ label, error, hint, before, after, fieldClassName, fieldStyle, density, mono, errorId, clearable, clearLabel = 'Clear', className, id, onChange, ...p }, ref) {
  const auto = useId(); const fid = id ?? auto;
  const own = useRef<HTMLInputElement | null>(null);
  const [typed, setTyped] = useState(String(p.defaultValue ?? '').length > 0);
  const canClear = clearable ?? p.type === 'search';
  const filled = p.value !== undefined ? String(p.value).length > 0 : typed;
  const clear = () => {
    const el = own.current; if (!el) return;
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(el, '');
    el.dispatchEvent(new Event('input', { bubbles: true })); el.focus();
  };
  const msg = error === true ? hint : (error || hint);
  const clearBtn = canClear && filled && !p.disabled && !p.readOnly
    ? <button type="button" className="tnu-field__clear" aria-label={clearLabel} onClick={clear}><Icon name="close" size={14} strokeWidth={2.6} /></button> : null;
  return <Field id={fid} {...{ label, error, hint, before, fieldClassName, fieldStyle, density, mono, errorId }} after={after || clearBtn ? <>{after}{clearBtn}</> : undefined}><input ref={(el) => { own.current = el; if (typeof ref === 'function') ref(el); else if (ref) ref.current = el; }} id={fid} className={cx('tnu-input', className)} aria-invalid={!!error || undefined} aria-describedby={msg ? (errorId ?? `${fid}-msg`) : undefined} onChange={(e) => { setTyped(e.target.value.length > 0); onChange?.(e); }} {...p} /></Field>;
});

export interface CopyFieldProps extends Omit<FieldShell, 'after' | 'error' | 'errorId'> {
  /** The text to show and copy (a link, a token, an address). */ value: string;
  /** Button text and its confirmation; the confirmation is also announced to screen readers. */ copyLabel?: string; copiedLabel?: string;
  /** Called after the copy attempt: `true` when the clipboard took the value. */ onCopy?: (ok: boolean) => void;
  id?: string; className?: string;
}
/** Read-only value with a Copy button inside the field. The value takes the free width and scrolls inside, so the button stays on the same line at any width. */
export function CopyField({ value, copyLabel = 'Copy', copiedLabel = 'Copied', onCopy, id, className, hint, ...shell }: CopyFieldProps) {
  const auto = useId(); const fid = id ?? auto;
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(value); ok = true; } catch { /* the value stays selectable */ }
    if (ok) { haptic('light'); setCopied(true); clearTimeout(timer.current); timer.current = setTimeout(() => setCopied(false), 1600); }
    onCopy?.(ok);
  };
  return (
    <Field id={fid} hint={hint} {...shell} fieldClassName={cx('tnu-copyfield', shell.fieldClassName)}
      after={<button type="button" className="tnu-copyfield__btn" onClick={copy}><Icon name={copied ? 'check' : 'copy'} size={16} /><span aria-live="polite">{copied ? copiedLabel : copyLabel}</span></button>}>
      <input id={fid} className={cx('tnu-input', className)} readOnly value={value} aria-describedby={hint ? `${fid}-msg` : undefined} onFocus={(e) => e.currentTarget.select()} />
    </Field>
  );
}

export interface DateFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange' | 'min' | 'max' | 'defaultValue'>, Omit<FieldShell, 'before' | 'after'> {
  /** `date` (default), `time` or `datetime-local`. Value formats: `YYYY-MM-DD`, `HH:mm`, `YYYY-MM-DDTHH:mm`; `''` when empty. */
  mode?: 'date' | 'time' | 'datetime-local';
  value: string; onChange: (value: string) => void; min?: string; max?: string;
  /** BCP 47 locale for the displayed value (e.g. `ru` shows 09.12.2026). Default: the page's `lang`, else `AppRoot dateLocale` (`ru` inside `appearance="cabinet"`), else the browser's own text. The native picker is kept. */ locale?: string;
}
const fmtDate = (v: string, mode: string, locale: string) => {
  if (!v) return '';
  const d = new Date(mode === 'time' ? `1970-01-01T${v}` : mode === 'date' ? `${v}T00:00` : v);
  if (Number.isNaN(d.getTime())) return '';
  try {
    const o: Intl.DateTimeFormatOptions = mode === 'time' ? { hour: '2-digit', minute: '2-digit' } : mode === 'date' ? { day: '2-digit', month: '2-digit', year: 'numeric' } : { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Intl.DateTimeFormat(locale, o).format(d);
  } catch { return ''; }
};
/** Date, time or date-time input on the platform's native picker (wheel/calendar sheet on phones, popup on desktop), styled as a compact tinted chip on iOS and a plain field on Android. */
export const DateField = forwardRef<HTMLInputElement, DateFieldProps>(function DateField({ label, error, hint, className, id, value, onChange, mode = 'date', locale, density, fieldClassName, fieldStyle, mono, errorId, ...p }, ref) {
  const auto = useId(); const fid = id ?? auto;
  const own = useRef<HTMLInputElement | null>(null); const [dl, setDl] = useState('');
  useEffect(() => { setDl(own.current?.closest<HTMLElement>('[data-date-locale]')?.dataset.dateLocale ?? ''); }, []);
  const loc = locale ?? (typeof document !== 'undefined' ? document.documentElement.lang || dl : '');
  const shown = loc ? fmtDate(value, mode, loc) : '';
  const inp = (
    <input ref={(el) => { own.current = el; if (typeof ref === 'function') ref(el); else if (ref) ref.current = el; }} id={fid} type={mode} className={cx('tnu-input tnu-date', shown && 'tnu-date--fmt', className)} data-shown={shown || undefined} value={value} onChange={(e) => { haptic('selection'); onChange(e.target.value); }}
      aria-invalid={!!error || undefined} aria-describedby={error || hint ? `${fid}-msg` : undefined} {...p} />
  );
  return (
    <Field id={fid} label={label} error={error} hint={hint} density={density} fieldClassName={fieldClassName} fieldStyle={fieldStyle} mono={mono} errorId={errorId} before={<Icon name={mode === 'time' ? 'clock' : 'calendar'} size={20} />}>
      {loc ? <span className="tnu-date__wrap">{inp}{shown && <span className="tnu-date__shown" aria-hidden="true">{shown}</span>}</span> : inp}
    </Field>
  );
});

export interface TextHighlight { start: number; end: number; tone?: 'accent' | 'danger' | 'warning' }
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>, FieldShell {
  autosize?: boolean;
  /** Show a `length / maxLength` counter under the field (needs `maxLength`). */ counter?: boolean;
  /** Colored ranges drawn behind the text (character offsets), e.g. {{variables}}, mentions or spelling issues. The textarea stays a normal textarea. */ highlights?: TextHighlight[];
}
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea({ label, error, hint, before, after, fieldClassName, fieldStyle, density, mono, errorId, autosize = true, counter, highlights, className, id, onInput, onChange, onScroll, ...p }, ref) {
  const auto = useId(); const fid = id ?? auto;
  const mirror = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState(String(p.defaultValue ?? ''));
  const text = p.value !== undefined ? String(p.value) : typed;
  const msg = error === true ? hint : (error || hint);
  const area = (
    <textarea ref={ref} id={fid} rows={p.rows ?? 2} className={cx('tnu-input tnu-textarea', highlights && 'tnu-textarea--hl', className)} aria-invalid={!!error || undefined} aria-describedby={msg ? (errorId ?? `${fid}-msg`) : undefined}
      onInput={(e) => { if (autosize) fit(e.currentTarget); onInput?.(e); }} onChange={(e) => { setTyped(e.target.value); onChange?.(e); }}
      onScroll={(e) => { if (mirror.current) mirror.current.scrollTop = e.currentTarget.scrollTop; onScroll?.(e); }} {...p} />
  );
  const field = (
    <Field id={fid} {...{ label, error, hint, before, after, fieldClassName, fieldStyle, density, mono, errorId }}>
      {highlights ? <div className="tnu-hl"><div ref={mirror} className={cx('tnu-hl__mirror', 'tnu-input', 'tnu-textarea')} aria-hidden="true">{renderHighlights(text, highlights)}{'\u200b'}</div>{area}</div> : area}
    </Field>
  );
  return counter && p.maxLength ? <div>{field}<div className="tnu-field__count">{text.length} / {p.maxLength}</div></div> : field;
});
function renderHighlights(text: string, ranges: TextHighlight[]): ReactNode {
  const out: ReactNode[] = []; let at = 0;
  [...ranges].sort((a, b) => a.start - b.start).forEach((r, i) => {
    const start = Math.max(at, Math.min(r.start, text.length)), end = Math.min(r.end, text.length);
    if (end <= start) return;
    if (start > at) out.push(text.slice(at, start));
    out.push(<mark key={i} className={cx('tnu-hl__mark', `tnu-hl__mark--${r.tone ?? 'accent'}`)}>{text.slice(start, end)}</mark>); at = end;
  });
  out.push(text.slice(at)); return out;
}
export function fit(el: HTMLTextAreaElement, max = 160) { el.style.height = 'auto'; el.style.height = `${Math.min(el.scrollHeight, max)}px`; }

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement>, FieldShell {
  /** Greyed first row shown while nothing is chosen (`value=""`); it cannot be picked again. */ placeholder?: string;
  /** `searchable` only: placeholder of the filter box (default "Search"). */ searchPlaceholder?: string; /** `searchable` only: text when the filter matches nothing (default "Nothing found"). */ emptyText?: string;
  /** Always the kit list (`ListboxSelect`) with a filter box, regardless of `picker`. `false` hides the filter box (by default it shows from 8 options). */ searchable?: boolean;
  /** `auto` (default): the kit list on mouse/trackpad devices, the native picker on touch. `listbox` / `native` force one. */ picker?: 'auto' | 'native' | 'listbox';
  /** Shorthand for `<option>` children. */ options?: { value: string; label: ReactNode; disabled?: boolean }[];
  /** Value-first change handler (called alongside `onChange`). */ onValueChange?: (value: string) => void;
}
/** The native `<select>` field. `Select` (exported from fields) adds `searchable`. */
export const NativeSelect = forwardRef<HTMLSelectElement, Omit<SelectProps, 'searchable' | 'searchPlaceholder' | 'emptyText' | 'picker'>>(function NativeSelect({ placeholder, label, error, hint, fieldClassName, fieldStyle, density, mono, errorId, className, id, children, options, onValueChange, onChange, ...p }, ref) {
  const auto = useId(); const fid = id ?? auto;
  const empty = placeholder !== undefined && (p.value === '' || (p.value === undefined && (p.defaultValue === undefined || p.defaultValue === '')));
  if (placeholder !== undefined && p.value === undefined && p.defaultValue === undefined) p.defaultValue = '';
  return <Field id={fid} {...{ label, error, hint, fieldClassName, fieldStyle, density, mono, errorId, after: <Icon name="chevron-down" size={16} /> }}><select ref={ref} id={fid} data-empty={empty || undefined} onChange={(e) => { onChange?.(e); onValueChange?.(e.target.value); }} className={cx('tnu-input tnu-select', className)} aria-invalid={!!error || undefined} aria-describedby={(error === true ? hint : (error || hint)) ? (errorId ?? `${fid}-msg`) : undefined} {...p}>{placeholder !== undefined && <option value="" disabled hidden>{placeholder}</option>}{options?.map((o) => <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>)}{children}</select></Field>;
});

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  checked: boolean; onChange: (v: boolean) => void;
  /** Accessible name. Shown beside the switch when `showLabel` is set. Rich content is allowed; add `aria-label` for a plain-text name then. */ label: ReactNode;
  /** Helper text under the label (implies a visible label). Linked with `aria-describedby`. */ hint?: ReactNode; showLabel?: boolean;
  /** Render the switch as a plain `<span>` instead of its own `<label>`, so it can sit inside a `Cell`, a `<label>` or any other control row without nesting labels. Default false. */
  inline?: boolean;
  /** Content between the label and the switch (a plan badge, a link, a count). Implies a visible label. */ after?: ReactNode; /** A count chip after the label. */ count?: number;
}
export function Switch({ checked, onChange, label, hint, showLabel, inline, after, count, className, ...p }: SwitchProps) {
  const id = useId();
  const input = <input type="checkbox" role="switch" checked={checked} aria-label={typeof label === 'string' ? label : p['aria-label']} aria-labelledby={typeof label === 'string' || p['aria-label'] ? undefined : `${id}-lbl`} aria-describedby={hint ? `${id}-hint` : undefined} onChange={(e) => { haptic('selection'); onChange(e.target.checked); }} {...p} />;
  const track = <span className="tnu-switch__track" aria-hidden="true"><span className="tnu-switch__thumb" /></span>;
  const visible = showLabel || !!hint || after !== undefined || count !== undefined;
  if (visible) {
    const Row = inline ? 'span' : 'label';
    return (
      <Row className={cx('tnu-switchrow', className)}>
        <span className="tnu-switchrow__text"><span id={`${id}-lbl`} className="tnu-switchrow__label">{label}</span>{hint && <small id={`${id}-hint`} className="tnu-switchrow__hint">{hint}</small>}</span>
        {count !== undefined && <Badge count={count} tone="muted" className="tnu-switchrow__count" />}{after}
        <span className="tnu-switch">{input}{track}</span>
      </Row>
    );
  }
  const Wrap = inline ? 'span' : 'label';
  return <Wrap className={cx('tnu-switch', className)}>{input}{track}{typeof label !== 'string' && !p['aria-label'] && <span id={`${id}-lbl`} hidden>{label}</span>}</Wrap>;
}

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> { checked: boolean; onChange: (v: boolean) => void;
  /** Accessible name. A node renders as a visible label beside the box (links allowed). A string stays hidden unless `showLabel`. */ label: ReactNode; showLabel?: boolean; type?: 'checkbox' | 'radio';
  /** Mixed state (a parent of partly selected rows). Shows a dash (native mixed state); clicking still calls `onChange` with the next `checked` value. */ indeterminate?: boolean }
export function Checkbox({ checked, onChange, label, showLabel, type = 'checkbox', indeterminate, className, style, ...p }: CheckboxProps & { style?: React.CSSProperties }) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { if (input.current) input.current.indeterminate = !!indeterminate; }, [indeterminate, checked]);
  const visible = showLabel || typeof label !== 'string';
  const box = (
    <span className={cx('tnu-check', type === 'radio' && 'tnu-check--radio', !visible && className)} style={visible ? undefined : style}>
      <input ref={input} type={type} checked={checked} aria-label={typeof label === 'string' ? label : p['aria-label']} aria-labelledby={typeof label === 'string' || p['aria-label'] ? undefined : `${id}-lbl`} onChange={(e) => { haptic('selection'); onChange(e.target.checked); }} {...p} />
      <span className="tnu-check__box" aria-hidden="true"><Icon name={indeterminate ? 'minus' : 'check'} size={14} strokeWidth={3} /></span>
    </span>
  );
  if (!visible) return box;
  return <label className={cx('tnu-checkrow', className)} style={style}>{box}<span id={`${id}-lbl`} className="tnu-checkrow__label">{label}</span></label>;
}

/* ---------- Segmented / Tabs ---------- */
export interface Option<T extends string> {
  value: T; label: ReactNode; icon?: IconLike;
  /** Not selectable; skipped by arrow keys. */ disabled?: boolean; /** Native tooltip text (also useful to explain why an option is disabled). */ tooltip?: string;
  /** Dot-only indicator ("something new"). */ dot?: boolean;
  /** Count badge (a number), or any text/node such as a "new" chip. */ badge?: number | ReactNode;
  /** `Tabs` only: extra props for the link element, e.g. `{ replace: true, scroll: false }` for `next/link`. */ linkProps?: Record<string, unknown>;
  /** `Tabs` only: render the tab as a link (client-side routing via `linkComponent`). Activating it still calls `onChange`. */ href?: string;
}
function Marks({ o }: { o: { dot?: boolean; badge?: number | ReactNode } }) {
  if (typeof o.badge === 'number') return o.badge ? <Badge count={o.badge} className="tnu-mark" /> : null;
  if (o.badge) return <Badge className="tnu-mark">{o.badge}</Badge>;
  return o.dot ? <Badge dot className="tnu-mark" /> : null;
}
export function SegmentedControl<T extends string>({ options, value, onChange, label, className, fit }: { options: Option<T>[]; value: T; onChange: (v: T) => void; label: string; className?: string; /** Hug the content (never wider than the parent, scrolls sideways when the labels do not fit) instead of stretching over the whole row. On phones it still fills the row. */ fit?: boolean }) {
  const i = Math.max(0, options.findIndex((o) => o.value === value));
  const group = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  // The thumb follows the real width and position of the active item, so unequal items and a sideways-scrolling strip keep it exactly under the label.
  useLayoutEffect(() => {
    const g = group.current, t = thumb.current; if (!g || !t) return;
    const place = () => {
      const it = g.querySelectorAll<HTMLElement>('[role="radio"]')[i];
      if (!it || !it.offsetWidth) { t.style.removeProperty('left'); t.style.removeProperty('width'); t.style.removeProperty('transform'); return; }
      t.style.left = it.offsetLeft + 'px'; t.style.width = it.offsetWidth + 'px'; t.style.transform = 'none';
    };
    place();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(place); ro.observe(g); g.querySelectorAll('[role="radio"]').forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, [i, options]);
  // Overflow behaviour: edge fades (data-more-l / data-more-r), wheel scrolls sideways, the selected item reveals its neighbours.
  const first = useRef(true);
  useLayoutEffect(() => {
    const g = group.current; if (!g) return;
    const flags = () => {
      const max = g.scrollWidth - g.clientWidth;
      g.toggleAttribute('data-more-l', max > 1 && g.scrollLeft > 1);
      g.toggleAttribute('data-more-r', max > 1 && g.scrollLeft < max - 1);
    };
    flags();
    const wheel = (e: WheelEvent) => {
      const max = g.scrollWidth - g.clientWidth;
      if (max <= 1 || Math.abs(e.deltaY) <= Math.abs(e.deltaX) || e.ctrlKey) return;
      const atStart = g.scrollLeft <= 0 && e.deltaY < 0, atEnd = g.scrollLeft >= max - 1 && e.deltaY > 0;
      if (atStart || atEnd) return; // at the edge the page scrolls as usual
      e.preventDefault(); g.scrollLeft = Math.max(0, Math.min(max, g.scrollLeft + e.deltaY));
    };
    g.addEventListener('scroll', flags, { passive: true }); g.addEventListener('wheel', wheel, { passive: false });
    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') { ro = new ResizeObserver(flags); ro.observe(g); }
    return () => { g.removeEventListener('scroll', flags); g.removeEventListener('wheel', wheel); ro?.disconnect(); };
  }, [options]);
  useLayoutEffect(() => {
    const g = group.current; if (!g) return;
    const its = g.querySelectorAll<HTMLElement>('[role="radio"]'), it = its[i];
    const instant = first.current; first.current = false;
    if (!it || g.scrollWidth <= g.clientWidth) return;
    const prev = its[i - 1] ?? it, next = its[i + 1] ?? it;
    const l = prev.offsetLeft, r = next.offsetLeft + next.offsetWidth, view = g.clientWidth, max = g.scrollWidth - view;
    let to: number | null = null;
    if (r - l > view) to = it.offsetLeft - (view - it.offsetWidth) / 2;
    else if (l < g.scrollLeft) to = l; else if (r > g.scrollLeft + view) to = r - view;
    if (to === null) return;
    const left = Math.max(0, Math.min(max, to));
    const calm = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (instant || calm || typeof g.scrollTo !== 'function') g.scrollLeft = left; else g.scrollTo({ left, behavior: 'smooth' });
  }, [i, options]);
  const onKey = (e: React.KeyboardEvent) => {
    const n = roveIndex(e.key, i, options.length, (k) => !!options[k]?.disabled); if (n === null) return;
    e.preventDefault(); const o = options[n]; if (!o) return;
    haptic('selection'); onChange(o.value);
    requestAnimationFrame(() => group.current?.querySelectorAll<HTMLElement>('[role="radio"]')[n]?.focus());
  };
  return (
    <div ref={group} className={cx('tnu-seg', options.length > 5 && 'tnu-seg--scroll', fit && 'tnu-seg--fit', className)} role="radiogroup" aria-label={label} data-n={options.length} data-i={i} onKeyDown={onKey}>
      <span ref={thumb} className="tnu-seg__thumb" aria-hidden="true" />
      {options.map((o, k) => (
        <button key={o.value} type="button" role="radio" aria-checked={o.value === value} tabIndex={k === i ? 0 : -1} className="tnu-seg__item" disabled={o.disabled} title={o.tooltip} onClick={() => { if (o.value !== value) { haptic('selection'); onChange(o.value); } }}>{o.label}<Marks o={o} /></button>
      ))}
    </div>
  );
}

/** Roving-focus target for arrow/Home/End keys (wraps around); null for other keys. */
function roveIndex(key: string, i: number, n: number, off?: (k: number) => boolean): number | null {
  const step = (from: number, d: 1 | -1) => { for (let k = 1; k <= n; k++) { const j = (from + d * k + n * k) % n; if (!off?.(j)) return j; } return null; };
  if (key === 'ArrowRight' || key === 'ArrowDown') return step(i, 1);
  if (key === 'ArrowLeft' || key === 'ArrowUp') return step(i, -1);
  if (key === 'Home') return off?.(0) ? step(0, 1) : 0;
  if (key === 'End') return off?.(n - 1) ? step(n - 1, -1) : n - 1;
  return null;
}

/** Underlined top tabs with roving arrow-key navigation. Pass `idPrefix` to link tabs and panels: tabs get `id="{idPrefix}-tab-{value}"` and `aria-controls="{idPrefix}-panel-{value}"`; give your panel `role="tabpanel"`, `id="{idPrefix}-panel-{value}"` and `aria-labelledby="{idPrefix}-tab-{value}"`. Items may carry a leading `icon` (decorative, the label stays the name), a dot/badge and, with `href`, render as links (pass `linkComponent` for `next/link`). `scrollable` makes a category strip: it scrolls sideways, keeps the active tab in view and shows arrow buttons on desktop pointers. */
export function Tabs<T extends string>({ options, value, onChange, label, linkComponent, className, scrollable, variant = 'underline', wrap, idPrefix }: { idPrefix?: string; options: Option<T>[]; value: T; onChange: (v: T) => void; label: string; className?: string; scrollable?: boolean; /** `pills`: rounded filled pills instead of the underline (cabinet look; the native Telegram look is already pill-like). `glass`: the Telegram chat-folder bar: one translucent blurred pill container, transparent item pills, the active one filled grey; pair with `scrollable` for many items. */ variant?: 'underline' | 'pills' | 'glass'; /** Wrap tabs onto several lines instead of clipping/scrolling (use on mobile for a few long labels). Ignored with `scrollable`. */ wrap?: boolean; linkComponent?: React.ComponentType<AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }> }) {
  const list = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState<{ start: boolean; end: boolean }>({ start: false, end: false });
  const onKey = (e: React.KeyboardEvent) => {
    const n = roveIndex(e.key, options.findIndex((o) => o.value === value), options.length, (k) => !!options[k]?.disabled);
    if (n === null || e.key === 'ArrowUp' || e.key === 'ArrowDown') return;
    e.preventDefault();
    const o = options[n]; if (!o) return;
    onChange(o.value);
    requestAnimationFrame(() => list.current?.querySelectorAll<HTMLElement>('[role="tab"]')[n]?.focus());
  };
  const measure = () => { const el = list.current; if (el) setEdge({ start: el.scrollLeft > 4, end: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 }); };
  useEffect(() => {
    if (!scrollable) return;
    const el = list.current; if (!el) return;
    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null; ro?.observe(el);
    return () => ro?.disconnect();
  }, [scrollable, options.length]);
  useEffect(() => { if (scrollable) list.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.scrollIntoView?.({ block: 'nearest', inline: 'center' }); }, [value, scrollable]);
  const A = linkComponent ?? 'a';
  const scrollBy = (d: 1 | -1) => list.current?.scrollBy({ left: d * Math.max(160, list.current.clientWidth * 0.6), behavior: 'smooth' });
  const tablist = (
    <div ref={list} className={cx('tnu-tabs', scrollable && 'tnu-tabs--scroll', variant === 'pills' && 'tnu-tabs--pills', variant === 'glass' && 'tnu-tabs--glass', wrap && !scrollable && 'tnu-tabs--wrap', !scrollable && className)} role="tablist" aria-label={label} onKeyDown={onKey} onScroll={scrollable ? measure : undefined}>
      {options.map((o) => {
        const common = { role: 'tab', id: idPrefix ? `${idPrefix}-tab-${o.value}` : undefined, 'aria-controls': idPrefix ? `${idPrefix}-panel-${o.value}` : undefined, 'aria-selected': o.value === value, tabIndex: o.value === value ? 0 : -1, className: 'tnu-tabs__item', title: o.tooltip, 'aria-disabled': o.disabled || undefined } as const;
        const body = <>{o.icon && <span className="tnu-tabs__icon" aria-hidden="true">{renderIcon(o.icon, 16)}</span>}{o.label}<Marks o={o} /></>;
        return o.href && !o.disabled
          ? <A key={o.value} {...common} {...(o.linkProps as object)} href={o.href} onClick={() => { haptic('selection'); onChange(o.value); }}>{body}</A>
          : <button key={o.value} type="button" {...common} disabled={o.disabled} onClick={() => { haptic('selection'); onChange(o.value); }}>{body}</button>;
      })}
    </div>
  );
  if (!scrollable) return tablist;
  return (
    <div className={cx('tnu-tabswrap', variant === 'glass' && 'tnu-tabswrap--glass', edge.start && 'tnu-tabswrap--start', edge.end && 'tnu-tabswrap--end', className)}>
      <button type="button" className="tnu-tabswrap__arrow tnu-tabswrap__arrow--start" tabIndex={-1} aria-hidden="true" onClick={() => scrollBy(-1)}><Icon name="chevron-left" size={18} /></button>
      {tablist}
      <button type="button" className="tnu-tabswrap__arrow tnu-tabswrap__arrow--end" tabIndex={-1} aria-hidden="true" onClick={() => scrollBy(1)}><Icon name="chevron-right" size={18} /></button>
    </div>
  );
}


export interface FolderTab<T extends string = string> { value: T; label: ReactNode; /** Unread counter after the label (hidden at 0). */ badge?: number; /** Counter in grey (all chats in the folder are muted). */ mutedBadge?: boolean; /** Plain-text name for the context menu and `aria-label`. */ text?: string }
/**
 * Telegram chat folders: text tabs on one scrollable line with a sliding accent underline and unread counters.
 * `onTabContextMenu` gets the tab value and the event (right click / long press) to open your own menu (edit, delete, reorder).
 */
export function FolderTabs<T extends string>({ folders, value, onChange, label, className, onTabContextMenu, idPrefix }: { idPrefix?: string; folders: FolderTab<T>[]; value: T; onChange: (v: T) => void; label: string; className?: string; onTabContextMenu?: (v: T, e: React.MouseEvent) => void }) {
  const list = useRef<HTMLDivElement>(null);
  const [ind, setInd] = useState<{ x: number; w: number } | null>(null);
  const measure = useCallback(() => {
    const el = list.current?.querySelector<HTMLElement>('[aria-selected="true"]');
    setInd(el ? { x: el.offsetLeft, w: el.offsetWidth } : null);
    el?.scrollIntoView?.({ block: 'nearest', inline: 'center' });
  }, []);
  useLayoutEffect(() => { measure(); }, [measure, value, folders]);
  useEffect(() => {
    const el = list.current; if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => { const s = el.querySelector<HTMLElement>('[aria-selected="true"]'); if (s) setInd({ x: s.offsetLeft, w: s.offsetWidth }); });
    ro.observe(el); return () => ro.disconnect();
  }, []);
  const onKey = (e: React.KeyboardEvent) => {
    const n = roveIndex(e.key, folders.findIndex((o) => o.value === value), folders.length, () => false);
    if (n === null || e.key === 'ArrowUp' || e.key === 'ArrowDown') return;
    e.preventDefault(); const o = folders[n]; if (!o) return; onChange(o.value);
    requestAnimationFrame(() => list.current?.querySelectorAll<HTMLElement>('[role="tab"]')[n]?.focus());
  };
  return (
    <div ref={list} className={cx('tnu-folders', className)} role="tablist" aria-label={label} onKeyDown={onKey}>
      {folders.map((f) => (
        <button key={f.value} type="button" role="tab" id={idPrefix ? `${idPrefix}-tab-${f.value}` : undefined} aria-controls={idPrefix ? `${idPrefix}-panel-${f.value}` : undefined} aria-selected={f.value === value} tabIndex={f.value === value ? 0 : -1} aria-label={f.text} className="tnu-folders__item"
          onClick={() => { haptic('selection'); onChange(f.value); }} onContextMenu={onTabContextMenu ? (e) => { e.preventDefault(); onTabContextMenu(f.value, e); } : undefined}>
          <span className="tnu-folders__label">{f.label}</span>{!!f.badge && <Badge count={f.badge} tone={f.mutedBadge ? 'muted' : 'accent'} className="tnu-folders__badge" />}
        </button>
      ))}
      {ind && <span className="tnu-folders__ind" aria-hidden="true" style={{ transform: `translateX(${ind.x}px)`, width: ind.w }} />}
    </div>
  );
}

/** Bottom navigation bar (safe-area aware): a floating rounded pill (Telegram Wallet look); the active tab gets a capsule that slides between tabs. */
export interface TabBarOption<T extends string> extends Omit<Option<T>, 'badge'> {
  badge?: number;
  /** Round avatar in the icon slot instead of `icon` (for a "Me" tab): photo, or initials from `name` when there is no photo or it fails to load. The active tab gets an accent ring. */ avatar?: { src?: string; name?: string; size?: 24 | 26 | 28 | 30 | 32 };
  /** While this tab is active the sliding pill is hidden (fades out); the avatar ring alone marks it. `aria-current` is unchanged. */ bare?: boolean;
  /** An icon that animates when the tab becomes active (instead of `icon`): an inline SVG (24-28px, `currentColor`). For ~700ms after activation the icon slot has the class `tnu-tabbar__icon--play`: the kit adds a small pop, and your CSS can animate parts of the SVG under `.tnu-tabbar__icon--play` (cards shuffle, a bulb lights up...). Static when inactive and under prefers-reduced-motion. */ animatedIcon?: ReactNode;
  /** Hide the label visually; it stays the button's accessible name. The item keeps its height and centres the icon/avatar. */ hideLabel?: boolean;
}
export function TabBar<T extends string>({ options, value, onChange, label = 'Main' }: { options: TabBarOption<T>[]; value: T; onChange: (v: T) => void; label?: string }) {
  const nav = useRef<HTMLElement>(null);
  /* Reserve the bar's own room: --tnu-tabbar-space (bar height + bottom offset + bottom inset) on the closest .tnu-root; Page adds it to its bottom padding so the last content is never under the bar. */
  useLayoutEffect(() => {
    const el = nav.current; if (!el || el.closest('.tnu-shell__tabs')) return; /* inside AppShell the bar is in the flow */
    const host: HTMLElement = el.closest<HTMLElement>('.tnu-root') ?? document.documentElement;
    const set = () => host.style.setProperty('--tnu-tabbar-space', `calc(${Math.ceil(el.offsetHeight)}px + var(--tnu-tabbar-gap, 12px) + max(env(safe-area-inset-bottom, 0px), var(--tnu-inset-bottom)))`);
    set();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(set) : null; ro?.observe(el);
    return () => { ro?.disconnect(); host.style.removeProperty('--tnu-tabbar-space'); };
  }, []);
  const i = Math.max(0, options.findIndex((o) => o.value === value));
  /* Replay the activation animation of the newly active tab (not on first render). */
  /* Also replayed on a tap of the tab that is already active. `n` remounts the icon so the CSS animation restarts. */
  const [play, setPlay] = useState<{ v: string; n: number } | null>(null);
  const prev = useRef(value); const playTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const replay = (v: string) => {
    if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    clearTimeout(playTimer.current); setPlay((p) => ({ v, n: (p?.n ?? 0) + 1 })); playTimer.current = setTimeout(() => setPlay(null), 700);
  };
  useEffect(() => { if (prev.current === value) return; prev.current = value; replay(value); }, [value]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => clearTimeout(playTimer.current), []);
  return (
    <nav ref={nav} className="tnu-tabbar" aria-label={label} data-n={options.length} data-i={i} data-bare={options[i]?.bare || undefined}>
      <span className="tnu-tabbar__thumb" aria-hidden="true" />
      {options.map((o) => (
        <button key={o.value} type="button" className={cx('tnu-tabbar__item', o.hideLabel && 'tnu-tabbar__item--icon-only')} aria-current={o.value === value ? 'page' : undefined} onClick={() => { haptic('selection'); if (o.value === value) replay(o.value); onChange(o.value); }}>
          <span key={play?.v === o.value ? `play${play.n}` : 'idle'} className={cx('tnu-tabbar__icon', play?.v === o.value && 'tnu-tabbar__icon--play')}>
            {o.animatedIcon != null && !o.avatar ? o.animatedIcon : o.avatar
              ? <span className={cx('tnu-tabbar__avatar', `tnu-tabbar__avatar--${o.avatar.size ?? 26}`)} aria-hidden="true"><Avatar src={o.avatar.src} name={o.avatar.name} size={28} /></span>
              : o.icon && renderIcon(o.icon, 24)}
            {!!o.badge && <Badge count={o.badge} className="tnu-tabbar__badge" />}
          </span>
          <span className={o.hideLabel ? 'tnu-sr' : 'tnu-tabbar__label'}>{o.label}</span>
        </button>
      ))}
    </nav>
  );
}

/* ---------- Display ---------- */
export type AvatarHue = 0 | 1 | 2 | 3 | 4 | 5 | 6;
export function Avatar({ src, name = '', size = 44, className, hue: hueProp, initials: initialsProp }: {
  src?: string; name?: string; size?: 28 | 34 | 36 | 44 | 56 | 72 | 96; className?: string;
  /** Fixed gradient (0-6) instead of the one derived from `name`: keeps distinct colors for names that hash alike (Claude / Codex). */ hue?: AvatarHue;
  /** Letters shown instead of the name's initials (at most 2 are shown). */ initials?: string;
}) {
  const hue = hueProp ?? [...name].reduce((a, c) => a + c.charCodeAt(0), 0) % 7;
  const initials = initialsProp != null ? [...initialsProp.trim()].slice(0, 2).join('') : name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('');
  const [failed, setFailed] = useState<string | undefined>();
  const showImg = !!src && failed !== src;
  return (
    <span className={cx('tnu-avatar', `tnu-avatar--${size}`, `tnu-avatar--h${hue}`, className)} role="img" aria-label={name || 'Avatar'}>
      {showImg ? <img src={src} alt="" loading="lazy" onError={() => setFailed(src)} /> : <span aria-hidden="true">{initials}</span>}
    </span>
  );
}

/** Count bubble, dot, or a status pill (text children). `variant="soft"` is the tinted pill, `variant="solid"` the filled one; without it each tone keeps its historical look (accent solid, the rest tinted). A long label truncates with an ellipsis instead of leaving its row. */
export function Badge({ count, dot, tone = 'accent', variant, max = 99, className, children, ...p }: { count?: number; dot?: boolean; tone?: 'accent' | 'muted' | 'danger' | 'success' | 'warning' | 'warn'; variant?: 'soft' | 'solid'; max?: number; className?: string; children?: ReactNode; title?: string; 'aria-label'?: string }) {
  if (!dot && !children && !count) return null;
  return <span className={cx('tnu-badge', `tnu-badge--${tone === 'warn' ? 'warning' : tone}`, variant && `tnu-badge--${variant}`, dot && 'tnu-badge--dot', className)} {...p}>{dot ? null : children ?? (count! > max ? `${max}+` : count)}</span>;
}

export interface VerifiedBadgeProps {
  /** Pixel size. Default 16 for the built-in seal; with `icon`, default `max(16px, 1.15em)` (scales with the text). */ size?: number;
  /** Accessible name. Pass `''` to hide the badge from assistive tech (decorative). Default `'Verified'`. */ label?: string; className?: string;
  /** Your own mark (for example a brand heart SVG with `width/height: 100%` or a viewBox) in place of the seal; sized and vertically centred with the text. */ icon?: ReactNode;
}
/** Blue "verified" check badge (scalloped seal with a check), inline SVG. Color follows the theme accent unless overridden via `--tnu-verified`. Pass `icon` for a custom mark. */
export function VerifiedBadge({ size, label = 'Verified', className, icon }: VerifiedBadgeProps) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => { if (icon != null) { if (size) ref.current?.style.setProperty('--tnu-verified-size', `${size}px`); else ref.current?.style.removeProperty('--tnu-verified-size'); } }, [size, icon]);
  if (icon != null) return <span ref={ref} className={cx('tnu-verified', 'tnu-verified--icon', className)} role={label ? 'img' : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : true}>{icon}</span>;
  const px = size ?? 16;
  return (
    <svg className={cx('tnu-verified', className)} width={px} height={px} viewBox="0 0 24 24" role={label ? 'img' : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : true} focusable="false">
      <path className="tnu-verified__seal" d="M12 1.5l2.6 1.9 3.2-.1 1 3.1 2.6 1.8-.9 3.1.9 3.1-2.6 1.8-1 3.1-3.2-.1L12 22.5l-2.6-1.9-3.2.1-1-3.1L2.6 15.8l.9-3.1-.9-3.1 2.6-1.8 1-3.1 3.2.1z" />
      <path className="tnu-verified__check" d="M8 12.3l2.7 2.7L16.2 9.5" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Spinner({ size = 24, label = 'Loading' }: { size?: number; label?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => { ref.current?.style.setProperty('--tnu-spin', `${size}px`); }, [size]);
  return <span ref={ref} className="tnu-spinner" role={label ? 'status' : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : true} />;
}

export interface SkeletonProps {
  variant?: 'line' | 'circle' | 'block'; className?: string;
  /** CSS sizes, e.g. `120px`, `40%`, or a number of px. Override the variant's defaults. */ width?: string | number; height?: string | number; radius?: string | number;
  /** ms before the placeholder fades in (an empty box of the same size until then, so fast loads never flicker). Default 150, inherited from a skeleton container. */ delay?: number;
}
const px = (v: string | number | undefined) => (typeof v === 'number' ? `${v}px` : v);
export function Skeleton({ variant = 'line', className, width, height, radius, delay }: SkeletonProps) {
  const ref = useRef<HTMLSpanElement>(null);
  useCssVars(ref, { '--tnu-sk-w': px(width), '--tnu-sk-h': px(height), '--tnu-sk-r': px(radius), '--tnu-sk-delay': delay === undefined ? undefined : `${delay}ms` });
  useSkeletonPhase(ref);
  return <span ref={ref} className={cx('tnu-skeleton', `tnu-skeleton--${variant}`, className)} aria-hidden="true" />;
}

/** Sets the fade-in delay of every skeleton inside (CSS var, inherited). */
function useSkDelay<T extends HTMLElement>(delay: number | undefined) {
  const ref = useRef<T>(null);
  useCssVars(ref, { '--tnu-sk-delay': delay === undefined ? undefined : `${delay}ms` });
  return ref;
}
/** A text-line placeholder that takes exactly one line box of the surrounding text style (put it inside the real title/subtitle element). */
export function SkeletonText({ width = '60%' }: { width?: string | number }) {
  return <Skeleton className="tnu-sk-inline" width={width} />;
}
export interface CellSkeletonProps { /** Avatar size in the `before` slot. */ avatar?: 28 | 36 | 44 | 56; subtitle?: boolean; after?: boolean; delay?: number; className?: string }
/** Loading row with the exact box of a `Cell` with the same slots (real Cell classes: same height, insets and separators inside a Section). */
export function CellSkeleton({ avatar, subtitle, after, delay, className }: CellSkeletonProps) {
  const ref = useSkDelay<HTMLDivElement>(delay);
  return (
    <div ref={ref} className={cx('tnu-cell', 'tnu-cell--sk', className)} aria-hidden="true">
      {avatar && <span className="tnu-cell__before"><Skeleton variant="circle" width={avatar} height={avatar} /></span>}
      <span className="tnu-cell__main">
        <span className="tnu-cell__title"><SkeletonText width="55%" /></span>
        {subtitle && <span className="tnu-cell__subtitle"><SkeletonText width="80%" /></span>}
      </span>
      {after && <span className="tnu-cell__after"><SkeletonText width={40} /></span>}
    </div>
  );
}
export interface CardSkeletonProps { /** Media slot: `true` = the default 16:9 media box, a number = a media child of that height in px (like `media={<Cover height={112} />}`). */ media?: boolean | number; subtitle?: boolean; delay?: number; className?: string }
/** Loading `Card` with the same DOM box (real Card classes); use inside `CardGrid`. */
export function CardSkeleton({ media = true, subtitle = true, delay, className }: CardSkeletonProps) {
  const ref = useSkDelay<HTMLElement>(delay);
  const h = typeof media === 'number' ? media : undefined;
  return (
    <article ref={ref} className={cx('tnu-card', 'tnu-card--sk', className)} aria-hidden="true">
      {media !== false && <div className="tnu-card__media">{h ? <Skeleton variant="block" height={h} radius={0} /> : <Skeleton className="tnu-sk-fill" variant="block" radius={0} />}</div>}
      <div className="tnu-card__body"><span className="tnu-card__headline"><span className="tnu-card__title"><SkeletonText width="70%" /></span>{subtitle && <span className="tnu-card__sub"><SkeletonText width="45%" /></span>}</span></div>
    </article>
  );
}

/** Loading placeholder for a list: avatar + two lines per row. With `avatar` or `subtitle`, it renders `rows` CellSkeletons instead (exact Cell boxes, for use inside a Section). */
export function SkeletonList({ rows = 5, className, avatar, subtitle, after, delay }: { rows?: number; className?: string } & Omit<CellSkeletonProps, 'className'>) {
  if (avatar !== undefined || subtitle !== undefined) return <>{Array.from({ length: rows }, (_, i) => <CellSkeleton key={i} avatar={avatar} subtitle={subtitle} after={after} delay={delay} className={className} />)}</>;
  return <div className={cx('tnu-sk-list', className)} aria-hidden="true">{Array.from({ length: rows }, (_, i) => <div key={i} className="tnu-sk-row"><Skeleton variant="circle" width={40} height={40} /><div className="tnu-sk-row__text"><Skeleton width="55%" /><Skeleton width="85%" height={10} /></div></div>)}</div>;
}
/** Loading placeholder for a table: a header line and `rows` x `cols` cells. */
export function SkeletonTable({ rows = 6, cols = 4, className }: { rows?: number; cols?: number; className?: string }) {
  return <div className={cx('tnu-sk-table', className)} aria-hidden="true">{Array.from({ length: rows + 1 }, (_, r) => <div key={r} className="tnu-sk-tr" data-head={r === 0 || undefined}>{Array.from({ length: cols }, (_, c) => <Skeleton key={c} height={r === 0 ? 10 : 14} width={r === 0 ? '50%' : `${60 + ((r * 7 + c * 13) % 35)}%`} />)}</div>)}</div>;
}
/** Loading placeholder for a card grid (optionally with an avatar). */
export function SkeletonCards({ count = 6, avatar = false, className }: { count?: number; avatar?: boolean; className?: string }) {
  return <div className={cx('tnu-sk-cards', className)} aria-hidden="true">{Array.from({ length: count }, (_, i) => <div key={i} className="tnu-sk-card">{avatar && <Skeleton variant="circle" width={40} height={40} />}<Skeleton width="60%" /><Skeleton width="90%" height={10} /><Skeleton width="40%" height={10} /></div>)}</div>;
}

export interface PlaceholderProps {
  /** Large illustration slot (SVG, image, Lottie/sticker); replaces the icon bubble. */ art?: ReactNode;
  media?: ReactNode; icon?: IconLike;
  /** Example line under the description, e.g. `Try: "order status"`. */ example?: ReactNode; title: ReactNode; description?: ReactNode; action?: ReactNode; tone?: 'default' | 'error'; className?: string;
  /** Full-screen state: grows to the free height of a flex column page and centres its content vertically. Off by default. */ fill?: boolean;
  /** Heading level of the title (default 3). Use 1 when the placeholder is the page's intro. */ level?: 1 | 2 | 3 }
export function Placeholder({ art, media, icon, example, title, description, action, tone = 'default', fill, className, level = 3 }: PlaceholderProps) {
  const H = `h${level}` as 'h1' | 'h2' | 'h3';
  return (
    <div className={cx('tnu-placeholder', tone === 'error' && 'tnu-placeholder--error', fill && 'tnu-placeholder--fill', className)}>
      {art && <div className="tnu-placeholder__art">{art}</div>}
      {!art && (media || icon) && <div className="tnu-placeholder__media">{media ?? renderIcon(icon, 44)}</div>}
      <H className="tnu-placeholder__title">{title}</H>
      {description && <p className="tnu-placeholder__desc">{description}</p>}
      {example && <p className="tnu-placeholder__example">{example}</p>}
      {action && <div className="tnu-placeholder__action">{action}</div>}
    </div>
  );
}
export const EmptyState = (p: Omit<PlaceholderProps, 'tone'>) => <Placeholder {...p} />;
export const ErrorState = (p: Omit<PlaceholderProps, 'tone'>) => <Placeholder icon="warning" {...p} tone="error" />;

/** Esc handler on the shared overlay stack: only the top layer reacts, so Esc closes one layer at a time. */
export function useEscape(active: boolean, onEscape: () => void) { useOverlayLayer(active, onEscape); }
