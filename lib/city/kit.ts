import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

type Turn = { rx?: number; ry?: number; rz?: number };
type Vec = [number, number, number];

/** Shared by every light in the city: 0 at dusk, 1 when all lights are on. */
export const lit = { value: 0 };

const solidMaterial = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });

const glowMaterial = new THREE.ShaderMaterial({
  uniforms: { uLit: lit },
  vertexColors: true,
  vertexShader: `
    attribute float aOn; uniform float uLit; varying vec3 vColor; varying float vOn;
    void main() {
      vColor = color; vOn = smoothstep(aOn, aOn + 0.02, uLit);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: `
    uniform float uLit; varying vec3 vColor; varying float vOn;
    void main() {
      vec3 off = mix(vec3(0.13, 0.25, 0.29), vec3(0.015, 0.045, 0.06), uLit);
      gl_FragColor = vec4(mix(off, vColor, vOn), 1.0);
      #include <colorspace_fragment>
    }`,
});

/** Lights that never switch off. */
export const ALWAYS = -1;

/**
 * Collects painted shapes and merges them, so the whole city costs a handful of draw calls.
 * Heights are measured from the bottom of a shape.
 */
export class Kit {
  private solids: THREE.BufferGeometry[] = [];
  private glows: THREE.BufferGeometry[] = [];

  private add(list: THREE.BufferGeometry[], geometry: THREE.BufferGeometry, [x, y, z]: Vec, color: number, turn: Turn, on?: number) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry;
    if (g !== geometry) geometry.dispose();
    g.deleteAttribute("uv");
    g.deleteAttribute("normal");
    g.applyMatrix4(
      new THREE.Matrix4().compose(
        new THREE.Vector3(x, y, z),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(turn.rx ?? 0, turn.ry ?? 0, turn.rz ?? 0)),
        new THREE.Vector3(1, 1, 1),
      ),
    );
    const count = g.attributes.position.count;
    const c = new THREE.Color(color);
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) c.toArray(colors, i * 3);
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    if (on !== undefined) g.setAttribute("aOn", new THREE.BufferAttribute(new Float32Array(count).fill(on), 1));
    list.push(g);
  }

  /** Any geometry, placed by its own center. */
  shape(geometry: THREE.BufferGeometry, at: Vec, color: number, turn: Turn = {}) {
    this.add(this.solids, geometry, at, color, turn);
  }
  box([w, h, d]: Vec, [x, y, z]: Vec, color: number, turn: Turn = {}) {
    this.shape(new THREE.BoxGeometry(w, h, d), [x, y + h / 2, z], color, turn);
  }
  tube(top: number, bottom: number, h: number, [x, y, z]: Vec, color: number, sides = 10, turn: Turn = {}) {
    this.shape(new THREE.CylinderGeometry(top, bottom, h, sides), [x, y + h / 2, z], color, turn);
  }
  glow([w, h, d]: Vec, [x, y, z]: Vec, color: number, on: number, turn: Turn = {}) {
    this.add(this.glows, new THREE.BoxGeometry(w, h, d), [x, y + h / 2, z], color, turn, on);
  }
  glowShape(geometry: THREE.BufferGeometry, at: Vec, color: number, on: number, turn: Turn = {}) {
    this.add(this.glows, geometry, at, color, turn, on);
  }

  build() {
    const group = new THREE.Group();
    if (this.solids.length) {
      const mesh = new THREE.Mesh(mergeGeometries(this.solids), solidMaterial);
      mesh.castShadow = mesh.receiveShadow = true;
      group.add(mesh);
    }
    if (this.glows.length) group.add(new THREE.Mesh(mergeGeometries(this.glows), glowMaterial));
    for (const g of [...this.solids, ...this.glows]) g.dispose();
    return group;
  }
}

/** Repeatable random numbers, so the city is the same on every visit. */
export function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
