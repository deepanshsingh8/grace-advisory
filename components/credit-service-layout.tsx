import Link from "next/link";
import { CTABand } from "@/components/cta-band";
import { FAQAccordion, FAQSchema, type FAQItem } from "@/components/faq-accordion";
import { ArrowRight } from "@/components/icons";
import { PageBody } from "@/components/page-body";
import { PageHero } from "@/components/page-hero";
import {
  CREDIT_BASE,
  CREDIT_LANDING,
  CREDIT_SERVICES,
  enquiryHref,
  type CreditService,
} from "@/lib/credit-licensing";
import { SITE_URL } from "@/lib/region";

/**
 * Shared shell for the six Credit Licensing service pages:
 * hero → long-form body → FAQs → related services → closing CTA.
 * Each page supplies its own body copy and FAQs.
 */
export function CreditServiceLayout({
  service,
  title,
  lede,
  faqs,
  children,
}: {
  service: CreditService;
  title: React.ReactNode;
  lede: string;
  faqs: readonly FAQItem[];
  children: React.ReactNode;
}) {
  const related = CREDIT_SERVICES.filter((s) => s.href !== service.href);
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.navLabel,
    serviceType: "Australian Credit Licence advisory and compliance",
    description: lede,
    url: `${SITE_URL}${service.href}`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: { "@type": "Country", name: "Australia" },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c") }}
      />
      <PageHero
        note={<>Credit Licensing · {service.num}</>}
        title={title}
        lede={lede}
        actions={
          <>
            <Link
              href={enquiryHref(service.enquiryValue)}
              className="btn btn-primary"
              data-track="cta_click"
              data-track-label={`hero_${service.enquiryValue}`}
            >
              {CREDIT_LANDING.primaryCta}
              <ArrowRight className="arrow" />
            </Link>
            <Link href={CREDIT_BASE} className="btn-ghost">
              All credit licensing services
            </Link>
          </>
        }
      />

      <PageBody>
        {children}
        <p className="not-prose mt-12 pt-5 border-t border-rule t-meta">
          The authorisations you need and the obligations that apply depend on your credit
          activities and business model. This page is general information, not legal advice.
        </p>
      </PageBody>

      {faqs.length > 0 && (
        <>
          <FAQAccordion
            faqs={faqs}
            title={<>Questions about {service.title}</>}
            lede="Plain-language answers. If your situation is not covered here, ask us directly."
          />
          <FAQSchema faqs={faqs} />
        </>
      )}

      <RelatedServices related={related} />

      <CTABand
        primary={{ label: CREDIT_LANDING.primaryCta, href: enquiryHref(service.enquiryValue) }}
        secondary={{ label: "Credit licensing overview", href: CREDIT_BASE }}
        trackLabel={`cta_band_${service.enquiryValue}`}
      />
    </main>
  );
}

function RelatedServices({ related }: { related: readonly CreditService[] }) {
  return (
    <section aria-labelledby="related-heading" className="bg-paper-2 border-t border-rule section-pad-sm">
      <div className="wrap doc-grid">
        <p className="t-num m-0 lg:pt-2">See also</p>
        <div>
          <h2 id="related-heading" className="t-h3 m-0">Related credit licensing services</h2>
          <ul className="list-none p-0 mt-6 mb-0 grid md:grid-cols-2 gap-x-10 border-t border-ink">
            {related.map((s) => (
              <li key={s.href} className="border-b border-rule">
                <Link
                  href={s.href}
                  className="group grid grid-cols-[2.25rem_minmax(0,1fr)_1rem] gap-x-3 py-4"
                  data-track="service_card_click"
                  data-track-label={s.enquiryValue}
                >
                  <span className="t-num pt-0.5">{s.num}</span>
                  <span>
                    <span className="block font-medium text-ink group-hover:underline decoration-gold underline-offset-4">{s.navLabel}</span>
                    <span className="block mt-1 text-[0.9375rem] leading-[1.5] text-ink-2">{s.summary}</span>
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 mt-1.5 text-ink-3 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 mb-0 text-[0.9375rem] text-ink-2">
            Also licensed for financial services or regulated by AUSTRAC? See our{" "}
            <Link href="/afsl" className="link">AFSL services</Link> and{" "}
            <Link href="/aml-ctf" className="link">AML/CTF services</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
