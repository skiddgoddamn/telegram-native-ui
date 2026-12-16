import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { IconButton, SearchBar } from '../index';

describe('SearchBar', () => {
  it('renders the search and the actions slot in one row', () => {
    const onAdd = vi.fn();
    const { container } = render(<SearchBar value="" onChange={() => {}} label="Search sections" actions={<IconButton icon="plus" label="Add section" variant="field" onClick={onAdd} />} />);
    const row = container.querySelector('.tnu-sbar')!;
    expect(row.querySelector('.tnu-sbar__field')).toBeTruthy();
    const add = screen.getByRole('button', { name: 'Add section' });
    expect(add.className).toContain('tnu-iconbtn--field');
    fireEvent.click(add);
    expect(onAdd).toHaveBeenCalled();
    expect(screen.getByRole('searchbox', { name: 'Search sections' })).toBeTruthy();
  });
  it('forwards typing', () => {
    const onChange = vi.fn();
    render(<SearchBar value="" onChange={onChange} />);
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'x' } });
    expect(onChange).toHaveBeenCalledWith('x');
  });
});

describe('IconButton compact', () => {
  it('adds the compact class only when asked', () => {
    render(<><IconButton icon="more" label="a" compact /><IconButton icon="more" label="b" /></>);
    expect(screen.getByRole('button', { name: 'a' })).toHaveClass('tnu-iconbtn--compact');
    expect(screen.getByRole('button', { name: 'b' })).not.toHaveClass('tnu-iconbtn--compact');
  });
});
