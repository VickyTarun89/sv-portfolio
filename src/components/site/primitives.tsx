import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const Section = ({ id, tone, className, children, label }: {
  id?: string;
  tone: "dark" | "light";
  className?: string;
  children: ReactNode;
  label?: string;
}) => (
  <section id={id} aria-label={label} className={cn(tone === "dark" ? "tone-dark" : "tone-light", "relative overflow-hidden py-20 sm:py-28", className)}>
    {children}
  </section>
);

export const Container = ({ className, children }: { className?: string; children: ReactNode }) => (
  <div className={cn("relative mx-auto w-full max-w-6xl px-4 sm:px-6", className)}>{children}</div>
);

export const Reveal = ({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

export const Heading = ({ title, lede }: { title: ReactNode; lede?: ReactNode }) => (
  <Reveal className="mb-10 grid gap-4 sm:mb-14 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-14">
    <h2 className="text-4xl sm:text-5xl lg:text-6xl">{title}</h2>
    {lede && <p className="max-w-[52ch] text-lg leading-relaxed text-muted-foreground">{lede}</p>}
  </Reveal>
);
