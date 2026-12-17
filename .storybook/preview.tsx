import type { Preview } from '@storybook/react-vite';
import { Fragment, useEffect, useState } from 'react';

import '../src/tokens.css';
import '../src/styles.css';
import '../src/cabinet.css';
import { AppRoot } from '../src';
import { mockTelegramEnv, type MockWebApp } from '../src/hooks/mock';

const SAFE = { ios: { top: 47, bottom: 34 }, android: { top: 24, bottom: 0 }, tdesktop: { top: 0, bottom: 0 }, web: { top: 0, bottom: 0 } } as const;
type P = keyof typeof SAFE;
let installedKey = '';

/** Telegram host: installs the mock `window.Telegram.WebApp`. Web host: removes it, as in a plain browser. Done during render, before AppRoot's effects run. */
function setupHost(host: string, platform: P, scheme: 'light' | 'dark') {
  const key = `${host}|${platform}|${scheme}`;
  if (key === installedKey) return;
  installedKey = key;
  const w = window as unknown as { Telegram?: unknown };
  if (host !== 'telegram') delete w.Telegram;
  else mockTelegramEnv({ platform, colorScheme: scheme, initData: 'query_id=storybook', safeArea: SAFE[platform] });
}

/** Draws what Telegram itself would: native Back button on top, MainButton/SecondaryButton at the bottom. Polls the mock, which has no UI. */
function NativeBars() {
  const [, tick] = useState(0);
  useEffect(() => { const t = setInterval(() => tick((n) => n + 1), 150); return () => clearInterval(t); }, []);
  const app = (window as unknown as { Telegram?: { WebApp: MockWebApp } }).Telegram?.WebApp;
  if (!app) return null;
  const bar = { position: 'fixed', left: 0, right: 0, zIndex: 2147483000, display: 'flex', gap: 8, padding: 8, background: 'var(--tg-bottom-bar-bg)', color: 'var(--tg-text)', font: '14px system-ui' } as const;
  const btn = (b: typeof app.MainButton, click: () => void) => b.isVisible && (
    <button type="button" onClick={click} style={{ flex: 1, height: 44, border: 0, borderRadius: 10, background: b.color, color: b.textColor, opacity: b.isActive ? 1 : 0.5, font: '600 15px system-ui', cursor: 'pointer' }}>{b.isProgressVisible ? '...' : b.text}</button>
  );
  return (
    <>
      {app.BackButton.isVisible && <div style={{ ...bar, top: 0 }}><button type="button" onClick={() => app.__backClick()} style={{ border: 0, background: 'none', color: 'var(--tg-accent)', font: '15px system-ui', cursor: 'pointer' }}>&lsaquo; Back</button><span style={{ opacity: 0.5 }}>Telegram native bar</span></div>}
      {(app.MainButton.isVisible || app.SecondaryButton.isVisible) && <div style={{ ...bar, bottom: 0 }}>{btn(app.SecondaryButton, () => (app.SecondaryButton as unknown as { __click(): void }).__click())}{btn(app.MainButton, () => (app.MainButton as unknown as { __click(): void }).__click())}</div>}
    </>
  );
}

const preview: Preview = {
  tags: ['autodocs'],
  globalTypes: {
    host: { description: 'Host environment', toolbar: { icon: 'globe', title: 'Host', items: [{ value: 'telegram', title: 'Telegram (mock)' }, { value: 'web', title: 'Web (no window.Telegram)' }, { value: 'platform', title: 'Kit palette (platform class only, used by tests)' }], dynamicTitle: true } },
    platform: { description: 'Telegram platform (Telegram host only)', toolbar: { icon: 'mobile', items: ['ios', 'android', 'tdesktop', 'web'], dynamicTitle: true } },
    appearance: { description: 'Appearance preset', toolbar: { icon: 'paintbrush', items: ['telegram', 'cabinet'], dynamicTitle: true } },
    scheme: { description: 'Color scheme', toolbar: { icon: 'contrast', items: ['light', 'dark'], dynamicTitle: true } },
  },
  initialGlobals: { host: 'telegram', platform: 'ios', scheme: 'light', appearance: 'telegram', viewport: { value: 'phone', isRotated: false } },
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'todo' },
    viewport: { options: {
      phone: { name: 'Mini App phone (390)', styles: { width: '390px', height: '844px' }, type: 'mobile' },
      desktop: { name: 'Desktop cabinet (1440)', styles: { width: '1440px', height: '900px' }, type: 'desktop' },
    } },
    docs: { toc: true },
    options: { storySort: { order: ['Foundations', 'Components', 'Patterns', 'Screens'] } },
  },
  decorators: [
    (Story, ctx) => {
      const host = String(ctx.globals.host ?? 'telegram');
      const platform = (host === 'web' ? 'web' : ctx.globals.platform) as P;
      const scheme = ctx.globals.scheme as 'light' | 'dark';
      setupHost(host, platform, scheme);
      const key = `${host}|${platform}|${scheme}`;
      return (
        <Fragment key={key}>
          {ctx.parameters.ownRoot ? <Story /> : (
            <AppRoot platform={platform} scheme={scheme} appearance={ctx.globals.appearance} syncBars={false}>
              <div className="sb-frame"><Story /></div>
            </AppRoot>
          )}
          {host === 'telegram' && <NativeBars />}
        </Fragment>
      );
    },
  ],
};
export default preview;
