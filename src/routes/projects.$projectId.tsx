import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Sparkles, Target, Wrench, Calendar, User, Tag } from "lucide-react";
import { Header } from "@/components/portfolio/Header";
import { Footer } from "@/components/portfolio/Footer";
import { PROJECTS, type Project } from "@/lib/portfolio-data";

const CATEGORY_COLORS: Record<string, string> = {
  "Data Warehousing": "text-purple-400 bg-purple-400/10 border-purple-400/20",
  "EDA & Time-Series": "text-blue-400 bg-blue-400/10 border-blue-400/20",
  "Business Intelligence": "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
};

export const Route = createFileRoute("/projects/$projectId")({
  head: ({ params }) => {
    const p = PROJECTS.find((x) => x.id === params.projectId);
    const title = p ? `${p.title} — Aniket Jadhav` : "Project — Aniket Jadhav";
    const description = p?.overview ?? p?.description ?? "Case study by Aniket Jadhav.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        ...(p?.image ? [{ property: "og:image", content: p.image }] : []),
      ],
    };
  },
  loader: ({ params }) => {
    const project = PROJECTS.find((p) => p.id === params.projectId);
    if (!project) throw notFound();
    return { project };
  },
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center bg-background px-6 text-center">
      <div>
        <h1 className="font-display text-5xl font-bold text-foreground">Project not found</h1>
        <Link to="/" className="mt-6 inline-flex items-center gap-2 font-mono text-sm text-primary hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back home
        </Link>
      </div>
    </div>
  ),
  component: ProjectDetail,
});

function ProjectDetail() {
  const { project } = Route.useLoaderData() as { project: Project };
  const idx = PROJECTS.findIndex((p) => p.id === project.id);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const catColor = CATEGORY_COLORS[project.category] ?? "text-primary bg-primary/10 border-primary/20";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content" className="pt-24">
        {/* ── Hero banner ── */}
        <section aria-label="Project header" className="relative overflow-hidden border-b border-primary/10">
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-30" />
          <div className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-primary/8 blur-[100px]" />
          <div className="pointer-events-none absolute -left-20 bottom-0 h-[300px] w-[300px] rounded-full bg-accent/6 blur-[80px]" />

          <div className="relative mx-auto max-w-6xl px-6 py-16">
            {/* Back link */}
            <Link
              to="/"
              hash="projects"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 font-mono text-xs uppercase tracking-widest text-muted-foreground backdrop-blur-sm transition hover:border-primary/50 hover:text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> All Projects
            </Link>

            {/* Badges */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-widest ${catColor}`}>
                <Tag className="h-3 w-3" />
                {project.category}
              </span>
              {project.featured && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-widest text-primary">
                  <Sparkles className="h-3 w-3" />
                  Flagship Project
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-foreground/75">
              {project.overview ?? project.description}
            </p>

            {/* Meta cards */}
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <MetaCard icon={Calendar} label="Duration" value={project.duration ?? "—"} />
              <MetaCard icon={User} label="Role" value={project.role ?? "Solo"} />
              <MetaCard icon={Wrench} label="Stack" value={project.tools.join(" · ")} />
            </div>

            {/* Links */}
            <div className="mt-8 flex flex-wrap gap-3">
              {project.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-foreground backdrop-blur-sm transition hover:border-primary/50 hover:text-primary"
                >
                  {l.label}
                  <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── Screenshot ── */}
        {project.image && (
          <section aria-label="Project screenshot" className="mx-auto max-w-6xl px-6 py-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-2xl border border-primary/10 bg-card shadow-2xl shadow-primary/10"
            >
              {/* Browser chrome */}
              <div className="flex items-center gap-2 border-b border-border bg-card/80 px-5 py-3 backdrop-blur-sm">
                <span className="h-3 w-3 rounded-full bg-red-400/70" />
                <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
                <span className="h-3 w-3 rounded-full bg-emerald-400/70" />
                <span className="ml-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {project.id}.dashboard.preview
                </span>
              </div>
              <img
                src={project.image}
                alt={`${project.title} dashboard preview`}
                width={1280}
                height={800}
                loading="lazy"
                className="w-full"
              />
            </motion.div>
            <p className="mt-3 text-center font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              Stylized preview — full dashboards available in the linked GitHub repo
            </p>
          </section>
        )}

        {/* ── Case study body ── */}
        <section aria-label="Case study" className="mx-auto max-w-6xl px-6 pb-24">
          <div className="grid gap-10 lg:grid-cols-3">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-10">
              {project.challenge && (
                <Block icon={Target} eyebrow="The Challenge" title="Why this project existed">
                  <p className="text-base leading-relaxed text-foreground/75">{project.challenge}</p>
                </Block>
              )}
              {project.approach && project.approach.length > 0 && (
                <Block icon={Wrench} eyebrow="Approach" title="How I built it">
                  <ol className="space-y-4">
                    {project.approach.map((step, i) => (
                      <li key={i} className="flex gap-4 text-base leading-relaxed text-foreground/75">
                        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 font-mono text-[11px] font-bold text-primary">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </Block>
              )}
              {project.results && project.results.length > 0 && (
                <Block icon={CheckCircle2} eyebrow="Outcome" title="Results & impact">
                  <ul className="space-y-4">
                    {project.results.map((r, i) => (
                      <li key={i} className="flex gap-4 text-base leading-relaxed text-foreground/75">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </Block>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-2xl border border-primary/15 bg-card/60 p-6 backdrop-blur-sm">
                <div className="mb-4 font-mono text-[10px] uppercase tracking-widest text-primary">
                  Technologies Used
                </div>
                <div className="flex flex-wrap gap-2">
                  {(project.tech ?? project.tools).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border bg-background/60 px-3 py-1.5 font-mono text-xs text-foreground/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-accent/15 bg-accent/5 p-6 backdrop-blur-sm">
                <div className="mb-3 font-mono text-[10px] uppercase tracking-widest text-accent">
                  Headline Impact
                </div>
                <p className="text-base leading-relaxed text-foreground/85">{project.impact}</p>
              </div>
            </aside>
          </div>

          {/* Next project */}
          {next && next.id !== project.id && (
            <div className="mt-16 flex items-center justify-between gap-4 border-t border-primary/10 pt-10">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Next Project
                </div>
                <div className="mt-1 font-display text-2xl font-bold text-foreground">{next.title}</div>
              </div>
              <Link
                to="/projects/$projectId"
                params={{ projectId: next.id }}
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-mono text-xs uppercase tracking-widest text-primary-foreground shadow-lg shadow-primary/25 transition hover:shadow-xl hover:shadow-primary/35"
              >
                View
                <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}

function MetaCard({ icon: Icon, label, value }: { icon: typeof Calendar; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-primary/10 bg-card/50 p-5 backdrop-blur-sm">
      <div className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-primary">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </div>
      <p className="text-sm font-medium text-foreground">{value}</p>
    </div>
  );
}

function Block({
  icon: Icon,
  eyebrow,
  title,
  children,
}: {
  icon: typeof Target;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55 }}
    >
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-primary">
        <Icon className="h-3 w-3" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">{title}</h2>
      <div className="mt-5">{children}</div>
    </motion.section>
  );
}