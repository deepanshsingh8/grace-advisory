import Link from "next/link";
import { DocSection } from "@/components/section";
import { Gloss } from "@/components/gloss";
import { ArrowRight } from "@/components/icons";
import { byRegion } from "@/lib/region";
import { PRACTICES } from "@/lib/seo";

/**
 * Every practice and every service, set as an index: who it's for, who
 * regulates it (glossed), and the full list of engagements. Replaces the
 * three photo cards.
 */
const DETAIL = byRegion<Record<string, { regulator: React.ReactNode; forWhom: string }>>({
  au: {
    "/afsl": {
      regulator: <Gloss term="ASIC" />,
      forWhom: "Firms that provide financial products and services in Australia.",
    },
    "/aml-ctf": {
      regulator: <Gloss term="AUSTRAC" />,
      forWhom: "Reporting entities, including the sectors newly regulated under Tranche 2.",
    },
    "/credit-licensing": {
      regulator: <Gloss term="ASIC" />,
      forWhom: "Lenders, brokers, lessors and other businesses engaging in consumer credit.",
    },
  },
  nz: {
    "/licensing": {
      regulator: <Gloss term="FMA" />,
      forWhom: "Financial advice providers and market services firms in New Zealand.",
    },
    "/aml-cft": {
      regulator: <>AML/CFT Act 2009</>,
      forWhom: "Reporting entities, from financial institutions to lawyers, accountants and real estate agents.",
    },
  },
});

export function PracticeIndex() {
  return (
    <DocSection
      id="practices"
      n="2"
      note="Every engagement we offer, by regulatory regime."
      title="Practice areas"
      className="bg-paper-2 border-y border-rule"
    >
      <div className={"grid gap-y-12 border-t border-ink " + (PRACTICES.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2")}>
        {PRACTICES.map((g, i) => {
          const d = DETAIL[g.href];
          return (
            <section
              key={g.href}
              aria-labelledby={`practice-${i}`}
              className={"pt-6 md:pr-8 " + (i > 0 ? "md:pl-8 md:border-l md:border-rule" : "")}
            >
              <h3 id={`practice-${i}`} className="t-h3 m-0">
                <Link href={g.href} className="hover:underline decoration-gold underline-offset-4">
                  {g.label}
                </Link>
              </h3>
              <dl className="mt-4 mb-0 grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-2 text-[0.875rem] leading-[1.45]">
                <dt className="text-ink-3">Regulator</dt>
                <dd className="m-0 text-ink">{d?.regulator}</dd>
                <dt className="text-ink-3">For</dt>
                <dd className="m-0 text-ink-2">{d?.forWhom}</dd>
              </dl>
              <ul className="list-none p-0 mt-6 mb-0 border-t border-rule">
                {g.items.map((item) => (
                  <li key={item.href} className="border-b border-rule">
                    <Link
                      href={item.href}
                      className="group flex items-center justify-between gap-3 py-3 text-[0.9375rem] text-ink"
                    >
                      <span className="group-hover:underline decoration-gold underline-offset-4">{item.label}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink-3 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={g.href} className="btn-ghost mt-3">
                {g.label} overview
              </Link>
            </section>
          );
        })}
      </div>
    </DocSection>
  );
}
