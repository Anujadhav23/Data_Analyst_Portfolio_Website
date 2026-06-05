import { motion } from "framer-motion";
import { BarChart3, Code2, Database } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { SKILL_CATEGORIES, PROFICIENCY } from "@/lib/portfolio-data";

const ICONS: Record<string, typeof BarChart3> = {
  chart: BarChart3,
  code: Code2,
  database: Database,
};

const CAT_COLORS = [
  { color: "rgb(251,191,36)", bg: "rgba(251,191,36,0.08)", border: "rgba(251,191,36,0.2)" },
  { color: "rgb(96,165,250)", bg: "rgba(96,165,250,0.08)", border: "rgba(96,165,250,0.2)" },
  { color: "rgb(52,211,153)", bg: "rgba(52,211,153,0.08)", border: "rgba(52,211,153,0.2)" },
];

export function Skills() {
  return (
    <section id="skills" aria-label="Skills and toolkit" className="relative overflow-hidden py-28">
      <div
        className="pointer-events-none absolute left-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full"
        style={{ background: "oklch(0.63 0.22 275 / 0.05)", filter: "blur(100px)" }}
      />

      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="My Stack" title="Skills &" highlight="Toolkit." />

        {/* Skill category cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((cat, i) => {
            const Icon = ICONS[cat.icon] ?? BarChart3;
            const c = CAT_COLORS[i] ?? CAT_COLORS[0];
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative flex flex-col gap-6 rounded-2xl border border-border bg-card/50 p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{
                  transition: "all 0.3s",
                }}
              >
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border"
                  style={{ color: c.color, background: c.bg, borderColor: c.border }}
                >
                  <Icon className="h-7 w-7" />
                </div>

                <div>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                    {cat.title}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {cat.skills.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-border bg-background/60 px-3 py-1.5 font-mono text-xs text-foreground/75 transition hover:text-foreground"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Proficiency — circular progress rings */}
        <div className="mt-20">
          <div className="mb-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-border" />
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Core Proficiency
            </h3>
            <div className="h-px flex-1 bg-border" />
          </div>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-5">
            {PROFICIENCY.map((p, i) => {
              const circumference = 2 * Math.PI * 38;
              const gradId = `ring-grad-${i}`;
              return (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-card/40 py-5 text-center transition hover:border-primary/30 hover:bg-card"
                >
                  <div className="relative h-24 w-24">
                    <svg className="h-24 w-24 -rotate-90" viewBox="0 0 96 96">
                      <defs>
                        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="oklch(0.63 0.22 275)" />
                          <stop offset="100%" stopColor="oklch(0.70 0.18 162)" />
                        </linearGradient>
                      </defs>
                      {/* Track */}
                      <circle cx="48" cy="48" r="38" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="6" />
                      {/* Progress */}
                      <motion.circle
                        cx="48"
                        cy="48"
                        r="38"
                        fill="none"
                        strokeWidth="6"
                        strokeLinecap="round"
                        stroke={`url(#${gradId})`}
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        whileInView={{ strokeDashoffset: circumference * (1 - p.level / 100) }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.4, delay: 0.2 + i * 0.1, ease: "easeOut" }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span
                        className="font-display text-xl font-bold"
                        style={{
                          background: "linear-gradient(135deg, oklch(0.63 0.22 275), oklch(0.70 0.18 162))",
                          WebkitBackgroundClip: "text",
                          backgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                        }}
                      >
                        {p.level}%
                      </span>
                    </div>
                  </div>
                  <p className="font-mono text-sm font-medium text-foreground">{p.name}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}