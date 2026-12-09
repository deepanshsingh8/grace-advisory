import Link from "next/link";
import { SectionHead } from "@/components/section";
import { TIERS, type Tier } from "@/lib/pricing";

/**
 * Retainer tiers, set as a three-column schedule rather than floating
 * cards. The middle tier is marked with a navy rule and a label — not
 * lifted, tinted or glowing.
 */
export function PricingTiers() {
  return (
    <section id="tiers" className="section-pad scroll-mt-24">
      <div className="wrap">
        <SectionHead
          eyebrow="Retainers"
          title="Compliance, on retainer"
          lede="Three monthly subscriptions for ongoing compliance, matched to your regulatory load. Fees are quoted on enquiry."
        />

        <div className="grid border-t border-ink lg:grid-cols-3">
          {TIERS.map((tier, i) => (
            <TierColumn key={tier.id} tier={tier} first={i === 0} />
          ))}
        </div>

        <p className="mt-10 mb-0 t-meta">
          All retainers are 12-month engagements. Need something different?{" "}
          <Link href="/contact" className="link">Talk to us</Link>.
        </p>
      </div>
    </section>
  );
}

function TierColumn({ tier, first }: { tier: Tier; first: boolean }) {
  const featured = !!tier.featured;
  // "Tier II · Most chosen" → label shown separately.
  const [, flag] = tier.eyebrow.split(" · ");
  return (
    <article
      aria-labelledby={`tier-${tier.id}`}
      className={
        "relative flex flex-col pt-7 pb-8 border-b border-rule lg:border-b-0 lg:px-8 " +
        (first ? "lg:pl-0 " : "lg:border-l lg:border-rule ") +
        (featured ? "lg:bg-paper-2" : "")
      }
    >
      {featured && <span aria-hidden className="absolute left-0 right-0 -top-px h-[3px] bg-navy" />}
      <div className="flex items-baseline justify-between gap-4">
        <h3 id={`tier-${tier.id}`} className="t-h2 m-0">{tier.name}</h3>
        {flag && <span className="t-meta text-ink font-medium">{flag}</span>}
      </div>
      <p className="mt-3 mb-0 text-ink-2 leading-[1.55]">{tier.tagline}</p>
      {tier.footnote && <p className="t-meta mt-4 mb-0">{tier.footnote}</p>}

      <ul className="list-none p-0 mt-6 mb-0 border-t border-rule flex-1">
        {tier.features.map((f) => (
          <li
            key={f.label}
            className={
              "grid grid-cols-[1.25rem_1fr] gap-2 py-2.5 border-b border-rule-soft text-[0.9375rem] leading-[1.45] " +
              (f.included ? "text-ink" : "text-ink-3")
            }
          >
            {f.included ? (
              <svg viewBox="0 0 16 16" aria-hidden className="mt-[3px] h-3.5 w-3.5 text-ink">
                <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <span aria-hidden className="text-center">–</span>
            )}
            <span>
              {f.label}
              {!f.included && <span className="sr-only"> (not included)</span>}
            </span>
          </li>
        ))}
      </ul>

      <Link
        href="/contact?service=retainer#enquiry"
        className={"btn mt-8 w-full " + (featured ? "btn-primary" : "btn-outline")}
      >
        {tier.cta ?? "Start a conversation"}
      </Link>
    </article>
  );
}
