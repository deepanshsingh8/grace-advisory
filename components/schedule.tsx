import { ReactNode } from "react";

export interface ScheduleItem {
  /** Optional short label above the title (e.g. "Legal"). */
  meta?: ReactNode;
  title: ReactNode;
  body: ReactNode;
}

/**
 * A ruled two-column list — term on the left, explanation on the right —
 * used wherever the old site had a grid of identical cards. Rows line up
 * down one edge so the reader can scan the terms, then read the one that
 * applies.
 */
export function Schedule({
  items,
  numbered = false,
  className = "",
}: {
  items: readonly ScheduleItem[];
  numbered?: boolean;
  className?: string;
}) {
  return (
    <dl className={"m-0 max-w-[56rem] border-t border-ink " + className}>
      {items.map((item, i) => (
        <div
          key={i}
          className={
            "grid gap-1 border-b border-rule py-5 sm:gap-8 sm:items-baseline " +
            (numbered ? "sm:grid-cols-[17rem_1fr]" : "sm:grid-cols-[15rem_1fr]")
          }
        >
          <dt className={"font-serif text-[1.2rem] leading-snug text-ink " + (numbered ? "grid grid-cols-[2rem_1fr]" : "")}>
            {numbered && <span aria-hidden className="t-num text-gold-ink pt-1">{i + 1}</span>}
            <span>
              {item.meta && <span className="block t-meta mb-1 font-sans">{item.meta}</span>}
              {item.title}
            </span>
          </dt>
          <dd className="m-0 text-ink-2 leading-[1.6]">{item.body}</dd>
        </div>
      ))}
    </dl>
  );
}
