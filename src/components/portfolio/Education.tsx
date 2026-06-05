import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar, Award } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { EDUCATION } from "@/lib/portfolio-data";

export function Education() {
  return (
    <section id="education" aria-label="Education" className="relative overflow-hidden py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(to right, transparent, oklch(0.70 0.18 162 / 0.3), transparent)" }} />

      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Education" title="Academic" highlight="Background." />

        <div className="mt-12 space-y-5">
          {EDUCATION.map((e, i) => (
            <motion.div
              key={e.degree}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-accent/30 hover:shadow-lg"
              style={{ "--hover-shadow": "0 8px 32px oklch(0.70 0.18 162 / 0.08)" } as React.CSSProperties}
            >
              {/* Left accent stripe — green for current, indigo for completed */}
              <div
                className="absolute left-0 top-0 h-full w-1 rounded-l-2xl"
                style={{
                  background: e.current
                    ? "linear-gradient(to bottom, oklch(0.70 0.18 162), oklch(0.63 0.22 275), oklch(0.70 0.18 162 / 0.4))"
                    : "linear-gradient(to bottom, oklch(0.63 0.22 275), oklch(0.70 0.18 162), oklch(0.63 0.22 275 / 0.4))",
                }}
              />

              <div className="flex flex-col gap-6 p-7 pl-10 md:flex-row md:items-center">
                {/* Icon */}
                <div
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border"
                  style={{
                    borderColor: "oklch(0.70 0.18 162 / 0.2)",
                    background: "oklch(0.70 0.18 162 / 0.08)",
                    color: "oklch(0.70 0.18 162)",
                  }}
                >
                  <GraduationCap className="h-7 w-7" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                      {e.degree}
                    </h3>
                    {e.current && (
                      <span
                        className="rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest"
                        style={{ background: "oklch(0.70 0.18 162 / 0.12)", color: "oklch(0.70 0.18 162)" }}
                      >
                        Current
                      </span>
                    )}
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm">
                    <span className="font-semibold text-foreground/90">{e.institution}</span>
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" />
                      {e.location}
                    </span>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-3 md:flex-col md:items-end md:gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs"
                    style={{
                      borderColor: "oklch(0.63 0.22 275 / 0.2)",
                      background: "oklch(0.63 0.22 275 / 0.08)",
                      color: "oklch(0.63 0.22 275)",
                    }}
                  >
                    <Calendar className="h-3 w-3" />
                    {e.period}
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs"
                    style={{
                      borderColor: "oklch(0.70 0.18 162 / 0.2)",
                      background: "oklch(0.70 0.18 162 / 0.08)",
                      color: "oklch(0.70 0.18 162)",
                    }}
                  >
                    <Award className="h-3 w-3" />
                    {e.score}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}