import { DocSection } from "@/components/section";
import { byRegion } from "@/lib/region";

/**
 * Track record and statement of intent. The figures are carried over from
 * the previous site unchanged — confirm before launch (PLAN.md §6).
 */
const FACTS = byRegion({
  au: [
    { figure: "100+", label: "compliance engagements", body: "AFSL and credit licence applications, AML/CTF programs and independent reviews for Australian firms." },
    { figure: "15+", label: "years in practice", body: "Senior experience across regulated financial services, governance, risk and investigations." },
    { figure: "Top 10", label: "governance recognition", body: "Outstanding Achievement, Australian Governance Top 100 — Nasdaq · Computershare, 2024." },
  ],
  nz: [
    { figure: "100+", label: "compliance engagements", body: "Licence applications, AML programmes and independent reviews across the practice." },
    { figure: "15+", label: "years in practice", body: "Senior experience across regulated financial services, governance, risk and investigations." },
    { figure: "Top 10", label: "governance recognition", body: "Outstanding Achievement, Australian Governance Top 100 — Nasdaq · Computershare, 2024." },
  ],
});

export function Record() {
  return (
    <DocSection id="record" n="4" title="Track record" className="bg-paper-2 border-y border-rule">
      <dl className="grid gap-y-10 border-t border-ink m-0 md:grid-cols-3">
        {FACTS.map((f, i) => (
          <div key={f.label} className={"pt-6 md:pr-8 " + (i > 0 ? "md:pl-8 md:border-l md:border-rule" : "")}>
            <dt>
              <span className="block font-serif font-normal text-[clamp(2.75rem,5vw,4rem)] leading-none tracking-[-0.02em] text-ink">
                {f.figure}
              </span>
              <span className="block mt-3 font-medium text-[0.9375rem] text-ink">{f.label}</span>
            </dt>
            <dd className="m-0 mt-2 text-[0.9375rem] leading-[1.55] text-ink-2 max-w-[34ch]">{f.body}</dd>
          </div>
        ))}
      </dl>

      <figure className="mt-16 lg:mt-20 mb-0 max-w-[44rem]">
        <blockquote className="m-0 font-serif text-[clamp(1.5rem,2.6vw,2.125rem)] leading-[1.3] tracking-[-0.01em] text-ink">
          &ldquo;We are committed, through our words and actions, to ethical conduct and always
          putting clients&rsquo; interest first.&rdquo;
        </blockquote>
        <figcaption className="t-meta mt-5">Grace Advisory, statement of intent</figcaption>
      </figure>
    </DocSection>
  );
}
