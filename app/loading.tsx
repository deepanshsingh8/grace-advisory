/**
 * Route-level loading state, shown briefly while the next route streams.
 * Deliberately plain: a thin progress rule under the header and a status
 * message for assistive tech — no spinner, no ornament.
 */
export default function Loading() {
  return (
    <main className="min-h-[60vh]">
      <div role="status" aria-live="polite">
        <div aria-hidden className="h-[2px] w-full overflow-hidden bg-rule-soft">
          <div className="h-full w-1/3 bg-gold motion-safe:animate-[loading-bar_1.4s_ease-in-out_infinite]" />
        </div>
        <span className="sr-only">Loading the requested page.</span>
      </div>
    </main>
  );
}
