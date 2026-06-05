import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

// Dynamic database client resolver to prevent bundling server-only code in client build
async function getDb() {
  const hasServiceKey = typeof process !== "undefined" && process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (hasServiceKey) {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    return supabaseAdmin;
  }
  return supabase;
}

// Lightweight inline user-agent parser to avoid external dependencies
function parseUA(ua: string | null) {
  if (!ua) {
    return {
      browser: "Unknown",
      browserVersion: "Unknown",
      os: "Unknown",
      osVersion: "Unknown",
      device: "desktop",
    };
  }
  let browser = "Unknown";
  let browserVersion = "Unknown";
  let os = "Unknown";
  let osVersion = "Unknown";
  let device = "desktop";

  // Device detection
  if (/mobile/i.test(ua)) device = "mobile";
  else if (/tablet|ipad|playbook|silk/i.test(ua)) device = "tablet";
  else if (/macintosh|windows|linux/i.test(ua) && !/mobile/i.test(ua)) device = "desktop";

  // OS detection
  if (/windows/i.test(ua)) {
    os = "Windows";
    const match = ua.match(/Windows NT ([\d._]+)/);
    if (match) osVersion = match[1];
  } else if (/macintosh|mac os x/i.test(ua)) {
    os = "macOS";
    const match = ua.match(/Mac OS X ([\d._]+)/);
    if (match) osVersion = match[1].replace(/_/g, ".");
  } else if (/android/i.test(ua)) {
    os = "Android";
    const match = ua.match(/Android ([\d._]+)/);
    if (match) osVersion = match[1];
  } else if (/iphone|ipad|ipod/i.test(ua)) {
    os = "iOS";
    const match = ua.match(/OS ([\d._]+)/);
    if (match) osVersion = match[1].replace(/_/g, ".");
  } else if (/linux/i.test(ua)) {
    os = "Linux";
  }

  // Browser detection
  if (/chrome|crios/i.test(ua) && !/edge|edg/i.test(ua) && !/opr|opera/i.test(ua)) {
    browser = "Chrome";
    const match = ua.match(/(?:chrome|crios)\/([\d.]+)/i);
    if (match) browserVersion = match[1];
  } else if (/safari/i.test(ua) && !/chrome|crios/i.test(ua)) {
    browser = "Safari";
    const match = ua.match(/version\/([\d.]+)/i);
    if (match) browserVersion = match[1];
  } else if (/firefox|fxios/i.test(ua)) {
    browser = "Firefox";
    const match = ua.match(/(?:firefox|fxios)\/([\d.]+)/i);
    if (match) browserVersion = match[1];
  } else if (/edge|edg/i.test(ua)) {
    browser = "Edge";
    const match = ua.match(/(?:edge|edg)\/([\d.]+)/i);
    if (match) browserVersion = match[1];
  } else if (/opr|opera/i.test(ua)) {
    browser = "Opera";
  }

  return { browser, browserVersion, os, osVersion, device };
}

// Extract country & city from headers (Vercel, Netlify, Cloudflare, or proxies)
function getGeoData(req: Request | null) {
  if (!req?.headers) {
    return { country: "Local/Unknown", city: "Local/Unknown" };
  }

  // Vercel
  const vercelCountry = req.headers.get("x-vercel-ip-country");
  const vercelCity = req.headers.get("x-vercel-ip-city");

  // Netlify
  const netlifyCountry = req.headers.get("x-country-code");
  const netlifyCity = req.headers.get("x-city");

  // Cloudflare
  const cfCountry = req.headers.get("cf-ipcountry");

  let country = vercelCountry || netlifyCountry || cfCountry || "Local/Unknown";
  let city = vercelCity || netlifyCity || "Local/Unknown";

  try {
    if (city !== "Local/Unknown") {
      city = decodeURIComponent(city);
    }
  } catch {
    // Ignore decode error
  }

  if (country === "IN") country = "India";
  else if (country === "US") country = "United States";
  else if (country === "GB") country = "United Kingdom";
  else if (country === "CA") country = "Canada";
  else if (country === "AU") country = "Australia";

  return { country, city };
}

// Server email notifier
async function sendEmailNotification(subject: string, html: string) {
  const RESEND_API_KEY = process.env.RESEND_API_KEY;
  if (!RESEND_API_KEY) {
    console.info(`[Email Notification Server Fallback] RESEND_API_KEY not configured. Subject: ${subject}`);
    console.info(`[Body]: ${html.replace(/<[^>]*>/g, " ")}`);
    return;
  }

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio Analytics <onboarding@resend.dev>",
        to: "aniketjadhav09607@gmail.com",
        subject,
        html,
      }),
    });
    console.info(`[Email Notification Success] Sent email: ${subject}`);
  } catch (err) {
    console.error("[Email Notification Error] Failed to send email via Resend:", err);
  }
}

// Helper to verify admin credentials
async function verifyAdminAuth(adminToken?: string) {
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";
  if (adminToken && adminToken === ADMIN_PASSWORD) {
    return true;
  }

  const req = getRequest();
  const authHeader = req?.headers?.get("authorization");
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.replace("Bearer ", "");
    const SUPABASE_URL = process.env.SUPABASE_URL;
    const SUPABASE_PUBLISHABLE_KEY = process.env.SUPABASE_PUBLISHABLE_KEY;

    if (SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY) {
      try {
        const { createClient } = await import("@supabase/supabase-js");
        const client = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
          auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
        });
        const { data: { user } } = await client.auth.getUser(token);
        if (user && user.email === "aniketjadhav09607@gmail.com") {
          return true;
        }
      } catch (err) {
        console.error("[verifyAdminAuth] Error checking Supabase JWT user:", err);
      }
    }
  }

  return false;
}

// ── SERVER FUNCTIONS FOR ANALYTICS ──

export const initializeSession = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      visitorId: z.string(),
      referrer: z.string(),
      landingPage: z.string(),
    })
  )
  .handler(async ({ data }) => {
    const req = getRequest();
    const userAgent = req?.headers?.get("user-agent") || null;
    const { browser, browserVersion, os, osVersion, device } = parseUA(userAgent);
    const { country, city } = getGeoData(req);

    const db = await getDb();

    // Check if this visitor is returning
    const { data: pastSessions } = await db
      .from("analytics_sessions")
      .select("id")
      .eq("visitor_id", data.visitorId)
      .limit(1);

    const isReturning = pastSessions && pastSessions.length > 0;

    const { data: session, error } = await db
      .from("analytics_sessions")
      .insert({
        visitor_id: data.visitorId,
        user_agent: userAgent,
        browser_name: browser,
        browser_version: browserVersion,
        os_name: os,
        os_version: osVersion,
        device_type: device,
        country,
        city,
        referrer: data.referrer || "Direct",
        landing_page: data.landingPage,
        is_returning: isReturning,
        session_duration: 0,
        bounce: true,
      })
      .select("id")
      .single();

    if (error) {
      console.error("[initializeSession] DB insert error:", error);
      throw error;
    }

    return {
      sessionId: session.id,
      isReturning,
    };
  });

export const trackPageView = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      sessionId: z.string(),
      path: z.string(),
      title: z.string().optional(),
      referrer: z.string().optional(),
    })
  )
  .handler(async ({ data }) => {
    const db = await getDb();

    const { data: pv, error } = await db
      .from("analytics_page_views")
      .insert({
        session_id: data.sessionId,
        path: data.path,
        title: data.title || "",
        referrer: data.referrer || "",
        duration: 0,
      })
      .select("id")
      .single();

    if (error) {
      console.error("[trackPageView] DB insert error:", error);
      throw error;
    }

    // If page view count > 1, update session bounce flag to false
    const { count } = await db
      .from("analytics_page_views")
      .select("*", { count: "exact", head: true })
      .eq("session_id", data.sessionId);

    if (count && count > 1) {
      await db
        .from("analytics_sessions")
        .update({ bounce: false })
        .eq("id", data.sessionId);
    }

    return {
      pageViewId: pv.id,
    };
  });

export const pingSession = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      sessionId: z.string(),
      pageViewId: z.string().optional(),
      pageDuration: z.number(),
      sessionDuration: z.number(),
    })
  )
  .handler(async ({ data }) => {
    const db = await getDb();

    if (data.pageViewId) {
      await db
        .from("analytics_page_views")
        .update({ duration: data.pageDuration })
        .eq("id", data.pageViewId);
    }

    const updates: Record<string, any> = {
      session_duration: data.sessionDuration,
      updated_at: new Date().toISOString(),
    };

    if (data.sessionDuration > 10) {
      updates.bounce = false;
    }

    await db
      .from("analytics_sessions")
      .update(updates)
      .eq("id", data.sessionId);

    return { success: true };
  });

export const trackEvent = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      sessionId: z.string(),
      eventType: z.string(),
      eventName: z.string(),
      metadata: z.record(z.any()).optional(),
    })
  )
  .handler(async ({ data }) => {
    const db = await getDb();

    const { error } = await db.from("analytics_events").insert({
      session_id: data.sessionId,
      event_type: data.eventType,
      event_name: data.eventName,
      metadata: data.metadata || {},
    });

    if (error) {
      console.error("[trackEvent] DB insert error:", error);
      throw error;
    }

    await db
      .from("analytics_sessions")
      .update({ bounce: false })
      .eq("id", data.sessionId);

    // Send notifications if needed
    if (data.eventName === "resume_download") {
      const timeSpent = data.metadata?.durationBeforeDownload || 0;
      const pagesSeen = data.metadata?.pagesVisitedCount || 1;

      // Query session details
      const { data: session } = await db
        .from("analytics_sessions")
        .select("*")
        .eq("id", data.sessionId)
        .single();

      const geo = session ? `${session.city}, ${session.country}` : "Unknown Location";
      const browserInfo = session ? `${session.browser_name} on ${session.os_name}` : "Unknown Device";
      const referrer = session ? session.referrer : "Direct";

      await sendEmailNotification(
        "💼 Recruiter Downloaded Resume!",
        `
        <h3>Your resume has been downloaded!</h3>
        <p><strong>Visitor Details:</strong></p>
        <ul>
          <li><strong>Location:</strong> ${geo}</li>
          <li><strong>Device/Browser:</strong> ${browserInfo}</li>
          <li><strong>Referrer:</strong> ${referrer}</li>
          <li><strong>Pages Viewed:</strong> ${pagesSeen}</li>
          <li><strong>Time spent on resume page before download:</strong> ${timeSpent} seconds</li>
        </ul>
        <p>Log in to your admin panel to see complete activity logs.</p>
        `
      );
    } else if (data.eventName === "contact_form_submit") {
      await sendEmailNotification(
        "✉️ New Portfolio Contact Form Submission",
        `
        <h3>You received a new message via your portfolio contact form!</h3>
        <p><strong>Details:</strong></p>
        <ul>
          <li><strong>Name:</strong> ${data.metadata?.name || "N/A"}</li>
          <li><strong>Email:</strong> ${data.metadata?.email || "N/A"}</li>
          <li><strong>Subject:</strong> ${data.metadata?.subject || "No Subject"}</li>
          <li><strong>Source Page:</strong> ${data.metadata?.sourcePage || "/"}</li>
        </ul>
        <p><strong>Message:</strong></p>
        <blockquote style="background: #f4f4f4; padding: 15px; border-left: 5px solid #6366f1;">
          ${data.metadata?.message || ""}
        </blockquote>
        <p>Reply directly to the sender at: <a href="mailto:${data.metadata?.email}">${data.metadata?.email}</a></p>
        `
      );
    }

    return { success: true };
  });

export const verifyAdminPasscode = createServerFn({ method: "POST" })
  .inputValidator(z.object({ passcode: z.string() }))
  .handler(async ({ data }) => {
    const isValid = await verifyAdminAuth(data.passcode);
    return { success: isValid };
  });

export const getAnalyticsDashboardData = createServerFn({ method: "POST" })
  .inputValidator(z.object({ adminToken: z.string().optional() }))
  .handler(async ({ data }) => {
    const isAuth = await verifyAdminAuth(data.adminToken);
    if (!isAuth) {
      throw new Error("Unauthorized: Invalid credentials or session expired.");
    }

    const db = await getDb();

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const dateStr = thirtyDaysAgo.toISOString();

    // Fetch data for the last 30 days
    const [sessionsRes, pageViewsRes, eventsRes] = await Promise.all([
      db.from("analytics_sessions").select("*").gte("created_at", dateStr).order("created_at", { ascending: false }),
      db.from("analytics_page_views").select("*").gte("created_at", dateStr),
      db.from("analytics_events").select("*").gte("created_at", dateStr).order("created_at", { ascending: false }),
    ]);

    const sessions = sessionsRes.data || [];
    const pageViews = pageViewsRes.data || [];
    const events = eventsRes.data || [];

    const totalVisitors = sessions.length;
    const uniqueVisitorIds = new Set(sessions.map((s) => s.visitor_id));
    const uniqueVisitors = uniqueVisitorIds.size;

    const resumeViews = events.filter((e) => e.event_name === "resume_view").length;
    const resumeDownloads = events.filter((e) => e.event_name === "resume_download").length;
    const githubClicks = events.filter((e) => e.event_name === "github").length;
    const linkedinClicks = events.filter((e) => e.event_name === "linkedin").length;
    const emailClicks = events.filter((e) => e.event_name === "email").length;
    const contactFormSubmissions = events.filter((e) => e.event_name === "contact_form_submit").length;

    const avgDuration =
      totalVisitors > 0
        ? Math.round(sessions.reduce((acc, curr) => acc + curr.session_duration, 0) / totalVisitors)
        : 0;

    const bounceCount = sessions.filter((s) => s.bounce).length;
    const bounceRate = totalVisitors > 0 ? Math.round((bounceCount / totalVisitors) * 100) : 0;

    const returningVisitors = sessions.filter((s) => s.is_returning).length;
    const newVisitors = totalVisitors - returningVisitors;

    const devices: Record<string, number> = {};
    const browsers: Record<string, number> = {};
    const locations: Record<string, number> = {};

    sessions.forEach((s) => {
      const dev = s.device_type || "desktop";
      devices[dev] = (devices[dev] || 0) + 1;

      const br = s.browser_name || "Unknown";
      browsers[br] = (browsers[br] || 0) + 1;

      const loc = s.country || "Unknown";
      locations[loc] = (locations[loc] || 0) + 1;
    });

    const pages: Record<string, { count: number; title: string }> = {};
    pageViews.forEach((pv) => {
      if (!pages[pv.path]) {
        pages[pv.path] = { count: 0, title: pv.title || pv.path };
      }
      pages[pv.path].count += 1;
    });
    const topPages = Object.entries(pages)
      .map(([path, data]) => ({ path, count: data.count, title: data.title }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    const trendsMap: Record<string, { sessions: number; pageViews: number; uniques: Set<string> }> = {};
    
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      trendsMap[key] = { sessions: 0, pageViews: 0, uniques: new Set() };
    }

    sessions.forEach((s) => {
      const dateKey = new Date(s.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric" });
      if (trendsMap[dateKey]) {
        trendsMap[dateKey].sessions += 1;
        trendsMap[dateKey].uniques.add(s.visitor_id);
      }
    });

    pageViews.forEach((pv) => {
      const dateKey = new Date(pv.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric" });
      if (trendsMap[dateKey]) {
        trendsMap[dateKey].pageViews += 1;
      }
    });

    const visitorTrends = Object.entries(trendsMap).map(([date, data]) => ({
      date,
      visitors: data.sessions,
      views: data.pageViews,
      unique: data.uniques.size,
    }));

    const resumeDownloadDurations = events
      .filter((e) => e.event_name === "resume_download" && e.metadata?.durationBeforeDownload)
      .map((e) => e.metadata.durationBeforeDownload as number);

    const avgResumeTimeBeforeDownload =
      resumeDownloadDurations.length > 0
        ? Math.round(resumeDownloadDurations.reduce((a, b) => a + b, 0) / resumeDownloadDurations.length)
        : 0;

    const recentActivity = events.slice(0, 50).map((e) => {
      const session = sessions.find((s) => s.id === e.session_id);
      return {
        id: e.id,
        timestamp: e.created_at,
        eventType: e.event_type,
        eventName: e.event_name,
        metadata: e.metadata,
        location: session ? `${session.city}, ${session.country}` : "Unknown Location",
        device: session ? `${session.browser_name} on ${session.os_name}` : "Unknown Device",
      };
    });

    return {
      kpis: {
        totalVisitors,
        uniqueVisitors,
        resumeViews,
        resumeDownloads,
        githubClicks,
        linkedinClicks,
        emailClicks,
        contactFormSubmissions,
        avgDuration,
        bounceRate,
        newPercentage: totalVisitors > 0 ? Math.round((newVisitors / totalVisitors) * 100) : 100,
        returningPercentage: totalVisitors > 0 ? Math.round((returningVisitors / totalVisitors) * 100) : 0,
      },
      deviceBreakdown: Object.entries(devices).map(([name, value]) => ({ name, value })),
      browserBreakdown: Object.entries(browsers).map(([name, value]) => ({ name, value })),
      locationBreakdown: Object.entries(locations).map(([name, value]) => ({ name, value })),
      topPages,
      visitorTrends,
      avgResumeTimeBeforeDownload,
      recentActivity,
    };
  });
