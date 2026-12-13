/// <reference types="vite/client" />
import type { Meta, StoryObj } from '@storybook/react-vite';
import { CustomEmoji, EmojiProvider, Sticker } from '../../src/sticker';
import { pulseSample } from '../../src/sticker';

const meta = {
  title: 'Components/CustomEmoji',
  component: CustomEmoji,
  tags: ['autodocs'],
  args: { index: 0, size: 'inline', loop: true },
  argTypes: {
    index: { control: { type: 'number', min: 0 }, description: 'Index of the emoji in the sticker set.' },
    setName: { control: 'text', description: 'Sticker set short name; defaults to the EmojiProvider setName.' },
    size: { control: 'select', options: ['inline', 's', 'm', 'l', 'xl'] },
    loop: { control: 'boolean' }, autoplay: { control: 'boolean' }, label: { control: 'text' },
    fallback: { control: false }, className: { control: 'text' },
  },
  parameters: { docs: { description: { component: 'Telegram custom emoji by index in a sticker set. Files are served by YOUR route (see fetchEmojiSet in /server), set via EmojiProvider base. Storybook has no such route, so the fetch fails and the fallback shows; the Sticker below uses the kit offline sample.' } } },
} satisfies Meta<typeof CustomEmoji>;
export default meta;
type S = StoryObj<typeof meta>;

const fb = <span aria-hidden="true">🙂</span>;
/* Storybook serves the kit's own sample animations on the same route shape as a real emoji endpoint: <base>/<set>/<index>. */
const base = `${import.meta.env.BASE_URL}emoji`;
export const Default: S = { args: { fallback: fb, setName: 'KitSample' }, render: (a) => <EmojiProvider value={{ base }}><p style={{ padding: 16 }}>Text with <CustomEmoji {...a} /> inline emoji</p></EmojiProvider> };
export const WithProvider: S = {
  render: (a) => <EmojiProvider value={{ base, setName: 'KitSample' }}><div style={{ padding: 16 }}><CustomEmoji {...a} size="m" fallback={fb} /></div></EmojiProvider>,
};
export const OfflineSticker: S = { render: () => <div style={{ padding: 16 }}><Sticker src={pulseSample} size="m" label="sample" /></div> };
