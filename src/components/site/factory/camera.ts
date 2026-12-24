import * as THREE from "three";

/*
  The camera's path, as keys along the flight (0–1): where it stands, what it looks at and
  its lens. Between keys it follows one continuous curve, so its speed never jumps.
  `shift` slides the picture sideways or down, to leave room for the text.
*/
type Key = { at: number; pos: [number, number, number]; look: [number, number, number]; fov: number; shift: [number, number] };

const WIDE: Key[] = [
  { at: 0, pos: [-2.7, 1.75, 4.3], look: [4.2, 0.95, -0.35], fov: 32, shift: [0.13, 0] },
  { at: 0.2, pos: [1.7, 1.55, 3.15], look: [5.0, 1.0, 0], fov: 32, shift: [0.12, 0] },
  { at: 0.4, pos: [5.5, 1.62, 2.75], look: [7.0, 1.02, 0], fov: 32, shift: [0.15, 0] },
  { at: 0.64, pos: [11.0, 2.3, 4.7], look: [10.4, 0.95, -0.2], fov: 33, shift: [0.17, 0] },
  { at: 0.84, pos: [16.6, 1.9, 3.5], look: [14.1, 0.95, 0], fov: 33, shift: [0.17, 0] },
  { at: 1, pos: [18.2, 2.0, 2.9], look: [13.6, 0.95, 0], fov: 32, shift: [0.17, 0] },
];
const TALL: Key[] = [
  { at: 0, pos: [-3.1, 2.1, 4.0], look: [2.6, 0.95, -0.3], fov: 44, shift: [0, -0.2] },
  { at: 0.2, pos: [1.0, 1.9, 3.7], look: [4.2, 1.0, 0], fov: 44, shift: [0, -0.2] },
  { at: 0.4, pos: [4.5, 1.8, 3.6], look: [6.1, 1.0, 0], fov: 44, shift: [0, -0.2] },
  { at: 0.64, pos: [11.9, 2.3, 4.5], look: [9.9, 0.95, 0], fov: 44, shift: [0, -0.2] },
  { at: 0.84, pos: [16.9, 2.1, 3.9], look: [14.2, 0.95, 0], fov: 44, shift: [0, -0.2] },
  { at: 1, pos: [18.3, 2.2, 3.2], look: [14.0, 0.95, 0], fov: 44, shift: [0, -0.2] },
];

const flat = (k: Key) => [...k.pos, ...k.look, k.fov, ...k.shift];

/** A cubic curve through every key. Its slope at a key is the average speed around it. */
const along = (keys: Key[]) => {
  const v = keys.map(flat);
  const n = keys.length;
  const slope = v.map((_, i) => {
    const [a, b] = [Math.max(0, i - 1), Math.min(n - 1, i + 1)];
    return v[i].map((__, c) => (v[b][c] - v[a][c]) / (keys[b].at - keys[a].at));
  });
  return (t: number): number[] => {
    const i = Math.min(n - 2, Math.max(0, keys.findIndex((k) => k.at > t) - 1 + (t >= 1 ? n : 0)));
    const d = keys[i + 1].at - keys[i].at;
    const u = Math.min(1, Math.max(0, (t - keys[i].at) / d));
    const [u2, u3] = [u * u, u * u * u];
    return v[i].map((p, c) => (2 * u3 - 3 * u2 + 1) * p + (u3 - 2 * u2 + u) * d * slope[i][c] + (3 * u2 - 2 * u3) * v[i + 1][c] + (u3 - u2) * d * slope[i + 1][c]);
  };
};

const paths = { wide: along(WIDE), tall: along(TALL) };
const look = new THREE.Vector3();

/** Points `cam` for flight position t. `drift` is seconds, for a breath of movement at rest. */
export const aim = (cam: THREE.PerspectiveCamera, t: number, w: number, h: number, drift: number): void => {
  const aspect = w / h;
  const tall = aspect < 0.85;
  const p = paths[tall ? "tall" : "wide"](t);
  cam.position.set(p[0] + Math.sin(drift * 0.31) * 0.035, p[1] + Math.sin(drift * 0.23 + 1) * 0.02, p[2] + Math.sin(drift * 0.19 + 2) * 0.03);
  look.set(p[3], p[4], p[5]);
  cam.aspect = aspect;
  // the lens is meant for 16:9; a narrower window sees as much sideways, a wider one no less in height
  cam.fov = tall ? p[6] : aspect >= 1.6 ? p[6] : (2 * Math.atan(Math.tan((p[6] * Math.PI) / 360) * Math.min(1.5, 1.6 / aspect)) * 180) / Math.PI;
  // text sits beside the picture only from 1024 px up; below that it is on top
  const side = tall || w < 1024 ? 0 : p[7];
  const down = tall || w < 1024 ? -0.2 : p[8];
  cam.setViewOffset(w, h, -side * w, down * h, w, h);
  cam.lookAt(look);
  cam.updateProjectionMatrix();
};
