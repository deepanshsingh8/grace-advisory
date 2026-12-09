"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PAGE_LABELS } from "@/lib/seo";

/**
 * Breadcrumb trail built from the URL: Home › AFSL › AFSL Application.
 * Segments without a known label (e.g. an article slug) are left off — the
 * page's own heading names it.
 */
export function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  const trail = segments
    .map((_, i) => "/" + segments.slice(0, i + 1).join("/"))
    .filter((href) => PAGE_LABELS[href])
    .map((href) => ({ href, label: PAGE_LABELS[href] }));

  return (
    <nav aria-label="Breadcrumb" className="t-meta">
      <ol className="list-none p-0 m-0 flex flex-wrap items-center gap-x-2 gap-y-1">
        <li>
          <Link href="/" className="hover:text-ink hover:underline decoration-gold underline-offset-4">Home</Link>
        </li>
        {trail.map((c, i) => {
          const current = i === trail.length - 1 && c.href === pathname;
          return (
            <li key={c.href} className="flex items-center gap-x-2">
              <span aria-hidden className="text-ink-3">/</span>
              {current ? (
                <span aria-current="page" className="text-ink-2">{c.label}</span>
              ) : (
                <Link href={c.href} className="hover:text-ink hover:underline decoration-gold underline-offset-4">
                  {c.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
