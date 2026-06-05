import { motion } from "framer-motion";
import { ExternalLink, Award } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { CERTIFICATIONS } from "@/lib/portfolio-data";

const COLOR_MAP: Record<string, { border: string; bg: string; label: string; icon: string; badge: string }> = {
  purple: {
    border: "rgba(167,139,250,0.25)",
    bg: "rgba(167,139,250,0.07)",
    label: "rgba(167,139,250,1)",
    icon: "rgba(167,139,250,0.15)",
    badge: "rgba(167,139,250,0.15)",
  },
  blue: {
    border: "rgba(96,165,250,0.25)",
    bg: "rgba(96,165,250,0.07)",
    label: "rgba(96,165,250,1)",
    icon: "rgba(96,165,250,0.15)",
    badge: "rgba(96,165,250,0.15)",
  },
  emerald: {
    border: "rgba(52,211,153,0.25)",
    bg: "rgba(52,211,153,0.07)",
    label: "rgba(52,211,153,1)",
    icon: "rgba(52,211,153,0.15)",
    badge: "rgba(52,211,153,0.15)",
  },
};

export function Certifications() {
  return (
    <section id="certifications" aria-label="Certifications" className="relative overflow-hidden py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(to right, transparent, oklch(0.63 0.22 275 / 0.3), transparent)" }} />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "oklch(0.63 0.22 275 / 0.04)", filter: "blur(100px)" }} />

      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow="Credentials" title="My" highlight="Certifications." />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CERTIFICATIONS.map((c, i) => {
            const col = COLOR_MAP[c.color] ?? COLOR_MAP.purple;
            return (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.12 }}
                className="group relative flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1"
                style={{ border: `1px solid ${col.border}`, background: col.bg }}
              >
                {/* Certificate preview as background iframe */}
                <div className="relative h-48 w-full overflow-hidden">
                  {/* PDF preview via iframe */}
                  <iframe
                    src={`${c.pdfUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                    className="absolute inset-0 h-full w-full scale-100 border-0"
                    title={`${c.name} preview`}
                    style={{ pointerEvents: "none" }}
                  />
                  {/* Gradient overlay so text is readable */}
                  <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, transparent 30%, ${col.bg.replace("0.07", "0.95")})` }} />
                  {/* Open cert button */}
                  <a
                    href={c.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition hover:scale-110"
                    style={{ borderColor: col.border, background: col.icon, color: col.label }}
                    title="View Certificate"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>

                {/* Card content */}
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl" style={{ background: col.icon }}>
                      <Award className="h-5 w-5" style={{ color: col.label }} />
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{c.label}</span>
                  </div>

                  <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-foreground">
                    {c.name}
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{c.issuer}</p>

                  <div className="mt-auto pt-2">
                    <a
                      href={c.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-widest transition hover:scale-105"
                      style={{ borderColor: col.border, background: col.badge, color: col.label }}
                    >
                      <ExternalLink className="h-3 w-3" />
                      View Certificate
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}