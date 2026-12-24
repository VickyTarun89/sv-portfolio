import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDown } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { SIM_BARS, STOPS, type Stop } from "@/data/portfolio";
import { useIsLinkedInApp } from "@/hooks/useIsLinkedInApp";
import { cn } from "@/lib/utils";
import { ArmMedia, InspectMedia, SimMedia } from "./StopMedia";
import { useFactory } from "./factory/useFactory";

/*
  Ride the line: one tall section with a screen that stays put. Scrolling flies the camera
  down the line (hero, then Plan), and the next three stops wipe in like a gate closing.
  Positions are written straight to the DOM, so scrolling never re-renders React.
*/

/** Where each part of the ride happens, as a share of its scroll length. */
const FLIGHT_END = 0.42;
const WIPES = [0.4, 0.6, 0.8]; // Simulate, Pick, Inspect come in here
const WIPE = 0.055;
const REST = [0.27, 0.51, 0.7, 0.93]; // where a click on the rail lands
/** Scroll share → place on the belt (%), so the board reaches each stop with its text. */
const BELT: [number, number][] = [[0, 6], [0.2, 12.5], [0.38, 14], [0.47, 37.5], [0.58, 39], [0.67, 62.5], [0.78, 64], [0.87, 87.5], [1, 90]];

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (p: number, a: number, b: number) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };
const onBelt = (p: number) => {
  const i = Math.max(1, BELT.findIndex(([at]) => at >= p));
  const [a, b] = [BELT[i - 1], BELT[i]];
  return a[1] + (b[1] - a[1]) * clamp((p - a[0]) / (b[0] - a[0]));
};

export const Board = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 62 38" className={className} aria-hidden>
    <rect y="3" width="62" height="35" rx="3" fill="#075235" />
    <rect width="62" height="35" rx="3" fill="#16a061" />
    <path d="M8 7h15v15H8zM29 7h4v20h-4zM36 7h4v20h-4zM43 7h4v20h-4zM50 7h4v20h-4z" fill="#06261b" />
    <path d="M8 29h38" stroke="#f7be17" strokeWidth="3" strokeDasharray="4 3" />
  </svg>
);

const SimBars = () => (
  <dl className="mt-6 max-w-md space-y-3">
    {SIM_BARS.map((b, i) => (
      <div key={b.name}>
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-foreground/85">{b.name}</dt>
          <dd className="font-display text-xl font-bold">{b.value} boards/h</dd>
        </div>
        <div className="mt-1 h-3 bg-foreground/10">
          <div className={cn("h-full", i === 0 ? "bg-primary" : "bg-foreground/45")} style={{ width: `${(b.value / SIM_BARS[0].value) * 100}%` }} />
        </div>
      </div>
    ))}
  </dl>
);

/** `live`: on screen now, so what can be clicked may be reached from the keyboard. */
const StopText = ({ stop, live = true }: { stop: Stop; live?: boolean }) => (
  <>
    <h2 className="text-[2rem] sm:text-5xl xl:text-6xl">{stop.title}</h2>
    <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-foreground/80 sm:mt-5 sm:text-lg">{stop.body}</p>
    {stop.id === "simulate" && <SimBars />}
    {stop.id === "simulate" && <a href="#simulator" tabIndex={live ? undefined : -1} className="btn btn-solid mt-5 self-start sm:mt-6">Run it yourself</a>}
    <p className="mt-4 max-w-[46ch] border-l-[3px] border-primary pl-3 text-[15px] leading-snug text-foreground/70 sm:mt-6 sm:text-base">{stop.proof}</p>
  </>
);

const HeroText = ({ children }: { children: ReactNode }) => (
  <>
    <h1 className="max-w-[15ch] text-[2.7rem] sm:text-7xl xl:text-[5.4rem]">Software for the whole factory line</h1>
    <p className="mt-4 max-w-[44ch] text-[17px] leading-relaxed text-foreground/85 sm:mt-5 sm:text-xl">
      I'm M. Shree Vignesh, an engineer in Chennai. I build tools that plan a line, simulate it, pick the parts and inspect
      them. With AI where it helps, and without it where it doesn't.
    </p>
    {children}
  </>
);

const MEDIA = { simulate: SimMedia, pick: ArmMedia, inspect: InspectMedia };
const media = (id: keyof typeof MEDIA, on: boolean, soon?: boolean, still?: boolean) => {
  const M = MEDIA[id];
  return <M on={on} soon={soon} still={still} />;
};

/** The same story without scroll effects: reduced motion, and in-app browsers that struggle with them. */
const StillRide = () => (
  <section id="line" className="tone-dark" aria-label="The line">
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-28 sm:px-6">
      <HeroText>
        <a href="#contact" className="btn btn-solid mt-7">Discuss your line</a>
      </HeroText>
    </div>
    {STOPS.map((s) => (
      <div key={s.id} id={`stop-${s.id}`} className="grid border-t border-border lg:grid-cols-[38fr_62fr]">
        <div className="self-center px-4 py-10 sm:px-8"><StopText stop={s} /></div>
        <div className="aspect-[16/10] overflow-hidden">
          {s.id === "plan" ? <img src="/line/hall-plan.webp" alt="A sample electronics line in a factory hall" className="h-full w-full object-cover" /> : media(s.id, false, false, true)}
        </div>
      </div>
    ))}
  </section>
);

/** A phone on its side has no room for a pinned screen with text and picture. */
const SHORT = "(max-height: 540px)";

const Ride = () => {
  const reduce = useReducedMotion();
  const inApp = useIsLinkedInApp();
  const [short, setShort] = useState(() => window.matchMedia(SHORT).matches);
  useEffect(() => {
    const mq = window.matchMedia(SHORT);
    const on = () => setShort(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduce || inApp || short ? <StillRide /> : <ScrollRide />;
};

const ScrollRide = () => {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const plan = useRef<HTMLDivElement>(null);
  const layers = useRef<(HTMLDivElement | null)[]>([]);
  const sheets = useRef<(HTMLDivElement | null)[]>([]); // what each layer holds, moved the other way
  const gates = useRef<(HTMLDivElement | null)[]>([]);
  const board = useRef<HTMLDivElement>(null);
  const [stop, setStop] = useState(-1); // -1 = the hero
  const { hall, live } = useFactory(canvas);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    let shown = -1;
    let id = 0;
    let [top, length, width] = [0, 1, 1]; // measured on resize only: reading them while scrolling costs a layout
    const measure = () => {
      top = el.offsetTop;
      length = Math.max(1, el.offsetHeight - window.innerHeight);
      width = el.clientWidth;
    };
    const target = () => clamp((window.scrollY - top) / length);

    const paint = (p: number) => {
      hall.fly(clamp(p / FLIGHT_END));
      hall.show(p < WIPES[0] + WIPE); // the first gate covers it
      if (hero.current) {
        const out = ease(p, 0.05, 0.13);
        hero.current.style.opacity = String(1 - out);
        hero.current.style.transform = `translateY(${-out * 40}px)`;
        hero.current.style.visibility = out === 1 ? "hidden" : "visible"; // its links must not stay reachable
      }
      if (plan.current) {
        const on = ease(p, 0.16, 0.22);
        plan.current.style.opacity = String(on);
        plan.current.style.transform = `translateY(${(1 - on) * 30}px)`;
      }
      WIPES.forEach((at, i) => {
        // Two opposite moves instead of a clip path: the graphics chip does it without repainting.
        const x = (1 - ease(p, at, at + WIPE)) * width;
        const [layer, sheet, gate] = [layers.current[i], sheets.current[i], gates.current[i]];
        if (layer) layer.style.transform = `translate3d(${x}px,0,0)`;
        if (sheet) sheet.style.transform = `translate3d(${-x}px,0,0)`;
        if (gate) { gate.style.transform = `translate3d(${x - 10}px,0,0)`; gate.style.opacity = x > 0 && x < width ? "1" : "0"; }
      });
      if (board.current) board.current.style.transform = `translate3d(${(onBelt(p) / 100) * width}px,0,0) translateX(-50%)`;
      // after the gate has landed, so a clip never starts while something is still moving
      setStop(p < 0.15 ? -1 : WIPES.filter((at) => p >= at + WIPE).length);
    };

    // Follows the scroll like something with weight: it gathers speed and slows down, never jerks.
    // Stops once it has caught up.
    const PULL = 11;
    let speed = 0;
    let then = 0;
    const step = (now: number) => {
      const to = target();
      const dt = Math.min(0.1, (now - then) / 1000);
      then = now;
      if (shown < 0) { shown = to; speed = 0; }
      const gap = shown - to; // a critically damped spring, solved exactly so it is the same at any frame rate
      const push = speed + PULL * gap;
      const fade = Math.exp(-PULL * dt);
      shown = to + (gap + push * dt) * fade;
      speed = (speed - PULL * push * dt) * fade;
      if (Math.abs(shown - to) < 0.00005 && Math.abs(speed) < 0.0005) { shown = to; speed = 0; }
      paint(shown);
      id = shown === to ? 0 : requestAnimationFrame(step);
    };
    const wake = () => { if (!id) { then = performance.now(); id = requestAnimationFrame(step); } };
    const resized = () => { measure(); shown = -1; wake(); };
    resized();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", resized);
    return () => { cancelAnimationFrame(id); window.removeEventListener("scroll", wake); window.removeEventListener("resize", resized); };
  }, [hall]);

  const goTo = (i: number) => {
    const el = section.current;
    if (el) window.scrollTo({ top: el.offsetTop + REST[i] * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };

  return (
    <section id="line" ref={section} className="tone-dark relative h-[560vh] sm:h-[680vh]" aria-label="The line">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-x-0 bottom-[84px] top-0">
          {/* The first view as a still: seen until the live hall is ready, and kept where there is no 3D. */}
          <picture>
            <source media="(max-aspect-ratio: 85/100)" srcSet="/line/hall-tall.webp" />
            <img src="/line/hall-wide.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />
          </picture>
          <canvas ref={canvas} className={cn("absolute inset-0 h-full w-full transition-opacity duration-700", !live && "opacity-0")} role="img" aria-label="A flight down a sample electronics line of 11 machines, running in a factory hall" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#04110df5_0%,#04110dd9_42%,transparent_68%)] lg:bg-[linear-gradient(100deg,#04110df5_0%,#04110dcc_32%,transparent_60%)]" />

          <div ref={hero} className="absolute inset-x-0 top-0 px-4 pt-[92px] sm:px-[5vw] sm:pt-[13vh]">
            <HeroText>
              <div className="mt-6 flex flex-wrap gap-3">
                <button type="button" onClick={() => goTo(0)} className="btn btn-solid">Ride the line <ArrowDown size={20} aria-hidden /></button>
                <a href="#contact" className="btn btn-line bg-[#04110d]/50">Discuss your line</a>
              </div>
            </HeroText>
          </div>

          <div ref={plan} style={{ opacity: 0 }} className="pointer-events-none absolute inset-x-0 top-0 px-4 pt-[84px] sm:px-[5vw] sm:pt-[16vh] lg:w-[46%]">
            <StopText stop={STOPS[0]} />
          </div>

          {STOPS.slice(1).map((s, i) => (
            <div key={s.id} ref={(n) => (layers.current[i] = n)} style={{ transform: "translateX(100%)" }} className="absolute inset-0 overflow-hidden will-change-transform">
            <div ref={(n) => (sheets.current[i] = n)} className="tone-dark absolute inset-0 grid grid-rows-[minmax(0,1fr)_auto] lg:grid-cols-[38fr_62fr] lg:grid-rows-1 will-change-transform">
              <div className="row-start-2 flex min-h-0 flex-col justify-start px-4 py-5 sm:px-[5vw] lg:row-start-1 lg:justify-center lg:pr-10 lg:pt-16">
                <StopText stop={s} live={stop === i + 1} />
              </div>
              <div className="min-h-0 pt-16 lg:pt-0">{media(s.id as keyof typeof MEDIA, stop === i + 1, stop >= i)}</div>
            </div>
            </div>
          ))}
          {WIPES.map((at, i) => (
            <div key={at} ref={(n) => (gates.current[i] = n)} aria-hidden style={{ opacity: 0 }}
              className="absolute inset-y-0 left-0 w-2.5 will-change-transform bg-[repeating-linear-gradient(-45deg,hsl(var(--gold))_0_14px,#07150f_14px_28px)]" />
          ))}
        </div>

        <nav aria-label="Stops on the line" className="absolute inset-x-0 bottom-0 h-[84px] bg-[#0a2119]">
          <div className="belt h-5" />
          <div ref={board} className="absolute -top-2 left-0 w-11 will-change-transform sm:w-14"><Board /></div>
          <div className="grid h-16 grid-cols-4">
            {STOPS.map((s, i) => (
              <button key={s.id} type="button" onClick={() => goTo(i)} aria-current={stop === i ? "step" : undefined}
                className={cn("border-r border-white/10 px-1 text-center transition-colors last:border-0",
                  stop === i ? "bg-white/10 text-white" : "text-white/60 hover:text-white")}>
                <span className="font-display text-lg font-semibold sm:text-xl">{s.name}</span>
                <span className="hidden text-base sm:inline"> {s.sub}</span>
              </button>
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
};

export default Ride;
