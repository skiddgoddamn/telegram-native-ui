import { render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FolderTabs, Tabs } from './primitives';

const opts = ['a', 'b', 'c', 'd'].map((v) => ({ value: v, label: v }));
const rect = (left: number, width: number) => ({ left, width, right: left + width, top: 0, bottom: 0, height: 0, x: left, y: 0, toJSON: () => '' }) as DOMRect;
/** A 200px strip at x=0; the items lie 100px apart, rightwards (`dir` 1) or leftwards as in RTL (`dir` -1). */
function layout(dir: 1 | -1) {
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
    const k = opts.findIndex((o) => o.value === this.textContent && this.getAttribute('role') === 'tab');
    return k < 0 ? rect(0, 200) : rect(dir > 0 ? k * 100 : 100 - k * 100, 100);
  });
}

describe.each([
  ['Tabs', (value: string) => <Tabs scrollable label="t" value={value} onChange={() => {}} options={opts} />],
  ['FolderTabs', (value: string) => <FolderTabs label="t" value={value} onChange={() => {}} folders={opts} />],
])('%s keeps the active tab in view without scrolling the page', (_, ui) => {
  const native = Element.prototype.scrollIntoView;
  afterEach(() => { vi.restoreAllMocks(); Element.prototype.scrollIntoView = native; });

  it.each([[1, 150], [-1, -150]] as const)('moves only the strip (direction %i)', (dir, left) => {
    const siv = vi.fn(); Element.prototype.scrollIntoView = siv;
    layout(dir);
    const { container, rerender } = render(ui('c'));
    const strip = container.querySelector('[role="tablist"]') as HTMLElement;
    expect(strip.scrollLeft).toBe(left);
    strip.scrollLeft = 0; rerender(ui('d'));
    expect(strip.scrollLeft).toBe(left + dir * 100);
    expect(siv).not.toHaveBeenCalled();
  });
});
