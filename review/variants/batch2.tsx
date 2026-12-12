import { useState, type CSSProperties, type ReactNode } from 'react';
import { Checkbox, Slider, ProgressBar, Spinner, SkeletonList, ChipGroup, SearchField, Menu, DateField, Card, Alert, Button, Tooltip, Stepper, Cell, Section, Icon } from '../../src';

/* Reference values: Telegram Web K (tweb, src/scss/...) unless noted; see .scratch/tnui-review/DECISIONS.md. Re-implemented, not copied. */
const hint = 'var(--tg-hint)', acc = 'var(--tg-accent)', card = 'var(--tg-section-bg)', sep = 'var(--tg-separator)';
const Col = ({ children, pad = 16 }: { children: ReactNode; pad?: number }) => <div className="v" style={{ padding: pad, display: 'flex', flexDirection: 'column', gap: 18 }}>{children}</div>;
const Cap = ({ children }: { children: ReactNode }) => <div className="v-h" style={{ padding: '0 0 2px' }}>{children}</div>;

/* ---------- 1 checkbox / radio ---------- */
export function CheckA() {
  const [a, setA] = useState(true), [b, setB] = useState(false), [r, setR] = useState('x');
  return <Col><Section header="Checkbox"><Checkbox checked={a} onChange={setA} label="Show previews" showLabel /><Checkbox checked={b} onChange={setB} label="Mute for 1 hour" showLabel /></Section><Section header="Radio"><Checkbox type="radio" checked={r === 'x'} onChange={() => setR('x')} label="Everybody" showLabel /><Checkbox type="radio" checked={r === 'y'} onChange={() => setR('y')} label="My contacts" showLabel /></Section></Col>;
}
export function CheckB() {
  const [s, setS] = useState({ a: true, b: false, c: true });
  const Box = ({ k, t }: { k: 'a' | 'b' | 'c'; t: string }) => { const on = s[k]; return <label style={{ display: 'flex', alignItems: 'center', gap: 20, height: 48, padding: '0 16px', cursor: 'pointer' }} onClick={() => setS({ ...s, [k]: !on })}>
    <span style={{ width: 20, height: 20, borderRadius: 5, border: `2px solid ${on ? acc : '#8d969c'}`, background: on ? acc : 'transparent', display: 'grid', placeItems: 'center', transition: 'background .2s .05s ease-in-out,border-color .2s ease-in-out' }}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="16" strokeDashoffset={on ? 0 : 16} style={{ transition: 'stroke-dashoffset .1s ease-in-out' }}><path d="M2.5 7.5l3 3 6-7" /></svg></span>{t}</label>; };
  return <Col pad={0}><div className="v-card" style={{ margin: 16, borderRadius: 16 }}><Box k="a" t="Show previews" /><Box k="b" t="Mute for 1 hour" /><Box k="c" t="Group by topic" /></div><div style={{ padding: '0 32px', fontSize: 13, color: hint }}>Square 20px box, 5px radius, 2px #8d969c border, fill scales in 0.2s.</div></Col>;
}
export function CheckC() {
  const [s, setS] = useState('b');
  const R = ({ k, t }: { k: string; t: string }) => <div className="v-row" style={{ minHeight: 44, cursor: 'pointer' }} onClick={() => setS(k)}><span style={{ flex: 1 }}>{t}</span>{s === k && <span style={{ color: acc, fontSize: 20, fontWeight: 600 }}>✓</span>}</div>;
  const [on, setOn] = useState(true);
  return <Col pad={0}><div className="v-cap" style={{ paddingTop: 16 }}>Who can see</div><div className="v-card"><R k="a" t="Everybody" /><R k="b" t="My contacts" /><R k="c" t="Nobody" /></div>
    <div className="v-card"><div className="v-row" style={{ minHeight: 44 }} onClick={() => setOn(!on)}><span style={{ width: 22, height: 22, borderRadius: '50%', border: on ? 'none' : '1.5px solid #c4c4c8', background: on ? acc : 'none', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 14 }}>{on && '✓'}</span><span className="t">Round iOS selection</span></div></div></Col>;
}

/* ---------- 2 slider ---------- */
export function SliderA() { const [v, setV] = useState(40); return <Col><Slider label="Volume" value={v} onChange={setV} /><Slider label="Auto-delete (days)" value={7} onChange={() => {}} min={1} max={30} /></Col>; }
export function SliderB() {
  const [v, setV] = useState(55);
  return <Col><div><div style={{ display: 'flex', justifyContent: 'space-between' }}><span>Volume</span><span style={{ color: acc }}>{v}%</span></div>
    <div style={{ position: 'relative', height: 28, display: 'grid', alignItems: 'center' }}><div style={{ height: 5, borderRadius: 3, background: 'color-mix(in srgb,var(--tg-hint) 30%,transparent)' }}><div style={{ width: v + '%', height: '100%', borderRadius: 3, background: acc }} /></div>
      <input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} style={{ position: 'absolute', inset: 0, width: '100%', opacity: 0, cursor: 'pointer' }} aria-label="Volume" />
      <span style={{ position: 'absolute', left: `calc(${v}% - ${v * 0.14}px - 1px)`, width: 14, height: 14, borderRadius: '50%', background: acc, pointerEvents: 'none' }} /></div></div></Col>;
}
export function SliderC() {
  const [v, setV] = useState(55);
  return <Col><div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><span style={{ color: hint }}>🔈</span><div style={{ position: 'relative', flex: 1, height: 32, display: 'grid', alignItems: 'center' }}><div style={{ height: 4, borderRadius: 2, background: 'color-mix(in srgb,var(--tg-hint) 30%,transparent)' }}><div style={{ width: v + '%', height: '100%', borderRadius: 2, background: acc }} /></div>
    <input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} style={{ position: 'absolute', inset: 0, width: '100%', opacity: 0 }} aria-label="Volume" />
    <span style={{ position: 'absolute', left: `calc(${v}% - ${v * 0.28}px)`, width: 28, height: 28, borderRadius: '50%', background: '#fff', boxShadow: '0 2px 6px #0004,0 0 0 .5px #0002', pointerEvents: 'none' }} /></div><span style={{ color: hint }}>🔊</span></div></Col>;
}

/* ---------- 3 progress / loader ---------- */
const Arc = ({ size = 40, w = 3, c = acc }: { size?: number; w?: number; c?: string }) => <svg className="tw-spin" style={{ width: size, height: size }} viewBox="0 0 50 50"><circle cx="25" cy="25" r="20" fill="none" stroke={c} strokeWidth={w * 50 / size * 1.1} strokeLinecap="round" strokeDasharray="94 125" /></svg>;
export function ProgA() { return <Col><ProgressBar label="Uploading" value={62} showValue /><ProgressBar label="Preparing" /><div style={{ display: 'flex', gap: 24 }}><Spinner size={24} /><Spinner size={40} /></div></Col>; }
export function ProgB() {
  return <Col><div><div style={{ height: 5, borderRadius: 3, background: 'color-mix(in srgb,var(--tg-hint) 30%,transparent)' }}><div style={{ width: '62%', height: '100%', borderRadius: 3, background: acc }} /></div><div style={{ fontSize: 13, color: hint, marginTop: 6 }}>Uploading 62%</div></div>
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}><Arc size={54} /><Arc size={28} /><span style={{ fontSize: 13, color: hint }}>75% arc, 3px round stroke, 1s linear</span></div></Col>;
}
export function ProgC() {
  const ring = (p: number) => <svg width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="24" fill="none" stroke="color-mix(in srgb,var(--tg-hint) 25%,transparent)" strokeWidth="4" /><circle cx="28" cy="28" r="24" fill="none" stroke={acc} strokeWidth="4" strokeLinecap="round" strokeDasharray={`${p * 1.508} 151`} transform="rotate(-90 28 28)" /><text x="28" y="33" textAnchor="middle" fontSize="14" fill="currentColor">{p}%</text></svg>;
  return <Col><div style={{ height: 4, background: 'color-mix(in srgb,var(--tg-hint) 25%,transparent)', overflow: 'hidden', position: 'relative' }}><div style={{ position: 'absolute', inset: 0, width: '40%', background: acc, animation: 'rv-wave 1.4s ease-in-out infinite' }} /></div>
    <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>{ring(62)}{ring(15)}<Arc size={32} w={4} /></div><div style={{ fontSize: 13, color: hint }}>Material: 4px bar and ring with percent.</div></Col>;
}

export function ProgIos() {
  const Ring = ({ d = 22 }: { d?: number }) => <svg className="tw-spin" style={{ width: d, height: d, animationDuration: '1.2s' }} viewBox="0 0 22 22"><path d="M21 11a10 10 0 1 1-4.9-8.6" fill="none" stroke={acc} strokeWidth="2" strokeLinecap="round" transform="rotate(30 11 11)" /></svg>;
  return <Col><div style={{ height: 2, borderRadius: 1, background: 'color-mix(in srgb,var(--tg-hint) 25%,transparent)' }}><div style={{ width: '62%', height: '100%', background: acc, borderRadius: 1 }} /></div><div style={{ display: 'flex', gap: 24, alignItems: 'center' }}><Ring /><Ring d={37} /><span style={{ fontSize: 13, color: hint }}>22px ring, 2px line, 30deg cutout</span></div></Col>;
}
export function SkelIos() {
  const R = ({ i }: { i: number }) => <div style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '10px 16px', position: 'relative' }}><div className="sk-b" style={{ width: 54, height: 54, borderRadius: '50%' }} /><div style={{ flex: 1, display: 'grid', gap: 9 }}><div className="sk-b" style={{ height: 14, width: `${50 + (i % 3) * 8}%` }} /><div className="sk-b" style={{ height: 12, width: '80%' }} /></div>{i > 0 && <i style={{ position: 'absolute', top: 0, left: 82, right: 0, height: .5, background: sep }} />}</div>;
  return <div className="v" style={{ padding: 0, background: card }}>{[0, 1, 2, 3, 4, 5].map((i) => <R key={i} i={i} />)}</div>;
}
export function ChipsIos() {
  const [s, setS] = useState('a');
  return <Col pad={0}><div style={{ display: 'flex', gap: 20, padding: '10px 16px 0', background: card, borderBottom: `.5px solid ${sep}`, overflowX: 'auto' }}>{[['a', 'All', 0], ['b', 'Personal', 3], ['c', 'Work', 12], ['d', 'Bots', 0]].map(([k, t, n]) => <button key={k as string} onClick={() => setS(k as string)} style={{ border: 0, background: 'none', padding: '0 0 8px', fontSize: 15, fontWeight: 500, color: s === k ? acc : hint, borderBottom: `2.5px solid ${s === k ? acc : 'transparent'}`, display: 'inline-flex', gap: 6, whiteSpace: 'nowrap' }}>{t}{!!n && <span style={{ background: s === k ? acc : hint, color: '#fff', borderRadius: 9, fontSize: 12, padding: '0 6px', lineHeight: '18px' }}>{n}</span>}</button>)}</div></Col>;
}

/* ---------- 4 skeleton ---------- */
const Row = ({ cls }: { cls: string }) => <div style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '8px 16px' }}><div className={cls} style={{ width: 48, height: 48, borderRadius: '50%' }} /><div style={{ flex: 1, display: 'grid', gap: 8 }}><div className={cls} style={{ height: 14, width: '55%' }} /><div className={cls} style={{ height: 12, width: '85%' }} /></div></div>;
export function SkelA() { return <div className="v" style={{ padding: 0 }}><SkeletonList rows={6} /></div>; }
export function SkelB() { return <div className="v" style={{ padding: 0 }}>{[0, 1, 2, 3, 4, 5].map((i) => <Row key={i} cls="sk-b" />)}</div>; }
export function SkelC() { return <div className="v" style={{ padding: 0 }}>{[0, 1, 2, 3, 4, 5].map((i) => <Row key={i} cls="sk-p" />)}</div>; }

/* ---------- 5 chips / tags ---------- */
export function ChipsA() { const [v, setV] = useState<string[]>(['a']); return <Col><ChipGroup label="Filters" multiple value={v} onChange={setV} options={[{ value: 'a', label: 'All', count: 12 }, { value: 'b', label: 'Unread', count: 3 }, { value: 'c', label: 'Groups' }, { value: 'd', label: 'Bots' }]} /></Col>; }
export function ChipsB() {
  const [s, setS] = useState('a');
  return <Col pad={0}><div style={{ height: 40, display: 'flex', gap: 3, padding: '0 8px', overflowX: 'auto', alignItems: 'center', background: card }}>{[['a', 'All', 12], ['b', 'Unread', 3], ['c', 'Groups', 0], ['d', 'Bots', 0], ['e', 'Channels', 0]].map(([k, t, n]) => <button key={k as string} onClick={() => setS(k as string)} style={{ padding: '4.5px 12px', borderRadius: 9999, fontSize: 14, lineHeight: '19px', display: 'inline-flex', gap: 4, border: 0, background: s === k ? 'color-mix(in srgb,var(--tg-accent) 14%,transparent)' : 'transparent', color: s === k ? acc : hint, whiteSpace: 'nowrap', transition: 'background .2s ease-in-out' }}>{t}{!!n && <span style={{ color: acc }}>{n}</span>}</button>)}</div>
    <div style={{ padding: 16, fontSize: 13, color: hint }}>Folder-bar pills: 40px bar, 4.5/12 padding, 14/19, 9999 radius (chipTabs).</div></Col>;
}
export function ChipsC() {
  const [on, setOn] = useState<string[]>(['Python']);
  const T = ['Python', 'Design', 'Music', 'Travel', 'Sport', 'Cooking'];
  return <Col><Cap>Interests</Cap><div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{T.map((t) => { const s = on.includes(t); return <button key={t} onClick={() => setOn(s ? on.filter((x) => x !== t) : [...on, t])} style={{ height: 32, padding: s ? '0 12px 0 8px' : '0 12px', borderRadius: 8, border: `1px solid ${s ? 'transparent' : sep}`, background: s ? 'color-mix(in srgb,var(--tg-accent) 16%,transparent)' : 'transparent', color: 'inherit', fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 6 }}>{s && <span style={{ color: acc }}>✓</span>}{t}</button>; })}</div></Col>;
}

/* ---------- 6 search ---------- */
export function SearchA() { const [v, setV] = useState(''); return <Col><SearchField value={v} onChange={setV} /></Col>; }
export function SearchB() {
  const [v, setV] = useState(''); const [f, setF] = useState(false);
  return <Col><div style={{ position: 'relative' }}><span style={{ position: 'absolute', left: 16, top: 12, color: hint }}>🔍</span>
    <input value={v} onChange={(e) => setV(e.target.value)} onFocus={() => setF(true)} onBlur={() => setF(false)} placeholder="Search" style={{ width: '100%', boxSizing: 'border-box', height: 44, borderRadius: 22, border: `1px solid ${f ? acc : sep}`, background: card, color: 'inherit', padding: '0 44px', fontSize: 16, outline: 'none', transition: 'border-color .2s ease-in-out' }} /></div></Col>;
}
export function SearchC() {
  const [v, setV] = useState(''); const [f, setF] = useState(false);
  return <Col><div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><div style={{ position: 'relative', flex: 1 }}><span style={{ position: 'absolute', left: 8, top: 8, color: hint, fontSize: 14 }}>🔍</span>
    <input value={v} onChange={(e) => setV(e.target.value)} onFocus={() => setF(true)} onBlur={() => setF(false)} placeholder="Search" style={{ width: '100%', boxSizing: 'border-box', height: 36, borderRadius: 10.5, border: 0, background: 'color-mix(in srgb,var(--tg-hint) 18%,transparent)', color: 'inherit', padding: '0 8px 0 30px', fontSize: 17, outline: 'none' }} /></div>{(f || v) && <button onMouseDown={(e) => e.preventDefault()} onClick={() => setV('')} style={{ border: 0, background: 'none', color: acc, fontSize: 17 }}>Cancel</button>}</div></Col>;
}

/* ---------- 7 context menu ---------- */
export function MenuA() { return <Col><Menu defaultOpen label="Actions" trigger={(p) => <Button variant="tinted" {...p}>Message actions</Button>} items={[{ label: 'Reply', onSelect: () => {} }, { label: 'Copy', onSelect: () => {} }, { label: 'Delete', destructive: true, onSelect: () => {} }] as never} /></Col>; }
const mi = (t: string, i: string, red?: boolean): ReactNode => <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 16, height: 40, padding: '0 16px 0 14px', color: red ? 'var(--tg-destructive)' : 'inherit', fontSize: 16 }}><span style={{ width: 22, textAlign: 'center' }}>{i}</span>{t}</div>;
export function MenuB() {
  return <Col><div style={{ alignSelf: 'flex-start', marginTop: 12, minWidth: 180, padding: '4px 0', borderRadius: 16, background: 'color-mix(in srgb,var(--tg-section-bg) 88%,transparent)', backdropFilter: 'blur(20px)', boxShadow: '0 0 10px #0003' }}>{mi('Reply', '↩')}{mi('Copy', '⧉')}{mi('Pin', '📌')}{mi('Delete', '🗑', true)}</div><div style={{ fontSize: 13, color: hint }}>Web K: icon left, radius 16, 4px padding, 180px min.</div></Col>;
}
export function MenuC() {
  const it = (t: string, i: string, red?: boolean, last?: boolean) => <div key={t} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 44, padding: '0 16px', color: red ? 'var(--tg-destructive)' : 'inherit', fontSize: 17, borderBottom: last ? 0 : `.5px solid ${sep}` }}>{t}<span>{i}</span></div>;
  return <Col><div style={{ marginTop: 12, width: 250, borderRadius: 14, background: 'color-mix(in srgb,var(--tg-section-bg) 85%,transparent)', backdropFilter: 'blur(30px)', boxShadow: '0 8px 40px #0003', overflow: 'hidden' }}>{it('Reply', '↩')}{it('Copy', '⧉')}{it('Forward', '➦')}{it('Delete', '🗑', true, true)}</div></Col>;
}

/* ---------- 8 date / time ---------- */
export function DateA() { const [v, setV] = useState('2026-12-24'); return <Col><DateField label="Date" value={v} onChange={setV as never} /></Col>; }
const DAYS = Array.from({ length: 31 }, (_, i) => i + 1);
export function DateB() {
  const [d, setD] = useState(24);
  return <div className="v" style={{ padding: 0 }}><div style={{ margin: 12, background: card, borderRadius: 16, padding: '12px 16px' }}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20, fontWeight: 500, marginBottom: 8 }}><span>December 2026</span><span style={{ color: hint }}>‹ ›</span></div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', rowGap: 4, textAlign: 'center', fontSize: 14, color: hint }}>{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((x, i) => <span key={i}>{x}</span>)}</div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', rowGap: 4, textAlign: 'center', fontSize: 16 }}>{[0, 1, 2].map((i) => <span key={'e' + i} />)}{DAYS.map((n) => <button key={n} onClick={() => setD(n)} style={{ height: 36, width: 36, margin: '0 auto', borderRadius: '50%', border: 0, background: d === n ? acc : 'none', color: d === n ? '#fff' : 'inherit' }}>{n}</button>)}</div>
    <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 8 }}><button style={{ border: 0, background: 'none', color: acc, height: 40, padding: '0 16px', fontWeight: 500 }}>CANCEL</button><button style={{ border: 0, background: 'none', color: acc, height: 40, padding: '0 16px', fontWeight: 500 }}>SAVE</button></div></div></div>;
}
export function DateC() {
  const Wheel = ({ items, i }: { items: string[]; i: number }) => <div style={{ flex: 1, textAlign: 'center', lineHeight: '34px', fontSize: 21 }}>{[-2, -1, 0, 1, 2].map((o) => <div key={o} style={{ opacity: o === 0 ? 1 : 0.4 - Math.abs(o) * 0.1, transform: `scale(${1 - Math.abs(o) * 0.05})` }}>{items[i + o] ?? ' '}</div>)}</div>;
  return <Col><div style={{ position: 'relative', height: 170, display: 'flex', background: card, borderRadius: 14, padding: '0 8px', overflow: 'hidden' }}><div style={{ position: 'absolute', left: 8, right: 8, top: 68, height: 34, borderRadius: 9, background: 'color-mix(in srgb,var(--tg-hint) 18%,transparent)' }} />
    <Wheel i={11} items={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']} /><Wheel i={23} items={DAYS.map(String)} /><Wheel i={1} items={['2025', '2026', '2027']} /></div></Col>;
}

/* ---------- 9 card / banner ---------- */
export function BannerA() { return <Col><Alert tone="info" title="Backup is ready">Your archive is ready to download.</Alert><Card title="Premium" subtitle="Unlock all features" onClick={() => {}} /></Col>; }
export function BannerB() {
  return <Col pad={0}><div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '6px 16px', background: card, borderBottom: `1px solid ${sep}`, minHeight: 52 }}><span style={{ width: 2, alignSelf: 'stretch', margin: '4px 0', background: acc, borderRadius: 1 }} /><div style={{ flex: 1 }}><div style={{ color: acc, fontSize: 14, fontWeight: 500 }}>Pinned message</div><div style={{ fontSize: 14, color: hint, lineHeight: '20px' }}>Release notes for 0.17</div></div><span style={{ color: hint }}>✕</span></div>
    <div style={{ margin: 16, padding: 16, background: card, borderRadius: 16, display: 'flex', gap: 12 }}><span style={{ fontSize: 28 }}>⭐</span><div><b>Get Premium</b><div style={{ fontSize: 14, color: hint }}>Faster downloads and more.</div></div></div></Col>;
}
export function BannerC() {
  return <Col><div style={{ background: `linear-gradient(135deg,${acc},#7a5cff)`, color: '#fff', borderRadius: 24, padding: 20 }}><div style={{ fontSize: 13, opacity: .85 }}>NEW</div><div style={{ fontSize: 22, fontWeight: 700, margin: '4px 0 12px' }}>Telegram Premium</div><button style={{ border: 0, background: '#fff', color: '#4a3fd8', height: 36, padding: '0 18px', borderRadius: 18, fontWeight: 600 }}>Try free</button></div>
    <div style={{ display: 'flex', gap: 12, alignItems: 'center', background: card, borderRadius: 14, padding: 12, boxShadow: '0 2px 12px #0002' }}><span style={{ fontSize: 22 }}>🔔</span><div style={{ flex: 1 }}><b>Notifications are off</b><div style={{ fontSize: 13, color: hint }}>Turn on to hear about replies.</div></div><button style={{ border: 0, background: 'none', color: acc, fontWeight: 600 }}>Enable</button></div></Col>;
}

/* ---------- 10 bottom main button ---------- */
const Bar = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, background: 'var(--tg-bottom-bar-bg)', padding: 12, display: 'flex', gap: 8, borderTop: `.5px solid ${sep}`, ...style }}>{children}</div>;
const Body = () => <div style={{ padding: 16, color: hint }}>Checkout: 2 items, total 24.00 USD…</div>;
export function MainA() { return <div className="v"><Body /><Bar><Button size="l" stretched>Pay 24.00 USD</Button></Bar></div>; }
export function MainB() {
  const b: CSSProperties = { width: '100%', height: 50, border: 0, borderRadius: 12, fontSize: 17, fontWeight: 600 };
  return <div className="v"><Body /><Bar style={{ flexDirection: 'column', paddingBottom: 20 }}><button style={{ ...b, background: 'var(--tg-button)', color: 'var(--tg-button-text)' }}>Pay 24.00 USD</button><button style={{ ...b, background: 'transparent', color: acc, height: 44, fontWeight: 500 }}>Add promo code</button></Bar></div>;
}
export function MainC() {
  const b: CSSProperties = { flex: 1, height: 48, border: 0, borderRadius: 24, fontSize: 15, fontWeight: 600, letterSpacing: .3 };
  return <div className="v"><Body /><Bar style={{ padding: '12px 16px' }}><button style={{ ...b, background: 'color-mix(in srgb,var(--tg-accent) 14%,transparent)', color: acc }}>Cancel</button><button style={{ ...b, background: 'var(--tg-button)', color: 'var(--tg-button-text)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}><Arc size={18} w={2} c="#fff" /> Paying…</button></Bar></div>;
}

/* ---------- 11 tooltip / popover ---------- */
export function TipA() { return <Col><Tooltip text="Copy link" placement="bottom"><Button variant="tinted">Hover or focus me</Button></Tooltip></Col>; }
export function TipB() {
  return <Col><div style={{ alignSelf: 'center', marginTop: 24, position: 'relative' }}><div style={{ padding: '9px 16px', borderRadius: 15, background: 'rgba(29,29,29,.74)', backdropFilter: 'blur(20px)', color: '#fff', fontSize: 15, lineHeight: '20px', boxShadow: '0 2px 16px #0004' }}>Link copied to clipboard</div>
    <svg width="19" height="8" viewBox="0 0 19 8" style={{ position: 'absolute', left: '50%', marginLeft: -9, top: '100%' }}><path d="M0 0h19l-7 6.2a4 4 0 0 1-5 0z" fill="rgba(29,29,29,.74)" /></svg></div><Button variant="tinted" style={{ alignSelf: 'center', marginTop: 20 }}>Copy link</Button></Col>;
}
export function TipC() {
  return <Col><div style={{ alignSelf: 'center', marginTop: 24, position: 'relative', width: 240, background: card, borderRadius: 13, padding: 14, boxShadow: '0 8px 30px #0003' }}><b>Tip</b><div style={{ fontSize: 14, color: hint, marginTop: 2 }}>Hold a message to see more actions.</div><span style={{ position: 'absolute', left: '50%', top: '100%', marginLeft: -8, borderLeft: '8px solid transparent', borderRight: '8px solid transparent', borderTop: `8px solid ${card}` }} /></div>
    <div style={{ alignSelf: 'center', marginTop: 40, background: '#616161', color: '#fff', fontSize: 12, padding: '4px 8px', borderRadius: 4 }}>Android plain tooltip</div></Col>;
}

/* ---------- 12 stepper ---------- */
export function StepA() { const [n, setN] = useState(2); return <Col><Stepper label="Quantity" value={n} onChange={setN} min={1} max={9} /></Col>; }
export function StepB() {
  const [n, setN] = useState(2);
  return <Col><div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><span>Quantity</span><div style={{ display: 'flex', height: 32, borderRadius: 8, background: 'color-mix(in srgb,var(--tg-hint) 20%,transparent)', overflow: 'hidden' }}><button aria-label="Decrease" onClick={() => setN(Math.max(1, n - 1))} style={{ width: 47, border: 0, background: 'none', color: 'inherit', fontSize: 20 }}>−</button><i style={{ width: 1, margin: '7px 0', background: sep }} /><button aria-label="Increase" onClick={() => setN(Math.min(9, n + 1))} style={{ width: 47, border: 0, background: 'none', color: 'inherit', fontSize: 20 }}>+</button></div></div><div style={{ color: hint }}>Value: {n}</div></Col>;
}
export function StepC() {
  const [n, setN] = useState(2);
  const b: CSSProperties = { width: 36, height: 36, borderRadius: '50%', border: `1px solid ${sep}`, background: 'none', color: acc, fontSize: 20 };
  return <Col><div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><span>Quantity</span><div style={{ display: 'flex', alignItems: 'center', gap: 14 }}><button aria-label="Decrease" style={b} onClick={() => setN(Math.max(1, n - 1))}>−</button><b style={{ minWidth: 20, textAlign: 'center', fontSize: 18 }}>{n}</b><button aria-label="Increase" style={b} onClick={() => setN(Math.min(9, n + 1))}>+</button></div></div><Cell after={`${n * 12}.00`}>Subtotal</Cell></Col>;
}
void Icon;
