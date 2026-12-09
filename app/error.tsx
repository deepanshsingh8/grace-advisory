"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ArrowRight } from "@/components/icons";

/**
 * Brand-coherent error boundary. Required to be a client component per Next.js.
 * Logs the error to the console (and to a future Sentry/Vercel Logs sink).
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surfaces in Vercel Logs. Replace with Sentry / OpenTelemetry later.
    // eslint-disable-next-line no-console
    console.error("[error-boundary]", error);
  }, [error]);

  return (
    <main className="section-pad-lg">
      <div className="wrap doc-grid">
        <p className="t-num text-gold-ink m-0 lg:pt-4">Error</p>
        <div className="max-w-[44rem]">
          <h1 className="t-h1 m-0">
            Something went <span className="hl">briefly sideways.</span>
          </h1>
          <p className="t-lede mt-6 mb-0">
            An unexpected error stopped the page from loading. Please try again — or get in touch and we&rsquo;ll sort it out.
          </p>

          {error.digest && (
            <p className="t-meta mt-6 mb-0">
              Reference: <span className="font-mono text-ink-2">{error.digest}</span>
            </p>
          )}

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <button type="button" onClick={reset} className="btn btn-primary">
              Try again
              <ArrowRight className="arrow" />
            </button>
            <Link href="/" className="btn-ghost">Back to home</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
