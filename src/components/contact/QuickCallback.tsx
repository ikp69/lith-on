"use client";

import { CheckCircle2 } from "lucide-react";
import { type FormEvent, useState } from "react";
import { errorMessage, Field } from "@/components/contact/FormField";
import { Button } from "@/components/system/Button";
import { CALLBACK_FIELDS, validateFields } from "@/lib/contact";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; code: string };

/**
 * Contact page shortcut (29 Nov 2026): name and phone, one button, for
 * visitors who would rather talk than fill in the full request (mostly on
 * phones, where it sits above the four-step form). Posts intent "callback"
 * to /api/contact with the same validation, honeypot and rate limit. No
 * response time is promised (owner decision: no response-time commitments).
 */
export function QuickCallback() {
  const [values, setValues] = useState<Record<string, string>>({ name: "", phone: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const onChange = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) {
      setErrors((e) => ({ ...e, [name]: "" }));
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validateFields(CALLBACK_FIELDS, values);
    if (Object.values(errs).some(Boolean)) {
      setErrors(errs);
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ intent: "callback", values, website: honeypot }),
      });
      if (res.ok) {
        setStatus({ kind: "sent" });
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string; fields?: Record<string, string> };
      if (data.fields) {
        setErrors(data.fields);
      }
      setStatus({ kind: "error", code: data.error ?? "send_failed" });
    } catch {
      setStatus({ kind: "error", code: "network" });
    }
  };

  if (status.kind === "sent") {
    return (
      <div role="status" className="mt-8 flex items-start gap-3 border-t border-line pt-6">
        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-lithon-blue" aria-hidden="true" />
        <p className="text-body text-ink-2">
          Thank you, {values.name.split(" ")[0]}. An engineer from our Noida team will call you on {values.phone}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby="callback-title" className="mt-8 border-t border-line pt-6">
      <h2 id="callback-title" className="text-heading-3 text-ink">
        Rather talk? We will call you
      </h2>
      <p className="mt-1 text-small text-ink-2">Leave your name and number and an engineer will call you back.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {CALLBACK_FIELDS.map((f) => (
          <Field key={f.name} idPrefix="cb" field={f} value={values[f.name] ?? ""} error={errors[f.name] || undefined} onChange={onChange} />
        ))}
      </div>
      {/* Honeypot: hidden from people, filled only by bots */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="cb-website">Leave this field empty</label>
        <input id="cb-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>
      {status.kind === "error" && (
        <p role="alert" className="mt-4 text-small text-lithon-red-ink">
          {errorMessage(status.code)}
        </p>
      )}
      <div className="mt-5">
        <Button type="submit" variant="secondary" loading={status.kind === "sending"}>
          Call me back
        </Button>
      </div>
    </form>
  );
}
