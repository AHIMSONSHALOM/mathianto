import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Section } from "@/components/site-layout";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "Contact — Antony Mathivanan R" },
      {
        name: "description",
        content:
          "Get in touch with Antony Mathivanan R — email, LinkedIn, GitHub or send a message directly.",
      },
    ],
  }),
});

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    const { error } = await supabase.from("contact_messages").insert({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    });
    if (error) {
      setStatus("error");
      return;
    }
    setForm({ name: "", email: "", message: "" });
    setStatus("sent");
  };

  return (
    <Section
      eyebrow="Contact"
      title="Let's connect"
      subtitle="Open to internships, collaborations and full-time opportunities."
    >
      <div className="grid md:grid-cols-5 gap-6">
        <form
          onSubmit={submit}
          className="md:col-span-3 glass rounded-2xl p-6 sm:p-8 shadow-card space-y-4"
        >
          <Field
            label="Name"
            value={form.name}
            onChange={(v) => setForm({ ...form, name: v })}
          />
          <Field
            label="Email"
            type="email"
            value={form.email}
            onChange={(v) => setForm({ ...form, email: v })}
          />
          <div>
            <label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">
              Message
            </label>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="mt-1 w-full px-4 py-3 rounded-xl bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary text-sm resize-none"
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="gradient-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold shadow-elegant hover:shadow-glow hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === "sending" ? "Sending…" : "Send message →"}
          </button>
          {status === "sent" && (
            <p className="text-sm text-primary font-medium">
              Thanks for reaching out! Your message has been sent.
            </p>
          )}
          {status === "error" && (
            <p className="text-sm text-destructive font-medium">
              Something went wrong. Please try again or email directly.
            </p>
          )}
        </form>

        <div className="md:col-span-2 space-y-4">
          <ContactCard
            label="Email"
            value="antonymathivanan@gmail.com"
            href="mailto:antonymathivanan@gmail.com"
            icon="✉"
          />
          <ContactCard
            label="LinkedIn"
            value="antony-mathivanan"
            href="https://www.linkedin.com/in/antony-mathivanan-b1a297319"
            icon="in"
          />
          <ContactCard
            label="GitHub"
            value="github.com/antonymathivanan"
            href="https://github.com/"
            icon="⌥"
          />
          <ContactCard label="Location" value="Tamil Nadu, India" icon="◉" />
        </div>
      </div>
    </Section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">
        {label}
      </label>
      <input
        required
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full px-4 py-3 rounded-xl bg-card border border-border focus:outline-none focus:ring-2 focus:ring-primary text-sm"
      />
    </div>
  );
}

function ContactCard({
  label,
  value,
  href,
  icon,
}: {
  label: string;
  value: string;
  href?: string;
  icon: string;
}) {
  const Inner = (
    <div className="glass rounded-2xl p-5 shadow-card hover:shadow-elegant hover:-translate-y-1 transition-all flex items-center gap-4">
      <div className="w-11 h-11 rounded-xl gradient-primary text-primary-foreground flex items-center justify-center font-bold shadow-elegant shrink-0">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">
          {label}
        </p>
        <p className="font-semibold break-words text-sm">{value}</p>
      </div>
    </div>
  );
  return href ? (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noreferrer"
      className="block"
    >
      {Inner}
    </a>
  ) : (
    Inner
  );
}
