'use client';
import { forwardRef, useEffect, useId, useLayoutEffect, useRef, useState, type AnchorHTMLAttributes, type CSSProperties, type ElementType, type ButtonHTMLAttributes, type HTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { haptic } from '../hooks/webapp';
import { Icon, type IconName } from './icons';
import { cx, useCssVars } from './util';

/** A built-in icon name or any node (your own SVG, an <img>, a component). Strings are always treated as built-in names. */
export type IconLike = IconName | ReactNode;
/** Renders an `IconLike`: built-in names through `Icon`, nodes as given. */
export function renderIcon(icon: IconLike, size = 24): ReactNode {
  return typeof icon === 'string' ? <Icon name={icon as IconName} size={size} /> : icon;
}

/* ---------- layout ---------- */
export function Page({ className, children, ...p }: HTMLAttributes<HTMLElement>) {
  return <main className={cx('tnu-page', className)} {...p}>{children}</main>;
}

export function List({ className, children, ...p }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('tnu-list', className)} {...p}>{children}</div>;
}

export interface SectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> { header?: ReactNode; footer?: ReactNode }
/** Settings group; children are usually `<Cell>`s. Inset-grouped card on iOS (radius 11), full-width block with a blue header on Android. */
export function Section({ header, footer, className, children, ...p }: SectionProps) {
  return (
    <section className={cx('tnu-section', className)} {...p}>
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
  /** Single-choice row: shows a checkmark (iOS) or a Material radio (Android) and exposes `role="radio"` + `aria-checked`. Omit for ordinary rows. */ selected?: boolean;
  /** Render as another element or component (e.g. `next/link`); it receives `href`, `className` and the rest of the props. */
  as?: ElementType;
}
export function Cell({ before, after, subtitle, description, chevron, href, disabled, destructive, selected, onClick, as: As, className, children, ...p }: CellProps) {
  const choice = selected !== undefined;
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
  if (choice) Object.assign(p, { role: 'radio', 'aria-checked': selected });
  const cls = cx('tnu-cell', (onClick || href) && 'tnu-cell--interactive', choice && 'tnu-cell--choice', destructive && 'tnu-cell--destructive', className);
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

/* ---------- Button ---------- */
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'filled' | 'tinted' | 'plain' | 'danger' | 'success' | 'glass'; size?: 's' | 'm' | 'l'; loading?: boolean; stretched?: boolean; before?: ReactNode;
  /** Render as another element or component (e.g. `next/link` with `href`). Disabled/loading then set `aria-disabled` instead of `disabled`. */
  as?: ElementType; href?: string; target?: '_blank' | '_self' | '_parent' | '_top' | (string & {}); rel?: string;
}
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({ variant = 'filled', size = 'm', loading, stretched, before, className, children, disabled, onClick, type = 'button', as: As, ...p }, ref) {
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
    <button ref={ref} type={type} className={cls} disabled={disabled || loading} aria-busy={loading || undefined} onClick={click} {...p}>
      {inner}
    </button>
  );
});

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> { /** Built-in icon name or any node. */ icon: IconLike; label: string; variant?: 'plain' | 'tinted' | 'filled'; tone?: 'default' | 'danger'; size?: number }
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton({ icon, label, variant = 'plain', tone = 'default', size = 22, className, onClick, ...p }, ref) {
  return (
    <button ref={ref} type="button" aria-label={label} title={label} className={cx('tnu-iconbtn', `tnu-iconbtn--${variant}`, tone === 'danger' && 'tnu-iconbtn--danger', className)} onClick={(e) => { haptic('light'); onClick?.(e); }} {...p}>
      {renderIcon(icon, size)}
    </button>
  );
});

/* ---------- Form ---------- */
interface FieldShell {
  label?: ReactNode; error?: ReactNode; hint?: ReactNode; before?: ReactNode; after?: ReactNode;
  /** Class on the outer field wrapper (`className` goes to the control itself). */ fieldClassName?: string;
  /** Style on the outer field wrapper (applied through the CSSOM, CSP-safe). */ fieldStyle?: CSSProperties;
  /** `compact`: a 36px-tall field for toolbars and filters. */ density?: 'default' | 'compact';
  /** Monospace text for codes, tokens and ids. */ mono?: boolean;
  /** Id of the error/hint message element (default `<id>-msg`). It is wired to `aria-describedby` on the control. */ errorId?: string;
}
function Field({ id, label, error, hint, before, after, fieldClassName, fieldStyle, density, mono, errorId, children }: FieldShell & { id: string; children: ReactNode }) {
  return (
    <div className={cx('tnu-field', error && 'tnu-field--error', density === 'compact' && 'tnu-field--compact', mono && 'tnu-field--mono', fieldClassName)} style={fieldStyle}>
      {label && <label className="tnu-field__label" htmlFor={id}>{label}</label>}
      <div className="tnu-field__control">{before && <span className="tnu-field__side">{before}</span>}{children}{after && <span className="tnu-field__side">{after}</span>}</div>
      {(error || hint) && <p id={errorId ?? `${id}-msg`} className="tnu-field__msg" role={error ? 'alert' : undefined}>{error ?? hint}</p>}
    </div>
  );
}
/** Standalone error line for custom controls: announces itself (`role="alert"`); point the control's `aria-describedby` at its `id`. */
export function FieldError({ id, children, className }: { id?: string; children?: ReactNode; className?: string }) {
  return children ? <p id={id} role="alert" className={cx('tnu-field__msg', 'tnu-field__msg--error', className)}>{children}</p> : null;
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement>, FieldShell {}
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ label, error, hint, before, after, fieldClassName, fieldStyle, density, mono, errorId, className, id, ...p }, ref) {
  const auto = useId(); const fid = id ?? auto;
  return <Field id={fid} {...{ label, error, hint, before, after, fieldClassName, fieldStyle, density, mono, errorId }}><input ref={ref} id={fid} className={cx('tnu-input', className)} aria-invalid={!!error || undefined} aria-describedby={error || hint ? (errorId ?? `${fid}-msg`) : undefined} {...p} /></Field>;
});

export interface DateFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange' | 'min' | 'max' | 'defaultValue'>, Omit<FieldShell, 'before' | 'after'> {
  /** `date` (default), `time` or `datetime-local`. Value formats: `YYYY-MM-DD`, `HH:mm`, `YYYY-MM-DDTHH:mm`; `''` when empty. */
  mode?: 'date' | 'time' | 'datetime-local';
  value: string; onChange: (value: string) => void; min?: string; max?: string;
}
/** Date, time or date-time input on the platform's native picker (wheel/calendar sheet on phones, popup on desktop), styled as a compact tinted chip on iOS and a plain field on Android. */
export const DateField = forwardRef<HTMLInputElement, DateFieldProps>(function DateField({ label, error, hint, className, id, value, onChange, mode = 'date', ...p }, ref) {
  const auto = useId(); const fid = id ?? auto;
  return (
    <Field id={fid} label={label} error={error} hint={hint} before={<Icon name={mode === 'time' ? 'clock' : 'calendar'} size={20} />}>
      <input ref={ref} id={fid} type={mode} className={cx('tnu-input tnu-date', className)} value={value} onChange={(e) => { haptic('selection'); onChange(e.target.value); }}
        aria-invalid={!!error || undefined} aria-describedby={error || hint ? `${fid}-msg` : undefined} {...p} />
    </Field>
  );
});

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>, FieldShell { autosize?: boolean }
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea({ label, error, hint, before, after, fieldClassName, fieldStyle, density, mono, errorId, autosize = true, className, id, onInput, ...p }, ref) {
  const auto = useId(); const fid = id ?? auto;
  return (
    <Field id={fid} {...{ label, error, hint, before, after, fieldClassName, fieldStyle, density, mono, errorId }}>
      <textarea ref={ref} id={fid} rows={p.rows ?? 2} className={cx('tnu-input tnu-textarea', className)} aria-invalid={!!error || undefined} aria-describedby={error || hint ? (errorId ?? `${fid}-msg`) : undefined}
        onInput={(e) => { if (autosize) fit(e.currentTarget); onInput?.(e); }} {...p} />
    </Field>
  );
});
export function fit(el: HTMLTextAreaElement, max = 160) { el.style.height = 'auto'; el.style.height = `${Math.min(el.scrollHeight, max)}px`; }

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement>, FieldShell {}
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select({ label, error, hint, fieldClassName, fieldStyle, density, mono, errorId, className, id, children, ...p }, ref) {
  const auto = useId(); const fid = id ?? auto;
  return <Field id={fid} {...{ label, error, hint, fieldClassName, fieldStyle, density, mono, errorId, after: <Icon name="chevron-down" size={16} /> }}><select ref={ref} id={fid} className={cx('tnu-input tnu-select', className)} aria-invalid={!!error || undefined} aria-describedby={error || hint ? (errorId ?? `${fid}-msg`) : undefined} {...p}>{children}</select></Field>;
});

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  checked: boolean; onChange: (v: boolean) => void;
  /** Accessible name. Shown beside the switch when `showLabel` is set. Rich content is allowed; add `aria-label` for a plain-text name then. */ label: ReactNode;
  /** Helper text under the label (implies a visible label). Linked with `aria-describedby`. */ hint?: ReactNode; showLabel?: boolean;
  /** Render the switch as a plain `<span>` instead of its own `<label>`, so it can sit inside a `Cell`, a `<label>` or any other control row without nesting labels. Default false. */
  inline?: boolean;
}
export function Switch({ checked, onChange, label, hint, showLabel, inline, className, ...p }: SwitchProps) {
  const id = useId();
  const input = <input type="checkbox" role="switch" checked={checked} aria-label={typeof label === 'string' ? label : p['aria-label']} aria-labelledby={typeof label === 'string' || p['aria-label'] ? undefined : `${id}-lbl`} aria-describedby={hint ? `${id}-hint` : undefined} onChange={(e) => { haptic('selection'); onChange(e.target.checked); }} {...p} />;
  const track = <span className="tnu-switch__track" aria-hidden="true"><span className="tnu-switch__thumb" /></span>;
  const visible = showLabel || !!hint;
  if (visible) {
    const Row = inline ? 'span' : 'label';
    return (
      <Row className={cx('tnu-switchrow', className)}>
        <span className="tnu-switchrow__text"><span id={`${id}-lbl`} className="tnu-switchrow__label">{label}</span>{hint && <small id={`${id}-hint`} className="tnu-switchrow__hint">{hint}</small>}</span>
        <span className="tnu-switch">{input}{track}</span>
      </Row>
    );
  }
  const Wrap = inline ? 'span' : 'label';
  return <Wrap className={cx('tnu-switch', className)}>{input}{track}{typeof label !== 'string' && !p['aria-label'] && <span id={`${id}-lbl`} hidden>{label}</span>}</Wrap>;
}

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> { checked: boolean; onChange: (v: boolean) => void;
  /** Accessible name. A node renders as a visible label beside the box (links allowed). A string stays hidden unless `showLabel`. */ label: ReactNode; showLabel?: boolean; type?: 'checkbox' | 'radio' }
export function Checkbox({ checked, onChange, label, showLabel, type = 'checkbox', className, ...p }: CheckboxProps) {
  const id = useId();
  const visible = showLabel || typeof label !== 'string';
  const box = (
    <span className={cx('tnu-check', type === 'radio' && 'tnu-check--radio', !visible && className)}>
      <input type={type} checked={checked} aria-label={typeof label === 'string' ? label : p['aria-label']} aria-labelledby={typeof label === 'string' || p['aria-label'] ? undefined : `${id}-lbl`} onChange={(e) => { haptic('selection'); onChange(e.target.checked); }} {...p} />
      <span className="tnu-check__box" aria-hidden="true"><Icon name="check" size={14} strokeWidth={3} /></span>
    </span>
  );
  if (!visible) return box;
  return <label className={cx('tnu-checkrow', className)}>{box}<span id={`${id}-lbl`} className="tnu-checkrow__label">{label}</span></label>;
}

/* ---------- Segmented / Tabs ---------- */
export interface Option<T extends string> {
  value: T; label: ReactNode; icon?: IconLike;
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
export function SegmentedControl<T extends string>({ options, value, onChange, label, className }: { options: Option<T>[]; value: T; onChange: (v: T) => void; label: string; className?: string }) {
  const i = Math.max(0, options.findIndex((o) => o.value === value));
  const group = useRef<HTMLDivElement>(null);
  const onKey = (e: React.KeyboardEvent) => {
    const n = roveIndex(e.key, i, options.length); if (n === null) return;
    e.preventDefault(); const o = options[n]; if (!o) return;
    haptic('selection'); onChange(o.value);
    requestAnimationFrame(() => group.current?.querySelectorAll<HTMLElement>('[role="radio"]')[n]?.focus());
  };
  return (
    <div ref={group} className={cx('tnu-seg', options.length > 5 && 'tnu-seg--scroll', className)} role="radiogroup" aria-label={label} data-n={options.length} data-i={i} onKeyDown={onKey}>
      <span className="tnu-seg__thumb" aria-hidden="true" />
      {options.map((o, k) => (
        <button key={o.value} type="button" role="radio" aria-checked={o.value === value} tabIndex={k === i ? 0 : -1} className="tnu-seg__item" onClick={() => { if (o.value !== value) { haptic('selection'); onChange(o.value); } }}>{o.label}<Marks o={o} /></button>
      ))}
    </div>
  );
}

/** Roving-focus target for arrow/Home/End keys (wraps around); null for other keys. */
function roveIndex(key: string, i: number, n: number): number | null {
  if (key === 'ArrowRight' || key === 'ArrowDown') return (i + 1) % n;
  if (key === 'ArrowLeft' || key === 'ArrowUp') return (i - 1 + n) % n;
  if (key === 'Home') return 0;
  if (key === 'End') return n - 1;
  return null;
}

/** Underlined top tabs with roving arrow-key navigation. Items may carry a dot/badge and, with `href`, render as links (pass `linkComponent` for `next/link`). */
export function Tabs<T extends string>({ options, value, onChange, label, linkComponent, className }: { options: Option<T>[]; value: T; onChange: (v: T) => void; label: string; className?: string; linkComponent?: React.ComponentType<AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }> }) {
  const list = useRef<HTMLDivElement>(null);
  const onKey = (e: React.KeyboardEvent) => {
    const n = roveIndex(e.key, options.findIndex((o) => o.value === value), options.length);
    if (n === null || e.key === 'ArrowUp' || e.key === 'ArrowDown') return;
    e.preventDefault();
    const o = options[n]; if (!o) return;
    onChange(o.value);
    requestAnimationFrame(() => list.current?.querySelectorAll<HTMLElement>('[role="tab"]')[n]?.focus());
  };
  const A = linkComponent ?? 'a';
  return (
    <div ref={list} className={cx('tnu-tabs', className)} role="tablist" aria-label={label} onKeyDown={onKey}>
      {options.map((o) => {
        const common = { role: 'tab', 'aria-selected': o.value === value, tabIndex: o.value === value ? 0 : -1, className: 'tnu-tabs__item' } as const;
        const body = <>{o.label}<Marks o={o} /></>;
        return o.href
          ? <A key={o.value} {...common} {...(o.linkProps as object)} href={o.href} onClick={() => { haptic('selection'); onChange(o.value); }}>{body}</A>
          : <button key={o.value} type="button" {...common} onClick={() => { haptic('selection'); onChange(o.value); }}>{body}</button>;
      })}
    </div>
  );
}

/** Bottom navigation bar (safe-area aware). */
export function TabBar<T extends string>({ options, value, onChange, label = 'Main' }: { options: (Omit<Option<T>, 'badge'> & { badge?: number })[]; value: T; onChange: (v: T) => void; label?: string }) {
  return (
    <nav className="tnu-tabbar" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" className="tnu-tabbar__item" aria-current={o.value === value ? 'page' : undefined} onClick={() => { haptic('selection'); onChange(o.value); }}>
          <span className="tnu-tabbar__icon">{o.icon && renderIcon(o.icon, 26)}{!!o.badge && <Badge count={o.badge} className="tnu-tabbar__badge" />}</span>
          <span className="tnu-tabbar__label">{o.label}</span>
        </button>
      ))}
    </nav>
  );
}

/* ---------- Display ---------- */
export function Avatar({ src, name = '', size = 44, className }: { src?: string; name?: string; size?: 28 | 36 | 44 | 56 | 72 | 96; className?: string }) {
  const hue = [...name].reduce((a, c) => a + c.charCodeAt(0), 0) % 7;
  const initials = name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? '').join('');
  const [failed, setFailed] = useState<string | undefined>();
  const showImg = !!src && failed !== src;
  return (
    <span className={cx('tnu-avatar', `tnu-avatar--${size}`, `tnu-avatar--h${hue}`, className)} role="img" aria-label={name || 'Avatar'}>
      {showImg ? <img src={src} alt="" loading="lazy" onError={() => setFailed(src)} /> : <span aria-hidden="true">{initials}</span>}
    </span>
  );
}

export function Badge({ count, dot, tone = 'accent', max = 99, className, children }: { count?: number; dot?: boolean; tone?: 'accent' | 'muted' | 'danger' | 'success' | 'warning' | 'warn'; max?: number; className?: string; children?: ReactNode }) {
  if (!dot && !children && !count) return null;
  return <span className={cx('tnu-badge', `tnu-badge--${tone === 'warn' ? 'warning' : tone}`, dot && 'tnu-badge--dot', className)}>{dot ? null : children ?? (count! > max ? `${max}+` : count)}</span>;
}

export function Spinner({ size = 24, label = 'Loading' }: { size?: number; label?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => { ref.current?.style.setProperty('--tnu-spin', `${size}px`); }, [size]);
  return <span ref={ref} className="tnu-spinner" role={label ? 'status' : undefined} aria-label={label || undefined} aria-hidden={label ? undefined : true} />;
}

export interface SkeletonProps {
  variant?: 'line' | 'circle' | 'block'; className?: string;
  /** CSS sizes, e.g. `120px`, `40%`, or a number of px. Override the variant's defaults. */ width?: string | number; height?: string | number; radius?: string | number;
}
const px = (v: string | number | undefined) => (typeof v === 'number' ? `${v}px` : v);
export function Skeleton({ variant = 'line', className, width, height, radius }: SkeletonProps) {
  const ref = useRef<HTMLSpanElement>(null);
  useCssVars(ref, { '--tnu-sk-w': px(width), '--tnu-sk-h': px(height), '--tnu-sk-r': px(radius) });
  return <span ref={ref} className={cx('tnu-skeleton', `tnu-skeleton--${variant}`, className)} aria-hidden="true" />;
}

export interface PlaceholderProps {
  /** Large illustration slot (SVG, image, Lottie/sticker); replaces the icon bubble. */ art?: ReactNode;
  media?: ReactNode; icon?: IconLike;
  /** Example line under the description, e.g. `Try: "order status"`. */ example?: ReactNode; title: ReactNode; description?: ReactNode; action?: ReactNode; tone?: 'default' | 'error'; className?: string }
export function Placeholder({ art, media, icon, example, title, description, action, tone = 'default', className }: PlaceholderProps) {
  return (
    <div className={cx('tnu-placeholder', tone === 'error' && 'tnu-placeholder--error', className)}>
      {art && <div className="tnu-placeholder__art">{art}</div>}
      {!art && (media || icon) && <div className="tnu-placeholder__media">{media ?? renderIcon(icon, 44)}</div>}
      <h3 className="tnu-placeholder__title">{title}</h3>
      {description && <p className="tnu-placeholder__desc">{description}</p>}
      {example && <p className="tnu-placeholder__example">{example}</p>}
      {action && <div className="tnu-placeholder__action">{action}</div>}
    </div>
  );
}
export const EmptyState = (p: Omit<PlaceholderProps, 'tone'>) => <Placeholder {...p} />;
export const ErrorState = (p: Omit<PlaceholderProps, 'tone'>) => <Placeholder icon="warning" {...p} tone="error" />;

/** Focus helper kept here to avoid a util import cycle in overlays. */
export function useEscape(active: boolean, onEscape: () => void) {
  const ref = useRef(onEscape); ref.current = onEscape;
  useEffect(() => {
    if (!active) return;
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') ref.current(); };
    document.addEventListener('keydown', h);
    return () => document.removeEventListener('keydown', h);
  }, [active]);
}
