"use client";

import { useMemo, useState } from "react";
import { InsightCard, type Post } from "@/components/insight-card";
import { PillTabs, SearchExpand } from "@/components/craft";

const ALL = "all";

/**
 * Insights index: category filter (gliding pill) + expanding search.
 * Categories are derived from the posts, so the AU and NZ sites each get
 * their own set without configuration.
 */
export function InsightsBrowser({ posts }: { posts: readonly Post[] }) {
  const [cat, setCat] = useState(ALL);
  const [query, setQuery] = useState("");

  const tabs = useMemo(() => {
    const cats = Array.from(new Set(posts.map((p) => p.cat)));
    return [
      { value: ALL, label: "All", count: posts.length },
      ...cats.map((c) => ({ value: c, label: c, count: posts.filter((p) => p.cat === c).length })),
    ];
  }, [posts]);

  const q = query.trim().toLowerCase();
  const shown = posts.filter(
    (p) =>
      (cat === ALL || p.cat === cat) &&
      (q === "" || `${p.title} ${p.excerpt} ${p.cat}`.toLowerCase().includes(q)),
  );

  return (
    // The scroll-reveal observer may add `.in` before hydration — expected.
    <div className="reveal" suppressHydrationWarning>
      <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-start sm:justify-between mb-8 lg:mb-10 pb-6 border-b border-[var(--color-line)]">
        <PillTabs tabs={tabs} value={cat} onChange={setCat} label="Filter articles by topic" />
        <div className="flex justify-end sm:w-[300px] sm:shrink-0">
          <SearchExpand value={query} onChange={setQuery} label="Search articles" placeholder="Search articles…" />
        </div>
      </div>

      <p className="sr-only" role="status">
        {shown.length} {shown.length === 1 ? "article" : "articles"} shown
      </p>

      {shown.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {shown.map((p) => (
            // Keyed by filter state so cards re-enter with the handoff animation.
            <InsightCard key={`${cat}|${p.href}`} post={p} className="card-in" />
          ))}
        </div>
      ) : (
        <div className="card-in border border-[var(--color-line)] bg-[var(--color-ivory-100)] px-6 py-12 text-center">
          <p className="font-display text-[1.4rem] text-[var(--color-navy-900)] m-0">No articles match that search.</p>
          <button
            type="button"
            className="btn-ghost mt-4 bg-transparent border-x-0 border-t-0"
            onClick={() => { setQuery(""); setCat(ALL); }}
          >
            Show all articles
          </button>
        </div>
      )}
    </div>
  );
}
