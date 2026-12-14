"use client";

import { Check } from "lucide-react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { errorMessage, Field } from "@/components/contact/FormField";
import { Button } from "@/components/system/Button";
import { VoltyPose } from "@/components/volty/VoltyPose";
import { REGISTRATION_FIELDS, REGISTRATION_STEPS, validateFields } from "@/lib/contact";
import { cn } from "@/lib/utils";

/**
 * System registration in three steps (after the stepped warranty registration
 * on microtek.in). Each step is validated before the next; the last one posts
 * to /api/contact with intent "registration", so it reaches the same mailbox as
 * support requests. A numbered step list shows progress; steps already done can
 * be revisited.
 */

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; code: string };

const ID_PREFIX = "reg";

function initial(): Record<string, string> {
  const values: Record<string, string> = {};
  for (const f of REGISTRATION_FIELDS) {
    values[f.name] = f.type === "select" && f.options && f.required ? f.options[0] : "";
  }
  return values;
}

export function WarrantyRegistration() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Record<string, string>>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [honeypot, setHoneypot] = useState("");
  const focusId = useRef<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (focusId.current) {
      document.getElementById(focusId.current)?.focus();
      focusId.current = null;
    } else if (moved.current) {
      headingRef.current?.focus();
      moved.current = false;
    }
  });

  const current = REGISTRATION_STEPS[step];
  const last = step === REGISTRATION_STEPS.length - 1;

  const update = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) {
      setErrors((e) => Object.fromEntries(Object.entries(e).filter(([k]) => k !== name)));
    }
  };

  const showErrors = (errs: Record<string, string>) => {
    setErrors(errs);
    const stepWithError = REGISTRATION_STEPS.findIndex((s) => s.fields.some((f) => errs[f.name]));
    if (stepWithError >= 0) {
      setStep(stepWithError);
      const first = REGISTRATION_STEPS[stepWithError].fields.find((f) => errs[f.name]);
      focusId.current = first ? `${ID_PREFIX}-${first.name}` : null;
    }
  };

  const goTo = (i: number) => {
    setStep(i);
    moved.current = true;
  };

  const send = async () => {
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ intent: "registration", values, website: honeypot }),
      });
      if (res.ok) {
        setStatus({ kind: "sent" });
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string; fields?: Record<string, string> };
      if (data.fields) {
        showErrors(data.fields);
      }
      setStatus({ kind: "error", code: data.error ?? "send_failed" });
    } catch {
      setStatus({ kind: "error", code: "network" });
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validateFields(current.fields, values);
    if (Object.keys(errs).length > 0) {
      showErrors(errs);
      return;
    }
    if (last) {
      send();
    } else {
      goTo(step + 1);
    }
  };

  if (status.kind === "sent") {
    return (
      <div role="status" className="py-6">
        <VoltyPose pose="thumbs-up" displayHeight={160} className="-mt-2 h-32 sm:h-40" />
        <h3 className="mt-5 text-heading-2 text-ink">Thank you, {values.name}</h3>
        <p className="mt-3 text-body text-ink-2">
          Your {values.product} (serial {values.serial}) is with our support team in Noida. We will confirm the registration at {values.email}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby="reg-step-title" className="relative">
      <ol aria-label="Registration steps" className="grid grid-cols-3 gap-2 border-b border-line pb-5">
        {REGISTRATION_STEPS.map((s, i) => {
          const done = i < step;
          const on = i === step;
          const marker = (
            <>
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full border text-small tabular",
                  on && "border-lithon-blue bg-lithon-blue text-white",
                  done && "border-lithon-blue text-lithon-blue",
                  !(on || done) && "border-line-strong text-ink-3"
                )}
              >
                {done ? <Check className="h-4 w-4" strokeWidth={2} /> : i + 1}
              </span>
              <span className={cn("text-small", on ? "font-[500] text-ink" : "text-ink-2")}>{s.title}</span>
            </>
          );
          return (
            <li key={s.title} aria-current={on ? "step" : undefined}>
              {done ? (
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  className="flex min-h-11 w-full flex-col items-start gap-1.5 rounded-control text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue sm:flex-row sm:items-center sm:gap-2"
                >
                  {marker}
                  <span className="sr-only">(completed, edit)</span>
                </button>
              ) : (
                <div className="flex min-h-11 flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:gap-2">{marker}</div>
              )}
            </li>
          );
        })}
      </ol>

      <div className="pt-6">
        <h3 id="reg-step-title" ref={headingRef} tabIndex={-1} className="text-heading-3 text-ink focus:outline-none">
          Step {step + 1} of {REGISTRATION_STEPS.length}: {current.title}
        </h3>
        {current.note && <p className="mt-2 text-small text-ink-2">{current.note}</p>}
      </div>

      <div className="grid gap-x-5 gap-y-5 pt-6 sm:grid-cols-2">
        {current.fields.map((f) => (
          <Field key={f.name} field={f} value={values[f.name] ?? ""} error={errors[f.name]} onChange={update} idPrefix={ID_PREFIX} />
        ))}
      </div>

      <div className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="reg-website">Leave this field empty</label>
        <input id="reg-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      {status.kind === "error" && (
        <p role="alert" className="mt-6 rounded-control border border-lithon-red-ink/40 bg-canvas-warm p-4 text-small text-ink">
          {errorMessage(status.code)}
        </p>
      )}

      <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-6">
        {step > 0 ? (
          <Button type="button" variant="tertiary" onClick={() => goTo(step - 1)}>
            Back
          </Button>
        ) : (
          <span />
        )}
        <Button type="submit" loading={status.kind === "sending"} arrow={!last}>
          {last ? "Register system" : "Continue"}
        </Button>
      </div>
    </form>
  );
}
