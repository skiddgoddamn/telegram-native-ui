import { Section, Cell, CellIcon, Switch } from '../../src';

const ROWS: [string, string, string, string, string][] = [
  ['Notifications', 'Sounds and badges', 'On', '#ff3b30', '🔔'],
  ['Privacy', 'Who can see you', '', '#8e8e93', '🔒'],
  ['Data and storage', '', '1.2 GB', '#34c759', '💾'],
  ['Language', '', 'English', '#007aff', '🌐'],
];

export function CellA() {
  return <div className="v"><Section header="Settings"><Cell before={<CellIcon name="bell" tone="red" />} subtitle="Sounds and badges" after="On" chevron>Notifications</Cell><Cell before={<CellIcon name="lock" tone="blue" />} subtitle="Who can see you" chevron>Privacy</Cell><Cell before={<CellIcon name="folder" tone="green" />} after="1.2 GB" chevron>Data and storage</Cell><Cell before={<CellIcon name="star" tone="blue" />} after="English" chevron>Language</Cell></Section></div>;
}
export function CellB() {
  return <div className="v"><div className="v-card">{ROWS.map(([t, sub, val, c, e]) => <div className="v-row" key={t} style={{ minHeight: 52 }}>
    <span className="v-ico" style={{ background: c }}>{e}</span><span className="t"><div>{t}</div>{sub && <div style={{ fontSize: 13, color: 'var(--tg-hint)' }}>{sub}</div>}</span><span className="val">{val}</span><span style={{ color: 'var(--tg-hint)', opacity: .6 }}>›</span></div>)}</div></div>;
}
export function CellC() {
  return <div className="v" style={{ padding: 0, background: 'var(--tg-section-bg)' }}>{ROWS.map(([t, sub, val, c, e]) => <div className="v-row" key={t} style={{ minHeight: 72, padding: '0 20px', gap: 20 }}>
    <span style={{ width: 40, height: 40, borderRadius: '50%', background: c + '33', display: 'grid', placeItems: 'center', fontSize: 20 }}>{e}</span><span className="t"><div style={{ fontSize: 16 }}>{t}</div><div style={{ fontSize: 14, color: 'var(--tg-hint)' }}>{sub || val || ' '}</div></span>{sub && val && <span className="v-blue" style={{ fontSize: 13 }}>{val}</span>}</div>)}</div>;
}

const body = (<><div className="v-row"><span className="t">Sound</span><Switch inline label="Sound" checked onChange={() => {}} /></div><div className="v-row"><span className="t">Vibration</span><span className="val">Default</span></div></>);
export function SectionA() {
  return <div className="v"><Section header="Alerts" footer="Choose how you are notified about new messages."><Cell after="On">Sound</Cell><Cell after="Default">Vibration</Cell></Section><Section header="Account" footer="Changes apply on all devices."><Cell chevron>Phone number</Cell><Cell chevron>Username</Cell></Section></div>;
}
export function SectionB() {
  return <div className="v"><div className="v-cap">Alerts</div><div className="v-card">{body}</div><div style={{ padding: '0 32px 18px', fontSize: 13, color: 'var(--tg-hint)' }}>Choose how you are notified about new messages.</div>
    <div className="v-cap">Account</div><div className="v-card"><div className="v-row"><span className="t">Phone number</span><span className="val">›</span></div><div className="v-row"><span className="t">Username</span><span className="val">›</span></div></div><div style={{ padding: '0 32px', fontSize: 13, color: 'var(--tg-hint)' }}>Changes apply on all devices.</div></div>;
}
export function SectionC() {
  const H = ({ children }: { children: string }) => <div style={{ padding: '18px 20px 6px', color: 'var(--tg-accent)', fontWeight: 600, fontSize: 14 }}>{children}</div>;
  return <div className="v" style={{ padding: 0, background: 'var(--tg-section-bg)' }}><H>Alerts</H><div className="v-row" style={{ minHeight: 56, padding: '0 20px' }}><span className="t">Sound</span><span className="val">On</span></div><div className="v-row" style={{ minHeight: 56, padding: '0 20px' }}><span className="t">Vibration</span><span className="val">Default</span></div>
    <div style={{ padding: '6px 20px 14px', fontSize: 13, color: 'var(--tg-hint)' }}>Choose how you are notified about new messages.</div><div style={{ height: 8, background: 'var(--tg-secondary-bg)' }} />
    <H>Account</H><div className="v-row" style={{ minHeight: 56, padding: '0 20px' }}><span className="t">Phone number</span></div><div className="v-row" style={{ minHeight: 56, padding: '0 20px' }}><span className="t">Username</span></div><div style={{ padding: '6px 20px', fontSize: 13, color: 'var(--tg-hint)' }}>Changes apply on all devices.</div></div>;
}
