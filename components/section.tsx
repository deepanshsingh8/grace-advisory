import { ReactNode } from "react";

/**
 * A numbered section on the document grid: clause number and an optional
 * marginal note on the left, heading and content in the text column.
 *
 *   1            Where are you starting from?
 *   Pick the     ─────────────────────────────
 *   line that    …content…
 *   sounds like
 *   you.
 */
export function DocSection({
  id,
  n,
  note,
  title,
  lede,
  aside,
  className = "",
  children,
}: {
  id?: string;
  /** Clause number shown in the margin. */
  n?: string;
  /** Short marginal note under the number (desktop only — supplementary). */
  note?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  /** Optional element aligned with the heading on the right (e.g. "All insights"). */
  aside?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section id={id} aria-labelledby={headingId} className={"section-pad " + className}>
      <div className="wrap doc-grid">
        <div className="lg:pt-3">
          {n && <p className="t-num text-gold-ink m-0">{n}</p>}
          {note && <p className="t-meta hidden lg:block mt-3 mb-0 max-w-[12rem]">{note}</p>}
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <div>
              <h2 id={headingId} className="t-h2 m-0 max-w-[24ch]">{title}</h2>
              {lede && <p className="t-lede mt-4 mb-0 max-w-[44rem]">{lede}</p>}
            </div>
            {aside}
          </div>
          {children && <div className="mt-10 lg:mt-12">{children}</div>}
        </div>
      </div>
    </section>
  );
}

/**
 * Section header for older sections: label in the margin, heading and lede
 * in the text column. Content that follows spans the full width.
 */
export function SectionHead({
  eyebrow,
  title,
  lede,
  id,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  /** Id for the h2, so the enclosing section can be aria-labelledby it. */
  id?: string;
}) {
  return (
    <div className="doc-grid mb-10 lg:mb-14">
      <p className="t-num m-0 lg:pt-3">{eyebrow}</p>
      <div>
        <h2 id={id} className="t-h2 m-0 max-w-[24ch]">{title}</h2>
        {lede && <p className="t-lede mt-4 mb-0 max-w-[44rem]">{lede}</p>}
      </div>
    </div>
  );
}
