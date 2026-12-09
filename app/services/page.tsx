import type { Metadata } from "next";
import Link from "next/link";
import { CTABand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { DocSection } from "@/components/section";
import { Gloss } from "@/components/gloss";
import { ArrowRight } from "@/components/icons";
import { byRegion } from "@/lib/region";
import { CREDIT_BASE, CREDIT_SERVICES } from "@/lib/credit-licensing";

export const metadata: Metadata = {
  ...byRegion({
    au: {
      title: "Services — AFSL, Credit Licence & AML/CTF Compliance Consulting Australia",
      description:
        "AFSL, Australian Credit Licence (ACL) and AML/CTF compliance support — licence applications, policies, responsible managers, reviews and ongoing monitoring for regulated businesses.",
    },
    nz: {
      title: "Services — FMA Licensing & AML/CFT Consulting New Zealand",
      description:
        "FSPR registration, FAP and market services licensing, AML/CFT programmes and independent audits — compliance consulting for New Zealand's regulated financial services businesses.",
    },
  }),
  alternates: { canonical: "/services" },
};

interface Family {
  /** Marginal note: who regulates this work. */
  note: React.ReactNode;
  title: string;
  blurb: string;
  href: string;
  items: { label: string; href: string }[];
}

const AU_FAMILIES: Family[] = [
  {
    note: <>Regulator: <Gloss term="ASIC" /></>,
    title: "AFSL compliance",
    blurb:
      "From application through to ongoing oversight — for firms providing financial products and services in Australia.",
    href: "/afsl",
    items: [
      { label: "AFSL Application", href: "/afsl/application" },
      { label: "Compliance Policies Drafting", href: "/afsl/compliance-policies" },
      { label: "Responsible Manager Nominations", href: "/afsl/responsible-manager" },
      { label: "External Compliance Reviews", href: "/afsl/external-review" },
      { label: "Ongoing Compliance Monitoring", href: "/afsl/ongoing-monitoring" },
    ],
  },
  {
    note: <>Regulator: <Gloss term="AUSTRAC" /></>,
    title: "AML/CTF compliance",
    blurb:
      "Risk-based programs that work in practice — calibrated to Tranche 2 and the realities of AUSTRAC supervision.",
    href: "/aml-ctf",
    items: [
      { label: "AML/CTF Program", href: "/aml-ctf/program" },
      { label: "AUSTRAC Registration", href: "/aml-ctf/austrac-registration" },
      { label: "Ongoing AML/CTF Compliance", href: "/aml-ctf/ongoing" },
      { label: "Independent Review (Part A & B)", href: "/aml-ctf/independent-review" },
    ],
  },
  {
    note: <>Regulator: <Gloss term="ASIC" /></>,
    title: "Credit licensing",
    blurb:
      "From the ASIC credit licence application to responsible lending and ongoing oversight — for lenders, brokers and credit businesses.",
    href: CREDIT_BASE,
    items: CREDIT_SERVICES.map((s) => ({ label: s.navLabel, href: s.href })),
  },
];

const NZ_FAMILIES: Family[] = [
  {
    note: <>Regulator: <Gloss term="FMA" /></>,
    title: "Licensing & registration",
    blurb:
      "From FSPR registration and the FMA licence application through to ongoing oversight — for firms providing financial advice and market services in New Zealand.",
    href: "/licensing",
    items: [
      { label: "FAP Licence Application", href: "/licensing/fap-licence" },
      { label: "FSPR Registration & Dispute Resolution", href: "/licensing/fspr-registration" },
      { label: "Compliance Policies Drafting", href: "/licensing/compliance-policies" },
      { label: "External Compliance Reviews", href: "/licensing/compliance-review" },
      { label: "Ongoing Compliance Monitoring", href: "/licensing/ongoing-monitoring" },
    ],
  },
  {
    note: <>Under the AML/CFT Act 2009</>,
    title: "AML/CFT compliance",
    blurb:
      "Risk-based programmes that work in practice — built for the AML/CFT Act 2009 and the realities of supervision and FIU reporting.",
    href: "/aml-cft",
    items: [
      { label: "AML/CFT Programme", href: "/aml-cft/programme" },
      { label: "Remitters & Virtual Asset Providers", href: "/aml-cft/remittance-vasp" },
      { label: "Ongoing AML/CFT Compliance", href: "/aml-cft/ongoing" },
      { label: "Independent AML/CFT Audit", href: "/aml-cft/independent-audit" },
    ],
  },
];

const FAMILIES = byRegion({ au: AU_FAMILIES, nz: NZ_FAMILIES });

interface Adjacent { title: string; blurb: string; href: string }

const AU_ADJACENT: Adjacent[] = [
  {
    title: "Life insurance — general advice",
    blurb: "A platform for advisers moving to general advice on life risk products, without the compliance burden.",
    href: "/life-insurance",
  },
  {
    title: "Legal & corporate support",
    blurb: "Corporate and commercial legal support to complement your compliance framework.",
    href: "/contact",
  },
  {
    title: "Graduate training program",
    blurb: "Hands-on training, industry insight and career development for graduates entering compliance.",
    href: "/graduate-training",
  },
];

const NZ_ADJACENT: Adjacent[] = [
  {
    title: "Market services & CoFI licensing",
    blurb: "Support for managed fund, DIMS and other market services licences — and fair conduct programmes for banks, insurers and deposit takers under CoFI.",
    href: "/contact",
  },
  {
    title: "Consumer credit compliance",
    blurb: "Responsible lending and compliance frameworks for consumer lenders under the Credit Contracts and Consumer Finance Act 2003.",
    href: "/contact",
  },
  {
    title: "Graduate training program",
    blurb: "Hands-on training, industry insight and career development for graduates entering compliance.",
    href: "/graduate-training",
  },
];

const ADJACENT = byRegion({ au: AU_ADJACENT, nz: NZ_ADJACENT });

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        title="Every engagement we offer."
        lede="A practical menu of engagements — each tailored to the nature, size and complexity of your business."
      />

      {FAMILIES.map((f, i) => (
        <DocSection
          key={f.href}
          id={f.href.slice(1).replace(/\//g, "-")}
          n={String(i + 1)}
          note={f.note}
          title={<Link href={f.href} className="hover:underline decoration-gold underline-offset-[6px]">{f.title}</Link>}
          lede={f.blurb}
          className={i > 0 ? "border-t border-rule" : ""}
        >
          <ul className="list-none p-0 m-0 grid md:grid-cols-2 md:gap-x-10 border-t border-ink">
            {f.items.map((it) => (
              <li key={it.href} className="border-b border-rule">
                <Link href={it.href} className="group flex items-center justify-between gap-4 py-3.5 text-ink">
                  <span className="group-hover:underline decoration-gold underline-offset-4">{it.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-ink-3 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 mb-0">
            <Link href={f.href} className="btn-ghost">
              {f.title.charAt(0).toUpperCase() + f.title.slice(1)} overview
              <ArrowRight className="w-3 h-3" />
            </Link>
          </p>
        </DocSection>
      ))}

      <DocSection
        id="adjacent"
        n={String(FAMILIES.length + 1)}
        note="Outside the core practices, on request."
        title="Also available"
        className="bg-paper-2 border-t border-rule"
      >
        <ul className="list-none p-0 m-0 border-t border-ink">
          {ADJACENT.map((a) => (
            <li key={a.title} className="border-b border-rule">
              <Link href={a.href} className="group grid gap-1 py-5 sm:grid-cols-[18rem_1fr_auto] sm:gap-8 sm:items-baseline">
                <span className="font-serif text-[1.2rem] leading-snug text-ink group-hover:underline decoration-gold underline-offset-4">
                  {a.title}
                </span>
                <span className="text-ink-2 leading-[1.6]">{a.blurb}</span>
                <span className="text-[0.9rem] font-medium text-ink whitespace-nowrap inline-flex items-center gap-1.5">
                  {a.href === "/contact" ? "Enquire" : "Read more"}
                  <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </DocSection>

      <CTABand />
    </main>
  );
}
