import * as THREE from "three";
import { ALWAYS, Kit, lit } from "./kit";
import { views } from "./stops";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => clamp(n) ** 2 * (3 - 2 * clamp(n));

type Mover = { group: THREE.Object3D; update: (progress: number, time: number) => void };

/** Rooftop tank: scrolling through the Water Monster stop fills it, and the phone beside it agrees. */
function tank(): Mover {
  const kit = new Kit();
  kit.tube(1.02, 1.02, 0.1, [0, 0, 0], 0xf5f1e8, 28);
  kit.tube(0.35, 1.02, 0.3, [0, 2.5, 0], 0xf5f1e8, 28);
  kit.tube(0.22, 0.22, 0.22, [0, 2.8, 0], 0x1c3037, 14);
  kit.glowShape(new THREE.SphereGeometry(0.11, 10, 8), [0, 3.07, 0], 0x7dffb0, ALWAYS);
  // Phone on the roof edge
  kit.box([1.3, 2.4, 0.12], [-1.75, -0.7, 2.1], 0x1c3037, { ry: 0.2 });
  kit.glow([1.14, 2.2, 0.02], [-1.737, -0.6, 2.165], 0x0f3a49, ALWAYS, { ry: 0.2 });
  const group = kit.build();
  group.position.set(1.8, 6.55, -1.8);

  const water = new THREE.Mesh(
    new THREE.CylinderGeometry(0.93, 0.93, 1, 28).translate(0, 0.5, 0),
    new THREE.MeshLambertMaterial({ color: 0x2f9fe0, emissive: 0x1173b5, emissiveIntensity: 0.45 }),
  );
  water.position.y = 0.1;
  const glass = new THREE.Mesh(
    new THREE.CylinderGeometry(1, 1, 2.4, 28, 1, true).translate(0, 1.3, 0),
    new THREE.MeshLambertMaterial({ color: 0xd8f1ff, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false }),
  );
  const bar = new THREE.Mesh(new THREE.PlaneGeometry(0.96, 1).translate(0, 0.5, 0), new THREE.MeshBasicMaterial({ color: 0x45b6f2 }));
  bar.position.set(-1.732, -0.5, 2.19);
  bar.rotation.y = 0.2;

  // Signal arcs from the sensor to the phone
  const arcs = [0.35, 0.6, 0.85].map((radius) => {
    const arc = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.035, 5, 18, Math.PI / 2).rotateZ(Math.PI / 4),
      new THREE.MeshBasicMaterial({ color: 0x7dffb0, transparent: true }),
    );
    arc.position.y = 3.07;
    return arc;
  });
  group.add(water, glass, bar, ...arcs);

  return {
    group,
    update(progress, time) {
      const level = 0.12 + 0.83 * smooth((progress - 0.55) / 0.65);
      water.scale.y = level * 2.35 + Math.sin(time * 2) * 0.012;
      bar.scale.y = level * 2;
      arcs.forEach((arc, i) => (arc.material.opacity = 0.15 + 0.85 * Math.max(0, Math.sin(time * 3 - i * 0.9))));
    },
  };
}

/** The truck drives in as its stop arrives, and leaves afterwards. */
function truck(): Mover {
  const kit = new Kit();
  kit.box([4.4, 0.2, 1.4], [0, 0.42, 0], 0x33454a);
  kit.box([1.15, 1.35, 1.4], [1.65, 0.55, 0], 0x2f8fb8);
  kit.box([0.06, 0.55, 1.2], [2.21, 1.15, 0], 0x18323b);
  kit.box([0.6, 0.45, 1.42], [1.75, 1.2, 0], 0x18323b);
  for (const s of [-0.45, 0.45]) kit.glow([0.05, 0.18, 0.25], [2.24, 0.68, s], 0xfff2c4, 0.2);
  for (const x of [-1.4, 1.45]) for (const z of [-0.68, 0.68]) kit.tube(0.36, 0.36, 0.24, [x, 0.24, z], 0x1c2527, 14, { rx: Math.PI / 2 });
  for (const x of [-2.1, -0.65, 0.9]) for (const z of [-0.66, 0.66]) kit.box([0.07, 1.55, 0.07], [x, 0.6, z], 0xf5f1e8);
  kit.box([3.1, 0.08, 1.42], [-0.6, 2.12, 0], 0xf5f1e8);
  for (const y of [0.62, 1.36]) {
    kit.box([3, 0.05, 1.3], [-0.6, y, 0], 0xf5f1e8);
    for (let i = 0; i < 6; i++)
      for (const z of [-0.42, 0, 0.42]) {
        kit.tube(0.2, 0.2, 0.46, [-1.86 + i * 0.5, y + 0.05, z], 0x58bdec, 9);
        kit.tube(0.07, 0.17, 0.14, [-1.86 + i * 0.5, y + 0.51, z], 0x8ad4f5, 9);
      }
  }
  const group = kit.build();
  return {
    group,
    update(progress) {
      const x = progress < 3.3 ? -13 + 16 * smooth((progress - 2.2) / 0.7) : 3 + 13 * smooth((progress - 3.3) / 0.8);
      group.position.set(x, 0, 4.75);
    },
  };
}

function boat(): Mover {
  const kit = new Kit();
  const hull = new THREE.Shape();
  hull.moveTo(-1.5, 0.5).lineTo(1.9, 0.62).lineTo(1.25, -0.25).lineTo(-1.35, -0.25);
  kit.shape(new THREE.ExtrudeGeometry(hull, { depth: 0.9, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.2, bevelSegments: 1 }), [0, 0, -0.45], 0xf5f1e8);
  kit.box([2.9, 0.12, 1.36], [0.05, 0.35, 0], 0x2f6ea3);
  kit.box([0.9, 0.75, 0.85], [-0.4, 0.55, 0], 0xd9793b);
  kit.box([1.1, 0.08, 1.05], [-0.4, 1.3, 0], 0xf5f1e8);
  kit.tube(0.03, 0.03, 0.9, [-0.4, 1.35, 0], 0x4c5b5e, 5);
  kit.glowShape(new THREE.SphereGeometry(0.1, 8, 6), [-0.4, 2.3, 0], 0xffe0a0, 4.4 / 6);
  const group = kit.build();
  return {
    group,
    update(_, time) {
      group.position.set(-27.5 + Math.sin(time * 0.12) * 1.2, -0.42 + Math.sin(time * 1.1) * 0.08, 5 + Math.cos(time * 0.12) * 0.5);
      group.rotation.set(Math.sin(time * 0.9) * 0.05, 0.5, Math.sin(time * 1.3) * 0.04);
    },
  };
}

function cars(): Mover {
  const group = new THREE.Group();
  const lanes = [0xb84a3c, 0xf5f1e8, 0xe6b93f, 0x3f7350, 0x2f6ea3].map((color, i) => {
    const kit = new Kit();
    kit.box([1.5, 0.36, 0.72], [0, 0.16, 0], color);
    kit.box([0.85, 0.3, 0.64], [-0.08, 0.5, 0], 0x18323b);
    kit.box([0.75, 0.05, 0.6], [-0.08, 0.78, 0], color);
    for (const s of [-0.24, 0.24]) {
      kit.glow([0.04, 0.1, 0.14], [0.75, 0.3, s], 0xfff2c4, 0.25);
      kit.glow([0.04, 0.1, 0.14], [-0.75, 0.3, s], 0xff5a3c, 0.25);
    }
    const car = kit.build();
    group.add(car);
    return { car, i };
  });
  return {
    group,
    update(_, time) {
      for (const { car, i } of lanes) {
        if (i < 2) {
          car.position.set(18 - ((time * 1.6 + i * 15) % 31), 0, 3.2);
          car.rotation.y = Math.PI;
        } else {
          const along = (time * 1.9 + i * 8.5) % 25.5;
          const north = i % 2 === 0;
          car.position.set(north ? -14.3 : -15.7, 0, north ? 11 - along : -14 + along);
          car.rotation.y = north ? Math.PI / 2 : -Math.PI / 2;
        }
      }
    },
  };
}

/** The sea: one box whose top ripples. */
function sea(): Mover {
  const material = new THREE.MeshLambertMaterial({ color: 0x2f8a9c, flatShading: true });
  const time = { value: 0 };
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = time;
    shader.vertexShader = "uniform float uTime;\n" + shader.vertexShader.replace(
      "#include <begin_vertex>",
      `vec3 transformed = position;
       if (position.y > 0.0) transformed.y += sin(position.x * 0.9 + uTime) * 0.11 + sin(position.z * 1.3 - uTime * 1.3 + position.x * 0.4) * 0.09;`,
    );
  };
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(22, 1.8, 27, 22, 1, 27), material);
  mesh.position.set(-28, -1.4, -1.5);
  mesh.receiveShadow = true;
  return { group: mesh, update: (_, t) => void (time.value = t) };
}

/** Diamonds above the places, so it is clear they can be tapped. */
function pins(): Mover {
  const group = new THREE.Group();
  const geometry = new THREE.OctahedronGeometry(0.62).scale(0.75, 1.15, 0.75);
  const material = new THREE.MeshBasicMaterial({ color: 0xffc65c });
  const list = views.slice(1, -1).map(({ hit }) => {
    const [x, y, z, , h] = hit!;
    const pin = new THREE.Mesh(geometry, material);
    pin.position.set(x, y + h / 2 + 1.3, z);
    group.add(pin);
    return { pin, y: pin.position.y };
  });
  return {
    group,
    update(progress, time) {
      const show = Math.max(1 - smooth((progress - 0.25) / 0.4), smooth((progress - 5.4) / 0.4));
      group.visible = show > 0.01;
      list.forEach(({ pin, y }, i) => {
        pin.scale.setScalar(Math.max(0.001, show));
        pin.position.y = y + Math.sin(time * 1.8 + i) * 0.22;
        pin.rotation.y = time * 0.9 + i;
      });
    },
  };
}

/** Cables between the roofs, with a light travelling along each one: every system is connected. */
export function cables(roofs: THREE.Vector3[]): Mover {
  const group = new THREE.Group();
  const links: THREE.QuadraticBezierCurve3[] = [];
  const hub = roofs[roofs.length - 1];
  roofs.slice(0, -1).forEach((from, i) => {
    for (const to of [roofs[i + 1], ...(i % 2 ? [hub] : [])]) {
      if (to === from || from.distanceTo(to) > 17) continue;
      const mid = from.clone().lerp(to, 0.5);
      mid.y = Math.min(from.y, to.y) - 0.9;
      links.push(new THREE.QuadraticBezierCurve3(from, mid, to));
    }
  });
  const line: number[] = [];
  for (const curve of links) {
    const points = curve.getPoints(14);
    for (let i = 0; i < 14; i++) line.push(...points[i].toArray(), ...points[i + 1].toArray());
  }
  const wires = new THREE.LineSegments(
    new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(line, 3)),
    new THREE.LineBasicMaterial({ color: 0x26373c }),
  );
  const positions = new THREE.Float32BufferAttribute(new Float32Array(links.length * 3), 3);
  const sparkMaterial = new THREE.PointsMaterial({ color: 0xffe09a, size: 0.22, transparent: true });
  const sparks = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", positions), sparkMaterial);
  sparks.frustumCulled = false;
  group.add(wires, sparks);
  const at = new THREE.Vector3();
  return {
    group,
    update(_, time) {
      links.forEach((curve, i) => {
        curve.getPoint((time * 0.22 + i * 0.37) % 1, at);
        positions.setXYZ(i, at.x, at.y, at.z);
      });
      positions.needsUpdate = true;
      sparkMaterial.opacity = clamp(lit.value * 3);
    },
  };
}

export const createMovers = (roofs: THREE.Vector3[]) => [tank(), truck(), boat(), cars(), sea(), pins(), cables(roofs)];
