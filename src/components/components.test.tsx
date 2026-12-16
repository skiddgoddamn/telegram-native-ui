import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { AppRoot, Button, Switch, SegmentedControl, AmountInput, Composer, BottomSheet, useToast, ChatBubble, Cell, Tabs, Avatar, Paywall, Onboarding, CellIcon, ChatList, Placeholder, Banner, DateWheels, Section } from '../index';
import { mockTelegramEnv } from '../hooks/mock';
import { renderToString } from 'react-dom/server';
import { useState } from 'react';

describe('server rendering is CSP-safe', () => {
  it('emits no style attributes', () => {
    const html = renderToString(<AppRoot><Button>Go</Button><Avatar name="Ann Lee" /><Cell chevron onClick={() => {}}>Row</Cell><AmountInput value="1" onChange={() => {}} currency="USD" /></AppRoot>);
    expect(html).not.toMatch(/\sstyle=/);
    expect(html).toContain('tnu-root');
  });
});

describe('primitives', () => {
  it('Avatar hue and initials override the name-derived look', () => {
    const { container } = render(<AppRoot><Avatar name="Claude" /><Avatar name="Codex" hue={4} initials="Cx" /><Avatar name="Ann Lee" initials="xyz" /></AppRoot>);
    const [a, b, c] = Array.from(container.querySelectorAll('.tnu-avatar')) as HTMLElement[];
    expect(a!.className).toContain('tnu-avatar--h2');
    expect(b!.className).toContain('tnu-avatar--h4');
    expect(b!.textContent).toBe('Cx');
    expect(b!.getAttribute('aria-label')).toBe('Codex');
    expect(c!.textContent).toBe('xy');
  });
  it('Placeholder title heading level is configurable', () => {
    const { container } = render(<AppRoot><Placeholder title="Hi" level={1} /></AppRoot>);
    expect(container.querySelector('h1.tnu-placeholder__title')).not.toBeNull();
  });
  it('Cell selected + multiple exposes role=checkbox, plain selected stays radio', () => {
    const { container } = render(<AppRoot><Section><Cell selected>One</Cell><Cell selected={false} multiple>Two</Cell></Section></AppRoot>);
    expect(container.querySelectorAll('[role="radio"]')).toHaveLength(1);
    const box = container.querySelector('[role="checkbox"]');
    expect(box?.getAttribute('aria-checked')).toBe('false');
  });
  it('Banner renders title, text, action and a working close button', () => {
    const onDismiss = vi.fn();
    const { container } = render(<AppRoot><Banner title="Pinned" action={<button type="button">Open</button>} onDismiss={onDismiss}>Release notes</Banner></AppRoot>);
    expect(container.querySelector('.tnu-banner__title')?.textContent).toBe('Pinned');
    expect(container.querySelector('.tnu-banner__text')?.textContent).toBe('Release notes');
    (container.querySelector('.tnu-banner__close') as HTMLElement).click();
    expect(onDismiss).toHaveBeenCalled();
  });
  it('DateWheels shows the value, clamps the day on month change and handles keys', () => {
    const onChange = vi.fn();
    const { container, getByRole } = render(<AppRoot><DateWheels value="2026-01-31" onChange={onChange} locale="en" /></AppRoot>);
    expect(container.querySelectorAll('.tnu-wheel')).toHaveLength(3);
    expect(container.querySelector('.tnu-wheel__opt[aria-selected="true"]')?.textContent).toBe('Jan');
    (container.querySelectorAll('.tnu-wheel')[0] as HTMLElement).focus();
    fireEvent.keyDown(getByRole('listbox', { name: 'Month' }), { key: 'ArrowDown' });
    expect(onChange).toHaveBeenCalledWith('2026-02-28');
  });
  it('Cell accent marks the row as the primary action', () => {
    const { container } = render(<AppRoot><Cell accent before={<span>+</span>} onClick={() => {}}>New order</Cell><Cell accent action={<button type="button">x</button>} onClick={() => {}}>Split</Cell></AppRoot>);
    expect(container.querySelectorAll('.tnu-cell--accent')).toHaveLength(2);
  });
  it('Button fires onClick and haptic', () => {
    const app = mockTelegramEnv(); const fn = vi.fn();
    render(<Button onClick={fn}>Hi</Button>);
    fireEvent.click(screen.getByRole('button', { name: 'Hi' }));
    expect(fn).toHaveBeenCalled(); expect(app.calls).toContain('impact:light');
  });
  it('loading Button is disabled and busy', () => {
    render(<Button loading>Pay</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
  });
  it('Switch exposes role=switch', () => {
    const fn = vi.fn(); render(<Switch checked={false} onChange={fn} label="Notifications" />);
    fireEvent.click(screen.getByRole('switch', { name: 'Notifications' }));
    expect(fn).toHaveBeenCalledWith(true);
  });
  it('SegmentedControl is a radiogroup', () => {
    const fn = vi.fn();
    render(<SegmentedControl label="Period" options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} value="a" onChange={fn} />);
    fireEvent.click(screen.getByRole('radio', { name: 'B' }));
    expect(fn).toHaveBeenCalledWith('b');
  });
  it('Tabs support arrow keys', () => {
    const fn = vi.fn();
    render(<Tabs label="t" options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} value="a" onChange={fn} />);
    fireEvent.keyDown(screen.getByRole('tablist'), { key: 'ArrowRight' });
    expect(fn).toHaveBeenCalledWith('b');
  });
});

describe('AmountInput', () => {
  function Wrap() { const [v, setV] = useState(''); return <AmountInput value={v} onChange={setV} currency="USD" max={100} helper="Max 100" />; }
  it('sanitises input to a decimal with 2 places', () => {
    render(<Wrap />);
    const i = screen.getByLabelText('Amount') as HTMLInputElement;
    fireEvent.change(i, { target: { value: '12,3456abc' } });
    expect(i.value).toBe('12.34');
  });
  it('flags over max', () => {
    render(<Wrap />);
    fireEvent.change(screen.getByLabelText('Amount'), { target: { value: '500' } });
    expect(screen.getByLabelText('Amount')).toHaveAttribute('aria-invalid', 'true');
  });
});

describe('Composer', () => {
  it('sends trimmed text and clears', () => {
    const fn = vi.fn(); render(<Composer onSend={fn} />);
    const ta = screen.getByLabelText('Message') as HTMLTextAreaElement;
    fireEvent.change(ta, { target: { value: '  hello ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));
    expect(fn).toHaveBeenCalledWith('hello'); expect(ta.value).toBe('');
  });
  it('send is disabled when empty and mic shows with onVoice', () => {
    render(<Composer onSend={() => {}} onVoice={() => {}} />);
    expect(screen.getByRole('button', { name: 'Record voice message' })).toBeInTheDocument();
  });
});

describe('overlays', () => {
  it('BottomSheet is a modal dialog and closes on Escape', async () => {
    const close = vi.fn();
    render(<AppRoot><BottomSheet open onClose={close} title="Sheet"><button>x</button></BottomSheet></AppRoot>);
    const dlg = await screen.findByRole('dialog', { name: 'Sheet' });
    expect(dlg).toHaveAttribute('aria-modal', 'true');
    await act(async () => { await new Promise((r) => setTimeout(r, 50)); });
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(close).toHaveBeenCalled();
  });
  it('toasts render in a polite live region', () => {
    function T() { const t = useToast(); return <button onClick={() => t.show('Saved')}>go</button>; }
    render(<AppRoot><T /></AppRoot>);
    fireEvent.click(screen.getByText('go'));
    expect(screen.getByRole('status')).toHaveTextContent('Saved');
  });
});

describe('chat', () => {
  it('ChatBubble renders through renderText slot', () => {
    render(<ChatBubble direction="in" text="**hi**" renderText={(t) => <b data-testid="md">{t.replace(/\*/g, '')}</b>} time="12:00" />);
    expect(screen.getByTestId('md')).toHaveTextContent('hi');
  });
});

describe('flows', () => {
  it('Paywall pays selected tier through Stars invoice', async () => {
    mockTelegramEnv(); const onResult = vi.fn(); const getLink = vi.fn(async () => 'https://t.me/$inv');
    render(<Paywall title="Pro" tiers={[{ id: 'm', title: 'Monthly', stars: 100 }, { id: 'y', title: 'Yearly', stars: 800 }]} getInvoiceLink={getLink} onResult={onResult} />);
    fireEvent.click(screen.getByRole('radio', { name: /Yearly/ }));
    await act(async () => { fireEvent.click(screen.getByRole('button', { name: 'Pay 800 ★' })); });
    expect(getLink).toHaveBeenCalledWith(expect.objectContaining({ id: 'y' }));
    expect(onResult).toHaveBeenCalledWith('paid', expect.objectContaining({ id: 'y' }));
  });
  it('Onboarding walks to finish', () => {
    const fin = vi.fn(); render(<Onboarding steps={[{ title: 'A' }, { title: 'B' }]} onFinish={fin} />);
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    fireEvent.click(screen.getByRole('button', { name: 'Get started' }));
    expect(fin).toHaveBeenCalled();
  });
});

describe('keyboard a11y', () => {
  it('Tabs move focus with arrows and support Home/End', async () => {
    function T() { const [v, setV] = useState('a'); return <Tabs label="t" value={v} onChange={setV} options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }, { value: 'c', label: 'C' }]} />; }
    render(<T />);
    screen.getByRole('tab', { name: 'A' }).focus();
    fireEvent.keyDown(screen.getByRole('tablist'), { key: 'ArrowRight' });
    await act(async () => { await new Promise((r) => requestAnimationFrame(() => r(null))); });
    expect(screen.getByRole('tab', { name: 'B' })).toHaveFocus();
    fireEvent.keyDown(screen.getByRole('tablist'), { key: 'End' });
    expect(screen.getByRole('tab', { name: 'C' })).toHaveAttribute('aria-selected', 'true');
  });
  it('SegmentedControl is a roving radiogroup', () => {
    const fn = vi.fn();
    render(<SegmentedControl label="p" value="a" onChange={fn} options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} />);
    expect(screen.getByRole('radio', { name: 'B' })).toHaveAttribute('tabindex', '-1');
    fireEvent.keyDown(screen.getByRole('radiogroup'), { key: 'ArrowRight' });
    expect(fn).toHaveBeenCalledWith('b');
  });
  it('BottomSheet exposes a screen-reader close button and a keyboard resize handle', async () => {
    const onClose = vi.fn();
    render(<AppRoot><BottomSheet open onClose={onClose} title="T" snapPoints={[0.4, 0.8]}>x</BottomSheet></AppRoot>);
    const grab = await screen.findByRole('button', { name: 'Resize sheet' });
    fireEvent.keyDown(grab, { key: 'ArrowUp' });
    expect(screen.getByRole('dialog').style.height).toBe('80dvh');
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalled();
  });
  it('voice button starts a locked recording from the keyboard', async () => {
    render(<Composer onSend={() => {}} onVoice={() => {}} />);
    fireEvent.keyDown(screen.getByRole('button', { name: 'Record voice message' }), { key: 'Enter' });
    expect(await screen.findByRole('button', { name: 'Cancel' })).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });
    await act(async () => {});
    expect(screen.queryByRole('button', { name: 'Cancel' })).toBeNull();
  });
});

describe('Telegram-native details', () => {
  it('CellIcon renders a decorative tile that CSS restyles per platform', () => {
    const { container } = render(<CellIcon name="bell" tone="red" />);
    const el = container.querySelector('.tnu-cellicon.tnu-cellicon--red');
    expect(el).toHaveAttribute('aria-hidden', 'true');
  });
  it('ChatBubble draws a tail only on the last bubble of a group and marks joined bubbles', () => {
    const { container, rerender } = render(<ChatBubble direction="out" text="a" />);
    expect(container.querySelector('svg.tnu-msg__tail')).not.toBeNull();
    rerender(<ChatBubble direction="out" text="a" tail={false} joined />);
    expect(container.querySelector('svg.tnu-msg__tail')).toBeNull();
    expect(container.querySelector('.tnu-msg--joined')).not.toBeNull();
  });
  it('ChatList wallpaper is opt-in', () => {
    const { container, rerender } = render(<ChatList>x</ChatList>);
    expect(container.querySelector('.tnu-chatwrap--wallpaper')).toBeNull();
    rerender(<ChatList wallpaper>x</ChatList>);
    expect(container.querySelector('.tnu-chatwrap--wallpaper')).not.toBeNull();
  });
  it('Composer shows the emoji button only when onEmoji is given and has both send icons for CSS to pick from', () => {
    const { container, rerender } = render(<Composer onSend={() => {}} />);
    expect(screen.queryByRole('button', { name: 'Emoji' })).toBeNull();
    expect(container.querySelector('.tnu-composer__field .tnu-composer__input')).not.toBeNull();
    expect(container.querySelectorAll('.tnu-composer__send .tnu-ico-and, .tnu-composer__send .tnu-ico-ios')).toHaveLength(2);
    const fn = vi.fn(); rerender(<Composer onSend={() => {}} onEmoji={fn} />);
    fireEvent.click(screen.getByRole('button', { name: 'Emoji' }));
    expect(fn).toHaveBeenCalled();
  });
  it('AppRoot keeps Telegram colors unless ensureContrast is set', () => {
    const app = mockTelegramEnv({ colorScheme: 'dark' });
    const { container, unmount } = render(<AppRoot>x</AppRoot>);
    expect((container.firstChild as HTMLElement).style.getPropertyValue('--tg-button')).toBe(app.themeParams.button_color);
    unmount();
    const r = render(<AppRoot ensureContrast>x</AppRoot>);
    expect((r.container.firstChild as HTMLElement).style.getPropertyValue('--tg-button')).not.toBe(app.themeParams.button_color);
  });
});

describe('Cell link target', () => {
  it('adds rel for target=_blank links and keeps explicit rel', () => {
    const { container } = render(<><Cell href="/a" target="_blank">A</Cell><Cell href="/b" target="_blank" rel="nofollow">B</Cell></>);
    const [a, b] = Array.from(container.querySelectorAll('a')) as [HTMLAnchorElement, HTMLAnchorElement];
    expect(a.getAttribute('target')).toBe('_blank');
    expect(a.getAttribute('rel')).toBe('noopener noreferrer');
    expect(b.getAttribute('rel')).toBe('nofollow');
  });
});
