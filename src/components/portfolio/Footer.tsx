import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, PERSONAL } from "@/lib/portfolio-data";
import { Link } from "@tanstack/react-router";

export function Footer() {
  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const SOCIALS = [
    { Icon: Linkedin, href: PERSONAL.linkedin, label: "LinkedIn" },
    { Icon: Github, href: PERSONAL.github, label: "GitHub" },
    { Icon: Mail, href: PERSONAL.gmailUrl, label: "Email" },
  ];

  return (
    <footer className="relative border-t border-primary/10 bg-card/30 backdrop-blur-sm">
      {/* Top gradient line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Brand */}
          <div>
            <div className="font-display text-2xl font-bold tracking-tight text-foreground">
            AJ<span
              style={{
                background: "linear-gradient(135deg, oklch(0.63 0.22 275), oklch(0.72 0.20 220))",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                display: "inline-block",
              }}
            >.</span>
          </div>
            <p className="mt-1.5 font-mono text-xs text-muted-foreground">
              © {new Date().getFullYear()} {PERSONAL.name} · Data Analyst · Mumbai
            </p>
            <p className="mt-0.5 font-mono text-[10px] text-muted-foreground/60">
              Built with React + Vite + TailwindCSS v4
            </p>
          </div>

          {/* Nav links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-1 gap-y-1"
          >
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="rounded-full px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-muted-foreground transition hover:bg-primary/8 hover:text-primary"
              >
                {l.label}
              </button>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-2">
            {SOCIALS.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid h-9 w-9 place-items-center rounded-full border border-border text-muted-foreground transition hover:border-primary/50 hover:bg-primary/8 hover:text-primary"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
            <Link
              to="/resume"
              className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/8 px-4 py-2 font-mono text-xs uppercase tracking-widest text-primary transition hover:bg-primary hover:text-primary-foreground"
            >
              Resume
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}