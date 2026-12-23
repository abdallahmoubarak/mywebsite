import * as THREE from "three";
import { ALWAYS, Kit, seeded } from "./kit";
import { views } from "./stops";

const STONE = [0xf0dcc0, 0xe8c9a4, 0xe2b892, 0xf4e7d3, 0xd9b99b, 0xcfd6cc, 0xe9d2c0];
const CURTAIN = [0x2f7d5b, 0xd9793b, 0x2f6ea3, 0xb84a3c];
const LAMP = 0xffc873;
const last = views.length - 1;

/** Lights near a stop come on as the camera arrives there. */
function lightTime(x: number, z: number, random: number) {
  let nearest = 1;
  let best = Infinity;
  for (let i = 1; i < last; i++) {
    const d = Math.hypot(views[i].at[0] - x, views[i].at[2] - z);
    if (d < best) [best, nearest] = [d, i];
  }
  return (nearest - 0.45 + random * 0.4) / last;
}

type House = { x: number; z: number; w: number; d: number; floors: number };

/** The parts of the city that never move. Also returns where the halos and roof cables go. */
export function buildBlock() {
  const kit = new Kit();
  const rnd = seeded(1992);
  const pick = <T,>(list: T[]) => list[Math.floor(rnd() * list.length)];
  const halos: { at: THREE.Vector3; on: number; size: number }[] = [];
  const roofs: THREE.Vector3[] = [];

  const lampAt = (x: number, y: number, z: number, size = 2.2, on = lightTime(x, z, rnd())) => {
    halos.push({ at: new THREE.Vector3(x, y, z), on, size });
    return on;
  };

  const waterTank = (x: number, y: number, z: number, color = pick([0x2c78b8, 0xf3f0e8, 0x2c78b8, 0x30383c])) => {
    kit.box([0.75, 0.25, 0.75], [x, y, z], 0x8d8577);
    kit.tube(0.36, 0.38, 0.8, [x, y + 0.25, z], color, 12);
    kit.tube(0.12, 0.34, 0.14, [x, y + 1.05, z], color, 12);
  };

  const curtain = (x: number, y: number, z: number, w: number, color: number) => {
    const n = Math.round(w / 0.16);
    for (let i = 0; i < n; i++) kit.box([w / n, 0.62, 0.04], [x - w / 2 + (i + 0.5) * (w / n), y, z], i % 2 ? 0xf5eee0 : color);
  };

  function house({ x, z, w, d, floors }: House, color = pick(STONE), shop = true) {
    const step = 1.15;
    const h = floors * step;
    kit.box([w, h, d], [x, 0, z], color);
    const front = z + d / 2;
    const cols = Math.max(2, Math.floor(w / 0.95));
    const sideCols = Math.max(1, Math.floor(d / 1.2));
    for (let f = shop ? 1 : 0; f < floors; f++) {
      const y = f * step + 0.32;
      for (let c = 0; c < cols; c++) {
        const wx = x - w / 2 + ((c + 0.5) * w) / cols;
        kit.glow([0.38, 0.56, 0.05], [wx, y, front], rnd() < 0.75 ? LAMP : 0xfff0d0, rnd() < 0.2 ? 2 : lightTime(x, z, rnd()));
      }
      for (const side of [-1, 1])
        for (let c = 0; c < sideCols; c++)
          kit.glow([0.05, 0.56, 0.38], [x + (side * w) / 2, y, z - d / 2 + ((c + 0.5) * d) / sideCols], LAMP, rnd() < 0.35 ? 2 : lightTime(x, z, rnd()));
      if (rnd() < 0.72) {
        const bw = w * (rnd() < 0.5 ? 0.9 : 0.5);
        const bx = x + (rnd() < 0.5 ? -1 : 1) * ((w - bw) / 2 - 0.05);
        kit.box([bw, 0.08, 0.6], [bx, f * step + 0.06, front + 0.3], 0xd8cbb8);
        kit.box([bw, 0.24, 0.04], [bx, f * step + 0.14, front + 0.58], rnd() < 0.5 ? 0x4c5b5e : 0xeee4d2);
        if (rnd() < 0.4) curtain(bx + bw * 0.22, f * step + 0.5, front + 0.57, bw * 0.5, pick(CURTAIN));
      }
    }
    if (shop) {
      kit.glow([w * 0.8, 0.72, 0.05], [x, 0.1, front], 0xffd9a0, lightTime(x, z, rnd()));
      kit.box([w * 0.9, 0.06, 0.55], [x, 0.88, front + 0.26], pick(CURTAIN), { rx: 0.3 });
    }
    for (const s of [-1, 1]) {
      kit.box([w, 0.28, 0.1], [x, h, z + s * (d / 2 - 0.05)], color);
      kit.box([0.1, 0.28, d], [x + s * (w / 2 - 0.05), h, z], color);
    }
    return h;
  }

  function roofClutter({ x, z, w, d }: House, h: number) {
    kit.box([1.1, 0.95, 1.1], [x - w * 0.25, h, z - d * 0.2], 0xdcc9ae);
    const n = 1 + Math.floor(rnd() * 3);
    for (let i = 0; i < n; i++) waterTank(x + w * 0.32 - i * 0.85, h, z + d * 0.2 * (rnd() < 0.5 ? 1 : -1));
    if (rnd() < 0.7) {
      const at: [number, number, number] = [x - w * 0.1, h + 0.75, z + d * 0.28];
      kit.tube(0.03, 0.03, 0.7, [at[0], h, at[2]], 0x777f80, 5);
      kit.shape(new THREE.SphereGeometry(0.38, 10, 5, 0, Math.PI * 2, 0, 0.9), at, 0xe9e7df, { rx: 2.2, rz: 0.4 });
    }
    roofs.push(new THREE.Vector3(x - w * 0.25, h + 1.1, z - d * 0.2));
  }

  /** Old Beirut house: red tiles and three arches. */
  function heritage(x: number, z: number) {
    kit.box([4.2, 2.9, 3.6], [x, 0, z], 0xf2dfb9);
    kit.shape(new THREE.ConeGeometry(3.2, 1.3, 4), [x, 3.55, z], 0xb9482f, { ry: Math.PI / 4 });
    const front = z + 1.8;
    for (let i = -1; i <= 1; i++) {
      const arch = new THREE.Shape();
      arch.moveTo(-0.27, 0).lineTo(0.27, 0).lineTo(0.27, 0.75).absarc(0, 0.75, 0.27, 0, Math.PI, false).lineTo(-0.27, 0);
      kit.glowShape(new THREE.ExtrudeGeometry(arch, { depth: 0.05, bevelEnabled: false }), [x + i * 0.66, 1.55, front], LAMP, lightTime(x, z, 0.2));
      kit.glow([0.42, 0.75, 0.05], [x + i * 1.2, 0.25, front], LAMP, lightTime(x, z, rnd()));
    }
    kit.box([2.4, 0.08, 0.7], [x, 1.45, front + 0.35], 0xe4d3b2);
    kit.box([2.4, 0.28, 0.04], [x, 1.53, front + 0.68], 0x3d5554);
  }

  const pine = (x: number, z: number, s = 1) => {
    kit.tube(0.07 * s, 0.11 * s, 1.9 * s, [x, 0, z], 0x7a5a42, 6);
    kit.shape(new THREE.SphereGeometry(0.95 * s, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2), [x, 1.6 * s, z], 0x3f7350);
    kit.shape(new THREE.SphereGeometry(0.6 * s, 7, 4, 0, Math.PI * 2, 0, Math.PI / 2), [x + 0.35 * s, 2 * s, z - 0.2 * s], 0x4d8459);
  };
  const palm = (x: number, z: number) => {
    kit.tube(0.07, 0.12, 2.5, [x, 0, z], 0x93765a, 6);
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      kit.box([1.15, 0.05, 0.26], [x + Math.cos(a) * 0.5, 2.38, z + Math.sin(a) * 0.5], i % 2 ? 0x4c8a5b : 0x3f7550, { ry: -a, rz: -0.35 });
    }
  };
  const streetLamp = (x: number, z: number) => {
    kit.tube(0.04, 0.06, 2.3, [x, 0, z], 0x39474a, 6);
    kit.glowShape(new THREE.SphereGeometry(0.16, 8, 6), [x, 2.4, z], 0xffe0a0, lampAt(x, 2.4, z));
  };
  const person = (x: number, z: number, color: number, y = 0) => {
    kit.tube(0.11, 0.15, 0.55, [x, y, z], color, 7);
    kit.shape(new THREE.SphereGeometry(0.12, 8, 6), [x, y + 0.68, z], 0xc99a78);
  };

  // Ground, sea wall and streets
  kit.box([36, 1.6, 27], [1, -1.6, -1.5], 0xd8c3a2);
  kit.box([36.2, 0.7, 27.2], [1, -2.3, -1.5], 0x8a6f58);
  kit.box([36, 0.02, 3.2], [1, 0, 4], 0x55656a);
  kit.box([2.8, 0.021, 27], [-15, 0, -1.5], 0x55656a);
  kit.box([2.2, 0.021, 17.4], [7, 0, -6.3], 0x55656a);
  for (let x = -12.6; x < 18.5; x += 1.5) kit.box([0.7, 0.03, 0.07], [x, 0, 4], 0xf1e8d6);
  for (let z = -14; z < 11.5; z += 1.5) kit.box([0.07, 0.03, 0.7], [-15, 0, z], 0xf1e8d6);
  for (let i = 0; i < 6; i++) kit.box([0.28, 0.03, 1.6], [-3.4 + i * 0.5, 0, 4], 0xf1e8d6);
  for (let z = -14.6; z < 12; z += 0.9) kit.box([0.06, 0.5, 0.06], [-16.85, 0, z], 0xe8eeee);
  kit.box([0.07, 0.07, 27], [-16.85, 0.47, -1.5], 0xe8eeee);

  // Neighbours, taller toward the back so every stop has a clear view
  const neighbours: House[] = [
    { x: -10.4, z: -12, w: 4, d: 3.4, floors: 7 },
    { x: -5.6, z: -12.4, w: 3.6, d: 3.2, floors: 9 },
    { x: -1, z: -12, w: 4, d: 3.6, floors: 8 },
    { x: 3.4, z: -12.6, w: 3.4, d: 3, floors: 10 },
    { x: 10.6, z: -12.2, w: 4, d: 3.4, floors: 8 },
    { x: 15.6, z: -12.4, w: 4, d: 3.2, floors: 6 },
    { x: -10.6, z: -6.8, w: 3.8, d: 3.2, floors: 5 },
    { x: -5.6, z: -7, w: 4, d: 3.4, floors: 6 },
    { x: 2, z: -7.6, w: 4.4, d: 3, floors: 5 },
    { x: 11, z: -7.4, w: 3.8, d: 3, floors: 5 },
    { x: 15.8, z: -7.6, w: 3.6, d: 3, floors: 4 },
    { x: -5.2, z: -1.2, w: 3.8, d: 3.6, floors: 4 },
    { x: -11, z: 8.6, w: 2.4, d: 3.4, floors: 2 },
  ];
  for (const n of neighbours) roofClutter(n, house(n));
  heritage(-10.4, -1.2);

  // Stop 1: the building with the Water Monster sensor. The tank itself moves, so it lives in movers.ts.
  const warshe: House = { x: 1, z: -1.5, w: 5, d: 4.4, floors: 5 };
  house(warshe, 0xf4e6cf);
  kit.box([1.3, 1.1, 1.3], [-0.6, 5.75, -2.9], 0xe5d2b4);
  kit.glow([0.5, 0.8, 0.05], [-0.6, 5.8, -2.24], LAMP, 0.09);
  for (const [px, pz] of [[1, -2.6], [2.6, -2.6], [1, -1], [2.6, -1]]) kit.box([0.12, 0.7, 0.12], [px, 5.75, pz], 0x59676a);
  kit.box([2.1, 0.1, 2.1], [1.8, 6.45, -1.8], 0x59676a);
  kit.tube(0.07, 0.07, 6.6, [3.55, 0, -1.8], 0x4b86a8, 6);
  kit.box([0.95, 0.12, 0.12], [3.1, 6.55, -1.8], 0x4b86a8);
  for (const px of [-1.2, 0.5]) kit.tube(0.03, 0.03, 1.2, [px, 5.75, -0.9], 0x777f80, 5);
  kit.box([1.7, 0.02, 0.02], [-0.35, 6.9, -0.9], 0xf5f1e8);
  [0xd9793b, 0xf5f1e8, 0x2f6ea3, 0xe6c15a].forEach((c, i) => kit.box([0.3, 0.5, 0.03], [-0.95 + i * 0.4, 6.4, -0.9], c));
  roofs.push(new THREE.Vector3(-0.6, 6.95, -2.9));

  // Stop 2: a store and a workshop sharing one roof. "Warshe" means workshop.
  {
    const x = 12, z = -2, w = 7, d = 5, h = 3.1;
    const on = 1.6 / last;
    kit.box([w, 0.15, d], [x, 0, z], 0xcdb491);
    kit.box([w, h, 0.25], [x, 0, z - d / 2], 0xe8c9a4);
    for (const s of [-1, 0, 1]) kit.box([0.25, h, d], [x + s * (w / 2), 0, z], 0xe8c9a4);
    kit.box([w + 0.4, 0.3, d + 0.4], [x, h, z], 0xf4e7d3);
    kit.glow([w - 0.4, h - 0.3, 0.06], [x, 0.15, z - d / 2 + 0.16], 0xffd9a0, on);
    for (const [s, color] of [[-1, 0x2f6ea3], [1, 0xd9793b]] as const)
      for (let i = 0; i < 8; i++) kit.box([0.41, 0.05, 1.1], [x + s * 1.75 - 1.435 + i * 0.41, h - 0.35, z + 2.95], i % 2 ? 0xf5eee0 : color, { rx: 0.3 });
    // Store: stocked shelves and a till
    const goods = [0xe08a3c, 0x3a86b7, 0xf0ede4, 0x4aa38a, 0xb84a3c];
    for (let level = 0; level < 3; level++) {
      kit.box([2.9, 0.06, 0.8], [x - 1.75, 0.3 + level * 0.8, z - 1.7], 0x9a6b45);
      for (let c = 0; c < 6; c++) if (rnd() < 0.92) kit.box([0.36, 0.3 + rnd() * 0.25, 0.5], [x - 2.95 + c * 0.48, 0.36 + level * 0.8, z - 1.7], pick(goods));
    }
    kit.box([1.7, 0.8, 0.6], [x - 1.6, 0.15, z + 1.2], 0x9a6b45);
    kit.box([0.4, 0.3, 0.06], [x - 1.2, 0.95, z + 1.2], 0x1c3037);
    person(x - 1.8, z + 0.5, 0x2f7d5b, 0.15);
    person(x - 2.2, z + 3.4, 0xb84a3c);
    // Workshop: bench, pipes and tools on the wall
    kit.box([2.3, 0.12, 0.8], [x + 1.9, 0.95, z - 1.2], 0x9a6b45);
    for (const s of [-1, 1]) kit.box([0.12, 0.8, 0.7], [x + 1.9 + s, 0.15, z - 1.2], 0x4c5b5e);
    [0xd9793b, 0x2f6ea3, 0x4c5b5e].forEach((c, i) => kit.box([0.4, 0.25, 0.35], [x + 1.2 + i * 0.65, 1.07, z - 1.2], c));
    for (let i = 0; i < 5; i++) kit.box([0.09, 0.4 + (i % 3) * 0.16, 0.06], [x + 1 + i * 0.45, 1.75, z - 2.25], 0x33454a);
    for (let i = 0; i < 4; i++) kit.tube(0.07, 0.07, 2.2, [x + 3.1, 0.15, z + 0.3 + i * 0.22], 0x4b86a8, 6);
    person(x + 1.7, z + 0.2, 0xd9793b, 0.15);
    kit.box([0.6, 0.32, 0.35], [x + 1.9, 0, z + 3.4], 0xb84a3c);
    // Wrench on the roof, in two halves: handle and open jaw
    for (const s of [-0.7, 0.7]) kit.box([0.08, 0.6, 0.08], [x + s, h + 0.3, z + 1.9], 0x59676a);
    kit.glow([2, 0.26, 0.14], [x - 0.2, h + 1.1, z + 1.9], 0xffe2a8, on);
    kit.glowShape(new THREE.TorusGeometry(0.4, 0.15, 5, 14, Math.PI * 1.5), [x + 1.2, h + 1.23, z + 1.9], 0xffe2a8, on, { rz: Math.PI / 4 });
    lampAt(x, h + 1.4, z + 2, 4, on);
    waterTank(x + 2.4, h + 0.3, z - 1.2, 0x2c78b8);
    waterTank(x - 2.4, h + 0.3, z - 1.2, 0xf3f0e8);
  }

  // The park beside them
  {
    const x = 13.4, z = 8.7;
    kit.box([9, 0.05, 5.6], [x, 0, z], 0x86a670);
    kit.box([9.1, 0.06, 1.1], [x, 0.01, z], 0xe0cfae);
    for (const [px, pz, s] of [[10.2, 10.6, 1.1], [12.4, 10.9, 0.9], [15, 10.7, 1.2], [17, 10.4, 0.9], [10.6, 6.9, 0.8], [16.6, 6.8, 1]]) pine(px, pz, s);
    for (const bx of [12.4, 14.8]) {
      kit.box([1.3, 0.08, 0.4], [bx, 0.35, 7.6], 0x9a6b45);
      for (const s of [-0.5, 0.5]) kit.box([0.08, 0.35, 0.35], [bx + s, 0, 7.6], 0x4c5b5e);
    }
    person(13.6, 8.6, 0x2f6ea3);
    person(14, 8.8, 0xb84a3c);
  }

  // Stop 3: the door the truck delivers to
  {
    pine(5.8, 7.6, 0.9);
    pine(5.6, 10.2, 1.1);
    pine(7.4, 9.2, 1);
    pine(-1.2, 11, 0.8);
    kit.box([8.4, 0.05, 5], [2.2, 0, 9], 0x86a670);
    kit.box([1.6, 0.06, 5.2], [2.2, 0.01, 9], 0xe0cfae);
    for (const bx of [0.2, 4.2]) {
      kit.box([1.3, 0.08, 0.4], [bx, 0.35, 7.2], 0x9a6b45);
      for (const s of [-0.5, 0.5]) kit.box([0.08, 0.35, 0.35], [bx + s, 0, 7.2], 0x4c5b5e);
    }
    person(2.6, 6.2, 0x2f7d5b);
  }

  // Stop 4: restaurant and its terrace
  {
    const x = -6.5, z = 7.1;
    const on = 3.6 / last;
    kit.box([6, 2.5, 2], [x, 0, z], 0xc65f42);
    kit.box([6.2, 0.2, 2.2], [x, 2.5, z], 0xf5eee0);
    kit.glow([3.6, 1.35, 0.05], [x - 0.9, 0.5, z + 1], 0xffd28a, on);
    for (let i = 0; i < 4; i++) kit.box([0.07, 1.35, 0.08], [x - 2.7 + i * 1.2, 0.5, z + 1.02], 0x5a2f22);
    kit.glow([0.9, 1.7, 0.05], [x + 2.1, 0.05, z + 1], 0xffb95e, on);
    for (let i = 0; i < 16; i++) kit.box([0.375, 0.05, 1.2], [x - 2.81 + i * 0.375, 2.02, z + 1.55], i % 2 ? 0xf5eee0 : 0x2f7d5b, { rx: 0.28 });
    kit.box([6.2, 0.05, 3.7], [x, 0, z + 2.9], 0xe7d6b8);
    // Fork and knife
    for (const s of [-0.35, 0.35]) kit.glow([0.12, 1.3, 0.1], [x + s, 2.75, z + 0.9], 0xffe2a8, on);
    for (const s of [-0.16, 0, 0.16]) kit.glow([0.07, 0.5, 0.1], [x - 0.35 + s, 3.75, z + 0.9], 0xffe2a8, on);
    kit.glow([0.44, 0.1, 0.1], [x - 0.35, 3.7, z + 0.9], 0xffe2a8, on);
    kit.glow([0.26, 0.75, 0.1], [x + 0.4, 3.5, z + 0.9], 0xffe2a8, on);
    lampAt(x, 3.5, z + 1, 3.6, on);
    for (const [tx, tz, shade] of [[-8.6, 9.6, 0xd9793b], [-6.5, 10.6, 0], [-8.8, 11.3, 0], [-5, 11.4, 0]] as const) {
      kit.tube(0.05, 0.05, 0.55, [tx, 0.05, tz], 0x4c5b5e, 6);
      kit.tube(0.48, 0.48, 0.06, [tx, 0.6, tz], 0xf7f1e4, 14);
      for (const s of [-1, 1]) {
        kit.box([0.32, 0.36, 0.32], [tx + s * 0.75, 0.05, tz], 0x9a6b45);
        kit.box([0.05, 0.42, 0.32], [tx + s * 0.9, 0.4, tz], 0x9a6b45);
      }
      kit.tube(0.14, 0.14, 0.03, [tx - 0.15, 0.66, tz + 0.1], 0xd9793b, 10);
      if (shade) {
        kit.tube(0.03, 0.03, 2, [tx, 0.6, tz], 0xf5eee0, 5);
        for (let i = 0; i < 10; i++)
          kit.shape(new THREE.ConeGeometry(1.15, 0.5, 1, 1, false, (i / 10) * Math.PI * 2, Math.PI / 5), [tx, 2.6, tz], i % 2 ? 0xf5eee0 : shade);
      } else person(tx - 0.75, tz, pick(CURTAIN), 0.36);
    }
    // The QR stand. It is a real code for za-menu.vercel.app.
    const rows = "ju0lb a5v0h ek8d9 ekgnx ekrbx a6o8x jvfy7 1o8w eu0l8 gztia 25kyj gcic1 dbotz joqwa awdkr cmj1t brkz8 1n2w judzr a7evs ek06s ek5wf ek07h a60u1 jv4sf".split(" ");
    const cell = 0.072;
    const half = (25 * cell) / 2;
    const qx = -3.9, qy = 1, qz = 9.3;
    kit.box([0.12, 1.05, 0.12], [qx, 0, qz - 0.08], 0x4c5b5e);
    kit.box([2.5, 2.5, 0.1], [qx, qy - 0.02, qz - 0.08], 0x2f7d5b);
    kit.glow([2.36, 2.36, 0.02], [qx, qy + 0.05, qz - 0.02], 0xfff8ea, ALWAYS);
    rows.forEach((row, r) => {
      const bits = parseInt(row, 36).toString(2).padStart(25, "0");
      for (const run of bits.matchAll(/1+/g))
        kit.glow([run[0].length * cell, cell, 0.02], [qx - half + (run.index! + run[0].length / 2) * cell, qy + 1.23 + half - (r + 1) * cell, qz], 0x10262e, ALWAYS);
    });
  }

  // Stop 5: the coast. Pigeon Rocks, pier and lighthouse.
  {
    const rock = new THREE.Shape();
    rock.moveTo(-3.2, -2).lineTo(-2.9, 2.2).lineTo(-2.2, 4.2).lineTo(-0.6, 5).lineTo(1.4, 4.7).lineTo(2.6, 3.4).lineTo(3, 0.8).lineTo(3.3, -2);
    rock.lineTo(1.5, -2).lineTo(1.4, 0.6).lineTo(0.7, 2).lineTo(-0.3, 2.2).lineTo(-1, 1).lineTo(-1.2, -2);
    const big = new THREE.ExtrudeGeometry(rock, { depth: 2, bevelEnabled: true, bevelSize: 0.35, bevelThickness: 0.5, bevelSegments: 1 });
    kit.shape(big, [-28, -0.6, -4], 0xcfae86, { ry: -0.35 });
    kit.shape(new THREE.SphereGeometry(2.1, 9, 4, 0, Math.PI * 2, 0, Math.PI / 2), [-28.3, 4.1, -2.9], 0x7d9a68, { rz: 0.06 });
    kit.tube(0.7, 1.5, 5, [-22.8, -1.6, -6.4], 0xc4a27b, 7, { rz: 0.06 });
    kit.tube(0.4, 0.75, 0.4, [-23, 3.3, -6.4], 0x7d9a68, 7);
    for (let i = 0; i < 9; i++) kit.shape(new THREE.DodecahedronGeometry(0.4 + rnd() * 0.5), [-17.6 - rnd() * 0.9, -0.7, -13 + i * 2.1], 0xb79a78, { ry: rnd() * 3 });

    for (let i = 0; i < 16; i++) kit.box([0.44, 0.08, 1.3], [-17.2 - i * 0.48, 0.12, 7], i % 3 ? 0xa67c52 : 0x94693f);
    for (let i = 0; i < 5; i++) for (const s of [-0.6, 0.6]) kit.tube(0.08, 0.08, 1.9, [-17.6 - i * 1.75, -1.4, 7 + s], 0x6f4e33, 6);
    person(-24.2, 6.8, 0xd9793b, 0.2);
    kit.tube(0.015, 0.03, 2.2, [-25.1, 0.6, 6.8], 0x3c2d22, 5, { rz: 0.95 });
    kit.box([0.35, 0.3, 0.3], [-23.4, 0.2, 7.3], 0x2f6ea3);
    kit.glowShape(new THREE.SphereGeometry(0.13, 8, 6), [-22.4, 1.35, 6.5], 0xffe0a0, lampAt(-22.4, 1.35, 6.5, 2.6, 4.5 / last));
    kit.tube(0.03, 0.03, 1.1, [-22.4, 0.2, 6.5], 0x39474a, 5);

    for (let i = 0; i < 6; i++) kit.tube(0.78 - i * 0.05, 0.83 - i * 0.05, 1.05, [-12.4, i * 1.05, -4.6], i % 2 ? 0x2b3a40 : 0xf5f1e8, 14);
    kit.glowShape(new THREE.CylinderGeometry(0.36, 0.36, 0.55, 10), [-12.4, 6.6, -4.6], 0xfff0c0, 0.3);
    lampAt(-12.4, 6.6, -4.6, 5, 0.3);
    kit.shape(new THREE.ConeGeometry(0.6, 0.5, 12), [-12.4, 7.1, -4.6], 0xb9482f);
  }

  for (let z = -12.5; z < 11; z += 3.4) palm(-13.2, z + 1.2);
  for (let z = -13; z < 11; z += 4) streetLamp(-16.4, z);
  for (const x of [-10.8, -4.4, 0.4, 7.2, 17.4]) streetLamp(x, 2.1);
  for (const x of [-1.2, 8.3]) streetLamp(x, 6);
  for (const [px, pz] of [[-8.3, 2.3], [-2, 6], [6, 2.2], [9.6, 2.4], [-13.4, 5.8]]) person(px, pz, pick(CURTAIN));

  return { group: kit.build(), halos, roofs };
}
