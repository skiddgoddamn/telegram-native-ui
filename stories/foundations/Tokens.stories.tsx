import { useLayoutEffect, useRef, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

const GROUPS: Record<string, string[]> = {
  'Telegram colors (--tg-*)': ['bg', 'text', 'hint', 'link', 'button', 'button-text', 'secondary-bg', 'header-bg', 'bottom-bar-bg', 'accent', 'section-bg', 'section-header', 'separator', 'subtitle', 'destructive'].map((n) => `--tg-${n}`),
  'Derived colors (--tnu-*)': ['--tnu-green', '--tnu-switch-on', '--tnu-pressed', '--tnu-icon', '--tnu-chevron', '--tnu-bubble-in', '--tnu-bubble-out', '--tnu-fill', '--tnu-fill-strong', '--tnu-accent-soft', '--tnu-toast-bg'],
  'Control heights': ['--tnu-h-ctl-s', '--tnu-h-ctl-m', '--tnu-h-ctl-l', '--tnu-h-cell', '--tnu-search-h', '--tnu-ctl-fill'],
  'Radii': ['--tnu-radius-xs', '--tnu-radius-sm', '--tnu-radius-ctl', '--tnu-radius-btn', '--tnu-radius-cell', '--tnu-radius-card', '--tnu-radius-sheet', '--tnu-radius-chip', '--tnu-radius-pill', '--tnu-radius-bubble'],
  'Typography': ['--tnu-font', '--tnu-fs-caption', '--tnu-fs-sub', '--tnu-fs-body', '--tnu-fs-title3', '--tnu-w-strong', '--tnu-msg-size', '--tnu-cell-px'],
};
const isColor = (n: string) => n.startsWith('--tg-') && !n.includes('safe') || /green|switch|pressed|icon|chevron|bubble-in|bubble-out|fill|soft|toast-bg|ctl-fill/.test(n);

function Scheme({ scheme, show }: { scheme: 'light' | 'dark'; show: (g: string) => boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [vals, setVals] = useState<Record<string, string>>({});
  useLayoutEffect(() => {
    const cs = getComputedStyle(ref.current!);
    setVals(Object.fromEntries(Object.values(GROUPS).flat().map((n) => [n, cs.getPropertyValue(n).trim()])));
  }, [scheme]);
  return (
    <div ref={ref} className="tnu-root" data-scheme={scheme} data-platform="web" style={{ padding: 16, flex: 1, minWidth: 300, border: '1px solid #8883', minHeight: 0 }}>
      <h3 style={{ margin: '0 0 8px' }}>{scheme}</h3>
      {Object.entries(GROUPS).filter(([g]) => show(g)).map(([g, names]) => (
        <section key={g}>
          <h4 style={{ margin: '14px 0 6px', color: 'var(--tg-hint)' }}>{g}</h4>
          {names.map((n) => (
            <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '3px 0', fontSize: 12 }}>
              {isColor(n) ? <span style={{ width: 22, height: 22, borderRadius: 6, background: `var(${n})`, border: '1px solid #8886', flex: 'none' }} /> : <span style={{ width: 22, flex: 'none' }} />}
              <code style={{ flex: 1 }}>{n}</code><code style={{ color: 'var(--tg-hint)', maxWidth: 190, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={vals[n]}>{vals[n]}</code>
            </div>
          ))}
        </section>
      ))}
    </div>
  );
}
const Page = ({ show }: { show: (g: string) => boolean }) => <div style={{ display: 'flex', gap: 0, flexWrap: 'wrap' }}><Scheme scheme="light" show={show} /><Scheme scheme="dark" show={show} /></div>;

const meta = { title: 'Foundations/Tokens', tags: ['autodocs'], parameters: { ownRoot: true, docs: { description: { component: 'Every design token the kit exposes as a CSS variable, with its live computed value in light and dark. Telegram `themeParams` overwrite the `--tg-*` values at runtime; all `--tnu-*` colors are derived from them.' } } } } satisfies Meta;
export default meta;
type S = StoryObj<typeof meta>;
export const AllTokens: S = { render: () => <Page show={() => true} /> };
export const Colors: S = { render: () => <Page show={(g) => g.includes('colors')} /> };
export const Radii: S = { render: () => <Page show={(g) => g === 'Radii'} /> };
export const Typography: S = {
  render: () => <Page show={(g) => g === 'Typography'} />,
  parameters: { docs: { description: { story: 'Base text size follows the platform: iOS 17px, Android 16px, web 16px, Telegram Desktop 14px (`--tnu-font-size`). Override with `AppRoot theme={{ "--tnu-font-size": "15px" }}`.' } } },
};
export const ControlSizes: S = { render: () => <Page show={(g) => g.startsWith('Control')} /> };
