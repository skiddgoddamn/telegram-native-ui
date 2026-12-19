import { describe, it, expect } from 'vitest';
import { rotationFor, progressFor, velocityOf, commitDirection, springStep, springAtRest, throwStep, throwDirection, velocity2, isTap, MAX_ROTATE, curlGeometry, curlTarget, polygon } from './deckPhysics';

describe('deckPhysics', () => {
  it('rotation is proportional to dx over width and clamped', () => {
    expect(rotationFor(0, 300)).toBe(0);
    expect(rotationFor(300, 300)).toBeCloseTo(MAX_ROTATE);
    expect(rotationFor(-150, 300)).toBeCloseTo(-MAX_ROTATE / 2);
    expect(rotationFor(5000, 300)).toBeCloseTo(MAX_ROTATE * 1.4);
  });
  it('progress is |dx|/threshold clamped to 0..1', () => {
    expect(progressFor(48, 96)).toBe(0.5); expect(progressFor(-200, 96)).toBe(1);
  });
  it('velocity uses only the last 100ms', () => {
    expect(velocityOf([{ t: 0, x: 0 }, { t: 200, x: 0 }, { t: 250, x: 50 }, { t: 300, x: 100 }])).toBeCloseTo(1);
    expect(velocityOf([{ t: 0, x: 0 }])).toBe(0);
  });
  it('commit: threshold, fling, and fling-back cancels', () => {
    expect(commitDirection(100, 0, 96)).toBe(1);
    expect(commitDirection(-100, 0, 96)).toBe(-1);
    expect(commitDirection(40, 0.1, 96)).toBe(0);
    expect(commitDirection(40, 0.8, 96)).toBe(1); // fast fling below threshold
    expect(commitDirection(10, 2, 96)).toBe(0); // too little travel
    expect(commitDirection(120, -1, 96)).toBe(0); // flung back hard
    expect(commitDirection(0, 5, 96)).toBe(0);
  });
  it('spring settles at 0 in under a second without blowing up', () => {
    let s = { x: 120, v: 0 }, t = 0;
    while (!springAtRest(s.x, s.v) && t < 2) { s = springStep(s.x, s.v, 1 / 60); t += 1 / 60; expect(Math.abs(s.x)).toBeLessThan(130); }
    expect(t).toBeLessThan(1);
  });
  it('throw leaves a 390px screen within 300ms even from rest, keeping a fast release speed', () => {
    let s = { x: 0, v: 0 }, t = 0;
    while (Math.abs(s.x) < 390 * 1.5 + 40) { s = throwStep(s.x, s.v, 1, 1 / 60); t += 1 / 60; }
    expect(t).toBeLessThan(0.3);
    expect(throwStep(0, -3000, -1, 0.016).v).toBeLessThan(-3000);
  });
  it('tap: < 8px and < 300ms', () => {
    expect(isTap(3, 100)).toBe(true); expect(isTap(9, 100)).toBe(false); expect(isTap(2, 400)).toBe(false);
  });
});

describe('diagonal throw', () => {
  it('velocity2 reads both axes', () => {
    expect(velocity2([{ t: 0, x: 0, y: 0 }, { t: 50, x: 50, y: -25 }])).toEqual({ vx: 1, vy: -0.5 });
    expect(velocity2([{ t: 0, x: 0 }])).toEqual({ vx: 0, vy: 0 });
  });
  it('follows the release velocity, falls back to the offset, caps the slope, keeps the horizontal sign', () => {
    const a = throwDirection(100, 0, 1, 1, 1); expect(a.ux).toBeCloseTo(Math.SQRT1_2); expect(a.uy).toBeCloseTo(Math.SQRT1_2);
    const b = throwDirection(-120, -60, 0, 0, -1); expect(b.ux).toBeLessThan(0); expect(b.uy).toBeLessThan(0); expect(b.uy / b.ux).toBeCloseTo(0.5);
    const c = throwDirection(10, 0, 0.1, 5, 1); expect(Math.abs(c.uy / c.ux)).toBeCloseTo(1.2);
    expect(throwDirection(0, 0, 0, 0, 1)).toEqual({ ux: 1, uy: 0 });
    expect(throwDirection(80, 40, -2, 0, 1).ux).toBeGreaterThan(0);
  });
});

describe('page curl geometry', () => {
  it('edge pull: vertical fold at the midpoint, flap reflects the corner onto the finger', () => {
    const g = curlGeometry(300, 400, { x: 300, y: 400 }, { x: 200, y: 400 })!;
    expect(g.mid).toEqual({ x: 250, y: 400 });
    const [a, b, c, d, e, f] = g.matrix;
    expect(a * 300 + c * 400 + e).toBeCloseTo(200); expect(b * 300 + d * 400 + f).toBeCloseTo(400);
    expect(Math.max(...g.front.map((p) => p.x))).toBeCloseTo(250);
    expect(Math.min(...g.flap.map((p) => p.x))).toBeCloseTo(250);
  });
  it('no curl at rest; full pull leaves no front', () => {
    expect(curlGeometry(300, 400, { x: 300, y: 400 }, { x: 300, y: 400 })).toBeNull();
    expect(curlGeometry(300, 400, { x: 300, y: 400 }, { x: -320, y: 400 })!.front.length).toBe(0);
  });
  it('target: corner on the pulled edge, lifts as it travels, clamped', () => {
    const t = curlTarget(300, 400, -100, 0, false);
    expect(t.c).toEqual({ x: 300, y: 400 }); expect(t.p.x).toBe(200); expect(t.p.y).toBeLessThan(400);
    expect(curlTarget(300, 400, 100, 0, true).c).toEqual({ x: 0, y: 0 });
    expect(polygon([])).toBe('polygon(0 0, 0 0, 0 0)');
  });
});
