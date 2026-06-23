"use client";

import { useState, useEffect, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Loader2, Send, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { allServices } from "@/lib/services";
import { site } from "@/lib/constants";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "error";

interface FormState {
  name: string;
  phone: string;
  service: string;
  preferred: string;
  message: string;
}

const empty: FormState = {
  name: "",
  phone: "",
  service: "",
  preferred: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(empty);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((c) => c - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  function validate(): boolean {
    const next: Partial<FormState> = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.phone.trim()) {
      next.phone = "Please enter your phone number.";
    } else if (!/^[0-9+\-\s()]{7,}$/.test(form.phone.trim())) {
      next.phone = "Please enter a valid phone number.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (cooldown > 0) return;
    if (!validate()) return;

    setStatus("loading");
    try {
      const payload = new FormData(e.currentTarget);
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: payload,
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setForm(empty);
        setCooldown(60);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className="flex flex-col items-center rounded-3xl bg-white p-10 text-center shadow-card ring-1 ring-clinic-100/60"
        role="status"
        aria-live="polite"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-clinic-100 text-clinic-600">
          <CheckCircle2 size={36} />
        </span>
        <h3 className="mt-5 font-display text-2xl font-bold text-ink">
          Message sent!
        </h3>
        <p className="mt-2 max-w-sm text-ink-soft">
          Thank you for reaching out. Our team will get back to you very soon.
          For anything urgent, message us directly on WhatsApp.
        </p>
        <Button
          onClick={() => setStatus("idle")}
          variant="outline"
          size="md"
          className="mt-6"
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-clinic-100/60 sm:p-8"
      noValidate
    >
      {/* aria-live status for errors */}
      {status === "error" ? (
        <div
          role="alert"
          className="mb-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle size={20} className="mt-0.5 shrink-0" />
          <span>
            Something went wrong sending your message. Please try again, or
            message us directly on WhatsApp.
          </span>
        </div>
      ) : null}

      {/* Hidden Web3Forms fields */}
      <input
        type="hidden"
        name="access_key"
        value={site.web3formsKey}
      />
      <input type="hidden" name="subject" value="New enquiry from smiledistrict.pk" />
      <input type="hidden" name="from_name" value="Smile District Website" />
      <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} tabIndex={-1} autoComplete="off" aria-hidden />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          id="name"
          label="Full name"
          required
          error={errors.name}
        >
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputClass(errors.name)}
            placeholder="e.g. Ahmed Khan"
          />
        </Field>

        <Field id="phone" label="Phone / WhatsApp" required error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className={inputClass(errors.phone)}
            placeholder="e.g. 0300 1234567"
          />
        </Field>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Field id="service" label="Service of interest">
          <select
            id="service"
            name="service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className={inputClass()}
          >
            <option value="">Select a service…</option>
            <optgroup label="Dental">
              {allServices
                .filter((s) => s.category === "dental")
                .map((s) => (
                  <option key={s.slug} value={s.name}>
                    {s.name}
                  </option>
                ))}
            </optgroup>
            <optgroup label="Aesthetic">
              {allServices
                .filter((s) => s.category === "aesthetic")
                .map((s) => (
                  <option key={s.slug} value={s.name}>
                    {s.name}
                  </option>
                ))}
            </optgroup>
            <option value="Not sure / Other">Not sure / Other</option>
          </select>
        </Field>

        <Field id="preferred" label="Preferred time (optional)">
          <input
            id="preferred"
            name="preferred_time"
            type="text"
            value={form.preferred}
            onChange={(e) => setForm({ ...form, preferred: e.target.value })}
            className={inputClass()}
            placeholder="e.g. Weekday evenings"
          />
        </Field>
      </div>

      <div className="mt-5">
        <Field id="message" label="Message">
          <textarea
            id="message"
            name="message"
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className={cn(inputClass(), "resize-y")}
            placeholder="Tell us how we can help…"
          />
        </Field>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="mt-6 w-full"
        disabled={status === "loading" || cooldown > 0}
      >
        {status === "loading" ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Sending…
          </>
        ) : cooldown > 0 ? (
          <>
            <Clock size={18} />
            Please wait ({cooldown}s)
          </>
        ) : (
          <>
            <Send size={18} />
            Send Message
          </>
        )}
      </Button>

      <p className="mt-3 text-center text-xs text-ink-muted">
        We respect your privacy. Your details are only used to respond to your
        enquiry.
      </p>
    </form>
  );
}

function inputClass(hasError?: string) {
  return cn(
    "h-12 w-full rounded-xl border bg-cream/40 px-4 text-sm text-ink shadow-sm outline-none transition-colors placeholder:text-ink-muted",
    "focus:border-clinic-400 focus:bg-white focus:ring-2 focus:ring-clinic-200",
    hasError
      ? "border-red-300 focus:border-red-400 focus:ring-red-200"
      : "border-clinic-200"
  );
}

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-sm font-medium text-ink"
      >
        {label}
        {required ? <span className="ml-0.5 text-blush-500">*</span> : null}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
