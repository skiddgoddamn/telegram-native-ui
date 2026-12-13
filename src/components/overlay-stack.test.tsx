import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup, act } from '@testing-library/react';
import { useState } from 'react';
import { AppRoot, Button, ContextMenu, Drawer, Menu, Modal } from '../index';

afterEach(cleanup);
const esc = () => fireEvent.keyDown(document, { key: 'Escape' });
const settle = () => act(async () => { await new Promise((r) => setTimeout(r, 320)); });
const locked = () => document.documentElement.classList.contains('tnu-lock');

function MenuInModal({ onClose }: { onClose: () => void }) {
  return (
    <AppRoot>
      <Modal open onClose={onClose} title="Dlg">
        <Menu label="Actions" trigger={(p) => <button {...p}>menu</button>} items={[{ label: 'One' }]} />
      </Modal>
    </AppRoot>
  );
}

describe('overlay stack', () => {
  it('Esc closes only the Menu inside a Modal, the next Esc closes the Modal', async () => {
    const onClose = vi.fn();
    render(<MenuInModal onClose={onClose} />);
    await settle();
    fireEvent.click(screen.getByText('menu'));
    expect(screen.getByRole('menu')).toBeInTheDocument();
    esc();
    expect(onClose).not.toHaveBeenCalled();
    expect(screen.queryByRole('menu')).toBeNull();
    esc();
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('keeps the page scroll locked until the last overlay closes', async () => {
    function App() {
      const [d, setD] = useState(true), [m, setM] = useState(true);
      return (<AppRoot>
        <Drawer open={d} onClose={() => setD(false)} title="Drawer"><Button>in drawer</Button></Drawer>
        <Modal open={m} onClose={() => setM(false)} title="Modal">body</Modal>
      </AppRoot>);
    }
    render(<App />);
    await settle();
    expect(locked()).toBe(true);
    esc(); await settle();
    expect(screen.queryByRole('dialog', { name: 'Modal' })).toBeNull();
    expect(screen.getByRole('dialog', { name: 'Drawer' })).toBeInTheDocument();
    expect(locked()).toBe(true);
    esc(); await settle();
    expect(locked()).toBe(false);
  });

  it('only the top layer traps Tab and focus returns to the trigger', async () => {
    function App() {
      const [d, setD] = useState(true), [m, setM] = useState(false);
      return (<AppRoot>
        <Drawer open={d} onClose={() => setD(false)} title="Drawer"><button onClick={() => setM(true)}>open modal</button><button>last in drawer</button></Drawer>
        <Modal open={m} onClose={() => setM(false)} title="Modal"><button>only</button></Modal>
      </AppRoot>);
    }
    render(<App />);
    await settle();
    const trigger = screen.getByText('open modal');
    trigger.focus(); fireEvent.click(trigger); await settle();
    expect(screen.getByRole('dialog', { name: 'Modal' })).toBeInTheDocument();
    const last = screen.getByText('last in drawer'); last.focus();
    const ev = new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true });
    document.dispatchEvent(ev);
    expect(ev.defaultPrevented).toBe(false); // the drawer trap is idle while the modal is on top
    esc(); await settle();
    expect(trigger).toHaveFocus();
    expect(screen.getByRole('dialog', { name: 'Drawer' })).toBeInTheDocument();
  });

  it('a ContextMenu inside a Drawer closes first on Esc', async () => {
    const onClose = vi.fn();
    render(<AppRoot><Drawer open onClose={onClose} title="Drawer"><ContextMenu label="Row" items={[{ label: 'Pin' }]}><button data-testid="row">row</button></ContextMenu></Drawer></AppRoot>);
    await settle();
    fireEvent.contextMenu(screen.getByTestId('row'), { clientX: 10, clientY: 10 });
    expect(screen.getByRole('menu', { name: 'Row' })).toBeInTheDocument();
    esc();
    expect(screen.queryByRole('menu')).toBeNull();
    expect(onClose).not.toHaveBeenCalled();
    esc();
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
