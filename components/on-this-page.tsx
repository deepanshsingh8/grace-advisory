"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

interface Heading { id: string; text: string }

const slug = (t: string) =>
  t.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

/**
 * "On this page" index for long documents, shown in the margin column.
 * Built from the body's numbered headings; the section being read is
 * marked as you scroll. Hidden when a page has fewer than three sections.
 */
export function OnThisPage({ bodyId }: { bodyId: string }) {
  const pathname = usePathname();
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const body = document.getElementById(bodyId);
    if (!body) return;
    const els = Array.from(body.querySelectorAll<HTMLHeadingElement>("h2")).filter(
      (h) => !h.closest(".not-prose"),
    );
    const seen = new Set<string>();
    const list = els.map((h) => {
      let id = h.id || slug(h.textContent ?? "");
      while (seen.has(id)) id += "-2";
      seen.add(id);
      h.id = id;
      return { id, text: h.textContent ?? "" };
    });
    setHeadings(list);

    // The active section is the last heading that has scrolled past the
    // upper third of the viewport.
    const onScroll = () => {
      const line = window.innerHeight * 0.3;
      let current: string | null = null;
      for (const h of els) {
        if (h.getBoundingClientRect().top <= line) current = h.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [bodyId, pathname]);

  if (headings.length < 3) return null;

  return (
    <nav aria-label="On this page" className="sticky top-[108px]">
      <p className="t-meta m-0 mb-3">On this page</p>
      <ol className="list-none p-0 m-0 border-l border-rule">
        {headings.map((h, i) => {
          const on = h.id === active;
          return (
            <li key={h.id}>
              <a
                href={`#${h.id}`}
                aria-current={on ? "location" : undefined}
                className={
                  "-ml-px grid grid-cols-[1.5rem_1fr] border-l-2 py-1.5 pl-3 pr-2 text-[0.875rem] leading-[1.4] transition-colors " +
                  (on ? "border-gold text-ink" : "border-transparent text-ink-3 hover:text-ink")
                }
              >
                <span className="tabular-nums">{i + 1}</span>
                <span>{h.text}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
