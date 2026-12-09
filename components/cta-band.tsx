import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { SITE } from "@/lib/seo";

interface CTABandProps {
  /** Primary button — defaults to "Book a consultation" → /contact. */
  primary?: { label: string; href: string };
  /** Secondary link — defaults to the pricing page. */
  secondary?: { label: string; href: string };
  /** Analytics label for the primary button. */
  trackLabel?: string;
}

/**
 * Closing invitation at the foot of every page. Written as a plain offer
 * (what happens when you get in touch), not a slogan on a banner.
 */
export function CTABand({
  primary = { label: "Book a consultation", href: "/contact" },
  secondary = { label: "How our fees work", href: "/pricing" },
  trackLabel = "cta_band_book_consultation",
}: CTABandProps = {}) {
  return (
    <section id="contact" aria-labelledby="cta-heading" className="bg-paper-2 border-t border-rule">
      <div className="wrap section-pad doc-grid">
        <p className="t-num m-0 lg:pt-3">Next step</p>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <h2 id="cta-heading" className="t-h2 m-0 max-w-[20ch]">
              Tell us where you&rsquo;re starting from.
            </h2>
            <p className="t-lede mt-5 mb-0 max-w-[46ch]">
              Start with a 30-minute scoping call. If there&rsquo;s work to do, you&rsquo;ll get a
              written engagement letter with a fixed fee before anything begins.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link href={primary.href} className="btn btn-primary" data-track="cta_click" data-track-label={trackLabel}>
                {primary.label}
                <ArrowRight className="arrow" />
              </Link>
              <Link href={secondary.href} className="btn-ghost">
                {secondary.label}
              </Link>
            </div>
            <p className="t-meta m-0">
              Or call <a href={`tel:${SITE.phoneTel}`} className="link">{SITE.phone}</a>
              {" · "}
              <a href={`mailto:${SITE.email}`} className="link">{SITE.email}</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
