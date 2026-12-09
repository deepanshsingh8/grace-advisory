import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { DocSection } from "@/components/section";
import { byRegion } from "@/lib/region";

interface Post {
  cat: string;
  date: string;
  title: string;
  excerpt: string;
  href: string;
}

/** Order is editorial: the first three appear on the home page. */
const AU_POSTS: Post[] = [
  {
    cat: "Credit Licensing", date: "20 Nov 2026",
    title: "How to Apply for an Australian Credit Licence (ACL): A Practical Guide",
    excerpt: "Who needs an ACL, which authorisations to choose, what ASIC expects in the application — and what starts on day one.",
    href: "/blog/how-to-apply-for-an-australian-credit-licence",
  },
  {
    cat: "AML/CTF Reforms", date: "30 Apr 2026",
    title: "Tranche 2 Compliance Explained: What Has Changed Under AUSTRAC Reform?",
    excerpt: "From 1 July 2026, ~90,000 newly regulated firms — lawyers, accountants, real estate, trust providers, dealers — come under AML/CTF. What changed, and what to do.",
    href: "/blog/tranche-2-aml-ctf-reforms-australia-2026",
  },
  {
    cat: "AFSL", date: "30 Apr 2026",
    title: "Complete Guide to Applying for an AFSL in Australia (Step-by-Step)",
    excerpt: "Eight steps from scoping services to deploying compliance — with realistic timelines (4–8 months) and ASIC fees.",
    href: "/blog/australian-financial-services-licence-afsl-application-guide",
  },
  {
    cat: "Credit Licensing", date: "20 Nov 2026",
    title: "ACL vs AFSL: Which Licence Does Your Business Need?",
    excerpt: "Credit or financial services? How the two ASIC licences differ, when you need both, and what they share.",
    href: "/blog/acl-vs-afsl-which-licence-do-you-need",
  },
  {
    cat: "Credit Licensing", date: "20 Nov 2026",
    title: "Responsible Manager Requirements for an Australian Credit Licence",
    excerpt: "What RG 206 expects of Responsible Managers — experience, qualifications, fit and proper — and the common pitfalls.",
    href: "/blog/responsible-manager-requirements-credit-licence",
  },
  {
    cat: "Credit Licensing", date: "20 Nov 2026",
    title: "Ongoing Obligations for Australian Credit Licensees",
    excerpt: "General conduct obligations, breach reporting, dispute resolution and the annual compliance certificate — after the licence is granted.",
    href: "/blog/ongoing-obligations-australian-credit-licensees",
  },
  {
    cat: "Credit Licensing", date: "20 Nov 2026",
    title: "Responsible Lending Obligations Explained for Lenders and Brokers",
    excerpt: "Reasonable inquiries, verification and unsuitability assessments — plus the best interests duty for mortgage brokers.",
    href: "/blog/responsible-lending-obligations-explained",
  },
  {
    cat: "AML/CTF Reforms", date: "30 Apr 2026",
    title: "AML/CTF Reforms 2026: A Complete Guide for Australian Businesses",
    excerpt: "A practical guide — what's in scope, what your program needs, and the actions to take now.",
    href: "/blog/aml-ctf-reforms-2026-australian-business-guide",
  },
];

const NZ_POSTS: Post[] = [
  {
    cat: "AML/CFT", date: "12 Nov 2026",
    title: "AML/CFT in New Zealand: A Practical Guide for Reporting Entities",
    excerpt: "Who the AML/CFT Act captures, what your risk assessment and programme must cover, and how reporting to the FIU through goAML works.",
    href: "/blog/aml-cft-guide-new-zealand-reporting-entities",
  },
  {
    cat: "Licensing", date: "12 Nov 2026",
    title: "Getting a Financial Advice Provider Licence in New Zealand (Step-by-Step)",
    excerpt: "From scoping your advice model to FSPR registration, dispute resolution and the FMA application — and what comes after the licence.",
    href: "/blog/financial-advice-provider-licence-new-zealand-guide",
  },
  {
    cat: "Licensing", date: "12 Nov 2026",
    title: "FSPR Registration and Dispute Resolution Schemes Explained",
    excerpt: "Who must register on the Financial Service Providers Register, what registration does (and doesn't) mean, and choosing a dispute resolution scheme.",
    href: "/blog/fspr-registration-dispute-resolution-schemes-explained",
  },
];

const POSTS = byRegion({ au: AU_POSTS, nz: NZ_POSTS });

/**
 * Articles as a list, the way a journal sets its contents: date and subject
 * in the margin column, title and summary in the text column. No stock
 * photography — the titles do the work.
 *
 * `limit` shows the first N posts with a link to the rest (homepage);
 * without it, every post is listed (the Insights page).
 */
export function Insights({ limit }: { limit?: number } = {}) {
  if (!limit) {
    return (
      <section className="section-pad pt-[clamp(32px,4vw,56px)]">
        <div className="wrap">
          <PostList posts={POSTS} />
        </div>
      </section>
    );
  }
  return (
    <DocSection
      id="insights"
      n="5"
      note="Plain-English notes on the rules our clients work under."
      title="Recent insights"
      aside={
        <Link href="/blog" className="btn-ghost">
          All insights
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      }
    >
      <PostList posts={POSTS.slice(0, limit)} />
    </DocSection>
  );
}

function PostList({ posts }: { posts: Post[] }) {
  return (
    <ol className="list-none p-0 m-0 border-t border-ink">
      {posts.map((p) => (
        <li key={p.href} className="border-b border-rule">
          <Link
            href={p.href}
            className="group grid gap-x-8 gap-y-2 py-7 md:grid-cols-[10rem_minmax(0,1fr)_1.5rem]"
          >
            <p className="t-meta m-0 md:pt-1.5">
              <span className="block">{p.cat}</span>
              <time className="block">{p.date}</time>
            </p>
            <div>
              <h3 className="font-serif font-normal text-[clamp(1.3rem,2vw,1.625rem)] leading-[1.25] tracking-[-0.01em] m-0 max-w-[40ch] group-hover:underline decoration-gold decoration-1 underline-offset-[0.18em]">
                {p.title}
              </h3>
              <p className="mt-2 mb-0 text-ink-2 max-w-[60ch]">{p.excerpt}</p>
            </div>
            <ArrowRight className="hidden md:block h-4 w-4 mt-2.5 text-ink-3 transition-transform group-hover:translate-x-1" />
          </Link>
        </li>
      ))}
    </ol>
  );
}
