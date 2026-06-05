import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, Download, Eye, FileText, CheckCircle2, ShieldAlert } from "lucide-react";
import { triggerCustomEvent } from "@/lib/analytics-tracker";
import { toast } from "sonner";
import { PERSONAL } from "@/lib/portfolio-data";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume | Aniket Jadhav - Data Analyst" },
      {
        name: "description",
        content: "View or download Aniket Jadhav's resume. Data Analyst specializing in Power BI, SQL, Python, and ETL.",
      },
    ],
  }),
  component: ResumePage,
});

function ResumePage() {
  const [startTime] = useState(() => Date.now());
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    // Track resume view event on mount
    triggerCustomEvent("resume_view", "view", {
      path: "/resume",
      timestamp: new Date().toISOString(),
    });
  }, []);

  const handleDownload = async () => {
    const duration = Math.round((Date.now() - startTime) / 1000);
    setDownloaded(true);
    
    // Log the download event with the duration spent viewing the page
    await triggerCustomEvent("resume_download", "download", {
      durationBeforeDownload: duration,
      path: "/resume",
      timestamp: new Date().toISOString(),
    });

    toast.success("Resume download started! Thank you for your interest.");

    // Trigger physical file download
    const link = document.createElement("a");
    link.href = PERSONAL.resumeUrl;
    link.download = "Aniket_Jadhav_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Sleek top navigation */}
      <header className="sticky top-0 z-40 border-b border-primary/10 bg-background/80 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-all hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Portfolio
          </Link>
          
          <div className="flex items-center gap-4">
            <button
              onClick={handleDownload}
              disabled={downloaded}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-primary-foreground shadow-md transition-all hover:shadow-lg hover:shadow-primary/30 disabled:cursor-not-allowed"
            >
              {downloaded ? (
                <>
                  <CheckCircle2 className="h-4 w-4 animate-bounce text-emerald-400" />
                  Downloaded
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  Download PDF
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main content grid */}
      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="font-mono text-xs text-primary uppercase tracking-widest">Document Center</span>
            <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl mt-1">
              Curriculum Vitae
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Aniket Jadhav — Data Analyst (Power BI, SQL, Python)
            </p>
          </div>
          <div className="inline-flex items-center gap-4 rounded-xl border border-primary/10 bg-card/40 p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2.5">
              <Eye className="h-4 w-4 text-emerald-400" />
              <span className="font-mono text-xs text-muted-foreground">Tracking Active</span>
            </div>
            <div className="h-4 w-px bg-border" />
            <span className="font-mono text-xs text-primary font-semibold">GDPR-Friendly</span>
          </div>
        </div>

        {/* Mobile notice */}
        <div className="mb-6 rounded-2xl border border-yellow-500/20 bg-yellow-500/5 p-4 md:hidden">
          <div className="flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 text-yellow-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-display text-sm font-semibold text-foreground">Mobile Viewer Warning</h4>
              <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                Mobile web browsers do not always display embedded PDFs correctly. If the viewer below appears empty or truncated, please tap the **Download PDF** button above to download and open it directly.
              </p>
            </div>
          </div>
        </div>

        {/* PDF Embedded Container */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative aspect-[1/1.414] w-full overflow-hidden rounded-2xl border border-border bg-card shadow-2xl md:aspect-auto md:h-[1100px]"
        >
          <iframe
            src={`${PERSONAL.resumeUrl}#toolbar=0&navpanes=0&scrollbar=0`}
            title="Aniket Jadhav Resume"
            className="h-full w-full border-0"
          />
        </motion.div>
      </main>
    </div>
  );
}
