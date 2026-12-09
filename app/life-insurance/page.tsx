import type { Metadata } from "next";
import Link from "next/link";
import { CTABand } from "@/components/cta-band";
import { PageBody } from "@/components/page-body";
import { PageHero } from "@/components/page-hero";
import { DocSection } from "@/components/section";
import { Schedule } from "@/components/schedule";
import { ArrowRight } from "@/components/icons";
import { onlyIn } from "@/lib/region-guard";

export const metadata: Metadata = {
  title: "Life Insurance — General Advice for Life Risk Products",
  description:
    "Grace Advisory Services — Authorised Representative for life risk products. Remove the compliance burden and focus on your expert knowledge.",
  alternates: { canonical: "/life-insurance" },
};

const PRODUCTS = [
  { name: "Life Insurance", blurb: "Cover for your clients' loved ones." },
  { name: "Total & Permanent Disability", blurb: "Protection if life-changing illness or injury strikes." },
  { name: "Income Protection", blurb: "Replace lost income through illness or accident." },
  { name: "Trauma / Critical Illness", blurb: "A lump sum on diagnosis of a covered condition." },
];

export default function LifeInsurancePage() {
  onlyIn("au");
  return (
    <main>
      <PageHero
        title="General advice for life risk products."
        lede="Moving to General Advice doesn't mean less service — it means a platform that supports your business, not one that hinders it."
      />

      <DocSection
        id="products"
        n="1"
        note="What we cover"
        title="Life insurance products offered through Grace Advisory Services."
        className="bg-paper-2 border-b border-rule"
      >
        <Schedule items={PRODUCTS.map((p) => ({ title: p.name, body: p.blurb }))} />
      </DocSection>

      <PageBody>
        <h2>Who is Grace Advisory Services?</h2>
        <p>
          Grace Advisory Services is an Authorised Representative
          <strong> (AR No 001312166)</strong> of HAE Financial Pty Ltd,
          Australian Financial Services Licence <strong>(AFSL) 501 891</strong> —
          and a member of the Australian Financial Complaints Authority
          <strong> (AFCA) 40296</strong>.
        </p>

        <h2>Remove the compliance burden</h2>
        <p>
          As an expert in life insurance, you need an AFSL platform that supports your business —
          not one that gets in the way. Provide what your clients really need: your expert knowledge.
        </p>

        <div className="not-prose mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link href="/contact" className="btn btn-primary">
            Get in touch
            <ArrowRight className="arrow" />
          </Link>
          <Link href="/afsl" className="btn-ghost">
            AFSL services
          </Link>
        </div>
      </PageBody>

      {/* Disclosure */}
      <section aria-labelledby="disclosure-heading" className="section-pad-sm border-t border-rule">
        <div className="wrap doc-grid">
          <h2 id="disclosure-heading" className="t-num m-0 lg:pt-1">General advice disclosure</h2>
          <div className="max-w-[42rem] text-[0.95rem] leading-[1.7] text-ink-2">
            <p className="m-0">
              The information in this communication contains general information only. We have not
              taken into consideration any of your personal objectives, financial situation or needs.
              Before taking any action, you should consider whether the general advice contained in
              this communication is appropriate to you having regard to your circumstances and needs.
            </p>
            <p className="mt-4 mb-0">
              Grace Advisory Services is an Authorised Representative (AR No 001312166) of HAE
              Financial Pty Ltd, Australian Financial Services Licence (AFSL) 501&nbsp;891. Member of
              the Australian Financial Complaints Authority (AFCA) 40296.{" "}
              <Link href="/contact" className="link">
                Contact us for a copy of our Financial Services Guide (FSG).
              </Link>
            </p>
          </div>
        </div>
      </section>

      <CTABand />
    </main>
  );
}
