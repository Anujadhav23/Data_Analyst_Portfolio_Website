import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Settings, Check, X } from "lucide-react";
import { getConsentStatus, setConsentStatus, initGA4 } from "@/lib/analytics-tracker";

export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [gaEnabled, setGaEnabled] = useState(true);
  const [customEnabled, setCustomEnabled] = useState(true);

  useEffect(() => {
    // Only run on client-side
    const consent = getConsentStatus();
    if (consent === null) {
      // Show banner after 1.5s delay
      const timer = setTimeout(() => setShowBanner(true), 1500);
      return () => clearTimeout(timer);
    } else if (consent === "accepted") {
      // If already accepted, initialize GA4
      initGA4();
    }
  }, []);

  const handleAcceptAll = () => {
    setConsentStatus("accepted");
    setShowBanner(false);
  };

  const handleDeclineAll = () => {
    setConsentStatus("declined");
    setShowBanner(false);
  };

  const handleSavePreferences = () => {
    if (gaEnabled && customEnabled) {
      setConsentStatus("accepted");
    } else if (!gaEnabled && !customEnabled) {
      setConsentStatus("declined");
    } else {
      // Hybrid preference
      // For simplicity, if they custom-enable, we can treat it as accepted for our custom tracker,
      // but only run GA4 if gaEnabled is true.
      if (gaEnabled) {
        setConsentStatus("accepted");
      } else {
        setConsentStatus("declined");
      }
    }
    setShowBanner(false);
  };

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          initial={{ opacity: 0, y: 100, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.95 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-6 left-6 z-[9999] mx-auto max-w-lg rounded-2xl border border-primary/10 bg-background/80 p-5 shadow-2xl backdrop-blur-xl sm:right-8 sm:left-auto"
          style={{
            boxShadow: "0 10px 40px oklch(0.63 0.22 275 / 0.15), 0 0 1px oklch(0.63 0.22 275 / 0.2) inset",
          }}
        >
          {!showPreferences ? (
            <div>
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground">Cookie Consent & Privacy</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    This website tracks basic anonymous usage statistics (like pages viewed and downloads) to help improve the portfolio layout, and integrates Google Analytics. We do not store sensitive personal information.
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2 sm:justify-end">
                <button
                  onClick={() => setShowPreferences(true)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-foreground transition-all hover:bg-card hover:text-primary"
                >
                  <Settings className="h-3.5 w-3.5" />
                  Customize
                </button>
                <button
                  onClick={handleDeclineAll}
                  className="rounded-full border border-border bg-transparent px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground transition-all hover:border-destructive/30 hover:text-destructive"
                >
                  Decline
                </button>
                <button
                  onClick={handleAcceptAll}
                  className="rounded-full bg-primary px-5 py-2 font-mono text-[10px] uppercase tracking-widest text-primary-foreground shadow-md transition-all hover:shadow-lg hover:shadow-primary/25"
                >
                  Accept All
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-start justify-between">
                <h3 className="font-display font-semibold text-foreground">Privacy Preferences</h3>
                <button
                  onClick={() => setShowPreferences(false)}
                  className="rounded-lg p-1 text-muted-foreground hover:bg-card hover:text-foreground"
                  aria-label="Close preferences"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              
              <div className="mt-4 space-y-3">
                {/* Essential */}
                <div className="flex items-start justify-between rounded-xl bg-card/40 p-3">
                  <div>
                    <h4 className="font-display text-xs font-medium text-foreground">Essential Storage</h4>
                    <p className="mt-0.5 text-[10px] leading-relaxed text-muted-foreground">
                      Required for secure session auth, contact submissions, and basic layout state.
                    </p>
                  </div>
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                </div>

                {/* Custom Analytics */}
                <div className="flex items-start justify-between rounded-xl bg-card/40 p-3">
                  <div>
                    <h4 className="font-display text-xs font-medium text-foreground">Custom Analytics</h4>
                    <p className="mt-0.5 text-[10px] leading-relaxed text-muted-foreground">
                      Anonymously records resume views/downloads and button clicks directly in our database.
                    </p>
                  </div>
                  <button
                    onClick={() => setCustomEnabled(!customEnabled)}
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      customEnabled ? "bg-primary" : "bg-muted-foreground/30"
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        customEnabled ? "translate-x-4" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {/* Google Analytics */}
                <div className="flex items-start justify-between rounded-xl bg-card/40 p-3">
                  <div>
                    <h4 className="font-display text-xs font-medium text-foreground">Google Analytics 4</h4>
                    <p className="mt-0.5 text-[10px] leading-relaxed text-muted-foreground">
                      Helps analyze visitor demography and global interaction trends.
                    </p>
                  </div>
                  <button
                    onClick={() => setGaEnabled(!gaEnabled)}
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      gaEnabled ? "bg-primary" : "bg-muted-foreground/30"
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        gaEnabled ? "translate-x-4" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="mt-5 flex gap-2 justify-end">
                <button
                  onClick={() => setShowPreferences(false)}
                  className="rounded-full border border-border bg-transparent px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground transition-all hover:text-foreground"
                >
                  Back
                </button>
                <button
                  onClick={handleSavePreferences}
                  className="rounded-full bg-primary px-5 py-2 font-mono text-[10px] uppercase tracking-widest text-primary-foreground shadow-md transition-all hover:shadow-lg"
                >
                  Save Choices
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
