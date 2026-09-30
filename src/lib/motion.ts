/* shared timeline helpers for the rAF-driven intro scenes */

export const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** 0 -> 1 progress of t through the [start, end] window */
export const prog = (t: number, [a, b]: readonly [number, number]) => clamp((t - a) / (b - a));
export const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
export const lerp = (a: number, b: number, x: number) => a + (b - a) * x;
