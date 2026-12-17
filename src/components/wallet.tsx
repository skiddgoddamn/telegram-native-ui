'use client';
import { useId, type ReactNode } from 'react';
import { haptic } from '../hooks/webapp';
import { Icon, type IconName } from './icons';
import { Avatar, Button, Cell, List, Section } from './primitives';
import { cx } from './util';

export function BalanceHeader({ label, amount, currency, fiat, change, children, className }: { label?: ReactNode; amount: ReactNode; currency?: string; fiat?: ReactNode; change?: { value: string; positive: boolean }; children?: ReactNode; className?: string }) {
  return (
    <header className={cx('tnu-balance', className)}>
      {label && <p className="tnu-balance__label">{label}</p>}
      <p className="tnu-balance__amount"><span className="tnu-balance__num">{amount}</span>{currency && <span className="tnu-balance__cur">{currency}</span>}</p>
      {(fiat || change) && (
        <p className="tnu-balance__sub">{fiat}{change && <span className={cx('tnu-balance__change', change.positive ? 'tnu-pos' : 'tnu-neg')}>{change.positive ? '+' : ''}{change.value}</span>}</p>
      )}
      {children}
    </header>
  );
}

export interface QuickAction { icon: IconName; label: string; onClick: () => void; disabled?: boolean }
/** Round icon buttons: Send / Receive / Swap / Buy. */
export function ActionButtonsRow({ actions, className }: { actions: QuickAction[]; className?: string }) {
  return (
    <div className={cx('tnu-actionrow', className)} role="group">
      {actions.map((a) => (
        <button key={a.label} type="button" className="tnu-actionrow__item" disabled={a.disabled} onClick={() => { haptic('light'); a.onClick(); }}>
          <span className="tnu-actionrow__circle"><Icon name={a.icon} size={24} /></span>
          <span className="tnu-actionrow__label">{a.label}</span>
        </button>
      ))}
    </div>
  );
}

export interface AssetRowProps { name: string; symbol?: string; icon?: ReactNode; amount: ReactNode; fiat?: ReactNode; change?: { value: string; positive: boolean }; onClick?: () => void }
export function AssetRow({ name, symbol, icon, amount, fiat, change, onClick }: AssetRowProps) {
  return (
    <Cell before={icon ?? <Avatar name={name} size={44} />} onClick={onClick}
      subtitle={<>{symbol}{change && <span className={cx('tnu-asset__chg', change.positive ? 'tnu-pos' : 'tnu-neg')}>{change.positive ? '+' : ''}{change.value}</span>}</>}
      after={<span className="tnu-asset__vals"><span className="tnu-asset__amount">{amount}</span>{fiat && <span className="tnu-asset__fiat">{fiat}</span>}</span>}>
      {name}
    </Cell>
  );
}

export interface TransactionRowProps { icon?: IconName; /** Avatar of the counterparty; replaces the round icon. */ avatar?: ReactNode; title: ReactNode; /** Type line under the title ("Incoming collectible"). */ subtitle?: ReactNode; date?: ReactNode; amount: ReactNode; positive?: boolean; status?: 'pending' | 'failed'; onClick?: () => void }
export function TransactionRow({ icon = 'send', avatar, title, subtitle, date, amount, positive, status, onClick }: TransactionRowProps) {
  return (
    <Cell before={avatar ?? <span className={cx('tnu-tx__icon', positive && 'tnu-tx__icon--in')}><Icon name={positive ? 'receive' : icon} size={20} /></span>} onClick={onClick}
      subtitle={<>{subtitle}{status && <span className={cx('tnu-tx__status', `tnu-tx__status--${status}`)}>{status}</span>}{date && <span className="tnu-tx__date">{date}</span>}</>}
      after={<span className={cx('tnu-tx__amount', positive && 'tnu-pos')}>{positive ? '+' : positive === false ? '\u2212' : ''}{amount}</span>}>
      {title}
    </Cell>
  );
}

/** Gradient balance card (blue to teal) with optional action buttons below it, as in Telegram Web A Money. */
export function BalanceCard({ label, amount, currency, fiat, actions, className }: { label?: ReactNode; amount: ReactNode; currency?: string; fiat?: ReactNode; actions?: ReactNode; className?: string }) {
  return (
    <div className={cx('tnu-bcard', className)}>
      <div className="tnu-bcard__card">
        {label && <p className="tnu-bcard__label">{label}</p>}
        <p className="tnu-bcard__amount"><span className="tnu-bcard__num">{amount}</span>{currency && <span className="tnu-bcard__cur">{currency}</span>}</p>
        {fiat && <p className="tnu-bcard__fiat">{fiat}</p>}
      </div>
      {actions && <div className="tnu-bcard__actions">{actions}</div>}
    </div>
  );
}

/** Highlighted row with a colored round icon and a chevron ("Earn ~15% per year"). */
export function EarnRow({ icon = 'bolt', title, subtitle, onClick }: { icon?: IconName; title: ReactNode; subtitle?: ReactNode; onClick?: () => void }) {
  return (
    <div className="tnu-earn">
      <Cell before={<span className="tnu-earn__icon"><Icon name={icon} size={22} /></span>} subtitle={subtitle} chevron onClick={onClick}>{title}</Cell>
    </div>
  );
}

export interface TopUpOption { id: string; title: ReactNode; price?: ReactNode; icon?: ReactNode; badge?: ReactNode }
/** Top-up amounts in a two-column grid of glass tiles. */
export function TopUpGrid({ options, value, onSelect, label, className }: { options: TopUpOption[]; value?: string; onSelect: (id: string) => void; label: string; className?: string }) {
  return (
    <div className={cx('tnu-topup', className)} role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.id} type="button" className="tnu-topup__item" aria-pressed={value === o.id} onClick={() => { haptic('light'); onSelect(o.id); }}>
          {o.badge && <span className="tnu-topup__badge">{o.badge}</span>}
          {o.icon && <span className="tnu-topup__icon">{o.icon}</span>}
          <span className="tnu-topup__title">{o.title}</span>
          {o.price && <span className="tnu-topup__price">{o.price}</span>}
        </button>
      ))}
    </div>
  );
}

/** Transaction details: hero (media, title, amount, fiat, note) and a label/value table. */
export function TransactionDetail({ media, title, amount, fiat, note, rows, className }: { media?: ReactNode; title?: ReactNode; amount: ReactNode; fiat?: ReactNode; note?: ReactNode; rows?: { label: ReactNode; value: ReactNode }[]; className?: string }) {
  return (
    <div className={cx('tnu-txd', className)}>
      {media && <div className="tnu-txd__media">{media}</div>}
      {title && <p className="tnu-txd__title">{title}</p>}
      <p className="tnu-txd__amount">{amount}</p>
      {fiat && <p className="tnu-txd__sub">{fiat}</p>}
      {note && <p className="tnu-txd__sub">{note}</p>}
      {rows && rows.length > 0 && <dl className="tnu-txd__rows">{rows.map((r, i) => <div key={i} className="tnu-txd__row"><dt>{r.label}</dt><dd>{r.value}</dd></div>)}</dl>}
    </div>
  );
}

export interface AmountInputProps {
  value: string; onChange: (v: string) => void; currency: string; currencies?: string[]; onCurrencyChange?: (c: string) => void;
  decimals?: number; max?: number; helper?: ReactNode; 'aria-label'?: string; autoFocus?: boolean;
}
/** Big centered numeric input (Wallet style). Sanitises to a decimal string. */
export function AmountInput({ value, onChange, currency, currencies, onCurrencyChange, decimals = 2, max, helper, autoFocus, ...a }: AmountInputProps) {
  const id = useId();
  const over = max !== undefined && Number(value) > max;
  const set = (raw: string) => {
    let v = raw.replace(',', '.').replace(/[^\d.]/g, '');
    const [i = '', ...rest] = v.split('.');
    v = rest.length ? `${i}.${rest.join('').slice(0, decimals)}` : i;
    if (v.length > 1 && v.startsWith('0') && v[1] !== '.') v = v.replace(/^0+/, '') || '0';
    onChange(v);
  };
  const len = Math.max(value.length, 1);
  const next = () => { if (!currencies?.length || !onCurrencyChange) return; haptic('selection'); onCurrencyChange(currencies[(currencies.indexOf(currency) + 1) % currencies.length]!); };
  return (
    <div className={cx('tnu-amount', over && 'tnu-amount--over')} data-len={len > 9 ? 'xl' : len > 6 ? 'l' : len > 3 ? 'm' : 's'}>
      <div className="tnu-amount__row">
        <input id={id} className="tnu-amount__input" inputMode="decimal" autoComplete="off" placeholder="0" value={value} autoFocus={autoFocus}
          aria-label={a['aria-label'] ?? 'Amount'} aria-invalid={over || undefined} onChange={(e) => set(e.target.value)} />
        {currencies?.length ? <button type="button" className="tnu-amount__cur tnu-amount__cur--btn" onClick={next} aria-label={`Currency ${currency}, tap to change`}>{currency}<Icon name="swap" size={14} /></button> : <span className="tnu-amount__cur">{currency}</span>}
      </div>
      {helper && <p className={cx('tnu-amount__helper', over && 'tnu-neg')} role={over ? 'alert' : undefined}>{helper}</p>}
    </div>
  );
}

export interface ConfirmScreenProps { title: ReactNode; amount: ReactNode; currency?: string; rows: { label: ReactNode; value: ReactNode }[]; confirmLabel?: string; onConfirm: () => void; loading?: boolean; onCancel?: () => void; cancelLabel?: string }
export function ConfirmScreen({ title, amount, currency, rows, confirmLabel = 'Confirm', onConfirm, loading, onCancel, cancelLabel = 'Cancel' }: ConfirmScreenProps) {
  return (
    <div className="tnu-confirm">
      <BalanceHeader label={title} amount={amount} currency={currency} />
      <List><Section>{rows.map((r, i) => <Cell key={i} after={<span className="tnu-confirm__val">{r.value}</span>}>{r.label}</Cell>)}</Section></List>
      <div className="tnu-confirm__actions">
        <Button size="l" stretched loading={loading} onClick={onConfirm}>{confirmLabel}</Button>
        {onCancel && <Button size="l" stretched variant="plain" onClick={onCancel}>{cancelLabel}</Button>}
      </div>
    </div>
  );
}

export interface ResultScreenProps { status: 'success' | 'error' | 'pending'; title: ReactNode; description?: ReactNode; /** Slot for a sticker / Lottie (see `telegram-native-ui/sticker`). Falls back to an icon. */ media?: ReactNode; primary?: ReactNode; secondary?: ReactNode }
export function ResultScreen({ status, title, description, media, primary, secondary }: ResultScreenProps) {
  const icon: IconName = status === 'success' ? 'check' : status === 'error' ? 'close' : 'bolt';
  return (
    <div className={cx('tnu-result', `tnu-result--${status}`)} role="status">
      <div className="tnu-result__media">{media ?? <span className="tnu-result__badge"><Icon name={icon} size={44} strokeWidth={2.6} /></span>}</div>
      <h1 className="tnu-result__title">{title}</h1>
      {description && <p className="tnu-result__desc">{description}</p>}
      <div className="tnu-result__actions">{primary}{secondary}</div>
    </div>
  );
}
