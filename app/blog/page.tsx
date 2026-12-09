import type { Metadata } from "next";
import { CTABand } from "@/components/cta-band";
import { Insights } from "@/components/insights";
import { PageHero } from "@/components/page-hero";
import { byRegion } from "@/lib/region";

export const metadata: Metadata = {
  title: "Insights — Financial Services Licence & Compliance Insights",
  description: byRegion({
    au: "Plain-English commentary on AFSL, Australian Credit Licence and AML/CTF rules — Tranche 2, RG 105, RG 206, responsible lending, the application process and more.",
    nz: "Plain-English commentary on New Zealand's financial services rules — FMA licensing, FSPR registration, AML/CFT and more.",
  }),
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <main>
      <PageHero
        title="Notes from the practice."
        lede="Plain-English notes on licensing, AML and the rules our clients work under."
      />
      <Insights />
      <CTABand />
    </main>
  );
}
