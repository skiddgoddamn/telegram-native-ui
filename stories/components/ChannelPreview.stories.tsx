import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button, ChannelPreview } from '../../src';

const photo = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="56" height="56"><rect width="56" height="56" fill="#7aa7d9"/></svg>')}`;
const posts = [
  { id: 2, text: 'New release is out: faster startup, offline drafts and a calmer dark theme.\nDetails inside.', image: photo, meta: '2 days ago · 1.2K views', href: 'https://t.me/telegram' },
  { id: 1, text: 'How we ship small updates every week without breaking anything.', meta: '6 days ago · 2K views', href: 'https://t.me/telegram' },
];

const meta = {
  title: 'Components/ChannelPreview',
  component: ChannelPreview,
  tags: ['autodocs'],
  args: { title: 'Product news', subtitle: 'Telegram channel', href: 'https://t.me/telegram', action: <Button size="s">Subscribe</Button>, posts, footer: <Button stretched variant="tinted">Check subscription</Button> },
  parameters: { docs: { description: { component: 'Telegram-style channel widget: header, latest posts and a call to action. Post text is always rendered as plain text.' } } },
} satisfies Meta<typeof ChannelPreview>;
export default meta;
type S = StoryObj<typeof meta>;

export const Default: S = {};
export const Compact: S = { args: { compact: true }, decorators: [(Story) => <div style={{ width: 240 }}><Story /></div>] };
export const WithoutHeader: S = { args: { hideHeader: true, footer: <Button stretched>Open the channel</Button> } };
export const HeaderOnly: S = { args: { posts: [], footer: undefined } };
