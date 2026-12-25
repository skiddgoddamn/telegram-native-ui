import { readFileSync } from 'node:fs';
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { AppRoot, Badge, Button, Cell, Modal, PageHeader, Section, useToast } from '../index';

const css = readFileSync('src/styles.css', 'utf8');
const tokens = readFileSync('src/tokens.css', 'utf8');
afterEach(() => { cleanup(); document.querySelectorAll('.tnu-portalhost').forEach((n) => n.remove()); });

describe('layout system: tokens and section anatomy', () => {
  it('has one inset and one rhythm, and the cell padding follows the inset', () => {
    expect(tokens).toMatch(/--tnu-inset: 16px; --tnu-stack-gap: 12px; --tnu-section-gap: 12px; --tnu-modal-px: 20px;/);
    expect(tokens.match(/--tnu-cell-px: var\(--tnu-inset\)/g)?.length).toBe(2);
    expect(css).toMatch(/\.tnu-list \{[^}]*gap: var\(--tnu-stack-gap\); padding: 12px var\(--tnu-inset\)/);
  });
  it('the section body is the surface: no page-coloured gap between rows, no opaque fill forced on children', () => {
    expect(css).toMatch(/\.tnu-section__body \{ display: flex; flex-direction: column; gap: 0; background: var\(--tg-section-bg\);/);
    expect(css).not.toMatch(/\.tnu-section__body > \* \{ background: var\(--tg-section-bg\)/);
  });
  it('sections space themselves once: by margin outside a List, by the List gap inside it, and across neighbouring islands', () => {
    expect(css).toMatch(/\.tnu-section \+ \.tnu-section, \.tnu-root:has\(> \.tnu-section:last-child, > \.tnu-section \+ \.tnu-toasts:last-child\) \+ \.tnu-root > \.tnu-section:first-child \{ margin-top: var\(--tnu-section-gap\); \}/);
    expect(css).toMatch(/\.tnu-list > \.tnu-section \{ margin-top: 0; \}/);
    expect(css).toMatch(/\.tnu-page > \.tnu-section \{ margin-inline: var\(--tnu-inset\); \}/);
  });
  it('Section variant sets the surface class; fill is automatic inside dialogs, sheets, drawers, cards and popovers', () => {
    const { container } = render(<AppRoot><Section variant="fill"><Cell>A</Cell></Section><Section variant="plain"><Cell>B</Cell></Section><Section><Cell>C</Cell></Section></AppRoot>);
    const s = container.querySelectorAll('.tnu-section');
    expect([...s].map((el) => el.className)).toEqual(['tnu-section tnu-section--fill', 'tnu-section tnu-section--plain', 'tnu-section']);
    expect(css).toMatch(/:is\(\.tnu-modal__body, \.tnu-sheet__body, \.tnu-drawer__body, \.tnu-card__body, \.tnu-pop\) \.tnu-section:not\(\.tnu-section--card, \.tnu-section--plain, \.tnu-section--outline\) > \.tnu-section__body \{ background: var\(--tnu-fill\); \}/);
    expect(css).toMatch(/\.tnu-section--plain \{ --tnu-cell-px: 0px; \}/);
  });
});

describe('layout system: cells, badges, header', () => {
  it('trailing parts shrink and wrap instead of pushing the row out, and controls do not inflate the row', () => {
    expect(css).toMatch(/\.tnu-cell__main \{ min-width: 40%; \}/);
    expect(css).toMatch(/\.tnu-cell__after \{ flex: 0 1 auto; min-width: 0; overflow-wrap/);
    expect(css).toMatch(/\.tnu-cell__action \{ flex: 0 1 auto; min-width: 0; max-width: 60%; \}/);
    expect(css).toMatch(/\.tnu-cell__after > :is\(\.tnu-iconbtn, \.tnu-btn\), \.tnu-cell__action > :is\(\.tnu-iconbtn, \.tnu-btn\) \{ margin-block: -8px;/);
    expect(css).toMatch(/\.tnu-cell__title \{ overflow: visible; overflow-x: clip; \}/);
  });
  it('Badge is a status pill: soft and solid variants, extra attributes pass through', () => {
    render(<AppRoot><Badge tone="success" variant="soft" title="Paid in full">Paid</Badge><Badge variant="solid" tone="danger">Failed</Badge></AppRoot>);
    const paid = screen.getByText('Paid');
    expect(paid.className).toBe('tnu-badge tnu-badge--success tnu-badge--soft'); expect(paid.getAttribute('title')).toBe('Paid in full');
    expect(screen.getByText('Failed').className).toContain('tnu-badge--solid');
    expect(css).toMatch(/\.tnu-badge \{ flex: 0 1 auto; max-width: 100%;[^}]*text-overflow: ellipsis/);
  });
  it('PageHeader description is a wrapping paragraph under the title row', () => {
    const { container } = render(<AppRoot><PageHeader title="Billing" description="Plan and invoices" /></AppRoot>);
    const d = container.querySelector('p.tnu-pagehead__desc')!;
    expect(d.textContent).toBe('Plan and invoices'); expect(d.parentElement!.className).toContain('tnu-pagehead');
    expect(render(<AppRoot><PageHeader title="T" /></AppRoot>).container.querySelector('.tnu-pagehead__desc')).toBeNull();
    expect(css).toMatch(/\.tnu-pagehead__desc \{ grid-column: 1 \/ -1;/);
  });
});

describe('layout system: dialogs', () => {
  it('footer buttons keep the fill of their variant; the body scrolls and has a rhythm', () => {
    expect(css).toMatch(/\.tnu-modal__actions \.tnu-btn--filled \{ background: var\(--tnu-button\); color: var\(--tg-button-text\);/);
    expect(css).toMatch(/\.tnu-modal \{ display: flex; flex-direction: column; max-height: calc\(100dvh - 48px\);/);
    expect(css).toMatch(/\.tnu-modal__body \{ min-height: 0; overflow-y: auto;/);
    expect(css).toMatch(/:is\(\.tnu-modal__body, \.tnu-sheet__body\) > :is\(\.tnu-btn--stretched, \.tnu-filepick--stretched\):not\(:first-child\) \{ margin-top: var\(--tnu-stack-gap\); \}/);
  });
  it('a full-page root hosts its own overlays', () => {
    const { container } = render(<AppRoot><Modal open title="T" onClose={() => {}} actions={<Button>OK</Button>}>Body</Modal></AppRoot>);
    expect(container.querySelector('.tnu-root .tnu-modal')).toBeTruthy();
    expect(document.querySelector('.tnu-portalhost')).toBeNull();
  });
  it('an embedded island sends overlays to a body-level host that mirrors its theme', () => {
    const { container } = render(<div id="clip"><AppRoot embedded appearance="cabinet" scheme="dark" className="brand"><Modal open title="T" onClose={() => {}}>Body</Modal></AppRoot></div>);
    const host = document.querySelector<HTMLElement>('.tnu-portalhost')!;
    expect(host.parentElement).toBe(document.body);
    expect(host.querySelector('.tnu-modal')).toBeTruthy();
    expect(container.querySelector('.tnu-modal')).toBeNull();
    expect(host.classList.contains('tnu-root')).toBe(true); expect(host.classList.contains('brand')).toBe(true);
    expect(host.getAttribute('data-scheme')).toBe('dark'); expect(host.getAttribute('data-appearance')).toBe('cabinet'); expect(host.hasAttribute('data-embedded')).toBe(true);
  });
  it('the mirror follows the island when its scheme changes', async () => {
    const ui = (s: 'light' | 'dark') => <AppRoot embedded scheme={s}><Modal open title="T" onClose={() => {}}>Body</Modal></AppRoot>;
    const { rerender } = render(ui('light'));
    expect(document.querySelector('.tnu-portalhost')!.getAttribute('data-scheme')).toBe('light');
    rerender(ui('dark'));
    await new Promise((r) => setTimeout(r, 0));
    expect(document.querySelector('.tnu-portalhost')!.getAttribute('data-scheme')).toBe('dark');
  });

  it('toasts of an embedded island render in the same body-level host, a full-page root keeps its own', () => {
    const Btn = () => { const t = useToast(); return <button onClick={() => t.show('Saved')}>go</button>; };
    const a = render(<div id="clip"><AppRoot embedded appearance="cabinet"><Btn /></AppRoot></div>);
    expect(a.container.querySelector('.tnu-toasts')).toBeNull();
    expect(document.querySelector('.tnu-portalhost')).toBeNull();
    fireEvent.click(screen.getByText('go'));
    const host = document.querySelector<HTMLElement>('.tnu-portalhost')!;
    expect(host.parentElement).toBe(document.body);
    expect(host.querySelector('.tnu-toasts .tnu-toast')!.textContent).toContain('Saved');
    expect(a.container.querySelector('.tnu-toast')).toBeNull();
    expect(host.getAttribute('data-appearance')).toBe('cabinet');
    a.unmount(); host.remove();
    const b = render(<AppRoot><Btn /></AppRoot>);
    fireEvent.click(screen.getByText('go'));
    expect(b.container.querySelector('.tnu-root > .tnu-toasts .tnu-toast')).toBeTruthy();
    expect(document.querySelector('.tnu-portalhost')).toBeNull();
  });
});
