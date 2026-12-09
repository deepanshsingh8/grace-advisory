import { byRegion } from "@/lib/region";

/**
 * The homepage's central image: a real line of law, set the way it appears
 * in the statute, with the key phrase highlighted and Grace's plain-English
 * note beside it. It shows the service ("we work in the text of the rules")
 * rather than describing it.
 *
 * Regulatory copy — quotations must be checked against the current
 * consolidation before publishing (see docs/redesign/PLAN.md §6).
 */
interface Excerpt {
  source: React.ReactNode;
  /** Section number and heading, as printed. */
  sectionNo: string;
  sectionTitle: string;
  lines: { mark?: string; text: React.ReactNode; muted?: boolean; indent?: number }[];
  note: React.ReactNode;
}

const AU: Excerpt = {
  source: (
    <>
      <i>Corporations Act 2001</i> (Cth)
    </>
  ),
  sectionNo: "912A",
  sectionTitle: "General obligations",
  lines: [
    { mark: "(1)", text: "A financial services licensee must:" },
    {
      mark: "(a)",
      indent: 1,
      text: (
        <>
          do all things necessary to ensure that the financial services covered by the licence
          are provided <span className="hl-block">efficiently, honestly and fairly</span>;
        </>
      ),
    },
    { mark: "…", indent: 1, text: "", muted: true },
  ],
  note: (
    <>
      In practice: policies your team actually follows, monitoring that catches problems early,
      and records that show ASIC you did.
    </>
  ),
};

const NZ: Excerpt = {
  source: <>Code of Professional Conduct for Financial Advice Services</>,
  sectionNo: "Standard 1",
  sectionTitle: "Treat clients fairly",
  lines: [
    {
      text: (
        <>
          A person who gives financial advice must <span className="hl-block">treat clients fairly</span>.
        </>
      ),
    },
  ],
  note: (
    <>
      In practice: an advice process your advisers actually follow, outcomes you can evidence,
      and records that stand up when the FMA asks.
    </>
  ),
};

export function AnnotatedExcerpt() {
  const ex = byRegion({ au: AU, nz: NZ });
  return (
    <figure className="m-0" aria-label="An excerpt of the law, with our note on what it means in practice">
      <div className="border border-rule bg-[#FBFAF6] px-6 py-6 sm:px-8 sm:py-7">
        <figcaption className="t-meta pb-4 mb-5 border-b border-rule">{ex.source}</figcaption>
        <p className="m-0 font-serif text-[1.125rem] leading-snug text-ink">
          <span className="font-semibold mr-3 tabular-nums">{ex.sectionNo}</span>
          <span className="font-semibold">{ex.sectionTitle}</span>
        </p>
        <div className="mt-4 flex flex-col gap-2 font-serif text-[1.0625rem] sm:text-[1.125rem] leading-[1.6] text-ink-2">
          {ex.lines.map((l, i) => (
            <p
              key={i}
              className={"m-0 grid gap-3 " + (l.mark ? "grid-cols-[2.25rem_1fr]" : "grid-cols-1") + (l.muted ? " text-ink-3" : "")}
              style={l.indent ? { paddingLeft: `${l.indent * 2.25}rem` } : undefined}
            >
              {l.mark && <span className="tabular-nums">{l.mark}</span>}
              {l.text && <span>{l.text}</span>}
            </p>
          ))}
        </div>
      </div>

      {/* The annotation — Grace's note in the margin of the page */}
      <div className="relative ml-6 sm:ml-12 border-l-2 border-gold pl-5 pt-5">
        <p className="m-0 font-sans text-[0.8125rem] font-medium text-gold-ink">Our note</p>
        <p className="mt-1.5 mb-0 font-sans text-[0.9375rem] leading-[1.55] text-ink-2 max-w-[34ch]">{ex.note}</p>
      </div>
    </figure>
  );
}
