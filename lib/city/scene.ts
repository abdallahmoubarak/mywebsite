import * as THREE from "three";
import { buildBlock } from "./block";
import { lit } from "./kit";
import { createMovers } from "./movers";
import { cameraAt } from "./progress";
import { views } from "./stops";

export type CityScene = { setProgress(progress: number): void; dispose(): void };

const WIDE = 860;

function halos(list: ReturnType<typeof buildBlock>["halos"], pixelRatio: { value: number }) {
  const geometry = new THREE.BufferGeometry().setFromPoints(list.map((h) => h.at));
  geometry.setAttribute("aOn", new THREE.Float32BufferAttribute(list.map((h) => h.on), 1));
  geometry.setAttribute("aSize", new THREE.Float32BufferAttribute(list.map((h) => h.size), 1));
  const material = new THREE.ShaderMaterial({
    uniforms: { uLit: lit, uScale: pixelRatio },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute float aOn; attribute float aSize; uniform float uLit; uniform float uScale; varying float vOn;
      void main() {
        vOn = smoothstep(aOn, aOn + 0.03, uLit) * (0.35 + 0.65 * uLit);
        vec4 p = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * p;
        gl_PointSize = aSize * uScale / -p.z;
      }`,
    fragmentShader: `
      varying float vOn;
      void main() {
        float d = max(0.0, 1.0 - 2.0 * length(gl_PointCoord - 0.5));
        gl_FragColor = vec4(1.0, 0.74, 0.36, d * d * 0.6 * vOn);
      }`,
  });
  return new THREE.Points(geometry, material);
}

function stars() {
  const points: THREE.Vector3[] = [];
  for (let i = 0; i < 260; i++) {
    const a = i * 2.39996;
    points.push(new THREE.Vector3(Math.cos(a) * 130, 18 + ((i * 37) % 100), Math.sin(a) * 130));
  }
  const material = new THREE.PointsMaterial({ color: 0xdff2ff, size: 1.6, sizeAttenuation: false, transparent: true });
  return new THREE.Points(new THREE.BufferGeometry().setFromPoints(points), material);
}

export async function createCity(canvas: HTMLCanvasElement, { onPick }: { onPick: (stop: number) => void }): Promise<CityScene> {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 1, 260);
  const block = buildBlock();
  const movers = createMovers(block.roofs);
  const haloScale = { value: 1 };
  const sky = stars();
  scene.add(block.group, halos(block.halos, haloScale), sky, ...movers.map((m) => m.group));

  const sun = new THREE.DirectionalLight();
  sun.position.set(-34, 30, 26);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(innerWidth < WIDE ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -32, right: 30, top: 26, bottom: -22, near: 5, far: 95 });
  sun.shadow.normalBias = 0.06;
  const ambient = new THREE.HemisphereLight();
  // One warm lamp that walks with the visitor. Cheaper than lighting every place.
  const lamp = new THREE.PointLight(0xffb45e, 0, 16, 1.4);
  scene.add(sun, ambient, lamp);

  const day = { sun: new THREE.Color(0xffc793), sky: new THREE.Color(0xbfdfe6), ground: new THREE.Color(0xc99b78) };
  const night = { sun: new THREE.Color(0x86a9e8), sky: new THREE.Color(0x3d6a8f), ground: new THREE.Color(0x2c4048) };

  let ratio = Math.min(devicePixelRatio, 2);
  let goal = 0;
  let progress = 0;
  let yaw = 0;
  let yawGoal = 0;

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // Keep the subject clear of the text: to the right on wide screens, above it on phones.
    const wide = w >= WIDE || (w > h && h <= 500);
    camera.setViewOffset(w, h, wide ? -w * 0.17 : 0, wide ? 0 : h * 0.17, w, h);
    haloScale.value = (h * ratio) / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
  }

  const target = new THREE.Vector3();
  const from = new THREE.Vector3();
  function placeCamera(p: number, time: number) {
    const at = cameraAt(p);
    const i = Math.min(views.length - 2, Math.floor(at));
    const t = at - i;
    const [a, b] = [views[i], views[i + 1]];
    const mix = (x: number, y: number) => x + (y - x) * t;
    // Narrow screens need more distance for the same width. Travel rises a little between stops.
    const portrait = Math.max(1, 1.12 / camera.aspect ** 0.75);
    const far = mix(a.far, b.far) * (camera.aspect < 1.2 ? portrait : 1) + Math.sin(t * Math.PI) * 5;
    const turn = THREE.MathUtils.degToRad(mix(a.turn, b.turn) + Math.sin(time * 0.25) * 1.5) + yaw;
    const tilt = THREE.MathUtils.degToRad(mix(a.tilt, b.tilt) + Math.sin(t * Math.PI) * 7);
    target.set(mix(a.at[0], b.at[0]), mix(a.at[1], b.at[1]), mix(a.at[2], b.at[2]));
    from.setFromSphericalCoords(far, Math.PI / 2 - tilt, turn);
    camera.position.copy(target).add(from);
    camera.lookAt(target);
    lamp.position.set(target.x + Math.sin(turn) * 3, target.y + 2.2, target.z + Math.cos(turn) * 3);
    lamp.intensity = 26 * lit.value * Math.cos(t * Math.PI) ** 2 * (at > 0.5 && at < views.length - 1.5 ? 1 : 0);
  }

  function light() {
    const n = lit.value;
    sun.color.lerpColors(day.sun, night.sun, n);
    sun.intensity = 3.1 - 2.2 * n;
    ambient.color.lerpColors(day.sky, night.sky, n);
    ambient.groundColor.lerpColors(day.ground, night.ground, n);
    ambient.intensity = 1.7 - 0.5 * n;
    sky.material.opacity = Math.max(0, n * 1.6 - 0.6);
  }

  let before = 0;
  let clock = 0;
  let slow = 0;
  let frames = 0;
  function frame(now: number) {
    const elapsed = Math.min(100, now - (before || now));
    before = now;
    clock += elapsed / 1000;
    const ease = 1 - Math.exp(-elapsed / 110);
    progress += (goal - progress) * ease;
    yaw += (yawGoal - yaw) * ease;
    lit.value = progress / (views.length - 1);
    light();
    placeCamera(progress, clock);
    for (const m of movers) m.update(progress, clock);
    renderer.render(scene, camera);

    // Lower the resolution when the device cannot keep up.
    slow += elapsed;
    if (++frames === 45) {
      if (slow / frames > 24 && ratio > 1) {
        ratio = Math.max(1, ratio * 0.8);
        resize();
      }
      slow = frames = 0;
    }
  }

  // Draw only while the city is on screen. The browser already pauses hidden tabs.
  const watcher = new IntersectionObserver(([entry]) => {
    before = 0;
    renderer.setAnimationLoop(entry.isIntersecting ? frame : null);
  });
  const sizer = new ResizeObserver(resize);

  const boxes = views.map(({ hit }) => hit && new THREE.Box3().setFromCenterAndSize(new THREE.Vector3(hit[0], hit[1], hit[2]), new THREE.Vector3(hit[3], hit[4], hit[5])));
  const ray = new THREE.Raycaster();
  function pick(event: PointerEvent) {
    const box = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2), camera);
    let best = 0;
    let nearest = Infinity;
    const point = new THREE.Vector3();
    boxes.forEach((b, i) => {
      const d = b && ray.ray.intersectBox(b, point) ? ray.ray.origin.distanceTo(point) : Infinity;
      if (d < nearest) [best, nearest] = [i, d];
    });
    return best;
  }

  let drag: { x: number; y: number; yaw: number; moved: boolean } | undefined;
  const down = (e: PointerEvent) => {
    drag = { x: e.clientX, y: e.clientY, yaw: yawGoal, moved: false };
    canvas.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (!drag) {
      canvas.style.cursor = pick(e) ? "pointer" : "";
      return;
    }
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 7) drag.moved = true;
    if (drag.moved) yawGoal = THREE.MathUtils.clamp(drag.yaw - (e.clientX - drag.x) * 0.005, -0.7, 0.7);
  };
  const up = (e: PointerEvent) => {
    const stop = drag && !drag.moved ? pick(e) : 0;
    drag = undefined;
    if (stop) onPick(stop);
  };
  const cancel = () => (drag = undefined);

  resize();
  light();
  placeCamera(0, 0);
  for (const m of movers) m.update(0, 0);
  await renderer.compileAsync(scene, camera);
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", cancel);
  watcher.observe(canvas);
  sizer.observe(canvas);
  frame(performance.now());

  return {
    setProgress(next) {
      if (Math.round(next) !== Math.round(goal)) yawGoal = 0;
      goal = next;
    },
    dispose() {
      renderer.setAnimationLoop(null);
      watcher.disconnect();
      sizer.disconnect();
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", cancel);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh || o instanceof THREE.Points || o instanceof THREE.LineSegments) o.geometry.dispose();
      });
      renderer.dispose();
    },
  };
}
