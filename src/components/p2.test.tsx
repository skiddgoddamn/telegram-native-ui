import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import { AppRoot, ChatRow, FolderTabs, MultiSelect, Tabs } from '../index';

afterEach(cleanup);

describe('tabs link to panels', () => {
  it('Tabs with idPrefix set id and aria-controls', () => {
    render(<AppRoot><Tabs label="T" idPrefix="x" value="a" onChange={() => {}} options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} /></AppRoot>);
    const tab = screen.getByRole('tab', { name: 'B' });
    expect(tab.id).toBe('x-tab-b');
    expect(tab.getAttribute('aria-controls')).toBe('x-panel-b');
  });
  it('without idPrefix there is no dangling aria-controls', () => {
    render(<AppRoot><Tabs label="T" value="a" onChange={() => {}} options={[{ value: 'a', label: 'A' }]} /></AppRoot>);
    expect(screen.getByRole('tab').hasAttribute('aria-controls')).toBe(false);
  });
  it('FolderTabs with idPrefix', () => {
    render(<AppRoot><FolderTabs label="F" idPrefix="f" value="a" onChange={() => {}} folders={[{ value: 'a', label: 'All', text: 'All' }]} /></AppRoot>);
    expect(screen.getByRole('tab').getAttribute('aria-controls')).toBe('f-panel-a');
  });
});

describe('one chip system', () => {
  it('MultiSelect chips use the shared chip classes', () => {
    const { container } = render(<AppRoot><MultiSelect label="M" value={['a']} onChange={() => {}} options={[{ value: 'a', label: 'Alpha' }]} /></AppRoot>);
    expect(container.querySelector('.tnu-chip2.tnu-chip2--soft')).not.toBeNull();
    expect(container.querySelector('.tnu-chip, .tnu-chip__x')).toBeNull();
  });
});

describe('pinned ChatRow icon comes from the icon set', () => {
  it('renders the pin as a hidden Icon svg', () => {
    const { container } = render(<AppRoot><ChatRow avatar={<span />} title="Pinned" pinned /></AppRoot>);
    const svg = container.querySelector('.tnu-chatrow__pin');
    expect(svg?.getAttribute('aria-hidden')).toBe('true');
  });
});
