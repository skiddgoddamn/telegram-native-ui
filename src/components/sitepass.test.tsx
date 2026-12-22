import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Button, Checklist, ChecklistItem, CopyField, MetaList, Tabs } from '../index';

describe('CopyField', () => {
  it('shows a read-only value under its label and copies it', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined); const onCopy = vi.fn();
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    render(<CopyField label="Server address" value="https://example.test/mcp" copyLabel="Copy" copiedLabel="Copied" onCopy={onCopy} hint="Paste it into the app" />);
    const input = screen.getByLabelText('Server address') as HTMLInputElement;
    expect(input.readOnly).toBe(true); expect(input.value).toBe('https://example.test/mcp');
    expect(input).toHaveAccessibleDescription('Paste it into the app');
    fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
    await waitFor(() => expect(onCopy).toHaveBeenCalledWith(true));
    expect(writeText).toHaveBeenCalledWith('https://example.test/mcp');
    expect(screen.getByRole('button', { name: 'Copied' })).toBeInTheDocument();
  });
  it('reports a refused clipboard and keeps the button label', async () => {
    const onCopy = vi.fn();
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: vi.fn().mockRejectedValue(new Error('denied')) }, configurable: true });
    render(<CopyField label="Link" value="abc" onCopy={onCopy} />);
    fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
    await waitFor(() => expect(onCopy).toHaveBeenCalledWith(false));
    expect(screen.getByRole('button', { name: 'Copy' })).toBeInTheDocument();
  });
});

describe('MetaList', () => {
  it('wraps each non-empty child in an item and skips empty ones', () => {
    const { container } = render(<MetaList>{'Sent 1200'}{false}{null}{''}<b>12 failed</b></MetaList>);
    expect(container.querySelectorAll('.tnu-meta__item')).toHaveLength(2);
    expect(container.textContent).toBe('Sent 120012 failed');
  });
  it('renders nothing without items', () => {
    const { container } = render(<MetaList>{null}{false}</MetaList>);
    expect(container.firstChild).toBeNull();
  });
});

describe('Checklist', () => {
  it('is a named list whose items expose their state, text and action', () => {
    render(
      <Checklist label="First steps">
        <ChecklistItem done title="Share the link" doneLabel="Done" />
        <ChecklistItem title="Get 100 subscribers" description="64 now" todoLabel="To do" action={<Button size="s">Sources</Button>}><span>bar</span></ChecklistItem>
      </Checklist>,
    );
    const list = screen.getByRole('list', { name: 'First steps' });
    const items = list.querySelectorAll('li');
    expect(items).toHaveLength(2);
    expect(items[0]!).toHaveClass('tnu-checklist__item--done'); expect(screen.getByRole('img', { name: 'Done' })).toBeInTheDocument();
    expect(items[1]!).not.toHaveClass('tnu-checklist__item--done'); expect(screen.getByRole('img', { name: 'To do' })).toBeInTheDocument();
    expect(items[1]!.querySelector('.tnu-checklist__main')).toHaveTextContent('Get 100 subscribers64 nowbar');
    expect(items[1]!.querySelector('.tnu-checklist__action')).toContainElement(screen.getByRole('button', { name: 'Sources' }));
  });
});

describe('Tabs icons', () => {
  it('draws a named icon and a node, the label stays the accessible name', () => {
    const { container } = render(<Tabs label="Platform" value="a" onChange={() => {}} options={[{ value: 'a', label: 'Mail', icon: 'mail' }, { value: 'b', label: 'Brand', icon: <img src="x.svg" alt="" /> }, { value: 'c', label: 'Plain' }]} />);
    expect(container.querySelectorAll('.tnu-tabs__icon')).toHaveLength(2);
    expect(container.querySelector('.tnu-tabs__icon img')).toBeTruthy();
    expect(screen.getByRole('tab', { name: 'Brand' })).toBeInTheDocument();
  });
});
