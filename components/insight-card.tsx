import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { CoverImage } from "@/components/craft";

export interface Post {
  cat: string;
  date: string;
  title: string;
  excerpt: string;
  href: string;
  cover: string;
  coverAlt: string;
}

/** Article card — used on the home page and the Insights index. */
export function InsightCard({ post: p, className = "" }: { post: Post; className?: string }) {
  return (
    <Link
      href={p.href}
      className={"has-spotlight tilt group relative bg-[var(--color-ivory-50)] border border-[var(--color-line)] hover:border-[var(--color-gold-300)] transition-[border-color] duration-300 flex flex-col " + className}
    >
      {/* Cover */}
      <div className="relative aspect-[16/10] overflow-hidden bg-[var(--color-navy-900)]">
        <CoverImage
          src={p.cover}
          alt={p.coverAlt}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.18,.7,.2,1)] group-hover:scale-[1.04]"
        />
        {/* Brand-tinted overlay so photos cohere with the navy/gold palette */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(20,27,60,0.20) 0%, rgba(20,27,60,0.45) 100%)",
            mixBlendMode: "multiply",
          }}
        />
        {/* Top-left category chip */}
        <div className="absolute top-4 left-4 inline-flex items-center gap-2 bg-[var(--color-ivory-50)]/95 backdrop-blur-sm px-3 py-1.5">
          <span className="w-1.5 h-1.5 bg-[var(--color-gold-500)] rotate-45" aria-hidden />
          <span className="font-sans font-bold text-[0.65rem] tracking-[0.18em] uppercase text-[var(--color-navy-900)]">{p.cat}</span>
        </div>
        {/* Bottom-right hex glyph */}
        <svg viewBox="0 0 24 24" fill="none" className="absolute bottom-3 right-3 w-7 h-7 text-[var(--color-gold-300)] opacity-90"
             aria-hidden>
          <path d="M12 2 L21 7 V17 L12 22 L3 17 V7 Z" stroke="currentColor" strokeWidth="1.4"/>
        </svg>
      </div>

      {/* Body */}
      <div className="p-7 lg:p-8 flex flex-col gap-4 flex-1">
        <div className="font-sans font-bold text-[0.7rem] tracking-[0.18em] uppercase text-[var(--color-ink-600)]">{p.date}</div>
        <h3 className="font-display font-semibold leading-[1.2] tracking-[-0.005em] m-0"
            style={{ fontSize: "clamp(1.25rem, 1.6vw, 1.5rem)" }}>
          {p.title}
        </h3>
        <p className="text-[var(--color-ink-700)] text-[0.95rem] leading-[1.6] m-0 flex-1">{p.excerpt}</p>
        <span className="btn-ghost mt-2 self-start group-hover:border-[var(--color-gold-500)]">
          Read article
          <ArrowRight className="w-3 h-3" />
        </span>
      </div>
    </Link>
  );
}
