import fs from 'node:fs';
import type { StorybookConfig } from '@storybook/react-vite';
const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.tsx'],
  addons: ['@storybook/addon-a11y'],
  // Dev-only third-party emoji fetched by scripts/fetch-emoji.mjs (git-ignored, never committed).
  staticDirs: fs.existsSync('.fetched') ? ['../.fetched'] : [],
  framework: '@storybook/react-vite',
  core: { disableTelemetry: true },
};
export default config;
