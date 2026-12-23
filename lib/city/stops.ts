/** Camera views, in the order of `places.ts`, with the whole city first and last. */
export type View = {
  /** What the camera looks at. */
  at: [x: number, y: number, z: number];
  /** Degrees around and above it, then the distance. */
  turn: number;
  tilt: number;
  far: number;
  /** Tappable box around the place: center and size. */
  hit?: [x: number, y: number, z: number, w: number, h: number, d: number];
};

export const views: View[] = [
  { at: [2.5, 1, 0], turn: 24, tilt: 26, far: 74 },
  { at: [1, 8.2, -1.5], turn: 24, tilt: 17, far: 17, hit: [1, 5, -1.5, 5.6, 10, 5] },
  { at: [12, 2.6, 0], turn: -20, tilt: 16, far: 20, hit: [12, 2, -2, 7.6, 5, 5.6] },
  { at: [3, 1.2, 4.6], turn: -20, tilt: 17, far: 14, hit: [3, 1.2, 4.7, 5, 2.6, 2] },
  { at: [-6.4, 1.6, 9.2], turn: 14, tilt: 18, far: 15, hit: [-6.5, 1.8, 8.6, 7, 4, 6] },
  { at: [-27, 1.8, 0.5], turn: -36, tilt: 13, far: 27, hit: [-25, 2, 1, 12, 7, 18] },
  { at: [4, 1, 0], turn: -16, tilt: 22, far: 74 },
];
