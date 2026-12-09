import Link from "next/link";
import { AnnotatedExcerpt } from "@/components/annotated-excerpt";
import { ArrowRight } from "@/components/icons";
import { byRegion } from "@/lib/region";
import { SITE } from "@/lib/seo";

const COPY = byRegion({
  au: {
    region: "Compliance consulting in Australia",
    lede: "We help financial services firms, credit businesses and AUSTRAC reporting entities get licensed and stay compliant — from the application to the annual review.",
  },
  nz: {
    region: "Compliance consulting in New Zealand",
    lede: "We help financial advice providers, market services firms and AML/CFT reporting entities get registered, get licensed and stay compliant — from FSPR to the independent audit.",
  },
});

/** Homepage opening: the brand line, what we do and for whom, and the law. */
export function Hero() {
  return (
    <section id="top" className="border-b border-rule">
      <div className="wrap pt-[clamp(48px,7vw,104px)] pb-[clamp(56px,7vw,104px)]">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16 xl:gap-24 items-center">
          <div>
            <p className="t-meta m-0 mb-6">{COPY.region}</p>
            <h1 className="t-display m-0 max-w-[12ch]">
              Compliance, conducted <span className="hl">with grace.</span>
            </h1>
            <p className="t-lede mt-7 mb-0 max-w-[36rem]">{COPY.lede}</p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/contact"
                className="btn btn-primary"
                data-track="cta_click"
                data-track-label="home_hero_book_consultation"
              >
                Book a consultation
                <ArrowRight className="arrow" />
              </Link>
              <a href={`tel:${SITE.phoneTel}`} className="t-meta text-ink-2">
                or call <span className="link">{SITE.phone}</span>
              </a>
            </div>
          </div>

          <AnnotatedExcerpt />
        </div>
      </div>
    </section>
  );
}
