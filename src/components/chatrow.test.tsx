import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { AppRoot, Avatar, ChatRow } from '../index';

const W = (n: React.ReactNode) => render(<AppRoot>{n}</AppRoot>);
const av = <Avatar name="Anna Lee" />;
afterEach(cleanup);

describe('ChatRow', () => {
  it('renders title, preview with prefix and time', () => {
    const { container } = W(<ChatRow avatar={av} title="Anna" preview="See you" previewPrefix="You:" time="12:30" />);
    expect(screen.getByText('Anna')).toBeTruthy();
    expect(screen.getByText('See you')).toBeTruthy();
    expect(screen.getByText('You:')).toBeTruthy();
    expect(screen.getByText('12:30')).toBeTruthy();
    expect(container.querySelector('div.tnu-chatrow')).toBeTruthy();
  });
  it('active sets aria-current', () => {
    const { container } = W(<ChatRow avatar={av} title="A" active />);
    const row = container.querySelector('.tnu-chatrow')!;
    expect(row.getAttribute('aria-current')).toBe('true');
    expect(row.className).toContain('tnu-chatrow--active');
  });
  it('unread badge caps at 99+ and muted uses the muted tone', () => {
    const { container } = W(<ChatRow avatar={av} title="A" unread={150} muted />);
    expect(screen.getByText('99+')).toBeTruthy();
    expect(container.querySelector('.tnu-badge--muted')).toBeTruthy();
  });
  it('accent badge by default, pin only without unread', () => {
    const a = W(<ChatRow avatar={av} title="A" unread={3} pinned />);
    expect(a.container.querySelector('.tnu-badge--accent')).toBeTruthy();
    expect(a.container.querySelector('.tnu-chatrow__pin')).toBeNull();
    cleanup();
    const b = W(<ChatRow avatar={av} title="A" pinned />);
    expect(b.container.querySelector('.tnu-chatrow__pin')).toBeTruthy();
  });
  it('renders a link with href and a custom element with as', () => {
    const a = W(<ChatRow avatar={av} title="A" href="/chat/1" />);
    expect(a.container.querySelector('a.tnu-chatrow')!.getAttribute('href')).toBe('/chat/1');
    cleanup();
    const b = W(<ChatRow avatar={av} title="A" as="section" />);
    expect(b.container.querySelector('section.tnu-chatrow')).toBeTruthy();
  });
  it('onClick renders a button and fires', () => {
    const fn = vi.fn();
    W(<ChatRow avatar={av} title="A" onClick={fn} />);
    fireEvent.click(screen.getByRole('button'));
    expect(fn).toHaveBeenCalledTimes(1);
  });
  it('status ticks: one for sent, two for read; online dot', () => {
    const a = W(<ChatRow avatar={av} title="A" status="sent" online />);
    expect(a.container.querySelectorAll('.tnu-chatrow__status svg').length).toBe(1);
    expect(screen.getByLabelText('online')).toBeTruthy();
    cleanup();
    const b = W(<ChatRow avatar={av} title="A" status="read" />);
    expect(b.container.querySelectorAll('.tnu-chatrow__status svg').length).toBe(2);
    expect(b.container.querySelector('.tnu-chatrow__status--read')).toBeTruthy();
  });
});
