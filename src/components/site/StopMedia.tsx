import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/* What fills the screen at each stop. `on` = in view, so it plays. `soon` = the stop before
   it is in view, so it downloads now and is already moving when the gate opens. */
type Props = { on: boolean; soon?: boolean; still?: boolean };

const Clip = ({ on, soon, still, name, label, className }: Props & { name: string; label: string; className: string }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const live = useRef(on);
  live.current = on;
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (on) v.play().catch(() => undefined); // refused autoplay: the poster stays
    else if (soon && v.currentTime === 0) {
      // Starting a video costs a visible hitch, so it is started here, unseen, and held on its first frame.
      v.play().then(() => { if (!live.current) v.pause(); }).catch(() => undefined);
    } else v.pause();
  }, [on, soon]);
  if (still) return <img src={`/line/${name}.webp`} alt={label} loading="lazy" className={className} />;
  return (
    <video ref={ref} src={`/line/${name}.mp4`} poster={`/line/${name}.webp`} muted loop playsInline
      preload={on || soon ? "auto" : "none"} aria-label={label} className={className} />
  );
};

export const SimMedia = (p: Props) => (
  <Clip {...p} name="sim" label="A robot arm feeding two machines in the simulator" className="h-full w-full object-cover object-[50%_20%]" />
);

/* Two clips cut from one recording (the robot above, its screen below), so they start and loop together. */
export const ArmMedia = (p: Props) => (
  <div className="relative h-full w-full bg-[#0a1512]">
    <Clip {...p} name="arm" label="A robot arm with a depth camera on its wrist lifting a steel part out of a full tub" className="h-full w-full object-cover object-[50%_70%]" />
    <figure className="absolute right-3 top-3 w-[44%] max-w-[400px] overflow-hidden rounded-md border-2 border-[hsl(var(--gold))] bg-black sm:right-5 sm:top-20">
      <Clip {...p} name="screen" label="The operator screen: the next part is outlined in green" className="block aspect-[720/428] w-full object-cover" />
      <figcaption className="bg-[hsl(var(--gold))] px-2.5 py-1 text-sm font-semibold leading-tight text-[#07150f]">
        What the software sees
      </figcaption>
    </figure>
  </div>
);

const SHOTS = [
  ["/line/inspect-0.webp", "Rivet measured and passed: every dimension inside tolerance"],
  ["/line/inspect-1.webp", "Rivet rejected: head diameter out of tolerance"],
  ["/line/inspect-2.webp", "Rivet rejected: a surface defect lit up on the heatmap"],
];

export const InspectMedia = ({ on, soon, still }: Props) => {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!on || still) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % SHOTS.length), 2200);
    return () => window.clearInterval(id);
  }, [on, still]);
  return (
    <div className="relative h-full w-full bg-[#0c1115]">
      {SHOTS.map(([src, alt], n) => (
        <img key={src} src={src} alt={alt} loading={soon || on ? "eager" : "lazy"} decoding="async" aria-hidden={n !== i}
          className={cn("absolute inset-0 h-full w-full object-contain", n === i ? "opacity-100" : "opacity-0")} />
      ))}
    </div>
  );
};
