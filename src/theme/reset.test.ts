import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

const css = readFileSync('src/styles.css', 'utf8').replace(/\r\n/g, '\n');
describe('kit resets are zero-specificity', () => {
  it('element resets use :where(.tnu-root), so host styles on bare elements win whatever the load order', () => {
    expect(css).toContain(':where(.tnu-root) :where(button) {');
    expect(css).toContain(':where(.tnu-root) :where(button, input, textarea, select) {');
    expect(css).toContain(':where(.tnu-root) :where(:focus-visible) {');
    // no leftover reset with class specificity: `.tnu-root :where(...)` or `.tnu-root *`
    expect(css).not.toMatch(/^\.tnu-root\s+(:where\(|\*)/m);
  });
});
