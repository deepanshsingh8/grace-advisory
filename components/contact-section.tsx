"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { track } from "@vercel/analytics";
import { ArrowRight } from "@/components/icons";
import { SITE } from "@/lib/seo";
import { ENQUIRY, isServiceValue, type Option, type OptionGroup } from "@/lib/enquiry";
import { submitContact, type ContactState } from "@/app/actions/contact";

const INITIAL: ContactState = { status: "idle" };

/** Field order — drives "focus the first invalid field" after a failed submit. */
const FIELD_ORDER = ["name", "business", "email", "phone", "service", "message"] as const;

/**
 * Contact section — direct details and "what happens next" on the left,
 * the enquiry form on the right. Uses a Next.js server action so the form
 * works without JS; with JS it gets pending state, inline validation
 * messages and an in-place success notice.
 */
export function ContactSection() {
  const [state, formAction] = useActionState(submitContact, INITIAL);
  const alertRef = useRef<HTMLDivElement>(null);
  const [service, setService] = useState("");

  // Pre-select the service from ?service=… (links from service pages).
  // Read on mount rather than with useSearchParams so the page stays static
  // and the form still renders without JavaScript.
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("service") ?? "";
    if (isServiceValue(fromUrl)) setService(fromUrl);
  }, []);

  // Analytics: one event per successful enquiry.
  useEffect(() => {
    if (state.status === "ok") {
      track("enquiry_submitted", { service: state.service ?? "", path: window.location.pathname });
    }
  }, [state]);

  // After a failed submit, move focus to the first invalid field so keyboard
  // and screen-reader users are taken straight to what needs fixing. If the
  // failure is general (no field errors), focus the error banner instead.
  useEffect(() => {
    if (state.status !== "error") return;
    const firstInvalid = FIELD_ORDER.find((name) => state.errors?.[name]);
    if (firstInvalid) {
      document.getElementById(`field-${firstInvalid}`)?.focus();
    } else {
      alertRef.current?.focus();
    }
  }, [state]);

  return (
    <section id="enquiry" className="section-pad scroll-mt-28">
      <div className="wrap grid gap-14 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
        {/* Form — first in the source so phones and keyboards reach it first;
            on desktop it sits in the right-hand column. */}
        <div className="order-1 lg:order-2 lg:border-l lg:border-rule lg:pl-16">
          <h2 className="t-h2">Tell us about your engagement</h2>
          <p className="t-lede mt-3 max-w-[38rem]">
            A few lines is enough. Fields marked <span aria-hidden className="text-gold-ink">*</span>
            <span className="sr-only">with an asterisk</span> are required.
          </p>

          {state.status === "ok" ? (
            <div className="mt-10"><SuccessNotice message={state.message} /></div>
          ) : (
            <form action={formAction} className="mt-10 space-y-6 max-w-[44rem]" noValidate>
              {/* Honeypot — hidden from sighted users + screen readers */}
              <input
                type="text"
                name="company_website"
                autoComplete="off"
                tabIndex={-1}
                aria-hidden="true"
                className="absolute -left-[9999px] w-px h-px opacity-0 pointer-events-none"
              />

              <div className="grid sm:grid-cols-2 gap-6">
                <Field label="Full name" name="name" autoComplete="name" error={state.errors?.name} required />
                <Field label="Business name" name="business" autoComplete="organization" error={state.errors?.business} />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <Field label="Email" name="email" type="email" autoComplete="email" inputMode="email" error={state.errors?.email} required />
                <Field label="Phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" error={state.errors?.phone} />
              </div>
              <Select
                label="What do you need help with?"
                name="service"
                groups={ENQUIRY.services}
                value={service}
                onChange={setService}
                error={state.errors?.service}
                required
              />
              <div className="grid sm:grid-cols-2 gap-6">
                <Select label="Business model" name="business_model" options={ENQUIRY.businessModels} />
                <Select label="Licence status" name="licence_status" options={ENQUIRY.licenceStatus} />
              </div>
              <Field label="Your message" name="message" textarea autoComplete="off" error={state.errors?.message} required />

              {state.status === "error" && state.message && (
                <div
                  ref={alertRef}
                  role="alert"
                  tabIndex={-1}
                  className="flex items-start gap-3 border-l-[3px] border-gold-ink bg-paper-2 px-4 py-3 text-ink text-[0.95rem]"
                >
                  <WarningIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold-ink" />
                  <span>{state.message}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
                <SubmitButton />
                <p className="t-meta m-0">Replies come from a person on our team, not an autoresponder.</p>
              </div>
            </form>
          )}
        </div>

        {/* Direct details + what happens next (left column on desktop) */}
        <aside aria-labelledby="direct-heading" className="order-2 lg:order-1 lg:pt-1">
          <h2 id="direct-heading" className="t-h3">Prefer to talk?</h2>
          <dl className="mt-6 border-t border-rule">
            <Item label="Phone">
              <a href={`tel:${SITE.phoneTel}`} className="link">{SITE.phone}</a>
            </Item>
            <Item label="Email">
              <a href={`mailto:${SITE.email}`} className="link [overflow-wrap:anywhere]">{SITE.email}</a>
            </Item>
            <Item label="Office">
              {SITE.address.line1}<br />{SITE.address.line2}
            </Item>
            <Item label={SITE.businessIdLabel}>
              <span className="tabular-nums">{SITE.businessId}</span>
            </Item>
          </dl>

          <h2 className="t-h3 mt-12">What happens next</h2>
          <ol className="mt-5 space-y-4 text-[0.98rem] text-ink-2 leading-[1.55]">
            {NEXT_STEPS.map((step, i) => (
              <li key={step} className="grid grid-cols-[1.5rem_1fr] gap-2">
                <span className="t-num" aria-hidden>{i + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}

const NEXT_STEPS = [
  "We read your message and reply personally.",
  "A 30-minute scoping call to understand your business and obligations.",
  "If there’s work to do, a written engagement letter with a fixed fee — before anything begins.",
] as const;

/* ─── Success notice ─────────────────────────────────────────────────────
   role="status" + aria-live announces the confirmation to assistive tech,
   and focus is moved here so keyboard users land on the outcome. */

function SuccessNotice({ message }: { message?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { ref.current?.focus(); }, []);
  return (
    <div
      ref={ref}
      role="status"
      aria-live="polite"
      tabIndex={-1}
      className="border-l-[3px] border-gold bg-paper-2 p-7"
    >
      <h3 className="t-h3 mb-2">Message sent</h3>
      <p className="text-ink-2 m-0 text-[1.05rem] leading-[1.6]">
        {message}
      </p>
    </div>
  );
}

/* ─── Warning glyph (error banner) ──────────────────────────────────────── */

function WarningIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M12 3.5 L21.5 20 H2.5 Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M12 10 V14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="12" cy="16.8" r="0.9" fill="currentColor" />
    </svg>
  );
}

/* ─── Field ──────────────────────────────────────────────────────────── */

function Field({
  label, name, type = "text", required, textarea, error, autoComplete, inputMode,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  error?: string;
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel" | "url" | "numeric" | "decimal" | "search" | "none";
}) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;

  const base =
    "w-full px-3.5 py-3 bg-[#FBFAF6] border text-ink placeholder:text-ink-3 " +
    "focus:outline-none focus:border-navy focus:shadow-[0_0_0_1px_var(--color-navy)] " +
    "transition-[border-color,box-shadow] duration-150 " +
    (error ? "border-gold-ink" : "border-field");

  return (
    <div>
      <label htmlFor={id} className="block">
        <span className="block text-[0.95rem] font-medium text-ink mb-2">
          {label}
          {required && <span className="text-gold-ink ml-0.5" aria-hidden>*</span>}
          {required && <span className="sr-only"> (required)</span>}
        </span>
        {textarea ? (
          <textarea
            id={id}
            name={name}
            required={required}
            rows={5}
            autoComplete={autoComplete}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className={base}
          />
        ) : (
          <input
            autoComplete={autoComplete}
            inputMode={inputMode}
            id={id}
            name={name}
            type={type}
            required={required}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            className={base}
          />
        )}
      </label>
      {error && (
        <p id={errorId} className="mt-2 text-[0.9rem] text-gold-ink">{error}</p>
      )}
    </div>
  );
}

/* ─── Select ─────────────────────────────────────────────────────────── */

function Select({
  label, name, options, groups, value, onChange, error, required,
}: {
  label: string;
  name: string;
  options?: readonly Option[];
  groups?: readonly OptionGroup[];
  /** Controlled value (optional — uncontrolled when omitted). */
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  required?: boolean;
}) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;
  const controlled = value !== undefined;
  return (
    <div>
      <label htmlFor={id} className="block">
        <span className="block text-[0.95rem] font-medium text-ink mb-2">
          {label}
          {required && <span className="text-gold-ink ml-0.5" aria-hidden>*</span>}
          {required && <span className="sr-only"> (required)</span>}
        </span>
        <span className="relative block">
          <select
            id={id}
            name={name}
            required={required}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            {...(controlled
              ? { value, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => onChange?.(e.target.value) }
              : { defaultValue: "" })}
            className={
              "w-full appearance-none pl-3.5 pr-11 py-3 bg-[#FBFAF6] border text-ink " +
              "focus:outline-none focus:border-navy focus:shadow-[0_0_0_1px_var(--color-navy)] " +
              "transition-[border-color,box-shadow] duration-150 " +
              (error ? "border-gold-ink" : "border-field")
            }
          >
            <option value="">{required ? "Please choose…" : "Select (optional)"}</option>
            {options?.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            {groups?.map((g) => (
              <optgroup key={g.label} label={g.label}>
                {g.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </optgroup>
            ))}
          </select>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden
               className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-2">
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </label>
      {error && (
        <p id={errorId} className="mt-2 text-[0.9rem] text-gold-ink">{error}</p>
      )}
    </div>
  );
}

/* ─── Submit ─────────────────────────────────────────────────────────── */

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="btn btn-primary disabled:opacity-60 disabled:cursor-wait"
    >
      {pending ? "Sending…" : "Send message"}
      {!pending && <ArrowRight className="arrow" />}
    </button>
  );
}

/* ─── DL row helper for the contact panel ──────────────────────────── */

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[4.25rem_1fr] gap-3 border-b border-rule py-3.5">
      <dt className="t-meta pt-px">{label}</dt>
      <dd className="m-0 text-ink">{children}</dd>
    </div>
  );
}
