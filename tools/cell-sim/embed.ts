/*
  The "Run the cell yourself" section, on the real engine and views of the Event Sim project
  (alias @sim, see vite.config.mjs). Nothing is re-implemented here: this file only picks a
  scenario, plays its trace and runs the experiments. The picture is always a replay of a run.
*/
import { Bench, simulate } from '@sim/analysis/study';
import { runKpi } from '@sim/analysis/kpis';
import { cellOf, fedMachine, refresh } from '@sim/line/cell';
import type { Trace } from '@sim/model/line';
import { ROBOTS, robotOf, type RobotType, type Scenario } from '@sim/model/scenario';
import { loadArt, type Art } from '@sim/own/art';
import { flowOf } from '@sim/own/flow';
import { examples } from '@sim/own/library';
import { buildFrame } from '@sim/view/frame';
import { makeLayout, type Layout } from '@sim/view/layout';
import { RobotView2D } from '@sim/view/robot2d';
import { RobotView3D } from '@sim/view/robot3d';
import { robotFrame } from '@sim/view/robotframe';
import { View2D, type Palette } from '@sim/view/view2d';
import { View3D } from '@sim/view/view3d';
import * as THREE from 'three';

export type Link = 'conveyors' | RobotType;
export interface Choice { link: Link; grippers: 1 | 2; stoppages: boolean }
export interface Share { name: string; working: number; waiting: number; stopped: number }
export interface Result {
  /** Most boards an hour the cell can make, and the half-width of its 95% range. */
  perHour: number;
  within: number;
  shares: Share[];
  /** What each machine (or the robot) being 20% quicker would add, best first. */
  gains: { name: string; adds: number }[];
}

const MACHINES = examples();
const find = (id: string) => MACHINES.find((m) => m.id === id);
const QUICKER = 0.8;

const PAL: Palette = {
  floor: '#dfe5e2', mark: '#f7be17', belt: '#2f3439', stripe: '#475057', rail: '#98a1a9', housing: '#f8f8f6', frame: '#b7bdc2',
  pcb: '#1c6a3e', pcbEdge: '#2b8150', pad: '#d8a93d', chip: '#1a1c1f', chipEdge: '#8e979e', robot: '#f2b705', robotEdge: '#8a6a00',
  base: '#e8ebed', tray: '#3a4046', ink: '#15181b', muted: '#59626a', accent: '#f7be17', shadow: 'rgba(0,0,0,.16)',
  state: { place: '#1f9d55', align: '#1f9d55', in: '#3b82c4', out: '#3b82c4', blocked: '#d98a00', starved: '#b9c0c6', down: '#e5322d' },
};

/** The two sample machines, linked as chosen. The loader never runs empty, so the cell shows the most it can make. */
export function scenarioOf(c: Choice): Scenario {
  const base = cellOf(MACHINES);
  return refresh(
    {
      ...base,
      releaseEvery: 0,
      hours: 1,
      warmupMin: 10,
      cells: base.cells.map((x) => ({ ...x, failures: c.stoppages })),
      robot: c.link === 'conveyors' ? null : robotOf(c.link, c.grippers),
    },
    find,
  );
}

const bench = new Bench();

/** Runs the experiments a few milliseconds at a time. Rejects when a later call replaces this one. */
export async function measure(c: Choice): Promise<Result> {
  const cap = bench.begin();
  const s = scenarioOf(c);
  const { mean, half } = await cap(s);
  const quicker: { name: string; s: Scenario }[] = s.cells.map((x, i) => {
    const m = x.machine!;
    const faster = { ...x, machine: { ...m, in: m.in * QUICKER, work: m.work * QUICKER, out: m.out * QUICKER, fed: m.fed === null ? null : m.fed * QUICKER } };
    return { name: x.name, s: { ...s, cells: s.cells.map((y, k) => (k === i ? faster : y)) } };
  });
  if (s.robot) {
    const r = s.robot;
    quicker.push({ name: ROBOTS[r.type].name, s: refresh({ ...s, robot: { ...r, speed: r.speed / QUICKER, accel: r.accel / QUICKER ** 2, handle: r.handle * QUICKER } }, find) });
  }
  const gains: Result['gains'] = [];
  for (const q of quicker) gains.push({ name: q.name, adds: (await cap(q.s)).mean - mean });

  const kpi = runKpi(simulate({ ...s, hours: 4 }));
  const share = (name: string, f: (typeof kpi.cells)[number]['frac']): Share => ({ name, waiting: f.starved + f.blocked, stopped: f.down, working: Math.max(0, 1 - f.starved - f.blocked - f.down) });
  return {
    perHour: mean,
    within: half,
    shares: [...kpi.cells.map((k, i) => share(s.cells[i]!.name, k.frac)), ...(kpi.robot && s.robot ? [share(ROBOTS[s.robot.type].name, kpi.robot.frac)] : [])],
    gains: gains.sort((a, b) => b.adds - a.adds),
  };
}

export interface Player {
  show(c: Choice): void;
  play(on: boolean): void;
  rate(x: number): void;
  dispose(): void;
}

/**
 * Draws into `host` and calls back about four times a second with the time and boards finished since the start shown.
 * Starting 3D takes a noticeable moment, so each heavy step first waits for `quiet`: the page must not be scrolling.
 */
export async function createPlayer(host: HTMLElement, first: Choice, onTick: (seconds: number, boards: number) => void, quiet: () => Promise<void>): Promise<Player> {
  const arts: Art[] = [];
  for (const m of MACHINES) { await quiet(); arts.push(await loadArt(m)); }
  await quiet();
  const START = 600; // the line is full by then
  let trace: Trace;
  let shown: (Art | null)[] = [];
  let lay: Layout;
  let t = START;
  let from = 0;
  let speed = 1;
  let on = false;
  let id = 0;
  let last = 0;
  let told = 0;
  let line3: View3D | null = null;
  let robot3: RobotView3D | null = null;
  let flat: { canvas: HTMLCanvasElement; line: View2D; robot: RobotView2D } | null = null;

  // The page keeps its scroll: the wheel never zooms, and on a phone only a sideways drag turns the view.
  const keepScroll = (e: Event): void => e.stopPropagation();
  host.addEventListener('wheel', keepScroll, { capture: true, passive: true });
  const tame = (): void => host.querySelectorAll('canvas').forEach((c) => { c.style.touchAction = 'pan-y'; c.style.display = 'block'; });

  try {
    if (first.link === 'conveyors') line3 = new View3D(host);
    else robot3 = new RobotView3D(host);
  } catch { // no WebGL here: the flat view shows the same run
    host.replaceChildren();
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'width:100%;height:100%;display:block';
    host.append(canvas);
    flat = { canvas, line: new View2D(canvas), robot: new RobotView2D(canvas) };
  }

  /** The line's own view opens on one machine; here the whole line has to be seen. */
  const wholeLine = (): void => {
    if (!line3 || !host.clientWidth) return;
    const v = line3 as unknown as { camera: THREE.PerspectiveCamera; controls: { target: THREE.Vector3; maxDistance: number; update(): void } };
    const b = lay.bounds;
    const half = (b.x1 - b.x0) / 2;
    const back = new THREE.Vector3(-0.42, 0.55, 0.9).normalize();
    const tan = Math.tan(THREE.MathUtils.degToRad(v.camera.fov / 2)) * v.camera.aspect;
    v.controls.maxDistance = 30;
    v.controls.target.set((b.x0 + b.x1) / 2, 0.8, 0);
    v.camera.position.copy(v.controls.target).addScaledVector(back, (half * 0.94) / tan + half * 0.42);
    v.controls.update();
  };

  const draw = (): void => {
    if (trace.robot) {
      const f = robotFrame(trace, shown, t);
      if (flat) flat.robot.draw(trace, shown, f, PAL, 0);
      else { robot3!.update(f); robot3!.render(); }
      return void tell(f.done);
    }
    const f = buildFrame(trace, lay, t);
    if (flat) flat.line.draw(trace, lay, f, PAL);
    else { line3!.update(f); line3!.render(); }
    tell(f.done);
  };
  const tell = (done: number): void => {
    if (t === START) from = done;
    const now = performance.now();
    if (now - told < 250 && t !== START) return;
    told = now;
    onTick(t - START, Math.max(0, done - from));
  };
  const tick = (now: number): void => {
    if (!on) { id = 0; return; }
    t += Math.min(0.1, (now - last) / 1000) * speed;
    last = now;
    if (t >= trace.horizon - 1) t = START;
    draw();
    id = requestAnimationFrame(tick);
  };

  const ro = new ResizeObserver(() => {
    flat?.line.resize();
    flat?.robot.resize();
    if (trace && !trace.robot) wholeLine();
    if (trace && !on) requestAnimationFrame(draw);
  });
  ro.observe(host);
  await quiet();

  const player: Player = {
    show(c) {
      const s = scenarioOf(c);
      trace = simulate(s);
      shown = s.cells.map((x) => { const a = arts.find((y) => y.id === x.machine?.id) ?? null; return a && s.robot ? { ...a, fed: flowOf(fedMachine(a.m, s.robot)) } : a; });
      lay = makeLayout(s, trace.d, shown);
      t = START;
      if (!flat) {
        if (s.robot) {
          line3?.attach(false);
          robot3 ??= new RobotView3D(host);
          robot3.attach(true);
          robot3.build(trace, shown, PAL);
        } else {
          robot3?.attach(false);
          line3 ??= new View3D(host);
          line3.attach(true);
          line3.build(lay, s, PAL, 0);
          wholeLine();
        }
        tame();
      } else { flat.line.resize(); flat.robot.resize(); }
      draw();
    },
    play(x) {
      on = x;
      if (on && !id) { last = performance.now(); id = requestAnimationFrame(tick); }
    },
    rate(x) { speed = x; },
    dispose() {
      on = false;
      cancelAnimationFrame(id);
      ro.disconnect();
      host.removeEventListener('wheel', keepScroll, { capture: true });
      for (const v of [line3, robot3]) {
        const r = (v as unknown as { renderer?: THREE.WebGLRenderer } | null)?.renderer;
        r?.dispose();
        r?.forceContextLoss();
      }
      host.replaceChildren();
    },
  };
  player.show(first);
  return player;
}
