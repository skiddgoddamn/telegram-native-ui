import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Avatar, ChatBubble, ChatList, Composer, IconButton, Page } from '../../src';

const meta = {
  title: 'Components/Chat',
  component: Composer,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: 'Conversation view: ChatList with bubbles on a wallpaper and a Composer with counter, tools, meta line and notice.' } } },
  args: { value: '', onChange: () => {}, onSend: () => {}, maxLength: 200, counter: true, meta: 'Enter sends, Shift+Enter adds a line', notice: 'Replying to Maria K.' },
  argTypes: { maxLength: { control: 'number' }, counter: { control: 'boolean' }, meta: { control: 'text' }, notice: { control: 'text' } },
} satisfies Meta<typeof Composer>;
export default meta;
type S = StoryObj<typeof meta>;

export const Conversation: S = {
  render: (args) => {
    const [text, setText] = useState('');
    return (
      <Page>
        <div className="sb-chatbox tnu-chatwrap--wallpaper">
          <ChatList aria-label="Conversation" unread={3}>
            <ChatBubble direction="in" avatarSpace joined tail={false} text="Hello! How can I help?" time="10:01" />
            <ChatBubble direction="in" avatar={<Avatar name="Maria K." size={28} />} text={'Your order is on its way.\n'} time="10:02" />
            <ChatBubble direction="out" text="Thanks, when does it arrive?" time="10:03" status="read" />
          </ChatList>
          <Composer {...args} value={text} onChange={setText} onSend={() => setText('')} tools={<IconButton icon="sparkle" label="Suggest reply" />} />
        </div>
      </Page>
    );
  },
};
