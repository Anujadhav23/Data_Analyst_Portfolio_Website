import { useState, useEffect } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { KeyRound, Mail, Lock, Loader2, ArrowLeft, ShieldCheck, AlertCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { verifyAdminPasscode } from "@/lib/api/analytics.functions";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [
      { title: "Admin Login | Portfolio Analytics" },
    ],
  }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const navigate = useNavigate();
  
  // Tab states: 'passcode' or 'supabase'
  const [tab, setTab] = useState<"passcode" | "supabase">("passcode");
  
  // Passcode States
  const [passcode, setPasscode] = useState("");
  const [verifyingPasscode, setVerifyingPasscode] = useState(false);

  // Supabase Auth States
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    // If already logged in, redirect to dashboard
    async function checkCurrentAuth() {
      const token = localStorage.getItem("portfolio-admin-token");
      if (token) {
        const { success } = await verifyAdminPasscode({ data: { passcode: token } });
        if (success) {
          navigate({ to: "/admin" });
          return;
        }
      }

      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user?.email === "aniketjadhav09607@gmail.com") {
        navigate({ to: "/admin" });
      }
    }
    checkCurrentAuth();
  }, [navigate]);

  const handlePasscodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcode.trim()) return;

    setVerifyingPasscode(true);
    try {
      const { success } = await verifyAdminPasscode({ data: { passcode } });
      if (success) {
        localStorage.setItem("portfolio-admin-token", passcode);
        toast.success("Access Granted! Welcome, Aniket.");
        navigate({ to: "/admin" });
      } else {
        toast.error("Invalid passcode. Please try again.");
      }
    } catch (err) {
      console.error(err);
      toast.error("An error occurred during verification.");
    } finally {
      setVerifyingPasscode(false);
    }
  };

  const handleSupabaseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;

    setLoading(true);
    setMessage(null);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw error;
      }

      const user = data.user;
      if (user?.email === "aniketjadhav09607@gmail.com") {
        toast.success("Welcome back, Aniket!");
        navigate({ to: "/admin" });
      } else {
        // Sign out immediately if it's not the authorized email
        await supabase.auth.signOut();
        setMessage({
          type: "error",
          text: "Unauthorized email. Access is strictly restricted to the portfolio owner.",
        });
      }
    } catch (err: any) {
      console.error(err);
      setMessage({
        type: "error",
        text: err.message || "Invalid credentials. Please verify your details.",
      });
    } finally {
      setLoading(false);
    }
  };

  const triggerMagicLink = async () => {
    if (!email.trim()) {
      toast.error("Please enter your email address first.");
      return;
    }
    
    setLoading(true);
    setMessage(null);
    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: window.location.origin + "/admin",
        }
      });
      if (error) throw error;
      setMessage({
        type: "success",
        text: "Magic Link sent! Please check your email inbox to sign in.",
      });
    } catch (err: any) {
      console.error(err);
      setMessage({
        type: "error",
        text: err.message || "Failed to send magic link.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6">
      {/* Background layers */}
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-20" />
      <div className="pointer-events-none absolute -left-40 top-10 h-[500px] w-[500px] rounded-full blur-[120px]"
        style={{ background: "oklch(0.63 0.22 275 / 0.06)" }} />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-[500px] w-[500px] rounded-full blur-[100px]"
        style={{ background: "oklch(0.70 0.18 162 / 0.06)" }} />

      <div className="absolute top-6 left-6">
        <a
          href="/"
          className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Home
        </a>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md rounded-2xl border border-primary/10 bg-card/40 p-6 shadow-2xl backdrop-blur-md sm:p-8"
        style={{
          boxShadow: "0 20px 50px oklch(0.63 0.22 275 / 0.12)",
        }}
      >
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-foreground">
            Owner Dashboard
          </h1>
          <p className="mt-1 font-mono text-xs text-muted-foreground uppercase tracking-widest">
            Portfolio Analytics Panel
          </p>
        </div>

        {/* Auth Tab Toggles */}
        <div className="mt-8 flex rounded-full bg-background/60 p-1 border border-border">
          <button
            onClick={() => { setTab("passcode"); setMessage(null); }}
            className={`flex-1 rounded-full py-2 font-mono text-[10px] uppercase tracking-widest transition-all ${
              tab === "passcode"
                ? "bg-primary text-primary-foreground shadow"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Passcode
          </button>
          <button
            onClick={() => { setTab("supabase"); setMessage(null); }}
            className={`flex-1 rounded-full py-2 font-mono text-[10px] uppercase tracking-widest transition-all ${
              tab === "supabase"
                ? "bg-primary text-primary-foreground shadow"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Supabase Account
          </button>
        </div>

        {/* Tab content */}
        {tab === "passcode" ? (
          <form onSubmit={handlePasscodeSubmit} className="mt-6 space-y-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="passcode" className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
                Enter Admin Passcode
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-muted-foreground/50">
                  <KeyRound className="h-4 w-4" />
                </span>
                <input
                  id="passcode"
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-border bg-card/60 py-3 pl-10 pr-4 font-mono text-sm text-foreground placeholder:text-muted-foreground/30 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={verifyingPasscode}
              className="group relative flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 font-mono text-xs uppercase tracking-widest text-primary-foreground shadow-md transition hover:shadow-lg disabled:opacity-60"
            >
              {verifyingPasscode ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Lock className="h-4 w-4" />
              )}
              {verifyingPasscode ? "Verifying..." : "Unlock Dashboard"}
            </button>
            <p className="text-center font-mono text-[9px] text-muted-foreground/60 leading-normal">
              Passcode verification matches the `ADMIN_PASSWORD` variable in the portfolio `.env` settings.
            </p>
          </form>
        ) : (
          <form onSubmit={handleSupabaseSubmit} className="mt-6 space-y-4">
            {message && (
              <div
                className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs ${
                  message.type === "success"
                    ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-400"
                    : "border-destructive/20 bg-destructive/5 text-destructive"
                }`}
              >
                {message.type === "success" ? (
                  <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                )}
                <span>{message.text}</span>
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label htmlFor="email" className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-muted-foreground/50">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="aniketjadhav09607@gmail.com"
                  className="w-full rounded-xl border border-border bg-card/60 py-3 pl-10 pr-4 font-mono text-sm text-foreground placeholder:text-muted-foreground/30 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="password" className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
                Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-muted-foreground/50">
                  <Lock className="h-4 w-4" />
                </span>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-border bg-card/60 py-3 pl-10 pr-4 font-mono text-sm text-foreground placeholder:text-muted-foreground/30 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            <div className="grid gap-2 grid-cols-2">
              <button
                type="button"
                onClick={triggerMagicLink}
                disabled={loading}
                className="inline-flex items-center justify-center rounded-xl border border-border bg-transparent py-3 font-mono text-[9px] uppercase tracking-widest text-muted-foreground transition hover:border-primary/30 hover:text-foreground disabled:opacity-60"
              >
                Send Magic Link
              </button>
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary py-3 font-mono text-[9px] uppercase tracking-widest text-primary-foreground shadow-md transition hover:shadow-lg disabled:opacity-60"
              >
                {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null}
                Sign In
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
