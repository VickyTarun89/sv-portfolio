import { ARMS, ARM_STATUS_LABEL, HARDWARE } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { Container, Heading, Reveal, Section } from "./primitives";
import { RobotIcon } from "./RobotIcons";

const Arms = () => (
  <Section id="arms" tone="dark" label="Robots and hardware">
    <Container>
      <Heading
        title="Works with the arm you already own"
        lede="Any arm that can open a network connection can take the picks. Each new brand needs one small program on the robot side. Everything else stays the same."
      />
      <Reveal>
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
          {ARMS.map((a) => {
            const label = ARM_STATUS_LABEL[a.status];
            const first = a.status === "integrated";
            return (
              <li key={a.brand} className={cn("flex items-center gap-3 p-4 sm:flex-col sm:items-start sm:gap-4 sm:p-6", first ? "bg-[hsl(var(--gold))] text-[#06180f] [--accent:160_60%_7%] [--primary:160_60%_7%]" : "bg-card")}>
                <div className="h-14 w-14 shrink-0 sm:h-20 sm:w-20"><RobotIcon kind={a.kind} /></div>
                <div>
                  <div className="font-display text-lg font-bold leading-tight sm:text-xl">{a.brand}</div>
                  <div className={cn("text-[15px]", !first && "text-muted-foreground")}>{a.detail}</div>
                  {label && <div className={cn("mt-1 text-[15px] font-semibold", !first && "text-accent")}>{label}</div>}
                </div>
              </li>
            );
          })}
        </ul>
      </Reveal>
      <div className="mt-14 grid gap-10 sm:grid-cols-3">
        {HARDWARE.map((h, i) => (
          <Reveal key={h.title} delay={i * 0.06}>
            <h3 className="text-2xl">{h.title}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{h.body}</p>
          </Reveal>
        ))}
      </div>
    </Container>
  </Section>
);

export default Arms;
