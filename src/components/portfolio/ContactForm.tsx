import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, Send } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";
import { triggerCustomEvent } from "@/lib/analytics-tracker";

const Schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  subject: z.string().trim().max(200).optional(),
  message: z.string().trim().min(1, "Message is required").max(500, "Max 500 characters"),
});

type FormState = { name: string; email: string; subject: string; message: string };
const EMPTY: FormState = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);

  const update = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Schema.safeParse(form);
    if (!parsed.success) {
      const map: typeof errors = {};
      parsed.error.issues.forEach((i) => {
        const key = i.path[0] as keyof FormState;
        if (!map[key]) map[key] = i.message;
      });
      setErrors(map);
      return;
    }

    setSubmitting(true);
    try {
      // 1. Log in Supabase database as a backup log
      try {
        await supabase.from("contact_messages").insert({
          name: parsed.data.name,
          email: parsed.data.email,
          subject: parsed.data.subject || null,
          message: parsed.data.message,
        });
      } catch (dbErr) {
        console.warn("Supabase log failed, sending email directly:", dbErr);
      }

      // 2. Send email notification via FormSubmit.co
      const response = await fetch("https://formsubmit.co/ajax/aniketjadhav09607@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          Name: parsed.data.name,
          Email: parsed.data.email,
          Subject: parsed.data.subject || "Portfolio Contact Form Message",
          Message: parsed.data.message,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send email via FormSubmit");
      }

      // Track contact form submission event
      triggerCustomEvent("contact_form_submit", "form_submit", {
        name: parsed.data.name,
        email: parsed.data.email,
        subject: parsed.data.subject || null,
        message: parsed.data.message,
        sourcePage: window.location.pathname,
      }).catch(console.error);

      toast.success("Message sent! Check your inbox to activate if this is the first run. ✓");
      setForm(EMPTY);
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please click the Email link above to send directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase =
    "w-full rounded-xl border bg-card/50 px-4 py-3.5 font-mono text-sm text-foreground placeholder:text-muted-foreground/50 backdrop-blur-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/40";

  return (
    <motion.form
      onSubmit={onSubmit}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="mt-2 grid gap-4 rounded-2xl border border-primary/10 bg-card/40 p-6 text-left backdrop-blur-sm sm:p-8"
      aria-label="Contact form"
      noValidate
    >
      <div className="mb-2">
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Or send a direct message</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Name *" error={errors.name}>
          <input id="name" type="text" autoComplete="name" maxLength={100} value={form.name} onChange={update("name")}
            placeholder="Your name"
            className={cn(inputBase, errors.name ? "border-destructive" : "border-border focus:border-primary/50")} />
        </Field>
        <Field id="email" label="Email *" error={errors.email}>
          <input id="email" type="email" autoComplete="email" maxLength={255} value={form.email} onChange={update("email")}
            placeholder="you@example.com"
            className={cn(inputBase, errors.email ? "border-destructive" : "border-border focus:border-primary/50")} />
        </Field>
      </div>
      <Field id="subject" label="Subject" error={errors.subject}>
        <input id="subject" type="text" maxLength={200} value={form.subject} onChange={update("subject")}
          placeholder="e.g. Hiring opportunity"
          className={cn(inputBase, "border-border focus:border-primary/50")} />
      </Field>
      <Field id="message" label="Message *" error={errors.message} hint={`${form.message.length}/500`}>
        <textarea id="message" rows={5} maxLength={500} value={form.message} onChange={update("message")}
          placeholder="Tell me what you're working on..."
          className={cn(inputBase, "resize-y", errors.message ? "border-destructive" : "border-border focus:border-primary/50")} />
      </Field>

      <button
        type="submit"
        disabled={submitting}
        className="group relative mt-2 inline-flex items-center justify-center gap-2 overflow-hidden self-start rounded-full bg-primary px-7 py-3.5 font-mono text-sm uppercase tracking-widest text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
        {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {submitting ? "Sending…" : "Send Message"}
      </button>
    </motion.form>
  );
}

function Field({ id, label, error, hint, children }: {
  id: string; label: string; error?: string; hint?: string; children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
          {label}
        </label>
        {hint && <span className="font-mono text-[10px] text-muted-foreground">{hint}</span>}
      </div>
      {children}
      {error && <span role="alert" className="font-mono text-[11px] text-destructive">{error}</span>}
    </div>
  );
}