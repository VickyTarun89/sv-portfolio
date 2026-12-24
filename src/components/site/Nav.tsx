import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { WHATSAPP } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#line", label: "The line" },
  { href: "#simulator", label: "Simulator" },
  { href: "#engines", label: "AI or not" },
  { href: "#arms", label: "Robots" },
  { href: "#industries", label: "Industries" },
  { href: "#software", label: "Software" },
  { href: "#about", label: "About" },
];

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "tone-dark fixed inset-x-0 top-0 z-50 !bg-transparent transition-all duration-300",
        scrolled && "!bg-[#04110d]",
      )}
    >
      <nav className="flex h-16 items-center justify-between px-4 sm:px-[5vw]" aria-label="Main">
        <a href="#line" className="flex items-center gap-2.5" aria-label="M. Shree Vignesh — home">
          <img src="/brand/sv-mark.webp" alt="" width={456} height={150} className="h-8 w-auto sm:h-10" />
          <span className="font-display text-lg font-semibold">M. Shree Vignesh</span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-base text-foreground/75 transition-colors hover:text-foreground">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground transition hover:brightness-110 sm:inline-block"
          >
            Discuss your line
          </a>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Message me on WhatsApp"
            className="grid h-11 w-11 place-items-center rounded-md text-primary sm:hidden">
            <MessageCircle size={22} aria-hidden />
          </a>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-md text-foreground lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-border bg-background lg:hidden">
          <ul className="mx-auto flex max-w-6xl flex-col px-4 py-3">
            {[...LINKS, { href: "#contact", label: "Contact" }].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base text-muted-foreground hover:text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Nav;
