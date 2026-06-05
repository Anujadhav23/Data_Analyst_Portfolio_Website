import { useEffect, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  Users,
  Eye,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
  Clock,
  LogOut,
  ChevronRight,
  TrendingUp,
  Percent,
  Laptop,
  Globe,
  RefreshCw,
} from "lucide-react";
import { getAnalyticsDashboardData } from "@/lib/api/analytics.functions";
import { supabase } from "@/integrations/supabase/client";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Dashboard | Aniket Jadhav Portfolio Analytics" },
    ],
  }),
  component: AdminDashboard,
});

const PIE_COLORS = ["oklch(0.63 0.22 275)", "oklch(0.70 0.18 162)", "oklch(0.78 0.18 72)", "oklch(0.65 0.15 340)"];

function AdminDashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [data, setData] = useState<any>(null);

  const fetchData = async (isSilent = false) => {
    if (!isSilent) setLoading(true);
    else setRefreshing(true);
    
    try {
      const token = localStorage.getItem("portfolio-admin-token") || "";
      const sessionRes = await supabase.auth.getSession();
      const authHeaderToken = sessionRes.data.session?.access_token;
      
      const res = await getAnalyticsDashboardData({
        data: {
          adminToken: token || undefined,
        },
        // TanStack start handles attaching bearer token via auth-attacher middleware,
        // but we explicitly pass adminToken for the passcode fallback.
      });
      
      setData(res);
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to load dashboard data. Session might be expired.");
      // Redirect to login on unauthorized
      if (err.message?.includes("Unauthorized")) {
        handleLogout();
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleLogout = async () => {
    localStorage.removeItem("portfolio-admin-token");
    await supabase.auth.signOut();
    toast.success("Successfully logged out.");
    navigate({ to: "/admin/login" });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest animate-pulse">
            Loading Dashboard Analytics...
          </span>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { kpis, deviceBreakdown, locationBreakdown, topPages, visitorTrends, avgResumeTimeBeforeDownload, recentActivity } = data;

  // Format session duration: mm:ss or hh:mm:ss
  const formatDuration = (secs: number) => {
    if (secs < 60) return `${secs}s`;
    const mins = Math.floor(secs / 60);
    const remainSecs = secs % 60;
    if (mins < 60) return `${mins}m ${remainSecs}s`;
    const hrs = Math.floor(mins / 60);
    const remainMins = mins % 60;
    return `${hrs}h ${remainMins}m`;
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      {/* Glow overlays */}
      <div className="pointer-events-none absolute -left-40 top-10 h-[500px] w-[500px] rounded-full blur-[120px] opacity-30"
        style={{ background: "oklch(0.63 0.22 275 / 0.1)" }} />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-[500px] w-[500px] rounded-full blur-[100px] opacity-30"
        style={{ background: "oklch(0.70 0.18 162 / 0.1)" }} />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-primary/10 bg-background/80 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="font-display text-xl font-bold tracking-tight">
              AJ<span className="text-gradient-primary">.</span>Analytics
            </div>
            <span className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-widest text-primary">
              Live Console
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => fetchData(true)}
              disabled={refreshing}
              className="grid h-9 w-9 place-items-center rounded-xl border border-border bg-card/60 text-muted-foreground transition hover:text-foreground disabled:opacity-55"
              title="Refresh Data"
            >
              <RefreshCw className={`h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
            </button>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 font-mono text-xs uppercase tracking-widest text-muted-foreground transition hover:border-destructive/30 hover:text-destructive"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 mt-10">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Analytics Overview
          </h1>
          <p className="text-sm text-muted-foreground mt-1 font-mono">
            Tracking traffic and engagement over the last 30 days
          </p>
        </div>

        {/* KPI Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Card 1: Visitors */}
          <KPICard
            title="Website Visitors"
            primaryLabel="Total Sessions"
            primaryValue={kpis.totalVisitors}
            secondaryLabel="Unique Visitors"
            secondaryValue={kpis.uniqueVisitors}
            Icon={Users}
          />

          {/* Card 2: Engagement */}
          <KPICard
            title="Visitor Engagement"
            primaryLabel="Avg Duration"
            primaryValue={formatDuration(kpis.avgDuration)}
            secondaryLabel="Bounce Rate"
            secondaryValue={`${kpis.bounceRate}%`}
            Icon={Clock}
            extra={
              <div className="mt-2.5 flex items-center gap-1.5 border-t border-border/40 pt-2 font-mono text-[9px] uppercase text-muted-foreground">
                <Percent className="h-3.5 w-3.5 text-primary" />
                <span>Returning: </span>
                <span className="text-foreground font-semibold">{kpis.returningPercentage}%</span>
              </div>
            }
          />

          {/* Card 3: Resume */}
          <KPICard
            title="Resume Metrics"
            primaryLabel="Views"
            primaryValue={kpis.resumeViews}
            secondaryLabel="Downloads"
            secondaryValue={kpis.resumeDownloads}
            Icon={Download}
            extra={
              <div className="mt-2.5 border-t border-border/40 pt-2 font-mono text-[9px] text-muted-foreground flex flex-col gap-1">
                <div className="flex items-center justify-between uppercase">
                  <span>Conv. Rate:</span>
                  <span className="text-foreground font-semibold">
                    {kpis.resumeViews > 0 ? Math.round((kpis.resumeDownloads / kpis.resumeViews) * 100) : 0}%
                  </span>
                </div>
                <div className="flex items-center justify-between uppercase">
                  <span>Avg read duration:</span>
                  <span className="text-foreground font-semibold">{avgResumeTimeBeforeDownload}s</span>
                </div>
              </div>
            }
          />

          {/* Card 4: Action Clicks */}
          <KPICard
            title="Outbound Actions"
            primaryLabel="Contact Submits"
            primaryValue={kpis.contactFormSubmissions}
            secondaryLabel="Social Clicks"
            secondaryValue={kpis.githubClicks + kpis.linkedinClicks + kpis.emailClicks}
            Icon={Send}
            extra={
              <div className="mt-2.5 border-t border-border/40 pt-2 font-mono text-[9px] text-muted-foreground grid grid-cols-3 gap-1 text-center">
                <div>
                  <div className="flex justify-center mb-0.5"><Github className="h-3 w-3" /></div>
                  <span className="text-foreground font-semibold">{kpis.githubClicks}</span>
                </div>
                <div>
                  <div className="flex justify-center mb-0.5"><Linkedin className="h-3.5 w-3.5" /></div>
                  <span className="text-foreground font-semibold">{kpis.linkedinClicks}</span>
                </div>
                <div>
                  <div className="flex justify-center mb-0.5"><Mail className="h-3.5 w-3.5" /></div>
                  <span className="text-foreground font-semibold">{kpis.emailClicks}</span>
                </div>
              </div>
            }
          />
        </div>

        {/* Charts Row */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Main Visitor Trend Line Chart */}
          <div className="rounded-2xl border border-primary/10 bg-card/30 p-6 backdrop-blur-sm lg:col-span-8">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-display font-semibold text-foreground">Traffic Trend</h3>
                <p className="text-xs text-muted-foreground">Daily visitors and page views</p>
              </div>
              <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-widest">
                <span className="flex items-center gap-1.5 text-primary">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                  Sessions
                </span>
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  Views
                </span>
              </div>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={visitorTrends} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(0.63 0.22 275)" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="oklch(0.63 0.22 275)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(0.70 0.18 162)" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="oklch(0.70 0.18 162)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" opacity={0.3} />
                  <XAxis dataKey="date" stroke="#888888" fontSize={9} tickLine={false} />
                  <YAxis stroke="#888888" fontSize={9} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "rgba(20, 20, 20, 0.9)",
                      borderColor: "rgba(99, 102, 241, 0.15)",
                      borderRadius: "12px",
                      fontSize: "11px",
                      fontFamily: "monospace",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="visitors"
                    name="Sessions"
                    stroke="oklch(0.63 0.22 275)"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorSessions)"
                  />
                  <Area
                    type="monotone"
                    dataKey="views"
                    name="Page Views"
                    stroke="oklch(0.70 0.18 162)"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorViews)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Device Breakdown Pie Chart */}
          <div className="rounded-2xl border border-primary/10 bg-card/30 p-6 backdrop-blur-sm lg:col-span-4">
            <div className="mb-4">
              <h3 className="font-display font-semibold text-foreground">Device Breakdown</h3>
              <p className="text-xs text-muted-foreground">Mobile vs Desktop views</p>
            </div>
            {deviceBreakdown.length > 0 ? (
              <div className="flex flex-col items-center justify-center">
                <div className="h-52 w-full relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={deviceBreakdown}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {deviceBreakdown.map((entry: any, index: number) => (
                          <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(20, 20, 20, 0.9)",
                          borderColor: "rgba(255, 255, 255, 0.1)",
                          borderRadius: "10px",
                          fontSize: "11px",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  {/* Center Icon */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <Laptop className="h-6 w-6 text-muted-foreground" />
                    <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground mt-1">Platform</span>
                  </div>
                </div>
                {/* Labels legend */}
                <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1">
                  {deviceBreakdown.map((d: any, i: number) => (
                    <div key={d.name} className="flex items-center gap-1.5 font-mono text-[10px] uppercase">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: PIE_COLORS[i % PIE_COLORS.length] }} />
                      <span className="text-muted-foreground">{d.name}:</span>
                      <span className="font-semibold text-foreground">{d.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex h-52 items-center justify-center text-xs text-muted-foreground">
                No device data available
              </div>
            )}
          </div>
        </div>

        {/* Third Row: Geolocation & Top Pages */}
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {/* Top Visited Pages */}
          <div className="rounded-2xl border border-primary/10 bg-card/30 p-6 backdrop-blur-sm flex flex-col h-[400px]">
            <div className="mb-4">
              <h3 className="font-display font-semibold text-foreground">Top Visited Pages</h3>
              <p className="text-xs text-muted-foreground">Most active routes on your portfolio</p>
            </div>
            <div className="flex-1 overflow-y-auto pr-1">
              {topPages.length > 0 ? (
                <div className="divide-y divide-border/30">
                  {topPages.map((page: any, i: number) => (
                    <div key={page.path} className="flex items-center justify-between py-3 font-mono text-xs">
                      <div className="flex items-center gap-2.5 min-w-0 pr-4">
                        <span className="text-primary font-bold">{String(i + 1).padStart(2, "0")}</span>
                        <div className="truncate">
                          <span className="text-foreground hover:underline block truncate font-medium">{page.path}</span>
                          <span className="text-[10px] text-muted-foreground truncate block">{page.title}</span>
                        </div>
                      </div>
                      <span className="rounded bg-card/80 border border-border px-2 py-0.5 font-semibold text-foreground shadow-sm whitespace-nowrap">
                        {page.count} views
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                  No page view data available
                </div>
              )}
            </div>
          </div>

          {/* Location Breakdown */}
          <div className="rounded-2xl border border-primary/10 bg-card/30 p-6 backdrop-blur-sm flex flex-col h-[400px]">
            <div className="mb-4">
              <h3 className="font-display font-semibold text-foreground">Visitor Locations</h3>
              <p className="text-xs text-muted-foreground">Geographic distribution of visitors</p>
            </div>
            <div className="flex-1 overflow-y-auto pr-1">
              {locationBreakdown.length > 0 ? (
                <div className="space-y-4">
                  {locationBreakdown.map((loc: any) => {
                    const pct = Math.round((loc.value / kpis.totalVisitors) * 100);
                    return (
                      <div key={loc.name} className="space-y-1.5 font-mono text-xs">
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-1.5 font-medium text-foreground">
                            <Globe className="h-3.5 w-3.5 text-primary" />
                            {loc.name}
                          </span>
                          <span className="text-muted-foreground">
                            {loc.value} sessions ({pct}%)
                          </span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-background overflow-hidden border border-border/35">
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{
                              width: `${pct}%`,
                              background: "linear-gradient(to right, oklch(0.63 0.22 275), oklch(0.70 0.18 162))",
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                  No location data available
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Fourth Row: Recent Activity Log */}
        <div className="mt-8 rounded-2xl border border-primary/10 bg-card/30 p-6 backdrop-blur-sm">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h3 className="font-display font-semibold text-foreground">Recent Activity Logs</h3>
              <p className="text-xs text-muted-foreground">Real-time interactions on the portfolio</p>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
              Showing last {recentActivity.length} events
            </span>
          </div>

          <div className="max-h-[500px] overflow-y-auto pr-2 divide-y divide-border/30">
            {recentActivity.length > 0 ? (
              recentActivity.map((log: any) => (
                <div key={log.id} className="py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-2.5">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="h-2 w-2 rounded-full bg-primary mt-2 shrink-0 animate-pulse" />
                    <div>
                      <div className="text-xs font-medium text-foreground flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-[10px] text-muted-foreground bg-background px-1.5 py-0.5 rounded border border-border">
                          {log.eventType.toUpperCase()}
                        </span>
                        <span className="text-primary font-mono">{log.eventName}</span>
                        <span className="text-muted-foreground font-normal">from {log.location}</span>
                      </div>
                      
                      {/* Event details metadata */}
                      <EventMetadata eventName={log.eventName} metadata={log.metadata} />
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 text-[10px] text-muted-foreground font-mono shrink-0 md:text-right">
                    <span className="whitespace-nowrap">{log.device}</span>
                    <span className="h-1 w-1 rounded-full bg-border" />
                    <span className="whitespace-nowrap">{new Date(log.timestamp).toLocaleTimeString()} · {new Date(log.timestamp).toLocaleDateString()}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex h-32 items-center justify-center text-xs text-muted-foreground">
                No recent activity recorded
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

// Sub-component for KPI Cards
function KPICard({ title, primaryLabel, primaryValue, secondaryLabel, secondaryValue, Icon, extra }: any) {
  return (
    <div
      className="relative rounded-2xl border border-primary/10 bg-card/40 p-5 backdrop-blur-sm"
      style={{
        boxShadow: "0 4px 15px oklch(0.63 0.22 275 / 0.05)",
      }}
    >
      <div className="flex items-center justify-between">
        <h4 className="font-display text-xs font-semibold text-foreground/80">{title}</h4>
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <div className="mt-4 space-y-1">
        <div>
          <div className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">{primaryLabel}</div>
          <div className="text-2xl font-bold tracking-tight text-foreground">{primaryValue}</div>
        </div>
        <div className="pt-1">
          <span className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">{secondaryLabel}: </span>
          <span className="font-mono text-sm font-semibold text-primary">{secondaryValue}</span>
        </div>
      </div>
      {extra}
    </div>
  );
}

// Sub-component to format metadata descriptions
function EventMetadata({ eventName, metadata }: { eventName: string; metadata: any }) {
  if (!metadata || Object.keys(metadata).length === 0) return null;
  
  return (
    <div className="mt-1 font-mono text-[10px] text-muted-foreground bg-card/65 px-2.5 py-1.5 rounded-lg border border-border/40 inline-block max-w-full truncate">
      {eventName === "page_view" ? (
        <span>Viewed page: <span className="text-foreground">{metadata.page_path}</span></span>
      ) : eventName === "resume_download" ? (
        <span>Spent <span className="text-emerald-400 font-semibold">{metadata.durationBeforeDownload}s</span> reading before download.</span>
      ) : eventName === "contact_form_submit" ? (
        <span>Contact form submission: Subject "<span className="text-foreground">{metadata.subject || "N/A"}</span>" by <span className="text-foreground">{metadata.name}</span></span>
      ) : metadata.linkUrl ? (
        <span>Clicked link: <a href={metadata.linkUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{metadata.linkUrl}</a></span>
      ) : (
        <span>Meta: <span className="text-foreground">{JSON.stringify(metadata)}</span></span>
      )}
    </div>
  );
}
