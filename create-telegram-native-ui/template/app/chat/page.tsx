'use client';
import { useState } from 'react';
import { ChatBubble, ChatList, Composer, DateDivider, TypingIndicator } from 'telegram-native-ui';
import { Nav } from '@/components/Nav';

type Msg = { id: number; dir: 'in' | 'out'; text: string };

export default function Chat() {
  const [msgs, setMsgs] = useState<Msg[]>([{ id: 1, dir: 'in', text: 'Hi! Ask me anything.' }]);
  const [typing, setTyping] = useState(false);
  const send = (text: string) => {
    setMsgs((m) => [...m, { id: Date.now(), dir: 'out', text }]);
    setTyping(true);
    setTimeout(() => { setTyping(false); setMsgs((m) => [...m, { id: Date.now() + 1, dir: 'in', text: `You said: ${text}` }]); }, 900);
  };
  return (
    <div className="app-chat">
      <ChatList aria-label="Messages">
        <DateDivider>Today</DateDivider>
        {msgs.map((m) => <ChatBubble key={m.id} direction={m.dir} text={m.text} status={m.dir === 'out' ? 'sent' : undefined} />)}
        {typing && <TypingIndicator />}
      </ChatList>
      <Composer onSend={send} onAttach={() => {}} onVoice={() => {}} />
      <Nav />
    </div>
  );
}
