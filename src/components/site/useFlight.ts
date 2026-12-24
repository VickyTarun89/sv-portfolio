import { useEffect, useRef, type RefObject } from "react";

/*
  The camera flight down the line, as still frames drawn to a canvas. Frames, not a
  scrubbed <video>: phones seek video in visible jumps.

  Smooth because nothing is decoded while drawing. The files stay compressed in memory,
  the frames around the camera are decoded ahead of it off the main thread, and the two
  nearest frames are mixed so the picture moves with every pixel scrolled.
*/
const SETS = {
  wide: { path: "/line/wide", count: 170 },
  tall: { path: "/line/tall", count: 110 },
} as const;

const AHEAD = 14; // decoded in the direction of travel
const BEHIND = 5;
const ANCHOR = 12; // every 12th frame stays decoded, for jumps

const pick = () => (window.innerWidth / window.innerHeight < 0.8 ? SETS.tall : SETS.wide);

/** Both ends, then halves, quarters… so the gaps fill in evenly while loading. */
const coarseToFine = (n: number) => {
  const seen = new Set<number>([0]);
  for (let step = n - 1; step >= 1; step = Math.floor(step / 2)) for (let i = 0; i < n; i += step) seen.add(i);
  return [...seen];
};

export type Flight = {
  /** Draws the flight at t (0–1). Safe before anything has loaded. */
  draw(t: number): void;
  /** The nearest t that is exactly one frame, so a picture at rest is never a mix of two. */
  settle(t: number): number;
};

const IDLE: Flight = { draw: () => undefined, settle: (t) => t };

export const useFlight = (canvas: RefObject<HTMLCanvasElement>) => {
  const flight = useRef<Flight>(IDLE);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d", { alpha: false });
    if (!el || !ctx) return;
    let set: (typeof SETS)[keyof typeof SETS] = pick();
    let stop = new AbortController();
    let files: (Blob | undefined)[] = [];
    let ready = new Map<number, ImageBitmap>();
    let busy = new Set<number>();
    let at = 0; // in frames
    let way = 1;
    let drawn = "";

    const wanted = (i: number) => {
      const d = (i - at) * way;
      return i % ANCHOR === 0 || (d <= AHEAD && d >= -BEHIND);
    };

    const decode = (i: number) => {
      const file = files[i];
      if (!file || ready.has(i) || busy.has(i)) return;
      const [mine, bitmaps, working] = [set, ready, busy];
      working.add(i);
      createImageBitmap(file)
        .then((b) => {
          if (set !== mine || stop.signal.aborted || !wanted(i)) { b.close(); return; }
          bitmaps.set(i, b);
          if (Math.abs(i - at) < ANCHOR) paint();
        })
        .catch(() => undefined) // a neighbour is drawn instead
        .finally(() => working.delete(i));
    };

    const gather = () => {
      for (const [i, b] of ready) if (!wanted(i)) { b.close(); ready.delete(i); }
      const here = Math.round(at);
      for (let d = 0; d <= AHEAD; d++) {
        decode(here + d * way);
        if (d <= BEHIND) decode(here - d * way);
      }
    };

    const cover = (b: ImageBitmap, alpha: number) => {
      const s = Math.max(el.width / b.width, el.height / b.height);
      const [w, h] = [b.width * s, b.height * s];
      ctx.globalAlpha = alpha;
      ctx.drawImage(b, (el.width - w) / 2, (el.height - h) / 2, w, h);
    };

    const paint = () => {
      const low = Math.floor(at);
      const mix = at - low;
      const [a, b] = [ready.get(low), ready.get(low + 1)];
      if (a) {
        const key = `${low}+${b ? mix.toFixed(2) : 0}`;
        if (key === drawn) return;
        drawn = key;
        cover(a, 1);
        if (b && mix > 0.02) cover(b, mix);
        return;
      }
      let near = -1;
      for (const i of ready.keys()) if (near < 0 || Math.abs(i - at) < Math.abs(near - at)) near = i;
      const c = ready.get(near);
      if (!c || drawn === `${near}`) return;
      drawn = `${near}`;
      cover(c, 1);
    };

    const load = () => {
      stop.abort();
      stop = new AbortController();
      const { signal } = stop;
      ready.forEach((b) => b.close());
      [files, ready, busy, drawn] = [[], new Map(), new Set(), ""];
      const { path, count } = set;
      const mine = files;
      const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
      const all = coarseToFine(count);
      const todo = saver ? all.slice(0, 24) : all; // data saver: a coarser flight, a seventh of the download
      const next = async (): Promise<void> => {
        const i = todo.shift();
        if (i === undefined || signal.aborted) return;
        try {
          const res = await fetch(`${path}/${String(i).padStart(3, "0")}.webp`, { signal });
          if (res.ok) { mine[i] = await res.blob(); if (wanted(i)) decode(i); }
        } catch {
          if (signal.aborted) return;
        }
        return next();
      };
      for (let k = 0; k < 6; k++) void next();
    };

    const size = () => {
      // never more pixels than the frames have: beyond that it only costs time
      const ratio = Math.min(window.devicePixelRatio || 1, 1440 / Math.max(1, el.clientWidth), 1.5);
      const [w, h] = [Math.round(el.clientWidth * ratio), Math.round(el.clientHeight * ratio)];
      if (pick() !== set) { at = (at / (set.count - 1)) * (pick().count - 1); set = pick(); load(); }
      if (w === el.width && h === el.height) return;
      el.width = w;
      el.height = h;
      drawn = "";
      paint();
    };
    const ro = new ResizeObserver(size);
    ro.observe(el);
    load();

    flight.current = {
      draw(t) {
        const to = t * (set.count - 1);
        if (Math.abs(to - at) > 0.001) way = to > at ? 1 : -1;
        at = to;
        gather();
        paint();
      },
      settle: (t) => Math.round(t * (set.count - 1)) / (set.count - 1),
    };
    return () => {
      stop.abort();
      ro.disconnect();
      ready.forEach((b) => b.close());
      flight.current = IDLE;
    };
  }, [canvas]);

  return flight;
};
