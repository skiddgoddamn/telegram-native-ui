import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { createRef } from 'react';
import { DataTable, StatCard } from '../data';
import { AppRoot, Button, Card, Cell, ChipGroup, ChoiceCard, FilePicker, IconButton, Input, Pager, SegmentedControl, Switch, Tabs, Textarea, ToggleChip, Chip } from '../index';

const W = (n: React.ReactNode) => render(<AppRoot>{n}</AppRoot>);

describe('FilePicker', () => {
  it('filters by accept and size, reports rejects', () => {
    const onFiles = vi.fn(), onReject = vi.fn();
    const { container } = W(<FilePicker accept="image/*,.pdf" maxSize={10} multiple onFiles={onFiles} onReject={onReject}>Upload</FilePicker>);
    const input = container.querySelector('input[type=file]') as HTMLInputElement;
    const ok = new File(['a'], 'a.png', { type: 'image/png' }), bad = new File(['a'], 'a.txt', { type: 'text/plain' }), big = new File(['x'.repeat(50)], 'b.pdf', { type: 'application/pdf' });
    fireEvent.change(input, { target: { files: [ok, bad, big] } });
    expect(onFiles).toHaveBeenCalledWith([ok]);
    expect(onReject).toHaveBeenCalledWith(bad, 'type'); expect(onReject).toHaveBeenCalledWith(big, 'size');
  });
  it('passes capture to the input', () => {
    const { container } = W(<FilePicker accept="image/*" capture="environment" onFiles={() => {}} />);
    expect(container.querySelector('input[type=file]')?.getAttribute('capture')).toBe('environment');
  });
  it('dropzone accepts drops', () => {
    const onFiles = vi.fn(); W(<FilePicker variant="dropzone" onFiles={onFiles} />);
    const f = new File(['a'], 'a.png', { type: 'image/png' });
    fireEvent.drop(screen.getByRole('button'), { dataTransfer: { files: [f] } });
    expect(onFiles).toHaveBeenCalledWith([f]);
  });
});

describe('Chips', () => {
  it('Chip remove is a sibling button; toggle has aria-pressed', () => {
    const rm = vi.fn(), t = vi.fn();
    W(<><Chip onRemove={rm}>Tag</Chip><ToggleChip selected={false} onToggle={t}>Hot</ToggleChip></>);
    fireEvent.click(screen.getByRole('button', { name: 'Remove Tag' })); expect(rm).toHaveBeenCalled();
    const hot = screen.getByRole('button', { name: 'Hot' }); expect(hot.getAttribute('aria-pressed')).toBe('false');
    fireEvent.click(hot); expect(t).toHaveBeenCalledWith(true);
  });
  it('ChipGroup single clears, multi toggles', () => {
    const one = vi.fn(), many = vi.fn(); const o = [{ value: 'a', label: 'A', count: 2 }, { value: 'b', label: 'B' }];
    W(<><ChipGroup label="s" options={o} value="a" onChange={one} /><ChipGroup label="m" multiple options={o} value={['a']} onChange={many} /></>);
    fireEvent.click(screen.getAllByRole('button', { name: /^A/ })[0]!); expect(one).toHaveBeenCalledWith('');
    fireEvent.click(screen.getAllByRole('button', { name: 'B' })[1]!); expect(many).toHaveBeenCalledWith(['a', 'b']);
  });
});

describe('ChoiceCard and Card', () => {
  it('ChoiceCard is a real radio', () => {
    const c = vi.fn(); W(<ChoiceCard name="p" checked={false} onChange={c} title="Pro" description="d" />);
    fireEvent.click(screen.getByRole('radio', { name: /Pro/ })); expect(c).toHaveBeenCalledWith(true);
  });
  it('clickable Card has one hit element, footer button stays separate', () => {
    const go = vi.fn(), buy = vi.fn();
    W(<Card title="Item" onClick={go} footer={<Button onClick={buy}>Buy</Button>} />);
    fireEvent.click(screen.getByRole('button', { name: 'Item' })); expect(go).toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Buy' })); expect(buy).toHaveBeenCalled(); expect(go).toHaveBeenCalledTimes(1);
  });
});

describe('Cell action, Input search, IconButton', () => {
  it('Cell action is a sibling of the main button', () => {
    const a = vi.fn(), m = vi.fn();
    W(<Cell onClick={m} action={<IconButton icon="close" label="Del" onClick={a} />}>Row</Cell>);
    const del = screen.getByRole('button', { name: 'Del' }), main = screen.getByRole('button', { name: /Row/ });
    expect(main.contains(del)).toBe(false); fireEvent.click(del); expect(a).toHaveBeenCalled(); expect(m).not.toHaveBeenCalled();
  });
  it('search input clears; error=true flags invalid', () => {
    const ch = vi.fn(); W(<><Input label="Q" type="search" defaultValue="abc" onChange={(e) => ch(e.target.value)} /><Input label="E" error={true} /></>);
    fireEvent.click(screen.getByRole('button', { name: /clear/i })); expect(ch).toHaveBeenLastCalledWith('');
    expect(screen.getByLabelText('E').getAttribute('aria-invalid')).toBe('true');
  });
  it('IconButton success tone', () => { W(<IconButton icon="check" label="ok" tone="success" />); expect(screen.getByRole('button').className).toContain('tnu-iconbtn--success'); });
});

describe('Segmented, Tabs, Switch', () => {
  it('disabled option and tooltip', () => {
    const c = vi.fn(); W(<SegmentedControl label="s" value="a" onChange={c} options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B', disabled: true, tooltip: 'Soon' }]} />);
    const b = screen.getByRole('radio', { name: 'B' }) as HTMLButtonElement; expect(b.disabled).toBe(true); expect(b.title).toBe('Soon');
  });
  it('scrollable Tabs render arrows', () => {
    const { container } = W(<Tabs label="t" scrollable value="a" onChange={() => {}} options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} />);
    expect(container.querySelector('.tnu-tabswrap__arrow--end')).not.toBeNull();
  });
  it('Switch count', () => { W(<Switch label="Auto" checked onChange={() => {}} count={3} />); expect(screen.getByText('3')).toBeTruthy(); });
});

describe('Data additions', () => {
  it('DataTable rest props, totalLabel, children; Pager totalLabel; StatCard node delta; Textarea highlights; Button ref', () => {
    const ref = createRef<HTMLAnchorElement>();
    W(<>
      <DataTable caption="c" data-testid="dt" data={[{ id: 1, n: 'x' }]} columns={[{ key: 'n', header: 'N' }]} rowKey={(r) => r.id} totalLabel="Total" >
        <tr><td>sum</td></tr>
      </DataTable>
      <Pager page={1} pageCount={3} onPage={() => {}} totalLabel="Total 9" />
      <StatCard label="L" value="1" delta={<b>vs prev</b>} />
      <Textarea label="T" value="hello world" onChange={() => {}} highlights={[{ start: 0, end: 5 }]} />
      <Button as="a" href="/f" download ref={ref as never}>Get</Button>
    </>);
    expect(screen.getByTestId('dt')).toBeTruthy(); expect(screen.getByText('Total 1')).toBeTruthy(); expect(screen.getByText('sum')).toBeTruthy();
    expect(screen.getByText('Total 9')).toBeTruthy(); expect(screen.getByText('vs prev')).toBeTruthy();
    expect(document.querySelector('mark.tnu-hl__mark')?.textContent).toBe('hello');
    expect(ref.current?.hasAttribute('download')).toBe(true);
  });
});
