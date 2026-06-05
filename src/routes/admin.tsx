import { useEffect, useState } from "react";
import { createFileRoute, Outlet, useNavigate } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { verifyAdminPasscode } from "@/lib/api/analytics.functions";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  const navigate = useNavigate();
  const [checking, setChecking] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  // If we are on the login page, render it directly without layout redirection checks
  const pathname = typeof window !== "undefined" ? window.location.pathname : "";
  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (isLoginPage) return;

    async function checkAuth() {
      // 1. Check passcode token
      const token = localStorage.getItem("portfolio-admin-token");
      if (token) {
        try {
          const { success } = await verifyAdminPasscode({ data: { passcode: token } });
          if (success) {
            setAuthorized(true);
            setChecking(false);
            return;
          }
        } catch (err) {
          console.error("Passcode check error:", err);
        }
      }

      // 2. Check Supabase session
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user?.email === "aniketjadhav09607@gmail.com") {
          setAuthorized(true);
          setChecking(false);
          return;
        }
      } catch (err) {
        console.error("Supabase auth check error:", err);
      }

      // Neither method is authorized
      setAuthorized(false);
      setChecking(false);
      navigate({ to: "/admin/login", replace: true });
    }

    checkAuth();
  }, [navigate, isLoginPage]);

  if (isLoginPage) {
    return <Outlet />;
  }

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
            Checking Authorization...
          </span>
        </div>
      </div>
    );
  }

  return authorized ? <Outlet /> : null;
}

