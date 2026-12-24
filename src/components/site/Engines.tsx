import { useEffect, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { EXAMPLES, type Example } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Container, Heading, Reveal, Section } from "./primitives";

/* Four real jobs, two of them without AI. Drag across the picture to go from what the
   camera saw to what the software found. A range input does the work, so it also runs
   from the keyboard and a screen reader. */

const REST = 38; // % of the picture still showing the camera's view

const Compare = ({ example }: { example: Example }) => {
  const box = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(100);
  const touched = useRef(false);
  const reduce = useReducedMotion();

  // The first time it is seen, the answer is uncovered once. A hand on the slider wins.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    touched.current = false;
    if (reduce) { setAt(REST); return; }
    setAt(100);
    let id = 0;
    const io = new IntersectionObserver(([seen]) => {
      if (!seen.isIntersecting) return;
      io.disconnect();
      const start = performance.now() + 450;
      const step = (now: number) => {
        if (touched.current) return;
        const t = Math.min(1, Math.max(0, (now - start) / 1300));
        setAt(100 - (100 - REST) * (1 - Math.pow(1 - t, 3)));
        if (t < 1) id = requestAnimationFrame(step);
      };
      id = requestAnimationFrame(step);
    }, { threshold: 0.45 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(id); };
  }, [example.id, reduce]);

  return (
    <div ref={box} className="group relative aspect-[3/2] select-none overflow-hidden bg-black">
      <img src={example.after} alt={`${example.alt}, with the software's result drawn on it`} width={1320} height={880} loading="lazy" className="absolute inset-0 h-full w-full" />
      <img src={example.before} alt={example.alt} width={1320} height={880} loading="lazy" style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }} className="absolute inset-0 h-full w-full" />
      <span className={cn("absolute bottom-3 left-3 rounded bg-[#04110d]/85 px-2.5 py-1 font-semibold text-white transition-opacity", at < 18 && "opacity-0")}>Camera</span>
      <span className={cn("absolute bottom-3 right-3 rounded bg-[hsl(var(--gold))] px-2.5 py-1 font-semibold text-[#06180f] transition-opacity", at > 82 && "opacity-0")}>Software</span>
      <div aria-hidden style={{ left: `${at}%` }} className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-[hsl(var(--gold))]">
        <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[hsl(var(--gold))] text-[#06180f] group-has-[:focus-visible]:ring-4 group-has-[:focus-visible]:ring-white"><MoveHorizontal size={24} /></span>
      </div>
      <input type="range" min={0} max={100} step={1} value={Math.round(at)} aria-label="Compare the camera's view with the software's result"
        onPointerDown={() => { touched.current = true; }} onChange={(e) => { touched.current = true; setAt(Number(e.target.value)); }}
        className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y appearance-none bg-transparent opacity-0" />
    </div>
  );
};

const Engines = () => {
  const [at, setAt] = useState(0);
  const e = EXAMPLES[at];

  return (
    <Section id="engines" tone="light" label="With AI and without">
      <Container>
        <Heading
          title="AI only where the job needs it"
          lede="A trained model costs more to set up and is harder to check. So the simple jobs run on plain geometry, and AI takes the ones that geometry can't."
        />
        <Reveal>
          <div className="mb-3 grid gap-3 sm:grid-cols-2">
            {[false, true].map((ai) => (
              <div key={String(ai)} role="group" aria-label={ai ? "With AI" : "Without AI"}>
                <p className="mb-1.5 font-display text-xl font-bold">{ai ? "With AI" : "Without AI"}</p>
                <div className="grid grid-cols-2 gap-2">
                  {EXAMPLES.map((x, i) => x.ai === ai && (
                    <button key={x.id} type="button" aria-pressed={i === at} onClick={() => setAt(i)}
                      className={cn("min-h-14 rounded-md px-3 py-2 text-left font-semibold leading-tight transition-colors sm:px-4",
                        i === at ? "bg-primary text-primary-foreground" : "bg-card hover:bg-secondary")}>
                      {x.job}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="tone-dark grid overflow-hidden rounded-lg lg:grid-cols-[1.75fr_1fr]">
            <Compare example={e} />
            <div className="flex flex-col gap-5 p-5 sm:p-7 lg:min-h-full" aria-live="polite">
              <h3 className="text-3xl sm:text-4xl">{e.title}</h3>
              <div>
                <h4 className="text-xl text-primary">{e.ai ? "Why AI" : "Why no AI"}</h4>
                <p className="mt-1 leading-relaxed text-foreground/80">{e.why}</p>
              </div>
              <div>
                <h4 className="text-xl text-primary">What it found</h4>
                <p className="mt-1 leading-relaxed text-foreground/80">{e.result}</p>
              </div>
              <p className="mt-auto border-t border-border pt-4 text-[15px] text-muted-foreground">{e.source}.</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
};

export default Engines;
