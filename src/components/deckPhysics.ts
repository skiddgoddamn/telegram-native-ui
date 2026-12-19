/* Pure gesture math for ProfileDeck: rotation, progress, velocity, commit decision, spring and fling steps. No DOM, unit-tested. */

/** Max card rotation in degrees at a full card-width drag. */
export const MAX_ROTATE = 18;
/** A release faster than this (px/ms) in the drag direction commits even below the threshold. */
export const FLING_VELOCITY = 0.6;
/** ...but only after at least this much travel, so a flick in place is not a swipe. */
export const FLING_MIN_DX = 24;
/** Tap: total movement under TAP_SLOP px and shorter than TAP_MS. */
export const TAP_SLOP = 8;
export const TAP_MS = 300;
/** Velocity is measured over the last VELOCITY_WINDOW ms of the drag. */
export const VELOCITY_WINDOW = 100;

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Rotation (deg) about the bottom pivot, proportional to dx relative to the card width. */
export function rotationFor(dx: number, width: number): number {
  const w = Math.max(width, 240);
  return clamp((dx / w) * MAX_ROTATE, -MAX_ROTATE * 1.4, MAX_ROTATE * 1.4);
}

/** 0..1 drag progress: drives the stamps and the card behind. */
export function progressFor(dx: number, threshold: number): number {
  return clamp(Math.abs(dx) / Math.max(threshold, 1), 0, 1);
}

export interface Sample { t: number; x: number; y?: number }
/** Horizontal velocity in px/ms from the samples of the last VELOCITY_WINDOW ms (0 with fewer than two). */
export function velocityOf(samples: readonly Sample[], now = samples.at(-1)?.t ?? 0): number {
  const recent = samples.filter((s) => now - s.t <= VELOCITY_WINDOW);
  if (recent.length < 2) return 0;
  const a = recent[0]!, b = recent.at(-1)!;
  const dt = b.t - a.t;
  return dt > 0 ? (b.x - a.x) / dt : 0;
}

/** 2D velocity (px/ms) from the samples of the last VELOCITY_WINDOW ms; `y` missing counts as 0. */
export function velocity2(samples: readonly Sample[], now = samples.at(-1)?.t ?? 0): { vx: number; vy: number } {
  const recent = samples.filter((s) => now - s.t <= VELOCITY_WINDOW);
  if (recent.length < 2) return { vx: 0, vy: 0 };
  const a = recent[0]!, b = recent.at(-1)!;
  const dt = b.t - a.t;
  return dt > 0 ? { vx: (b.x - a.x) / dt, vy: ((b.y ?? 0) - (a.y ?? 0)) / dt } : { vx: 0, vy: 0 };
}

/** Extra spin (deg) the card picks up over a throw, on top of the drag rotation. */
export const THROW_SPIN = 24;
/** Steepest throw: |dy/dx| of the exit direction is capped so a card never drops straight down. */
export const MAX_THROW_SLOPE = 1.2;
/** Unit exit direction of a throw toward `dir`: the release velocity when it points that way and is fast enough, else the
 * drag offset, else straight sideways; the vertical part is capped (MAX_THROW_SLOPE) and the horizontal sign is always `dir`. */
export function throwDirection(dx: number, dy: number, vx: number, vy: number, dir: -1 | 1): { ux: number; uy: number } {
  let x = 1, y = 0;
  if (Math.sign(vx) === dir && Math.hypot(vx, vy) >= 0.3) { x = Math.abs(vx); y = vy; }
  else if (Math.sign(dx) === dir && Math.abs(dx) > 1) { x = Math.abs(dx); y = dy; }
  y = clamp(y / x, -MAX_THROW_SLOPE, MAX_THROW_SLOPE);
  const len = Math.hypot(1, y);
  return { ux: dir / len, uy: y / len };
}

/** Release decision: past the threshold (unless flung back hard), or flung fast enough in the drag direction. Returns the throw direction sign or 0 (snap back). */
export function commitDirection(dx: number, vx: number, threshold: number): -1 | 0 | 1 {
  const s = Math.sign(dx) as -1 | 0 | 1;
  if (s === 0) return 0;
  const backwards = Math.sign(vx) === -s && Math.abs(vx) >= FLING_VELOCITY;
  if (Math.abs(dx) >= threshold) return backwards ? 0 : s;
  if (Math.abs(dx) >= FLING_MIN_DX && Math.sign(vx) === s && Math.abs(vx) >= FLING_VELOCITY) return s;
  return 0;
}

/** Damped spring toward 0 (snap back). x px, v px/s, dt s. Semi-implicit Euler: stable at frame steps. */
export const SPRING = { stiffness: 420, damping: 30 } as const;
export function springStep(x: number, v: number, dt: number, k = SPRING.stiffness, c = SPRING.damping): { x: number; v: number } {
  const nv = v + (-k * x - c * v) * dt;
  return { x: x + nv * dt, v: nv };
}
export const springAtRest = (x: number, v: number) => Math.abs(x) < 0.5 && Math.abs(v) < 20;

/** Throw: keeps the release velocity (px/s) and accelerates in the throw direction, so a slow release still leaves in time. */
export const THROW_ACCEL = 9000; // px/s^2
export const THROW_MIN_SPEED = 1400; // px/s
export function throwStep(x: number, v: number, dir: -1 | 1, dt: number): { x: number; v: number } {
  const v0 = dir * Math.max(Math.abs(v) * (Math.sign(v) === dir ? 1 : 0), THROW_MIN_SPEED);
  const nv = v0 + dir * THROW_ACCEL * dt;
  return { x: x + nv * dt, v: nv };
}

/** True when the movement and duration of a pointer gesture make it a tap. */
export const isTap = (dist: number, ms: number) => dist < TAP_SLOP && ms < TAP_MS;

/* ---------- Page curl ----------
 * Geometry of a page folded by pulling corner C to point P (the approach of StPageFlip by Nodlik, MIT, https://github.com/Nodlik/StPageFlip,
 * reduced to a flat fold): the fold line is the perpendicular bisector of C→P; the part of the page on C's side of it is flipped over
 * (reflected across the fold line), the rest stays. Everything is expressed as clip-path polygons and one 2D matrix, so the browser only
 * composites transforms and clips. */
export type Pt = { x: number; y: number };
export interface Curl {
  /** Page part that stays (clip-path polygon, page coords). */ front: Pt[];
  /** Page part that is folded over (clip-path polygon, page coords; the flap shows it through `matrix`). */ flap: Pt[];
  /** Reflection across the fold line as CSS matrix(a, b, c, d, e, f) with transform-origin 0 0. */ matrix: [number, number, number, number, number, number];
  /** Midpoint of C→P (on the fold line) and the fold line angle in degrees (direction of the line, for shadow bands). */ mid: Pt; angle: number;
  /** Unit normal of the fold pointing from the folded side to the kept side. */ n: Pt;
}
/** Sutherland-Hodgman: keep the part of `poly` where (X - m)·n >= 0 (sign 1) or <= 0 (sign -1). */
export function clipHalf(poly: Pt[], m: Pt, n: Pt, sign: 1 | -1): Pt[] {
  const f = (p: Pt) => sign * ((p.x - m.x) * n.x + (p.y - m.y) * n.y);
  const out: Pt[] = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i]!, b = poly[(i + 1) % poly.length]!;
    const fa = f(a), fb = f(b);
    if (fa >= 0) out.push(a);
    if ((fa >= 0) !== (fb >= 0)) { const t = fa / (fa - fb); out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }); }
  }
  return out;
}
/** Fold of a w×h page whose corner (cx, cy) is pulled to (px, py); null when the corner has not moved. */
export function curlGeometry(w: number, h: number, c: Pt, p: Pt): Curl | null {
  const dx = p.x - c.x, dy = p.y - c.y, len = Math.hypot(dx, dy);
  if (len < 0.5) return null;
  const n = { x: dx / len, y: dy / len };
  const mid = { x: (c.x + p.x) / 2, y: (c.y + p.y) / 2 };
  const rect = [{ x: 0, y: 0 }, { x: w, y: 0 }, { x: w, y: h }, { x: 0, y: h }];
  /* Reflection across the line through `mid` with normal n: X' = X - 2((X - mid)·n) n. */
  const a = 1 - 2 * n.x * n.x, b = -2 * n.x * n.y, d = 1 - 2 * n.y * n.y;
  const k = 2 * (mid.x * n.x + mid.y * n.y);
  return { front: clipHalf(rect, mid, n, 1), flap: clipHalf(rect, mid, n, -1), matrix: [a, b, b, d, k * n.x, k * n.y], mid, angle: Math.atan2(n.x, -n.y) * 180 / Math.PI, n };
}
/** Point the grabbed corner is pulled to for a horizontal drag `x` (sign = direction) and a vertical finger offset `y`:
 * the corner also lifts a little as it travels, so the fold slants like a real page. */
export function curlTarget(w: number, h: number, x: number, y: number, top: boolean): { c: Pt; p: Pt } {
  const c = { x: x < 0 ? w : 0, y: top ? 0 : h };
  const lift = Math.min(Math.abs(x) * 0.18, h * 0.22) * (top ? 1 : -1);
  const vy = clamp(y * 0.5, -h * 0.3, h * 0.3);
  return { c, p: { x: c.x + x, y: c.y + lift + vy } };
}
export const polygon = (pts: Pt[]) => pts.length < 3 ? 'polygon(0 0, 0 0, 0 0)' : `polygon(${pts.map((q) => `${q.x.toFixed(1)}px ${q.y.toFixed(1)}px`).join(', ')})`;
