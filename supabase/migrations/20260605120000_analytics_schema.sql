-- Create analytics tables
CREATE TABLE IF NOT EXISTS public.analytics_sessions (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  visitor_id TEXT NOT NULL,
  user_agent TEXT,
  browser_name TEXT,
  browser_version TEXT,
  os_name TEXT,
  os_version TEXT,
  device_type TEXT,
  country TEXT,
  city TEXT,
  referrer TEXT,
  landing_page TEXT,
  is_returning BOOLEAN NOT NULL DEFAULT false,
  session_duration INTEGER NOT NULL DEFAULT 0,
  bounce BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.analytics_page_views (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id UUID NOT NULL REFERENCES public.analytics_sessions(id) ON DELETE CASCADE,
  path TEXT NOT NULL,
  title TEXT,
  referrer TEXT,
  duration INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.analytics_events (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id UUID NOT NULL REFERENCES public.analytics_sessions(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL,
  event_name TEXT NOT NULL,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Indexing for quick dashboard query aggregations
CREATE INDEX IF NOT EXISTS idx_sessions_visitor_id ON public.analytics_sessions(visitor_id);
CREATE INDEX IF NOT EXISTS idx_sessions_created_at ON public.analytics_sessions(created_at);
CREATE INDEX IF NOT EXISTS idx_page_views_session_id ON public.analytics_page_views(session_id);
CREATE INDEX IF NOT EXISTS idx_page_views_path ON public.analytics_page_views(path);
CREATE INDEX IF NOT EXISTS idx_page_views_created_at ON public.analytics_page_views(created_at);
CREATE INDEX IF NOT EXISTS idx_events_session_id ON public.analytics_events(session_id);
CREATE INDEX IF NOT EXISTS idx_events_type_name ON public.analytics_events(event_type, event_name);
CREATE INDEX IF NOT EXISTS idx_events_created_at ON public.analytics_events(created_at);

-- Row Level Security (RLS)
ALTER TABLE public.analytics_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_page_views ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.analytics_events ENABLE ROW LEVEL SECURITY;

-- Grant permissions (server functions use service_role which bypasses RLS, but standard admin might use client-side Auth)
GRANT ALL ON public.analytics_sessions TO service_role;
GRANT ALL ON public.analytics_page_views TO service_role;
GRANT ALL ON public.analytics_events TO service_role;

-- Allow only the admin to view analytics data
CREATE POLICY "Allow admin to select sessions"
  ON public.analytics_sessions
  FOR SELECT
  TO authenticated
  USING (auth.jwt() ->> 'email' = 'aniketjadhav09607@gmail.com');

CREATE POLICY "Allow admin to select page views"
  ON public.analytics_page_views
  FOR SELECT
  TO authenticated
  USING (auth.jwt() ->> 'email' = 'aniketjadhav09607@gmail.com');

CREATE POLICY "Allow admin to select events"
  ON public.analytics_events
  FOR SELECT
  TO authenticated
  USING (auth.jwt() ->> 'email' = 'aniketjadhav09607@gmail.com');

-- Note: Anonymous policies are not needed for analytics tables because 
-- all session, page view, and event writes are handled securely on the server-side
-- via TanStack Start server functions using the supabaseAdmin client (service_role bypass).


