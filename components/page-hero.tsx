import { Breadcrumbs } from "@/components/breadcrumbs";

interface PageHeroProps {
  title: React.ReactNode;
  lede?: React.ReactNode;
  /** Marginal note beside the heading, e.g. the regulator for a practice. */
  note?: React.ReactNode;
  /** Metadata line under the heading, e.g. an article's subject and date. */
  meta?: React.ReactNode;
  /** Buttons under the lede. */
  actions?: React.ReactNode;
}

/**
 * Inner-page opening on the document grid: breadcrumb trail, then the
 * margin note beside the heading and lede. No photography, no banner — the
 * page title is the image.
 */
export function PageHero({ title, lede, note, meta, actions }: PageHeroProps) {
  return (
    <section className="border-b border-rule">
      <div className="wrap pt-[clamp(28px,4vw,48px)] pb-[clamp(48px,6vw,88px)]">
        <Breadcrumbs />
        <div className="doc-grid mt-[clamp(32px,5vw,64px)]">
          <div className="lg:pt-4">
            {note && <div className="t-meta">{note}</div>}
          </div>
          <div>
            <h1 className="t-h1 m-0 max-w-[22ch]">{title}</h1>
            {meta && <p className="t-meta mt-4 mb-0">{meta}</p>}
            {lede && <p className="t-lede mt-6 mb-0 max-w-[44rem]">{lede}</p>}
            {actions && <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">{actions}</div>}
          </div>
        </div>
      </div>
    </section>
  );
}
