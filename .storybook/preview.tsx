import type { Preview } from '@storybook/react-vite';
import '../src/styles.css';
import '../src/cabinet.css';
import { AppRoot } from '../src';

const preview: Preview = {
  globalTypes: {
    platform: { description: 'Telegram platform', toolbar: { icon: 'mobile', items: ['ios', 'android', 'tdesktop', 'web'], dynamicTitle: true } },
    appearance: { description: 'Appearance preset', toolbar: { icon: 'paintbrush', items: ['telegram', 'cabinet'], dynamicTitle: true } },
    scheme: { description: 'Color scheme', toolbar: { icon: 'contrast', items: ['light', 'dark'], dynamicTitle: true } },
  },
  initialGlobals: { platform: 'ios', scheme: 'light', appearance: 'telegram' },
  parameters: { layout: 'fullscreen', a11y: { test: 'todo' } },
  decorators: [
    (Story, ctx) => ctx.parameters.ownRoot ? <Story /> : (
      <AppRoot platform={ctx.globals.platform} scheme={ctx.globals.scheme} appearance={ctx.globals.appearance} syncBars={false}>
        <div className="sb-frame"><Story /></div>
      </AppRoot>
    ),
  ],
};
export default preview;
