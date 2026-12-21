"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, Check, Download, X } from "lucide-react";
import Link from "next/link";
import { type FormEvent, type ReactNode, useState } from "react";
import { errorMessage, Field } from "@/components/contact/FormField";
import { Button } from "@/components/system/Button";
import { CATALOGUE_FIELDS, validateFields } from "@/lib/contact";
import type { DocumentRef } from "@/lib/documents";
import { forgetVisitor, maskEmail, readVisitor, saveVisitor, type Visitor, visitorSummary } from "@/lib/visitor";
import { cn } from "@/lib/utils";

/**
 * One dialog for every gated document: the catalogue PDF and each product's
 * datasheets and guides (owner, 5 Dec 2026). The first time, it asks for name,
 * email and phone; after that the details are remembered on this browser
 * (src/lib/visitor.ts) and a request is one click, with "Not you?" to switch.
 *
 * Documents with a PDF on the site (`doc.file`) download at once; a returning
 * visitor gets the file straight away while the lead is sent in the
 * background. Documents without a PDF yet send a request (intent "document")
 * and the team emails the file.
 */

type View = "form" | "confirm" | "done";
type Variant = "primary" | "tertiary" | "link";

const empty = () => Object.fromEntries(CATALOGUE_FIELDS.map((f) => [f.name, ""])) as Record<string, string>;

const primaryTrigger =
  "group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-lithon-red-ink px-6 text-[15px] font-[600] whitespace-nowrap text-white select-none " +
  "transition-[background-color,scale] duration-200 ease-out hover:bg-lithon-red-ink-hover active:scale-[0.96] motion-reduce:active:scale-100 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue";

const submitClass =
  "group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-lithon-red-ink text-[15px] font-[600] text-white transition-colors hover:bg-lithon-red-ink-hover " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue disabled:opacity-60";

const textLink = "rounded-sm text-lithon-blue underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue";

function startDownload(doc: DocumentRef) {
  if (!doc.file) {
    return;
  }
  const a = document.createElement("a");
  a.href = doc.file;
  a.download = doc.fileName ?? "";
  document.body.append(a);
  a.click();
  a.remove();
}

function payload(doc: DocumentRef, details: Record<string, string>, website = "") {
  const isCatalogue = doc.id === "catalogue";
  const values = { name: details.name, email: details.email, phone: details.phone, ...(isCatalogue ? {} : { doc: doc.label }) };
  return JSON.stringify({ intent: isCatalogue ? "catalogue" : "document", values, website });
}

interface Props {
  doc: DocumentRef;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  /** Dialog intro on first use; a default fits datasheets and guides. */
  description?: string;
}

export function DocumentRequest({ doc, children, variant = "tertiary", className, description }: Props) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<View>("form");
  const [saved, setSaved] = useState<Visitor | null>(null);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [problem, setProblem] = useState("");
  const [website, setWebsite] = useState("");
  const [sentTo, setSentTo] = useState("");

  const hasFile = Boolean(doc.file);

  const onTrigger = () => {
    const visitor = readVisitor();
    if (visitor && hasFile) {
      // Returning visitor, file on the site: download now, record the lead quietly.
      startDownload(doc);
      fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: payload(doc, { ...visitor }), keepalive: true }).catch(() => null);
      return;
    }
    setSaved(visitor);
    setValues(visitor ? { ...visitor } : empty());
    setErrors({});
    setProblem("");
    setView(visitor ? "confirm" : "form");
    setOpen(true);
  };

  const notMe = () => {
    forgetVisitor();
    setSaved(null);
    setValues(empty());
    setProblem("");
    setView("form");
  };

  const onChange = (name: string, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) {
      setErrors((e) => ({ ...e, [name]: "" }));
    }
  };

  /** `fromSaved`: one-click request with remembered details, so the email stays masked on screen. */
  const send = async (details: Record<string, string>, fromSaved = false) => {
    setSending(true);
    setProblem("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: payload(doc, details, website) });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: Record<string, string> };
      if (res.ok && data.ok) {
        saveVisitor(details);
        setSentTo(fromSaved ? maskEmail(details.email) : details.email);
        setView("done");
        startDownload(doc);
        return;
      }
      if (data.fields) {
        setErrors(data.fields);
        // Saved details that no longer pass validation: let the visitor correct them.
        setView("form");
      }
      setProblem(errorMessage(data.error ?? "send_failed"));
    } catch {
      setProblem(errorMessage("send_failed"));
    } finally {
      setSending(false);
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateFields(CATALOGUE_FIELDS, values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    send(values);
  };

  const action = hasFile ? "Download PDF" : "Request the PDF";
  const busy = hasFile ? "Preparing your download…" : "Sending your request…";

  let trigger: ReactNode;
  if (variant === "primary") {
    trigger = (
      <button type="button" onClick={onTrigger} className={cn(primaryTrigger, className)}>
        <Download className="h-4 w-4" aria-hidden="true" />
        {children}
      </button>
    );
  } else if (variant === "link") {
    trigger = (
      <button type="button" onClick={onTrigger} className={className}>
        {children}
      </button>
    );
  } else {
    trigger = (
      <Button variant="tertiary" onClick={onTrigger} className={className}>
        {children}
      </Button>
    );
  }

  const problemAlert = problem && (
    <p role="alert" className="mt-4 text-small font-[500] text-lithon-red-ink">
      {problem}
    </p>
  );

  let body: ReactNode;
  if (view === "done") {
    body = (
      <div className="pr-8">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-lithon-blue text-white">
          <Check className="h-5 w-5" aria-hidden="true" />
        </span>
        <Dialog.Title className="mt-5 text-heading-2 text-ink">{hasFile ? "Your download has started" : "Request sent"}</Dialog.Title>
        <Dialog.Description className="mt-2 text-body text-ink-2">
          {hasFile ? (
            <>
              If it doesn&apos;t begin,{" "}
              <a href={doc.file} download={doc.fileName} className={textLink}>
                download the PDF directly
              </a>
              {doc.size ? ` (${doc.size})` : ""}.
            </>
          ) : (
            <>
              Our team will email the {doc.title} to {sentTo}.
            </>
          )}
        </Dialog.Description>
        <Dialog.Close className="mt-8 inline-flex h-12 items-center rounded-full border border-line-strong px-6 text-[15px] font-[600] text-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lithon-blue">
          Close
        </Dialog.Close>
      </div>
    );
  } else if (view === "confirm" && saved) {
    body = (
      <>
        <Dialog.Title className="pr-10 text-heading-2 text-ink">{hasFile ? `Download the ${doc.title}` : `Get the ${doc.title}`}</Dialog.Title>
        <Dialog.Description className="mt-2 text-body text-ink-2">
          {hasFile ? "We'll note the download against your details:" : "We'll email it to you, using the details you gave us before:"}
        </Dialog.Description>
        <p className="mt-5 rounded-control bg-surface px-4 py-3 text-body text-ink">{visitorSummary(saved)}</p>
        {problemAlert}
        <button type="button" disabled={sending} onClick={() => send({ ...saved }, true)} className={cn(submitClass, "mt-6")}>
          {sending ? busy : action}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
        </button>
        <p className="mt-4 text-small text-ink-3">
          Not you?{" "}
          <button type="button" onClick={notMe} className={cn(textLink, "font-[500]")}>
            Use different details
          </button>
        </p>
      </>
    );
  } else {
    body = (
      <>
        <Dialog.Title className="pr-10 text-heading-2 text-ink">{hasFile ? `Download the ${doc.title}` : `Get the ${doc.title}`}</Dialog.Title>
        <Dialog.Description className="mt-2 text-body text-ink-2">
          {description ?? (hasFile ? "Tell us who you are and the download starts straight away." : "Our team sends datasheets and guides by email. Tell us where to send it.")}
        </Dialog.Description>
        <form onSubmit={onSubmit} noValidate className="mt-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {CATALOGUE_FIELDS.map((f) => (
              <Field key={f.name} field={f} value={values[f.name]} error={errors[f.name] || undefined} onChange={onChange} />
            ))}
          </div>
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label>
              Website
              <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </label>
          </div>
          {problemAlert}
          <button type="submit" disabled={sending} className={cn(submitClass, "mt-6")}>
            {sending ? busy : action}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
          </button>
          <p className="mt-4 text-small text-ink-3">
            We remember these details on this device so your next request takes one click. See our{" "}
            <Link href="/privacy-policy" className={textLink}>
              privacy policy
            </Link>{" "}
            for how we handle your details.
          </p>
        </form>
      </>
    );
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      {trigger}
      <Dialog.Portal>
        <Dialog.Overlay className="mobile-sheet-overlay fixed inset-0 z-[80] bg-ink/40 backdrop-blur-[2px]" />
        <Dialog.Content className="modal-pop fixed top-1/2 left-1/2 z-[90] max-h-[calc(100dvh-32px)] w-[calc(100vw-32px)] max-w-[480px] scroll-soft overflow-y-auto rounded-media bg-canvas p-6 shadow-dialog sm:p-8">
          <Dialog.Close
            className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-lithon-blue"
            aria-label="Close"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </Dialog.Close>
          {body}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
