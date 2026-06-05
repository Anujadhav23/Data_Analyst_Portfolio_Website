# AJ.Portfolio - Personal Website & Live Analytics Dashboard

A modern, high-performance personal portfolio website built using **React**, **TypeScript**, **TailwindCSS**, and **TanStack Start (SSR)**, powered by **Supabase** for database operations and real-time visitor analytics.

🔗 **Live Deployment**: [data-analyst-portfolio-website-nine.vercel.app](https://data-analyst-portfolio-website-nine.vercel.app/)  
💼 **LinkedIn Profile**: [linkedin.com/in/aniket-45-jadhav](https://www.linkedin.com/in/aniket-45-jadhav/)


---

## 🚀 Features

* **Data Analyst Portfolio**: Interactive showcasing of certifications, projects, professional skills, and experience history.
* **Dedicated Resume Route**: Safe rendering and embedding of resume PDF with tracking for viewing and downloading events (including reading duration prior to download).
* **Live Analytics Dashboard**: A private admin panel at `/admin` displaying real-time traffic charts, unique visitor counts, average session durations, geographical breakdown, top visited pages, device breakdowns, and recent activity logs.
* **Dual Admin Authentication**: Secure console access via either a customizable admin passcode or Supabase authenticated email login.
* **GDPR-Compliant Tracking**: Active Cookie Consent Banner allowing users to toggle tracking preferences (Google Analytics 4 & local session analytics) before logging database records.
* **Contact Form**: Validation-validated contact portal logging submissions in a secure database table and sending real-time notification emails via FormSubmit.co.

---

## 🛠️ Architecture & Tech Stack

* **Meta-Framework**: [TanStack Start](https://tanstack.com/router/v1/docs/start/overview) (Server-Side Rendering & file-based routing)
* **Bundler & Server**: [Vite](https://vite.dev/) & [Nitro](https://nitro.unjs.io/)
* **Database & Authentication**: [Supabase](https://supabase.com/)
* **UI & Styling**: [TailwindCSS](https://tailwindcss.com/), [Framer Motion](https://www.framer.com/motion/) (animations), [Lucide React](https://lucide.dev/) (icons)
* **Visualization**: [Recharts](https://recharts.org/) (interactive analytics charts)
* **Form Handling**: [Zod](https://zod.dev/) (input validation schema)

---

## 📂 Project Structure

```text
├── .github/                  # GitHub workflow configurations (if applicable)
├── public/                   # Static assets (Resume PDF, certifications, images)
├── src/
│   ├── components/
│   │   ├── portfolio/        # Portfolio section components (Hero, About, Projects, etc.)
│   │   └── ui/               # Core Shadcn UI elements (button, dialog, charts)
│   ├── integrations/
│   │   └── supabase/         # Generated client-side and server-side Supabase connections
│   ├── lib/
│   │   ├── api/              # TanStack Start Server Functions (analytics.functions.ts)
│   │   ├── analytics-tracker.ts # Client session manager & cookie tracking hooks
│   │   └── portfolio-data.ts # Localized portfolio details & projects configuration
│   └── routes/               # TanStack Router file-based pages & layouts
├── supabase/
│   └── migrations/           # SQL files defining database schema & RLS rules
├── .env                      # Local environment configurations (GIT-IGNORED)
├── .gitignore                # Excludes node_modules, builds, and .env files
├── package.json              # Script shortcuts and dependency manifest
└── vite.config.ts            # Vite compiler config & TanStack Start loader setup
```

---

## 🛠️ Local Development Setup

### 1. Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### 2. Clone the Repository
```bash
git clone <your-repository-url>
cd show-my-best-99-main
```

### 3. Install Dependencies
Install all package packages using npm:
```bash
npm install
```

### 4. Environment Variables Setup
Create a `.env` file in the root of your project directory (this file is automatically ignored by Git) and populate it with your Supabase credentials:

```ini
# Supabase Configuration
SUPABASE_URL="https://your-project-id.supabase.co"
SUPABASE_PUBLISHABLE_KEY="your-anon-publishable-key"

# Vite equivalents for client-side injection
VITE_SUPABASE_PROJECT_ID="your-project-id"
VITE_SUPABASE_URL="https://your-project-id.supabase.co"
VITE_SUPABASE_PUBLISHABLE_KEY="your-anon-publishable-key"

# Server-Only Settings (Used in serverless functions)
SUPABASE_SERVICE_ROLE_KEY="your-supabase-service-role-secret-key"
ADMIN_PASSWORD="your-secure-dashboard-passcode"
RESEND_API_KEY="your-resend-mailing-api-key"
```

### 5. Run the Local Development Server
Start the development server:
```bash
npm run dev
```
Vite will output the local development port. Usually, it runs on:  
👉 **[http://localhost:8081/](http://localhost:8081/)**

---

## 🗄️ Database Schema & RLS Policies

To setup the database, navigate to your **Supabase Dashboard** > **SQL Editor**, and run the migration scripts located in:
1. [supabase/migrations/20260601194126_a1c22574-8085-4dea-a7b2-834199708545.sql](file:///e:/websiteport/show-my-best-99-main/supabase/migrations/20260601194126_a1c22574-8085-4dea-a7b2-834199708545.sql) (Creates `contact_messages` table).
2. [supabase/migrations/20260605120000_analytics_schema.sql](file:///e:/websiteport/show-my-best-99-main/supabase/migrations/20260605120000_analytics_schema.sql) (Creates `analytics_sessions`, `analytics_page_views`, and `analytics_events` tables).

### Security Architecture (Row-Level Security)
* **Analytics Tables**: Writes are performed strictly server-side by server functions utilizing the privileged `supabaseAdmin` client. RLS is **ENABLED** on these tables. Public client-side writes or reads are fully disabled, preventing spambots or malicious scripts from spoofing session lengths or falsifying stats.
* **Dashboard Data**: Only authorized administrator accounts can access analytics data.
* **Contact Submissions**: Anonymous clients are granted `INSERT`-only rights on `contact_messages` with text validations, while `SELECT`/read operations are completely blocked.

---

## ☁️ Vercel Deployment Guide

To deploy this project to Vercel:

1. Push your repository to **GitHub** (confirm `.env` is not included in the git commit).
2. Import the project in the **Vercel Dashboard**.
3. In **Project Settings > Environment Variables**, add the environment variables defined in your `.env` file (ensure `SUPABASE_SERVICE_ROLE_KEY` and `RESEND_API_KEY` are marked as secret/private).
4. Click **Deploy**. Vercel will build the SSR app and serve it on serverless API handlers.

---

## 💡 Tips & Production Best Practices

* **Environment Syncing**: When updating environment variables, remember to sync them in both your local `.env` file and Vercel under **Project Settings > Environment Variables** (then trigger a new deployment).
* **Database Migration Updates**: To reflect database schema changes or RLS adjustments in Supabase, execute the SQL files in the online **Supabase SQL Editor**.
* **Cold Starts**: If you notice a brief delay when first accessing the `/admin` dashboard, this is standard serverless function cold starts on Vercel. Subsequent loads are cached and load instantly.
* **GDPR Compliance**: The Cookie Consent banner is configured to load Google Analytics (`window.gtag`) and local tracking code only after the user grants explicit consent, ensuring strict compliance.

---

## 📄 License
This project is private and configured for personal portfolio purposes. Feel free to clone and customize it for your own use.
