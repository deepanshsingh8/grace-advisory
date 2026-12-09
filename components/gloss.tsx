"use client";

import { useId, useRef, useState } from "react";
import { GLOSSARY, type GlossTerm } from "@/lib/glossary";

/**
 * A regulatory term that explains itself: hover, focus or tap to see a
 * one-line plain-English gloss. Follows the WAI-ARIA tooltip pattern — the
 * gloss is the trigger's accessible description, and Escape dismisses it.
 */
export function Gloss({ term, children }: { term: GlossTerm; children?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [shift, setShift] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const id = useId();
  const entry = GLOSSARY[term];

  // Open the gloss under the term, nudged left just enough to stay inside
  // the viewport (16px gutter) when the term sits near the right edge.
  const show = () => {
    const r = ref.current?.getBoundingClientRect();
    if (r) {
      const vw = document.documentElement.clientWidth;
      const width = Math.min(304, vw * 0.78);
      const left = Math.max(16, Math.min(r.left, vw - width - 16));
      setShift(Math.round(left - r.left));
    }
    setOpen(true);
  };

  return (
    <span
      ref={ref}
      className="relative inline-block"
      onMouseEnter={show}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="gloss-term"
        aria-describedby={id}
        onFocus={show}
        onBlur={() => setOpen(false)}
        // Open only: a tap fires mouseenter → focus → click, so toggling here
        // would close it immediately. Blur, mouseleave and Escape close it.
        onClick={show}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        {children ?? term}
      </button>
      <span
        role="tooltip"
        id={id}
        // Closed glosses are display:none so they take no space (an invisible
        // box still widens the page on phones). aria-describedby still reads
        // hidden content, so the description is available either way.
        hidden={!open}
        style={{ left: shift }}
        className={
          "absolute top-full z-40 mt-2 w-[min(19rem,78vw)] bg-ink px-4 py-3 text-left " +
          "font-sans text-[0.875rem] font-normal leading-[1.5] text-paper shadow-[0_12px_32px_-12px_rgba(14,21,48,0.45)]"
        }
      >
        <span className="block font-medium">{entry.expansion}</span>
        <span className="mt-1 block text-[#C9CCD8]">{entry.gloss}</span>
      </span>
    </span>
  );
}
