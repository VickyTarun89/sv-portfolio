import { INDUSTRIES, SHOP_FLOOR_DEFAULTS } from "@/data/portfolio";
import { Container, Heading, Reveal, Section } from "./primitives";

const Industries = () => (
  <Section id="industries" tone="light" label="Industries">
    <Container>
      <Heading
        title="Built for Indian shop floors"
        lede="Imported 3D picking cells can cost over ₹40 lakh. My target for the bin-picking software, with its camera, is under ₹8 lakh."
      />
      <Reveal>
        <dl className="grid border-t-2 border-foreground sm:grid-cols-2 sm:gap-x-14">
          {INDUSTRIES.map((i) => (
            <div key={i.name} className="border-b border-border py-5">
              <dt className="font-display text-2xl font-bold">{i.name}</dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">{i.need}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SHOP_FLOOR_DEFAULTS.map((d) => (
            <li key={d} className="rounded-md bg-primary px-4 py-3 font-semibold leading-snug text-primary-foreground">{d}</li>
          ))}
        </ul>
      </Reveal>
    </Container>
  </Section>
);

export default Industries;
