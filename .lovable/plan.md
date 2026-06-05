## Plan — Portfolio v2 update

Implements PRD v2 (bug fixes + improvements + new features). All GitHub links wired to `https://github.com/Anujadhav23` (project repos use placeholders to that profile until specific repo URLs are provided).

### Phase 1 — Bug fixes (P0)
- **BUG-01 Contact links**: Already wired in `Contact.tsx` — re-audit and ensure `cursor: pointer` + hover glow are visible.
- **BUG-02 Profile photo**: Upload `MY_PASSPORT_PHOTO.jpg` via `lovable-assets`. Add a two-column hero layout with a circular photo on the right, cyan glow ring, and slow rotating gradient ring. Stacks above name on mobile.
- **BUG-03 Skills simplified**: Rewrite `Skills.tsx` + `portfolio-data.ts` to 3 categories (Analytics & BI / Programming & Data / Methods & Tools), 5–6 skills each, larger pills, more gap, one large icon per card.

### Phase 2 — Improvements (P1)
- **IMPROVE-03 Typing**: Update `ROLES` to `Data Analyst → Power BI Developer → SQL Engineer → Dashboard Builder` with 2.5s hold / 0.8s delete.
- **IMPROVE-04 Project links**: Wire each project card to GitHub button (Anujadhav23 profile) + optional "View Dashboard" placeholder.
- **IMPROVE-05 Scroll progress bar**: New `ScrollProgress.tsx` — fixed 2px cyan bar at top, width tied to scroll %.

### Phase 3 — New features (P2)
- **FEATURE-04 Theme toggle**:
  - Add light-theme token overrides in `src/styles.css` under `[data-theme="light"]`.
  - New `ThemeProvider` + `ThemeToggle` button (Moon/Sun, 180° rotate). Persisted in `localStorage`, applied pre-hydration via inline script in `__root.tsx` to prevent flash.
  - Audit each section for token usage (no hard-coded colors).
- **FEATURE-03 Contact form (Lovable Cloud)**:
  - Enable Lovable Cloud.
  - Migration: create `public.contact_messages` (id, name, email, subject, message, created_at) with GRANTs; RLS allowing `anon` INSERT only.
  - New `ContactForm.tsx` below contact cards. Zod validation (name 1–100, email, subject ≤120, message 1–500). Submit via supabase client `.insert()`. Toast via existing `sonner`. `role="alert"` on toast wrapper. Disabled state + spinner.
- **FEATURE-01 Accessibility**:
  - Skip-to-main link in `__root.tsx`.
  - `aria-label` on nav, sections, project/cert cards, contact cards, hamburger (`aria-expanded`).
  - Global focus ring via CSS (`:focus-visible { outline: 2px solid hsl(var(--primary)); outline-offset: 3px }`).
  - `@media (prefers-reduced-motion: reduce)` block disabling animations.
- **FEATURE-02 SEO**:
  - Extend `__root.tsx` head() with keywords, robots, twitter:image, og:url, og:image (pointing to `/og-image.png`).
  - Create `public/robots.txt` and `public/sitemap.xml`.
  - Generate a 1200×630 OG image (dark navy with name + role + tools) and save as `public/og-image.png` via imagegen.

### Files touched
- New: `src/components/portfolio/ScrollProgress.tsx`, `src/components/portfolio/ContactForm.tsx`, `src/components/portfolio/ui/ThemeToggle.tsx`, `src/components/portfolio/ui/ThemeProvider.tsx`, `src/assets/profile.jpg.asset.json`, `public/robots.txt`, `public/sitemap.xml`, `public/og-image.png`, new Supabase migration.
- Edit: `src/styles.css`, `src/lib/portfolio-data.ts`, `src/routes/__root.tsx`, `src/routes/index.tsx`, `src/components/portfolio/Hero.tsx`, `src/components/portfolio/Skills.tsx`, `src/components/portfolio/Projects.tsx`, `src/components/portfolio/Contact.tsx`, `src/components/portfolio/Header.tsx`, `src/components/portfolio/Footer.tsx`.

### Deferred / placeholder
- Per-project GitHub repo URLs default to your profile `https://github.com/Anujadhav23` until you share specific repo links.
- LinkedIn URL stays as current placeholder unless you share it.
