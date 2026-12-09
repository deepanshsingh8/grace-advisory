import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "@/components/icons";
import { byRegion } from "@/lib/region";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you’re looking for doesn’t exist.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  const routes = [
    ...byRegion({
      au: [
        { label: "AFSL", href: "/afsl" },
        { label: "AML/CTF", href: "/aml-ctf" },
        { label: "Credit licensing", href: "/credit-licensing" },
      ],
      nz: [
        { label: "Licensing", href: "/licensing" },
        { label: "AML/CFT", href: "/aml-cft" },
      ],
    }),
    { label: "Pricing", href: "/pricing" },
    { label: "Insights", href: "/blog" },
    { label: "Our team", href: "/our-team" },
  ];
  return (
    <main className="section-pad-lg">
      <div className="wrap doc-grid">
        <p className="t-num text-gold-ink m-0 lg:pt-4">404</p>
        <div className="max-w-[44rem]">
          <h1 className="t-h1 m-0">
            This page is <span className="hl">out of scope.</span>
          </h1>
          <p className="t-lede mt-6 mb-0">
            The page you&rsquo;re looking for either moved, was renamed, or never existed.
            Try one of the pages below — or get in touch and we&rsquo;ll point you in the right direction.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/" className="btn btn-primary">
              Back to home
              <ArrowRight className="arrow" />
            </Link>
            <Link href="/contact" className="btn-ghost">Contact us</Link>
          </div>
          <nav aria-label="Main sections" className="mt-14 border-t border-rule pt-5">
            <ul className="list-none p-0 m-0 flex flex-wrap gap-x-7 gap-y-3">
              {routes.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </main>
  );
}
