'use client';
import { Children, useId, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { haptic } from '../hooks/webapp';
import { Icon } from './icons';
import { cx, useCssVars } from './util';

/* ---------- Stepper (quantity) ---------- */
export interface StepperProps {
  value: number; onChange: (value: number) => void; label: string;
  min?: number; max?: number; step?: number; disabled?: boolean; className?: string;
  /** Screen-reader names of the buttons. */ labels?: { decrease?: string; increase?: string };
}
/** Quantity control: minus, value, plus. A `spinbutton` for assistive tech: arrows, Home/End and PageUp/PageDown also work. */
export function Stepper({ value, onChange, label, min = 0, max = Infinity, step = 1, disabled, className, labels }: StepperProps) {
  const set = (n: number) => { const v = Math.min(max, Math.max(min, n)); if (v !== value) { haptic('selection'); onChange(v); } };
  return (
    <div className={cx('tnu-stepper', className)} role="group" aria-label={label}>
      <button type="button" className="tnu-stepper__btn" aria-label={labels?.decrease ?? 'Decrease'} disabled={disabled || value <= min} onClick={() => set(value - step)}><Icon name="minus" size={18} strokeWidth={2.4} /></button>
      <span className="tnu-stepper__value" role="spinbutton" tabIndex={disabled ? -1 : 0} aria-label={label} aria-valuenow={value} aria-valuemin={min} aria-valuemax={Number.isFinite(max) ? max : undefined} aria-disabled={disabled || undefined}
        onKeyDown={(e) => {
          if (disabled) return;
          const k = e.key;
          if (k === 'ArrowUp' || k === 'ArrowRight') set(value + step); else if (k === 'ArrowDown' || k === 'ArrowLeft') set(value - step);
          else if (k === 'PageUp') set(value + step * 10); else if (k === 'PageDown') set(value - step * 10);
          else if (k === 'Home') set(min); else if (k === 'End' && Number.isFinite(max)) set(max); else return;
          e.preventDefault();
        }}>{value}</span>
      <button type="button" className="tnu-stepper__btn" aria-label={labels?.increase ?? 'Increase'} disabled={disabled || value >= max} onClick={() => set(value + step)}><Icon name="plus" size={18} strokeWidth={2.4} /></button>
    </div>
  );
}

/* ---------- Slider ---------- */
export interface SliderProps {
  value: number; onChange: (value: number) => void; label: string; min?: number; max?: number; step?: number;
  /** Show the current value beside the label. Default true. */ showValue?: boolean; format?: (value: number) => string;
  hint?: ReactNode; disabled?: boolean; className?: string;
}
/** Range input on the platform's native control, restyled with the accent fill. Arrow keys, Home/End and PageUp/PageDown come from the browser. */
export function Slider({ value, onChange, label, min = 0, max = 100, step = 1, showValue = true, format = String, hint, disabled, className }: SliderProps) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  useCssVars(ref, { '--tnu-pct': `${max > min ? ((value - min) / (max - min)) * 100 : 0}%` });
  return (
    <div ref={ref} className={cx('tnu-slider', className)}>
      <div className="tnu-slider__head"><label htmlFor={id} className="tnu-field__label">{label}</label>{showValue && <output htmlFor={id} className="tnu-slider__value">{format(value)}</output>}</div>
      <input id={id} type="range" className="tnu-slider__input" min={min} max={max} step={step} value={value} disabled={disabled} aria-describedby={hint ? `${id}-hint` : undefined}
        onChange={(e) => onChange(Number(e.target.value))} />
      {hint && <p id={`${id}-hint`} className="tnu-field__msg">{hint}</p>}
    </div>
  );
}

/* ---------- Rating ---------- */
export interface RatingProps {
  /** Current score. Fractions are drawn when read-only (4.6 fills the fifth star to 60%). */ value: number;
  /** Omit for a read-only score. */ onChange?: (value: number) => void;
  label: string; max?: number; size?: 's' | 'm' | 'l'; disabled?: boolean; className?: string;
  /** Text after the stars, e.g. "4.8 (12)". */ caption?: ReactNode;
  /** Accessible name of one star (interactive), or of the whole score (read-only). Default `"4 / 5"`. */ formatValue?: (value: number, max: number) => string;
}
/** Star rating. With `onChange` it is a radio group (arrows, Home/End, one tab stop); without it, a static score read as an image. */
export function Rating({ value, onChange, label, max = 5, size = 'm', disabled, className, caption, formatValue = (v, m) => `${v} / ${m}` }: RatingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const stars = Array.from({ length: max }, (_, i) => i + 1);
  const px = size === 's' ? 14 : size === 'l' ? 32 : 20;
  const row = (on: boolean) => <span className={cx('tnu-rating__row', on && 'tnu-rating__row--on')} aria-hidden="true">{stars.map((n) => <Icon key={n} name="star" size={px} />)}</span>;
  useCssVars(ref, { '--tnu-pct': `${max > 0 ? Math.min(1, Math.max(0, value / max)) * 100 : 0}%` });
  if (!onChange) {
    return (
      <div ref={ref} className={cx('tnu-rating', `tnu-rating--${size}`, className)}>
        <span className="tnu-rating__score" role="img" aria-label={`${label}: ${formatValue(value, max)}`}>{row(false)}{row(true)}</span>
        {caption != null && <span className="tnu-rating__caption">{caption}</span>}
      </div>
    );
  }
  const current = Math.round(value);
  const set = (n: number) => {
    const v = Math.min(max, Math.max(1, n));
    if (v !== value) { haptic('selection'); onChange(v); }
    ref.current?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[v - 1]?.focus();
  };
  return (
    <div ref={ref} className={cx('tnu-rating', `tnu-rating--${size}`, 'tnu-rating--input', className)}>
      <span className="tnu-rating__stars" role="radiogroup" aria-label={label}
        onKeyDown={(e) => {
          if (disabled) return;
          const k = e.key;
          if (k === 'ArrowRight' || k === 'ArrowUp') set(current + 1); else if (k === 'ArrowLeft' || k === 'ArrowDown') set(current - 1);
          else if (k === 'Home') set(1); else if (k === 'End') set(max); else return;
          e.preventDefault();
        }}>
        {stars.map((n) => (
          <button key={n} type="button" role="radio" aria-checked={n === current} aria-label={formatValue(n, max)} disabled={disabled} tabIndex={n === (current || 1) ? 0 : -1}
            className={cx('tnu-rating__star', n <= current && 'tnu-rating__star--on')} onClick={() => set(n)}><Icon name="star" size={px} /></button>
        ))}
      </span>
      {caption != null && <span className="tnu-rating__caption">{caption}</span>}
    </div>
  );
}

/* ---------- MetaList ---------- */
export interface MetaListProps extends HTMLAttributes<HTMLSpanElement> { /** `danger`/`success` on an item is done by the caller: pass any inline nodes, empty ones are skipped. */ children?: ReactNode }
/** Inline facts in one line ("1 200 sent · 12 failed · 4 blocked"). Wraps like text, and a separator dot never starts a line. */
export function MetaList({ children, className, ...p }: MetaListProps) {
  const items = Children.toArray(children).filter((c) => c !== '' && c != null && typeof c !== 'boolean');
  if (!items.length) return null;
  return <span className={cx('tnu-meta', className)} {...p}><span className="tnu-meta__row">{items.map((c, i) => <span key={i} className="tnu-meta__item">{c}</span>)}</span></span>;
}

/* ---------- Checklist ---------- */
export interface ChecklistProps extends HTMLAttributes<HTMLUListElement> { /** Accessible name of the list. */ label?: string }
/** Setup steps with a done mark, e.g. "first steps after launch". Put `ChecklistItem`s inside. */
export function Checklist({ label, className, children, ...p }: ChecklistProps) {
  return <ul className={cx('tnu-checklist', className)} aria-label={label} {...p}>{children}</ul>;
}
export interface ChecklistItemProps extends Omit<HTMLAttributes<HTMLLIElement>, 'title'> {
  title: ReactNode; /** Secondary line under the title. */ description?: ReactNode; done?: boolean;
  /** Trailing control (a button or a link). It drops under the text on narrow widths, aligned with the title. */ action?: ReactNode;
  /** Screen-reader text for the mark. */ doneLabel?: string; todoLabel?: string;
  /** Extra content under the text, e.g. a `ProgressBar`. */ children?: ReactNode;
}
export function ChecklistItem({ title, description, done, action, doneLabel = 'Done', todoLabel = 'To do', className, children, ...p }: ChecklistItemProps) {
  return (
    <li className={cx('tnu-checklist__item', done && 'tnu-checklist__item--done', className)} {...p}>
      <span className="tnu-checklist__mark" role="img" aria-label={done ? doneLabel : todoLabel}>{done && <Icon name="check" size={14} strokeWidth={3} />}</span>
      <span className="tnu-checklist__main">
        <span className="tnu-checklist__title">{title}</span>
        {description && <span className="tnu-checklist__desc">{description}</span>}
        {children}
      </span>
      {action && <span className="tnu-checklist__action">{action}</span>}
    </li>
  );
}

/* ---------- ProgressBar ---------- */
export interface ProgressBarProps {
  /** Current amount. Omit for an indeterminate bar. */ value?: number; max?: number; label: string;
  tone?: 'accent' | 'success' | 'warning' | 'danger'; /** Show the percentage at the end. */ showValue?: boolean; /** Hide the visible label (kept as the accessible name). */ labelHidden?: boolean; className?: string;
  /** Text shown at the end of the label row instead of the percentage, e.g. an absolute count ("1 040"). Implies a value column. */ valueText?: ReactNode;
}
/** Determinate or indeterminate progress. The visible label sits above the bar. */
export function ProgressBar({ value, max = 100, label, tone = 'accent', showValue, labelHidden, className, valueText }: ProgressBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const pct = value === undefined ? undefined : Math.round(Math.min(1, Math.max(0, value / max)) * 100);
  useCssVars(ref, { '--tnu-pct': pct === undefined ? undefined : `${pct}%` });
  return (
    <div ref={ref} className={cx('tnu-progress', `tnu-progress--${tone}`, pct === undefined && 'tnu-progress--indeterminate', className)}>
      {(!labelHidden || showValue || valueText !== undefined) && <div className="tnu-progress__head"><span className={cx('tnu-progress__label', labelHidden && 'tnu-sr')}>{label}</span>{valueText !== undefined ? <span className="tnu-progress__value">{valueText}</span> : showValue && pct !== undefined && <span className="tnu-progress__value">{pct}%</span>}</div>}
      <div className="tnu-progress__track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}><span className="tnu-progress__bar" /></div>
    </div>
  );
}

/* ---------- Accordion ---------- */
export interface AccordionItem { value: string; title: ReactNode; content: ReactNode; disabled?: boolean }
export interface AccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  items: AccordionItem[]; /** Allow several open at once. Default false. */ multiple?: boolean;
  value?: string[]; defaultValue?: string[]; onChange?: (value: string[]) => void; className?: string;
}
/** Disclosure list: each title is a button with `aria-expanded` controlling its panel. */
export function Accordion({ items, multiple, value, defaultValue = [], onChange, className, ...rest }: AccordionProps) {
  const [inner, setInner] = useState(defaultValue);
  const open = value ?? inner;
  const id = useId();
  const toggle = (v: string) => {
    haptic('selection');
    const next = open.includes(v) ? open.filter((x) => x !== v) : multiple ? [...open, v] : [v];
    setInner(next); onChange?.(next);
  };
  return (
    <div className={cx('tnu-accordion', className)} {...rest}>
      {items.map((it, i) => {
        const on = open.includes(it.value);
        return (
          <div key={it.value} className="tnu-accordion__item">
            <h3 className="tnu-accordion__h">
              <button type="button" id={`${id}-b${i}`} className="tnu-accordion__btn" aria-expanded={on} aria-controls={`${id}-p${i}`} disabled={it.disabled} onClick={() => toggle(it.value)}>
                <span>{it.title}</span><Icon name="chevron-down" size={18} className="tnu-accordion__chev" />
              </button>
            </h3>
            <div id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-b${i}`} className="tnu-accordion__panel" hidden={!on}>{it.content}</div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Pager ---------- */
export interface PagerProps {
  /** Current page. Numbering starts at `base` (default 1). */ page: number; /** Number of pages. */ pageCount: number; onPage: (page: number) => void;
  /** First page number: `1` (default) or `0` for zero-based APIs. Labels still show 1-based numbers. */ base?: 0 | 1;
  /** Text before the buttons, e.g. `Total 128`. */ totalLabel?: ReactNode;
  /** Pages shown each side of the current one. Default 1. */ siblings?: number; label?: string; labels?: { previous?: string; next?: string; page?: (n: number) => string }; className?: string;
}
/** Numbered pagination with ellipses: `1 … 4 5 6 … 20`. The current page carries `aria-current="page"`. */
export function Pager({ page: pageProp, pageCount, onPage: onPageProp, base = 1, siblings = 1, totalLabel, label = 'Pagination', labels, className }: PagerProps) {
  const page = pageProp - base + 1;
  const onPage = (n: number) => onPageProp(n + base - 1);
  const cur = Math.min(Math.max(1, page), Math.max(1, pageCount));
  const nums = new Set<number>([1, pageCount]);
  for (let n = cur - siblings; n <= cur + siblings; n++) if (n >= 1 && n <= pageCount) nums.add(n);
  const list = [...nums].sort((a, b) => a - b);
  const items: (number | 'gap')[] = [];
  list.forEach((n, i) => { const prev = list[i - 1]; if (prev !== undefined && n - prev > 1) items.push(n - prev === 2 ? prev + 1 : 'gap'); items.push(n); });
  const go = (n: number) => { if (n >= 1 && n <= pageCount && n !== cur) { haptic('selection'); onPage(n); } };
  return (
    <nav className={cx('tnu-pager', className)} aria-label={label}>
      {totalLabel && <span className="tnu-pager__total">{totalLabel}</span>}
      <button type="button" className="tnu-pager__btn" aria-label={labels?.previous ?? 'Previous page'} disabled={cur <= 1} onClick={() => go(cur - 1)}><Icon name="chevron-left" size={18} /></button>
      {items.map((n, i) => n === 'gap'
        ? <span key={`g${i}`} className="tnu-pager__gap" aria-hidden="true">…</span>
        : <button key={n} type="button" className="tnu-pager__btn tnu-pager__num" aria-current={n === cur ? 'page' : undefined} aria-label={labels?.page?.(n) ?? `Page ${n}`} onClick={() => go(n)}>{n}</button>)}
      <button type="button" className="tnu-pager__btn" aria-label={labels?.next ?? 'Next page'} disabled={cur >= pageCount} onClick={() => go(cur + 1)}><Icon name="chevron-right" size={18} /></button>
    </nav>
  );
}

/* ---------- SearchBar: search with an actions slot ---------- */
export interface SearchBarProps extends SearchFieldProps { /** Trailing actions, usually one `<IconButton variant="field" />` (create / add / filter). Same height, fill and radius as the search. */ actions?: ReactNode }
/** One scheme for a list toolbar: the search grows, icon actions sit to its right. */
export function SearchBar({ actions, className, ...search }: SearchBarProps) {
  return <div className={cx('tnu-sbar', className)}><SearchField {...search} className="tnu-sbar__field" />{actions}</div>;
}

/* ---------- SearchField (BotFather search: 42px, 8px radius, magnifier left, clear right) ---------- */
export interface SearchFieldProps { value: string; onChange: (value: string) => void; label?: string; placeholder?: string; clearLabel?: string; className?: string }
/** Search box with a magnifier and a clear button that appears once there is text. Controlled; a `type="search"` input for assistive tech. */
export function SearchField({ value, onChange, label = 'Search', placeholder = 'Search', clearLabel = 'Clear', className }: SearchFieldProps) {
  const field = useRef<HTMLInputElement>(null);
  return (
    <div className={cx('tnu-slh__search', className)}>
      <Icon name="search" size={18} className="tnu-slh__sicon" />
      <input ref={field} className="tnu-slh__input" type="search" enterKeyHint="search" autoComplete="off" spellCheck={false} aria-label={label} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} />
      {!!value && <button type="button" className="tnu-slh__clear" aria-label={clearLabel} onClick={() => { onChange(''); field.current?.focus(); }}><Icon name="close" size={14} strokeWidth={2.6} /></button>}
    </div>
  );
}
