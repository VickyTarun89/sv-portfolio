import * as THREE from "three";
import { aim } from "./camera";
import { BELT, HEADS, HEAT, Kit, ROBOT, SCREENS, TRAY, drawLine, type Placed } from "./kit";

/*
  The factory hall, drawn live. The camera follows the scroll; the boards, placement heads
  and robot run on their own clock, so the line keeps working when nobody scrolls.
*/

export type Factory = {
  /** Where the camera is along its flight, 0–1. */
  at: number;
  /** Runs while true. */
  show(on: boolean): void;
  dispose(): void;
};

const smooth = (t: number) => { const u = Math.min(1, Math.max(0, t)); return u * u * u * (u * (u * 6 - 15) + 10); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** The same "random" number every time for the same input. */
const dice = (n: number) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

const paper = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, srgb = true) => {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  const c = el.getContext("2d");
  if (c) draw(c);
  const t = new THREE.CanvasTexture(el);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};

/** What the surfaces mirror: a dark hall with rows of long lamps. Never seen itself. */
const surroundings = (r: THREE.WebGLRenderer) => {
  const s = new THREE.Scene();
  s.background = new THREE.Color(0x0b1d17);
  const panel = (w: number, h: number, power: number, x: number, y: number, z: number, tint = 0xffffff) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(tint).multiplyScalar(power), side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  for (const z of [-7, -2.4, 2.4, 7]) for (const x of [-10, 0, 10]) panel(7.5, 0.7, 10, x, 6, z, 0xf2fff9);
  for (let i = -9; i <= 9; i++) panel(2.6, 11, i % 2 ? 0.8 : 1.6, i * 3.6, 0.5, 13, 0xe9fff5); // tall windows opposite the line, for its dark glass to mirror
  panel(5, 5, 1.6, -14, 3, 2, 0xfff0d0);
  panel(5, 5, 1.1, 14, 3, 0, 0xd8fff0);
  panel(40, 40, 0.09, 0, -5, 0.01, 0x9db8ac);
  const g = new THREE.PMREMGenerator(r);
  const out = g.fromScene(s, 0.012).texture;
  g.dispose();
  s.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); (o.material as THREE.Material).dispose(); } });
  return out;
};

const pcb = () => paper(512, 384, (c) => {
  c.fillStyle = "#0c7a4b"; c.fillRect(0, 0, 512, 384);
  c.strokeStyle = "#1c9a63"; c.lineWidth = 2.5;
  for (let i = 0; i < 46; i++) {
    let [x, y] = [dice(i) * 512, dice(i + 90) * 384];
    c.beginPath(); c.moveTo(x, y);
    for (let k = 0; k < 3; k++) { if (k % 2) x += (dice(i * 7 + k) - 0.5) * 220; else y += (dice(i * 5 + k) - 0.5) * 180; c.lineTo(x, y); }
    c.stroke();
  }
  c.fillStyle = "#e2c25a";
  for (let i = 0; i < 120; i++) c.fillRect(Math.floor(dice(i + 300) * 60) * 8.5, Math.floor(dice(i + 700) * 45) * 8.5, 5, 5);
  for (let i = 0; i < 26; i++) c.fillRect(40 + i * 17, 362, 10, 18);
  for (const [x, y] of [[18, 18], [494, 18], [18, 340], [494, 340]]) { c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); }
});

const screen = (kind: number) => paper(640, 400, (c) => {
  c.fillStyle = "#071812"; c.fillRect(0, 0, 640, 400);
  c.fillStyle = "#0f5a3d"; c.fillRect(0, 0, 640, 46);
  c.fillStyle = "#e9f5ef"; c.font = "600 25px sans-serif";
  c.fillText(["Printing", "Placing", "Oven profile", "Checking"][kind], 18, 32);
  c.fillStyle = "#3fe08c"; c.beginPath(); c.arc(610, 23, 9, 0, 7); c.fill();
  if (kind === 2) {
    c.strokeStyle = "#1c4636"; c.lineWidth = 2;
    for (let i = 1; i < 7; i++) { c.beginPath(); c.moveTo(24 + i * 86, 66); c.lineTo(24 + i * 86, 372); c.stroke(); }
    c.strokeStyle = "#ffb31a"; c.lineWidth = 7; c.lineJoin = "round"; c.beginPath();
    [[24, 350], [120, 270], [260, 215], [370, 190], [450, 96], [505, 104], [616, 330]].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.stroke();
    return;
  }
  c.fillStyle = "#0c7a4b"; c.fillRect(24, 70, 372, 300);
  for (let i = 0; i < 26; i++) {
    const [x, y] = [44 + dice(i + 5) * 310, 88 + dice(i + 55) * 250];
    c.fillStyle = "#0a1a14"; c.fillRect(x, y, 30, 18);
    c.strokeStyle = kind === 3 ? "#3fe08c" : "#f2b612"; c.lineWidth = 2.5; c.strokeRect(x - 5, y - 5, 40, 28);
  }
  for (let i = 0; i < 7; i++) { c.fillStyle = "#1b4637"; c.fillRect(420, 78 + i * 42, 196, 24); c.fillStyle = i % 3 ? "#3fe08c" : "#f2b612"; c.fillRect(420, 78 + i * 42, 196 * (0.45 + dice(i + kind * 9) * 0.55), 24); }
});

const soft = (stops: [number, string][]) => paper(128, 128, (c) => {
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  stops.forEach(([o, s]) => g.addColorStop(o, s));
  c.fillStyle = g; c.fillRect(0, 0, 128, 128);
});

const hall = (k: Kit, length: number) => {
  const [mid, back] = [length / 2, -6.4];
  k.box("wall", 60, 6.4, 0.2, mid, 3.2, back - 0.3);
  k.box("dark", 60, 0.16, 0.06, mid, 0.08, back - 0.16);
  k.box("gold", 60, 0.05, 0.03, mid, 1.32, back - 0.185);
  for (let x = -14; x < length + 16; x += 0.5) k.box("post", 0.035, 5.2, 0.04, x, 3.95, back - 0.19);
  for (let x = -13.5; x < length + 16; x += 4.5) {
    k.box("post", 0.3, 5.6, 0.3, x, 2.8, back + 0.1, 0.02);
    k.box("gold", 0.33, 1.1, 0.33, x, 0.55, back + 0.1, 0.02);
    k.box("post", 0.16, 0.26, 16, x, 5.3, back + 8);
    k.box("post", 0.08, 0.08, 16, x, 4.72, back + 8);
    for (let z = 0; z < 15; z += 1.5) k.box("post", 0.05, 0.05, 0.96, x, 5.0, back + 0.8 + z, 0, (z / 1.5) % 2 ? 0.66 : -0.66);
  }
  for (const z of [-3.4, 0.7, 4.6]) for (let x = -12; x < length + 14; x += 3) {
    k.box("dark", 2.2, 0.07, 0.24, x, 4.5, z, 0.01);
    k.box("cool", 2.1, 0.02, 0.16, x, 4.46, z);
  }
  k.box("steel", 60, 0.05, 0.34, mid, 3.75, -1.6, 0.01); // cable tray over the line
  for (const s of [-1, 1]) k.box("steel", 60, 0.09, 0.012, mid, 3.79, -1.6 + s * 0.17);
};

const floor = (length: number, shine: boolean) => {
  const g = new THREE.Group();
  const grain = paper(1024, 1024, (c) => {
    c.fillStyle = "#808080"; c.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 5200; i++) {
      const r = 6 + dice(i) * 46; const v = dice(i + 9000) > 0.5 ? 255 : 0;
      c.fillStyle = `rgba(${v},${v},${v},0.014)`;
      c.beginPath(); c.arc(dice(i + 3000) * 1024, dice(i + 6000) * 1024, r, 0, 7); c.fill();
    }
  }, false);
  grain.wrapS = grain.wrapT = THREE.RepeatWrapping;
  grain.repeat.set(11, 4);
  const top = new THREE.Mesh(new THREE.PlaneGeometry(64, 24), new THREE.MeshStandardMaterial({ color: 0x3c4b45, roughness: 0.62, metalness: 0.05, roughnessMap: grain, transparent: shine, opacity: shine ? 0.86 : 1 }));
  top.rotation.x = -Math.PI / 2;
  top.position.set(length / 2, 0, 4);
  top.receiveShadow = true;
  g.add(top);
  const flat = (w: number, d: number, x: number, z: number, m: THREE.Material, y: number) => {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m);
    p.rotation.x = -Math.PI / 2;
    p.position.set(x, y, z);
    p.receiveShadow = true;
    p.renderOrder = 1;
    g.add(p);
  };
  const paint = new THREE.MeshStandardMaterial({ color: 0xd99406, roughness: 0.55, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 });
  const joint = new THREE.MeshStandardMaterial({ color: 0x1c2723, roughness: 0.9, transparent: true, polygonOffset: true, polygonOffsetFactor: -1 });
  for (const z of [1.72, 3.6, -1.75, -3.0]) flat(length + 16, 0.075, length / 2, z, paint, 0.002);
  for (let x = -10; x < length + 14; x += 5) flat(0.012, 24, x, 4, joint, 0.001);
  // the robot's floor, marked out
  const [rx, rz, rw, rd] = [length + 0.05, 0.02, 2.3, 3.0];
  for (const s of [-1, 1]) { flat(rw, 0.05, rx, rz + (s * rd) / 2, paint, 0.0025); flat(0.05, rd + 0.05, rx + (s * rw) / 2, rz, paint, 0.0025); }
  // the soft darkness where machines meet the floor
  const shade = paper(512, 64, (c) => {
    c.filter = "blur(9px)"; c.fillStyle = "rgba(0,0,0,0.85)"; c.fillRect(14, 15, 484, 34);
  });
  flat(length + 0.9, 2.5, length / 2, 0.05, new THREE.MeshBasicMaterial({ map: shade, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 }), 0.003);
  return g;
};

/* ---- moving parts ---- */

const CYCLE = 3.4; // seconds between boards
const PITCH = 0.72; // metres between boards
const MOVE = 0.5; // share of the cycle the belt runs
const THICK = 0.004;

const boards = (from: number, pick: number, cover: number) => {
  const map = pcb();
  const count = Math.ceil((pick - from) / PITCH) + 1;
  const bare = new THREE.InstancedMesh(new THREE.BoxGeometry(0.27, THICK, 0.2), new THREE.MeshStandardMaterial({ map, roughness: 0.35, metalness: 0.1 }), count);
  const parts = new Kit();
  for (let i = 0; i < 26; i++) {
    const [w, d] = [0.012 + dice(i) * 0.02, 0.01 + dice(i + 40) * 0.014];
    parts.box(i % 6 === 0 ? "steel" : "dark", w, 0.006, d, (dice(i + 80) - 0.5) * 0.22, 0.005, (dice(i + 120) - 0.5) * 0.15);
  }
  parts.box("dark", 0.056, 0.007, 0.056, 0.02, 0.0055, 0.01, 0.002);
  parts.box("steel", 0.05, 0.016, 0.03, -0.1, 0.009, 0.05, 0.002);
  parts.box("grey", 0.016, 0.018, 0.09, 0.118, 0.01, -0.02, 0.002);
  const populated = parts.build(false).children.map((m) => {
    const mesh = m as THREE.Mesh;
    const im = new THREE.InstancedMesh(mesh.geometry, mesh.material, count);
    return im;
  });
  const all = [bare, ...populated];
  for (const m of all) { m.frustumCulled = false; m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); }
  bare.receiveShadow = true;
  const m = new THREE.Matrix4();
  const none = new THREE.Matrix4().makeScale(0, 0, 0);
  return {
    objects: all as THREE.Object3D[],
    /** `hand`: where the board in the robot's grip is, or where it was put down. */
    set(run: number, hand: THREE.Matrix4) {
      for (let i = 0; i < count; i++) {
        const x = pick - (i - run) * PITCH;
        const seen = i > 0 && x > from;
        const at = i === 0 ? hand : m.makeTranslation(x, BELT - 0.018, 0);
        bare.setMatrixAt(i, seen || i === 0 ? at : none);
        for (const p of populated) p.setMatrixAt(i, i === 0 || (seen && x > cover) ? at : none);
      }
      for (const a of all) (a as THREE.InstancedMesh).instanceMatrix.needsUpdate = true;
    },
  };
};

/** One placement machine's moving beam and head: reel to board and back, 0.8 s a part. */
const placement = (x: number, w: number, d: number, seed: number, near: number) => {
  const beam = new THREE.Group();
  const k = new Kit();
  k.box("steel", 0.11, 0.07, d - 0.22, 0, 1.225, 0, 0.008);
  k.box("dark", 0.115, 0.016, d - 0.3, 0, 1.225, 0);
  beam.add(...k.build(true).children);
  const head = new THREE.Group();
  const h = new Kit();
  h.box("white", 0.17, 0.17, 0.15, 0, 1.165, 0, 0.02);
  h.box("gold", 0.172, 0.03, 0.152, 0, 1.205, 0, 0.008);
  for (let i = 0; i < 4; i++) { h.cyl("steel", 0.011, 0.08, -0.054 + i * 0.036, 1.05, 0.02, "y", 12); h.cyl("dark", 0.006, 0.03, -0.054 + i * 0.036, 1.0, 0.02, "y", 10); }
  h.cyl("cool", 0.024, 0.008, 0, 1.078, -0.045, "y", 20);
  head.add(...h.build(true).children);
  beam.add(head);
  beam.position.x = x;
  const STEP = 0.8;
  const spot = (n: number): [number, number] => {
    if (n % 2 === 0) return [(dice(n + seed) - 0.5) * w * 0.55, d / 2 - 0.2];
    return [near - x + (dice(n + seed + 0.3) - 0.5) * 0.2, (dice(n + seed + 0.7) - 0.5) * 0.13];
  };
  return {
    object: beam,
    set(t: number) {
      const n = Math.floor(t / STEP + seed);
      const u = t / STEP + seed - n;
      const [a, b] = [spot(n), spot(n + 1)];
      const go = smooth(u / 0.74); // travel, then a short stop to pick or place
      beam.position.x = x + mix(a[0], b[0], go);
      head.position.z = mix(a[1], b[1], go);
      head.position.y = u > 0.74 ? -0.028 * Math.sin(((u - 0.74) / 0.26) * Math.PI) : 0;
    },
  };
};

/** The arm: a turning base, two links and a wrist that keeps the board level. */
const arm = (pick: number) => {
  const L1 = 0.74;
  const L2 = 0.78;
  const UP = 0.3; // shoulder above the base
  const TOOL = 0.2; // wrist to board
  const base = new THREE.Group();
  base.position.set(ROBOT.x, ROBOT.top, ROBOT.z);
  const part = (draw: (k: Kit) => void) => { const k = new Kit(); draw(k); const g = new THREE.Group(); g.add(...k.build(true).children); return g; };
  base.add(part((k) => {
    k.cyl("dark", 0.15, 0.06, 0, 0.03, 0, "y", 48);
    k.cyl("gold", 0.135, 0.16, 0, 0.14, 0, "y", 48, 0.12);
    k.box("gold", 0.2, 0.2, 0.17, 0, 0.27, 0, 0.05);
    k.cyl("dark", 0.095, 0.25, 0, UP, 0, "z", 40);
    k.cyl("steel", 0.05, 0.262, 0, UP, 0, "z", 32);
  }));
  const upper = part((k) => {
    k.cyl("gold", 0.1, 0.13, 0, 0, 0.0, "z", 40);
    k.box("gold", L1, 0.135, 0.11, L1 / 2, 0, 0, 0.045);
    k.box("dark", L1 * 0.5, 0.05, 0.116, L1 / 2, 0, 0, 0.02);
    k.cyl("gold", 0.085, 0.14, L1, 0, 0, "z", 40);
    k.cyl("dark", 0.06, 0.19, L1, 0, 0, "z", 36);
  });
  upper.position.y = UP;
  const fore = part((k) => {
    k.cyl("gold", 0.08, 0.12, 0, 0, 0, "z", 40);
    k.box("gold", 0.2, 0.13, 0.12, 0.05, 0.02, 0, 0.04);
    k.cyl("gold", 0.058, L2 - 0.14, 0.09 + (L2 - 0.14) / 2, 0, 0, "x", 36, 0.044);
    k.cyl("dark", 0.056, 0.13, L2, 0, 0, "z", 32);
  });
  fore.position.x = L1;
  const wrist = part((k) => {
    k.cyl("gold", 0.04, 0.09, 0, -0.045, 0, "y", 28);
    k.cyl("steel", 0.046, 0.016, 0, -0.095, 0, "y", 28);
    k.box("dark", 0.2, 0.018, 0.13, 0, -0.115, 0, 0.005);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { k.cyl("steel", 0.007, 0.05, sx * 0.085, -0.145, sz * 0.05, "y", 12); k.cyl("rubber", 0.009, 0.022, sx * 0.085, -0.182, sz * 0.05, "y", 16, 0.014); }
  });
  wrist.position.x = L2;
  fore.add(wrist);
  upper.add(fore);
  base.add(upper);

  const A = new THREE.Vector3(pick, BELT - 0.016, 0);
  const B = new THREE.Vector3(TRAY.x, TRAY.y + 0.06, TRAY.z);
  // measured around the robot, so it swings in an arc and never cuts through its own base
  const polar = (v: THREE.Vector3) => { const [x, z] = [v.x - ROBOT.x, v.z - ROBOT.z]; return { r: Math.hypot(x, z), a: Math.atan2(x, z), y: v.y }; };
  const [pa, pb] = [polar(A), polar(B)];
  const up = 0.3;
  const spin = new THREE.Quaternion();
  const Y = new THREE.Vector3(0, 1, 0);
  const one = new THREE.Vector3(1, 1, 1);
  const p = new THREE.Vector3();
  const hand = new THREE.Matrix4();

  /** Moves the arm to `s` (0 = over the belt, 1 = over the tray), `lift` above the lower points. */
  const pose = (s: number, lift: number) => {
    const r = mix(pa.r, pb.r, s);
    const a = mix(pa.a, pb.a, s);
    const y = mix(pa.y, pb.y, s) + lift + TOOL - 0.007;
    const h = y - (ROBOT.top + UP);
    const d = Math.min(L1 + L2 - 0.001, Math.hypot(r, h));
    const shoulder = Math.atan2(h, r) + Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d));
    const elbow = -(Math.PI - Math.acos((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2)));
    base.rotation.y = a - Math.PI / 2;
    upper.rotation.z = shoulder;
    fore.rotation.z = elbow;
    wrist.rotation.z = -shoulder - elbow;
    wrist.rotation.y = 0;
    spin.setFromAxisAngle(Y, a - Math.PI / 2);
    p.set(ROBOT.x + Math.sin(a) * r, y - TOOL + 0.007, ROBOT.z + Math.cos(a) * r);
  };
  const turnAtPick = pa.a - Math.PI / 2;
  const level = new THREE.Quaternion();

  return {
    object: base,
    hand,
    /** f: place in the cycle, 0–1. The belt stops at MOVE and the board is lifted straight after. */
    set(f: number) {
      // over belt → down → grip → up and across → down → let go → back
      const g = (f - MOVE + 1) % 1; // 0 = belt has just stopped
      const down = smooth(g / 0.1) - smooth((g - 0.14) / 0.12);
      const across = smooth((g - 0.2) / 0.28) - smooth((g - 0.66) / 0.3);
      const drop = smooth((g - 0.46) / 0.11) - smooth((g - 0.6) / 0.12);
      const low = Math.max(down, drop);
      pose(across, up * (1 - low));
      if (g >= 0.12 && g < 0.585) {
        level.setFromAxisAngle(Y, -turnAtPick).premultiply(spin); // the board turns with the wrist
        hand.compose(p, level, one);
      } else if (g < 0.12) {
        hand.makeTranslation(pick, BELT - 0.018, 0);
      } else {
        // on the tray, settling into the stack as the tray steps down
        level.setFromAxisAngle(Y, pb.a - pa.a);
        hand.compose(p.set(B.x, B.y - smooth((g - 0.7) / 0.2) * THICK * 1.6, B.z), level, one);
      }
      return g;
    },
  };
};

/** Tries the graphics chip before anyone sees the picture, and says how long one frame takes it (ms). */
const cost = (r: THREE.WebGLRenderer, draw: () => void) => {
  const gl = r.getContext();
  const px = new Uint8Array(4);
  const times: number[] = [];
  for (let i = 0; i < 9; i++) {
    const s = performance.now();
    draw();
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); // waits until it is really drawn
    times.push(performance.now() - s);
  }
  return Math.min(...times.slice(2)); // the best one: anything above it is the rest of the computer being busy
};

export type Info = { machines: number; metres: number };
/** Machines on the line and its length, for the text that names them. */
export const count = (line: Placed[]): Info => ({ machines: line.length, metres: line[line.length - 1].x1 });

export async function createFactory(canvas: HTMLCanvasElement, pause: () => Promise<void>): Promise<Factory> {
  const small = Math.min(window.innerWidth, window.innerHeight) < 700 || window.matchMedia("(pointer: coarse)").matches;
  const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance", stencil: false });
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 0.96;
  r.shadowMap.enabled = true;
  r.shadowMap.type = THREE.PCFShadowMap;

  const world = new THREE.Scene();
  const night = new THREE.Color(0x071a13);
  world.background = night;
  world.fog = new THREE.Fog(night, 9, 27);
  world.environment = surroundings(r);
  world.environmentIntensity = 0.62;
  await pause();

  const kit = new Kit();
  const line = drawLine(kit);
  const { metres } = count(line);
  const still = kit.build(true);
  world.add(still);
  await pause();
  const room = new Kit();
  hall(room, metres);
  const shell = room.build(false);
  world.add(shell);
  const ground = floor(metres, true);
  world.add(ground);
  // the line again, upside down under a slightly see-through floor: a polished floor for the price of a second draw
  const mirror = still.clone();
  mirror.scale.y = -1;
  mirror.traverse((o) => { o.castShadow = false; o.receiveShadow = false; });
  world.add(mirror);
  // a second line further back, for depth
  const second = still.clone();
  second.position.set(-3.2, 0, -4.35);
  second.traverse((o) => { o.castShadow = false; });
  world.add(second);
  await pause();

  const glass = new THREE.MeshStandardMaterial({ color: 0xcfe9df, roughness: 0.04, metalness: 0.1, transparent: true, opacity: 0.1, envMapIntensity: 2.2, depthWrite: false });
  for (const h of HEADS) {
    const g = new THREE.Mesh(new THREE.PlaneGeometry(h.w - 0.15, 0.47), glass);
    g.position.set(h.x, 1.1, h.d / 2 - 0.012);
    g.renderOrder = 3;
    world.add(g);
  }
  const pictures = [0, 1, 2, 3].map((k) => new THREE.MeshBasicMaterial({ map: screen(k), toneMapped: false }));
  for (const s of SCREENS) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(s.w, s.h), pictures[s.kind]);
    m.position.set(s.x, s.y, s.z);
    m.rotation.x = s.tilt;
    world.add(m);
  }
  const heat = new THREE.SpriteMaterial({ map: soft([[0, "rgba(255,150,50,0.75)"], [0.35, "rgba(255,110,20,0.22)"], [1, "rgba(255,90,0,0)"]]), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
  for (const h of HEAT) { const s = new THREE.Sprite(heat); s.position.set(h.x, h.y, h.z + 0.02); s.scale.set(0.62, 0.42, 1); s.renderOrder = 4; world.add(s); }

  const sun = new THREE.DirectionalLight(0xfff6e6, 2.5);
  sun.position.set(metres / 2 + 5, 9, 7.5);
  sun.target.position.set(metres / 2, 0, 0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(small ? 2048 : 4096, small ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -metres / 2 - 1.2, right: metres / 2 + 1.2, top: 3.4, bottom: -3.4, near: 2, far: 20 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.012;
  sun.shadow.radius = 2.2;
  world.add(sun, sun.target, new THREE.HemisphereLight(0xe5fff4, 0x24352d, 0.55));
  const lamp = (color: number, power: number, x: number, y: number, z: number, reach: number) => { const l = new THREE.PointLight(color, power, reach, 1.8); l.position.set(x, y, z); world.add(l); };
  HEADS.forEach((h) => lamp(0xe8fff6, 1.5, h.x, 1.27, 0.25, 1.7));
  lamp(0xff8a30, 1.1, (HEAT[0].x + HEAT[HEAT.length - 1].x) / 2, 1.15, 0.95, 1.5);

  const end = line[line.length - 1];
  const pick = end.x0 + 0.52;
  const robot = arm(pick);
  const near = (x: number) => pick - Math.round((pick - x) / PITCH) * PITCH;
  const heads = HEADS.map((h, i) => placement(h.x, h.w, h.d, i * 3 + 0.4 * i, near(h.x)));
  const flow = boards(line[0].x1 - 0.3, pick, HEADS[0].x);
  const stack = new Kit();
  for (let i = 0; i < 8; i++) { stack.box("green", 0.27, THICK, 0.2, 0, i * 0.0075, 0); stack.box("dark", 0.2, 0.0035, 0.14, 0, i * 0.0075 - 0.0037, 0); }
  const pile = stack.build(true);
  pile.position.set(TRAY.x, TRAY.y + 0.002, TRAY.z);
  // the stack lies the way the robot puts boards down
  pile.rotation.y = Math.atan2(TRAY.x - ROBOT.x, TRAY.z - ROBOT.z) - Math.atan2(pick - ROBOT.x, -ROBOT.z);
  world.add(robot.object, pile, ...flow.objects, ...heads.map((h) => h.object));

  const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  let [w, h] = [1, 1];
  let sharp = Math.min(window.devicePixelRatio || 1, 2);
  const measure = () => {
    [w, h] = [Math.max(1, canvas.clientWidth), Math.max(1, canvas.clientHeight)];
    r.setPixelRatio(sharp);
    r.setSize(w, h, false);
  };

  const out: Factory = { at: 0, show, dispose };
  let clock = 0;
  const draw = () => {
    const turn = clock / CYCLE;
    const f = turn - Math.floor(turn);
    robot.set(f);
    // the belt runs in the first part of the cycle; the board it brings is the one lifted next
    flow.set(f < MOVE ? smooth(f / MOVE) - 1 : 0, robot.hand);
    for (const p of heads) p.set(clock);
    aim(cam, out.at, w, h, clock);
    r.render(world, cam);
  };

  measure();
  aim(cam, 0, w, h, 0);
  await r.compileAsync(world, cam);
  await pause();

  // Sharpness first: extras go before pixels do.
  const PIXELS = 2; // the last steps, which cost sharpness, are only taken when late pictures prove the need
  const plainer = [
    () => { r.shadowMap.autoUpdate = false; },
    () => { mirror.visible = false; },
    () => { second.visible = false; },
    () => { sharp = Math.max(1, sharp * 0.8); measure(); },
    () => { sharp = Math.max(0.85, sharp * 0.75); measure(); },
  ];
  draw(); // also draws the shadows once, which must happen before they are held still
  if (small) plainer.shift()?.();
  // A slow reading counts only if it stays slow: a busy moment elsewhere on the computer looks the same.
  const isSlow = async () => {
    for (let i = 0; i < 3; i++) { if (cost(r, draw) <= 9) return false; await pause(); }
    return true;
  };
  while (plainer.length > PIXELS && (await isSlow())) plainer.shift()?.();

  let id = 0;
  let last = 0;
  let slow = 0;
  let seen = 0;
  let poor = 0;
  const loop = (now: number) => {
    id = requestAnimationFrame(loop);
    const gap = now - last;
    last = now;
    clock += Math.min(gap, 50) / 1000;
    draw();
    // Judged by time, not by pictures: when they come slowly, the answer must not take longer too.
    seen += gap;
    if (gap > 24) slow += gap;
    if (seen >= 700) {
      poor = slow > seen * 0.4 ? poor + 1 : 0;
      if (poor >= 2) { plainer.shift()?.(); poor = 1; }
      seen = slow = 0;
    }
  };
  function show(on: boolean) {
    if (on === (id !== 0)) return;
    if (on) { last = performance.now(); seen = slow = poor = 0; id = requestAnimationFrame(loop); }
    else { cancelAnimationFrame(id); id = 0; }
  }
  const ro = new ResizeObserver(() => { measure(); draw(); });
  ro.observe(canvas);
  function dispose() {
    show(false);
    ro.disconnect();
    world.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); });
    world.environment?.dispose();
    r.dispose();
  }
  return out;
}
