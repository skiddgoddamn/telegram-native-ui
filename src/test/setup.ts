import '@testing-library/dom';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
afterEach(() => { cleanup(); delete (window as unknown as { Telegram?: unknown }).Telegram; });
import '@testing-library/jest-dom/vitest';
