import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SOFTWARE_BUILDS, type Build } from "@/data/portfolio";
import { Container, Heading, Reveal, Section } from "./primitives";

const NAMMAOORU_STATS = "https://www.nammaooru.site/api/leaderboard";

const useNammaOoruStats = () => {
  const [stats, setStats] = useState<{ total: number; resolved: number } | null>(null);
  useEffect(() => {
    let cancelled = false;
    fetch(NAMMAOORU_STATS)
      .then((r) => r.json())
      .then((json) => {
        const rows: { stats?: { total?: number; resolved?: number } }[] = json?.data;
        if (!Array.isArray(rows)) return;
        const total = rows.reduce((sum, row) => sum + (row.stats?.total ?? 0), 0);
        const resolved = rows.reduce((sum, row) => sum + (row.stats?.resolved ?? 0), 0);
        if (!cancelled && total > 0) setStats({ total, resolved });
      })
      .catch(() => {
        // CORS or network failure — the static card already says enough
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return stats;
};

const BuildCard = ({ build, live }: { build: Build; live?: string }) => (
  <a href={build.link} target="_blank" rel="noopener noreferrer"
    className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary">
    <div className="grid h-52 place-items-center overflow-hidden bg-secondary">
      {build.id === "nammaooru" ? (
        <img src={build.image} alt="NammaOoru's live map of reports" loading="lazy" className="h-full w-full object-cover object-top" />
      ) : build.image ? (
        <img src={build.image} alt={`${build.name} mascot`} loading="lazy" className="h-44 w-auto" />
      ) : (
        <span className="px-6 text-center font-display text-4xl font-bold leading-none">{build.name}</span>
      )}
    </div>
    <div className="flex flex-1 flex-col p-6">
      <h3 className="text-3xl">{build.name}</h3>
      <p className="mt-1 text-primary">{build.kicker}{build.live && ", live now"}</p>
      <p className="mt-3 leading-relaxed text-muted-foreground">{build.summary}</p>
      {live && <p className="mt-3 font-semibold text-accent">{live}</p>}
      <p className="mt-4 text-[15px] text-muted-foreground">{build.stack.join(", ")}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-semibold group-hover:text-primary">
        {build.cta} <ArrowUpRight size={18} aria-hidden />
      </span>
    </div>
  </a>
);

const SoftwareBuilds = () => {
  const stats = useNammaOoruStats();
  return (
    <Section id="software" tone="dark" label="Other software">
      <Container>
        <Heading title="Software beyond the factory" lede="The same habits, used for a city, for AI agents and for a building site." />
        <div className="grid gap-5 md:grid-cols-3">
          {SOFTWARE_BUILDS.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.06}>
              <BuildCard build={b} live={b.id === "nammaooru" && stats ? `${stats.total} reports filed, ${stats.resolved} resolved` : undefined} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default SoftwareBuilds;
