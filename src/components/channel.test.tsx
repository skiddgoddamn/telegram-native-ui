import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { AppRoot, Button, ChannelPreview } from '../index';

const W = (n: React.ReactNode) => render(<AppRoot>{n}</AppRoot>);
afterEach(cleanup);

describe('ChannelPreview', () => {
  it('shows header, action, posts and footer', () => {
    W(<ChannelPreview title="News" subtitle="Channel" href="https://t.me/news" action={<Button size="s">Subscribe</Button>}
      posts={[{ id: 1, text: 'First <b>post</b>', meta: '2 days ago', href: 'https://t.me/news/1' }]} footer="Get a week" />);
    expect(screen.getByRole('button', { name: 'Subscribe' })).toBeTruthy();
    // markup in post text stays text
    expect(screen.getByText('First <b>post</b>')).toBeTruthy();
    expect(screen.getByText('2 days ago')).toBeTruthy();
    expect(screen.getByText('Get a week')).toBeTruthy();
    const links = screen.getAllByRole('link');
    expect(links.map((l) => l.getAttribute('href'))).toEqual(['https://t.me/news', 'https://t.me/news/1']);
    expect(links[0]!.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('can hide the header', () => {
    const { container } = W(<ChannelPreview title="News" hideHeader action={<Button size="s">Subscribe</Button>} posts={[{ id: 1, text: 'x' }]} footer="Go" />);
    expect(container.querySelector('.tnu-channel__head')).toBeNull();
    expect(screen.queryByText('News')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Subscribe' })).toBeNull();
    expect(screen.getByRole('article', { name: 'News' })).toBeTruthy();
  });

  it('drops unsafe hrefs and a broken thumbnail, reports link clicks', () => {
    const onLinkClick = vi.fn((_: string, e: React.MouseEvent) => e.preventDefault());
    const { container } = W(<ChannelPreview title="News" href="https://t.me/news" onLinkClick={onLinkClick}
      posts={[{ id: 1, text: 'x', image: '/broken.jpg', href: 'javascript:alert(1)' }]} />);
    expect(screen.getAllByRole('link')).toHaveLength(1);
    fireEvent.click(screen.getByRole('link'));
    expect(onLinkClick).toHaveBeenCalledWith('https://t.me/news', expect.anything());
    fireEvent.error(container.querySelector('.tnu-channel__thumb')!);
    expect(container.querySelector('.tnu-channel__thumb')).toBeNull();
  });
});
