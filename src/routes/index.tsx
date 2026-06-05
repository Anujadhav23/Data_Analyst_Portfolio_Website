import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/portfolio/Header";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Certifications } from "@/components/portfolio/Certifications";
import { Education } from "@/components/portfolio/Education";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aniket Jadhav | Data Analyst Portfolio" },
      {
        name: "description",
        content:
          "Data Analyst specializing in Power BI, SQL, Python, and ETL — building KPI dashboards and turning raw data into decisions that matter.",
      },
      { property: "og:title", content: "Aniket Jadhav | Data Analyst Portfolio" },
      {
        property: "og:description",
        content: "Power BI · SQL · Python · ETL · DAX — Mumbai-based Data Analyst.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
