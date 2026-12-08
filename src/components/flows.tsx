'use client';
import { useState, type ReactNode } from 'react';
import { MainButton } from '../hooks/buttons';
import { useStarsPayment, type InvoiceStatus } from '../hooks/device';
import { haptic } from '../hooks/webapp';
import { Icon, type IconName } from './icons';
import { Badge, Button, Placeholder } from './primitives';
import { cx } from './util';

export interface PaywallTier { id: string; title: string; stars: number; period?: string; perks?: string[]; badge?: string; savings?: string }
export interface PaywallProps {
  title: ReactNode; subtitle?: ReactNode; media?: ReactNode; tiers: PaywallTier[]; defaultTier?: string;
  /** Create an invoice link on your backend (Bot API createInvoiceLink, currency XTR) and return it. */
  getInvoiceLink: (tier: PaywallTier) => Promise<string>;
  onResult?: (status: InvoiceStatus, tier: PaywallTier) => void;
  /** Use Telegram's native main button for the CTA instead of an in-page button. */
  nativeButton?: boolean; ctaLabel?: (tier: PaywallTier) => string; legal?: ReactNode;
}
/** Stars price tiers + invoice flow via `useStarsPayment`. */
export function Paywall({ title, subtitle, media, tiers, defaultTier, getInvoiceLink, onResult, nativeButton, ctaLabel, legal }: PaywallProps) {
  const [selected, setSelected] = useState(defaultTier ?? tiers[0]?.id);
  const [busy, setBusy] = useState(false);
  const { pay } = useStarsPayment();
  const tier = tiers.find((t) => t.id === selected);
  const label = tier ? (ctaLabel?.(tier) ?? `Pay ${tier.stars} ★`) : '';
  const go = async () => {
    if (!tier || busy) return;
    setBusy(true);
    try { const status = await pay(await getInvoiceLink(tier)); haptic(status === 'paid' ? 'success' : 'error'); onResult?.(status, tier); }
    catch { onResult?.('failed', tier); }
    finally { setBusy(false); }
  };
  return (
    <div className="tnu-paywall">
      {media && <div className="tnu-paywall__media">{media}</div>}
      <h1 className="tnu-paywall__title">{title}</h1>
      {subtitle && <p className="tnu-paywall__sub">{subtitle}</p>}
      <div className="tnu-tiers" role="radiogroup" aria-label="Plan">
        {tiers.map((t) => (
          <button key={t.id} type="button" role="radio" aria-checked={t.id === selected} className="tnu-tier" onClick={() => { haptic('selection'); setSelected(t.id); }}>
            <span className="tnu-tier__radio" aria-hidden="true"><Icon name="check" size={14} strokeWidth={3} /></span>
            <span className="tnu-tier__main">
              <span className="tnu-tier__title">{t.title}{t.badge && <Badge tone="accent">{t.badge}</Badge>}</span>
              {t.perks?.length ? <span className="tnu-tier__perks">{t.perks.join(' · ')}</span> : null}
            </span>
            <span className="tnu-tier__price"><b>{t.stars} ★</b>{t.period && <small>{t.period}</small>}{t.savings && <small className="tnu-pos">{t.savings}</small>}</span>
          </button>
        ))}
      </div>
      {nativeButton ? <MainButton text={label} onClick={go} loading={busy} disabled={!tier} /> : <Button size="l" stretched loading={busy} disabled={!tier} onClick={go}>{label}</Button>}
      {legal && <p className="tnu-paywall__legal">{legal}</p>}
    </div>
  );
}

export interface OnboardingStep { title: ReactNode; description?: ReactNode; media?: ReactNode }
/** Pager with progress dots; the last step finishes. Swipe via scroll-snap, buttons for a11y. */
export function Onboarding({ steps, onFinish, nextLabel = 'Next', finishLabel = 'Get started', skipLabel = 'Skip', nativeButton }: { steps: OnboardingStep[]; onFinish: () => void; nextLabel?: string; finishLabel?: string; skipLabel?: string; nativeButton?: boolean }) {
  const [i, setI] = useState(0);
  const last = i === steps.length - 1;
  const step = steps[i]!;
  const next = () => (last ? onFinish() : (haptic('light'), setI(i + 1)));
  return (
    <div className="tnu-onb">
      <div className="tnu-onb__skip">{!last && <Button variant="plain" size="m" onClick={onFinish}>{skipLabel}</Button>}</div>
      <div className="tnu-onb__step" key={i} aria-live="polite">
        {step.media && <div className="tnu-onb__media">{step.media}</div>}
        <h1 className="tnu-onb__title">{step.title}</h1>
        {step.description && <p className="tnu-onb__desc">{step.description}</p>}
      </div>
      <div className="tnu-dots" role="tablist" aria-label="Progress">
        {steps.map((_, k) => <button key={k} type="button" role="tab" aria-selected={k === i} aria-label={`${k + 1} / ${steps.length}`} className="tnu-dots__dot" onClick={() => setI(k)} />)}
      </div>
      {nativeButton ? <MainButton text={last ? finishLabel : nextLabel} onClick={next} /> : <Button size="l" stretched onClick={next}>{last ? finishLabel : nextLabel}</Button>}
    </div>
  );
}

export function PermissionPrompt({ icon = 'fingerprint', title, description, allowLabel = 'Allow', skipLabel = 'Not now', onAllow, onSkip, loading }: { icon?: IconName; title: ReactNode; description?: ReactNode; allowLabel?: string; skipLabel?: string; onAllow: () => void; onSkip: () => void; loading?: boolean }) {
  return (
    <Placeholder icon={icon} title={title} description={description} className={cx('tnu-permission')}
      action={<><Button size="l" stretched loading={loading} onClick={onAllow}>{allowLabel}</Button><Button size="l" stretched variant="plain" onClick={onSkip}>{skipLabel}</Button></>} />
  );
}
