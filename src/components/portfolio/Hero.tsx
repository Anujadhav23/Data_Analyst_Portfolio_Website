import { motion } from "framer-motion";
import {
  Linkedin,
  Github,
  Mail,
  ArrowRight,
  Download,
  BarChart3,
  Database,
  Code2,
  TrendingUp,
} from "lucide-react";
import { PERSONAL, ROLES, STATS } from "@/lib/portfolio-data";
import { TypingText } from "./ui/TypingText";
import { Link } from "@tanstack/react-router";

const TECH_BADGES = [
  { Icon: BarChart3, label: "Power BI", color: "text-yellow-400", bg: "bg-yellow-400/10 border-yellow-400/20", pos: "top-2 left-1/2 -translate-x-1/2" },
  { Icon: Database, label: "SQL", color: "text-emerald-400", bg: "bg-emerald-400/10 border-emerald-400/20", pos: "right-2 top-1/2 -translate-y-1/2" },
  { Icon: Code2, label: "Python", color: "text-blue-400", bg: "bg-blue-400/10 border-blue-400/20", pos: "bottom-2 left-1/2 -translate-x-1/2" },
  { Icon: TrendingUp, label: "DAX", color: "text-purple-400", bg: "bg-purple-400/10 border-purple-400/20", pos: "left-2 top-1/2 -translate-y-1/2" },
];

function MiniChart() {
  const bars = [45, 70, 55, 90, 65, 80, 50, 75, 85, 60];
  return (
    <div className="flex h-14 items-end gap-1">
      {bars.map((h, i) => (
        <motion.div
          key={i}
          className="w-2.5 rounded-t-sm"
          style={{ background: "linear-gradient(to top, oklch(0.63 0.22 275 / 0.7), oklch(0.63 0.22 275))" }}
          initial={{ height: 0 }}
          animate={{ height: `${h}%` }}
          transition={{ duration: 0.7, delay: 0.8 + i * 0.07, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

export function Hero() {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" aria-label="Introduction" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      {/* Background layers */}
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -left-40 top-10 h-[600px] w-[600px] rounded-full blur-[120px]"
        style={{ background: "oklch(0.63 0.22 275 / 0.08)" }} />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-[500px] w-[500px] rounded-full blur-[100px]"
        style={{ background: "oklch(0.70 0.18 162 / 0.08)" }} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-background to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-10">
        <div className="grid items-center gap-16 lg:grid-cols-12">

          {/* ── Left column ── */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            {/* Available badge */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-400/8 px-4 py-2 font-mono text-xs uppercase tracking-widest"
              style={{ color: "oklch(0.70 0.18 162)" }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                  style={{ background: "oklch(0.70 0.18 162)" }} />
                <span className="relative inline-flex h-2 w-2 rounded-full"
                  style={{ background: "oklch(0.70 0.18 162)" }} />
              </span>
              Open to Work · Mumbai, India
            </motion.div>

            {/* Name — using inline style for gradient to bypass Tailwind v4 limitation */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-bold leading-[0.9] tracking-tight text-foreground"
              style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)" }}
            >
              Aniket
              <br />
              <span
                style={{
                  background: "linear-gradient(135deg, oklch(0.63 0.22 275), oklch(0.72 0.20 220))",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  color: "transparent",
                  display: "inline-block",
                }}
              >
                Jadhav
              </span>
              <span style={{ color: "oklch(0.63 0.22 275)" }}>.</span>
            </motion.h1>

            {/* Tagline + role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-6"
            >
              <p className="max-w-xl text-lg leading-relaxed text-foreground/80 sm:text-xl">
                {PERSONAL.tagline}
              </p>
              <div className="mt-4 flex items-center gap-3 font-mono text-sm text-muted-foreground">
                <span style={{ color: "oklch(0.63 0.22 275)" }}>$</span>
                <span className="text-foreground/60">role =</span>
                <TypingText words={ROLES} />
              </div>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  onClick={() => scrollTo("projects")}
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-7 py-3.5 font-mono text-sm uppercase tracking-widest text-white shadow-lg transition-all duration-300 hover:shadow-xl"
                  style={{
                    background: "oklch(0.63 0.22 275)",
                    boxShadow: "0 8px 24px oklch(0.63 0.22 275 / 0.35)",
                  }}
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
                  View Projects
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <Link
                  to="/resume"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-7 py-3.5 font-mono text-sm uppercase tracking-widest text-foreground backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:text-primary"
                  style={{ "--tw-border-opacity": 1 } as React.CSSProperties}
                >
                  <Download className="h-4 w-4" />
                  Resume
                </Link>
              </div>

              {/* Socials */}
              <div className="mt-7 flex items-center gap-3">
                {[
                  { Icon: Linkedin, href: PERSONAL.linkedin, label: "LinkedIn" },
                  { Icon: Github, href: PERSONAL.github, label: "GitHub" },
                  { Icon: Mail, href: PERSONAL.gmailUrl, label: "Email" },
                ].map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card/40 text-muted-foreground backdrop-blur-sm transition-all duration-200 hover:text-primary"
                    style={{ transition: "all 0.2s" }}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
                <span className="ml-2 h-px w-8 bg-border" />
                <span className="font-mono text-xs text-muted-foreground">{PERSONAL.subTagline}</span>
              </div>
            </motion.div>
          </div>

          {/* ── Right column — Profile ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 mx-auto lg:order-2 lg:col-span-5"
          >
            <div className="relative mx-auto h-80 w-80 sm:h-[22rem] sm:w-[22rem] lg:h-[26rem] lg:w-[26rem]">
              {/* Spinning gradient ring */}
              <div
                aria-hidden="true"
                className="absolute inset-6 animate-spin-slow rounded-full opacity-70 blur-sm"
                style={{
                  background: "conic-gradient(from 0deg, oklch(0.63 0.22 275), oklch(0.70 0.18 162), oklch(0.78 0.18 72), oklch(0.63 0.22 275))",
                }}
              />
              {/* Dark inner background */}
              <div className="absolute inset-7 rounded-full bg-background" />

              {/* Profile photo — transparent PNG with custom back-glow */}
              <div
                className="absolute inset-9 rounded-full overflow-hidden shadow-2xl"
                style={{
                  boxShadow: "0 0 0 2px oklch(0.63 0.22 275 / 0.3), 0 20px 60px oklch(0.63 0.22 275 / 0.2)",
                  background: "radial-gradient(circle, oklch(0.63 0.22 275 / 0.25) 0%, oklch(0.10 0.025 275 / 0) 75%)",
                }}
              >
                <img
                  src="/profile.png"
                  alt="Portrait of Aniket Jadhav"
                  className="h-full w-full rounded-full object-cover object-top"
                />
              </div>

              {/* Note: To show your actual photo, place profile.jpg in the /public folder */}

              {/* Floating tech badges */}
              {TECH_BADGES.map(({ Icon, label, color, bg, pos }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
                  transition={{
                    opacity: { duration: 0.5, delay: 0.7 + i * 0.12 },
                    scale: { duration: 0.5, delay: 0.7 + i * 0.12 },
                    y: { duration: 3.5 + i * 0.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 },
                  }}
                  className={`absolute ${pos} z-20 flex h-14 w-14 flex-col items-center justify-center gap-1 rounded-2xl border ${bg} shadow-xl backdrop-blur-md sm:h-16 sm:w-16`}
                  aria-label={label}
                  title={label}
                >
                  <Icon className={`h-5 w-5 sm:h-6 sm:w-6 ${color}`} />
                  <span className={`font-mono text-[9px] font-semibold ${color}`}>{label}</span>
                </motion.div>
              ))}

              {/* Mini chart floating card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 1.2 }}
                className="absolute -bottom-6 -left-4 z-20 rounded-2xl border border-border bg-card/90 px-4 pb-3 pt-3 shadow-xl backdrop-blur-md sm:-left-8"
              >
                <div className="mb-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  KPI Trend
                </div>
                <MiniChart />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-border md:grid-cols-4"
          style={{ border: "1px solid oklch(0.63 0.22 275 / 0.12)" }}
        >
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-1 bg-background/90 py-6 text-center">
              <span
                className="font-display text-4xl font-bold lg:text-5xl"
                style={{
                  background: "linear-gradient(135deg, oklch(0.63 0.22 275), oklch(0.72 0.20 220))",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "inline-block",
                }}
              >
                {s.value}{s.suffix}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                {s.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}