import { useEffect, useRef, useState, type RefObject } from "react";
import type { Factory } from "./scene";

export type Hall = {
  /** Puts the camera at t (0–1) on its flight. */
  fly(t: number): void;
  /** Whether any of it can be seen now. Nothing is drawn while it can't. */
  show(on: boolean): void;
};

/** Lets the browser draw and answer input between two heavy steps of starting up. */
const breathe = () => new Promise<void>((done) => { window.setTimeout(done, 30); });

const idle = () => new Promise<void>((done) => {
  if ("requestIdleCallback" in window) window.requestIdleCallback(() => done(), { timeout: 1200 });
  else setTimeout(done, 250);
});

/** Starts the live hall once the page has loaded. `live` turns true when it is ready to be shown. */
export const useFactory = (canvas: RefObject<HTMLCanvasElement>) => {
  const factory = useRef<Factory>();
  const want = useRef({ at: 0, on: true });
  const [live, setLive] = useState(false);
  const [round, setRound] = useState(0);
  const hall = useRef<Hall>({
    fly(t) { want.current.at = t; if (factory.current) factory.current.at = t; },
    show(on) { want.current.on = on; factory.current?.show(on && !document.hidden); },
  });

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let gone = false;
    const seen = () => factory.current?.show(want.current.on && !document.hidden);
    const lost = () => { setLive(false); factory.current?.show(false); }; // the still picture underneath takes over
    // A busy graphics card can take the 3D away for a moment. Once it is back, build the hall again, but not for ever.
    const back = () => setRound((n) => Math.min(n + 1, 3));
    void (async () => {
      try {
        await idle();
        const m = await import("./scene");
        if (gone) return;
        const f = await m.createFactory(el, breathe);
        if (gone) { f.dispose(); return; }
        factory.current = f;
        f.at = want.current.at;
        seen();
        setLive(true);
      } catch {
        // no WebGL here: the still pictures stay
      }
    })();
    document.addEventListener("visibilitychange", seen);
    el.addEventListener("webglcontextlost", lost);
    el.addEventListener("webglcontextrestored", back);
    return () => {
      gone = true;
      document.removeEventListener("visibilitychange", seen);
      el.removeEventListener("webglcontextlost", lost);
      el.removeEventListener("webglcontextrestored", back);
      factory.current?.dispose();
      factory.current = undefined;
    };
  }, [canvas, round]);

  return { hall: hall.current, live };
};
