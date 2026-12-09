import Image from "next/image";
import Link from "next/link";
import { LOGO, NAV, PRACTICES, SITE } from "@/lib/seo";
import { IS_NZ, SITE_URLS } from "@/lib/region";
import { LinkedInIcon } from "@/components/icons";

/** The one dark surface on the site: flat navy, no gradients. */
export function Footer() {
  const other = IS_NZ
    ? { label: "Grace Advisory Australia", href: SITE_URLS.au }
    : { label: "Grace Advisory New Zealand", href: SITE_URLS.nz };

  return (
    <footer className="on-dark bg-navy-deep text-[#C9CCD8]">
      <div className="wrap pt-16 pb-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_2.4fr]">
          {/* Identity + contact */}
          <div>
            <Link href="/" aria-label="Grace Advisory home" className="inline-flex">
              <Image
                src={LOGO.src}
                alt="Grace Advisory"
                width={586}
                height={206}
                className="h-11 w-auto"
                style={{ filter: "brightness(0) invert(1)" }}
              />
            </Link>
            <address className="not-italic mt-8 space-y-1.5 text-[0.9375rem] leading-relaxed">
              <a href={`tel:${SITE.phoneTel}`} className="block text-paper hover:underline decoration-gold-300 underline-offset-4">
                {SITE.phone}
              </a>
              <a href={`mailto:${SITE.email}`} className="block text-paper hover:underline decoration-gold-300 underline-offset-4">
                {SITE.email}
              </a>
              <span className="block pt-2">
                {SITE.address.line1}
                <br />
                {SITE.address.line2}
              </span>
            </address>
          </div>

          {/* Site index */}
          <div
            className={
              "grid grid-cols-2 gap-x-8 gap-y-10 " +
              (PRACTICES.length === 3 ? "md:grid-cols-4" : "md:grid-cols-3")
            }
          >
            {PRACTICES.map((g) => (
              <FootCol key={g.href} heading={g.label} headingHref={g.href} items={g.items} />
            ))}
            <FootCol
              heading="Firm"
              items={[...NAV.ABOUT, { label: "Pricing", href: "/pricing" }, ...NAV.ENGAGE.filter((i) => !i.href.startsWith("/pricing"))]}
            />
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 text-[0.875rem]">
          <span>
            © {new Date().getFullYear()} Grace Advisory · {SITE.businessIdLabel} {SITE.businessId}
          </span>
          <div className="flex items-center gap-6">
            <a href={other.href} className="hover:text-paper underline decoration-white/30 underline-offset-4">
              {other.label}
            </a>
            <a
              href="https://www.linkedin.com/company/grace-advisory-au"
              aria-label="Grace Advisory on LinkedIn"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-paper hover:bg-paper hover:text-navy-deep transition-colors"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FootCol({
  heading,
  headingHref,
  items,
}: {
  heading: string;
  headingHref?: string;
  items: readonly { label: string; href: string }[];
}) {
  const id = `foot-${heading.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <nav aria-labelledby={id}>
      <h2 id={id} className="font-serif text-[1.125rem] font-normal text-paper m-0 mb-4">
        {headingHref ? (
          <Link href={headingHref} className="hover:underline decoration-gold-300 underline-offset-4">
            {heading}
          </Link>
        ) : (
          heading
        )}
      </h2>
      <ul className="list-none p-0 m-0 space-y-2.5">
        {items.map((it) => (
          <li key={it.href}>
            <Link href={it.href} className="text-[0.9375rem] leading-snug hover:text-paper transition-colors">
              {it.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
