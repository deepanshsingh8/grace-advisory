"use client";

import { useId, useState } from "react";
import { SectionHead } from "@/components/section";

export interface FAQItem { q: string; a: string }

/**
 * FAQ accordion on the document grid. One answer open at a time; collapsed
 * answers are inert so keyboard focus skips them.
 * Pair with <FAQSchema> to publish the same questions as FAQPage JSON-LD.
 */
export function FAQAccordion({
  faqs,
  eyebrow = "Questions",
  title = <>Questions we&rsquo;re often asked</>,
  lede,
  className = "",
}: {
  faqs: readonly FAQItem[];
  eyebrow?: string;
  title?: React.ReactNode;
  lede?: React.ReactNode;
  className?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const base = useId();

  return (
    <section className={"section-pad border-t border-rule " + className}>
      <div className="wrap">
        <SectionHead eyebrow={eyebrow} title={title} lede={lede} />

        <div className="doc-grid">
          <div aria-hidden className="hidden lg:block" />
          <div className="max-w-[48rem] border-t border-ink">
            {faqs.map((faq, i) => {
              const open = i === openIndex;
              const id = `${base}-faq-${i}`;
              const triggerId = `${base}-faq-trigger-${i}`;
              return (
                <div key={faq.q} className="border-b border-rule">
                  <h3 className="m-0">
                    <button
                      type="button"
                      id={triggerId}
                      aria-expanded={open}
                      aria-controls={id}
                      onClick={() => setOpenIndex(open ? null : i)}
                      className="group w-full text-left py-5 flex items-start justify-between gap-6"
                    >
                      <span className="font-serif font-normal text-[1.1875rem] sm:text-[1.3125rem] leading-[1.35] text-ink flex-1 group-hover:underline decoration-gold underline-offset-4">
                        {faq.q}
                      </span>
                      <span aria-hidden className="relative mt-2 h-3.5 w-3.5 shrink-0 text-ink-2">
                        <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
                        <span
                          className={
                            "absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current transition-transform duration-200 " +
                            (open ? "scale-y-0" : "scale-y-100")
                          }
                        />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={id}
                    role="region"
                    aria-labelledby={triggerId}
                    className={
                      "grid transition-[grid-template-rows] duration-200 ease-[var(--ease-out-soft)] " +
                      (open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")
                    }
                  >
                    <div className="overflow-hidden" inert={!open}>
                      <p className="pb-6 pr-10 max-w-[44rem] text-ink-2 leading-[1.65] m-0">{faq.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/** FAQPage structured data for the same questions. */
export function FAQSchema({ faqs }: { faqs: readonly FAQItem[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
