import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

/*
  Everything in the factory is modelled here in code, in metres: x along the line, y up,
  z towards the viewer. No downloaded models. Parts are collected by material and merged,
  so the whole line draws in a couple of dozen calls.
*/

export type Finish = "white" | "grey" | "dark" | "steel" | "gold" | "green" | "red" | "amber" | "rubber" | "smoke" | "warm" | "cool" | "lamp" | "wall" | "post";

const finishes = (): Record<Finish, THREE.Material> => {
  const std = (color: number, roughness: number, metalness = 0, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  const glow = (color: number, power: number) => new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), toneMapped: true });
  return {
    white: std(0xe6e9e6, 0.34, 0.02, { envMapIntensity: 0.9 }),
    grey: std(0x8d9894, 0.45, 0.15),
    dark: std(0x2a3632, 0.4, 0.15),
    steel: std(0xb9c2be, 0.24, 0.92),
    gold: std(0xf2b612, 0.42, 0.1),
    green: std(0x0f6b48, 0.36, 0.1),
    red: std(0xc7271f, 0.35),
    amber: std(0xe07d12, 0.35),
    rubber: std(0x14191a, 0.82),
    smoke: std(0x3f5a51, 0.09, 1, { envMapIntensity: 1.1 }),
    warm: glow(0xff8a2b, 2.6),
    cool: glow(0xdff5ea, 1.9),
    lamp: glow(0x37e08a, 2.2),
    wall: std(0x0f3428, 0.8),
    post: std(0x17493a, 0.6, 0.2),
  };
};

export class Kit {
  private readonly bins = new Map<Finish, THREE.BufferGeometry[]>();
  readonly mats = finishes();

  add(f: Finish, g: THREE.BufferGeometry, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0): void {
    const flat = g.index ? g.toNonIndexed() : g;
    flat.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1)));
    const bin = this.bins.get(f) ?? [];
    bin.push(flat);
    this.bins.set(f, bin);
  }

  /** A box given by its middle. `r` rounds the edges, which is what makes sheet metal catch the light. */
  box(f: Finish, w: number, h: number, d: number, x: number, y: number, z: number, r = 0, rx = 0, rz = 0): void {
    this.add(f, r ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.01, h / 2.01, d / 2.01)) : new THREE.BoxGeometry(w, h, d), x, y, z, rx, 0, rz);
  }

  cyl(f: Finish, r: number, h: number, x: number, y: number, z: number, axis: "x" | "y" | "z" = "y", sides = 28, r2 = r): void {
    this.add(f, new THREE.CylinderGeometry(r2, r, h, sides), x, y, z, axis === "z" ? Math.PI / 2 : 0, 0, axis === "x" ? Math.PI / 2 : 0);
  }

  build(shadows: boolean): THREE.Group {
    const g = new THREE.Group();
    for (const [f, parts] of this.bins) {
      const merged = mergeGeometries(parts);
      parts.forEach((p) => p.dispose());
      const m = new THREE.Mesh(merged, this.mats[f]);
      const lit = f === "warm" || f === "cool" || f === "lamp";
      m.castShadow = shadows && !lit && f !== "wall";
      m.receiveShadow = !lit;
      g.add(m);
    }
    this.bins.clear();
    return g;
  }
}

/** Belt height and half its width. */
export const BELT = 0.92;
const HALF = 0.17;

export type Placed = { name: string; x0: number; x1: number };
type Machine = { name: string; w: number; draw(k: Kit, x: number, w: number): void };

const feet = (k: Kit, x: number, w: number, d: number) => {
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    k.cyl("steel", 0.012, 0.07, x + sx * (w / 2 - 0.09), 0.055, sz * (d / 2 - 0.09), "y", 10);
    k.cyl("rubber", 0.032, 0.022, x + sx * (w / 2 - 0.09), 0.011, sz * (d / 2 - 0.09), "y", 18);
  }
};

const stackLight = (k: Kit, x: number, y: number, z: number) => {
  k.cyl("steel", 0.011, 0.16, x, y + 0.08, z, "y", 12);
  (["lamp", "amber", "red"] as const).forEach((f, i) => k.cyl(f, 0.027, 0.052, x, y + 0.19 + i * 0.056, z, "y", 20));
  k.cyl("dark", 0.029, 0.014, x, y + 0.335, z, "y", 20);
};

/** Doors, seams, handles and air slots on the front of a lower cabinet. */
const doors = (k: Kit, x: number, w: number, y0: number, y1: number, z: number, n: number) => {
  const each = (w - 0.06) / n;
  for (let i = 0; i < n; i++) {
    const cx = x - w / 2 + 0.03 + each * (i + 0.5);
    k.box("white", each - 0.014, y1 - y0, 0.022, cx, (y0 + y1) / 2, z + 0.008, 0.009);
    const side = i % 2 ? -1 : 1;
    k.box("dark", 0.02, 0.13, 0.02, cx + side * (each / 2 - 0.055), y1 - 0.16, z + 0.026, 0.008);
    for (let s = 0; s < 6; s++) k.box("dark", each * 0.44, 0.007, 0.006, cx - side * each * 0.12, y0 + 0.07 + s * 0.022, z + 0.0205);
  }
};

const cabinet = (k: Kit, x: number, w: number, h: number, d: number, n = 2) => {
  feet(k, x, w, d);
  k.box("dark", w - 0.05, 0.07, d - 0.05, x, 0.105, 0);
  k.box("white", w, h - 0.12, d, x, 0.12 + (h - 0.12) / 2, 0, 0.022);
  doors(k, x, w, 0.18, h - 0.13, d / 2, n);
  k.box("green", w - 0.012, 0.026, 0.012, x, h - 0.055, d / 2 + 0.003);
};

/** The opening a board comes in and goes out by, on both sides. */
const slots = (k: Kit, x: number, w: number) => {
  for (const s of [-1, 1]) k.box("dark", 0.012, 0.15, 0.44, x + (s * w) / 2, BELT + 0.035, 0, 0.005);
};

const estop = (k: Kit, x: number, y: number, z: number) => {
  k.box("gold", 0.052, 0.052, 0.018, x, y, z, 0.006);
  k.cyl("red", 0.017, 0.022, x, y, z + 0.018, "z", 20);
};

/** A screen on an arm. The lit picture is added separately, from `SCREENS`. */
export const SCREENS: { x: number; y: number; z: number; w: number; h: number; tilt: number; kind: number }[] = [];
const monitor = (k: Kit, x: number, y: number, z: number, w: number, kind: number, tilt = -0.12) => {
  const h = w * 0.62;
  k.box("dark", w + 0.03, h + 0.03, 0.03, x, y, z, 0.01, tilt);
  k.box("steel", 0.03, 0.03, 0.14, x, y, z - 0.08);
  SCREENS.push({ x, y: y + 0.016 * Math.sin(-tilt), z: z + 0.0165, w, h, tilt, kind });
};

const conveyor = (k: Kit, x: number, w: number) => {
  for (const s of [-1, 1]) {
    k.box("steel", w, 0.06, 0.022, x, BELT - 0.004, s * (HALF + 0.018), 0.005);
    k.box("white", w - 0.02, 0.15, 0.03, x, BELT - 0.115, s * (HALF + 0.012), 0.008);
    for (const e of [-1, 1]) {
      k.box("steel", 0.045, BELT - 0.2, 0.045, x + e * (w / 2 - 0.07), (BELT - 0.2) / 2 + 0.03, s * HALF, 0.004);
      k.cyl("rubber", 0.034, 0.03, x + e * (w / 2 - 0.07), 0.015, s * HALF, "y", 16);
    }
    k.box("steel", w - 0.16, 0.035, 0.035, x, 0.26, s * HALF, 0.004);
  }
  k.box("rubber", w, 0.02, HALF * 2, x, BELT - 0.03, 0);
  k.box("white", 0.17, 0.12, 0.05, x, BELT - 0.13, HALF + 0.055, 0.01);
  estop(k, x + 0.045, BELT - 0.13, HALF + 0.085);
  k.cyl("lamp", 0.011, 0.012, x - 0.04, BELT - 0.13, HALF + 0.083, "z", 16);
};

/** Magazines of bare boards going in. */
const magazines = (k: Kit, x: number, w: number) => {
  const d = 0.92;
  cabinet(k, x, w, 0.6, d, 1);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box("steel", 0.04, 1.02, 0.04, x + sx * (w / 2 - 0.03), 1.1, sz * (d / 2 - 0.03), 0.004);
  k.box("white", w, 0.05, d, x, 1.6, 0, 0.014);
  for (const [y, h] of [[0.94, 0.52], [1.4, 0.3]] as const) {
    for (const s of [-1, 1]) k.box("dark", w * 0.62, h, 0.018, x, y, s * 0.2, 0.004);
    k.box("dark", w * 0.62, 0.02, 0.42, x, y - h / 2, 0);
    const n = Math.floor(h / 0.018);
    for (let i = 1; i < n; i++) k.box("green", w * 0.46, 0.004, 0.37, x, y - h / 2 + i * 0.018, 0);
  }
  stackLight(k, x + w / 2 - 0.1, 1.62, -0.28);
};

/** Printer and inspection: a lower cabinet, a hood and a big dark window that mirrors the hall. */
const hooded = (w: number, d: number, h: number, kind: number) => (k: Kit, x: number) => {
  cabinet(k, x, w, 0.84, d);
  const top = h - 0.84;
  k.box("white", w, top, d, x, 0.84 + top / 2 + 0.004, 0, 0.045);
  k.box("smoke", w * 0.6, top * 0.62, 0.024, x - w * 0.13, 0.84 + top * 0.53, d / 2 + 0.004, 0.02);
  k.box("steel", w * 0.3, 0.02, 0.028, x - w * 0.13, 0.84 + top * 0.16, d / 2 + 0.026, 0.009);
  slots(k, x, w);
  monitor(k, x + w * 0.33, 0.84 + top * 0.6, d / 2 + 0.13, 0.3, kind);
  k.box("grey", 0.3, 0.018, 0.15, x + w * 0.33, 0.84 + top * 0.12, d / 2 + 0.1, 0.007, 0.16);
  estop(k, x + w * 0.43, 0.9, d / 2 + 0.014);
  for (let i = 0; i < 9; i++) k.box("dark", 0.34, 0.006, 0.014, x, h + 0.006, -d * 0.18 + i * 0.03);
  stackLight(k, x + w / 2 - 0.13, h, -d / 2 + 0.2);
};

/** Where the placement machines' windows are, for the glass and the moving heads. */
export const HEADS: { x: number; w: number; d: number }[] = [];
const placer = (k: Kit, x: number, w: number) => {
  const d = 1.5;
  const [y0, y1, h] = [0.86, 1.34, 1.56];
  cabinet(k, x, w, y0, d, 3);
  k.box("white", w, h - y1, d, x, (h + y1) / 2, 0, 0.05);
  k.box("white", w, y1 - y0 + 0.06, 0.1, x, (y0 + y1) / 2, -d / 2 + 0.05);
  for (const s of [-1, 1]) {
    k.box("white", 0.075, y1 - y0 + 0.05, d, x + s * (w / 2 - 0.0375), (y0 + y1) / 2, 0, 0.012);
    k.box("cool", 0.018, 0.018, d - 0.3, x + s * (w / 2 - 0.1), y1 - 0.02, 0);
  }
  k.box("dark", w - 0.14, 0.03, d - 0.12, x, y0 + 0.012, 0);
  k.box("cool", w - 0.3, 0.014, 0.03, x, y1 - 0.012, -d / 2 + 0.16);
  k.box("green", w - 0.012, 0.03, 0.012, x, y1 + 0.03, d / 2 + 0.002);
  slots(k, x, w);
  for (const s of [-1, 1]) k.box("steel", w - 0.15, 0.03, 0.018, x, BELT + 0.012, s * HALF);
  k.box("rubber", w - 0.15, 0.012, HALF * 2, x, BELT - 0.018, 0);
  for (const s of [-1, 1]) k.box("steel", 0.035, 0.04, d - 0.24, x + s * (w / 2 - 0.13), y1 - 0.09, 0, 0.004); // rails the beam runs on
  // Reels of parts on their cart
  k.box("dark", w * 0.76, 0.5, 0.3, x, 0.42, d / 2 + 0.17, 0.018);
  k.box("steel", w * 0.76, 0.03, 0.34, x, 0.69, d / 2 + 0.17, 0.006);
  const n = 15;
  for (let i = 0; i < n; i++) {
    const rx = x - w * 0.35 + (i * w * 0.7) / (n - 1);
    k.cyl(i % 5 === 2 ? "gold" : i % 3 ? "green" : "grey", 0.115, 0.016, rx, 0.84, d / 2 + 0.2, "x", 32);
    k.cyl("steel", 0.032, 0.022, rx, 0.84, d / 2 + 0.2, "x", 16);
    k.box("steel", 0.024, 0.022, 0.26, rx, 0.735, d / 2 + 0.06);
  }
  for (const s of [-1, 1]) k.cyl("rubber", 0.05, 0.03, x + s * w * 0.3, 0.05, d / 2 + 0.2, "x", 20);
  monitor(k, x + w * 0.36, 1.47, d / 2 + 0.1, 0.32, 1);
  stackLight(k, x - w / 2 + 0.16, h, -d / 2 + 0.24);
  HEADS.push({ x, w, d });
};

export const HEAT: { x: number; y: number; z: number }[] = [];
const oven = (k: Kit, x: number, w: number) => {
  const d = 1.22;
  cabinet(k, x, w, 0.8, d, 6);
  k.box("white", w - 0.36, 0.5, d, x, 1.07, 0, 0.11);
  for (const s of [-1, 1]) k.box("grey", 0.24, 0.4, d - 0.16, x + s * (w / 2 - 0.12), 1.02, 0, 0.05);
  slots(k, x, w);
  const zones = 7;
  const each = (w - 0.5) / zones;
  for (let i = 0; i < zones; i++) {
    const cx = x - (w - 0.5) / 2 + each * (i + 0.5);
    if (i) k.box("dark", 0.007, 0.46, d + 0.004, cx - each / 2, 1.07, 0, 0.003);
    k.box("dark", 0.25, 0.125, 0.02, cx, 1.06, d / 2 + 0.002, 0.03);
    k.box("warm", 0.2, 0.078, 0.012, cx, 1.06, d / 2 + 0.01, 0.02);
    HEAT.push({ x: cx, y: 1.06, z: d / 2 + 0.03 });
    k.box("steel", 0.16, 0.014, 0.022, cx, 0.905, d / 2 + 0.012, 0.006);
  }
  for (const s of [-1, 1]) {
    const cx = x + s * w * 0.31;
    k.cyl("steel", 0.1, 2.9, cx, 2.77, -0.18, "y", 32);
    for (const y of [1.36, 2.1, 2.9, 3.7]) k.cyl("steel", 0.128, 0.03, cx, y, -0.18, "y", 32);
    k.cyl("steel", 0.18, 0.09, cx, 1.35, -0.18, "y", 32, 0.11);
  }
  monitor(k, x + w * 0.36, 1.45, d / 2 - 0.02, 0.36, 2);
  stackLight(k, x - w / 2 + 0.36, 1.32, -0.3);
};

const cooling = (k: Kit, x: number, w: number) => {
  conveyor(k, x, w);
  for (const s of [-1, 1]) k.box("steel", 0.03, 0.42, 0.03, x + s * (w / 2 - 0.08), BELT + 0.2, -HALF - 0.02, 0.003);
  k.box("white", w - 0.08, 0.09, 0.44, x, BELT + 0.42, 0, 0.02);
  for (const s of [-1, 0, 1]) { k.cyl("dark", 0.095, 0.02, x + s * 0.24, BELT + 0.372, 0, "y", 32); k.cyl("steel", 0.03, 0.026, x + s * 0.24, BELT + 0.37, 0, "y", 16); }
};

/** The robot that takes finished boards off the line. The arm itself moves, so it lives in scene.ts. */
export const ROBOT = { x: 0, z: -0.62, top: 0.62 };
export const TRAY = { x: 0, y: 0.8, z: 0.72 };
const robotCell = (k: Kit, x: number, w: number) => {
  conveyor(k, x - w / 2 + 0.36, 0.72);
  k.box("dark", 0.44, 0.03, 0.44, x + 0.12, 0.015, ROBOT.z, 0.008);
  k.cyl("green", 0.15, 0.56, x + 0.12, 0.31, ROBOT.z, "y", 40);
  k.cyl("steel", 0.18, 0.03, x + 0.12, 0.605, ROBOT.z, "y", 40);
  ROBOT.x = x + 0.12;
  TRAY.x = x + 0.36;
  k.box("steel", 0.66, 0.03, 0.56, TRAY.x, TRAY.y - 0.03, TRAY.z, 0.006);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) k.box("steel", 0.035, TRAY.y - 0.05, 0.035, TRAY.x + sx * 0.29, (TRAY.y - 0.05) / 2, TRAY.z + sz * 0.24, 0.003);
  for (const s of [-1, 1]) { k.box("dark", 0.6, 0.05, 0.02, TRAY.x, TRAY.y + 0.005, TRAY.z + s * 0.24, 0.005); k.box("dark", 0.02, 0.05, 0.48, TRAY.x + s * 0.29, TRAY.y + 0.005, TRAY.z, 0.005); }
  // a laser scanner at the robot's foot watches the marked floor, instead of a fence
  k.box("dark", 0.2, 0.1, 0.14, x + 0.12, 0.08, ROBOT.z + 0.29, 0.012);
  k.cyl("gold", 0.065, 0.07, x + 0.12, 0.165, ROBOT.z + 0.29, "y", 32);
  k.cyl("smoke", 0.062, 0.035, x + 0.12, 0.218, ROBOT.z + 0.29, "y", 32);
  k.cyl("gold", 0.066, 0.03, x + 0.12, 0.25, ROBOT.z + 0.29, "y", 32, 0.05);
};

const LINE: Machine[] = [
  { name: "Loader", w: 0.8, draw: magazines },
  { name: "Printer", w: 1.35, draw: hooded(1.35, 1.3, 1.46, 0) },
  { name: "Paste check", w: 0.86, draw: hooded(0.86, 1.16, 1.58, 3) },
  { name: "Conveyor", w: 0.7, draw: conveyor },
  { name: "Placement 1", w: 1.55, draw: placer },
  { name: "Placement 2", w: 1.55, draw: placer },
  { name: "Conveyor", w: 0.7, draw: conveyor },
  { name: "Oven", w: 4, draw: oven },
  { name: "Cooling", w: 0.86, draw: cooling },
  { name: "Inspection", w: 1, draw: hooded(1, 1.2, 1.62, 3) },
  { name: "Robot", w: 1.5, draw: robotCell },
];
const GAP = 0.03;

/** Draws the line from x = 0 and says where each machine stands. */
export const drawLine = (k: Kit): Placed[] => {
  SCREENS.length = HEADS.length = HEAT.length = 0;
  let x = 0;
  return LINE.map((m) => {
    m.draw(k, x + m.w / 2, m.w);
    const at = { name: m.name, x0: x, x1: x + m.w };
    x += m.w + GAP;
    return at;
  });
};
