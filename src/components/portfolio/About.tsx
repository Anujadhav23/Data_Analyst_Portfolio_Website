import { motion } from "framer-motion";
import { PERSONAL } from "@/lib/portfolio-data";
import { SectionHeading } from "./ui/SectionHeading";

const ABOUT_BULLETS = [
  { icon: "📊", text: "Built KPI dashboards used by business teams for monthly MIS reporting" },
  { icon: "🏗️", text: "Designed Medallion Architecture data warehouses (Bronze → Silver → Gold)" },
  { icon: "🐍", text: "Automated data pipelines with Python, Pandas, and SQL stored procedures" },
  { icon: "🎓", text: "B.E. Computer Engineering @ VIVA Institute of Technology, Mumbai" },
];

const STACK = ["Power BI", "SQL Server", "MySQL", "Python", "DAX", "ETL", "Pandas", "Excel"];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden py-28">
      <div
        className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full"
        style={{ background: "oklch(0.70 0.18 162 / 0.06)", filter: "blur(80px)" }}
      />

      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="About Me" title="Data + Story =" highlight="Impact." />

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          {/* ── Left — narrative ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <p className="text-lg leading-relaxed text-foreground/80 sm:text-xl">
              I'm a{" "}
              <span style={{ color: "oklch(0.63 0.22 275)", fontWeight: 600 }}>Data Analyst</span>{" "}
              based in{" "}
              <span style={{ color: "oklch(0.70 0.18 162)", fontWeight: 600 }}>{PERSONAL.location}</span>,
              with hands-on experience building end-to-end analytics solutions — from raw data
              ingestion to boardroom-ready dashboards.
            </p>
            <p className="mt-5 text-base leading-relaxed text-foreground/70">
              I thrive at the intersection of engineering and storytelling: writing clean SQL
              pipelines that transform messy, siloed data into reliable models, then surfacing
              those insights through interactive{" "}
              <span style={{ color: "oklch(0.63 0.22 275)", fontWeight: 500 }}>Power BI</span>{" "}
              dashboards that actually drive decisions.
            </p>

            {/* Bullet highlights */}
            <ul className="mt-8 space-y-4">
              {ABOUT_BULLETS.map((b, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <span
                    className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-base"
                    style={{ border: "1px solid oklch(0.63 0.22 275 / 0.2)", background: "oklch(0.63 0.22 275 / 0.08)" }}
                  >
                    {b.icon}
                  </span>
                  <span className="text-sm leading-relaxed text-foreground/75 sm:text-base">{b.text}</span>
                </motion.li>
              ))}
            </ul>

            {/* Tech stack pills */}
            <div className="mt-10">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Primary Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {STACK.map((t) => (
                  <span
                    key={t}
                    className="rounded-full px-3.5 py-1.5 font-mono text-xs transition"
                    style={{
                      border: "1px solid oklch(0.63 0.22 275 / 0.2)",
                      background: "oklch(0.63 0.22 275 / 0.08)",
                      color: "oklch(0.63 0.22 275 / 0.9)",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ── Right — info cards ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            {/* Quick info card */}
            <div
              className="rounded-2xl p-6"
              style={{ border: "1px solid oklch(0.63 0.22 275 / 0.15)", background: "oklch(0.145 0.028 275 / 0.6)", backdropFilter: "blur(12px)" }}
            >
              <h3 className="mb-5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Quick Info
              </h3>
              <div className="space-y-4">
                {[
                  { label: "Role", value: "Data Analyst" },
                  { label: "Location", value: PERSONAL.location },
                  { label: "Email", value: PERSONAL.email },
                  { label: "Education", value: "B.E. Computer Engineering" },
                  { label: "Status", value: "Open to Work ✦" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start justify-between gap-4 border-b border-border/50 pb-3 last:border-0 last:pb-0">
                    <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground shrink-0">
                      {item.label}
                    </span>
                    <span
                      className="text-sm font-medium text-right"
                      style={item.label === "Status" ? { color: "oklch(0.70 0.18 162)" } : { color: "oklch(0.97 0.008 250)" }}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Philosophy card */}
            <div
              className="relative overflow-hidden rounded-2xl p-6"
              style={{ border: "1px solid oklch(0.70 0.18 162 / 0.2)", background: "oklch(0.70 0.18 162 / 0.04)", backdropFilter: "blur(12px)" }}
            >
              <div
                className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full"
                style={{ background: "oklch(0.70 0.18 162 / 0.1)", filter: "blur(20px)" }}
              />
              <p className="relative font-mono text-xs uppercase tracking-widest" style={{ color: "oklch(0.70 0.18 162)" }}>
                Philosophy
              </p>
              <blockquote className="relative mt-3 text-lg font-medium leading-relaxed text-foreground/90">
                "Without data, you're just another person with an opinion."
              </blockquote>
              <p className="relative mt-2 font-mono text-xs text-muted-foreground">— W. Edwards Deming</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}