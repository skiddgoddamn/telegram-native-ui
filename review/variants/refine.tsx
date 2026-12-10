import { useState, type ReactNode } from 'react';
import { Section, Cell, Placeholder, Button, Checkbox, DateField, Alert, Card, Spinner } from '../../src';
import * as L from './lists';
import * as O from './overlays';
import * as B from './batch2';

/* Refine batch: every variant uses the kit's own components and tokens (radii, cell height, type, colours, 1px gap separators). */
const Col = ({ children, cls }: { children: ReactNode; cls?: string }) => <div className={'v ' + (cls ?? '')} style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 18 }}>{children}</div>;

/* 1 section */
export const SecA = L.SectionA;
const Secs = ({ cls }: { cls: string }) => <div className={'v ' + cls}><Section header="Alerts" footer="Choose how you are notified about new messages."><Cell after="On">Sound</Cell><Cell after="Default">Vibration</Cell></Section><Section header="Account" footer="Changes apply on all devices."><Cell chevron>Phone number</Cell><Cell chevron>Username</Cell></Section></div>;
export const SecB = () => <Secs cls="rf-sec-b" />;
export const SecC = () => <Secs cls="rf-sec-c" />;

/* 2 empty */
export const EmpA = O.EmptyA;
const Mid = ({ children, cls }: { children: ReactNode; cls: string }) => <div className={'v ' + cls} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, boxSizing: 'border-box' }}>{children}</div>;
export const EmpB = () => <Mid cls="rf-emp-b"><Placeholder art={<span style={{ fontSize: 96, lineHeight: 1 }}>🪁</span>} title="No chats yet" description="Start a conversation and it will show up here." action={<Button size="l">Start messaging</Button>} /></Mid>;
export const EmpC = () => <Mid cls="rf-emp-c"><Placeholder icon="chat" title="No chats yet" description="Start a conversation and it will show up here." action={<Button>Start messaging</Button>} /></Mid>;

/* 3 checkbox */
export const ChkA = B.CheckA;
export function ChkB() {
  const [r, setR] = useState('b'); const [m, setM] = useState(['a']);
  const tog = (k: string) => setM(m.includes(k) ? m.filter((x) => x !== k) : [...m, k]);
  return <div className="v"><Section header="Who can see"><Cell selected={r === 'a'} onClick={() => setR('a')}>Everybody</Cell><Cell selected={r === 'b'} onClick={() => setR('b')}>My contacts</Cell><Cell selected={r === 'c'} onClick={() => setR('c')}>Nobody</Cell></Section>
    <div style={{ height: 18 }} /><Section header="Notify about"><Cell selected={m.includes('a')} onClick={() => tog('a')}>Messages</Cell><Cell selected={m.includes('b')} onClick={() => tog('b')}>Mentions</Cell></Section></div>;
}
export function ChkC() {
  const [m, setM] = useState({ a: true, b: false, c: true });
  const T = ({ k, t }: { k: 'a' | 'b' | 'c'; t: string }) => <Cell onClick={() => setM({ ...m, [k]: !m[k] })} after={<Checkbox checked={m[k]} onChange={(v) => setM({ ...m, [k]: v })} label={t} />}>{t}</Cell>;
  return <div className="v"><Section header="Notifications"><T k="a" t="Show previews" /><T k="b" t="Mute for 1 hour" /><T k="c" t="Group by topic" /></Section></div>;
}

/* 4 date */
export const DatA = B.DateA;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1)), YRS = ['2025', '2026', '2027'];
function Wheels() {
  const W = ({ items, i }: { items: string[]; i: number }) => <div style={{ flex: 1, textAlign: 'center', lineHeight: '34px', fontSize: 'var(--tnu-cell-title, 14px)' }}>{[-2, -1, 0, 1, 2].map((o) => <div key={o} style={{ opacity: o === 0 ? 1 : 0.45 - Math.abs(o) * 0.1, fontWeight: o === 0 ? 600 : 400 }}>{items[i + o] ?? '\u00a0'}</div>)}</div>;
  return <div style={{ position: 'relative', height: 170, display: 'flex', padding: '0 8px', overflow: 'hidden' }}><div style={{ position: 'absolute', left: 8, right: 8, top: 68, height: 34, borderRadius: 'var(--tnu-r-card)', background: 'var(--tnu-accent-soft)' }} /><W i={11} items={MON} /><W i={23} items={DAYS} /><W i={1} items={YRS} /></div>;
}
export const DatB = () => <div className="v"><Section header="Date"><div style={{ background: 'var(--tg-section-bg)' }}><Wheels /></div></Section></div>;
export function DatC() {
  const [open, setOpen] = useState(true);
  return <div className="v"><Section header="Reminder"><Cell after={<span style={{ color: open ? 'var(--tg-accent)' : undefined }}>24 Dec 2026</span>} onClick={() => setOpen(!open)}>Date</Cell>{open && <div><Wheels /></div>}</Section></div>;
}

/* 5 banner */
export const BanA = B.BannerA;
export const BanB = () => <Col><div style={{ display: 'flex', alignItems: 'stretch', gap: 12, padding: '8px 14px', background: 'var(--tg-section-bg)', borderRadius: 'var(--tnu-r-card)' }}><span style={{ width: 2, background: 'var(--tg-accent)', borderRadius: 1 }} /><div style={{ flex: 1 }}><div style={{ color: 'var(--tg-accent)', fontSize: 14, fontWeight: 600 }}>Pinned message</div><div style={{ fontSize: 14, color: 'var(--tg-hint)' }}>Release notes for 0.17</div></div><span style={{ color: 'var(--tg-hint)', alignSelf: 'center' }}>✕</span></div><Card title="Premium" subtitle="Unlock all features" onClick={() => {}} /></Col>;
export const BanC = () => <div className="v rf-ban-c" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 18 }}><Alert tone="info" title="Backup is ready">Your archive is ready to download.</Alert><Card title="Premium" subtitle="Unlock all features" onClick={() => {}} /></div>;

/* 6 main button */
const Bar = ({ children }: { children: ReactNode }) => <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, background: 'var(--tg-bottom-bar-bg)', padding: 12, display: 'flex', gap: 8, borderTop: '1px solid var(--tg-separator)' }}>{children}</div>;
const Body = () => <div style={{ padding: 16, color: 'var(--tg-hint)' }}>Checkout: 2 items, total 24.00 USD…</div>;
export const MbA = B.MainA;
export const MbB = () => <div className="v"><Body /><Bar><Button size="l" variant="tinted" style={{ flex: 1 }}>Cancel</Button><Button size="l" loading style={{ flex: 1 }}>Paying…</Button></Bar></div>;
export const MbC = () => <div className="v"><Body /><Bar><Button size="l" stretched style={{ flex: 2 }}>Pay 24.00 USD</Button><Button size="l" variant="plain" style={{ flex: 1 }}>Cancel</Button></Bar></div>;

/* 7 tooltip */
const Tip = ({ cls }: { cls: string }) => <div className={'v rf-tip-open ' + cls} style={{ display: 'grid', placeItems: 'center' }}><span className="tnu-tooltip" data-open><Button variant="tinted">Copy link</Button><span className="tnu-tooltip__bubble" role="tooltip">Link copied</span></span></div>;
export const TipA = () => <Tip cls="" />;
export const TipB = () => <Tip cls="rf-tip-b rf-tip-bc" />;
export const TipC = () => <Tip cls="rf-tip-bc" />;
void Spinner;
