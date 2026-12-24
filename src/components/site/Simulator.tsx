import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { Choice, Link, Player, Result } from "@/lib/cell-sim/cell-sim";
import { cn } from "@/lib/utils";
import { Container, Heading, Reveal, Section } from "./primitives";

/*
  The real cell simulator, not a recording: the engine and 3D views of the Event Sim project
  (tools/cell-sim). It is 210 KB, so it loads only when the section comes near and the page is still.
*/

const LINKS: { id: Link; name: string }[] = [
  { id: "conveyors", name: "Conveyors" },
  { id: "scara", name: "SCARA robot" },
  { id: "six", name: "6-axis robot" },
  { id: "cobot", name: "Cobot" },
  { id: "gantry", name: "Gantry loader" },
];
const RATES = [1, 4, 16];
const START: Choice = { link: "conveyors", grippers: 1, stoppages: true };

/** Resolves once the page has not scrolled for a moment. Starting 3D would otherwise show as a stutter. */
const quiet = () =>
  new Promise<void>((done) => {
    let id = 0;
    const wait = () => { window.clearTimeout(id); id = window.setTimeout(end, 220); };
    const end = () => { window.removeEventListener("scroll", wait); done(); };
    window.addEventListener("scroll", wait, { passive: true });
    wait();
  });

const nameOf = (c: Choice) => {
  const n = LINKS.find((l) => l.id === c.link)!.name;
  return c.link === "conveyors" ? n : `${n}, ${c.grippers === 2 ? "two grippers" : "one gripper"}`;
};
const same = (a: Choice, b: Choice) => a.link === b.link && a.stoppages === b.stoppages && (a.link === "conveyors" || a.grippers === b.grippers);
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/** A name inside a sentence. "SCARA" keeps its capitals. */
const inText = (name: string) => (name === "Collaborative robot" ? "cobot" : name.startsWith("SCARA") ? name : name[0].toLowerCase() + name.slice(1));

/** One sentence on what to improve, straight from the experiments. */
const advice = (r: Result) => {
  const [best, next] = r.gains;
  const worth = Math.max(2 * r.within, r.perHour * 0.01);
  if (best.adds < worth) return "Making any one part 20% quicker adds almost nothing here. The work is evenly shared.";
  const other = next && next.adds < worth ? ` The same change to the ${inText(next.name)} adds nothing.` : "";
  return `A 20% quicker ${inText(best.name)} would add ${Math.round(best.adds)} boards an hour.${other}`;
};

const Pick = ({ on, onClick, children, className }: { on: boolean; onClick: () => void; children: React.ReactNode; className?: string }) => (
  <button type="button" aria-pressed={on} onClick={onClick}
    className={cn("min-h-11 rounded-md px-3 py-2 text-left font-semibold leading-tight transition-colors", on ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-foreground/20", className)}>
    {children}
  </button>
);

const Simulator = () => {
  const section = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<Player | null>(null);
  const time = useRef<HTMLSpanElement>(null);
  const made = useRef<HTMLSpanElement>(null);
  const lib = useRef<typeof import("@/lib/cell-sim/cell-sim") | null>(null);
  const [state, setState] = useState<"waiting" | "ready" | "failed">("waiting");
  const [choice, setChoice] = useState<Choice>(START);
  const [tries, setTries] = useState<{ c: Choice; r: Result }[]>([]);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [rate, setRate] = useState(1);
  const [seen, setSeen] = useState(false);

  // Load when near, and stop drawing whenever it is off screen.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    let live = true;
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      void (async () => {
        try {
          await quiet();
          const m = await import("@/lib/cell-sim/cell-sim");
          if (!live || !host.current) return;
          const p = await m.createPlayer(host.current, START, (s, n) => {
            if (time.current) time.current.textContent = clock(s);
            if (made.current) made.current.textContent = String(n);
          }, quiet);
          if (!live) { p.dispose(); return; }
          lib.current = m;
          player.current = p;
          setState("ready");
        } catch {
          if (live) setState("failed");
        }
      })();
    }, { rootMargin: "700px" });
    near.observe(el);
    const view = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.05 });
    if (host.current) view.observe(host.current);
    return () => { live = false; near.disconnect(); view.disconnect(); player.current?.dispose(); player.current = null; };
  }, []);

  useEffect(() => { player.current?.play(playing && seen); }, [playing, seen, state]);
  useEffect(() => { player.current?.rate(rate); }, [rate, state]);

  const onStage = useRef(START); // what the 3D view shows now
  useEffect(() => {
    if (state !== "ready" || !lib.current) return;
    let live = true;
    if (onStage.current !== choice) player.current?.show(choice);
    onStage.current = choice;
    lib.current.measure(choice)
      .then((r) => { if (live) setTries((t) => (t.some((x) => same(x.c, choice)) ? t : [...t, { c: choice, r }])); })
      .catch(() => undefined); // replaced by a newer choice
    return () => { live = false; };
  }, [choice, state]);

  const now = tries.find((t) => same(t.c, choice))?.r;
  const table = tries.filter((t) => t.c.stoppages === choice.stoppages).sort((a, b) => b.r.perHour - a.r.perHour).slice(0, 5);
  const top = table[0]?.r.perHour ?? 1;

  return (
    <Section id="simulator" tone="dark" label="Live simulator" className="!pt-16 sm:!pt-24">
      <Container>
        <Heading
          title="Run the cell yourself"
          lede="This is my simulator, running in your browser. Two sample machines build circuit boards. Conveyors make about 365 an hour. Can you beat that?"
        />
        <Reveal>
          <div ref={section} className="grid overflow-hidden rounded-lg border border-border bg-card grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
            <div className="relative h-[320px] bg-[#c1c8c7] sm:h-[460px] lg:h-auto lg:min-h-[560px]">
              {state !== "ready" && <img src="/line/sim.webp" alt="" className="absolute inset-0 h-full w-full object-cover" />}
              <div ref={host} className="absolute inset-0" role="img" aria-label={`3D view of the cell at work: ${nameOf(choice)}`} />
              {state !== "ready" && (
                <p className="absolute left-3 top-3 rounded bg-[#04110d]/85 px-3 py-1.5 font-semibold text-white">
                  {state === "failed" ? "The simulator could not start in this browser." : "Starting the simulator"}
                </p>
              )}
              {state === "ready" && (
                <>
                  <p className="pointer-events-none absolute left-3 top-3 rounded bg-[#04110d]/85 px-3 py-1.5 text-white tabular-nums">
                    <b className="font-display text-2xl"><span ref={made}>0</span></b> made in <span ref={time}>0:00</span>
                  </p>
                  <div className="absolute bottom-3 left-3 flex gap-1.5" role="group" aria-label="Playback">
                    <button type="button" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause" : "Play"} className="grid h-11 w-11 place-items-center rounded-md bg-[#04110d]/85 text-white hover:bg-[#04110d]">
                      {playing ? <Pause size={20} aria-hidden /> : <Play size={20} aria-hidden />}
                    </button>
                    {RATES.map((x) => (
                      <button key={x} type="button" aria-pressed={rate === x} onClick={() => { setRate(x); setPlaying(true); }}
                        className={cn("h-11 min-w-11 rounded-md px-2.5 font-semibold", rate === x ? "bg-primary text-primary-foreground" : "bg-[#04110d]/85 text-white hover:bg-[#04110d]")}>
                        {x}×
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="flex flex-col gap-5 p-4 sm:p-6">
              <div role="group" aria-labelledby="sim-link">
                <h3 id="sim-link" className="mb-2 text-xl">Move the boards with</h3>
                <div className="grid grid-cols-2 gap-1.5">
                  {LINKS.map((l) => (
                    <Pick key={l.id} on={choice.link === l.id} onClick={() => setChoice((c) => ({ ...c, link: l.id }))} className={l.id === "conveyors" ? "col-span-2" : ""}>{l.name}</Pick>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <fieldset disabled={choice.link === "conveyors"} className="min-w-0 disabled:opacity-40">
                  <legend className="mb-2 font-display text-xl font-bold">Grippers</legend>
                  <div className="grid grid-cols-2 gap-1.5">
                    {([1, 2] as const).map((g) => (
                      <Pick key={g} on={choice.link !== "conveyors" && choice.grippers === g} onClick={() => setChoice((c) => ({ ...c, grippers: g }))} className="text-center">{g === 1 ? "One" : "Two"}</Pick>
                    ))}
                  </div>
                </fieldset>
                <fieldset className="min-w-0">
                  <legend className="mb-2 font-display text-xl font-bold">Breakdowns</legend>
                  <div className="grid grid-cols-2 gap-1.5">
                    {[true, false].map((v) => (
                      <Pick key={String(v)} on={choice.stoppages === v} onClick={() => setChoice((c) => ({ ...c, stoppages: v }))} className="text-center">{v ? "On" : "Off"}</Pick>
                    ))}
                  </div>
                </fieldset>
              </div>

              <div className="border-t border-border pt-4" aria-live="polite" aria-busy={state === "ready" && !now}>
                <p className="leading-none">
                  <b className="font-display text-6xl tabular-nums text-primary">{now ? Math.round(now.perHour) : "…"}</b>
                  <span className="ml-2 text-lg">boards an hour</span>
                </p>
                <p className="mt-3 min-h-[4.5rem] leading-snug text-foreground/80">{now ? advice(now) : "Running four shifts to find out."}</p>
              </div>

              <ol className="space-y-2 lg:min-h-[196px]" aria-label="Your results, best first">
                {table.map(({ c, r }) => (
                  <li key={nameOf(c)}>
                    <button type="button" onClick={() => setChoice(c)} className={cn("block w-full text-left", !same(c, choice) && "opacity-70 hover:opacity-100")}>
                      <span className="flex justify-between gap-3 leading-tight"><span>{nameOf(c)}</span><b className="tabular-nums">{Math.round(r.perHour)}</b></span>
                      <span className="mt-1 block h-2 bg-foreground/10"><span className={cn("block h-full", same(c, choice) ? "bg-primary" : "bg-foreground/45")} style={{ width: `${(r.perHour / top) * 100}%` }} /></span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {now && (
            <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-3">
              {now.shares.map((s) => (
                <div key={s.name}>
                  <dt className="font-display text-xl font-bold">{s.name === "Collaborative robot" ? "Cobot" : s.name}</dt>
                  <dd>
                    <span className="mt-1.5 flex h-3 overflow-hidden rounded-sm bg-foreground/15">
                      <i className="bg-accent" style={{ width: `${s.working * 100}%` }} />
                      <i className="bg-red-500" style={{ width: `${s.stopped * 100}%` }} />
                    </span>
                    <span className="mt-1.5 block text-foreground/75">
                      Working {Math.round(s.working * 100)}%, waiting {Math.round(s.waiting * 100)}%{s.stopped > 0.004 && `, broken down ${Math.round(s.stopped * 100)}%`}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
          )}
          <p className="mt-6 max-w-[80ch] text-[15px] text-muted-foreground">
            Sample machines and sample times. Each result is the most the cell can make, from four simulated runs of at least four hours, good to about 1%.
            For your line, I put in your own machines and measured times.
          </p>
        </Reveal>
      </Container>
    </Section>
  );
};

export default Simulator;
