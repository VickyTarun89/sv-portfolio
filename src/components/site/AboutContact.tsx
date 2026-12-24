import { Linkedin, Mail, MessageCircle } from "lucide-react";
import { JOURNEY, WHATSAPP } from "@/data/portfolio";
import { Container, Reveal, Section } from "./primitives";
import { Board } from "./Ride";

export const About = () => (
  <Section id="about" tone="light" label="About">
    <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
      <Reveal>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl">From fighter jets to factory floors</h2>
        <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-muted-foreground">
          Aerospace taught me that a system is only as good as the way it fails. A manufacturing floor taught me what
          operators need at 3 am. This work is where both meet.
        </p>
      </Reveal>
      <Reveal>
        <ol className="border-t-2 border-foreground">
          {JOURNEY.map((j) => (
            <li key={j.when} className="grid gap-1 border-b border-border py-4 last:border-0 sm:grid-cols-[10rem_1fr] sm:gap-6">
              <b className="font-display text-xl leading-tight">{j.when}</b>
              <span className="leading-relaxed text-muted-foreground">{j.what}</span>
            </li>
          ))}
        </ol>
      </Reveal>
    </Container>
  </Section>
);

export const Contact = () => (
  <Section id="contact" tone="dark" label="Contact" className="!pb-0">
    <Container>
      <Reveal>
        <h2 className="max-w-[16ch] text-5xl sm:text-7xl">Have an arm, a line or a bin that needs eyes?</h2>
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
          Send a photo of the parts and the cell. I'll tell you honestly whether vision can do it, which engine fits and what
          it would take.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn-solid"><MessageCircle size={20} aria-hidden /> WhatsApp me</a>
          <a href="mailto:shreevigneshm@gmail.com?subject=Vision%20enquiry%20for%20our%20line" className="btn btn-line"><Mail size={20} aria-hidden /> shreevigneshm@gmail.com</a>
          <a href="https://www.linkedin.com/in/shree-vignesh-m/" target="_blank" rel="noopener noreferrer" className="btn btn-line"><Linkedin size={20} aria-hidden /> LinkedIn</a>
        </div>
      </Reveal>
    </Container>
    <footer className="relative mt-24">
      <Board className="absolute -top-7 right-[12%] w-16" />
      <div className="belt h-5" />
      <Container className="flex flex-wrap items-end justify-between gap-x-6 gap-y-5 py-10 text-muted-foreground">
        <img src="/brand/sv-logo.webp" alt="SV, Shree Vignesh" width={714} height={301} loading="lazy" className="w-52 sm:w-64" />
        <span>© {new Date().getFullYear()} M. Shree Vignesh</span>
        <span>Chennai, Tamil Nadu</span>
      </Container>
    </footer>
  </Section>
);
