import type { Metadata } from "next";
import Link from "next/link";
import { CTABand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { DocSection } from "@/components/section";
import { Schedule } from "@/components/schedule";
import { ArrowRight } from "@/components/icons";
import { byRegion } from "@/lib/region";

export const metadata: Metadata = {
  title: byRegion({
    au: "Our Partners — AFSL Compliance Partner Firms & Strategic Alliances",
    nz: "Our Partners — Compliance Partner Firms & Strategic Alliances",
  }),
  description: byRegion({
    au: "Strategic alliances with legal, accounting, audit and insurance professionals that complement Grace Advisory's AFSL and AML/CTF compliance services.",
    nz: "Working alongside legal, accounting, audit and banking professionals to complement Grace Advisory's licensing and AML/CFT compliance services in New Zealand.",
  }),
  alternates: { canonical: "/our-partners" },
};

const AU_ALLIANCES: { eyebrow: string; title: string; body: string }[] = [
  {
    eyebrow: "Legal",
    title: "Corporate & financial services counsel",
    body: "We work alongside specialist law firms on AFSL conditions, breach analysis and disclosure where formal legal advice is required.",
  },
  {
    eyebrow: "Audit & Assurance",
    title: "External auditors & assurance providers",
    body: "Our reviews complement statutory audit cycles — coordinated so the AFSL Manual and AML/CTF Program testing fit your assurance calendar.",
  },
  {
    eyebrow: "Insurance",
    title: "Life-risk distribution platform",
    body: "Through HAE Financial (AFSL 501 891), we operate Grace Advisory Services for the general advice life-risk channel.",
  },
  {
    eyebrow: "Accounting",
    title: "CPA & CA practices",
    body: "Trusted referral channels with accountants positioned for the Tranche 2 reforms — supporting their entry into the AUSTRAC regime.",
  },
];

const NZ_ALLIANCES: typeof AU_ALLIANCES = [
  {
    eyebrow: "Legal",
    title: "Corporate & financial services counsel",
    body: "We work alongside specialist law firms on licence conditions, breach analysis and disclosure where formal legal advice is required.",
  },
  {
    eyebrow: "Audit & Assurance",
    title: "External auditors & assurance providers",
    body: "Our reviews complement statutory audit cycles — coordinated so your compliance manual and AML/CFT programme testing fit your assurance calendar.",
  },
  {
    eyebrow: "Banking",
    title: "Banking partners",
    body: "We help remitters, payment providers and virtual asset businesses explain their AML/CFT framework to the banks they rely on.",
  },
  {
    eyebrow: "Accounting",
    title: "CA ANZ & CPA practices",
    body: "Trusted referral channels with accountants — reporting entities themselves under the AML/CFT Act, and advisers to many more.",
  },
];

const ALLIANCES = byRegion({ au: AU_ALLIANCES, nz: NZ_ALLIANCES });

export default function OurPartnersPage() {
  return (
    <main>
      <PageHero
        title="Built on long-lasting relationships."
        lede="We collaborate with legal, accounting, audit and insurance professionals to deliver outcomes across the regulatory perimeter."
      />

      <DocSection
        id="alliances"
        n="1"
        title="A network of trusted advisers — assembled to support whatever your engagement needs."
      >
        <Schedule items={ALLIANCES.map((a) => ({ meta: a.eyebrow, title: a.title, body: a.body }))} />
      </DocSection>

      <section aria-labelledby="partner-heading" className="section-pad bg-paper-2 border-y border-rule">
        <div className="wrap doc-grid">
          <p className="t-num m-0 lg:pt-2">How we partner</p>
          <div className="max-w-[44rem]">
            <h2 id="partner-heading" className="sr-only">How we partner</h2>
            <blockquote className="m-0 border-l-[3px] border-gold pl-6 font-serif text-[clamp(1.35rem,2.2vw,1.75rem)] leading-[1.4] text-ink">
              &ldquo;We aim to foster long-lasting client relationships and partnerships
              on the basis of mutual respect and trust.&rdquo;
            </blockquote>
            <div className="mt-8">
              <Link href="/contact" className="btn btn-primary">
                Talk about a partnership
                <ArrowRight className="arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTABand />
    </main>
  );
}
