import { initializeSession, trackPageView, pingSession, trackEvent } from "./api/analytics.functions";

const CONSENT_KEY = "portfolio-analytics-consent";
const VISITOR_KEY = "portfolio-visitor-id";
const SESSION_KEY = "portfolio-session-id";

// Helper to check consent status
export type ConsentStatus = "accepted" | "declined" | null;

export function getConsentStatus(): ConsentStatus {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(CONSENT_KEY) as ConsentStatus;
}

export function setConsentStatus(status: ConsentStatus) {
  if (typeof window === "undefined") return;
  localStorage.setItem(CONSENT_KEY, status || "");
  
  if (status === "accepted") {
    const sessionVisitorId = sessionStorage.getItem(VISITOR_KEY);
    if (sessionVisitorId) {
      localStorage.setItem(VISITOR_KEY, sessionVisitorId);
    }
    initGA4();
  } else if (status === "declined") {
    localStorage.removeItem(VISITOR_KEY);
    window.location.reload();
  }
}

// Generate a random UUID
function generateUUID(): string {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

// Get or create visitor ID
function getVisitorId(): string {
  if (typeof window === "undefined") return "";
  
  const consent = getConsentStatus();
  
  if (consent === "accepted") {
    let visitorId = localStorage.getItem(VISITOR_KEY);
    if (!visitorId) {
      visitorId = sessionStorage.getItem(VISITOR_KEY) || generateUUID();
      localStorage.setItem(VISITOR_KEY, visitorId);
      sessionStorage.setItem(VISITOR_KEY, visitorId);
    }
    return visitorId;
  }
  
  let visitorId = sessionStorage.getItem(VISITOR_KEY);
  if (!visitorId) {
    visitorId = generateUUID();
    sessionStorage.setItem(VISITOR_KEY, visitorId);
  }
  return visitorId;
}

// State tracking variables
let activeSessionId: string | null = null;
let activePageViewId: string | null = null;
let currentPath: string | null = null;
let pageStartTime = 0;
let sessionStartTime = 0;
let pingInterval: any = null;

// Async loading locks
let hasFailedToInitialize = false;
let isInitializing = false;
let initializationPromise: Promise<void> | null = null;

// Initialize GA4
export function initGA4() {
  const consent = getConsentStatus();
  if (consent !== "accepted") return;

  const GA_MEASUREMENT_ID = "G-PBFG2F0FZE";
  
  if (!document.getElementById("google-tag-manager")) {
    const s1 = document.createElement("script");
    s1.id = "google-tag-manager";
    s1.async = true;
    s1.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.head.appendChild(s1);

    const s2 = document.createElement("script");
    s2.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${GA_MEASUREMENT_ID}', { 'anonymize_ip': true });
      window.gtag = gtag;
    `;
    document.head.appendChild(s2);
  }
}

// Track GA4 events
function trackGA4Event(name: string, params: Record<string, any> = {}) {
  if (typeof window !== "undefined" && (window as any).gtag) {
    (window as any).gtag("event", name, params);
  }
}

// Start tracking session and click listener
export async function startAnalyticsTracking(): Promise<void> {
  if (typeof window === "undefined" || activeSessionId || hasFailedToInitialize) return;

  if (isInitializing) {
    return initializationPromise || Promise.resolve();
  }

  isInitializing = true;

  initializationPromise = (async () => {
    const consent = getConsentStatus();
    if (consent === "accepted") {
      initGA4();
    }

    let sessionId = sessionStorage.getItem(SESSION_KEY);
    if (!sessionId) {
      try {
        const visitorId = getVisitorId();
        const res = await initializeSession({
          data: {
            visitorId,
            referrer: document.referrer || "Direct",
            landingPage: window.location.pathname,
          },
        });
        sessionId = res.sessionId;
        sessionStorage.setItem(SESSION_KEY, sessionId);
        sessionStorage.setItem("portfolio-session-start-time", Date.now().toString());
      } catch (err) {
        console.warn("Failed to initialize analytics session (database tables might not exist yet):", err);
        hasFailedToInitialize = true;
        isInitializing = false;
        return;
      }
    }

    activeSessionId = sessionId;
    
    const savedStartTime = sessionStorage.getItem("portfolio-session-start-time");
    sessionStartTime = savedStartTime ? parseInt(savedStartTime, 10) : Date.now();

    // Trigger initial page view
    await triggerPageView(window.location.pathname, document.title);

    // Periodic ping loop (every 15 seconds)
    if (pingInterval) clearInterval(pingInterval);
    pingInterval = setInterval(sendHeartbeat, 15000);

    // Setup click listeners
    setupLinkClickListener();
    
    isInitializing = false;
  })();

  return initializationPromise;
}

// Trigger page view tracking
export async function triggerPageView(path: string, title?: string): Promise<void> {
  if (typeof window === "undefined" || hasFailedToInitialize) return;

  if (!activeSessionId) {
    if (isInitializing) {
      await initializationPromise;
      if (activeSessionId) {
        await triggerPageView(path, title);
      }
      return;
    }
    // If not initializing, start it
    await startAnalyticsTracking();
    return;
  }

  if (currentPath === path) return;

  // Record time spent on previous page
  if (activePageViewId && pageStartTime > 0) {
    const elapsed = Math.round((Date.now() - pageStartTime) / 1000);
    const sessionElapsed = Math.round((Date.now() - sessionStartTime) / 1000);
    
    pingSession({
      data: {
        sessionId: activeSessionId,
        pageViewId: activePageViewId,
        pageDuration: elapsed,
        sessionDuration: sessionElapsed,
      },
    }).catch(console.error);
  }

  currentPath = path;
  pageStartTime = Date.now();
  activePageViewId = null;

  try {
    const res = await trackPageView({
      data: {
        sessionId: activeSessionId,
        path,
        title: title || document.title,
        referrer: document.referrer || "",
      },
    });
    activePageViewId = res.pageViewId;
    
    trackGA4Event("page_view", {
      page_path: path,
      page_title: title || document.title,
    });
  } catch (err) {
    console.error("Failed to track page view:", err);
  }
}

// Heartbeat ping
async function sendHeartbeat() {
  if (!activeSessionId || hasFailedToInitialize) return;

  const sessionElapsed = Math.round((Date.now() - sessionStartTime) / 1000);
  const pageElapsed = pageStartTime > 0 ? Math.round((Date.now() - pageStartTime) / 1000) : 0;

  try {
    await pingSession({
      data: {
        sessionId: activeSessionId,
        pageViewId: activePageViewId || undefined,
        pageDuration: pageElapsed,
        sessionDuration: sessionElapsed,
      },
    });
  } catch (err) {
    console.error("Failed to send heartbeat ping:", err);
  }
}

// Track explicit events
export async function triggerCustomEvent(eventName: string, eventType = "click", metadata: Record<string, any> = {}) {
  if (hasFailedToInitialize) return;
  
  if (!activeSessionId) {
    if (isInitializing) {
      await initializationPromise;
      if (activeSessionId) {
        await triggerCustomEvent(eventName, eventType, metadata);
      }
    }
    return;
  }

  try {
    await trackEvent({
      data: {
        sessionId: activeSessionId,
        eventType,
        eventName,
        metadata,
      },
    });

    trackGA4Event(eventName, {
      event_category: eventType,
      ...metadata,
    });
  } catch (err) {
    console.error(`Failed to track event ${eventName}:`, err);
  }
}

// Set up global click listener
function setupLinkClickListener() {
  if (typeof window === "undefined") return;

  window.addEventListener("click", (e) => {
    let target = e.target as HTMLElement | null;
    
    while (target && target.tagName !== "A") {
      target = target.parentElement;
    }

    if (!target || target.tagName !== "A") return;

    const href = target.getAttribute("href") || "";
    const text = target.innerText.trim() || target.getAttribute("aria-label") || "";
    
    let eventName = "";
    let eventType = "click";

    if (href.includes("linkedin.com")) {
      eventName = "linkedin";
    } else if (href.includes("github.com")) {
      eventName = "github";
    } else if (href.startsWith("mailto:") || href.includes("mail.google.com")) {
      eventName = "email";
    } else if (href === "#contact" || href.includes("contact")) {
      eventName = "contact_button";
    } else if (href.includes("resume") || href.endsWith(".pdf")) {
      eventName = "resume_link";
    } else if (href.startsWith("http")) {
      eventName = "external_link";
    }

    if (eventName) {
      triggerCustomEvent(eventName, eventType, {
        linkUrl: href,
        linkText: text,
        pagePath: window.location.pathname,
      });
    }
  });
}
