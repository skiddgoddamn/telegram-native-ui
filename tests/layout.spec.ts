import { test, expect, type Page } from '@playwright/test';

/** Geometry contracts of the layout system, measured on stories/patterns/Layout at phone and desktop width, in both appearances. */
const looks = [['cabinet', 'host:web;appearance:cabinet;scheme:light'], ['telegram', 'host:platform;platform:ios;appearance:telegram;scheme:light']] as const;
const widths = [390, 1440];
async function open(page: Page, id: string, globals: string, width: number) {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width, height: 900 });
  await page.goto(`/iframe.html?id=patterns-layout--${id}&viewMode=story&globals=${globals}`);
  await page.waitForSelector('.tnu-root');
  await page.waitForTimeout(350);
}
const noSideScroll = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

for (const [look, g] of looks) for (const w of widths) {
  const tag = `${look} ${w}`;

  test(`sections keep one gap with and without a List (${tag})`, async ({ page }) => {
    const gaps = async (id: string) => { await open(page, id, g, w); return page.evaluate(() => { const s = [...document.querySelectorAll<HTMLElement>('.tnu-section')]; return { gaps: s.slice(1).map((el, i) => Math.round(el.getBoundingClientRect().top - s[i]!.getBoundingClientRect().bottom)), left: Math.round(s[0]!.getBoundingClientRect().left), right: Math.round(document.documentElement.clientWidth - s[0]!.getBoundingClientRect().right), rowGap: getComputedStyle(s[0]!.querySelector('.tnu-section__body')!).rowGap }; }); };
    const bare = await gaps('stacked-sections'), listed = await gaps('sections-in-list');
    expect(new Set(bare.gaps)).toEqual(new Set([12]));
    expect(bare.gaps).toEqual(listed.gaps);
    expect([bare.left, bare.right]).toEqual([16, 16]);
    expect([listed.left, listed.right]).toEqual([16, 16]);
    expect(['0px', 'normal']).toContain(bare.rowGap);
  });

  test(`trailing controls are centred, share one edge and never make a row taller (${tag})`, async ({ page }) => {
    await open(page, 'cell-trailing', g, w);
    const rows = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('[data-testid=trailing] .tnu-cell')].map((c) => {
      const cb = c.getBoundingClientRect(); const t = [...c.querySelectorAll<HTMLElement>('.tnu-cell__action > *, .tnu-cell__after > *')].pop();
      const gl = t ? (t.matches('.tnu-iconbtn') ? t.querySelector('svg')! : t).getBoundingClientRect() : null;
      return { h: cb.height, dy: gl ? gl.top + gl.height / 2 - (cb.top + cb.height / 2) : 0, edge: gl ? cb.right - gl.right : null, inside: !gl || (gl.left >= cb.left - 0.5 && gl.right <= cb.right + 0.5), lines: c.querySelector('.tnu-cell__title')!.getClientRects().length };
    }));
    const single = [0, 1, 5, 6, 7, 8].map((i) => rows[i]!); /* one-line rows: icon buttons of both sizes, a switch, a badge, a value */
    expect(new Set(single.map((r) => r.h)).size).toBe(1);
    for (const r of rows) { expect(Math.abs(r.dy)).toBeLessThanOrEqual(0.75); expect(r.inside).toBe(true); }
    const edges = single.map((r) => r.edge).filter((e): e is number => e !== null && e < 30);
    expect(Math.max(...edges) - Math.min(...edges)).toBeLessThanOrEqual(1);
    expect(await noSideScroll(page)).toBe(true);
  });

  test(`long content stays inside its container (${tag})`, async ({ page }) => {
    for (const id of ['overflow-safe', 'badges', 'cell-trailing']) {
      await open(page, id, g, w);
      const out = await page.evaluate(() => {
        const bad: string[] = [];
        for (const box of document.querySelectorAll<HTMLElement>('.tnu-section, .tnu-card')) {
          const pb = box.getBoundingClientRect();
          for (const el of box.querySelectorAll<HTMLElement>('*')) { const b = el.getBoundingClientRect(); if (b.width && (b.right > pb.right + 1 || b.left < pb.left - 1) && !el.closest('.tnu-sr')) bad.push(`${el.className} ${Math.round(b.left)}..${Math.round(b.right)} in ${Math.round(pb.left)}..${Math.round(pb.right)}`); }
        }
        return bad;
      });
      expect(out, id).toEqual([]);
      expect(await noSideScroll(page), id).toBe(true);
    }
  });

  test(`the segmented control is the same on a page, in a section and in a card (${tag})`, async ({ page }) => {
    await open(page, 'segmented-surfaces', g, w);
    const m = await page.evaluate(() => ['seg-page', 'seg-section', 'seg-card'].map((id) => { const el = document.querySelector<HTMLElement>(`[data-testid=${id}] .tnu-seg`) ?? document.querySelector<HTMLElement>(`[data-testid=${id}].tnu-seg`)!; const cs = getComputedStyle(el); return [Math.round(el.getBoundingClientRect().height), cs.borderTopLeftRadius, cs.backgroundColor, cs.paddingTop].join('|'); }));
    expect(m[1]).toBe(m[0]); expect(m[2]).toBe(m[0]);
    expect(m[0]).not.toContain('rgba(0, 0, 0, 0)');
  });

  test(`a form in a dialog has an even rhythm, one field outline and a filled primary button (${tag})`, async ({ page }) => {
    await open(page, 'form-in-modal', g, w);
    const m = await page.evaluate(() => {
      const body = document.querySelector<HTMLElement>('.tnu-modal__body')!, modal = document.querySelector<HTMLElement>('.tnu-modal')!.getBoundingClientRect();
      const kids = [...body.children] as HTMLElement[];
      const input = body.querySelector<HTMLElement>('.tnu-input')!; input.focus();
      const ics = getComputedStyle(input), ccs = getComputedStyle(input.closest('.tnu-field__control')!);
      const btns = [...document.querySelectorAll<HTMLElement>('.tnu-modal__actions .tnu-btn')]; const primary = btns[0]!, plain = btns[1]!;
      return { gaps: kids.slice(1).map((el, i) => Math.round(el.getBoundingClientRect().top - kids[i]!.getBoundingClientRect().bottom)), fits: modal.top >= 0 && modal.bottom <= innerHeight && modal.left >= 0 && modal.right <= innerWidth, inside: kids.every((k) => { const b = k.getBoundingClientRect(); return b.left >= modal.left && b.right <= modal.right; }),
        inner: [ics.outlineStyle, ics.borderTopWidth, ics.boxShadow].join('|'), ring: ccs.boxShadow !== 'none', primary: getComputedStyle(primary).backgroundColor, plain: getComputedStyle(plain).backgroundColor, group: getComputedStyle(body.querySelector('.tnu-section__body')!).backgroundColor };
    });
    expect(new Set(m.gaps)).toEqual(new Set([12]));
    expect(m.fits).toBe(true); expect(m.inside).toBe(true);
    expect(m.inner).toBe('none|0px|none'); expect(m.ring).toBe(true);
    expect(m.primary).not.toBe('rgba(0, 0, 0, 0)'); expect(m.plain).toBe('rgba(0, 0, 0, 0)');
    expect(m.group).not.toBe('rgba(0, 0, 0, 0)');
  });

  test(`the header description wraps and starts on the title edge (${tag})`, async ({ page }) => {
    await open(page, 'header-with-description', g, w);
    const m = await page.evaluate(() => { const r = (s: string) => document.querySelector<HTMLElement>(s)!.getBoundingClientRect(); const d = document.querySelector<HTMLElement>('.tnu-pagehead__desc')!; const range = document.createRange(); range.selectNodeContents(d); return { title: Math.round(r('.tnu-pagehead__title').left), desc: Math.round(range.getBoundingClientRect().left), card: Math.round(r('.tnu-section__body').left), action: Math.round(innerWidth - r('.tnu-pagehead .tnu-btn').right), clipped: d.scrollWidth > d.clientWidth + 1 }; });
    expect(m.desc).toBe(m.title); expect(m.title).toBe(m.card); expect(m.action).toBe(16); expect(m.clipped).toBe(false);
  });
}

for (const w of widths) {
  test(`kit islands in a host page keep their gaps and resist host heading styles (${w})`, async ({ page }) => {
    await open(page, 'embedded-islands', 'host:web', w);
    const m = await page.evaluate(() => { const r = (id: string) => document.querySelector<HTMLElement>(`[data-testid=${id}]`)!.getBoundingClientRect(); const h = document.querySelector<HTMLElement>('[data-testid=island-b] .tnu-section__header')!; const plain = document.querySelector<HTMLElement>('[data-testid=island-plain]')!; return { between: Math.round(r('island-b').top - r('island-a').bottom), below: Math.round(r('host-card').top - r('island-b').bottom), headerFs: getComputedStyle(h).fontSize, headerMb: getComputedStyle(h).marginBottom, plainText: Math.round(plain.querySelector('.tnu-cell__title')!.getBoundingClientRect().left), hostHeading: Math.round(document.querySelector('[data-testid=host-card] h2')!.getBoundingClientRect().left) }; });
    expect(m.between).toBe(12); expect(m.below).toBeGreaterThanOrEqual(12);
    expect(m.headerFs).toBe('14px'); expect(m.headerMb).toBe('0px');
    expect(m.plainText).toBe(m.hostHeading);
  });

  test(`a dialog opened from an island in a clipped, transformed container covers the viewport (${w})`, async ({ page }) => {
    await open(page, 'island-overlay', 'host:web', w);
    const m = await page.evaluate(() => { const o = document.querySelector<HTMLElement>('.tnu-overlay')!, b = o.getBoundingClientRect(), d = document.querySelector<HTMLElement>('.tnu-modal')!.getBoundingClientRect(); return { host: o.parentElement!.className, body: o.parentElement!.parentElement === document.body, full: Math.round(b.width) === innerWidth && Math.round(b.height) === innerHeight, centred: Math.abs(d.left + d.width / 2 - innerWidth / 2) < 1, font: getComputedStyle(o).fontFamily === getComputedStyle(document.querySelector('.host')!).fontFamily }; });
    expect(m.host).toContain('tnu-portalhost'); expect(m.body).toBe(true); expect(m.full).toBe(true); expect(m.centred).toBe(true); expect(m.font).toBe(true);
  });
}

for (const [look, g] of looks) for (const w of widths) {
  const tag = `${look} ${w}`;
  test(`a host can still move the trailing part to its own line (${tag})`, async ({ page }) => {
    await open(page, 'overflow-safe', g, w);
    const r = await page.evaluate(() => {
      const c = document.querySelector<HTMLElement>('[data-testid=ovf] .tnu-cell')!; const main = c.querySelector<HTMLElement>('.tnu-cell__main')!, after = c.querySelector<HTMLElement>('.tnu-cell__after')!;
      const share = main.getBoundingClientRect().width / c.getBoundingClientRect().width;
      c.style.flexWrap = 'wrap'; after.style.flexBasis = '100%';
      return { share, below: after.getBoundingClientRect().top >= main.getBoundingClientRect().bottom - 0.5, mainWide: main.getBoundingClientRect().width > c.getBoundingClientRect().width * 0.7 };
    });
    expect(r.share).toBeGreaterThanOrEqual(0.33); /* 40% of the content box */
    expect(r).toMatchObject({ below: true, mainWide: true });
  });
}

test('the sticky cabinet sidebar footer is opaque, so navigation never shows through it', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 480 });
  await page.goto('/iframe.html?id=patterns-cabinet-shell--desktop&viewMode=story&globals=host:web;appearance:cabinet;scheme:light');
  const footer = page.locator('.tnu-shell__side .tnu-sidebar__footer');
  await footer.waitFor();
  expect(await footer.evaluate((el) => getComputedStyle(el).backgroundColor)).not.toBe('rgba(0, 0, 0, 0)');
});

for (const [pointer, touch, min] of [['touch', true, 44], ['mouse', false, 0]] as const) {
  test.describe(`SegmentedControl ${pointer}`, () => {
    test.use({ hasTouch: touch, isMobile: touch });
    for (const width of widths) test(`segment height and centred text at ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/iframe.html?id=components-segmentedcontrol--touch-targets&viewMode=story&globals=host:web;appearance:cabinet;scheme:light');
      await page.waitForSelector('.tnu-seg__item');
      const items = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('[data-testid^=seg-] .tnu-seg__item')].map((it) => {
        const range = document.createRange(); range.selectNodeContents(it.firstChild!);
        const box = it.getBoundingClientRect(), text = range.getBoundingClientRect();
        return { row: it.closest('[data-testid]')!.getAttribute('data-testid'), h: box.height, off: Math.abs((text.top - box.top) - (box.bottom - text.bottom)) };
      }));
      expect(items).toHaveLength(6);
      for (const i of items) {
        expect(i.off, `${i.row} text centred`).toBeLessThanOrEqual(1);
        if (touch) expect(i.h, `${i.row} touch height`).toBeGreaterThanOrEqual(min);
        else expect(i.h, `${i.row} mouse height`).toBeLessThan(44);
      }
    });
  });
}
