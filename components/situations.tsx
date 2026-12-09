import Link from "next/link";
import { DocSection } from "@/components/section";
import { ArrowRight } from "@/components/icons";
import { byRegion } from "@/lib/region";

/**
 * "Where are you starting from?" — the homepage's main route in.
 *
 * Visitors arrive with a situation, not with our service taxonomy. Each row
 * is written the way a client would describe it, and links to the pages
 * that deal with it.
 */
interface Situation {
  said: string;
  context: string;
  links: { label: string; href: string }[];
}

const AU: Situation[] = [
  {
    said: "We need a licence.",
    context: "Starting a financial services or credit business, or adding new activities to an existing one.",
    links: [
      { label: "AFSL application", href: "/afsl/application" },
      { label: "Credit licence application", href: "/credit-licensing/applications" },
    ],
  },
  {
    said: "We’ve just been brought into AML/CTF.",
    context: "Lawyers, accountants, real estate agents, dealers and trust providers newly regulated under Tranche 2.",
    links: [
      { label: "AML/CTF program", href: "/aml-ctf/program" },
      { label: "What Tranche 2 changed", href: "/blog/tranche-2-aml-ctf-reforms-australia-2026" },
    ],
  },
  {
    said: "We need a Responsible Manager.",
    context: "Nominating, replacing or evidencing the people who hold the licence’s competence.",
    links: [
      { label: "AFSL Responsible Managers", href: "/afsl/responsible-manager" },
      { label: "Credit Responsible Managers", href: "/credit-licensing/responsible-managers" },
    ],
  },
  {
    said: "We’re licensed. We want to stay that way.",
    context: "Monitoring, policy upkeep, breach reporting and regulator liaison — as projects or on retainer.",
    links: [
      { label: "Ongoing AFSL compliance", href: "/afsl/ongoing-monitoring" },
      { label: "Ongoing ACL compliance", href: "/credit-licensing/ongoing-compliance" },
      { label: "Retainers", href: "/pricing#tiers" },
    ],
  },
  {
    said: "We need an independent review.",
    context: "An AML/CTF independent review, or an external check of your AFSL compliance framework.",
    links: [
      { label: "AML/CTF independent review", href: "/aml-ctf/independent-review" },
      { label: "External AFSL review", href: "/afsl/external-review" },
    ],
  },
  {
    said: "Something has gone wrong.",
    context: "A breach, a pattern of complaints, or a letter from the regulator.",
    links: [
      { label: "Remediation & regulator engagement", href: "/credit-licensing/remediation" },
      { label: "Talk to us", href: "/contact?service=other#enquiry" },
    ],
  },
];

const NZ: Situation[] = [
  {
    said: "We need to register or get licensed.",
    context: "Joining the FSPR and a dispute resolution scheme, or applying to the FMA for a licence.",
    links: [
      { label: "FSPR registration", href: "/licensing/fspr-registration" },
      { label: "FAP licence application", href: "/licensing/fap-licence" },
    ],
  },
  {
    said: "We’re an AML/CFT reporting entity.",
    context: "Financial institutions, remitters, virtual asset providers, and the lawyers, accountants and real estate agents captured in Phase 2.",
    links: [
      { label: "AML/CFT programme", href: "/aml-cft/programme" },
      { label: "Remitters & VASPs", href: "/aml-cft/remittance-vasp" },
    ],
  },
  {
    said: "Our policies need rewriting.",
    context: "Compliance policies and procedures that match how the business actually runs.",
    links: [{ label: "Compliance policies", href: "/licensing/compliance-policies" }],
  },
  {
    said: "We’re licensed. We want to stay that way.",
    context: "Monitoring, annual reporting, programme upkeep and supervisor liaison — as projects or on retainer.",
    links: [
      { label: "Ongoing licence compliance", href: "/licensing/ongoing-monitoring" },
      { label: "Ongoing AML/CFT compliance", href: "/aml-cft/ongoing" },
      { label: "Retainers", href: "/pricing#tiers" },
    ],
  },
  {
    said: "We need an independent audit.",
    context: "An audit of your AML/CFT risk assessment and programme, or an external review against your licence.",
    links: [
      { label: "AML/CFT independent audit", href: "/aml-cft/independent-audit" },
      { label: "External compliance review", href: "/licensing/compliance-review" },
    ],
  },
];

export function Situations() {
  const rows = byRegion({ au: AU, nz: NZ });
  return (
    <DocSection
      id="start"
      n="1"
      note="Pick the line that sounds most like you."
      title="Where are you starting from?"
    >
      <ol className="list-none p-0 m-0 border-t border-ink">
        {rows.map((s, i) => (
          <li
            key={s.said}
            className="grid gap-x-10 gap-y-3 py-6 lg:py-7 border-b border-rule md:grid-cols-[minmax(0,1fr)_16rem] xl:grid-cols-[minmax(0,1fr)_19rem]"
          >
            <div className="grid grid-cols-[2rem_minmax(0,1fr)] sm:grid-cols-[2.5rem_minmax(0,1fr)]">
              <span className="t-num pt-1.5" aria-hidden>
                {String.fromCharCode(97 + i)}.
              </span>
              <div>
                <h3 className="font-serif text-[1.375rem] sm:text-[1.625rem] leading-[1.2] font-normal tracking-[-0.01em] m-0">
                  {s.said}
                </h3>
                <p className="t-meta mt-2 mb-0 max-w-[48ch]">{s.context}</p>
              </div>
            </div>
            <ul className="list-none p-0 m-0 pl-8 sm:pl-10 md:pl-0 md:pt-1.5 space-y-1">
              {s.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="group inline-flex items-baseline gap-2 py-1 text-[0.9375rem] font-medium text-ink">
                    <span className="underline decoration-gold decoration-1 underline-offset-[0.3em] group-hover:decoration-2">
                      {l.label}
                    </span>
                    <ArrowRight className="h-3 w-3 shrink-0 self-center text-ink-3 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </DocSection>
  );
}
