import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Phone, ArrowUpRight } from "lucide-react";
import { PERSONAL } from "@/lib/portfolio-data";
import { ContactForm } from "./ContactForm";

const CONTACT_ITEMS = [
  { Icon: Mail, label: "Email", value: PERSONAL.email, href: PERSONAL.gmailUrl, external: true, color: "rgb(96,165,250)", bg: "rgba(96,165,250,0.1)", border: "rgba(96,165,250,0.25)" },
  { Icon: Linkedin, label: "LinkedIn", value: "Connect on LinkedIn", href: PERSONAL.linkedin, external: true, color: "rgb(56,189,248)", bg: "rgba(56,189,248,0.1)", border: "rgba(56,189,248,0.25)" },
  { Icon: Github, label: "GitHub", value: "View my repositories", href: PERSONAL.github, external: true, color: "rgb(192,132,252)", bg: "rgba(192,132,252,0.1)", border: "rgba(192,132,252,0.25)" },
  { Icon: Phone, label: "Phone", value: `+91 ${PERSONAL.phone}`, href: `tel:+91${PERSONAL.phone}`, external: false, color: "rgb(52,211,153)", bg: "rgba(52,211,153,0.1)", border: "rgba(52,211,153,0.25)" },
];

export function Contact() {
  return (
    <section id="contact" aria-label="Contact" className="relative overflow-hidden py-28">
      <div className="dot-grid-bg pointer-events-none absolute inset-0 opacity-25" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "oklch(0.63 0.22 275 / 0.05)", filter: "blur(120px)" }} />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(to right, transparent, oklch(0.63 0.22 275 / 0.3), transparent)" }} />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        {/* Header */}
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-widest"
            style={{ borderColor: "oklch(0.70 0.18 162 / 0.3)", background: "oklch(0.70 0.18 162 / 0.08)", color: "oklch(0.70 0.18 162)" }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" style={{ background: "oklch(0.70 0.18 162)" }} />
              <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: "oklch(0.70 0.18 162)" }} />
            </span>
            Let's Connect
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-5xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl md:text-7xl"
          >
            Let's build something
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, oklch(0.63 0.22 275), oklch(0.72 0.20 220))",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                display: "inline-block",
              }}
            >
              data-driven.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground"
          >
            Actively seeking Data Analyst and Business Intelligence roles. I bring Power BI, SQL, and Python skills to solve real business challenges. Let's connect!
          </motion.p>
        </div>

        {/* Contact cards */}
        <div className="mx-auto mt-14 grid max-w-4xl gap-4 sm:grid-cols-2">
          {CONTACT_ITEMS.map(({ Icon, label, value, href, external, color, bg, border }, i) => (
            <motion.a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1 + i * 0.08 }}
              className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-border bg-card/50 p-5 text-left backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border" style={{ color, background: bg, borderColor: border }}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
                <div className="mt-0.5 truncate text-sm font-medium text-foreground">{value}</div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
            </motion.a>
          ))}
        </div>

        {/* Form */}
        <div className="mx-auto mt-12 max-w-2xl">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}