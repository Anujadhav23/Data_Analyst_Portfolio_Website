import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Sparkles, Tag, ChevronRight } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { PROJECTS, PROJECT_FILTERS, type Project } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

const CATEGORY_CONFIG: Record<string, { color: string; bg: string; border: string }> = {
  "Data Warehousing": {
    color: "rgb(192,132,252)",
    bg: "rgba(192,132,252,0.08)",
    border: "rgba(192,132,252,0.2)",
  },
  "EDA & Time-Series": {
    color: "rgb(96,165,250)",
    bg: "rgba(96,165,250,0.08)",
    border: "rgba(96,165,250,0.2)",
  },
  "Business Intelligence": {
    color: "rgb(251,191,36)",
    bg: "rgba(251,191,36,0.08)",
    border: "rgba(251,191,36,0.2)",
  },
};

function ProjectCard({ p, featured }: { p: Project; featured?: boolean }) {
  const cat = CATEGORY_CONFIG[p.category] ?? { color: "oklch(0.63 0.22 275)", bg: "oklch(0.63 0.22 275 / 0.08)", border: "oklch(0.63 0.22 275 / 0.2)" };
  const idx = PROJECTS.indexOf(p) + 1;

  return (
    <motion.article
      layout
      aria-label={`Project: ${p.title}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55 }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card/60 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
        featured && "lg:col-span-2",
      )}
    >
      {/* Project image or visual header */}
      <div className={cn("relative overflow-hidden", featured ? "h-56 md:h-64" : "h-44")}>
        {p.image ? (
          <>
            <img
              src={p.image}
              alt={`${p.title} preview`}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
          </>
        ) : (
          <div
            className="flex h-full w-full items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${cat.bg}, rgba(0,0,0,0.2))` }}
          >
            <div
              className="font-display text-8xl font-bold opacity-10"
              style={{ color: cat.color }}
            >
              {String(idx).padStart(2, "0")}
            </div>
          </div>
        )}

        {/* Badges overlay */}
        <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
          {featured && (
            <span
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest"
              style={{ background: "oklch(0.63 0.22 275 / 0.85)", color: "white", backdropFilter: "blur(8px)" }}
            >
              <Sparkles className="h-2.5 w-2.5" />
              Flagship
            </span>
          )}
          <span
            className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest"
            style={{ background: "rgba(0,0,0,0.6)", color: cat.color, borderColor: cat.border, backdropFilter: "blur(8px)" }}
          >
            <Tag className="h-2.5 w-2.5" />
            {p.category}
          </span>
        </div>

        {/* Tool chips — top right */}
        <div className="absolute right-4 top-4 flex flex-col gap-1.5">
          {p.tools.slice(0, 3).map((t) => (
            <span
              key={t}
              className="rounded-lg border border-border/60 px-2 py-0.5 font-mono text-[10px] text-foreground/70"
              style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(8px)" }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <h3
          className={cn(
            "font-display font-bold leading-tight tracking-tight text-foreground transition-colors group-hover:text-primary",
            featured ? "text-2xl md:text-3xl" : "text-xl",
          )}
        >
          {p.title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground line-clamp-3">{p.description}</p>

        {/* Impact highlight */}
        <div
          className="rounded-xl px-4 py-3"
          style={{ background: "oklch(0.70 0.18 162 / 0.06)", border: "1px solid oklch(0.70 0.18 162 / 0.15)" }}
        >
          <div className="font-mono text-[10px] uppercase tracking-widest" style={{ color: "oklch(0.70 0.18 162)" }}>
            ✦ Key Impact
          </div>
          <p className="mt-1 text-sm text-foreground/80">{p.impact}</p>
        </div>

        {/* Actions */}
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-1">
          <Link
            to="/projects/$projectId"
            params={{ projectId: p.id }}
            className="group/btn inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-white shadow-md transition-all hover:shadow-lg"
            style={{ background: "oklch(0.63 0.22 275)", boxShadow: "0 4px 16px oklch(0.63 0.22 275 / 0.25)" }}
          >
            Case Study
            <ChevronRight className="h-3.5 w-3.5 transition group-hover/btn:translate-x-0.5" />
          </Link>
          {p.links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-foreground/80 transition hover:border-primary/50 hover:text-primary"
            >
              {l.label}
              <ArrowUpRight className="h-3.5 w-3.5 transition group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </a>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.tags.includes(filter));
  const featured = filtered.find((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured);

  return (
    <section id="projects" aria-label="Projects showcase" className="relative overflow-hidden py-28">
      <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full" style={{ background: "oklch(0.63 0.22 275 / 0.05)", filter: "blur(90px)" }} />

      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Notable Projects" title="Projects That" highlight="Delivered Results." />

        {/* Filter tabs */}
        <div className="mb-10 mt-10 flex flex-wrap gap-2">
          {PROJECT_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-5 py-2 font-mono text-xs uppercase tracking-widest transition-all duration-200",
                filter === f
                  ? "border-transparent text-white shadow-md"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground",
              )}
              style={filter === f ? {
                background: "oklch(0.63 0.22 275)",
                boxShadow: "0 4px 16px oklch(0.63 0.22 275 / 0.3)",
              } : {}}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <motion.div layout className="grid gap-6 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {featured && <ProjectCard key={featured.id} p={featured} featured />}
            {rest.map((p) => (
              <ProjectCard key={p.id} p={p} />
            ))}
            {filtered.length === 0 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-16 text-center font-mono text-sm text-muted-foreground"
              >
                No projects match this filter yet.
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}