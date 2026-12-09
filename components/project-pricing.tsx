import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { SectionHead } from "@/components/section";
import { PROJECTS, type Project } from "@/lib/pricing";

/**
 * One-off, fixed-fee project engagements, set as a schedule: engagement,
 * what it covers, and typical timeline.
 */
export function ProjectPricing() {
  return (
    <section id="projects" className="section-pad bg-paper-2 border-y border-rule scroll-mt-24">
      <div className="wrap">
        <SectionHead
          eyebrow="Projects"
          title="Fixed-fee project work"
          lede="One-off engagements, quoted on scope rather than by the hour. Exact figures are confirmed after a 30-minute scoping call."
        />

        <div className="border-t border-ink">
          <div className="hidden md:grid grid-cols-[minmax(0,1fr)_10rem_1.5rem] gap-x-8 py-3 border-b border-rule t-meta">
            <span>Engagement</span>
            <span>Typical timeline</span>
            <span aria-hidden />
          </div>
          <ul className="list-none p-0 m-0">
            {PROJECTS.map((p) => (
              <ProjectRow key={p.name} project={p} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ProjectRow({ project: p }: { project: Project }) {
  return (
    <li className="border-b border-rule">
      <Link
        href={p.href}
        className="group grid gap-x-8 gap-y-1 py-5 md:grid-cols-[minmax(0,1fr)_10rem_1.5rem] md:items-baseline"
      >
        <span>
          <span className="block t-h3 group-hover:underline decoration-gold decoration-1 underline-offset-4">{p.name}</span>
          <span className="block mt-1 text-[0.9375rem] leading-[1.5] text-ink-2">{p.description}</span>
        </span>
        <span className="t-meta text-ink md:text-[0.9375rem]">
          <span className="md:hidden">Typical timeline: </span>
          {p.timeline}
        </span>
        <ArrowRight className="hidden md:block h-4 w-4 text-ink-3 transition-transform group-hover:translate-x-1" />
      </Link>
    </li>
  );
}
