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

export interface Sample { t: number; x: number }
/** Horizontal velocity in px/ms from the samples of the last VELOCITY_WINDOW ms (0 with fewer than two). */
export function velocityOf(samples: readonly Sample[], now = samples.at(-1)?.t ?? 0): number {
  const recent = samples.filter((s) => now - s.t <= VELOCITY_WINDOW);
  if (recent.length < 2) return 0;
  const a = recent[0]!, b = recent.at(-1)!;
  const dt = b.t - a.t;
  return dt > 0 ? (b.x - a.x) / dt : 0;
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
