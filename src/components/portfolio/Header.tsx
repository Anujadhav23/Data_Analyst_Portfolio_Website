import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { NAV_LINKS, PERSONAL } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ui/ThemeToggle";
import { Link } from "@tanstack/react-router";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = NAV_LINKS.map((l) => document.getElementById(l.id));
      const y = window.scrollY + 120;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i];
        if (el && el.offsetTop <= y) {
          setActive(NAV_LINKS[i].id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-primary/10 bg-background/80 backdrop-blur-2xl shadow-lg shadow-primary/5"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <button
          onClick={() => go("home")}
          className="group relative font-display text-xl font-bold tracking-tight text-foreground"
        >
          <span className="relative z-10">
            AJ
            <span className="text-gradient-primary">.</span>
          </span>
          <span className="absolute inset-0 -z-0 rounded-lg bg-primary/10 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className={cn(
                "relative rounded-full px-4 py-2 font-mono text-xs uppercase tracking-widest transition-all duration-200",
                active === l.id
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:bg-primary/8 hover:text-foreground",
              )}
            >
              {l.label}
              {active === l.id && (
                <span className="absolute bottom-1.5 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-primary" />
              )}
            </button>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <Link
            to="/resume"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-primary px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/30"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
            <Download className="h-3.5 w-3.5" />
            Resume
          </Link>
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            onClick={() => setOpen((o) => !o)}
            className="rounded-xl border border-border bg-card/60 p-2 text-foreground backdrop-blur-sm"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-primary/10 bg-background/95 backdrop-blur-2xl md:hidden">
          <nav className="flex flex-col gap-1 px-6 py-4">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className={cn(
                  "rounded-xl px-4 py-3 text-left font-mono text-sm uppercase tracking-widest transition-all",
                  active === l.id
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:bg-card hover:text-foreground",
                )}
              >
                {l.label}
              </button>
            ))}
            <Link
              to="/resume"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-mono text-xs uppercase tracking-widest text-primary-foreground"
              onClick={() => setOpen(false)}
            >
              <Download className="h-3.5 w-3.5" /> Download Resume
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}