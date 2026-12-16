/**
 * Route-level loading state — a skeleton shaped like the page that is about
 * to arrive (navy hero banner, then a section head and three cards), so the
 * real content takes its place without the layout jumping.
 */
export default function Loading() {
  return (
    <main role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">Loading the requested page.</span>

      {/* Hero banner */}
      <div aria-hidden className="relative overflow-hidden bg-navy-banner banner-rule-top">
        <div
          className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12"
          style={{ paddingBlock: "clamp(72px, 8.5vw, 112px) clamp(40px, 5vw, 64px)" }}
        >
          <div className="skeleton h-3 w-28" />
          <div className="skeleton mt-6 h-[clamp(2.2rem,4.6vw,3.8rem)] w-[min(560px,90%)]" />
          <div className="skeleton mt-3 h-[clamp(2.2rem,4.6vw,3.8rem)] w-[min(380px,64%)]" />
          <div className="skeleton mt-7 h-4 w-[min(620px,95%)]" />
          <div className="skeleton mt-3 h-4 w-[min(460px,70%)]" />
        </div>
      </div>

      {/* Body */}
      <div aria-hidden className="bg-warm-mesh">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12 section-pad">
          <div className="skeleton on-light h-3 w-32" />
          <div className="skeleton on-light mt-5 h-9 w-[min(420px,80%)]" />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[0, 1, 2].map((i) => (
              <div key={i} className="border border-[var(--color-line)] bg-[var(--color-ivory-50)]">
                <div className="skeleton aspect-[16/10]" />
                <div className="p-7 space-y-4">
                  <div className="skeleton on-light h-3 w-24" />
                  <div className="skeleton on-light h-6 w-[85%]" />
                  <div className="skeleton on-light h-4 w-full" />
                  <div className="skeleton on-light h-4 w-[70%]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
