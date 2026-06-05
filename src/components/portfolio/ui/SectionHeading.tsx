import { motion } from "framer-motion";
import { type ReactNode } from "react";

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest"
      style={{
        borderColor: "oklch(0.63 0.22 275 / 0.25)",
        background: "oklch(0.63 0.22 275 / 0.08)",
        color: "oklch(0.63 0.22 275)",
      }}
    >
      <span
        className="h-1 w-1 rounded-full"
        style={{ background: "oklch(0.63 0.22 275)" }}
      />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
}: {
  eyebrow: string;
  title: string;
  highlight?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="flex flex-col gap-4"
    >
      <SectionLabel>{eyebrow}</SectionLabel>
      <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
        {title}
        {highlight && (
          <span
            style={{
              background: "linear-gradient(135deg, oklch(0.63 0.22 275), oklch(0.72 0.20 220))",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
              display: "inline",
            }}
          >
            {" "}{highlight}
          </span>
        )}
      </h2>
    </motion.div>
  );
}