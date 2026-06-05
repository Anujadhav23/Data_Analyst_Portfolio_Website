
CREATE TABLE public.contact_messages (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  CONSTRAINT contact_messages_name_length CHECK (char_length(name) BETWEEN 1 AND 100),
  CONSTRAINT contact_messages_email_length CHECK (char_length(email) BETWEEN 3 AND 255),
  CONSTRAINT contact_messages_subject_length CHECK (subject IS NULL OR char_length(subject) <= 200),
  CONSTRAINT contact_messages_message_length CHECK (char_length(message) BETWEEN 1 AND 2000)
);

GRANT INSERT ON public.contact_messages TO anon;
GRANT INSERT ON public.contact_messages TO authenticated;
GRANT ALL ON public.contact_messages TO service_role;

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a contact message"
  ON public.contact_messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
