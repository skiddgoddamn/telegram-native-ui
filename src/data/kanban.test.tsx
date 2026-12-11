import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { AppRoot } from '../components';
import { KanbanBoard } from './index';

const cols = [
  { id: 'new', title: 'New', items: [{ id: 'a', t: 'Deal A' }, { id: 'b', t: 'Deal B' }] },
  { id: 'won', title: 'Won', items: [] as { id: string; t: string }[] },
];
const setup = (props = {}) => render(<KanbanBoard label="Deals" columns={cols} getId={(i) => i.id} renderCard={(i) => i.t} {...props} />);

describe('KanbanBoard', () => {
  it('renders columns with counts and an empty hint', () => {
    setup({ empty: 'Nothing' });
    expect(screen.getByRole('group', { name: 'Deals' })).toBeInTheDocument();
    expect(screen.getByRole('group', { name: 'New' })).toHaveTextContent('2');
    expect(screen.getByText('Nothing')).toBeInTheDocument();
  });
  it('moves a card with drag and drop', () => {
    const onMove = vi.fn(); setup({ onMove });
    const card = screen.getByText('Deal A'); const target = screen.getByRole('group', { name: 'Won' });
    const dt = { effectAllowed: '', setData: vi.fn() };
    fireEvent.dragStart(card, { dataTransfer: dt }); fireEvent.dragOver(target, { dataTransfer: dt }); fireEvent.drop(target, { dataTransfer: dt });
    expect(onMove).toHaveBeenCalledWith({ id: 'a', from: 'new', to: 'won', index: 0 });
  });
  it('moves a card with Alt+ArrowRight and opens with click', () => {
    const onMove = vi.fn(), onCardClick = vi.fn(); setup({ onMove, onCardClick });
    fireEvent.keyDown(screen.getByText('Deal B'), { key: 'ArrowRight', altKey: true });
    expect(onMove).toHaveBeenCalledWith({ id: 'b', from: 'new', to: 'won', index: 0 });
    fireEvent.click(screen.getByText('Deal A'));
    expect(onCardClick).toHaveBeenCalledWith({ id: 'a', t: 'Deal A' });
  });
  it('does not move left from the first column and server markup has no style attributes', () => {
    const onMove = vi.fn(); setup({ onMove });
    fireEvent.keyDown(screen.getByText('Deal A'), { key: 'ArrowLeft', altKey: true });
    expect(onMove).not.toHaveBeenCalled();
    expect(renderToString(<AppRoot><KanbanBoard columns={cols} getId={(i) => i.id} renderCard={(i) => i.t} /></AppRoot>)).not.toMatch(/\sstyle=/);
  });
});
