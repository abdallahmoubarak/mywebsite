/** Share of the journey, on each side of a stop, that is spent standing at it. */
export const DWELL = 0.25;

/**
 * Turns scroll into a position along the stops: 0 is the first stop, 1 the second, 1.5 halfway to the third.
 * Each range is the distance from the top of the window to where a stop's card starts and stops being pinned.
 */
export function progressAt(ranges: (readonly [start: number, end: number])[]) {
  const last = ranges.length - 1;
  for (let i = 0; i <= last; i++) {
    const [start, end] = ranges[i];
    if (start > 0) {
      if (i === 0) return 0;
      const from = ranges[i - 1][1];
      return i - DWELL - (1 - 2 * DWELL) * (start / (start - from));
    }
    if (end >= 0) {
      const inside = -start / (end - start);
      const at = i - DWELL + 2 * DWELL * inside;
      return Math.min(last, Math.max(0, at));
    }
  }
  return last;
}

/** Camera position: stands still while a card is pinned, then eases to the next stop. */
export function cameraAt(progress: number) {
  const i = Math.floor(progress);
  const t = Math.min(1, Math.max(0, (progress - i - DWELL) / (1 - 2 * DWELL)));
  return i + t * t * (3 - 2 * t);
}
