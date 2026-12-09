import type { Metadata } from "next";
import Link from "next/link";
import { CTABand } from "@/components/cta-band";
import { FAQAccordion, FAQSchema } from "@/components/faq-accordion";
import { ArrowRight } from "@/components/icons";
import { Gloss } from "@/components/gloss";
import { PageHero } from "@/components/page-hero";
import { DocSection } from "@/components/section";
import {
  CREDIT_AUDIENCES,
  CREDIT_FAQS,
  CREDIT_LANDING,
  CREDIT_SERVICES,
  CREDIT_STEPS,
  enquiryHref,
} from "@/lib/credit-licensing";
import { onlyIn } from "@/lib/region-guard";

export const metadata: Metadata = {
  title: "Australian Credit Licence (ACL) Advisory & Compliance — ASIC Credit Licence Consultants",
  description:
    "Australian credit licence application support and ongoing ACL compliance — authorisations, Responsible Managers, responsible lending, compliance frameworks, reviews and ASIC engagement.",
  alternates: { canonical: "/credit-licensing" },
  openGraph: {
    title: "Australian Credit Licence (ACL) Advisory & Compliance",
    description:
      "From your first ASIC credit licence application to ongoing regulatory oversight — practical, proportionate compliance for lenders, brokers and credit businesses.",
  },
};

export default function CreditLicensingPage() {
  onlyIn("au");
  return (
    <main>
      <PageHero
        note={<>Regulator: <Gloss term="ASIC" /></>}
        title={CREDIT_LANDING.h1}
        lede={CREDIT_LANDING.lede}
        actions={
          <>
            <Link
              href={enquiryHref("acl-general")}
              className="btn btn-primary"
              data-track="cta_click"
              data-track-label="credit_landing_hero_book"
            >
              {CREDIT_LANDING.primaryCta}
              <ArrowRight className="arrow" />
            </Link>
            <Link
              href={enquiryHref("acl-application")}
              className="btn-ghost"
              data-track="cta_click"
              data-track-label="credit_landing_hero_discuss"
            >
              {CREDIT_LANDING.secondaryCta}
            </Link>
          </>
        }
      />

      {/* Introduction */}
      <DocSection id="regime" n="1" note="National Consumer Credit Protection Act 2009" title="The right licence. A framework that lasts.">
        <div className="max-w-[42rem] flex flex-col gap-5 font-serif text-[1.1875rem] leading-[1.65] text-ink-2">
          <p className="m-0">
            Businesses that engage in consumer credit activities in Australia generally need an
            Australian Credit Licence (ACL) issued by <Gloss term="ASIC" /> under the National
            Consumer Credit Protection Act 2009. That includes providing consumer credit, providing
            credit assistance such as broking, offering consumer leases, and — following recent
            reforms — buy now pay later products and certain debt management services.
          </p>
          <p className="m-0">
            We help you work out which authorisations fit your business model, prepare an
            application that reflects how the business will actually operate, and build the
            compliance framework ASIC expects a licensee to run every day — responsible lending,
            dispute resolution, breach reporting, representative oversight and more.
          </p>
        </div>
        <p className="t-meta mt-8 mb-0 max-w-[42rem] border-t border-rule pt-4">
          Grace Advisory provides advisory, application support and compliance services. The
          authorisations you need and the obligations that apply depend on your credit activities.
        </p>
      </DocSection>

      {/* Six services */}
      <DocSection
        id="services"
        n="2"
        title="Six services, from application to oversight"
        lede="Engage us for one piece of work or for the whole journey — from first application to mature, well-evidenced compliance."
        className="bg-paper-2 border-y border-rule"
      >
        <ul className="list-none p-0 m-0 border-t border-ink">
          {CREDIT_SERVICES.map((s) => (
            <li key={s.href} className="border-b border-rule">
              <Link
                href={s.href}
                className="group grid gap-1 py-5 sm:grid-cols-[3rem_16rem_1fr_auto] sm:gap-6 sm:items-baseline"
                data-track="service_card_click"
                data-track-label={s.enquiryValue}
              >
                <span className="t-num text-gold-ink">{Number(s.num)}</span>
                <span className="font-serif text-[1.2rem] leading-snug text-ink group-hover:underline decoration-gold underline-offset-4">
                  {s.navLabel}
                </span>
                <span className="text-ink-2 leading-[1.6]">{s.summary}</span>
                <ArrowRight className="hidden sm:block h-3.5 w-3.5 text-ink-3 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </li>
          ))}
        </ul>
      </DocSection>

      {/* Audiences */}
      <DocSection
        id="who"
        n="3"
        title="Who we work with"
        lede="From start-ups preparing a first application to established licensees strengthening governance."
      >
        <dl className={"m-0 grid gap-y-8 border-t border-ink sm:grid-cols-2 " + (CREDIT_AUDIENCES.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3")}>
          {CREDIT_AUDIENCES.map((a, i) => (
            <div key={a.key} className={"pt-5 sm:pr-6 " + (i > 0 ? "lg:border-l lg:border-rule lg:pl-6" : "")}>
              <dt className="t-h3">{a.title}</dt>
              <dd className="m-0 mt-2 text-ink-2 text-[0.97rem] leading-[1.6]">{a.body}</dd>
            </div>
          ))}
        </dl>
      </DocSection>

      {/* How an engagement runs */}
      <DocSection
        id="how"
        n="4"
        title="From scoping to day one, and beyond"
        lede="Every engagement is shaped to the nature, scale and complexity of your credit business."
        className="border-t border-rule"
      >
        <ol className="list-none p-0 m-0 border-t border-ink">
          {CREDIT_STEPS.map((step, i) => (
            <li key={step.title} className="grid gap-1 border-b border-rule py-5 sm:grid-cols-[3rem_12rem_1fr] sm:gap-6 sm:items-baseline">
              <span className="t-num text-gold-ink">{i + 1}</span>
              <h3 className="t-h3 m-0">{step.title}</h3>
              <p className="m-0 text-ink-2 leading-[1.6] max-w-[40rem]">{step.body}</p>
            </li>
          ))}
        </ol>
      </DocSection>

      {/* Related practices */}
      <section aria-labelledby="related-heading" className="section-pad-sm bg-paper-2 border-y border-rule">
        <div className="wrap doc-grid">
          <p id="related-heading" className="t-num m-0 lg:pt-1">See also</p>
          <div className="grid gap-8 md:grid-cols-2 md:gap-12">
            <CrossLink
              href="/afsl"
              title="Also need an AFSL?"
              body="Some credit businesses also deal in financial products — insurance, investments or payment products. We support both licences together."
            />
            <CrossLink
              href="/aml-ctf"
              title="AML/CTF obligations"
              body="Many lenders are also AUSTRAC reporting entities. We build AML/CTF programs that sit alongside your credit compliance framework."
            />
          </div>
        </div>
      </section>

      <FAQAccordion
        faqs={CREDIT_FAQS}
        title="Credit licensing, plainly answered"
        lede="The questions credit businesses ask us most often. If yours is not here, get in touch."
      />
      <FAQSchema faqs={CREDIT_FAQS} />

      <CTABand
        primary={{ label: CREDIT_LANDING.primaryCta, href: enquiryHref("acl-general") }}
        secondary={{ label: CREDIT_LANDING.secondaryCta, href: enquiryHref("acl-application") }}
        trackLabel="cta_band_credit_landing"
      />
    </main>
  );
}

function CrossLink({ href, title, body }: { href: string; title: string; body: string }) {
  return (
    <Link href={href} className="group block border-t border-ink pt-5">
      <h2 className="t-h3 m-0 group-hover:underline decoration-gold underline-offset-4">{title}</h2>
      <p className="text-ink-2 text-[0.97rem] leading-[1.6] mt-2 mb-3">{body}</p>
      <span className="inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-ink">
        Read more
        <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
