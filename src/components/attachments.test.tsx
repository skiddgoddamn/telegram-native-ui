import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AttachmentStrip, ImageGrid } from './attachments';

afterEach(cleanup);

describe('AttachmentStrip', () => {
  it('renders nothing without items', () => {
    const { container } = render(<AttachmentStrip items={[]} onRemove={() => {}} />);
    expect(container.firstChild).toBeNull();
  });
  it('removes an item by key and marks its status', () => {
    const onRemove = vi.fn();
    const { container } = render(<AttachmentStrip items={[{ key: 'k1', src: 'a.png', status: 'error' }]} onRemove={onRemove} removeLabel="Remove" />);
    expect(container.querySelector('.tnu-attach__item--error')).not.toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Remove' }));
    expect(onRemove).toHaveBeenCalledWith('k1');
  });
});

describe('ImageGrid', () => {
  it('opens the viewer on tap and closes it with Escape and the close button', () => {
    render(<ImageGrid images={[{ key: '1', src: 'a.png' }, { key: '2' }]} alt="Photo" closeLabel="Close" />);
    const [loaded, loading] = screen.getAllByRole('button', { name: 'Photo' }) as HTMLButtonElement[];
    expect(loading!.disabled).toBe(true);
    fireEvent.click(loaded!);
    expect(screen.getByRole('dialog')).toBeTruthy();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    fireEvent.click(loaded!);
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
